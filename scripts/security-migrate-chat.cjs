// Run only after the new deployment is serving production and old deployments are protected.
// Re-encrypts in-place in small transactions; validates round trips; never logs content.
const fs=require('node:fs'),crypto=require('node:crypto');const {Client}=require('pg');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));Object.assign(process.env,env);
const {loader}=require('./security-test-helpers.cjs');const cipher=loader()('lib/chat-crypto.ts');
if(!process.argv.includes('--apply'))throw Error('Explicit --apply required after deployment');
const url=new URL(env.SUPABASE_DB_URL);for(const key of ['sslmode','sslcert','sslkey','sslrootcert'])url.searchParams.delete(key);
const db=new Client({connectionString:url.href,ssl:{rejectUnauthorized:true,ca:fs.readFileSync(env.SUPABASE_DB_CA_FILE,'utf8')},connectionTimeoutMillis:10000,statement_timeout:15000});
(async()=>{
 await db.connect();const counts={messages:0,titles:0};
 for(const [table,column,label] of [['messages','content','messages'],['chats','title','titles']]){
  for(;;){
   await db.query('begin');const result=await db.query(`select id,${column} as value from public.${table} where ${column} not like 'v2:%' order by id limit 100 for update skip locked`);
   if(!result.rows.length){await db.query('commit');break;}
   for(const row of result.rows){
    const plain=column==='content'&&/^[a-f0-9]{32}:[a-f0-9]+$/i.test(row.value)?cipher.decryptText(row.value):row.value;
    const encrypted=cipher.encryptText(plain);if(cipher.decryptText(encrypted)!==plain)throw Error('Round-trip verification failed');
    await db.query(`update public.${table} set ${column}=$1 where id=$2`,[encrypted,row.id]);counts[label]++;
   }
   await db.query('commit');
  }
 }
 console.log(JSON.stringify({migrated:counts,roundTripsVerified:true}));
 fs.writeFileSync('docs/security/chat-migration-2026-09-26.json',JSON.stringify({checkedAt:new Date().toISOString(),migrated:counts,roundTripsVerified:true},null,2));
})().catch(async e=>{await db.query('rollback').catch(()=>{});console.error('Migration failed:',e.code||e.name);process.exitCode=1;}).finally(()=>db.end());
