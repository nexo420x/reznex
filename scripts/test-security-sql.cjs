// Real PostgreSQL/WASM execution with synthetic users. Never accesses Supabase.
const {test}=require('node:test'); const assert=require('node:assert/strict');
const fs=require('node:fs'); const {PGlite}=require('@electric-sql/pglite');
const A='11111111-1111-4111-8111-111111111111',B='22222222-2222-4222-8222-222222222222',ADMIN='33333333-3333-4333-8333-333333333333';
async function setup(t){
 const {pgcrypto}=require('@electric-sql/pglite/contrib/pgcrypto');
 const db=new PGlite({extensions:{pgcrypto}});t.after(()=>db.close());
 await db.exec('create extension pgcrypto');
 await db.exec(fs.readFileSync('scripts/fixtures/security-schema.sql','utf8'));
 await db.exec(fs.readFileSync('supabase/migrations/20260926_workshop.sql','utf8'));
 await db.exec('create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[])');
 for(const name of ['foundation','access','notebook','uploads','votes']) await db.exec(fs.readFileSync(`supabase/migrations/${{"foundation":"20260926100000","access":"20260926110000","notebook":"20260926120000","uploads":"20260926130000","votes":"20260926140000"}[name]}_security_${name}.sql`,'utf8'));
 await db.exec(fs.readFileSync('supabase/migrations/20260926150000_fix_public_creator_profiles.sql','utf8'));
 await db.exec(`insert into auth.users values('${A}','a@example.invalid'),('${B}','b@example.invalid'),('${ADMIN}','admin@example.invalid');
 insert into profiles(id,username,email,role,is_private,bio) values('${A}','alice','a@example.invalid','user',true,'private biography'),('${B}','bob','b@example.invalid','user',false,'public biography'),('${ADMIN}','admin','admin@example.invalid','admin',true,null);
 insert into newsletter_subscribers(email,token) values('synthetic@example.invalid',gen_random_uuid());
 insert into site_settings(id,maintenance_password) values('global','synthetic-password');`);
 await db.exec(`alter table auth.users add column banned_until timestamptz;
 create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id),not_after timestamptz);
 create table auth.mfa_factors(id uuid primary key,user_id uuid references auth.users(id),status text);
 insert into auth.sessions values('44444444-4444-4444-8444-444444444444','${ADMIN}',null);
 insert into auth.mfa_factors values('55555555-5555-4555-8555-555555555555','${ADMIN}','verified');
 create or replace function auth.jwt() returns jsonb language sql stable as
 'select jsonb_build_object(''aal'',coalesce(nullif(current_setting(''request.jwt.claim.aal'',true),''''),''aal1''),''session_id'',current_setting(''request.jwt.claim.session_id'',true))';
 create policy legacy_public_profiles on profiles for select to public using(is_private=false);
 set reznex.admin_owner_id='${ADMIN}';`);
 await db.exec(fs.readFileSync('supabase/migrations/20261011112437_admin_owner_lockdown.sql','utf8'));
 return db;
}
async function as(db,role,id='',aal='aal1',sessionId='44444444-4444-4444-8444-444444444444'){await db.exec(`reset role;set request.jwt.claim.sub='${id}';set request.jwt.claim.aal='${aal}';set request.jwt.claim.session_id='${sessionId}';set role ${role}`);}
const doc=JSON.stringify({title:'Test',body:'Synthetic',photos:[],checklist:[]});
test('SEC-13/14/03: public projection excludes secrets; own email and public authors remain readable',async t=>{
 const db=await setup(t); await as(db,'anon');
 for(const query of ['select email from profiles','select token from newsletter_subscribers','select maintenance_password from site_settings']) await assert.rejects(db.query(query),/permission denied/);
 const result=(await db.query('select username,avatar_url,bio from public_profiles order by username')).rows;
 assert.equal(result.find(r=>r.username==='alice').bio,null);assert.equal(result.find(r=>r.username==='bob').bio,'public biography');
 assert.equal((await db.query('select username from public_profiles where id=$1',[A])).rows[0].username,'alice');
 assert.equal((await db.query('select maintenance_mode from site_settings')).rows.length,1);
 await as(db,'authenticated',B);assert.equal((await db.query('select email from profiles')).rows.length,1);
 assert.equal((await db.query('select email from profiles')).rows[0].email,'b@example.invalid');
});
test('SEC-13: role/email/provider protected on UPDATE and forged role rejected on INSERT; admin requires MFA',async t=>{
 const db=await setup(t);await as(db,'authenticated',A);
 for(const update of ["role='admin'","email='forged@example.invalid'","provider='forged'"]) await assert.rejects(db.query('update profiles set '+update),/Protected profile|reserved for the configured owner/);
 await db.query("update profiles set bio='new own biography'");
 await as(db,'authenticated',ADMIN);assert.equal((await db.query('select * from profiles')).rows.length,1);
 await as(db,'authenticated',ADMIN,'aal2');assert.equal((await db.query('select * from profiles')).rows.length,3);
 await assert.rejects(db.query(`update profiles set role='admin' where id='${B}'`),/reserved for the configured owner/);
 await assert.rejects(db.query(`update profiles set role='user' where id='${ADMIN}'`),/Protected profile role/);
 await as(db,'postgres');await db.query(`delete from profiles where id='${A}'`);await as(db,'authenticated',A);
 await assert.rejects(db.query(`insert into profiles(id,role) values('${A}','admin')`),/reserved for the configured owner/);
});

