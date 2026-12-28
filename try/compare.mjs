/* Throwaway: compares a run with main's feeds (A) and the branch's feeds (B). Usage: node try/compare.mjs dirA dirB stateB */
import{readFileSync,readdirSync}from'node:fs';import{OUTLETS,FEEDS}from'../collect/feeds.js';
const[,,A,B,SB]=process.argv;const now=Date.now();
const load=d=>Object.fromEntries(readdirSync(d).filter(f=>f.endsWith('.json')&&!['index.json','now.json','breaking.json'].includes(f)).map(f=>[f.slice(0,-5),JSON.parse(readFileSync(d+'/'+f,'utf8'))]));
const norm=h=>h.toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
function stats(d){const e=load(d);let st=0,multi=0,future=0,dupU=0,dupH=0;const per={};
  for(const[t,x]of Object.entries(e)){if(!x.stories)continue;const l=[...x.stories,...(x.latest||[])];const ids=new Set,us=new Map,hs=new Map;
    for(const s of l){if(ids.has(s.id))continue;ids.add(s.id);st++;if(s.out.length>1)multi++;if(s.from>now+10*6e4||s.at>now+10*6e4)future++;
      for(const o of s.out){if(us.has(o.u)&&us.get(o.u)!=s.id)dupU++;us.set(o.u,s.id)}
      const h=norm(s.h);if(hs.has(h)&&hs.get(h)!=s.id)dupH++;hs.set(h,s.id)}
    per[t]=ids.size}
  return{stories:st,multi,future,dupUrlAcrossStories:dupU,sameHeadlineSplit:dupH,per}}
const a=stats(A),b=stats(B);
console.log('A main:',JSON.stringify({...a,per:undefined}));console.log('B branch:',JSON.stringify({...b,per:undefined}));
console.log('topic stories A -> B:',Object.keys(b.per).map(t=>`${t} ${a.per[t]??0}->${b.per[t]}`).join(', '));
const s=JSON.parse(readFileSync(SB,'utf8'));const neu=new Set(JSON.parse(readFileSync('try/new.json','utf8')));
const by={};for(const it of s.items){if(!neu.has(it.n))continue;const o=by[it.n]??={n:0,future:0,nd:0,joined:0};o.n++;if(it.at>now+10*6e4)o.future++;if(it.nd)o.nd++}
const sid={};for(const it of s.items)(sid[it.s]??=new Set).add(it.n);for(const it of s.items)if(neu.has(it.n)&&sid[it.s]?.size>1)by[it.n].joined++;
console.log('new outlets with future-dated reports:',Object.entries(by).filter(([,o])=>o.future).map(([n,o])=>n+' '+o.future).join(', ')||'none');
console.log('new outlets with undated reports:',Object.entries(by).filter(([,o])=>o.nd).map(([n,o])=>n+' '+o.nd+'/'+o.n).join(', ')||'none');
const silent=[...neu].filter(n=>!by[n]);console.log('new outlets with no reports kept:',silent.join(', ')||'none');
const bad=FEEDS.filter(f=>neu.has(f.n)&&s.feeds[f.u]?.say!='ok').map(f=>f.n+' '+f.t+': '+(s.feeds[f.u]?.say||'not asked'));console.log('new feeds failing in the run:',bad.join('; ')||'none');
/* joined stories that include a new outlet, to read */
const e=load(B);const seen=new Set;let shown=0;for(const[t,x]of Object.entries(e))for(const st of x.stories){if(seen.has(st.id)||shown>=60)continue;seen.add(st.id);if(st.out.length>2&&st.out.some(o=>neu.has(o.n))){shown++;console.log(`\n[${t}] ${st.h}`);for(const o of st.out.slice(0,8))console.log(`   ${neu.has(o.n)?'*':' '} ${o.n}: ${o.h}`)}}
