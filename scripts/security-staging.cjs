// Isolated security staging. Never copies production rows or provider credentials.
const fs=require('node:fs'),crypto=require('node:crypto');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const token=env.SUPABASE_ACCESS_TOKEN||env.SUPABASE_ACCES_TOKEN;
const dir='.tmp/security-staging';fs.mkdirSync(dir,{recursive:true});
async function api(path,method='GET',body){const r=await fetch('https://api.supabase.com'+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(60000)});const d=await r.json();if(!r.ok){if(path.endsWith('/database/query'))fs.writeFileSync(dir+'/bootstrap-error.json',JSON.stringify(d));throw Error('Management API '+r.status+' '+path);}return d;}
(async()=>{
 if(process.argv[2]==='create'){
  if(fs.existsSync(dir+'/project.json'))throw Error('Staging already recorded; inspect instead');
  const productionRef=new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0];
  const projects=await api('/v1/projects');const production=projects.find(p=>p.id===productionRef);if(!production)throw Error('Production organization not found');
  const org=await api('/v1/organizations/'+production.organization_id);
  if(org.plan!=='free')throw Error('Only a confirmed free organization is allowed');
  if(projects.some(p=>p.name==='reznex-security-staging'))throw Error('Existing staging project needs inspection');
  const password=crypto.randomBytes(32).toString('base64url');
  fs.writeFileSync(dir+'/database-password',password,{mode:0o600});
  const project=await api('/v1/projects','POST',{name:'reznex-security-staging',organization_slug:production.organization_id,db_pass:password,region:production.region,desired_instance_size:'nano'});
  if(project.id===productionRef)throw Error('Unexpected production reference');
  fs.writeFileSync(dir+'/project.json',JSON.stringify(project,null,2));console.log(JSON.stringify({created:true,id:project.id,status:project.status,plan:org.plan}));
 }else if(process.argv[2]==='configure'){
  const project=JSON.parse(fs.readFileSync(dir+'/project.json'));const ref=project.id;
  if(ref===new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0]||project.name!=='reznex-security-staging')throw Error('Refusing non-staging project');
  const keys=await api('/v1/projects/'+ref+'/api-keys?reveal=true');
  const pools=await api('/v1/projects/'+ref+'/config/database/pooler');
  const pool=pools.find(p=>p.pool_mode==='session')||pools.find(p=>p.database_type==='PRIMARY');if(!pool)throw Error('Pooler unavailable');
  const url=new URL(pool.connection_string);url.port='5432';url.password=fs.readFileSync(dir+'/database-password','utf8');
  const output={SECURITY_STAGING_REF:ref,SECURITY_TEST_URL:'http://127.0.0.1:3003',NEXT_PUBLIC_SUPABASE_URL:'https://'+ref+'.supabase.co',NEXT_PUBLIC_SUPABASE_ANON_KEY:keys.find(k=>k.name==='anon')?.api_key,SUPABASE_SERVICE_ROLE_KEY:keys.find(k=>k.name==='service_role')?.api_key,SUPABASE_DB_URL:url.href,SUPABASE_DB_CA_FILE:env.SUPABASE_DB_CA_FILE,CHAT_ENCRYPTION_KEY:crypto.randomBytes(32).toString('hex'),MAINTENANCE_SIGNING_KEY:crypto.randomBytes(32).toString('hex'),NEWSLETTER_SIGNING_KEY:crypto.randomBytes(32).toString('hex'),RESEND_API_KEY:'re_staging_disabled'};
  if(!output.NEXT_PUBLIC_SUPABASE_ANON_KEY||!output.SUPABASE_SERVICE_ROLE_KEY)throw Error('Missing staging API keys');
  if(fs.existsSync('.env.security-staging.local'))throw Error('Do not replace existing staging secrets');
  fs.writeFileSync('.env.security-staging.local',Object.entries(output).map(([k,v])=>k+'='+JSON.stringify(v)).join('\n')+'\n',{mode:0o600});
  console.log(JSON.stringify({configured:true,ref,poolHost:url.hostname}));
 }else if(process.argv[2]==='bootstrap'){
  const project=JSON.parse(fs.readFileSync(dir+'/project.json'));const ref=project.id;
  if(ref===new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0]||project.name!=='reznex-security-staging')throw Error('Refusing non-staging project');
  // Public schema only: keep the real Supabase auth/storage system schemas intact.
  const fixture=fs.readFileSync('scripts/fixtures/security-schema.sql','utf8');
  const schema=fixture.slice(fixture.indexOf('create type public.'));
  const snapshot=JSON.parse(fs.readFileSync('.tmp/security-db/schema-before.json'));
  const migrations=['20260926_workshop.sql',...fs.readdirSync('supabase/migrations').filter(n=>/^20260926[0-9]{6}_security_.*\.sql$/.test(n)).sort()];
  let query='begin;\n'+schema+'\n';
  for(const file of migrations)query+=fs.readFileSync('supabase/migrations/'+file,'utf8').replace(/^begin;\s*$/gmi,'').replace(/^commit;\s*$/gmi,'')+'\n';
  query+=snapshot.functions.find(f=>f.proname==='handle_new_user').definition+';\n';
  query+='create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();\n';
  for(const b of snapshot.buckets){if(!/^[a-zA-Z_-]+$/.test(b.id))throw Error('Unexpected bucket');query+=`insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('${b.id}','${b.id}',true,8388608,array['image/png','application/octet-stream']) on conflict(id) do nothing;\n`;}
  query+="insert into public.site_settings(id,maintenance_mode) values('global',false);\nnotify pgrst,'reload schema';\ncommit;";
  fs.writeFileSync(dir+'/bootstrap.sql',query);
  await api('/v1/projects/'+ref+'/database/query','POST',{query});
  console.log(JSON.stringify({bootstrapped:true,ref,migrations}));
 }else if(process.argv[2]==='status'){
  const ref=JSON.parse(fs.readFileSync(dir+'/project.json')).id;
  const projects=await api('/v1/projects');const project=projects.find(p=>p.id===ref);console.log(JSON.stringify({id:ref,status:project?.status}));
 }else throw Error('Use create, configure, bootstrap or status');
})().catch(e=>{console.error(e.message);process.exitCode=1;});
