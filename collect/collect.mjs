/* One run: ask every feed that is due, work out the stories, write site/data. Usage: node collect/collect.mjs state.json site/data */
import{readFileSync,writeFileSync,mkdirSync,existsSync}from'node:fs';
import{FEEDS,OUTLETS,TOPICS,GROUPS,LOCAL}from'./feeds.js';import{RATED_ON}from'./ratings.js';import{parse,short,clean,blurb}from'./parse.js';import{FRAMES}from'./frames.js';import{RULES}from'./match.js';import{absorb,editions,week,weight,quality,listed,usable,KEEP}from'./edition.js';import{compose,client,shown,spentSince}from'./ai.js';import{breaking,RULE}from'./breaking.js';import{searchIndex,sourcesMark}from'./search.js';import{both}from'./gemini.js';import{extras,compared,briefOf,unjoin,isDev}from'./extras.js';
const[,,STATE='state.json',OUT='site/data']=process.argv,now=Date.now();
let old=0;
const UA='standfirst/1.0 (news reader; +https://github.com/m4roon3d/standfirst)';
let state={items:[],feeds:{}};try{if(existsSync(STATE))state=JSON.parse(readFileSync(STATE,'utf8'))}catch(e){console.log('Starting fresh:',e.message)}
state.feeds??={};
/* when more days are kept than before, every feed is read afresh once */
if(state.keep!=KEEP){for(const m of Object.values(state.feeds))delete m.etag,delete m.mod,delete m.next,delete m.back;state.keep=KEEP}
async function ask(f){const m=state.feeds[f.u]??={fails:0};if(m.next>now)return[];const h={'user-agent':UA,accept:'application/rss+xml, application/atom+xml, application/xml;q=0.9, */*;q=0.5'};if(m.back=='done'){if(m.etag)h['if-none-match']=m.etag;if(m.mod)h['if-modified-since']=m.mod}
  const c=new AbortController,t=setTimeout(()=>c.abort(),20000);
  try{const r=await fetch(f.u,{headers:h,signal:c.signal,redirect:'follow'});
    if(r.status==304){Object.assign(m,{fails:0,ok:now,say:'ok'});return[]}
    if(/tollbit/.test(r.url))throw Error('refuses readers like this one');
    if(!r.ok)throw Error('answered '+r.status);
    const xml=(await r.text()).slice(0,6e6),l=parse(xml,r.url,now);if(!l.length)throw Error('sent no stories');
    Object.assign(m,{fails:0,ok:now,say:'ok',n:l.length,etag:r.headers.get('etag')||'',mod:r.headers.get('last-modified')||''});const last=now-Math.max(...l.map(a=>a.at));
    /* a feed that hasn't said anything for a day is asked hourly, one quiet for four days every six hours */
    m.next=last>96*36e5?now+6*36e5:last>24*36e5?now+36e5:0;if(m.next)m.next-=6e4;
    /* the first time, a feed that doesn't reach back a week is asked for its older pages, a few per run */
    if(m.back!='done'){const first=l.length,seen=new Set(l.map(a=>a.url));let page=m.back||1,end=page+3;
      while(page<end&&now-Math.min(...l.map(a=>a.at))<KEEP){page++;await new Promise(r=>setTimeout(r,700));let more=[];try{const q=await fetch(f.u+(f.u.includes('?')?'&':'?')+'paged='+page,{headers:{'user-agent':UA,accept:h.accept},signal:AbortSignal.timeout(15000)});if(q.ok)more=parse((await q.text()).slice(0,6e6),q.url,now).filter(a=>!seen.has(a.url)&&a.at<now-6e4)}catch{}
        if(!more.length){page=99;break}for(const a of more){seen.add(a.url);l.push(a)}}
      m.back=page>=12||now-Math.min(...l.map(a=>a.at))>=KEEP?'done':page;if(l.length>first)old+=l.length-first}
    return l.map(a=>({...a,n:f.n,T:[f.t]}))}
  catch(e){m.fails++;m.say=e.name=='AbortError'?'took too long':e.message=='fetch failed'?'could not be reached':e.message;
    /* a feed that keeps failing is asked less and less often, up to once every 12 hours */
    m.next=now+Math.min(12*36e5,m.fails<3?0:2**(m.fails-3)*36e5)-6e4;return[]}
  finally{clearTimeout(t)}}
