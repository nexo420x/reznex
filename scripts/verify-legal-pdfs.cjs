// Extract text using the embedded Unicode maps in Chromium's generated PDFs.
const fs = require('node:fs');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
function extract(file) {
  const bytes = fs.readFileSync(file), raw = bytes.toString('latin1');
  const objects = new Map();
  for (const m of raw.matchAll(/(\d+) 0 obj\b([\s\S]*?)endobj/g)) objects.set(m[1],m[2]);
  function stream(obj) {
    const m = /stream\r?\n([\s\S]*?)\r?\nendstream/.exec(obj);
    if (!m) return '';
    const buf=Buffer.from(m[1],'latin1');
    return (/\/FlateDecode/.test(obj)?zlib.inflateSync(buf):buf).toString('latin1');
  }
  const maps = new Map();
  for (const [id,obj] of objects) {
    const ref=/\/ToUnicode (\d+) 0 R/.exec(obj);
    if (!ref) continue;
    const cmap=stream(objects.get(ref[1])), mapping=new Map();
    const decode=hex=>Array.from({length:hex.length/4},(_,i)=>String.fromCharCode(parseInt(hex.slice(i*4,i*4+4),16))).join('');
    for(const section of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
      for(const m of section[1].matchAll(/<([\da-f]+)>\s*<([\da-f]+)>/gi)) mapping.set(parseInt(m[1],16),decode(m[2]));
    }
    for(const section of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
      for(const m of section[1].matchAll(/<([\da-f]+)>\s*<([\da-f]+)>\s*<([\da-f]+)>/gi)) {
        for(let k=parseInt(m[1],16);k<=parseInt(m[2],16);k++) mapping.set(k,String.fromCodePoint(parseInt(m[3],16)+k-parseInt(m[1],16)));
      }
    }
    maps.set(id,mapping);
  }
  const fonts=new Map();
  for(const m of raw.matchAll(/\/(F\d+) (\d+) 0 R/g)) if(maps.has(m[2]))fonts.set(m[1],maps.get(m[2]));
  const pages=[];
  for(const obj of objects.values()) {
    if(!/\/Type \/Page\b/.test(obj))continue;
    const ids=[...obj.matchAll(/\/Contents (\d+) 0 R/g)].map(m=>m[1]);
    let text='';
    for(const id of ids){let font;
      for(const m of stream(objects.get(id)).matchAll(/\/(F\d+) [-\d.]+ Tf|<([\da-f]+)>\s*Tj|\[([^\]]*)\]\s*TJ/gi)){
        if(m[1]){font=fonts.get(m[1]);continue;}
        const hexes=m[2]?[m[2]]:[...m[3].matchAll(/<([\da-f]+)>/gi)].map(x=>x[1]);
        for(const hex of hexes)for(let i=0;i<hex.length;i+=4)text+=font?.get(parseInt(hex.slice(i,i+4),16))??'\ufffd';
      }
    }pages.push(text);
  }
  return pages;
}
for(const name of ['reznex-termeni-si-conditii-ro','reznex-politica-de-confidentialitate-ro']){
  const base='docs/pdf/'+name,pages=extract(base+'.pdf');
  fs.writeFileSync('.tmp/legal-pdfs/'+name+'-extracted.txt',pages.join('\n\n'));
  const normalize=s=>s.replace(/\s|\u00ad/g,'');
  const expected=normalize(fs.readFileSync('.tmp/legal-pdfs/'+name+'.txt','utf8'));
  let actual=pages.map((page,i)=>normalize(page).replace(`Pagina${i+1}din${pages.length}`, '')).join('')
    .replaceAll('REZNEX·NESECRET','').replaceAll('REZNEX·www.reznex.ro·NESECRET','')
    .replace(/^(?:REZNEXNESECRET|NESECRETREZNEX)/,'')
    .replace(/[12]\.(?=Formularuldecontact:|E-maildirect:)/g,'');
  assert.ok(!actual.includes('\ufffd'),'Unmapped PDF glyph');
  if(actual!==expected){let i=0;while(actual[i]===expected[i]&&i<expected.length)i++;throw Error(`Mismatch at ${i}: actual=${actual.slice(i,i+120)} expected=${expected.slice(i,i+120)}; lengths=${actual.length}/${expected.length}`);}
  for(const ch of 'ăâîșț')assert.ok(actual.includes(ch),'Missing Romanian glyph: '+ch);
  console.log(JSON.stringify({file:base+'.pdf',pages:pages.length,verifiedCharacters:expected.length,exactMatch:true}));
}
