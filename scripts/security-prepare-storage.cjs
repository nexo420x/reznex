// Adds an empty private quarantine bucket; existing buckets and objects are unchanged.
const fs=require('node:fs');const env=require('dotenv').parse(fs.readFileSync('.env.local'));const {createClient}=require('@supabase/supabase-js');
(async()=>{const client=createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await client.storage.getBucket('upload-quarantine');if(data){if(data.public)throw Error('Quarantine unexpectedly public');console.log('Private quarantine already available');return;}
 if(error&&!['404','400'].includes(String(error.status)))throw Error('Cannot inspect bucket');
 const created=await client.storage.createBucket('upload-quarantine',{public:false,fileSizeLimit:8388608,allowedMimeTypes:['application/octet-stream']});if(created.error)throw Error('Cannot create private quarantine');console.log('Private quarantine prepared');
})().catch(e=>{console.error(e.message);process.exitCode=1;});
