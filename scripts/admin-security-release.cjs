// Explicit database release. Never logs credentials or user content.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {Client}=require('pg');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const migration='20261011112437_admin_owner_lockdown';
const file=`supabase/migrations/${migration}.sql`;
const mode=process.argv[2];
if(!['inspect','verify','apply'].includes(mode))throw Error('Use inspect, verify or apply');
const ownerEmail=process.env.ADMIN_OWNER_EMAIL||env.ADMIN_OWNER_EMAIL;
if(!ownerEmail)throw Error('Set ADMIN_OWNER_EMAIL locally to the verified owner email before running');
const url=new URL(env.SUPABASE_DB_URL);
if(!/\.(supabase\.co|supabase\.com)$/.test(url.hostname))throw Error('Unexpected DB host');
for(const key of ['sslmode','sslcert','sslkey','sslrootcert'])url.searchParams.delete(key);
const db=new Client({connectionString:url.href,ssl:{rejectUnauthorized:true,ca:fs.readFileSync(env.SUPABASE_DB_CA_FILE,'utf8')},connectionTimeoutMillis:10000,statement_timeout:20000,application_name:'reznex-admin-security-release'});
async function owner(){
 const rows=(await db.query("select u.id from auth.users u join public.profiles p on p.id=u.id where lower(u.email)=$1 and p.username=$2 and p.role='admin'",[ownerEmail.toLowerCase(),'petru'])).rows;
 assert.equal(rows.length,1,'Exactly one verified owner is required');return rows[0].id;
}
async function claims(id,aal='aal1',sessionId){
 await db.query('reset role');
 await db.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify({sub:id,role:'authenticated',aal,...(sessionId?{session_id:sessionId}:{})})]);
 await db.query('set local role authenticated');
}
async function verify(){
 await db.query('begin read only');
 const id=await owner();
 const configured=(await db.query('select user_id from reznex_private.admin_owner where singleton')).rows;
 assert.equal(configured.length,1);assert.equal(configured[0].user_id,id);
 const policies=(await db.query("select policyname from pg_policies where schemaname='public' and tablename='profiles' order by policyname")).rows.map(r=>r.policyname);
 assert.deepEqual(policies,['profile_admin_delete','profile_owner_insert','profile_owner_read','profile_owner_update']);
 const sessions=(await db.query('select id from auth.sessions where user_id=$1 and (not_after is null or not_after>now()) limit 1',[id])).rows;
 const member=(await db.query("select id from public.profiles where id<>$1 and role='user' limit 1",[id])).rows[0];
 await claims('00000000-0000-4000-8000-000000000001','aal2',sessions[0]?.id);
 const foreignVisibleEmails=(await db.query('select count(email)::int as count from public.profiles')).rows[0].count;
 assert.equal(foreignVisibleEmails,0);
 assert.equal((await db.query('select public.reznex_is_admin() as allowed')).rows[0].allowed,false);
 let memberOtherEmails=null;
 if(member){
  await claims(member.id,'aal2',sessions[0]?.id);
  memberOtherEmails=(await db.query('select count(email)::int as count from public.profiles where id<>$1',[member.id])).rows[0].count;
  assert.equal(memberOtherEmails,0);
  assert.deepEqual((await db.query('select id from public.profiles')).rows.map(r=>r.id),[member.id]);
  assert.equal((await db.query('select public.reznex_is_admin() as allowed')).rows[0].allowed,false);
 }
 await claims(id,'aal1',sessions[0]?.id);
 const ownOnly=(await db.query('select id from public.profiles')).rows;
 assert.deepEqual(ownOnly.map(r=>r.id),[id]);
 assert.equal((await db.query('select public.reznex_is_admin() as allowed')).rows[0].allowed,false);
 await claims(id,'aal2','00000000-0000-4000-8000-000000000099');
 assert.equal((await db.query('select public.reznex_is_admin() as allowed')).rows[0].allowed,false);
 let ownerActiveSessionAllowed=null;
 if(sessions[0]){
  await claims(id,'aal2',sessions[0].id);
  ownerActiveSessionAllowed=(await db.query('select public.reznex_is_admin() as allowed')).rows[0].allowed;
  assert.equal(ownerActiveSessionAllowed,true);
 }
 await db.query('reset role');
 const privileges=(await db.query("select has_table_privilege('authenticated','reznex_private.admin_owner','SELECT') as member_read,has_table_privilege('service_role','reznex_private.admin_owner','UPDATE') as service_write,has_table_privilege('anon','public.profiles','SELECT') as anon_profiles")).rows[0];
 assert.deepEqual(privileges,{member_read:false,service_write:false,anon_profiles:false});
 await db.query('rollback');
 return {foreignVisibleEmails,memberOtherEmails,ownerAal1Denied:true,missingSessionDenied:true,ownerActiveSessionAllowed,profilesPolicyCount:policies.length,privateConfigProtected:true};
}
(async()=>{
 await db.connect();
 if(mode==='inspect'){
  await db.query('begin read only');await owner();
  const schema=(await db.query("select table_name,column_name,data_type from information_schema.columns where table_schema='auth' and table_name in ('sessions','mfa_factors','users') and column_name in ('id','user_id','not_after','status','banned_until') order by table_name,column_name")).rows;
  const ledger=(await db.query("select column_name,data_type from information_schema.columns where table_schema='supabase_migrations' and table_name='schema_migrations'")).rows;
  await db.query('rollback');console.log(JSON.stringify({ownerVerified:true,schema,ledger}));return;
 }
 if(mode==='apply'){
  await db.query('begin');
  const id=await owner();
  const ledgerExists=(await db.query("select to_regclass('supabase_migrations.schema_migrations') is not null as present")).rows[0].present;
  if(ledgerExists){
   const existing=await db.query('select version from supabase_migrations.schema_migrations where version=$1',[migration.split('_')[0]]);
   assert.equal(existing.rows.length,0,'Migration already recorded; run verify instead');
  }
  await db.query("select set_config('reznex.admin_owner_id',$1,true)",[id]);
  const sql=fs.readFileSync(file,'utf8').replace(/^begin;\s*$/gmi,'').replace(/^commit;\s*$/gmi,'');
  await db.query(sql);
  if(ledgerExists) await db.query('insert into supabase_migrations.schema_migrations(version,name,statements) values($1,$2,$3)',[migration.split('_')[0],'admin_owner_lockdown',[sql]]);
  await db.query('commit');
 }
 const result={checkedAt:new Date().toISOString(),mode,verification:await verify()};
 fs.mkdirSync('docs/security',{recursive:true});
 fs.writeFileSync('docs/security/admin-remediation-live-2026-10-11.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify(result));
})().catch(async e=>{try{await db.query('rollback');}catch{}console.error('Admin security operation failed:',e.code||e.message);process.exitCode=1;}).finally(()=>db.end());
