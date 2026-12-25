/* One run: ask every feed that is due, work out the stories, write site/data. Usage: node collect/collect.mjs state.json site/data */
import{readFileSync,writeFileSync,mkdirSync,existsSync}from'node:fs';
import{FEEDS,OUTLETS,TOPICS,GROUPS}from'./feeds.js';import{RATED_ON,ratedBy}from'./ratings.js';import{parse}from'./parse.js';import{absorb,editions,quality}from'./edition.js';
const[,,STATE='state.json',OUT='site/data']=process.argv,now=Date.now();
const UA='standfirst/1.0 (news reader; +https://github.com/m4roon3d/standfirst)';
let state={items:[],feeds:{}};try{if(existsSync(STATE))state=JSON.parse(readFileSync(STATE,'utf8'))}catch(e){console.log('Starting fresh:',e.message)}
state.feeds??={};
async function ask(f){const m=state.feeds[f.u]??={fails:0};if(m.next>now)return[];const h={'user-agent':UA,accept:'application/rss+xml, application/atom+xml, application/xml;q=0.9, */*;q=0.5'};if(m.etag)h['if-none-match']=m.etag;if(m.mod)h['if-modified-since']=m.mod;
  const c=new AbortController,t=setTimeout(()=>c.abort(),20000);
  try{const r=await fetch(f.u,{headers:h,signal:c.signal,redirect:'follow'});
    if(r.status==304){Object.assign(m,{fails:0,ok:now,say:'ok'});return[]}
    if(/tollbit/.test(r.url))throw Error('refuses readers like this one');
    if(!r.ok)throw Error('answered '+r.status);
    const xml=(await r.text()).slice(0,6e6),l=parse(xml,r.url,now);if(!l.length)throw Error('sent no stories');
    Object.assign(m,{fails:0,ok:now,say:'ok',n:l.length,etag:r.headers.get('etag')||'',mod:r.headers.get('last-modified')||''});const last=now-Math.max(...l.map(a=>a.at));
    /* a feed that hasn't said anything for a day is asked hourly, one quiet for four days every six hours */
    m.next=last>96*36e5?now+6*36e5:last>24*36e5?now+36e5:0;if(m.next)m.next-=6e4;return l.map(a=>({...a,n:f.n,T:[f.t]}))}
  catch(e){m.fails++;m.say=e.name=='AbortError'?'took too long':e.message=='fetch failed'?'could not be reached':e.message;
    /* a feed that keeps failing is asked less and less often, up to once every 12 hours */
    m.next=now+Math.min(12*36e5,m.fails<3?0:2**(m.fails-3)*36e5)-6e4;return[]}
  finally{clearTimeout(t)}}
const fresh=[],todo=FEEDS.slice(),busy={};
async function hand(){for(;;){const i=todo.findIndex(f=>!busy[new URL(f.u).host]);if(i<0){if(!todo.length)return;await new Promise(r=>setTimeout(r,60));continue}const[f]=todo.splice(i,1),h=new URL(f.u).host;busy[h]=1;try{fresh.push(...await ask(f))}finally{delete busy[h]}}}
await Promise.all(Array.from({length:24},hand));
const r=absorb(state,fresh,now),eds=editions(r.stories,now);
if(!r.items.length){console.error('Nothing collected and nothing kept, so the site is left as it is.');process.exit(1)}
mkdirSync(OUT,{recursive:true});
const w=(n,x)=>writeFileSync(`${OUT}/${n}.json`,JSON.stringify(x));
for(const t in eds)w(t,{t,updated:now,stories:eds[t]});
const src={};for(const f of FEEDS){const o=OUTLETS[f.n],m=state.feeds[f.u]||{},s=src[f.n]??={n:f.n,site:o.site,k:o.k,q:quality(f.n),by:o.k=='o'||o.k=='w'?'':ratedBy(o.site),p:o.p,t:[],c:0,ok:false};s.t.push(f.t);if(m.say=='ok')s.ok=true;else s.say=m.say}
for(const t in eds)for(const s of eds[t])for(const o of s.out)if(src[o.n]&&s.t==t)src[o.n].c++;
w('index',{updated:now,rated:RATED_ON,topics:Object.entries(GROUPS).flatMap(([g,l])=>Object.entries(l).map(([id,n])=>({id,n,g,c:eds[id].length}))),sources:Object.values(src)});
writeFileSync(STATE,JSON.stringify({items:r.items,feeds:state.feeds}));
const bad=FEEDS.filter(f=>state.feeds[f.u]?.say!='ok');
console.log(`${FEEDS.length-bad.length} of ${FEEDS.length} feeds answered. ${r.added} new reports, ${r.items.length} in play, ${r.stories.length} stories.`);
console.log(Object.entries(eds).map(([t,l])=>`${t} ${l.length} (${l.filter(s=>s.out.length>1).length} with 2+ outlets, ${l.filter(s=>s.out.some(o=>o.q=='t')).length} trusted)`).join('\n'));
if(bad.length)console.log('Not answering:\n'+bad.map(f=>`  ${f.n} (${f.t}): ${state.feeds[f.u]?.say}`).join('\n'));
if(process.env.SHOW)for(const t of['tech','crypto'])console.log(`\n${t}\n`+eds[t].slice(0,14).map(s=>`- ${s.h} [${s.s}] ${s.out.map(o=>o.n+(o.q=='t'?'*':'')).join(', ')}`).join('\n'));
