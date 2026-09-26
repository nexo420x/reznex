// Minimal Vercel metadata inspection. Never prints token or environment values.
const fs=require('node:fs');const env=require('dotenv').parse(fs.readFileSync('.env.local'));
async function api(path,options={}){const r=await fetch('https://api.vercel.com'+path,{...options,headers:{Authorization:'Bearer '+env.VERCEL_TOKEN,'Content-Type':'application/json'},signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('Vercel HTTP '+r.status);return r.json();}
(async()=>{
 if(process.argv[2]==='deployments'){
  const state=JSON.parse(fs.readFileSync('.tmp/security-vercel/release-before.json'));
  const result=await api('/v6/deployments?projectId='+state.projectId+'&limit=5');
  console.log(JSON.stringify(result.deployments.map(d=>({id:d.uid,url:d.url,state:d.state,target:d.target,sha:d.meta?.githubCommitSha}))));
  fs.writeFileSync('.tmp/security-vercel/deployments.json',JSON.stringify(result.deployments.map(d=>({id:d.uid,url:d.url,state:d.state,target:d.target,sha:d.meta?.githubCommitSha})),null,2));return;
 }
 if(process.argv[2]==='inspect-release'){
  const [project]=JSON.parse(fs.readFileSync('.tmp/security-vercel/projects.json'));
  const live=await api('/v9/projects/'+project.id);
  const state={projectId:project.id,name:project.name,productionId:live.targets?.production?.id,productionUrl:live.targets?.production?.url,autoAssignCustomDomains:live.autoAssignCustomDomains,ssoProtection:live.ssoProtection,protectionBypassConfigured:!!live.protectionBypass,repoId:live.link?.repoId,productionBranch:live.link?.productionBranch};
  const old=await fetch('https://'+state.productionUrl+'/api/chats',{redirect:'manual',signal:AbortSignal.timeout(15000)});state.deploymentUrlAnonymousStatus=old.status;
  fs.writeFileSync('.tmp/security-vercel/release-before.json',JSON.stringify(state,null,2));console.log(JSON.stringify(state));return;
 }
 if(process.argv[2]==='configure-secrets'){
  const projects=JSON.parse(fs.readFileSync('.tmp/security-vercel/projects.json'));if(projects.length!==1)throw Error('Ambiguous project');const project=projects[0];
  const result=await api(`/v10/projects/${project.id}/env?decrypt=false`);
  const names=['CHAT_ENCRYPTION_KEY','CHAT_LEGACY_ENCRYPTION_KEY','MAINTENANCE_SIGNING_KEY','NEWSLETTER_SIGNING_KEY'];
  for(const name of names){
   if((result.envs||[]).some(v=>v.key===name))throw Error('Existing '+name+' requires a rotation review');
   if(!env[name])throw Error('Missing local '+name);
  }
  await api(`/v10/projects/${project.id}/env`,{method:'POST',body:JSON.stringify(names.map(key=>({key,value:env[key],type:'sensitive',target:['production','preview']})))});
  console.log(JSON.stringify({configured:names,project:project.name,affects:'future deployments only'}));return;
 }
 if(process.argv[2]==='environment'){
  const projects=JSON.parse(fs.readFileSync('.tmp/security-vercel/projects.json'));if(projects.length!==1)throw Error('Ambiguous project');const project=projects[0];
  const result=await api(`/v10/projects/${project.id}/env?decrypt=false`);
  console.log(JSON.stringify((result.envs||[]).map(v=>({key:v.key,type:v.type,target:v.target}))));
  fs.writeFileSync('.tmp/security-vercel/env-metadata.json',JSON.stringify((result.envs||[]).map(v=>({id:v.id,key:v.key,type:v.type,target:v.target})),null,2));
  return;
 }
 let teams={teams:[]};try{teams=await api('/v2/teams?limit=50');}catch{}
 const scopes=[null,...teams.teams.map(t=>t.id)];let matches=[];
 for(const teamId of scopes){
  const q=teamId?'&teamId='+encodeURIComponent(teamId):'';
  let result;try{result=await api('/v9/projects?limit=100'+q);}catch{continue;}
  for(const p of result.projects||[])if(p.name.toLowerCase().includes('reznex')||p.link?.repo==='reznex')matches.push({id:p.id,name:p.name,teamId,link:p.link,targets:p.targets,framework:p.framework});
 }
 fs.mkdirSync('.tmp/security-vercel',{recursive:true});fs.writeFileSync('.tmp/security-vercel/projects.json',JSON.stringify(matches,null,2));
 console.log(JSON.stringify(matches.map(p=>({id:p.id,name:p.name,teamId:p.teamId,repo:p.link?.repo,productionId:p.targets?.production?.id,productionUrl:p.targets?.production?.url}))));
})().catch(e=>{console.error(e.message);process.exitCode=1;});
