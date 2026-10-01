const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

function load(file, mocks = {}) {
  const filename = path.resolve(__dirname, '..', file);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const instance = new Module(filename, module);
  instance.filename = filename;
  instance.paths = module.paths;
  instance.require = name => Object.hasOwn(mocks, name) ? mocks[name] : module.require(name);
  instance._compile(compiled, filename);
  return instance.exports;
}

const navigation = load('lib/auth-navigation.ts');
const github = load('lib/github-import.ts');
const profiles = load('lib/ensure-user-profile.ts');

test('return destination preserves project query and fragment', () => {
  assert.equal(navigation.safeNextPath('/projects?new=1#new-project'), '/projects?new=1#new-project');
  const url = new URL(navigation.authHref('/learn/esp32?a=1#lesson', 'bookmark'), 'https://reznex.ro');
  assert.equal(url.searchParams.get('next'), '/learn/esp32?a=1#lesson');
  assert.equal(url.searchParams.get('intent'), 'bookmark');
});

test('return destination rejects external URLs, control characters and auth loops', () => {
  for (const candidate of ['https://evil.test', '//evil.test', '/\\evil.test', '/%2f%2fevil.test', '/%5cevil.test', '/login', '/register?next=/', '/auth/callback', '/api/projects', '/%6cogin', '/\n/evil', '/%00', '/%xx']) {
    assert.equal(navigation.safeNextPath(candidate), '/account', candidate);
  }
});

test('GitHub parser accepts only repository URLs on the fixed HTTPS host', () => {
  assert.deepEqual(github.parseGithubRepository('https://github.com/maker/esp32.git'), { owner: 'maker', repo: 'esp32' });
  for (const candidate of ['http://github.com/a/b', 'https://evil.test/a/b', 'https://github.com@evil.test/a/b', 'https://github.com:8080/a/b', 'https://github.com/a/b/tree/main', 'https://github.com/a/b?q=1', 'https://github.com/a/%2e%2e', 'https://github.com/a/b#readme']) assert.equal(github.parseGithubRepository(candidate), null, candidate);
});

test('README summary omits code, headings, images and HTML markup', () => {
  assert.equal(github.readmeSummary('# Project\n![image](url)\nA **weather** station with [ESP32](url).\n```js\nthrow Error()\n```'), 'A weather station with ESP32.');
  assert.equal(github.readmeSummary('x'.repeat(2000)).length, 800);
});

test('existing profile is never overwritten', async () => {
  const client = { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { id: 'existing' } }) }) }), insert: () => { throw Error('must not insert'); } }) };
  await profiles.ensureUserProfile(client, { id: 'existing' });
});

test('new profile stays private, uses generated handle, and retries username collisions', async () => {
  const writes = [];
  const client = { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }), insert: async value => { writes.push(value); return { error: writes.length === 1 ? { code: '23505' } : null }; } }) };
  await profiles.ensureUserProfile(client, { id: 'aabbccdd-1122-3344-5566-778899001122', email: 'test@example.invalid', user_metadata: {}, app_metadata: {} });
  assert.equal(writes.length, 2);
  assert.equal(writes[1].is_private, true);
  assert.equal(writes[1].role, 'user');
  assert.match(writes[1].username, /^maker_[a-z0-9]{6}$/);
});

test('failed profile write is surfaced instead of silently reporting success', async () => {
  const client = { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }), insert: async () => ({ error: { code: '42501' } }) }) };
  await assert.rejects(profiles.ensureUserProfile(client, { id: 'abc123', user_metadata: {}, app_metadata: {} }));
});

function importRoute({ user = { id: 'test-user' }, allowed = true } = {}) {
  return load('app/api/projects/import-github/route.ts', {
    '@/lib/github-import': github,
    '@/lib/rate-limit': { checkRateLimit: () => ({ success: allowed, resetInSeconds: 30 }) },
    '@/lib/supabase/server': { createClient: async () => ({ auth: { getUser: async () => ({ data: { user }, error: null }) } }) },
  }).POST;
}
const request = url => new Request('https://reznex.ro/api/projects/import-github', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });

