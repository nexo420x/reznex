const fs=require('node:fs');const crypto=require('node:crypto');const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const base=env.NEXT_PUBLIC_SUPABASE_URL;
async function rest(path,key=env.NEXT_PUBLIC_SUPABASE_ANON_KEY,body){return fetch(base+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(15000)});}
(async()=>{
 const results={};
 for(const [name,path] of [['publicProfiles','public_profiles?select=id,username,avatar_url,is_private&limit=1'],['projectAuthorJoin','projects?select=id,profiles:public_profiles!projects_user_id_fkey(username,avatar_url)&limit=1'],['memeAuthorJoin','memes?select=id,profiles:public_profiles!memes_user_id_fkey(username,avatar_url)&limit=1'],['antennaPublicRead','antennas?select=id,user_id&limit=1']]){
  const response=await rest(path);results[name]={status:response.status};if(!response.ok){const error=await response.json();results[name].code=error.code;}
 }
 const bucket='security-test:'+crypto.randomUUID();const body={bucket,max_requests:5,window_seconds:60};
 const denied=await rest('rpc/consume_security_quota',undefined,body);results.anonymousQuotaRpcDenied=denied.status>=400;
 const calls=await Promise.all(Array.from({length:12},async()=>{const r=await rest('rpc/consume_security_quota',env.SUPABASE_SERVICE_ROLE_KEY,body);if(!r.ok)throw Error('Quota HTTP '+r.status);return r.json();}));
 results.concurrentQuota={requests:12,allowed:calls.filter(r=>r.allowed).length,rejected:calls.filter(r=>!r.allowed).length};
 fs.writeFileSync('.tmp/security-db/foundation-check.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results));
 if(Object.values(results).some(v=>v?.status&&v.status!==200)||!results.anonymousQuotaRpcDenied||results.concurrentQuota.allowed!==5)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1;});
