/* Small files for search, so a search doesn't have to load every topic: search.json for every story in today's editions,
   search-week.json for the rest of the week, fetched only when someone asks to search further back.
   They hold only what search needs to find a story and show it in a list: the story is loaded from its topic when it's opened.
   A row is [id, topic, headline, first seen, outlets, how many outlets, how many trusted, other words, past days only,
   and, once the AI has looked, whether it is a real development (1) or not (0), which watches go by].
   "Other words" are what the other outlets' headlines say that this headline doesn't, so a story can be found by either. */
const W=t=>String(t||'').toLowerCase().match(/[\p{L}\p{N}]{3,}/gu)||[];
const STOP=new Set('the and for with from that this has have was were are its after over into amid about will what when how why new says said than more just your you not but out off all can could would may their they them our who his her says'.split(' '));
export function searchIndex(eds,wk,dev=()=>undefined){const m=new Map;
  const add=(s,t,past)=>{if(!s?.out?.length||!s.h)return;const x=m.get(s.id);if(x){if(!past&&x[8]){m.delete(s.id)}else return}
    const head=new Set(W(s.h)),names=[...new Set(s.out.map(o=>o.n))],trusted=new Set(s.out.filter(o=>o.q=='t').map(o=>o.n)).size;
    const other=past?[]:[...new Set(s.out.flatMap(o=>W(o.h)))].filter(w=>!head.has(w)&&!STOP.has(w)).slice(0,10);
    const d=dev(s.id);m.set(s.id,[s.id,s.t||t,s.h,s.from||s.at,names.slice(0,past?3:8).join('|'),names.length,trusted,other.join(' '),past?1:0,...d==null?[]:[d]])};
  for(const t in eds)for(const s of[...eds[t].stories,...eds[t].latest])add(s,t,false);
  for(const t in wk)for(const s of wk[t])add(s,t,true);
  const l=[...m.values()].sort((a,b)=>b[3]-a[3]);return{today:l.filter(r=>!r[8]),past:l.filter(r=>r[8])}}
/* a mark that changes only when the list of outlets itself does, not with each run's counts */
export const sourcesMark=l=>{let h=0;const t=JSON.stringify(l.map(({c,ok,say,...o})=>o));for(let i=0;i<t.length;i++)h=Math.imul(31,h)+t.charCodeAt(i)|0;return(h>>>0).toString(36)};
