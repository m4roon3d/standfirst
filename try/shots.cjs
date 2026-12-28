/* throwaway: checks that every list runs newest first, with a saved day of data. Not part of the app. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const log=[],T=1798297203238+5*6e4;
const ctx=await b.newContext({viewport:{width:412,height:860},deviceScaleFactor:2});const p=await ctx.newPage();await p.clock.setFixedTime(new Date(T));
p.on('pageerror',e=>log.push('error: '+e.message));
/* minutes ago from what the page says, so the order can be checked as a reader sees it */
const ages=sel=>p.evaluate(sel=>[...document.querySelectorAll(sel)].map(e=>{const t=e.textContent.toLowerCase();let m;if(/just now/.test(t))return 0;if(m=/(\d+) min ago/.exec(t))return+m[1];if(m=/(\d+)h ago/.exec(t))return m[1]*60;if(/yesterday/.test(t))return 1440;return 99999}),sel);
const mono=a=>a.every((x,i)=>!i||x>=a[i-1]);
const check=async(name,sel,skipFirst)=>{let a=await ages(sel);if(skipFirst)a=a.slice(1);log.push(`${name}: ${a.length} items, newest first: ${mono(a)} ${JSON.stringify(a.slice(0,12))}`)};
await p.goto('http://localhost:8123/index.html#today');await p.waitForTimeout(5000);
await p.screenshot({path:'shots/1-cover.png'});
log.push('cover meta: '+await p.$eval('.live .meta',e=>e.textContent));
await p.keyboard.press('ArrowDown');await p.waitForTimeout(1200);await p.screenshot({path:'shots/2-page2.png'});
await p.click('#views [data-view="lines"]');await p.waitForTimeout(2500);await p.screenshot({path:'shots/3-lines.png'});
await check('Today headlines','.grp:last-of-type .lt');
await p.click('#views [data-view="cards"]');await p.waitForTimeout(2500);await p.screenshot({path:'shots/4-cards.png'});
await check('Today cards','.feed > .card .meta span',true);
await p.click('#chips [data-pick="crypto"]');await p.waitForTimeout(1500);await check('Today cards, Crypto chip','.feed > .card .meta span',true);
await p.goto('http://localhost:8123/index.html#t:tech');await p.waitForTimeout(3000);await p.screenshot({path:'shots/5-topic.png'});await check('Tech topic page','#main .feed .card .meta span',true);
await p.goto('http://localhost:8123/index.html#o:BBC');await p.waitForTimeout(4000);await check('BBC outlet page','#main .feed .card .meta span');
await p.goto('http://localhost:8123/index.html#search');await p.waitForTimeout(3000);await p.fill('#q','bitcoin');await p.waitForTimeout(1500);await check('Search bitcoin','#res .lt');
await p.goto('http://localhost:8123/index.html#today');await p.waitForTimeout(3000);await p.click('#views [data-view="lines"]');await p.waitForTimeout(1500);
await p.evaluate(()=>{document.querySelector('#main').scrollTop=99999});await p.waitForTimeout(300);await p.click('.foot.days [data-day]');await p.waitForTimeout(3000);await p.screenshot({path:'shots/6-yesterday.png'});
log.push('yesterday chip: '+await p.$eval('#chips .day',e=>e.textContent).catch(()=>'none'));
require('fs').writeFileSync('shots/log.txt',log.join('\n'));await b.close()})();
