// SQL administration for the configured project. Never prints credentials or user rows.
const fs = require('node:fs');
const { Client } = require('pg');
const env = require('dotenv').parse(fs.readFileSync('.env.local'));
const connectionString = env.SUPABASE_DB_URL;
if (!connectionString) throw Error('Configure SUPABASE_DB_URL locally');
const target = new URL(connectionString);
if (!/\.(supabase\.co|supabase\.com)$/.test(target.hostname)) throw Error('Unexpected database host');
// pg URL SSL flags can override TLS verification, so configure TLS explicitly instead.
for (const key of ['sslmode','sslcert','sslkey','sslrootcert']) target.searchParams.delete(key);
const client = new Client({ connectionString: target.href, ssl: { rejectUnauthorized: true, ...(env.SUPABASE_DB_CA_FILE ? { ca: fs.readFileSync(env.SUPABASE_DB_CA_FILE,'utf8') } : {}) }, connectionTimeoutMillis: 10000, statement_timeout: 15000, application_name: 'reznex-security-remediation' });
(async () => {
  await client.connect();
  if (process.argv[2] === 'inspect') {
    await client.query('begin read only');
    const tables = (await client.query("select table_name,column_name,data_type,udt_schema,udt_name,is_nullable,column_default from information_schema.columns where table_schema='public' order by table_name,ordinal_position")).rows;
    const constraints = (await client.query("select n.nspname as schema_name,c.relname as table_name,con.conname,pg_get_constraintdef(con.oid) as definition from pg_constraint con join pg_class c on c.oid=con.conrelid join pg_namespace n on n.oid=c.relnamespace where n.nspname='public'")).rows;
    const enums = (await client.query("select t.typname,e.enumlabel from pg_type t join pg_enum e on e.enumtypid=t.oid join pg_namespace n on n.oid=t.typnamespace where n.nspname='public' order by t.typname,e.enumsortorder")).rows;
    const buckets = (await client.query('select id,public,file_size_limit,allowed_mime_types from storage.buckets')).rows;
    const policies = (await client.query("select * from pg_policies where schemaname in ('public','storage')")).rows;
    const grants = (await client.query("select grantee,table_schema,table_name,privilege_type from information_schema.role_table_grants where grantee in ('anon','authenticated','service_role') and table_schema in ('public','storage')")).rows;
    const functions = (await client.query("select p.proname,pg_get_functiondef(p.oid) as definition from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.prokind='f'")).rows;
    const triggers = (await client.query("select event_object_table,trigger_name,action_statement from information_schema.triggers where trigger_schema='public'")).rows;
    await client.query('rollback');
    fs.mkdirSync('.tmp/security-db',{recursive:true}); fs.writeFileSync('.tmp/security-db/schema-before.json',JSON.stringify({tables,policies,grants,functions,triggers,constraints,enums,buckets},null,2));
    console.log(JSON.stringify({ connected:true, tables:[...new Set(tables.map(c=>c.table_name))], policies:policies.length, functions:functions.length }));
  } else if (process.argv[2] === 'apply-release') {
    // One DB transaction: no partially applied combination of authorization policies.
    const files=['20260926110000_security_access.sql','20260926120000_security_notebook.sql','20260926130000_security_uploads.sql','20260926140000_security_votes.sql'];
    await client.query('begin');await client.query("set local lock_timeout='5s'");
    for(const file of files){const sql=fs.readFileSync('supabase/migrations/'+file,'utf8').replace(/^begin;\s*$/gmi,'').replace(/^commit;\s*$/gmi,'');await client.query(sql);}
    const crypto=require('node:crypto');const password=crypto.randomBytes(24).toString('base64url');const salt=crypto.randomBytes(16).toString('hex');const hash='scrypt:'+salt+':'+crypto.scryptSync(password,salt,32).toString('hex');
    // Save recovery material locally before changing the stored verifier. No plaintext in DB/logs.
    fs.appendFileSync('.env.local','\nMAINTENANCE_RECOVERY_PASSWORD='+JSON.stringify(password)+'\n');
    await client.query("update public.site_settings set maintenance_password=$1 where id='global'",[hash]);
    await client.query('update public.newsletter_subscribers set token=gen_random_uuid()');
    await client.query('commit');console.log(JSON.stringify({applied:files,maintenancePasswordRotated:true,legacyNewsletterTokensInvalidated:true}));
  } else if (process.argv[2] === 'apply') {
    const file = process.argv[3];
    if (!file || !/^supabase\/migrations\/20260926[0-9]{6}_security_[a-z0-9_]+\.sql$/.test(file)) throw Error('Explicit security migration required');
    await client.query('set lock_timeout = \'5s\'');
    await client.query(fs.readFileSync(file,'utf8')); console.log('Applied '+file);
  } else throw Error('Use inspect or apply <migration>');
})().catch(error=>{console.error('Database operation failed:',error.code || error.name);process.exitCode=1;}).finally(()=>client.end());
