// Bounded production audit: no writes, credentials, email addresses or user content in output.
const fs = require('node:fs');
const { Client } = require('pg');
const env = require('dotenv').parse(fs.readFileSync('.env.local'));
async function main() {
  const result = { checkedAt: new Date().toISOString(), database: {}, http: [] };
  if (env.SUPABASE_DB_URL) {
    const url = new URL(env.SUPABASE_DB_URL);
    if (!/\.(supabase\.co|supabase\.com)$/.test(url.hostname)) throw Error('Unexpected database host');
    for (const key of ['sslmode','sslcert','sslkey','sslrootcert']) url.searchParams.delete(key);
    const db = new Client({ connectionString: url.href, ssl: { rejectUnauthorized: true, ...(env.SUPABASE_DB_CA_FILE ? { ca: fs.readFileSync(env.SUPABASE_DB_CA_FILE, 'utf8') } : {}) }, connectionTimeoutMillis: 10000, statement_timeout: 10000 });
    try {
      await db.connect(); await db.query('begin read only');
      result.database.admins = (await db.query("select count(*)::int as total, count(*) filter (where exists(select 1 from auth.mfa_factors f where f.user_id=p.id and f.status='verified'))::int as with_verified_mfa from public.profiles p where role='admin'")).rows[0];
      result.database.owner = (await db.query("select count(*)::int as matching_admins from public.profiles p join auth.users u on u.id=p.id where p.role='admin' and lower(u.email)=$1 and p.username=$2", ['harjabapetru@gmail.com','petru'])).rows[0];
      result.database.profileGrants = (await db.query("select grantee,privilege_type from information_schema.role_table_grants where table_schema='public' and table_name='profiles' and grantee in ('anon','authenticated')")).rows;
      // Simulate a normal member in a read-only transaction; only return a count.
      await db.query("set local role authenticated");
      await db.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({sub:'00000000-0000-4000-8000-000000000001',role:'authenticated',aal:'aal1'})]);
      result.database.nonOwnerVisibleEmails = (await db.query('select count(email)::int as count from public.profiles')).rows[0].count;
      await db.query('reset role');
      result.database.functions = (await db.query("select p.proname,pg_get_functiondef(p.oid) as definition from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname in ('reznex_is_admin','guard_profile_identity')")).rows;
      result.database.policies = (await db.query("select tablename,policyname,roles,cmd,qual,with_check from pg_policies where schemaname='public' and tablename in ('profiles','audit_logs','chats','messages','site_settings','newsletter_subscribers')")).rows;
      result.database.rls = (await db.query("select relname,relrowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and relname in ('profiles','audit_logs','chats','messages','site_settings','newsletter_subscribers')")).rows;
      result.database.triggers = (await db.query("select trigger_name,action_statement from information_schema.triggers where event_object_schema='public' and event_object_table='profiles'")).rows;
      await db.query('rollback');
    } catch (e) { result.database.error = e.code || e.name; }
    finally { await db.end(); }
  } else result.database.error = 'Database URL unavailable';
  for (const path of ['/admin','/admin/users','/admin/chats','/admin/analytics','/api/admin/analytics','/api/admin/analytics/search-console']) {
    try {
      const r = await fetch('https://www.reznex.ro' + path, { redirect: 'manual', signal: AbortSignal.timeout(12000) });
      result.http.push({ path, status: r.status, location: r.headers.get('location'), cacheControl: r.headers.get('cache-control'), frameProtection: r.headers.get('content-security-policy')?.includes("frame-ancestors 'none'") || false });
      await r.body?.cancel();
    } catch (e) { result.http.push({ path, error: e.cause?.code || e.name }); }
  }
  fs.mkdirSync('docs/security', { recursive: true });
  fs.writeFileSync('docs/security/admin-audit-readonly-2026-10-11.json', JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result,null,2));
}
main().catch(e => { console.error(e.code || e.name); process.exitCode=1; });
