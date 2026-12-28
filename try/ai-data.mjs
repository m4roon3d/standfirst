/* throwaway: adds sample AI texts to the copy of the live data, so the page can be checked before the collector writes real ones */
import{readFileSync,writeFileSync}from'node:fs';
const D=process.argv[2],r=f=>JSON.parse(readFileSync(`${D}/${f}.json`,'utf8')),w=(f,x)=>writeFileSync(`${D}/${f}.json`,JSON.stringify(x));
for(const t of['tech','crypto']){const d=r(t),l=d.stories.filter(s=>s.out.length>1).slice(0,5);
  d.brief={at:Date.now()-36e5,day:'2026-12-29',items:l.map(s=>({id:s.id,t:'A sample paragraph about '+s.h.slice(0,60)+', written for this check only.'}))};
  const s=d.stories.find(s=>s.out.length>=4)||d.stories[0];s.cmp={c:'Sample comparison: '+s.out[0].n+' leads with one thing, while '+s.out[1].n+' puts another first.',at:Date.now()-6e5};d.cmpId=s.id;w(t,d)}
const s=r('search');s.s=s.s.map(x=>[...x.slice(0,9),1]);w('search',s);console.log('sample AI texts added');
