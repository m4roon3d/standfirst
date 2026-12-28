/* throwaway: writes edition.json, sources.json and search.json from a copy of the live data, as the collector now does */
import{readFileSync,writeFileSync}from'node:fs';import{gzipSync}from'node:zlib';import{searchIndex,sourcesMark}from'../collect/search.js';
const D=process.argv[2],r=f=>JSON.parse(readFileSync(`${D}/${f}.json`,'utf8')),w=(f,x)=>{const t=JSON.stringify(x);writeFileSync(`${D}/${f}.json`,t);return t};
const i=r('index'),eds={},wk={};for(const t of i.topics){const d=r(t.id);eds[t.id]={stories:d.stories,latest:(d.latest||[]).filter(x=>typeof x!='string')};wk[t.id]=r('week/'+t.id).stories}
const sv=sourcesMark(i.sources);const{sources,...rest}=i;
const kb=t=>`${Math.round(t.length/1024)} KB raw, ${Math.round(gzipSync(t).length/1024)} KB gzip`;
console.log('edition.json',kb(w('edition',{...rest,sv})));console.log('sources.json',kb(w('sources',{updated:i.updated,sv,sources})));
const f=searchIndex(eds,wk);console.log('search.json',f.today.length,'stories,',kb(w('search',{updated:i.updated,s:f.today})));console.log('search-week.json',f.past.length,'stories,',kb(w('search-week',{updated:i.updated,s:f.past})));
console.log('index.json',kb(JSON.stringify(i)));
