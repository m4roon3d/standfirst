/* throwaway: screenshots of each look with a saved day of data. Not part of the app. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const log=[],T=1798297203238+5*6e4;
const shot=async(name,w,h,scheme,st,hash,act)=>{const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,colorScheme:scheme});const p=await ctx.newPage();await p.clock.setFixedTime(new Date(T));
  p.on('pageerror',e=>log.push(name+': '+e.message));
  await p.addInitScript(s=>localStorage.setItem('standfirst-1',JSON.stringify(Object.assign({peek:1},s))),st);
  await p.goto('http://localhost:8123/index.html#'+hash);await p.waitForTimeout(3500);
  if(act)await act(p);
  await p.screenshot({path:`shots/${name}.png`});
  log.push(name+' look='+await p.evaluate(()=>document.documentElement.dataset.look+' theme='+document.documentElement.dataset.theme));
  await ctx.close()};
for(const look of ['poster','broadsheet','terminal','gloss','calm']){
  await shot(`${look}-cover`,390,844,'light',{look},'today');
  await shot(`${look}-cards`,390,844,'light',{look,view:'cards'},'today');
  await shot(`${look}-lines`,390,844,'light',{look,view:'lines'},'today');
  await shot(`${look}-small`,360,640,'light',{look},'today');
  if(look!='terminal')await shot(`${look}-dark`,390,844,'dark',{look},'today');
}
await shot('settings',390,844,'light',{},'settings');
await shot('settings-bottom',390,844,'light',{},'settings',async p=>{await p.evaluate(()=>{const m=document.querySelector('#main');m.scrollTop=m.scrollHeight})});
await shot('settings-dark-broadsheet',390,844,'dark',{look:'broadsheet'},'settings');
/* picking a look in Settings changes the page at once */
await shot('settings-pick',390,844,'light',{},'settings',async p=>{await p.click('[data-set=look][data-to=terminal]');await p.click('[data-set=ts][data-to="1.25"]');await p.waitForTimeout(400);log.push('after pick: '+await p.evaluate(()=>[document.documentElement.dataset.look,getComputedStyle(document.documentElement).getPropertyValue('--ts'),JSON.parse(localStorage.getItem('standfirst-1')).look].join(',')))});
await shot('story-large-calm',390,844,'light',{look:'calm',ts:1.25},'today',async p=>{await p.click('.poster .pill');await p.waitForTimeout(1500)});
await shot('desktop-broadsheet',1366,820,'light',{look:'broadsheet'},'today');
await shot('desktop-gloss',1366,820,'light',{look:'gloss',view:'cards'},'today');
await shot('sources',390,844,'light',{},'sources');
require('fs').writeFileSync('shots/log.txt',log.join('\n'));await b.close()})();
