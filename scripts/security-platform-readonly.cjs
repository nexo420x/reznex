// Bounded production metadata inspection. No user rows, writes, email or paid AI calls.
const fs = require('node:fs');
const { Client } = require('pg');
if (!process.argv.includes('--live')) throw Error('Explicit --live required');
const env = require('dotenv').parse(fs.readFileSync('.env.local'));
const target = new URL(env.SUPABASE_DB_URL);
if (!/\.(supabase\.co|supabase\.com)$/.test(target.hostname)) throw Error('Unexpected DB host');
for (const key of ['sslmode', 'sslcert', 'sslkey', 'sslrootcert']) target.searchParams.delete(key);
const db = new Client({ connectionString: target.href, ssl: { rejectUnauthorized: true, ...(env.SUPABASE_DB_CA_FILE ? { ca: fs.readFileSync(env.SUPABASE_DB_CA_FILE, 'utf8') } : {}) }, connectionTimeoutMillis: 10000, statement_timeout: 10000 });
(async () => {
  const result = { checkedAt: new Date().toISOString(), tables: [], functions: [], http: [] };
  await db.connect(); await db.query('begin read only');
  result.tables = (await db.query(`select n.nspname as schema,c.relname as name,c.relrowsecurity as rls,c.relkind,
    has_table_privilege('anon',c.oid,'SELECT') as anon_select,
    has_table_privilege('authenticated',c.oid,'SELECT') as member_select,
    c.reloptions from pg_class c join pg_namespace n on n.oid=c.relnamespace
    where n.nspname in ('public','reznex_private','storage') and c.relkind in ('r','v','p') order by 1,2`)).rows;
  result.functions = (await db.query(`select p.proname,p.prosecdef,p.proconfig,
    has_function_privilege('anon',p.oid,'EXECUTE') as anon_execute,
    has_function_privilege('authenticated',p.oid,'EXECUTE') as member_execute
    from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.prokind='f' order by 1`)).rows;
  result.schemaCreate = (await db.query("select has_schema_privilege('anon','public','CREATE') as anon_create,has_schema_privilege('authenticated','public','CREATE') as member_create")).rows;
  result.legacyChat = (await db.query("select count(*) filter(where content not like 'v2:%')::int as legacy_messages from public.messages")).rows[0];
  result.adminMfa = (await db.query("select count(*)::int as admins,count(*) filter(where exists(select 1 from auth.mfa_factors f where f.user_id=p.id and f.status='verified'))::int as with_verified_factor from public.profiles p where role='admin'")).rows[0];
  await db.query('rollback'); await db.end();
  for (const path of ['/', '/admin', '/admin/users', '/auth/mfa', '/api/admin/analytics', '/api/chats', '/api/user/api-keys', '/api/pwa/push']) {
    try {
      const r = await fetch('https://www.reznex.ro' + path, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(12000) });
      result.http.push({ path, status: r.status, headers: Object.fromEntries(['cache-control','location','content-security-policy','strict-transport-security','x-content-type-options','x-frame-options'].map(k => [k,r.headers.get(k)])) });
      await r.body?.cancel();
    } catch (e) { result.http.push({ path, error: e.cause?.code || e.name }); }
  }
  const token = env.SUPABASE_ACCESS_TOKEN || env.SUPABASE_ACCES_TOKEN;
  if (token) {
    try {
      const ref = new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0];
      const r = await fetch(`https://api.supabase.com/v1/projects/${ref}/config/auth`, { headers: { Authorization: `Bearer ${token}` }, redirect: 'error', signal: AbortSignal.timeout(12000) });
      result.auth = { status: r.status };
      if (r.ok) {
        const config = await r.json();
        for (const key of ['site_url','uri_allow_list','jwt_exp','password_min_length','password_required_characters','password_hibp_enabled','security_captcha_enabled','mailer_autoconfirm','external_anonymous_users_enabled','mfa_totp_enroll_enabled','mfa_totp_verify_enabled']) result.auth[key] = config[key] ?? null;
      }
    } catch (e) { result.auth = { error: e.cause?.code || e.name }; }
  }
  fs.writeFileSync('docs/security/platform-live-2026-10-15.json', JSON.stringify(result,null,2));
  console.log(JSON.stringify(result,null,2));
})().catch(e => { console.error(e.code || e.name); process.exitCode = 1; db.end(); });
