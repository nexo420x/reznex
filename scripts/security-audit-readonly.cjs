// Explicit opt-in, bounded GET requests only. Outputs booleans/metadata, never row contents or keys.
const fs = require('node:fs');
if (!process.argv.includes('--live')) throw Error('Use --live to inspect the configured Supabase project and public website (read-only).');
const env = require('dotenv').parse(fs.readFileSync('.env.local'));
const target = new URL(env.NEXT_PUBLIC_SUPABASE_URL);
if (target.protocol !== 'https:' || !target.hostname.endsWith('.supabase.co')) throw Error('Unexpected Supabase host');
const results = [];
async function probe(table, select, filter = '') {
  try {
    const url = new URL(`/rest/v1/${table}`, target); url.searchParams.set('select', select); url.searchParams.set('limit', '1');
    if (filter) url.searchParams.set('is_private', 'eq.true');
    const response = await fetch(url, { headers: { apikey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.NEXT_PUBLIC_SUPABASE_ANON_KEY}` }, signal: AbortSignal.timeout(12000), redirect: 'error' });
    const data = await response.json();
    const row = Array.isArray(data) ? data[0] : null;
    results.push({ table, columns: select, filter: filter || null, status: response.status, anonymousRowVisible: !!row,
      nonEmptyColumns: row ? Object.keys(row).filter(key => row[key] !== null && row[key] !== '') : [],
      errorCode: !Array.isArray(data) ? data.code : undefined });
  } catch (error) { results.push({ table, error: error.cause?.code || error.name }); }
}
(async () => {
  // Sequential and at most one row per table; no user content is logged or retained.
  for (const args of [['site_settings','maintenance_password'], ['profiles','email,is_private','private only'], ['chats','id'], ['messages','id'], ['user_api_keys','key_hash'], ['newsletter_subscribers','token'], ['audit_logs','id'], ['invitations','id'], ['workshop_notes','id'], ['push_subscriptions','endpoint']]) await probe(...args);
  try {
    const response = await fetch(new URL('/storage/v1/bucket', target), { headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` }, signal: AbortSignal.timeout(12000), redirect: 'error' });
    const data = await response.json();
    results.push({ storageStatus: response.status, buckets: Array.isArray(data) ? data.map(b => ({ name: b.name, public: b.public, file_size_limit: b.file_size_limit, allowed_mime_types: b.allowed_mime_types })) : null });
  } catch (error) { results.push({ storageError: error.cause?.code || error.name }); }
  for (const pathname of ['/', '/admin', '/api/pwa/push']) {
    try {
      const response = await fetch('https://www.reznex.ro' + pathname, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(12000) });
      results.push({ path: pathname, status: response.status, headers: Object.fromEntries(['content-security-policy','content-security-policy-report-only','strict-transport-security','x-content-type-options','x-frame-options','cache-control','location','server'].map(key => [key,response.headers.get(key)])) });
    } catch (error) { results.push({ path: pathname, error: error.cause?.code || error.name }); }
  }
  fs.mkdirSync('docs/security', { recursive: true });
  fs.writeFileSync('docs/security/readonly-remediation-2026-09-26.json', JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2) + '\n');
  console.log(JSON.stringify(results, null, 2));
})();
