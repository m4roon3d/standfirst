/* throwaway: a usability and efficiency audit of the live standfirst site. Not part of the app. */
const {chromium}=require('playwright'),fs=require('fs');
const SITE='https://m4roon3d.github.io/standfirst/',out='out',R={};
fs.mkdirSync(out+'/shots',{recursive:true});
const log=(k,v)=>{R[k]=v;console.log(k,JSON.stringify(v).slice(0,400))};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function meter(page){const c=await page.context().newCDPSession(page);await c.send('Network.enable');const reqs=new Map;let bytes=0;const by={};
  c.on('Network.responseReceived',e=>{reqs.set(e.requestId,{u:e.response.url,t:e.type})});
  c.on('Network.loadingFinished',e=>{const r=reqs.get(e.requestId);bytes+=e.encodedDataLength;if(r){const k=/\/data\//.test(r.u)?'data':/fonts\.g/.test(r.u)?'fonts':r.t=='Image'?'images':/\.(js|css)$/.test(new URL(r.u).pathname)?'code':'other';by[k]=(by[k]||0)+e.encodedDataLength;r.b=e.encodedDataLength}});
  return{c,get:()=>({kb:Math.round(bytes/1024),by:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,Math.round(v/1024)])),n:reqs.size,list:[...reqs.values()].filter(r=>r.b).map(r=>[r.u.replace(SITE,'').slice(0,80),Math.round(r.b/1024)])}),reset:()=>{bytes=0;for(const k in by)delete by[k];reqs.clear()}}}
const SLOW={offline:false,latency:150,downloadThroughput:1.6e6/8,uploadThroughput:750e3/8};
(async()=>{const b=await chromium.launch();
 for(const[name,vp,mobile]of[['phone',{width:412,height:915},true],['small',{width:360,height:740},true],['desk',{width:1280,height:800},false]]){
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:mobile?2.6:1,isMobile:mobile,hasTouch:mobile,geolocation:{latitude:12.97,longitude:77.59},permissions:['geolocation'],userAgent:mobile?'Mozilla/5.0 (Linux; Android 15; vivo) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36':undefined});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  const m=await meter(p);
  if(name=='phone'){await m.c.send('Network.emulateNetworkConditions',SLOW);await m.c.send('Network.setCacheDisabled',{cacheDisabled:true})}
  const t0=Date.now();await p.goto(SITE+'#today');
  await p.waitForSelector('.poster h2, .card h3',{timeout:60000}).catch(()=>{});const first=Date.now()-t0;
  await p.waitForLoadState('networkidle',{timeout:60000}).catch(()=>{});
  log(name+' cold load',{firstStoryMs:first,idleMs:Date.now()-t0,...m.get(),list:undefined});if(name=='phone')log('phone cold requests',m.get().list);
  await sleep(1500);await p.screenshot({path:`${out}/shots/${name}-01-today-flip.png`});
  if(name=='phone'){await m.c.send('Network.setCacheDisabled',{cacheDisabled:false});m.reset();const t1=Date.now();await p.reload();await p.waitForSelector('.poster h2, .card h3',{timeout:60000}).catch(()=>{});log('phone warm reload',{firstStoryMs:Date.now()-t1,...m.get(),list:undefined});
    await m.c.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1})}
  /* the views */
  for(const v of['cards','lines']){await p.click(`#views [data-view="${v}"]`);await sleep(1500);await p.screenshot({path:`${out}/shots/${name}-02-today-${v}.png`});
    log(name+' '+v+' stories in first screen',await p.evaluate(()=>[...document.querySelectorAll('#main .card, #main .ln')].filter(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}).length))}
  /* a story */
  await p.click('#views [data-view="cards"]');await sleep(1000);
  const a=await p.$('#main .card h3 a[href^="#"]');if(a){await a.click();await sleep(1500);await p.screenshot({path:`${out}/shots/${name}-03-story.png`});
    log(name+' story panel scroll height vs screen',await p.evaluate(()=>{const x=document.querySelector('#panel');return[x.scrollHeight,innerHeight]}));
    await p.screenshot({path:`${out}/shots/${name}-03b-story-full.png`,fullPage:false});
    await p.evaluate(()=>{const x=document.querySelector('#panel');x.scrollTop=x.scrollHeight});await sleep(500);await p.screenshot({path:`${out}/shots/${name}-03c-story-end.png`});
    await p.keyboard.press('Escape');await sleep(700)}
  /* tabs */
  let n=4;for(const t of['local','topics','sources','saved','search','settings']){m.reset();const t1=Date.now();await p.goto(SITE+'#'+t);await sleep(t=='local'?4000:2500);
    if(t=='search'){await p.fill('#q','bitcoin');const t2=Date.now();await p.waitForSelector('#res .ln',{timeout:60000}).catch(()=>{});log(name+' search results after',{ms:Date.now()-t2,...m.get(),list:undefined,results:await p.$$eval('#res .ln',l=>l.length)})}
    await p.screenshot({path:`${out}/shots/${name}-${String(n++).padStart(2,'0')}-${t}.png`});
    if(name=='phone')await p.screenshot({path:`${out}/shots/${name}-${String(n-1).padStart(2,'0')}-${t}-full.png`,fullPage:true}).catch(()=>{});
    /* tap targets smaller than 44 px, and smaller than 24 px (WCAG 2.2 AA minimum) */
    if(mobile){const small=await p.evaluate(()=>[...document.querySelectorAll('a,button,input,[role=radio],[role=switch]')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return[(e.getAttribute('aria-label')||e.textContent).trim().slice(0,30),Math.round(r.width),Math.round(r.height)]}).filter(([,w,h])=>w&&h&&(w<44||h<44)));log(name+' '+t+' small targets',{under44:small.length,under24:small.filter(([,w,h])=>w<24||h<24),sample:small.slice(0,12)})}}
  /* accessibility */
  if(name=='phone'){const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
    for(const t of['today','local','topics','sources','search','settings']){await p.goto(SITE+'#'+t);await sleep(2500);await p.addScriptTag({content:axe});
      const r=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag22aa','best-practice']});return r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,help:v.help,eg:v.nodes.slice(0,2).map(x=>x.target.join(' '))}))});log('axe '+t,r)}
    /* offline: open again with no connection */
    await p.goto(SITE+'#today');await sleep(3000);await ctx.setOffline(true);const t3=Date.now();await p.reload().catch(()=>{});await p.waitForSelector('.poster h2, .card h3',{timeout:20000}).catch(()=>{});
    log('offline reopen',{ms:Date.now()-t3,stories:await p.$$eval('.poster h2, .card h3, .ln',l=>l.length)});await p.screenshot({path:`${out}/shots/phone-20-offline.png`});
    const s=await p.$('#main .card h3 a[href^="#"], .poster [data-open]');if(s){await s.click().catch(()=>{});await sleep(1500);await p.screenshot({path:`${out}/shots/phone-21-offline-story.png`})}
    await p.goto(SITE+'#search').catch(()=>{});await sleep(2000);await p.fill('#q','bitcoin').catch(()=>{});await sleep(3000);await p.screenshot({path:`${out}/shots/phone-22-offline-search.png`});
    await ctx.setOffline(false)}
  log(name+' page errors',errs);await ctx.close()}
 fs.writeFileSync(out+'/report.json',JSON.stringify(R,null,1));await b.close()})();
