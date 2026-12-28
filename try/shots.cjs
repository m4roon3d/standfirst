/* throwaway: covers with a title-card picture, in each look. Not part of the app. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const log=[],T=1798297203238+5*6e4;
const shot=async(name,st,hash='today')=>{const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:'light'});const p=await ctx.newPage();await p.clock.setFixedTime(new Date(T));
  p.on('pageerror',e=>log.push(name+': '+e.message));
  await p.addInitScript(s=>localStorage.setItem('standfirst-1',JSON.stringify(Object.assign({peek:1,topics:['tech','crypto']},s))),st);
  await p.goto('http://localhost:8123/index.html#'+hash);await p.waitForTimeout(4000);
  await p.screenshot({path:`shots/${name}.png`});
  log.push(name+' '+JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.shot')].slice(0,6).map(a=>(a.classList.contains('flat')?'FLAT ':'photo ')+(a.querySelector('img')?.getAttribute('src')||'').slice(0,50)))));
  await ctx.close()};
for(const look of ['poster','broadsheet','terminal','gloss','calm'])await shot(look,{look});
await shot('poster-cards',{view:'cards'});
await shot('poster-story',{},'today');
require('fs').writeFileSync('shots/log.txt',log.join('\n'));await b.close()})();
