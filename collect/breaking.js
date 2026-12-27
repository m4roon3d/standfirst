/* Breaking news: a story that several outlets, reliable ones among them, took up within a short time of the first report.
   Only topics that carry news count, never features, and never a story only press releases or unreliable outlets have.
   A story is announced once. data/breaking.json holds the last day's, newest first; the app and its alerts read it. No network here. */
import{SLOW,SOFT,OUTLETS}from'./feeds.js';
const H=36e5;
/* within: how soon after the first report the others must come. fresh: how old a story may be when it is first noticed.
   outlets: how many different outlets. weight: what they add up to, a reliable outlet counting most. trusted: how many rated reliable, unless even more outlets carry it. */
export const RULE={within:3*H,fresh:4*H,outlets:4,weight:3,trusted:2,many:6,keep:24*H};
const W={t:1,o:.8,c:.6,u:.5};
/* the moment a story became breaking news, or 0 if it hasn't */
export function broke(s){if(SLOW.has(s.t)||SOFT.test(s.h))return 0;
  const l=s.out.filter(o=>W[o.q]&&!o.nd&&OUTLETS[o.n]?.k!='w'&&o.at-s.from<=RULE.within).sort((a,b)=>a.at-b.at),seen=new Set;let w=0,t=0;
  for(const o of l){if(seen.has(o.n))continue;seen.add(o.n);w+=W[o.q];if(o.q=='t')t++;
    if(seen.size>=RULE.outlets&&w>=RULE.weight&&(t>=RULE.trusted||seen.size>=RULE.many))return o.at}
  return 0}
/* stories: as made by story() in edition.js. told: {id: when it broke}, kept between runs. */
export function breaking(stories,told={},now=Date.now()){
  for(const s of stories)if(!told[s.id]&&now-s.from<RULE.fresh){const at=broke(s);if(at)told[s.id]=at}
  for(const k in told)if(now-told[k]>RULE.keep)delete told[k];
  const by=new Map(stories.map(s=>[s.id,s]));
  return Object.entries(told).filter(([k])=>by.has(k)).sort((a,b)=>b[1]-a[1]).map(([k,at])=>{const s=by.get(k),q=s.out.filter(o=>o.q=='t').length;
    return{id:k,t:s.t,also:s.also,h:s.h,at,from:s.from,by:s.by,n:s.out.length,q}})}
