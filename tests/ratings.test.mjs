import assert from'node:assert';import{holds,read,combine}from'../tools/ratings.mjs';import{links}from'../collect/docs.js';import{rating,ratedBy}from'../collect/ratings.js';import{OUTLETS,FEEDS,TOPICS,PARENT}from'../collect/feeds.js';
const now=new Date('2026-12-25');
assert(holds('',now));assert(holds('>= 2025-05',now));assert(!holds('< 2025-05',now));assert(holds('>= 2010, <= 2022; >= 2025-07',now));assert(!holds('>= 2017-03-30, < 2025-11',now));
const rsp=`=== enRspGenerallyUnreliable ===
* {{CULink |url= badnews.com }}
* {{CULink |url= changed.com |date= >= 2025-05 }}
=== enRspGenerallyReliable ===
* {{CULink |url= goodnews.com }}
* {{CULink |url= changed.com |date= < 2025-05 }}
** {{CULink |url= youtube.com |pub=Good News }}
* {{CULink |url= other.com/reviews }}`;
const r=read(rsp,now);assert.equal(r.get('badnews.com'),'x');assert.equal(r.get('changed.com'),'x');assert.equal(r.get('goodnews.com'),'t');
/* an entry about a channel or a section says nothing about the whole site; this once marked The Guardian down for its blogs */
assert(!r.has('youtube.com')&&!r.has('other.com')&&!r.has('other.com/reviews'));
const all=combine({enRSP:rsp,enVGS:'=== enVgsGenerallyReliable ===\n* {{CULink |url= badnews.com }}\n* {{CULink |url= games.com }}'},now);assert.equal(all['badnews.com'],'rx');assert.equal(all['games.com'],'gt');
assert.equal(rating('theguardian.com'),'t');assert.equal(rating('news.bbc.com'),'t');assert.equal(rating('nobody.example'),'u');assert.equal(ratedBy('pcgamer.com'),'g');
const L=links('<p><a href="https://www.sec.gov/Archives/edgar/data/1/a.htm?utm_source=x">filing</a> <a class="z" href="https://www.reuters.com/markets/us/some-long-headline-about-markets-2026-12-24/">R</a> <a href="https://www.sec.gov/">home</a> <a href="https://protos.com/other-story-here">own</a> <a href="javascript:alert(1)">x</a> <a href="https://www.nature.com/articles/d41586-026-1">news item</a> <a href="https://www.nature.com/articles/s41586-026-1">paper</a></p>','https://protos.com/a');
assert.deepEqual(L.docs,[['https://www.sec.gov/Archives/edgar/data/1/a.htm','US SEC'],['https://www.nature.com/articles/s41586-026-1','Research paper']]);assert.deepEqual(L.cites.map(x=>x[1]),['Reuters']);
/* the source list holds together */
for(const f of FEEDS){assert(OUTLETS[f.n],f.n);assert(TOPICS[f.t],f.t)}for(const n in OUTLETS)assert(FEEDS.some(f=>f.n==n),n+' has no feed');for(const t in TOPICS)assert(FEEDS.filter(f=>f.t==t).length>2,t);for(const t in PARENT)assert(TOPICS[t]&&TOPICS[PARENT[t]]);
assert.equal(new Set(FEEDS.map(f=>f.u)).size,FEEDS.length);
const{quality}=await import('../collect/edition.js');assert.equal(quality('PC Gamer'),'t');assert.equal(quality("Tom's Hardware"),'u');assert.equal(quality('Pitchfork'),'t');assert.equal(quality('US SEC'),'o');
console.log('ratings ok');
