// Local secret preparation only; no network, no secret values written to stdout.
const fs=require('node:fs'); const {randomBytes}=require('node:crypto');const {execFileSync}=require('node:child_process');
let raw=fs.readFileSync('.env.local','utf8');const env=require('dotenv').parse(raw);const added=[];
for(const name of ['CHAT_ENCRYPTION_KEY','MAINTENANCE_SIGNING_KEY','NEWSLETTER_SIGNING_KEY']){
 if(!env[name]){raw+=`\n${name}="${randomBytes(32).toString('hex')}"\n`;added.push(name);}
}
// An explicit compatibility key preserves old ciphertext until a verified migration.
// It is never used to encrypt new messages and must be removed after conversion.
if(!env.CHAT_LEGACY_ENCRYPTION_KEY){
 const source=execFileSync('git',['show','HEAD:app/api/chat/route.ts'],{encoding:'utf8'});
 const match=source.match(/process\.env\.CHAT_ENCRYPTION_KEY\s*\|\|\s*["']([^"']+)["']/);
 if(match){raw+=`\nCHAT_LEGACY_ENCRYPTION_KEY=${JSON.stringify(env.CHAT_ENCRYPTION_KEY||match[1])}\n`;added.push('CHAT_LEGACY_ENCRYPTION_KEY');}
}
fs.writeFileSync('.env.local',raw);console.log(JSON.stringify({prepared:true,added}));
