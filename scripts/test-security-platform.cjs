const { test } = require('node:test');
const assert = require('node:assert/strict');
const { NextRequest } = require('next/server');
const { harness, request, env } = require('./security-test-helpers.cjs');
const user = { id: '11111111-1111-4111-8111-111111111111' };
function pushFixture() {
  const h = harness({}, user);
  const load = harness({}, user, { '@/lib/push-server': {
    pushConfigured: () => true, validPushEndpoint: () => true, pushAdmin: () => h.db.client,
  }, '@/lib/rate-limit': h.rate }).load;
  return { ...h, load };
}
test('push stops oversized streams without Content-Length before database writes', async () => {
  const h = pushFixture(); let cancelled = false;
  const body = new ReadableStream({ pull(c) { c.enqueue(new Uint8Array(2048)); }, cancel() { cancelled = true; } });
  const req = new NextRequest('https://reznex.test/api/pwa/push', { method: 'POST', headers: { origin: 'https://reznex.test' }, body, duplex: 'half' });
  assert.equal((await h.load('app/api/pwa/push/route.ts').POST(req)).status, 413);
  assert.equal(cancelled, true); assert.equal(h.db.calls.length, 0);
});
test('push quota failure blocks writes and returns localized errors in both locales', async () => {
  for (const locale of ['ro', 'en']) for (const unavailable of [false, true]) {
    const h = pushFixture(); h.rate.checkRateLimit = async () => ({ success: false, unavailable });
    const req = new NextRequest('https://reznex.test/api/pwa/push', { method: 'DELETE', headers: { origin: 'https://reznex.test', cookie: `NEXT_LOCALE=${locale}` }, body: '{}' });
    const res = await h.load('app/api/pwa/push/route.ts').DELETE(req);
    assert.equal(res.status, unavailable ? 503 : 429);
    assert.match((await res.json()).error, locale === 'en' ? /request could not/ : /Cererea nu poate/);
    assert.equal(h.db.calls.length, 0);
  }
});
test('push legitimate subscription still saves the authenticated owner', async () => {
  const h = pushFixture();
  const req = new NextRequest('https://reznex.test/api/pwa/push', { method: 'POST', headers: { origin: 'https://reznex.test' }, body: JSON.stringify({ endpoint: 'https://fcm.googleapis.com/test', keys: { p256dh: 'a'.repeat(87), auth: 'b'.repeat(22) } }) });
  assert.equal((await h.load('app/api/pwa/push/route.ts').POST(req)).status, 200);
  assert.equal(h.db.calls.find(c => c.upsert).upsert.user_id, user.id);
});
test('translation global budget blocks paid requests and cache hits remain available', async t => {
  env(t, 'REZAI_API_KEY', 'synthetic');
  t.mock.method(globalThis, 'fetch', () => { throw Error('Paid request forbidden'); });
  const extra = { '@/data/vault-resources': { VAULT_RESOURCES: [{ id: 'test', title: 'Test', hardware: [] }] }, '@/lib/pinout-data': { BOARDS: {} } };
  const h = harness({ content_translations: { data: [] } }, null, extra);
  h.rate.checkRateLimit = async id => ({ success: !id.startsWith('translation-generation-global:') });
  const route = h.load('app/api/content-translation/route.ts');
  assert.equal((await route.POST(request('/api/content-translation', { entity: 'vault', ids: ['test'], mode: 'generate' }))).status, 429);
  assert.equal(h.db.calls.some(c => c.upsert), false);
  const hash = h.load('lib/content-translations.ts').hashTranslationSource({ title: 'Test' });
  const cached = harness({ content_translations: { data: [{ entity_id: 'test', source_hash: hash, translated_content: { title: 'Translated' } }] } }, null, extra);
  cached.rate.checkRateLimit = h.rate.checkRateLimit;
  const res = await cached.load('app/api/content-translation/route.ts').POST(request('/api/content-translation', { entity: 'vault', ids: ['test'], mode: 'generate' }));
  assert.equal(res.status, 200); assert.equal((await res.json()).translations.test.title, 'Translated');
});

test('translation cache miss consumes exactly one shared generation allowance', async t => {
  env(t, 'REZAI_API_KEY', 'synthetic');
  let vendorCalls = 0; let quotaCalls = 0;
  t.mock.method(globalThis, 'fetch', async () => { vendorCalls++; return Response.json({ choices: [{ message: { content: JSON.stringify({ translations: [{ id: 'test', fields: { title: 'Translated' } }] }) } }] }); });
  const h = harness({ content_translations: { data: [] } }, null, { '@/data/vault-resources': { VAULT_RESOURCES: [{ id: 'test', title: 'Test', hardware: [] }] }, '@/lib/pinout-data': { BOARDS: {} } });
  h.rate.checkRateLimit = async id => { if (id.startsWith('translation-generation-global:')) quotaCalls++; return { success: true }; };
  const res = await h.load('app/api/content-translation/route.ts').POST(request('/api/content-translation', { entity: 'vault', ids: ['test'], mode: 'generate' }));
  assert.equal(res.status, 200); assert.equal(vendorCalls, 1); assert.equal(quotaCalls, 1);
  assert.equal((await res.json()).translations.test.title, 'Translated');
});
