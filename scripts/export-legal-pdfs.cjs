const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const cheerio = require('cheerio');
const { chromium } = require('playwright-core');
const out = path.resolve('docs/pdf');
const artifacts = path.resolve('.tmp/legal-pdfs');
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(artifacts, { recursive: true });

function renderSource(file) {
  const source = fs.readFileSync(file, 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  }});
  const exports = {};
  const mockRequire = name => {
    if (name === '@/context/LocaleContext') return {
      useLocale: () => ({ locale: 'ro' }), useTranslations: () => (_key, fallback) => fallback,
    };
    if (name === 'next/link') return { __esModule: true, default: ({ children, href }) => React.createElement('a', { href }, children) };
    if (name.includes('Navbar') || name.includes('Footer')) return { __esModule: true, default: () => null };
    if (name === 'lucide-react') return new Proxy({}, { get: () => () => null });
    return require(name);
  };
  vm.runInNewContext(outputText, { exports, require: mockRequire });
  const $ = cheerio.load(renderToStaticMarkup(React.createElement(exports.default)));
  $('svg').remove();
  $('*').removeAttr('class');
  const main = $('main');
  main.find('a').each((_, el) => {
    const href = $(el).attr('href');
    if (href?.startsWith('/')) $(el).attr('href', 'https://www.reznex.ro' + href);
  });
  return { html: main.html(), text: main.text().replace(/\s+/g, ' ').trim() };
}

const font = file => fs.readFileSync('C:/Windows/Fonts/' + file).toString('base64');
const css = `
@font-face{font-family:Document;src:url(data:font/ttf;base64,${font('arial.ttf')})}
@font-face{font-family:Document;src:url(data:font/ttf;base64,${font('arialbd.ttf')});font-weight:700}
@font-face{font-family:Document;src:url(data:font/ttf;base64,${font('ariali.ttf')});font-style:italic}
*{box-sizing:border-box}body{font-family:Document,Arial,sans-serif;color:#202933;font-size:10.3pt;line-height:1.5;margin:0}
h1{font-size:25pt;line-height:1.18;color:#142738;margin:14pt 0 16pt;letter-spacing:-.3pt}
h2{font-size:13pt;line-height:1.3;color:#142738;margin:23pt 0 10pt;padding-bottom:6pt;border-bottom:1px solid #cbd3db;break-after:avoid}
h3{break-after:avoid}p{margin:7pt 0;orphans:3;widows:3}ul{padding-left:17pt;margin:8pt 0}li{margin:5pt 0;orphans:3;widows:3}
a{color:#19466e;text-decoration:underline;overflow-wrap:anywhere}code{font-family:Document;font-size:9.5pt;overflow-wrap:anywhere}strong{font-weight:700}em{font-style:italic}
section{margin:0}section:first-of-type{padding-bottom:14pt;border-bottom:2px solid #142738;margin-bottom:18pt}
.brand{font-size:11pt;letter-spacing:2pt;font-weight:700;color:#142738}.classification{float:right;font-size:9pt;letter-spacing:1.4pt;font-weight:700;border:1px solid #8494a2;padding:4pt 9pt}
@page{size:A4}body{print-color-adjust:exact;-webkit-print-color-adjust:exact}
`;

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  try {
    for (const [route, name] of [['terms','reznex-termeni-si-conditii-ro'],['privacy','reznex-politica-de-confidentialitate-ro']]) {
      const {html,text} = renderSource(`app/${route}/page.tsx`);
      const document = `<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>${name}</title><style>${css}</style></head><body><div class="brand">REZNEX<span class="classification">NESECRET</span></div><main>${html}</main></body></html>`;
      fs.writeFileSync(path.join(artifacts,name+'.html'), document);
      fs.writeFileSync(path.join(artifacts,name+'.txt'), text+'\n');
      const page = await browser.newPage({viewport:{width:794,height:1123},deviceScaleFactor:1.5});
      await page.setContent(document, { waitUntil:'load' });
      await page.evaluate(()=>document.fonts.ready);
      await page.emulateMedia({media:'print'});
      await page.pdf({path:path.join(out,name+'.pdf'),format:'A4',printBackground:true,displayHeaderFooter:true,
        margin:{top:'19mm',bottom:'19mm',left:'20mm',right:'20mm'},
        headerTemplate:'<div style="font-family:Arial;font-size:8px;color:#526171;width:100%;margin:0 20mm;text-align:right">REZNEX · NESECRET</div>',
        footerTemplate:'<div style="font-family:Arial;font-size:8px;color:#526171;width:100%;margin:0 20mm;display:flex;justify-content:space-between"><span>REZNEX · www.reznex.ro · NESECRET</span><span>Pagina <span class="pageNumber"></span> din <span class="totalPages"></span></span></div>',
      });
      await page.screenshot({path:path.join(artifacts,name+'-preview.png'),fullPage:false});
      console.log(JSON.stringify({file:name+'.pdf',characters:text.length,headings:await page.locator('h2').allTextContents(),size:fs.statSync(path.join(out,name+'.pdf')).size}));
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
