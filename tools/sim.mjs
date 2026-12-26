/* calibration only: when would each story of the kept week have become breaking news? usage: node sim.mjs state.json */
import{readFileSync}from'node:fs';
const root=process.env.ROOT;
const{absorb,usable}=await import(root+'/collect/edition.js');const{broke,RULE}=await import(root+'/collect/breaking.js');
const st=JSON.parse(readFileSync(process.argv[2],'utf8')),now=Date.now();
const r=absorb(st,[],now),l=usable(r.stories,now).map(s=>[broke(s),s]).filter(x=>x[0]).sort((a,b)=>a[0]-b[0]);
const day={};for(const[at,s]of l)(day[new Date(at).toISOString().slice(0,10)]??=[]).push(s);
for(const d in day){console.log(d,day[d].length);const c={};for(const s of day[d])c[s.t]=(c[s.t]||0)+1;console.log('  ',JSON.stringify(c))}
for(const[at,s]of l.slice(-60))console.log(new Date(at).toISOString().slice(5,16),s.t,'|',s.h.slice(0,90),'|',s.out.length,s.out.filter(o=>o.q=='t').length);
