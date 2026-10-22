// Explicit, bounded inspection. No mutations, payloads, user identifiers or secrets in output.
const fs = require('node:fs');
const { Client } = require('pg');
if (!process.argv.includes('--live')) throw Error('Explicit --live required');
const env = require('dotenv').parse(fs.readFileSync('.env.local'));
const output = { checkedAt: new Date().toISOString(), scope: 'Read-only metadata and aggregate counters; not host forensics', http: [] };
const errorCode = e => e.code || e.cause?.code || e.name;
async function get(url, token) {
  const r = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {}, redirect: 'manual', signal: AbortSignal.timeout(15000) });
  return r;
}
async function database() {
  const url = new URL(env.SUPABASE_DB_URL);
  if (!/\.(supabase\.co|supabase\.com)$/.test(url.hostname)) throw Error('Unexpected DB host');
  for (const key of ['sslmode','sslcert','sslkey','sslrootcert']) url.searchParams.delete(key);
  const db = new Client({ connectionString: url.href, ssl: { rejectUnauthorized: true, ...(env.SUPABASE_DB_CA_FILE ? { ca: fs.readFileSync(env.SUPABASE_DB_CA_FILE, 'utf8') } : {}) }, connectionTimeoutMillis: 10000, statement_timeout: 15000 });
  output.database = {};
  try {
    await db.connect(); await db.query('begin read only');
    // Savepoints keep an unavailable optional source from hiding other evidence.
    async function query(name, sql) {
      await db.query('savepoint audit_step');
      try { output.database[name] = (await db.query(sql)).rows; }
      catch (e) { await db.query('rollback to savepoint audit_step'); output.database[name] = { error: errorCode(e) }; }
      await db.query('release savepoint audit_step');
    }
    await query('version', 'select version() as version, current_user as inspection_role');
    await query('roles', "select rolname,rolsuper,rolcreaterole,rolcreatedb,rolcanlogin,rolbypassrls from pg_roles order by rolname");
    await query('buckets', 'select id,public,file_size_limit,allowed_mime_types from storage.buckets order by id');
    await query('policies', "select schemaname,tablename,policyname,permissive,roles,cmd,qual,with_check from pg_policies where schemaname in ('public','storage') order by 1,2,3");
    await query('auditWindow', "select min(created_at) as earliest,max(created_at) as latest,count(*)::int as retained,count(*) filter(where created_at >= now()-interval '30 days')::int as last_30_days from public.audit_logs");
    await query('auditIndicators', "select count(*) filter(where action ~* '(fail|denied|error)')::int as failure_label,count(*) filter(where action ~* '(admin|role|permission|delete)')::int as privileged_label,count(*) filter(where description ~* '(php://|base64_decode|gzinflate|shell_exec|/dev/shm|/var/tmp|authorized_keys|/etc/passwd)')::int as suspicious_text from public.audit_logs where created_at >= now()-interval '30 days'");
    await query('authWindow', "select min(created_at) as earliest,max(created_at) as latest,count(*)::int as retained,count(*) filter(where created_at >= now()-interval '30 days')::int as last_30_days from auth.audit_log_entries");
    // Category counts, never raw payloads, emails, IPs or tokens.
    await query('authActions', "select left(payload->>'action',80) as action,count(*)::int as count from auth.audit_log_entries where created_at >= now()-interval '30 days' group by 1 order by 2 desc limit 40");
    await query('auditColumns', "select column_name,data_type from information_schema.columns where table_schema='public' and table_name='audit_logs'");
    await query('executableObjectCounts', "select bucket_id,count(*)::int as count from storage.objects where name ~* '\\.(php[0-9]*|phtml|phar|cgi|asp|aspx|jsp|exe|sh)(\\.|$)' group by bucket_id");
    await query('cron', "select jobid,active,schedule from cron.job order by jobid");
    await db.query('rollback');
  } catch (e) { output.database.error = errorCode(e); }
  finally { await db.end(); }
}
async function providers() {
  for (const [name,url,token] of [
    ['vercel','https://api.vercel.com/v9/projects?limit=100',env.VERCEL_TOKEN],
    ['supabase','https://api.supabase.com/v1/projects',env.SUPABASE_ACCESS_TOKEN || env.SUPABASE_ACCES_TOKEN],
  ]) {
    try {
      const r = await get(url,token); output[name] = { status: r.status };
      if (r.ok) {
        const data = await r.json();
        output[name].projects = (name === 'vercel' ? data.projects : data).filter(p => /reznex/i.test(p.name)).map(p => ({ name:p.name, id:p.id, framework:p.framework, nodeVersion:p.nodeVersion, region:p.region, status:p.status,
          production: p.targets?.production ? { id:p.targets.production.id, createdAt:p.targets.production.createdAt } : undefined }));
        if (name === 'supabase') for (const p of output[name].projects) {
          if (p.id !== new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname.split('.')[0]) continue;
          for (const [key,path] of [['backups','database/backups'],['network','network-restrictions'],['upgrade','upgrade/eligibility'],['advisors','advisors/security'],['auth','config/auth']]) {
            const r=await get(`https://api.supabase.com/v1/projects/${p.id}/${path}`,token); p[key]={status:r.status};
            if (!r.ok) { await r.body?.cancel(); continue; }
            const v=await r.json();
            if(key==='backups') Object.assign(p[key],{pitrEnabled:v.pitr_enabled,physicalBackupData:v.physical_backup_data,backups:(v.backups||[]).map(b=>({status:b.status,insertedAt:b.inserted_at,isPhysical:b.is_physical_backup}))});
            if(key==='network') Object.assign(p[key],{config:v.config,appliedAt:v.applied_at,restrictionStatus:v.status,entitlement:v.entitlement});
            if(key==='upgrade') Object.assign(p[key],v);
            if(key==='advisors') p[key].lints=(v.lints||[]).map(l=>({name:l.name,level:l.level,title:l.title,detail:l.detail,remediation:l.remediation}));
            if(key==='auth') for(const k of ['jwt_exp','password_min_length','password_hibp_enabled','security_captcha_enabled','mailer_autoconfirm','external_anonymous_users_enabled','mfa_totp_enroll_enabled','mfa_totp_verify_enabled']) p[key][k]=v[k];
          }
        }
        if (name === 'vercel') for (const p of output[name].projects) {
          if (!p.production?.id) continue;
          const detail = await get(`https://api.vercel.com/v13/deployments/${encodeURIComponent(p.production.id)}`,token);
          p.production.status = detail.status;
          if (detail.ok) {
            const d = await detail.json();
            Object.assign(p.production,{url:d.url,readyState:d.readyState,sha:d.meta?.githubCommitSha,framework:d.projectSettings?.framework,nodeVersion:d.projectSettings?.nodeVersion,
              runtimes:[...new Set((d.lambdas||[]).flatMap(x=>x.lambda?.runtime?[x.lambda.runtime]:x.runtime?[x.runtime]:[]))]});
          } else await detail.body?.cancel();
          for (const [key,path] of [['firewall',`/v1/security/firewall/config/active?projectId=${p.id}`],['logDrains','/v1/log-drains'],['environment',`/v10/projects/${p.id}/env?decrypt=false`]]) {
            const r = await get('https://api.vercel.com'+path,token); p[key]={status:r.status};
            if (r.ok) {
              const v=await r.json();
              if(key==='firewall') Object.assign(p[key],{enabled:v.firewallEnabled,ruleCount:v.rules?.length,managedRules:v.managedRules});
              if(key==='logDrains') p[key].count=Array.isArray(v)?v.filter(x=>!x.projectIds||x.projectIds.includes(p.id)).length:null;
              if(key==='environment') p[key].variables=(v.envs||[]).map(x=>({name:x.key,target:x.target,type:x.type}));
            } else await r.body?.cancel();
          }
        }
      } else await r.body?.cancel();
    } catch (e) { output[name] = { error: errorCode(e) }; }
  }
}
async function http() {
  for (const path of ['/', '/.env', '/.git/config', '/phpinfo.php', '/server-status', '/backup.sql', '/api/admin/analytics', '/api/chats', '/api/user/api-keys']) {
    try {
      const r = await get('https://www.reznex.ro'+path);
      output.http.push({path,status:r.status,headers:Object.fromEntries(['server','x-vercel-id','x-powered-by','cf-cache-status','cache-control','content-type','x-content-type-options','strict-transport-security','x-frame-options'].map(k=>[k,r.headers.get(k)]))});
      await r.body?.cancel();
    } catch (e) { output.http.push({path,error:errorCode(e)}); }
  }
}
(async()=>{
  await Promise.all([database(),providers(),http()]);
  fs.mkdirSync('.tmp/security-incident',{recursive:true});
  const file = '.tmp/security-incident/'+output.checkedAt.replace(/[:.]/g,'-')+'.json';
  fs.writeFileSync(file,JSON.stringify(output,null,2)+'\n');
  console.log(JSON.stringify({file,databaseError:output.database.error,vercel:output.vercel.status,supabase:output.supabase.status,http:output.http.map(({path,status,error})=>({path,status,error}))},null,2));
})().catch(e=>{console.error(errorCode(e));process.exitCode=1;});
