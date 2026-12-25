/* Real headlines from 21-25 December 2026, labelled by event. Two scores: how many true pairs are found, and how many joins are right. */
import{readFileSync}from'node:fs';import{Rarity,tokens,vector,place,twin,Index,JOIN}from'../collect/match.js';
const rows=readFileSync(new URL('./headlines.tsv',import.meta.url),'utf8').trim().split('\n').map((l,i)=>{const[k,t]=l.split('\t');return{k:k=='-'?'solo'+i:k,t}});
export function run(opts=JOIN,seed=1,show=false){
  let r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,list=rows.map(x=>[rnd(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const rar=new Rarity;list.forEach(x=>rar.add(tokens(x.t)));const ix=new Index(rar);
  for(const x of list){const v=vector(x.t,'',rar),s=place(v,ix.near(v),0,opts)||{at:0,items:[]};s.items.push(x);ix.add(s,v);for(let o;o=twin(s,ix.near(s.mid),opts);){s.items.push(...o.items);ix.fold(s,o)}}
  let tp=0,fp=0,all=0;const n={};rows.forEach(x=>n[x.k]=(n[x.k]||0)+1);Object.values(n).forEach(c=>all+=c*(c-1)/2);
  for(const s of ix.stories){for(let i=0;i<s.items.length;i++)for(let j=0;j<i;j++)s.items[i].k==s.items[j].k?tp++:fp++;if(show&&new Set(s.items.map(x=>x.k)).size>1)console.log('MIXED',s.items.map(x=>x.k+': '+x.t))}
  if(show){const by={};ix.stories.forEach((s,i)=>s.items.forEach(x=>(by[x.k]??=new Set).add(i)));for(const k in by)if(by[k].size>1)console.log('SPLIT',k,by[k].size)}
  return{found:tp/all,right:tp/(tp+fp)}}
const avg=o=>{let f=0,g=0,w=1;for(let s=1;s<=12;s++){const r=run(o,s*7919);f+=r.found/12;g+=r.right/12;w=Math.min(w,r.right)}return{found:+f.toFixed(3),right:+g.toFixed(3),worst:+w.toFixed(3)}};
if(process.argv.includes('--tune')){for(const best of[.34,.4,.46])for(const core of[.32,.38,.44])for(const merge of[.32,.38,.44,.5])console.log(best,core,merge,JSON.stringify(avg({...JOIN,best,core,merge})))}
else{const a=avg(JOIN);console.log('match',JSON.stringify(a));if(process.argv.includes('-v'))run(JOIN,7919,true);if(a.right<.985||a.found<.6){console.error('Matching got worse');process.exit(1)}}