const fresh=[],todo=FEEDS.slice(),busy={};
async function hand(){for(;;){const i=todo.findIndex(f=>!busy[new URL(f.u).host]);if(i<0){if(!todo.length)return;await new Promise(r=>setTimeout(r,60));continue}const[f]=todo.splice(i,1),h=new URL(f.u).host;busy[h]=1;try{fresh.push(...await ask(f))}finally{delete busy[h]}}}
await Promise.all(Array.from({length:24},hand));
if(state.rules!=RULES){fresh.unshift(...state.items.map(({s,id,...a})=>({...a,title:short(a.title),url:clean(a.url)||a.url,blurb:blurb(a.blurb||'',a.title)})));state.items=[];console.log('The matching changed, so the kept reports are grouped again.')}
const r=absorb(state,fresh,now),eds=editions(r.stories,now),wk=week(r.stories,now);
if(!r.items.length){console.error('Nothing collected and nothing kept, so the site is left as it is.');process.exit(1)}
/* short summaries by a free model, when there is a key for it. News never waits for them long, and never fails because of them. */
const memo=state.ai??={done:{}};delete memo.day;delete memo.used;const live=new Set(r.stories.map(s=>s.id));for(const k in memo.done)if(!live.has(k))delete memo.done[k];
/* texts already written and checked while this was being tested, kept until the first live ones replace them */
if(existsSync('collect/first.json'))for(const[k,d]of Object.entries(JSON.parse(readFileSync('collect/first.json','utf8'))))if(live.has(k))memo.done[k]??=d;
const once=l=>[...new Map(l.filter(s=>s?.out).map(s=>[s.id,s])).values()].sort((a,b)=>weight(b)-weight(a)),all=k=>Object.values(eds).flatMap(e=>e[k]),front=once([...all('latest'),...all('stories')]),past=once(Object.values(wk).flat());
/* Gemini's free tier first, when there is a key for it, and Cloudflare's free allowance behind it. Both refuse rather than charge. */
const cf=process.env.AI_KEY&&process.env.AI_URL?client(process.env.AI_URL,process.env.AI_KEY):null,gk=process.env.GEMINI_API_KEY||'';
if(cf||gk)try{const ask=both(gk,memo,cf),t0=Date.now();await ask.ready();if(gk&&!memo.gemini?.models)console.log('Gemini: no usable model found'+(memo.gemini?.error?': '+memo.gemini.error:''));
  const l=await compose(front,past.filter(s=>!front.some(f=>f.id==s.id)),memo,ask);
  console.log(`AI: ${l.wrote} summaries and ${l.why} "why it matters" written, ${l.failed.length} turned down, ${Math.round(spentSince(memo,Date.now()-864e5))} of 10000 Cloudflare units used in the last 24 hours.${memo.gemini?.n?' Gemini today: '+JSON.stringify(memo.gemini.n)+'.':''}${l.error?' Stopped: '+l.error:''}`);if(l.failed.length)console.log(l.failed.map(x=>'  turned down: '+x).join('\n'));
  const x=await extras(front,eds,memo,ask,{until:t0+120000});
  console.log(`AI extras: ${x.compared} coverage compares, ${x.odd} reports split off, ${x.briefs} morning briefs, ${x.dev||0} stories sorted for watches.${x.error?' Stopped: '+x.error:''}`);if(x.failed.length)console.log(x.failed.map(y=>'  turned down: '+y).join('\n'))}catch(e){console.log('AI: left out this time:',e.message)}
