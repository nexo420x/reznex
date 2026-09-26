// Watches the explicitly named commit, then applies the reviewed release migration.
const fs=require('node:fs');const {execFileSync}=require('node:child_process');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const [project]=JSON.parse(fs.readFileSync('.tmp/security-vercel/projects.json'));
const sha=process.argv[2];if(!/^[0-9a-f]{40}$/.test(sha||''))throw Error('Exact release commit required');
async function api(path){const r=await fetch('https://api.vercel.com'+path,{headers:{Authorization:'Bearer '+env.VERCEL_TOKEN},signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Vercel HTTP '+r.status);return r.json();}
(async()=>{
 let last='';for(let attempt=0;attempt<80;attempt++){
  const result=await api('/v6/deployments?projectId='+project.id+'&limit=10');
  const d=result.deployments.find(d=>d.meta?.githubCommitSha===sha&&d.target==='production');
  const state=d?.state||'WAITING';if(state!==last){console.log(JSON.stringify({state,deploymentId:d?.uid}));last=state;}
  if(['ERROR','CANCELED'].includes(state))throw Error('Release build '+state);
  if(state==='READY'){
   const p=await api('/v9/projects/'+project.id);
   if(p.targets?.production?.id!==d.uid)throw Error('Deployment ready but production points elsewhere');
   const response=await fetch('https://www.reznex.ro/api/check-email',{method:'POST',headers:{origin:'https://www.reznex.ro','content-type':'application/json'},body:'{}',signal:AbortSignal.timeout(15000)});
   if(response.status===410){
    const output=execFileSync(process.execPath,['scripts/security-db.cjs','apply-release'],{encoding:'utf8',stdio:['ignore','pipe','pipe']});console.log(output.trim());
    fs.writeFileSync('docs/security/deployment-2026-09-26.json',JSON.stringify({commit:sha,deploymentId:d.uid,url:d.url,ready:true,sqlApplied:true,checkedAt:new Date().toISOString(),ssoProtection:p.ssoProtection,autoAssignCustomDomains:p.autoAssignCustomDomains},null,2));
    console.log('Release application and database checks ready');return;
   }
  }
  await new Promise(resolve=>setTimeout(resolve,10000));
 }
 throw Error('Deployment did not become ready within the monitoring window');
})().catch(e=>{console.error('Release stopped:',e.status||e.message);if(e.stderr)console.error(String(e.stderr).slice(0,300));process.exitCode=1;});
