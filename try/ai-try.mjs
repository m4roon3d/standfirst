/* throwaway: runs the AI jobs on today's live stories with Gemini only, and prints every result next to what it was written from */
import{compose,shown,text}from'../collect/ai.js';import{extras,compared,briefOf,cmpText,oddText}from'../collect/extras.js';import{both}from'../collect/gemini.js';
const U='https://m4roon3d.github.io/standfirst/data/',get=async n=>(await fetch(U+n+'.json')).json(),say=(...a)=>console.log(...a);
const key=process.env.GEMINI_API_KEY||'';say('key present:',!!key,'length',key.length);
const memo={},ask=both(key,memo,null);await ask.ready();say('models:',JSON.stringify(memo.gemini));
if(!memo.gemini?.models)process.exit(0);
const T=['tech','crypto','world','india','business','ai','cyber','sport'],eds={};for(const t of T){const d=await get(t);eds[t]={stories:d.stories,latest:[]}}
const all=[...new Map(T.flatMap(t=>eds[t].stories).map(s=>[s.id,s])).values()],multi=all.filter(s=>s.out.filter(o=>o.q!='x').length>1);
/* twenty stories, from several topics, bigger ones first, as the collector would */
const pick=[];for(let i=0;pick.length<20&&i<40;i++)for(const t of T){const s=eds[t].stories.filter(s=>s.out.filter(o=>o.q!='x').length>1)[i];if(s&&!pick.includes(s)&&pick.length<20)pick.push(s)}
const t0=Date.now();const r1=await compose(pick.slice(0,16),[],memo,ask,{time:300000});const r2=await compose(pick.slice(16),[],memo,ask,{time:300000,now:Date.now()+1});
say(`\n=== SUMMARIES: ${r1.wrote+r2.wrote} written, ${r1.why+r2.why} why, failed ${r1.failed.length+r2.failed.length}, errors: ${r1.error} ${r2.error}, ${Math.round((Date.now()-t0)/1000)} s`);
for(const s of pick){const a=shown(memo,s);say(`\n--- ${s.t}: ${s.h}\n${text(s,1)}\n>> SUMMARY: ${a?.s||'(none) '+(memo.done[s.id]?'turned down':'not done')}\n>> WHY: ${a?.w||'-'}`)}
say('\nturned down:\n'+[...r1.failed,...r2.failed].join('\n'));
const big=multi.filter(s=>s.out.length>=3).sort((a,b)=>b.out.length-a.out.length).slice(0,16);
const t1=Date.now();const x=await extras(big,{tech:eds.tech,crypto:eds.crypto},memo,ask,{until:Date.now()+420000,briefs:2});
say(`\n=== EXTRAS: ${JSON.stringify(x)} ${Math.round((Date.now()-t1)/1000)} s`);
for(const s of big){const c=compared(memo,s),o=memo.odd[s.id];if(c||o?.u?.length||memo.cmp[s.id])say(`\n--- ${s.h} (${s.out.length} outlets)\n${cmpText(s,1)}\n>> COMPARE: ${c?.c||'(none)'}\n>> SPLIT OFF: ${(o?.u||[]).map(u=>s.out.find(r=>r.u==u)?.n+': '+s.out.find(r=>r.u==u)?.h).join(' | ')||'-'}`)}
for(const t of['tech','crypto']){const b=briefOf(memo,t);say(`\n=== BRIEF ${t}:`);if(b)for(const i of b.items){const s=eds[t].stories.find(x=>x.id==i.id);say(`* ${i.t}\n   [from: ${s.h} | ${s.ai?.s||s.sum}]`)}else say('(none)')}
say('\nGemini calls today:',JSON.stringify(memo.gemini?.n),'rest until',memo.gemini?.rest||0);
/* ask the news, as the Worker would */
const{ask:askNews}=await import('../ask/worker.js');
for(const q of['What is happening with XRP?','Why did Seagate replace the Cyberpunk SSD?','Who won the cricket test?','What did the Fed decide?']){try{const r=await askNews(q,{GEMINI_KEY:key});say(`\n=== ASK: ${q}\n>> ${r.answer||'(no answer)'}\n   cites: ${(r.cites||[]).map(x=>x.h).join(' | ')}\n   stories: ${(r.stories||[]).map(x=>x.h).slice(0,6).join(' | ')}`)}catch(e){say('ASK error',q,e.message)}}
/* which stories count as real developments */
const devs=big.filter(s=>s.id in memo.dev);say('\n=== DEV:');for(const s of devs)say((memo.dev[s.id]?'DEV  ':'not  ')+s.h);