/* reports both models said belong to another event become stories of their own */
for(const t in eds){eds[t].stories=unjoin(eds[t].stories,memo);eds[t].latest=unjoin(eds[t].latest,memo);wk[t]=unjoin(wk[t],memo)}
const told=s=>{if(!s?.out)return s;const a=shown(memo,s),c=compared(memo,s);return a||c?{...s,...a&&{ai:a},...c&&{cmp:c}}:s};
mkdirSync(OUT,{recursive:true});
const w=(n,x)=>writeFileSync(`${OUT}/${n}.json`,JSON.stringify(x));
mkdirSync(OUT+'/week',{recursive:true});
for(const t in eds){const b=briefOf(memo,t);w(t,{t,updated:now,...b&&{brief:b},stories:eds[t].stories.map(told),latest:eds[t].latest.map(told)});w('week/'+t,{t,updated:now,stories:wk[t].map(told)})}
const src={};for(const f of FEEDS){const o=OUTLETS[f.n],m=state.feeds[f.u]||{},s=src[f.n]??={n:f.n,site:o.site,k:o.k,q:quality(f.n),...FRAMES.has(f.n)&&{f:1},by:listed(f.n),p:o.p,t:[],c:0,ok:false};if(!s.t.includes(f.t))s.t.push(f.t);if(m.say=='ok')s.ok=true;else s.say=m.say}
for(const t in eds)for(const s of eds[t].stories)for(const o of s.out)if(src[o.n]&&s.t==t)src[o.n].c++;
/* the outlets have a file of their own, so an open app fetches them again only when the list changes, not with every edition */
const sources=Object.values(src),sv=sourcesMark(sources),topics=Object.entries(GROUPS).flatMap(([g,l])=>Object.entries(l).map(([id,n])=>({id,n,g,c:eds[id].stories.length,w:wk[id].length,...LOCAL[id]&&{at:LOCAL[id]}})));
w('sources',{updated:now,sv,sources});w('edition',{updated:now,rated:RATED_ON,sv,topics});
/* index.json, with the outlets in it, is still written for copies of the page that were open before edition.json existed */
w('index',{updated:now,rated:RATED_ON,topics,sources});
const found=searchIndex(eds,wk,id=>isDev(memo,id));w('search',{updated:now,s:found.today});w('search-week',{updated:now,s:found.past});
/* breaking news, for the app's alerts: each story once, kept for a day */
const flagged=state.told??={},flash=breaking(usable(r.stories.filter(s=>flagged[s.id]||now-s.at<RULE.fresh),now),flagged,now);w('breaking',{updated:now,items:flash});
/* the smallest file there is, so an open app can ask often whether anything changed */
w('now',{updated:now,...flash[0]&&{flash:flash[0].at}});
writeFileSync(STATE,JSON.stringify({keep:KEEP,rules:RULES,items:r.items,feeds:state.feeds,ai:memo,told:flagged}));
const bad=FEEDS.filter(f=>state.feeds[f.u]?.say!='ok');
console.log(`${FEEDS.length-bad.length} of ${FEEDS.length} feeds answered. ${r.added} new reports, ${r.items.length} in play, ${r.stories.length} stories.`);
if(old)console.log(old+' older reports from earlier feed pages.');
if(flash.length)console.log('Breaking in the last day:\n'+flash.map(b=>`  ${new Date(b.at).toISOString().slice(11,16)} ${b.t}: ${b.h} (${b.n} outlets, ${b.q} trusted)`).join('\n'));
console.log('Reports by age in days: '+Object.entries(r.items.reduce((m,a)=>{const d=Math.floor((now-a.at)/864e5);m[d]=(m[d]||0)+1;return m},{})).map(([d,n])=>d+':'+n).join(' '));
console.log(Object.entries(eds).map(([t,{stories:l}])=>`${t} ${l.length} (${l.filter(s=>s.out.length>1).length} with 2+ outlets, ${l.filter(s=>s.out.some(o=>o.q=='t')).length} trusted), week ${wk[t].length}`).join('\n'));
if(bad.length)console.log('Not answering:\n'+bad.map(f=>`  ${f.n} (${f.t}): ${state.feeds[f.u]?.say}`).join('\n'));
if(process.env.SHOW)for(const t of['tech','crypto'])console.log(`\n${t}\n`+eds[t].stories.slice(0,14).map(s=>`- ${s.h} [${s.s}] ${s.out.map(o=>o.n+(o.q=='t'?'*':'')).join(', ')}`).join('\n'));
