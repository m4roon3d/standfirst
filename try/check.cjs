/* throwaway: checks the usability changes on a local copy, and compares the first load with the live site. Not part of the app. */
const {chromium}=require('playwright'),fs=require('fs');
const NEW='http://localhost:8123/',OLD='https://m4roon3d.github.io/standfirst/',R={},O='out';fs.mkdirSync(O+'/shots',{recursive:true});
const log=(k,v)=>{R[k]=v;console.log(k,JSON.stringify(v).slice(0,500))},sleep=ms=>new Promise(r=>setTimeout(r,ms));
const UA='Mozilla/5.0 (Linux; Android 15; vivo) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const phone={viewport:{width:412,height:915},deviceScaleFactor:2.6,isMobile:true,hasTouch:true,userAgent:UA,geolocation:{latitude:12.97,longitude:77.59},permissions:['geolocation']};
async function meter(p){const c=await p.context().newCDPSession(p);await c.send('Network.enable');const reqs=new Map;let bytes=0;const by={},hosts={},imgs={};
  c.on('Network.requestWillBeSent',e=>{if(e.type=='Image')imgs[e.request.url]=(imgs[e.request.url]||0)+1;hosts[new URL(e.request.url).host]=1});
  c.on('Network.responseReceived',e=>reqs.set(e.requestId,{u:e.response.url,t:e.type}));
  c.on('Network.loadingFinished',e=>{const r=reqs.get(e.requestId);bytes+=e.encodedDataLength;if(r){const k=/\/data\//.test(r.u)?'data':/fonts/.test(r.u)?'fonts':r.t=='Image'?'images':/\.(js|css)$/.test(new URL(r.u).pathname)?'code':'other';by[k]=(by[k]||0)+e.encodedDataLength}});
  return{c,get:()=>({kb:Math.round(bytes/1024),by:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,Math.round(v/1024)])),hosts:Object.keys(hosts),twice:Object.entries(imgs).filter(([,n])=>n>1).length,images:Object.keys(imgs).length}),reset:()=>{bytes=0;for(const k in by)delete by[k];for(const k in imgs)delete imgs[k]}}}
