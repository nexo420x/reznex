// Exact matches only. Git patch output remains in memory; no values are logged.
const fs=require('node:fs');const {spawn}=require('node:child_process');const {StringDecoder}=require('node:string_decoder');
const env=require('dotenv').parse(fs.readFileSync('.env.local'));
const secrets=Object.entries(env).filter(([name,value])=>!name.startsWith('NEXT_PUBLIC_')&&/KEY|SECRET|TOKEN|PASSWORD|DB_URL/.test(name)&&value.length>=16);
const child=spawn('git',['log','--all','-p','--no-ext-diff','--format=SECURITY-COMMIT:%H'],{windowsHide:true,stdio:['ignore','pipe','pipe']});
const decoder=new StringDecoder('utf8');let pending='',commit='',file='',commits=0;const findings=[];let failed=false;
function line(value){if(value.startsWith('SECURITY-COMMIT:')){commit=value.slice(16).trim();commits++;}if(value.startsWith('diff --git '))file=value.slice(11);if(!/^[+-]/.test(value))return;for(const [variable,secret] of secrets)if(value.includes(secret))findings.push({commit,file,variable});}
child.stdout.on('data',chunk=>{pending+=decoder.write(chunk);let i;while((i=pending.indexOf('\n'))>=0){line(pending.slice(0,i));pending=pending.slice(i+1);}});
child.stderr.on('data',()=>{failed=true;});child.on('close',code=>{if(code){console.error('Git history scan failed');process.exitCode=1;return;}if(pending)line(pending+decoder.end());const result={commits,variablesChecked:secrets.length,findings,gitWarnings:failed,limitation:'Exact values in reachable textual Git diffs only; unknown/encoded secrets and unreachable objects not covered.'};fs.writeFileSync('docs/security/history-secret-scan-2026-09-26.json',JSON.stringify(result,null,2));console.log(JSON.stringify({commits,variablesChecked:secrets.length,findings:findings.length,matchedVariables:[...new Set(findings.map(f=>f.variable))]}));});
