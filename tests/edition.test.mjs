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
r=absorb(r,[],now+190*h);assert.equal(r.items.length,0,'old reports leave');console.log('edition ok');
