/* Checks feeds before they go into collect/feeds.js: whether the site's robots.txt lets a reader like standfirst have the feed,
   whether the feed answers the collector, and how fresh it is. Usage:
     node tools/feeds.mjs                  every feed already in collect/feeds.js
     node tools/feeds.mjs candidates.txt   lines of: outlet | site | kind | topic | address (site and kind empty for an outlet already listed)
   It prints one line per feed: ok, robots (ruled out), or why it failed. */
import{readFileSync}from'node:fs';import{FEEDS}from'../collect/feeds.js';import{parse}from'../collect/parse.js';
const UA='standfirst/1.0 (news reader; +https://github.com/m4roon3d/standfirst)',AGENT='standfirst';
/* the rules that apply to standfirst: its own group if there is one, otherwise the one for everybody */
export function rules(txt){const groups=[];let g=null,last='';for(const raw of txt.split(/\r?\n/)){const l=raw.replace(/#.*/,'').trim();if(!l)continue;const m=/^([\w-]+)\s*:\s*(.*)$/.exec(l);if(!m)continue;const k=m[1].toLowerCase(),v=m[2].trim();
    if(k=='user-agent'){if(last!='user-agent')groups.push(g={who:[],r:[]});g.who.push(v.toLowerCase())}else if(g&&(k=='allow'||k=='disallow'))g.r.push([k=='allow',v]);last=k}
  return(groups.find(x=>x.who.some(w=>w!='*'&&AGENT.startsWith(w)))||groups.find(x=>x.who.includes('*'))||{r:[]}).r}
const pat=p=>new RegExp('^'+p.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\\\$$/,'$'));
/* the longest matching rule wins, and Allow wins a tie */
export function allowed(r,path){let best=null;for(const[a,p]of r){if(!p){continue}if(pat(p).test(path)&&(!best||p.length>best[1].length||p.length==best[1].length&&a))best=[a,p]}return!best||best[0]}
const robots={};
async function check(f){const u=new URL(f.u);
  robots[u.origin]??=fetch(u.origin+'/robots.txt',{headers:{'user-agent':UA},signal:AbortSignal.timeout(15000)}).then(r=>r.ok?r.text():'').catch(()=>'');
  if(!allowed(rules(await robots[u.origin]),u.pathname+u.search))return{say:'robots'};
  try{const r=await fetch(f.u,{headers:{'user-agent':UA,accept:'application/rss+xml, application/atom+xml, application/xml;q=0.9, */*;q=0.5'},signal:AbortSignal.timeout(20000),redirect:'follow'});
    if(/tollbit/.test(r.url))return{say:'tollbit'};if(!r.ok)return{say:'answered '+r.status};
    const l=parse((await r.text()).slice(0,6e6),r.url);if(!l.length)return{say:'no stories'};
    const newest=(Date.now()-Math.max(...l.map(a=>a.at)))/36e5,ru=new URL(r.url);
    if(ru.origin!=u.origin&&!allowed(rules(await(robots[ru.origin]??=fetch(ru.origin+'/robots.txt',{headers:{'user-agent':UA}}).then(r=>r.ok?r.text():'').catch(()=>''))),ru.pathname+ru.search))return{say:'robots'};
    return{say:newest>24*14?'stale':'ok',c:l.length,h:Math.round(newest),ex:l[0].title.slice(0,70)}}
  catch(e){return{say:e.name=='TimeoutError'?'too slow':String(e.cause?.code||e.message)}}}
const list=process.argv[2]?readFileSync(process.argv[2],'utf8').split('\n').filter(l=>l.trim()&&!l.startsWith('#')).map(l=>{const x=l.split('|');return{n:x[0],t:x.at(-2),u:x.at(-1),line:l}}):FEEDS;
const out=[],todo=list.slice(),busy={};
async function hand(){for(;;){const i=todo.findIndex(f=>!busy[new URL(f.u).host]);if(i<0){if(!todo.length)return;await new Promise(r=>setTimeout(r,80));continue}const[f]=todo.splice(i,1),h=new URL(f.u).host;busy[h]=1;try{out.push({...f,...await check(f)})}finally{delete busy[h]}}}
if(process.argv[1]?.endsWith('feeds.mjs')){await Promise.all(Array.from({length:16},hand));
  for(const f of out.sort((a,b)=>(a.say=='ok')-(b.say=='ok')||a.n.localeCompare(b.n)))console.log([f.say,f.n,f.t,f.u,f.say=='ok'||f.say=='stale'?`${f.c} items, newest ${f.h}h, "${f.ex}"`:''].filter(Boolean).join('\t'));
  console.log(`${out.filter(f=>f.say=='ok').length} of ${out.length} usable.`)}
