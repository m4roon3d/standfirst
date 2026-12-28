import assert from'node:assert/strict';import{absorb,editions,week}from'../collect/edition.js';
const now=Date.parse('2026-12-25T12:00Z'),h=36e5;let i=0;
const a=(n,t,title,ago,blurb='A sentence that says what happened, long enough to be used as a summary in the app.')=>({n,t,title,url:`https://x.com/${++i}`,at:now-ago*h,blurb,img:''});
const first=[a('Cointelegraph','crypto','Russia’s largest bank Sberbank rolls out crypto trading',20),a('Decrypt','crypto','Russia’s Sberbank launches crypto trading in its banking app',19),a('BBC','tech','Dutch court orders Meta to halt sales of smart glasses in the Netherlands',18),a('The Verge','tech','Dutch court bans sales of Meta smart glasses in the Netherlands',17),a('CoinDesk','crypto','Some token does something nobody else reports today',5),a('Engadget','tech','Best Christmas deals: save $50 on headphones at Amazon today',2),a('US SEC','crypto','SEC names new regional director for its Denver office',3)];
let r=absorb({items:[]},first,now),e=editions(r.stories,now);
assert.equal(e.tech.stories.length,1,'glasses reports join');assert.equal(e.tech.stories[0].out.length,2);assert.equal(e.tech.stories[0].out.filter(o=>o.q=='t').length,2);
assert.equal(e.crypto.stories.length,1,'a story only an unreliable outlet has is left out, and so is SEC news that is not about crypto');
const id=e.tech.stories[0].id;r=absorb(r,[a('Ars Technica','tech','Meta must stop selling smart glasses in the Netherlands, Dutch court rules',1),...first],now);e=editions(r.stories,now);
assert.equal(e.tech.stories[0].id,id,'a story keeps its address between runs');assert.equal(e.tech.stories[0].out.length,3);assert.equal(r.added,1,'nothing is counted twice');
assert(e.tech.latest.length>0,'what came in last is listed too');
/* four days ago: too old for today, still in the week, filed under its own day and only once */
r=absorb(r,[a('BBC','tech','Tiny island nation switches its whole power grid to wave energy',98),a('NPR','tech','Island nation switches whole power grid to wave energy in a first',96)],now);
const wk=week(r.stories,now),w=wk.tech.filter(s=>/power grid/.test(s.h));assert.equal(w.length,1);assert.equal(w[0].out.length,2);assert(Math.abs(w[0].mid-(now-97*h))<=h);assert(!editions(r.stories,now).tech.stories.some(s=>/power grid/.test(s.h)));
assert.equal(new Set(wk.tech.map(s=>s.id)).size,wk.tech.length);
/* a big story keeps a late report or two coming in for days, but Today is for today's news. The reports come already grouped, as they would from earlier runs. */
{const T=now+300*h,b=(s,n,title,ago)=>({...a(n,'tech',title,0),id:'r'+i,s,T:['tech'],at:T-ago*h}),
  big=['BBC','The Guardian','NPR','CBS News','ABC News','NBC News','The Verge','Ars Technica'].map((n,k)=>b('meta',n,'Dutch court bans sales of Meta smart glasses over privacy concerns',60-k)),
  fresh=['Wired','Engadget','Gizmodo'].map((n,k)=>b('volcano',n,'Volcanic eruption grounds flights across northern Japan',2+k/2)),late=b('meta','TechRadar','Meta to appeal Dutch ban on its smart glasses',1);
  const run=l=>{const x=absorb({items:l},[],T);assert.equal(x.stories.length,2);return[x,editions(x.stories,T).tech.stories]};
  let[x,l]=run([...big,...fresh,late]);
  assert(/Volcanic/.test(l[0].h),'a fresh story leads, not one from days ago');
  assert(!l.some(s=>/Meta/.test(s.h)),'a story at its height more than a day and a half ago is left to the week');assert(week(x.stories,T).tech.some(s=>/Meta/.test(s.h)));
  /* the same, a day later: still on Today, below the fresh story */
  [x,l]=run([...big.map(r=>({...r,at:r.at+32*h})),...fresh,late]);
  assert(/Volcanic/.test(l[0].h)&&l.some(s=>/Meta/.test(s.h)),'yesterday’s big story gives way to a fresh one');
  /* a report with no date doesn't make an old story new */
  [x,l]=run([...big.map(r=>({...r,at:r.at+32*h})),...fresh,{...late,at:T,nd:1}]);
  assert(T-l.find(s=>/Meta/.test(s.h)).at>20*h,'the story is as old as its newest dated report')}
{const x=absorb({items:[]},[{...a('BBC','tech','A report that came without a date of its own',0),nd:1}],now);assert(x.items[0].nd,'the mark is kept between runs')}
/* local news: a city's own feed, and national news that names the city, but not a company that is only based there */
{const x=absorb({items:[]},[a('Times of India','pune','Pune metro line 3 opens to passengers next week',2),a('The Hindu','india','Pune civic body clears plan for new river bridges',3),a('Livemint','business','Pune-based startup raises funding for electric scooters',3)],now),e=editions(x.stories,now);
  assert.equal(e.pune.stories.length,2,'the city feed and the national report naming Pune');assert(!e.pune.stories.some(s=>/startup/.test(s.h)),'business news stays out of Local')}
r=absorb(r,[],now+190*h);assert.equal(r.items.length,0,'old reports leave');console.log('edition ok');
/* cryptography and cryptology are about codes, not coins */
{const g=[a('Ars Technica','tech','Google rolls out Gemini safeguards to curb cryptography risks',3),a('The Verge','tech','Google adds Gemini safeguards against sophisticated cryptanalysis',2)];const x=editions(absorb({items:[]},g,now).stories,now);assert(!(x.crypto?.stories||[]).some(s=>/Gemini/.test(s.h)),'cryptography is not crypto');assert((x.tech?.stories||[]).some(s=>/Gemini/.test(s.h)),'it stays in tech')}
{const old={id:'gem1',n:'Ars Technica',T:['crypto','tech'],title:'Google rolls out Gemini safeguards to curb cryptography risks',url:'https://x.com/gem',at:now-3*h,blurb:'A sentence that says what happened, long enough to be used as a summary in the app.',img:''};const x=editions(absorb({items:[old]},[],now).stories,now);assert(!(x.crypto?.stories||[]).some(s=>/Gemini/.test(s.h)),'a report filed under crypto before leaves it');assert((x.tech?.stories||[]).some(s=>/Gemini/.test(s.h)))}