test('GitHub import requires an authenticated user', async () => {
  assert.equal((await importRoute({ user: null })(request('https://github.com/a/b'))).status, 401);
});
test('GitHub import enforces rate limit', async () => {
  const response = await importRoute({ allowed: false })(request('https://github.com/a/b'));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('retry-after'), '30');
});
test('GitHub import rejects malformed JSON and arbitrary host URLs', async () => {
  assert.equal((await importRoute()(request('https://127.0.0.1/private'))).status, 400);
  assert.equal((await importRoute()(new Request('https://reznex.ro/api/projects/import-github', { method: 'POST', body: '{' }))).status, 400);
});
test('GitHub import returns editable preview without writing a project', async t => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push(url);
    assert.equal(options.redirect, 'error');
    return url.endsWith('/readme') ? new Response('# Weather\nMeasure **temperature** with ESP32.') : Response.json({ name: 'weather-station', description: 'Fallback' });
  });
  const response = await importRoute()(request('https://github.com/maker/weather-station'));
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.title, 'weather station');
  assert.equal(result.description, 'Measure temperature with ESP32.');
  assert.equal(result.docs, 'https://github.com/maker/weather-station#readme');
  assert.equal(calls.length, 2);
});
test('missing README keeps repository description', async t => {
  t.mock.method(globalThis, 'fetch', async url => url.endsWith('/readme') ? new Response('', { status: 404 }) : Response.json({ name: 'test', description: 'Fallback description' }));
  const result = await (await importRoute()(request('https://github.com/a/b'))).json();
  assert.equal(result.description, 'Fallback description');
  assert.equal(result.docs, '');
  assert.ok(result.warning);
});
test('oversized README is rejected while retaining repository preview', async t => {
  t.mock.method(globalThis, 'fetch', async url => url.endsWith('/readme') ? new Response('x'.repeat(600000)) : Response.json({ name: 'test', description: 'Small summary' }));
  const result = await (await importRoute()(request('https://github.com/a/b'))).json();
  assert.equal(result.description, 'Small summary');
  assert.equal(result.readme, '');
  assert.ok(result.warning);
});
test('GitHub missing repository and upstream failures are recoverable', async t => {
  const stub = t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 404 }));
  assert.equal((await importRoute()(request('https://github.com/a/b'))).status, 404);
  stub.mock.mockImplementation(async () => { throw Error('offline'); });
  assert.equal((await importRoute()(request('https://github.com/a/b'))).status, 502);
});

