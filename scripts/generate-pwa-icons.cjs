const fs = require('node:fs');
const sharp = require('sharp');
async function main() {
  const original = fs.readFileSync('public/logo.svg', 'utf8');
  const paths = original.match(/<path\b[^>]*\/>/g).join('').replace(/fill="[^"]*"/g, 'fill="#09090b"');
  const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="#c8f044"/><svg x="98" y="98" width="316" height="316" viewBox="95 325 310 310">${paths}</svg></svg>`;
  fs.mkdirSync('public/icons', { recursive: true });
  fs.writeFileSync('public/icons/app.svg', mark);
  for (const [name, size] of [['app-192',192],['app-512',512],['apple-180',180]]) await sharp(Buffer.from(mark)).resize(size,size).png().toFile(`public/icons/${name}.png`);
  const badge = mark.replace('<rect width="512" height="512" fill="#c8f044"/>','').replaceAll('#09090b','#ffffff');
  await sharp(Buffer.from(badge)).resize(96,96).png().toFile('public/icons/badge-96.png');
}
main().catch(error => { console.error(error); process.exit(1); });
