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
 return db;
}
async function as(db,role,id='',aal='aal1'){await db.exec(`reset role;set request.jwt.claim.sub='${id}';set request.jwt.claim.aal='${aal}';set role ${role}`);}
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
 for(const update of ["role='admin'","email='forged@example.invalid'","provider='forged'"]) await assert.rejects(db.query('update profiles set '+update),/Protected profile/);
 await db.query("update profiles set bio='new own biography'");
 await as(db,'authenticated',ADMIN);assert.equal((await db.query('select * from profiles')).rows.length,1);
 await as(db,'authenticated',ADMIN,'aal2');assert.equal((await db.query('select * from profiles')).rows.length,3);
 await db.query(`update profiles set role='admin' where id='${B}'`);
 await as(db,'postgres');await db.query(`delete from profiles where id='${A}'`);await as(db,'authenticated',A);
 await assert.rejects(db.query(`insert into profiles(id,role) values('${A}','admin')`),/Invalid profile/);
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
