// No valid sessions, mutations, emails or private content. Only bounded denial checks.
const fs=require('node:fs'),assert=require('node:assert/strict');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const base='https://www.reznex.ro';
const ref=new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0];
const encode=value=>Buffer.from(JSON.stringify(value)).toString('base64url');
const fakeJwt=encode({alg:'HS256',typ:'JWT'})+'.'+encode({sub:'00000000-0000-4000-8000-000000000001',role:'authenticated',aal:'aal2',exp:Math.floor(Date.now()/1000)+3600,user_metadata:{role:'admin'}})+'.invalid-signature';
const fakeCookie=`sb-${ref}-auth-token=base64-${encode({access_token:fakeJwt,refresh_token:'invalid-refresh-token',expires_at:Math.floor(Date.now()/1000)+3600,user:{id:'00000000-0000-4000-8000-000000000001',role:'admin'}})}`;
const checks=[];
(async()=>{
 for(const forged of [false,true]){
  for(const path of ['/admin','/admin/users','/admin/projects','/admin/chats','/admin/logs','/admin/analytics','/admin/newsletter','/admin/chats?_rsc=security-audit']){
   const r=await fetch(base+path,{redirect:'manual',headers:{...(forged?{cookie:fakeCookie,'x-admin':'true','x-role':'admin'}:{}),...(path.includes('_rsc=')?{RSC:'1'}:{})},signal:AbortSignal.timeout(15000)});
   const location=r.headers.get('location');const cache=r.headers.get('cache-control');await r.body?.cancel();
   checks.push({path,forgedCookie:forged,status:r.status,location,cacheControl:cache});
   assert.equal(r.status,307,path);assert.equal(new URL(location,base).pathname,'/login',path);assert.match(cache,/private.*no-store/,path);
  }
  for(const [path,method] of [['/api/admin/analytics','GET'],['/api/admin/analytics/search-console','GET'],['/api/admin/maintenance','POST'],['/api/newsletter/status','POST'],['/api/newsletter/send-digest','POST']]){
   const r=await fetch(base+path,{method,redirect:'manual',headers:{origin:base,'content-type':'application/json',...(forged?{cookie:fakeCookie,'x-admin':'true'}:{})},...(method==='POST'?{body:'{}'}:{}),signal:AbortSignal.timeout(15000)});
   const cache=r.headers.get('cache-control');await r.body?.cancel();
   checks.push({path,method,forgedCookie:forged,status:r.status,cacheControl:cache});
   assert.equal(r.status,403,path);assert.match(cache,/private.*no-store/,path);
  }
 }
 for(const path of ['/en/admin/users','/ro/admin/chats']){
  const r=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(15000)});
  checks.push({path,status:r.status,cacheControl:r.headers.get('cache-control')});await r.body?.cancel();
  assert.equal(r.status,307);assert.match(r.headers.get('cache-control'),/private.*no-store/);
 }
 for(const [path,expected] of [['profiles?select=email&limit=1','denied'],['public_profiles?select=id&limit=1',200],['rpc/reznex_is_admin','false']]){
  const r=await fetch(env.NEXT_PUBLIC_SUPABASE_URL+'/rest/v1/'+path,{headers:{apikey:env.NEXT_PUBLIC_SUPABASE_ANON_KEY,Authorization:'Bearer '+env.NEXT_PUBLIC_SUPABASE_ANON_KEY},signal:AbortSignal.timeout(15000)});
  checks.push({supabaseResource:path,status:r.status});
  if(expected==='denied'){await r.body?.cancel();assert.ok([401,403].includes(r.status));}
  else if(expected==='false'){assert.equal(r.status,200);assert.equal(await r.json(),false);}
  else{await r.body?.cancel();assert.equal(r.status,expected);}
 }
 const result={checkedAt:new Date().toISOString(),passed:true,checks};
 fs.writeFileSync('docs/security/admin-live-http-2026-10-11.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({passed:true,checks:checks.length,pagesAndApisBlockAnonymousAndForgedCookies:true,adminNoStore:true,publicProjectionWorks:true,anonymousAdminRpcFalse:true}));
})().catch(error=>{
 fs.writeFileSync('.tmp/admin-http-failure.json',JSON.stringify({checkedAt:new Date().toISOString(),checks,error:error.message},null,2));
 console.error('Admin live verification failed:',error.message);process.exitCode=1;
});