test('Admin lockdown: legacy profile leak removed, configured owner only, private configuration inaccessible',async t=>{
 const db=await setup(t);
 await as(db,'authenticated',A,'aal2');
 assert.equal((await db.query('select count(email)::int as n from profiles')).rows[0].n,1);
 assert.equal((await db.query("select reznex_is_admin() as allowed")).rows[0].allowed,false);
 await assert.rejects(db.query('select * from reznex_private.admin_owner'),/permission denied/);
 await assert.rejects(db.query('select * from auth.sessions'),/permission denied/);
 await as(db,'service_role');
 await assert.rejects(db.query(`update reznex_private.admin_owner set user_id='${B}'`),/permission denied/);
 await as(db,'postgres');
 await db.exec(`alter table profiles disable trigger reznex_profile_identity;update profiles set role='admin' where id='${B}';alter table profiles enable trigger reznex_profile_identity;
 insert into auth.sessions values('66666666-6666-4666-8666-666666666666','${B}',null);
 insert into auth.mfa_factors values('77777777-7777-4777-8777-777777777777','${B}','verified');`);
 await as(db,'authenticated',B,'aal2','66666666-6666-4666-8666-666666666666');
 assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,false);
 assert.equal((await db.query('select count(*)::int as n from profiles')).rows[0].n,1);
});

test('Admin lockdown: missing, malformed, expired and revoked sessions deny access immediately',async t=>{
 const db=await setup(t);
 for(const sid of ['', 'malformed', '00000000-0000-4000-8000-000000000000']){
  await as(db,'authenticated',ADMIN,'aal2',sid);
  assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,false);
 }
 await as(db,'postgres');
 await db.exec("update auth.sessions set not_after=now()-interval '1 minute'");
 await as(db,'authenticated',ADMIN,'aal2');
 assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,false);
 await as(db,'postgres');await db.exec('update auth.sessions set not_after=null');
 await as(db,'authenticated',ADMIN,'aal2');
 assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,true);
 await assert.rejects(db.query(`delete from profiles where id='${ADMIN}'`),/Owner profile cannot be deleted/);
 await as(db,'postgres');await db.exec('delete from auth.sessions');
 await as(db,'authenticated',ADMIN,'aal2');
 assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,false);
});

