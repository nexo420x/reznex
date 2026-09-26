// Exact matching of configured private values; prints names/paths only, never values.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const env = require('dotenv').parse(fs.readFileSync('.env.local'));
const privateValues = Object.entries(env).filter(([name,value]) => !name.startsWith('NEXT_PUBLIC_') && /KEY|SECRET|TOKEN|PASSWORD|DB_URL/.test(name) && value.length >= 16);
const tracked = execFileSync('git',['ls-files','--cached','--others','--exclude-standard','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry => entry.isDirectory() ? walk(path.join(dir,entry.name)) : [path.join(dir,entry.name)]);
}
const bundles = walk('.next/static').filter(name=>/\.(js|json|map|html)$/.test(name));
const findings = [];
for (const file of [...new Set([...tracked,...bundles])]) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) continue;
  const data = fs.readFileSync(file);
  for (const [name,value] of privateValues) if(data.includes(Buffer.from(value))) findings.push({file,variable:name});
}
const result = { trackedPaths: tracked.length, clientBundleFiles: bundles.length, privateVariablesChecked: privateValues.length, exactMatches: findings, chatEncryptionKeyConfiguredLocally: !!env.CHAT_ENCRYPTION_KEY,
  limitation: 'Current tracked files and existing client build only; does not detect unknown, split, encoded, historic or previously rotated secrets.' };
fs.writeFileSync('docs/security/secret-scan-remediation-2026-09-26.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
