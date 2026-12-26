/* calibration only: when would each story of the kept week have become breaking news, under a few rules? usage: ROOT=. node sim.mjs state.json */
import{readFileSync}from'node:fs';
const root=process.env.ROOT;
const{absorb,usable}=await import(root+'/collect/edition.js');const{broke,RULE}=await import(root+'/collect/breaking.js');
const st=JSON.parse(readFileSync(process.argv[2],'utf8')),now=Date.now();
const all=usable(absorb(st,[],now).stories,now);
const H=36e5,V={A:{within:2*H,outlets:5,weight:3.5,trusted:2,many:8},B:{within:3*H,outlets:4,weight:3,trusted:2,many:6},C:{within:3*H,outlets:4,weight:2.5,trusted:1,many:6},D:{within:2*H,outlets:4,weight:3,trusted:2,many:6}};
for(const[k,v]of Object.entries(V)){Object.assign(RULE,v);const l=all.map(s=>[broke(s),s]).filter(x=>x[0]).sort((a,b)=>a[0]-b[0]);
  const day={};for(const[at,s]of l)(day[new Date(at).toISOString().slice(0,10)]??=[]).push(s);
  console.log(`\n== rule ${k} ${JSON.stringify(v)}: ${l.length}`);for(const d in day){const c={};for(const s of day[d])c[s.t]=(c[s.t]||0)+1;console.log(d,day[d].length,JSON.stringify(c))}
  for(const[at,s]of l.slice(-40))console.log(' ',new Date(at).toISOString().slice(5,16),s.t,'|',s.h.slice(0,90),'|',s.out.length,s.out.filter(o=>o.q=='t').length)}