test('Admin lockdown: MFA removal and account ban invalidate admin authorization',async t=>{
 const db=await setup(t);
 await db.exec(`update auth.users set banned_until=now()+interval '1 day' where id='${ADMIN}'`);
 await as(db,'authenticated',ADMIN,'aal2');
 assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,false);
 await as(db,'postgres');await db.exec(`update auth.users set banned_until=null;delete from auth.mfa_factors`);
 await as(db,'authenticated',ADMIN,'aal2');
 assert.equal((await db.query('select reznex_is_admin() as allowed')).rows[0].allowed,false);
});
test('SEC-01/10: chat owner isolation and no browser plaintext writes',async t=>{
 const db=await setup(t);const chat='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
 await db.exec(`insert into chats(id,user_id) values('${chat}','${A}');insert into messages(chat_id,role,content) values('${chat}','user','synthetic ciphertext');`);
 await as(db,'authenticated',B);assert.equal((await db.query('select * from chats')).rows.length,0);assert.equal((await db.query('select * from messages')).rows.length,0);
 assert.equal((await db.query('delete from chats returning id')).rows.length,0);
 await assert.rejects(db.query(`insert into messages(chat_id,content) values('${chat}','forged')`),/permission denied/);
 await as(db,'authenticated',A);assert.equal((await db.query('select * from messages')).rows.length,1);
});
test('SEC-11: shared quota atomic exhaustion, private state and service-only RPC',async t=>{
 const db=await setup(t);await as(db,'service_role');
 for(let i=0;i<4;i++){const r=(await db.query("select consume_security_quota('test',3,60) as r")).rows[0].r;assert.equal(r.allowed,i<3);}
 await as(db,'authenticated',A);await assert.rejects(db.query("select consume_security_quota('test',3,60)"),/permission denied/);await assert.rejects(db.query('select * from reznex_private.security_quotas'),/permission denied/);
});
test('SEC-15: browser upload/upsert blocked, ownership checked for delete and public files readable',async t=>{
 const db=await setup(t);await db.query('insert into storage.objects(bucket_id,name) values($1,$2)',['avatars',A+'/test.png']);
 await as(db,'authenticated',B);await assert.rejects(db.query('insert into storage.objects(bucket_id,name) values($1,$2)',['avatars',B+'/bypass.svg']),/row-level security/);
 assert.equal((await db.query('update storage.objects set name=$1 returning id',['forged'])).rows.length,0);
 assert.equal((await db.query('delete from storage.objects returning id')).rows.length,0);
 await as(db,'authenticated',A);assert.equal((await db.query('delete from storage.objects returning id')).rows.length,1);
});
test('SEC-06: direct content INSERT cannot bypass upload/moderation and cannot steal another owner receipt',async t=>{
 const db=await setup(t);
 await db.query("select record_approved_upload('https://storage.test/alice.png',$1,'memes','alice.png')",[A]);
 await as(db,'authenticated',A);
 await assert.rejects(db.query("insert into memes(user_id,image_url) values($1,'https://evil.test/bypass.svg')",[A]),/Upload verification required/);
 await db.query("insert into memes(user_id,image_url,title,category) values($1,'https://storage.test/alice.png','Synthetic','Test')",[A]);
 await as(db,'authenticated',B);
 await assert.rejects(db.query("insert into memes(user_id,image_url) values($1,'https://storage.test/alice.png')",[B]),/Upload verification required/);
 await assert.rejects(db.query("select record_approved_upload('forged',$1,'memes','x')",[B]),/permission denied/);
});
test('SEC-16: null revision, new tombstone, foreign owner rejected; delete clears body; quota includes tombstones',async t=>{
 const db=await setup(t);await as(db,'authenticated',A);const id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
 await db.query('select sync_workshop_note($1,0,$2,false)',[id,doc]);
 await assert.rejects(db.query('select sync_workshop_note($1,null,$2,false)',[id,doc]),/Invalid arguments/);
 await assert.rejects(db.query('select sync_workshop_note(gen_random_uuid(),0,$1,true)',[doc]),/Cannot create deleted/);
 await as(db,'authenticated',B);await assert.rejects(db.query('select sync_workshop_note($1,1,$2,false)',[id,doc]),/Access denied/);
 await as(db,'authenticated',A);await db.query('select sync_workshop_note($1,1,$2,true)',[id,doc]);assert.equal((await db.query('select document from workshop_notes')).rows[0].document.body,'');
 await db.query('select sync_workshop_note(gen_random_uuid(),0,$1,false) from generate_series(1,199)',[doc]);
 await assert.rejects(db.query('select sync_workshop_note(gen_random_uuid(),0,$1,false)',[doc]),/Notebook limit/);
});
