// Aggregate hosted logs only. No raw messages, account data, tokens or mutations.
const fs=require('node:fs');
if(!process.argv.includes('--live')) throw Error('Explicit --live required');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const ref=new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0];
if(!/^[a-z]{20}$/.test(ref)) throw Error('Unexpected project');
const resumeIndex=process.argv.indexOf('--resume');
const resumePath=resumeIndex<0?null:process.argv[resumeIndex+1];
if(resumePath&&!/^\.tmp\/security-incident\/logs-[0-9TZ.-]+\.json$/.test(resumePath)) throw Error('Unexpected resume file');
const previous=resumePath?JSON.parse(fs.readFileSync(resumePath,'utf8')):null;
const end=previous?new Date(previous.windows[0].until):new Date(); end.setUTCSeconds(0,0);
const result={checkedAt:new Date().toISOString(),windows:previous?previous.windows.filter(w=>w.status===200&&!w.queryError):[],limitation:'Aggregate indicators only; absence is not proof of integrity. Empty windows may reflect retention.'};
const sql=`select source, count() as events, min(timestamp) as earliest, max(timestamp) as latest,
countIf(match(event_message, '(?i)php://|base64_decode|gzinflate|shell_exec|/dev/shm|authorized_keys|/etc/passwd')) as suspicious_text,
countIf(match(event_message, '(?i)authentication failed|password authentication failed|permission denied')) as auth_failures,
countIf(toInt32OrZero(log_attributes['response.status_code']) >= 500) as server_errors
from logs group by source limit 30`;
(async()=>{
 for(let day=result.windows.length;day<30;day++){
  const until=new Date(end.getTime()-day*86400000),since=new Date(until.getTime()-86400000);
  const url=new URL(`https://api.supabase.com/v1/projects/${ref}/analytics/endpoints/logs`);
  url.searchParams.set('sql',sql);url.searchParams.set('iso_timestamp_start',since.toISOString());url.searchParams.set('iso_timestamp_end',until.toISOString());
  try{
   const r=await fetch(url,{headers:{Authorization:`Bearer ${env.SUPABASE_ACCESS_TOKEN||env.SUPABASE_ACCES_TOKEN}`},redirect:'error',signal:AbortSignal.timeout(30000)});
   const entry={since:since.toISOString(),until:until.toISOString(),status:r.status};
   if(r.ok){const v=await r.json();entry.queryError=!!v.error;entry.rows=(v.result||[]).map(x=>({source:x.source,events:x.events,earliest:x.earliest,latest:x.latest,suspicious_text:x.suspicious_text,auth_failures:x.auth_failures,server_errors:x.server_errors}));}
   else await r.body?.cancel();
   result.windows.push(entry);console.log(JSON.stringify({day,status:r.status,sources:entry.rows?.length,queryError:entry.queryError}));
   if(!r.ok||entry.queryError)break;
  }catch(e){result.windows.push({since:since.toISOString(),until:until.toISOString(),error:e.cause?.code||e.name});break;}
 }
 fs.mkdirSync('.tmp/security-incident',{recursive:true});
 const file='.tmp/security-incident/logs-'+result.checkedAt.replace(/[:.]/g,'-')+'.json';
 fs.writeFileSync(file,JSON.stringify(result,null,2)+'\n');console.log(file);
})().catch(e=>{console.error(e.name);process.exitCode=1;});
