/* throwaway: checks the AI parts of the page: brief, coverage compare, Ask and watches */
const {chromium}=require('playwright'),fs=require('fs');const NEW='http://localhost:8123/',O='out',R={};fs.mkdirSync(O+'/shots',{recursive:true});
const log=(k,v)=>{R[k]=v;console.log(k,JSON.stringify(v).slice(0,400))},sleep=ms=>new Promise(r=>setTimeout(r,ms)),shot=(p,n)=>p.screenshot({path:`${O}/shots/${n}.png`});
const UA='Mozilla/5.0 (Linux; Android 15; vivo) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
(async()=>{const b=await chromium.launch();
 for(const[name,o]of[['phone',{viewport:{width:412,height:915},deviceScaleFactor:2.6,isMobile:true,hasTouch:true,userAgent:UA}],['desk',{viewport:{width:1280,height:800}}]]){
  const ctx=await b.newContext(o),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('https://standfirst-ask.ramanan-srinivasan.workers.dev/**',async r=>{const q=JSON.parse(r.request().postData()).q;const ids=JSON.parse(fs.readFileSync('site/data/tech.json')).stories.slice(0,2).map(s=>({id:s.id,t:'tech',h:s.h}));
    await r.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:JSON.stringify({answer:'A sample answer to “'+q+'”, for this check only.',cites:ids,stories:ids,at:Date.now()})})});
  await p.addInitScript(()=>{if(!localStorage.getItem('standfirst-1'))localStorage.setItem('standfirst-1',JSON.stringify({peek:1,view:'cards'}))});
  await p.goto(NEW+'#today');await sleep(3000);await shot(p,name+'-a1-today');log(name+' brief chip',await p.$$eval('#chips .brief',l=>l.map(x=>x.textContent)));
  await p.click('#chips .brief');await sleep(1200);await shot(p,name+'-a2-brief');log(name+' brief page',await p.evaluate(()=>({h:document.querySelector('.hd h1')?.textContent,sections:document.querySelectorAll('.bf').length,items:document.querySelectorAll('.bf li').length,listen:!!document.querySelector('[data-speak]')})));
  const id=JSON.parse(fs.readFileSync('site/data/tech.json')).cmpId;await p.goto(NEW+'#'+id);await sleep(2000);await p.evaluate(()=>{const x=document.querySelector('#panel .cmp')||document.querySelector('.sheet .cmp');x?.scrollIntoView()});await sleep(500);await shot(p,name+'-a3-compare');
  log(name+' compare shown',await p.evaluate(()=>document.querySelector('.cmp h2')?.textContent||null));await p.keyboard.press('Escape');await sleep(600);
  await p.goto(NEW+'#search');await sleep(800);await p.fill('#q','bitcoin');await sleep(1500);log(name+' search buttons',await p.$$eval('.qa button',l=>l.map(x=>x.textContent)));
  await p.click('[data-ask]');await sleep(1500);await shot(p,name+'-a4-ask');log(name+' answer',await p.evaluate(()=>document.querySelector('.answer')?.innerText.slice(0,200)));
  await p.click('[data-watch]');await sleep(800);await p.fill('#q','');await p.dispatchEvent('#q','input');await sleep(800);await shot(p,name+'-a5-watching');log(name+' watching',await p.evaluate(()=>document.querySelector('.watches')?.innerText.slice(0,200)));
  await p.fill('#q','what is new with bitcoin?');await p.press('#q','Enter');await sleep(1500);log(name+' enter on a question asks',await p.evaluate(()=>!!document.querySelector('.answer h2')));
  if(name=='phone'){const axe=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');for(const t of['brief','search']){await p.goto(NEW+'#'+t);await sleep(1500);if(t=='search'){await p.fill('#q','bitcoin');await sleep(800)}await p.addScriptTag({content:axe});log('axe '+t,await p.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag22aa','best-practice']})).violations.map(v=>({id:v.id,n:v.nodes.length,eg:v.nodes.slice(0,2).map(x=>x.target.join(' '))}))))}
    /* with AI texts off, none of them show */
    await p.evaluate(()=>{const x=JSON.parse(localStorage.getItem('standfirst-1'));x.ai=0;localStorage.setItem('standfirst-1',JSON.stringify(x))});await p.goto(NEW+'#today');await p.reload();await sleep(2500);log('ai off: brief chip',await p.$$eval('#chips .brief',l=>l.length));
    await p.goto(NEW+'#search');await sleep(500);await p.fill('#q','bitcoin');await sleep(800);log('ai off: search buttons',await p.$$eval('.qa button',l=>l.map(x=>x.textContent)))}
  log(name+' page errors',errs);await ctx.close()}
 fs.writeFileSync(O+'/report.json',JSON.stringify(R,null,1));await b.close()})();