function callbackRoute({ authError = null, user = { id: 'test-user' }, profileError = false } = {}) {
  const calls = [];
  const client = { auth: {
    exchangeCodeForSession: async code => { calls.push(['code', code]); return { error: authError }; },
    verifyOtp: async value => { calls.push(['otp', value]); return { error: authError }; },
    getUser: async () => ({ data: { user } }),
  } };
  const { GET } = load('app/auth/callback/route.ts', {
    'next/server': { NextResponse: { redirect: url => Response.redirect(url, 307) } },
    'next/headers': { cookies: async () => ({ getAll: () => [], set: () => {} }) },
    '@supabase/ssr': { createServerClient: () => client },
    '@/lib/auth-navigation': navigation,
    '@/lib/ensure-user-profile': { ensureUserProfile: async () => { if (profileError) throw Error('profile unavailable'); } },
  });
  return { GET, calls };
}
test('OAuth callback preserves a local publishing destination', async () => {
  const { GET, calls } = callbackRoute();
  const response = await GET(new Request('https://reznex.ro/auth/callback?code=test&next=%2Fprojects%3Fnew%3D1%23new-project'));
  assert.equal(response.headers.get('location'), 'https://reznex.ro/projects?new=1#new-project');
  assert.deepEqual(calls, [['code', 'test']]);
});
test('password recovery retains its dedicated destination', async () => {
  const { GET } = callbackRoute();
  const response = await GET(new Request('https://reznex.ro/auth/callback?code=test&next=%2Fauth%2Freset-password'));
  assert.equal(response.headers.get('location'), 'https://reznex.ro/auth/reset-password');
});
test('recovery token-hash callback waits for user action so email scanners cannot consume it', async () => {
  const { GET, calls } = callbackRoute();
  const response = await GET(new Request('https://reznex.ro/auth/callback?token_hash=test&type=recovery&next=%2Fauth%2Freset-password'));
  assert.equal(response.headers.get('location'), 'https://reznex.ro/auth/reset-password?token_hash=test&type=recovery');
  assert.deepEqual(calls, []);
});
test('email token-hash callback verifies non-recovery tokens before redirecting', async () => {
  const { GET, calls } = callbackRoute();
  const response = await GET(new Request('https://reznex.ro/auth/callback?token_hash=test&type=email&next=%2Flearn%2Fesp32'));
  assert.equal(response.headers.get('location'), 'https://reznex.ro/learn/esp32');
  assert.deepEqual(calls, [['otp', { token_hash: 'test', type: 'email' }]]);
});
test('invalid and absent callback tokens return to login', async () => {
  for (const query of ['', '?token_hash=test', '?token_hash=test&type=invalid', '?error=access_denied']) {
    const { GET, calls } = callbackRoute();
    const response = await GET(new Request('https://reznex.ro/auth/callback' + query));
    assert.ok(response.headers.get('location').includes('/login?error=callback_failed'));
    assert.equal(calls.length, 0);
  }
});
test('profile setup failure keeps the return destination for a retry', async () => {
  const { GET } = callbackRoute({ profileError: true });
  const response = await GET(new Request('https://reznex.ro/auth/callback?code=test&next=%2Fprojects'));
  const target = new URL(response.headers.get('location'));
  assert.equal(target.searchParams.get('error'), 'profile_failed');
  assert.equal(target.searchParams.get('next'), '/projects');
});
test('callback cannot redirect offsite or succeed without a user', async () => {
  const external = await callbackRoute().GET(new Request('https://reznex.ro/auth/callback?code=test&next=https://evil.test'));
  assert.equal(external.headers.get('location'), 'https://reznex.ro/account');
  const anonymous = await callbackRoute({ user: null }).GET(new Request('https://reznex.ro/auth/callback?code=test'));
  assert.ok(anonymous.headers.get('location').includes('/login?error=callback_failed'));
});
test('password reset emails a token-hash link directly to the app', async () => {
  const calls = { generated: [], emails: [] };
  const POST = load('app/api/auth/password-reset/route.ts', {
    '@/lib/supabase-admin': { supabaseAdmin: { auth: { admin: { generateLink: async value => {
      calls.generated.push(value);
      return { data: { properties: { hashed_token: 'synthetic-hash' } }, error: null };
    } } } } },
    '@/lib/security': {
      sameOrigin: () => {}, json: async req => req.json(), email: value => value.trim().toLowerCase(),
      limit: async () => {}, failure: error => Response.json({ error: String(error) }, { status: 503 }),
    },
    resend: { Resend: class { emails = { send: async value => { calls.emails.push(value); return { error: null }; } }; } },
  }).POST;

  const response = await POST(new Request('https://reznex.test/api/auth/password-reset', { method: 'POST', headers: { origin: 'https://reznex.test', 'content-type': 'application/json' }, body: JSON.stringify({ email: 'person@example.invalid', locale: 'en' }) }));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  assert.equal(calls.generated[0].type, 'recovery');
  assert.equal(calls.generated[0].email, 'person@example.invalid');
  assert.match(calls.emails[0].text, /auth\/callback\?next=%2Fauth%2Freset-password&token_hash=synthetic-hash&type=recovery/);
  assert.match(calls.emails[0].text, /Continue securely/);
});
test('password reset does not reveal unknown email addresses or send for them', async () => {
  let sent = 0;
  const POST = load('app/api/auth/password-reset/route.ts', {
    '@/lib/supabase-admin': { supabaseAdmin: { auth: { admin: { generateLink: async () => ({ data: null, error: { message: 'User not found', code: 'user_not_found' } }) } } } },
    '@/lib/security': {
      sameOrigin: () => {}, json: async req => req.json(), email: value => value,
      limit: async () => {}, failure: error => Response.json({ error: String(error) }, { status: 503 }),
    },
    resend: { Resend: class { emails = { send: async () => { sent++; return { error: null }; } }; } },
  }).POST;

  const response = await POST(new Request('https://reznex.test/api/auth/password-reset', { method: 'POST', headers: { origin: 'https://reznex.test', 'content-type': 'application/json' }, body: JSON.stringify({ email: 'missing@example.invalid' }) }));
  assert.equal(response.status, 200);
  assert.equal(sent, 0);
});
