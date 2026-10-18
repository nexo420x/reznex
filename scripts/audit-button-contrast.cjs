/* Local visual diagnostic. Run against an already running app; never submits forms. */
const { chromium } = require('playwright-core');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const baseURL = process.env.AUDIT_URL || 'http://localhost:3000';
const executablePath = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(p => fs.existsSync(p));
const luminance = c => c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
let routes=process.argv.slice(2);
if(routes.includes('--all')) {
  routes=[];
  function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory()&&!e.name.includes('[')&&!['api','admin','auth','embed'].includes(e.name))walk(p);else if(e.name==='page.tsx')routes.push('/'+path.relative('app',dir).replaceAll('\\','/'));}}
  walk('app');
}
if(!routes.length)routes=['/','/despre','/contact','/learn','/projects','/resurse','/biblioteca'];
(async()=>{
  const browser=await chromium.launch({executablePath,headless:true});
  const output=process.env.AUDIT_OUTPUT||'button-contrast-audit.json';
  const results=process.env.AUDIT_RESUME==='1'&&fs.existsSync(output)?JSON.parse(fs.readFileSync(output,'utf8')):[];
  for(const theme of (process.env.AUDIT_THEME||'dark,light').split(',')){
    const context=await browser.newContext({colorScheme:theme,reducedMotion:'reduce',viewport:{width:1280,height:900}});
    await context.addInitScript(t=>localStorage.setItem('reznex_theme',t),theme);
    const queue=routes.filter(route=>!results.some(r=>r.route===route&&r.theme===theme&&!r.error));
    await Promise.all(Array.from({length:Number(process.env.AUDIT_WORKERS||1)},async()=>{while(queue.length){
      const route=queue.shift();
      const page=await context.newPage();
      try{
        await page.goto(baseURL+route,{waitUntil:'domcontentloaded',timeout:60000});
        await page.waitForTimeout(1200);
        const height=await page.evaluate(()=>document.documentElement.scrollHeight);
        for(let y=0;y<height;y+=800){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(35);}
        await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(150);
        const states=['rest'];
        const candidates=await page.locator('main :is(a,button), section :is(a,button)').evaluateAll(es=>{
          const seen=new Set();return es.map((e,i)=>({e,i})).filter(({e})=>{
            const c=e.className; if(seen.has(c)||!e.textContent.trim()||e.disabled||!e.checkVisibility())return false;seen.add(c);return /hover:.*(?:bg-|text-)|button/.test(c);
          }).map(({i})=>i).slice(0,20);
        });
        if(process.env.AUDIT_STATES==='1')for(const index of candidates)states.push('hover:'+index,'focus:'+index);
        let scanned=0;const issues=[];
        for(const state of states){
          await page.mouse.move(0,0);
          if(state!=='rest'){
            const [kind,index]=state.split(':');const el=page.locator('main :is(a,button), section :is(a,button)').nth(+index);
            if(!await el.isVisible())continue;
            await el.scrollIntoViewIfNeeded();
            if(kind==='hover')await el.hover();else await el.focus();
            await page.waitForTimeout(80);
          }
          const records=await page.evaluate(state=>{
            const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d',{willReadFrequently:true});
            const rgb=c=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=c;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data];};
            const records=[];
            for(const el of document.querySelectorAll('a,button,[role="button"]')){
              if(el.disabled||el.getAttribute('aria-disabled')==='true'||!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))continue;
              if(state!=='rest'&&!el.matches(':hover,:focus'))continue;
              for(const child of [el,...el.querySelectorAll('*')]){
                if(child.closest('svg')||child.classList.contains('sr-only'))continue;
                for(const node of child.childNodes){
                  if(node.nodeType!==3||!node.textContent.trim())continue;
                  const s=getComputedStyle(child);if(s.visibility==='hidden')continue;
                  const range=document.createRange();range.selectNodeContents(node);const rect=range.getBoundingClientRect();
                  if(rect.width<2||rect.height<2||rect.x<0||rect.right>innerWidth||rect.y+scrollY<0)continue;
                  if(rect.y>=0&&rect.bottom<=innerHeight){const top=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);if(top&&!el.contains(top)&&top!==el)continue;}
                  const fg=rgb(s.color);if(fg[3]<255)continue;
                  records.push({text:node.textContent.trim().slice(0,90),class:el.className,fg,points:[.25,.5,.75].map(x=>[Math.floor(rect.x+rect.width*x),Math.floor(rect.y+scrollY+rect.height/2)]),min:parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&+s.fontWeight>=700)?3:4.5});
                }
              }
            }
            return records;
          },state);
          const hide=await page.addStyleTag({content:'* { -webkit-text-fill-color: transparent !important; text-shadow:none !important; caret-color:transparent !important; } svg { visibility:hidden !important; } nextjs-portal { visibility:hidden !important; }'});
          const buffer=await page.screenshot({fullPage:true,animations:'disabled'});
          await hide.evaluate(el=>el.remove());
          const {data,info}=await sharp(buffer).removeAlpha().raw().toBuffer({resolveWithObject:true});
          for(const record of records){
            const ratios=record.points.filter(([x,y])=>x<info.width&&y<info.height).map(([x,y])=>ratio(record.fg,[...data.subarray((y*info.width+x)*3,(y*info.width+x)*3+3)]));
            if(!ratios.length)continue;scanned++;
            const value=Math.min(...ratios);
            if(value<record.min-.05)issues.push({state,text:record.text,class:record.class,ratio:+value.toFixed(2)});
          }
          await page.evaluate(()=>document.activeElement?.blur());
        }
        results.push({route,theme,scanned,issues});console.log(theme,route,scanned,issues.length);
      }catch(error){results.push({route,theme,error:error.message});console.log(route,error.message);}
      fs.writeFileSync(output,JSON.stringify(results,null,2));
      await page.close();
    }}));
    await context.close();
  }
  await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1;});
