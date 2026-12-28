/* Throwaway: checks candidate feeds (several address guesses per line) and writes try-out/results.json. Not for main. */
import{readFileSync,writeFileSync,mkdirSync}from'node:fs';import{rules,allowed}from'../tools/feeds.mjs';import{parse}from'../collect/parse.js';import{rating}from'../collect/ratings.js';
const UA='standfirst/1.0 (news reader; +https://github.com/m4roon3d/standfirst)';const robots={};
const rob=o=>robots[o]??=fetch(o+'/robots.txt',{headers:{'user-agent':UA},signal:AbortSignal.timeout(15000)}).then(r=>r.ok?r.text():'').catch(()=>'');
async function one(u){let url;try{url=new URL(u)}catch{return{say:'bad address'}}
  if(!allowed(rules(await rob(url.origin)),url.pathname+url.search))return{say:'robots'};
  try{const r=await fetch(u,{headers:{'user-agent':UA,accept:'application/rss+xml, application/atom+xml, application/xml;q=0.9, */*;q=0.5'},signal:AbortSignal.timeout(20000),redirect:'follow'});
    if(/tollbit/.test(r.url))return{say:'tollbit'};if(!r.ok)return{say:'answered '+r.status};const ru=new URL(r.url);
    if(ru.origin!=url.origin&&!allowed(rules(await rob(ru.origin)),ru.pathname+ru.search))return{say:'robots'};
    const txt=(await r.text()).slice(0,6e6),l=parse(txt,r.url);if(!l.length)return{say:/<html/i.test(txt.slice(0,2000))?'a web page, not a feed':'no stories'};
    const newest=(Date.now()-Math.max(...l.map(a=>a.at)))/36e5,day=l.filter(a=>Date.now()-a.at<864e5).length;
    return{say:newest>24*14?'stale':'ok',c:l.length,day,h:Math.round(newest),ex:l.slice(0,3).map(a=>a.title.slice(0,90)),final:r.url}}
  catch(e){return{say:e.name=='TimeoutError'?'too slow':String(e.cause?.code||e.message)}}}
async function find(site){const o='https://'+(site.includes('.')&&site.split('.').length==2?'www.'+site:site);
  if(!allowed(rules(await rob(o)),'/'))return[];
  try{const r=await fetch(o+'/',{headers:{'user-agent':UA},signal:AbortSignal.timeout(20000),redirect:'follow'});if(!r.ok)return[];const h=await r.text();
    return[...h.matchAll(/<link[^>]+>/gi)].map(m=>m[0]).filter(t=>/alternate/i.test(t)&&/(rss|atom)\+xml/i.test(t)).map(t=>{const m=/href=["']([^"']+)/i.exec(t);try{return m&&new URL(m[1].replace(/&amp;/g,'&'),r.url).href}catch{return null}}).filter(Boolean).slice(0,4)}catch{return[]}}
const lines=readFileSync(process.argv[2],'utf8').split('\n').filter(l=>l.trim()&&!l.startsWith('#')).map(l=>{const[n,site,k,t,us]=l.split('|');return{n,site,k,t,us:us.trim().split(/\s+/)}});
const out=[];let i=0;
async function hand(){for(;;){const f=lines[i++];if(!f)return;const tries=[];let got=null;
  for(const u of f.us){const r=await one(u);tries.push({u,...r});if(r.say=='ok'||r.say=='stale'){got={u,...r};break}}
  if(!got&&f.site&&!tries.some(t=>t.say=='robots')){for(const u of await find(f.site)){const r=await one(u);tries.push({u,found:1,...r});if(r.say=='ok'){got={u,found:1,...r};break}}}
  out.push({...f,rate:f.site?rating(f.site):'',got,tries})}}
await Promise.all(Array.from({length:20},hand));
mkdirSync('try-out',{recursive:true});writeFileSync('try-out/results.json',JSON.stringify(out,null,1));
console.log(out.filter(x=>x.got?.say=='ok').length,'ok of',out.length);