const SLOW={offline:false,latency:150,downloadThroughput:1.6e6/8,uploadThroughput:750e3/8};
const visible=(p,sel)=>p.evaluate(sel=>[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect(),m=document.querySelector('#main').getBoundingClientRect();return r.height&&r.top>=m.top-1&&r.bottom<=m.bottom+1}).length,sel);
const shot=(p,n)=>p.screenshot({path:`${O}/shots/${n}.png`});
(async()=>{const b=await chromium.launch();
 /* first load, old and new, on a slow phone connection, with the same topics */
 for(const[name,url]of[['old',OLD],['new',NEW]]){const ctx=await b.newContext(phone);const p=await ctx.newPage();const m=await meter(p);await m.c.send('Network.emulateNetworkConditions',SLOW);
  await p.addInitScript(()=>localStorage.setItem('standfirst-1',JSON.stringify({view:'cards',peek:1})));
  const t=Date.now();await p.goto(url+'#today',{waitUntil:'commit',timeout:60000});await p.waitForSelector('.card h3',{timeout:60000}).catch(()=>{});const first=Date.now()-t;
  const fcp=await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime|0);await p.waitForLoadState('networkidle',{timeout:60000}).catch(()=>{});
  log(name+' cold load, cards',{firstStoryMs:first,fcp,...m.get()});
  /* the first screens of Cards, scrolled, as a reader would */
  m.reset();await m.c.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});for(let k=1;k<=4;k++){await p.evaluate(k=>document.querySelector('#main').scrollTop=k*900,k);await sleep(1500)}log(name+' scrolling four screens of cards',m.get());
  /* search, cold */
  m.reset();await p.goto(url+'#search',{waitUntil:'commit',timeout:60000});await p.waitForSelector('#q',{timeout:60000});await sleep(300);const t2=Date.now();await p.fill('#q','bitcoin');await p.waitForSelector('#res .ln',{timeout:60000}).catch(()=>{});
  log(name+' search bitcoin',{ms:Date.now()-t2,...m.get(),top:await p.$$eval('#res .ln b',l=>l.slice(0,6).map(x=>x.textContent))});await ctx.close()}
 /* the new page at three sizes */
 for(const[name,o]of[['phone',phone],['small',{...phone,viewport:{width:360,height:740}}],['desk',{viewport:{width:1280,height:800}}]]){const ctx=await b.newContext(o);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{if(!localStorage.getItem('standfirst-1'))localStorage.setItem('standfirst-1',JSON.stringify({peek:1}))});
  await p.goto(NEW+'#today');await p.waitForSelector('.poster h2',{timeout:30000}).catch(()=>{});await sleep(1500);await shot(p,name+'-01-flip');
  log(name+' header and nav',await p.evaluate(()=>[[...document.querySelectorAll('#top a,#top button')].filter(e=>e.offsetParent).map(e=>e.getAttribute('aria-label')||e.textContent.trim()),[...document.querySelectorAll('#nav a')].map(a=>a.textContent.trim())]));
  /* open from the cover, then next and previous */
  await p.click('.live [data-open], .live a.pill').catch(()=>{});await sleep(1500);await shot(p,name+'-02-flip-open');
  const h0=await p.evaluate(()=>location.hash);await p.click('.sheet [data-next]').catch(e=>errs.push('no next on sheet'));await sleep(2500);const h1=await p.evaluate(()=>location.hash);
  await p.click('.sheet [data-prev]').catch(e=>errs.push('no prev on sheet'));await sleep(2500);const h2=await p.evaluate(()=>location.hash);log(name+' flip next/prev',[h0,h1,h2]);await p.keyboard.press('Escape');await sleep(800);
  for(const v of['cards','lines']){await p.click(`#views [data-view="${v}"]`);await sleep(1500);await shot(p,`${name}-03-${v}`);log(`${name} ${v} whole stories on screen`,await visible(p,v=='cards'?'#main .card':'#main .ln'))}
  await p.click('#views [data-view="cards"]');await sleep(800);
  await p.click('#main .card h3 a[href^="#"]');await sleep(1500);await shot(p,name+'-04-story');
  const a=await p.evaluate(()=>location.hash);await p.click('#panel [data-next]');await sleep(1200);const c=await p.evaluate(()=>location.hash);await p.keyboard.press('ArrowLeft');await sleep(1200);const d=await p.evaluate(()=>location.hash);
  let e2='';if(o.hasTouch){await p.evaluate(()=>{const el=document.querySelector('#panel .body');const T=(x,y)=>new Touch({identifier:1,target:el,clientX:x,clientY:y});el.dispatchEvent(new TouchEvent('touchstart',{touches:[T(330,500)],changedTouches:[T(330,500)],bubbles:true}));el.dispatchEvent(new TouchEvent('touchend',{touches:[],changedTouches:[T(120,510)],bubbles:true}))});await sleep(1200);e2=await p.evaluate(()=>location.hash);await shot(p,name+'-05-story-swiped')}
  log(name+' panel next, arrow back, swipe',[a,c,d,e2,a!=c&&d==a&&(!o.hasTouch||e2==c)]);await p.keyboard.press('Escape');await sleep(800);
  /* search */
  await p.click('#nav a[href="#search"]');await sleep(500);const t3=Date.now();await p.fill('#q','bitcoin');await p.waitForSelector('#res .ln',{timeout:30000}).catch(()=>{});log(name+' search ms',Date.now()-t3);await sleep(600);await shot(p,name+'-06-search');
  const wf=await p.$('[data-weekfind]');if(wf){const n0=await p.$$eval('#res .ln',l=>l.length);await wf.click();await p.waitForSelector('#res p.note',{timeout:30000}).catch(()=>{});log(name+' past week too',[n0,await p.$$eval('#res .ln',l=>l.length)])}
  await p.fill('#q','cricket');await sleep(800);await shot(p,name+'-07-search-cricket');log(name+' cricket suggestions',await p.$$eval('.sugg a',l=>l.map(x=>x.textContent)));
  const f=await p.$('#res a[data-find]');if(f){const id=await f.getAttribute('href');await f.click();await sleep(2500);log(name+' open a story from a topic not followed',[id,await p.evaluate(()=>location.hash),await p.evaluate(()=>!document.querySelector('#panel').hidden)]);await shot(p,name+'-08-search-open');
    await p.click('#panel [data-next]').catch(()=>{});await sleep(2500);log(name+' next from search',await p.evaluate(()=>location.hash));await p.keyboard.press('Escape');await sleep(600)}
  await p.fill('#q','ethereum upgrade');await sleep(600);log(name+' ethereum upgrade',await p.$$eval('#res .ln b',l=>l.slice(0,4).map(x=>x.textContent)));
  /* topics */
  await p.click('#nav a[href="#topics"]');await sleep(1200);await shot(p,name+'-09-topics');log(name+' whole topic tiles on screen',await visible(p,'.tile'));
  await p.fill('#tq','cri');await sleep(500);await shot(p,name+'-10-topics-find');log(name+' find cri',await p.$$eval('.tile strong',l=>l.map(x=>x.textContent)));
  await p.click('.tile .tick');await sleep(1500);log(name+' after tick, still filtered',[await p.inputValue('#tq'),await p.$$eval('.tile strong',l=>l.length)]);await p.click('.tile .tick');await sleep(1000);
  await p.fill('#tq','');await p.dispatchEvent('#tq','input');await sleep(300);const g=(await p.$$('.jump button')).at(-1);if(g){await g.click();await sleep(1200);await shot(p,name+'-11-topics-jump')}
  await p.click('.srcrow');await sleep(1500);await shot(p,name+'-12-sources');log(name+' sources: nav lit',await p.$eval('#nav [aria-current]',a=>a.textContent.trim()));
  await p.goto(NEW+'#local');await sleep(3500);await shot(p,name+'-13-local');
  if(name=='phone'){
    const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
    for(const t of['today','local','topics','sources','search','settings','saved']){await p.goto(NEW+'#'+t);await sleep(2000);await p.addScriptTag({content:axe});
      log('axe '+t,await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag22aa','best-practice']})).violations.map(v=>({id:v.id,n:v.nodes.length,eg:v.nodes.slice(0,2).map(x=>x.target.join(' '))}))));
      log('small targets '+t,await p.evaluate(()=>[...document.querySelectorAll('a,button,input')].filter(e=>e.offsetParent&&!e.closest('p')).map(e=>{const r=e.getBoundingClientRect();return[(e.getAttribute('aria-label')||e.textContent).trim().slice(0,24),Math.round(r.width),Math.round(r.height)]}).filter(([,w,h])=>w&&h&&(w<44||h<44)&&(w<24||h<24)).slice(0,8)))}
    /* every look, light and dark */
    for(const look of['broadsheet','terminal','gloss','calm','poster'])for(const scheme of look=='terminal'?['dark']:['light','dark']){await p.evaluate(([l,s])=>{const x=JSON.parse(localStorage.getItem('standfirst-1'));x.look=l;x.scheme=s;x.view='cards';localStorage.setItem('standfirst-1',JSON.stringify(x))},[look,scheme]);
      await p.goto(NEW+'#today');await p.reload();await sleep(2500);log('look '+look,await p.evaluate(()=>document.documentElement.dataset.look||'poster'));await shot(p,`look-${look}-${scheme}-cards`);await p.goto(NEW+'#topics');await sleep(1500);await shot(p,`look-${look}-${scheme}-topics`)}}
  log(name+' page errors',errs);await ctx.close()}
 fs.writeFileSync(O+'/report.json',JSON.stringify(R,null,1));await b.close()})();
