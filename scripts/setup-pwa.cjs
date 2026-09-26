// Generates local credentials once. Never prints keys or replaces existing values.
const fs = require('node:fs');
const { randomBytes } = require('node:crypto');
const webpush = require('web-push');
const dotenv = require('dotenv');
const filename = '.env.local';
const original = fs.existsSync(filename) ? fs.readFileSync(filename, 'utf8') : '';
const env = dotenv.parse(original);
const additions = {};
if (!!env.NEXT_PUBLIC_VAPID_PUBLIC_KEY !== !!env.VAPID_PRIVATE_KEY) throw new Error('Both VAPID keys must be configured together; existing values were not changed.');
if (!env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) { const keys = webpush.generateVAPIDKeys(); additions.NEXT_PUBLIC_VAPID_PUBLIC_KEY = keys.publicKey; additions.VAPID_PRIVATE_KEY = keys.privateKey; }
if (!env.VAPID_SUBJECT) additions.VAPID_SUBJECT = 'https://www.reznex.ro/contact';
if (!env.PWA_CRON_SECRET) additions.PWA_CRON_SECRET = randomBytes(32).toString('hex');
if (Object.keys(additions).length) fs.appendFileSync(filename, '\n# Reznex PWA (keep private; configure the same values in hosting)\n' + Object.entries(additions).map(([name,value]) => `${name}=${value}`).join('\n') + '\n');
console.log('PWA credentials ready in .env.local. Copy those values to the hosting environment before deploying.');
