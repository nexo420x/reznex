// Controlled live tests: private synthetic users, no email/LLM calls or public posts.
// SQL content mutations are rolled back. Cleanup only touches IDs created by this run.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {createClient}=require('@supabase/supabase-js');const {Client}=require('pg');
if(!process.argv.includes('--staging'))throw Error('Explicit --staging required; production accounts are forbidden');
const production=require('dotenv').parse(fs.readFileSync('.env.local'));
const env=require('dotenv').parse(fs.readFileSync('.env.security-staging.local'));
const stagingRef=env.SECURITY_STAGING_REF;
if(!stagingRef||new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname!==stagingRef+'.supabase.co'||env.NEXT_PUBLIC_SUPABASE_URL===production.NEXT_PUBLIC_SUPABASE_URL)throw Error('Isolated staging required');
if(new URL(env.SUPABASE_DB_URL).username!=='postgres.'+stagingRef)throw Error('Staging SQL target mismatch');
if(env.SECURITY_TEST_URL!=='http://127.0.0.1:3003')throw Error('Only isolated local staging app is allowed');
Object.assign(process.env,env);
const {loader}=require('./security-test-helpers.cjs');const cipher=loader()('lib/chat-crypto.ts');
const service=createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
const sqlUrl=new URL(env.SUPABASE_DB_URL);for(const k of ['sslmode','sslcert','sslkey','sslrootcert'])sqlUrl.searchParams.delete(k);
const sql=new Client({connectionString:sqlUrl.href,ssl:{rejectUnauthorized:true,ca:fs.readFileSync(env.SUPABASE_DB_CA_FILE,'utf8')},connectionTimeoutMillis:10000,statement_timeout:10000});
const batch=crypto.randomUUID();const created=[];const results={};const root=env.SECURITY_TEST_URL;
async function web(path,session,body,method){return fetch(root+path,{method:method||(body?'POST':'GET'),redirect:'manual',headers:{origin:root,'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(20000)});}
async function actor(label){const address=`security-${batch.slice(0,8)}-${label}@example.invalid`;const password=crypto.randomBytes(24).toString('hex');
 const r=await service.auth.admin.createUser({email:address,password,email_confirm:true,user_metadata:{username:`security-${batch.slice(0,8)}-${label}`,security_test_batch:batch}});if(r.error)throw Error('Create synthetic user: '+r.error.code);
 created.push(r.data.user.id);fs.writeFileSync('.tmp/security-db/live-test-cleanup.json',JSON.stringify({batch,ids:created}));
 await sql.query('update public.profiles set is_private=true where id=$1',[r.data.user.id]);
 const client=createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.NEXT_PUBLIC_SUPABASE_ANON_KEY,{auth:{persistSession:false,autoRefreshToken:false}});const login=await client.auth.signInWithPassword({email:address,password});if(login.error)throw Error('Synthetic login: '+login.error.code);
 return {id:r.data.user.id,client,session:login.data.session};
}
function totp(secret){const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';let bits='';for(const c of secret.replace(/=+$/,'').toUpperCase())bits+=alphabet.indexOf(c).toString(2).padStart(5,'0');const bytes=[];for(let i=0;i+8<=bits.length;i+=8)bytes.push(parseInt(bits.slice(i,i+8),2));const counter=Buffer.alloc(8);counter.writeBigUInt64BE(BigInt(Math.floor(Date.now()/30000)));const mac=crypto.createHmac('sha1',Buffer.from(bytes)).update(counter).digest();const offset=mac[19]&15;return String((mac.readUInt32BE(offset)&0x7fffffff)%1000000).padStart(6,'0');}
(async()=>{
 await sql.connect();const a=await actor('a'),b=await actor('b');
 const own=await a.client.from('profiles').select('email').eq('id',a.id);assert.equal(own.data?.length,1);
 const foreign=await b.client.from('profiles').select('email').eq('id',a.id);assert.equal(foreign.data?.length,0);results.privateProfileIsolation=true;
 for(const values of [{role:'admin'},{email:'forged@example.invalid'},{provider:'forged'}]){const r=await a.client.from('profiles').update(values).eq('id',a.id);assert.ok(r.error);}
 results.profileEscalationBlocked=true;
 const chat=crypto.randomUUID();await sql.query('insert into public.chats(id,user_id,title) values($1,$2,$3)',[chat,a.id,cipher.encryptText('Synthetic security test')]);
 await sql.query("insert into public.messages(chat_id,role,content) values($1,'user',$2)",[chat,cipher.encryptText('Synthetic message')]);
 await sql.query('begin');await sql.query("select set_config('request.jwt.claim.sub',$1,true),set_config('request.jwt.claims',$2,true)",[b.id,JSON.stringify({sub:b.id,role:'authenticated',aal:'aal1'})]);await sql.query('set local role authenticated');
 results.chatSqlBCount=(await sql.query('select id from public.chats where id=$1',[chat])).rows.length;assert.equal(results.chatSqlBCount,0);
 results.chatSqlBDeleteCount=(await sql.query('delete from public.chats where id=$1 returning id',[chat])).rows.length;assert.equal(results.chatSqlBDeleteCount,0);
 await sql.query('reset role');await sql.query("select set_config('request.jwt.claim.sub',$1,true),set_config('request.jwt.claims',$2,true)",[a.id,JSON.stringify({sub:a.id,role:'authenticated',aal:'aal1'})]);await sql.query('set local role authenticated');
 results.chatSqlACount=(await sql.query('select id from public.chats where id=$1',[chat])).rows.length;assert.equal(results.chatSqlACount,1);
 await sql.query('rollback');results.stagingDatabaseChatIsolation=true;
 if(process.argv.includes('--staging-sql')){console.log(JSON.stringify({passed:results,syntheticUsers:created.length,scope:'Supabase staging database'}));return;}
 const bRead=await web('/api/chats/'+chat,b.session),aRead=await web('/api/chats/'+chat,a.session),bDelete=await web('/api/chats/'+chat,b.session,{},'DELETE'),bWrite=await web('/api/chat',b.session,{chatId:chat,messages:[{role:'user',content:'Synthetic ownership probe'}]});
 results.chatStatuses=[bRead.status,aRead.status,bDelete.status,bWrite.status];
 assert.equal(bRead.status,404);assert.equal(aRead.status,200);assert.equal(bDelete.status,404);assert.equal(bWrite.status,404);
 results.chatIsolation=true;
 for(const path of ['/api/chat','/api/invite','/api/uploads','/api/scan','/api/moderate'])assert.equal((await web(path,null,{})).status,401);
 results.anonymousPaidActionsBlocked=true;
 const directPath=a.id+'/security-direct-'+batch+'.png';
 const direct=await a.client.storage.from('avatars').upload(directPath,Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Zl1sAAAAASUVORK5CYII=','base64'),{contentType:'image/png'});
 if(!direct.error)await service.storage.from('avatars').remove([directPath]);assert.ok(direct.error);results.directStorageWriteBlocked=true;
 const keyResponse=await web('/api/user/api-keys',a.session,{name:'Synthetic security test',scopes:['projects']});assert.equal(keyResponse.status,200);const key=await keyResponse.json();
 const activity=await fetch(root+'/api/v1/activity',{headers:{'x-api-key':key.apiKey},signal:AbortSignal.timeout(20000)});assert.equal(activity.status,200);assert.match(activity.headers.get('cache-control'),/no-store/);assert.equal((await activity.json()).user,undefined);
 assert.equal((await web('/api/user/api-keys',a.session,{keyId:key.keyInfo.id},'DELETE')).status,200);
 assert.equal((await fetch(root+'/api/v1/activity',{headers:{'x-api-key':key.apiKey},signal:AbortSignal.timeout(20000)})).status,401);results.apiScopeCacheRevocation=true;
 // Real SQL engine and real policies; synthetic public content never commits.
 await sql.query('begin');await sql.query("select set_config('request.jwt.claim.sub',$1,true),set_config('request.jwt.claims',$2,true)",[a.id,JSON.stringify({sub:a.id,role:'authenticated',aal:'aal1'})]);await sql.query('set local role authenticated');
 await sql.query("insert into public.projects(user_id,title,slug,description) values($1,'Synthetic transaction',$2,'Synthetic')",[a.id,'security-'+batch]);
 await sql.query('rollback');results.legitimateProjectInsertRolledBack=true;
 await sql.query("update public.profiles set role='admin' where id=$1",[a.id]);
 assert.equal((await web('/api/newsletter/send-digest',a.session,{})).status,403);
 const factor=await a.client.auth.mfa.enroll({factorType:'totp',friendlyName:'Synthetic security validation'});if(factor.error)throw Error('MFA enrollment: '+factor.error.code);
 const verified=await a.client.auth.mfa.challengeAndVerify({factorId:factor.data.id,code:totp(factor.data.totp.secret)});if(verified.error)throw Error('MFA verification: '+verified.error.code);
 const elevated=await a.client.auth.getSession();
 // Invalid body stops at validation immediately after authorization; no email is sent.
 assert.equal((await web('/api/newsletter/send-digest',elevated.data.session,{})).status,400);results.realAdminMfaEnforced=true;
 console.log(JSON.stringify({passed:results,syntheticUsers:created.length}));
})().catch(error=>{console.error('Live regression failed:',error.code||error.message);process.exitCode=1;}).finally(async()=>{
 await sql.query('rollback').catch(()=>{});
 for(const id of created){
  const check=await service.auth.admin.getUserById(id);
  if(check.data?.user?.user_metadata?.security_test_batch!==batch){process.exitCode=1;continue;}
  await sql.query('delete from public.chats where user_id=$1',[id]);await sql.query('delete from public.user_api_keys where user_id=$1',[id]);await sql.query('delete from public.profiles where id=$1',[id]);
  const removed=await service.auth.admin.deleteUser(id);if(removed.error)process.exitCode=1;
 }
 await sql.end();fs.writeFileSync('docs/security/live-regression-2026-09-26.json',JSON.stringify({checkedAt:new Date().toISOString(),results,syntheticUsersCreated:created.length,success:!process.exitCode},null,2));
});
