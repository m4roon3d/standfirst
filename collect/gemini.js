/* Gemini's free tier, used first for the AI texts, with Cloudflare's free allowance behind it.
   Nothing here can cost anything: the key belongs to a project with no billing, and Google refuses requests once its free limits
   are reached (429). A refusal sends the work to Cloudflare for twenty minutes, then Gemini is asked again.
   The models are looked up from Google's own list once a day, so a retired model is replaced by the newest stable one. */
import{WRITER,CHECKER}from'./ai.js';
const BASE='https://generativelanguage.googleapis.com/v1beta/openai/',REST=20*6e4;
/* the newest stable Flash-Lite writes, and the newest stable Flash, a different model, checks */
export const pick=ids=>{const v=id=>(/gemini-(\d+(?:\.\d+)?)/.exec(id)||[])[1]*1||0,stable=ids.filter(id=>/^gemini-\d+(\.\d+)?-flash(-lite)?$/.test(id)).sort((a,b)=>v(b)-v(a));
  return{write:stable.find(id=>id.endsWith('-lite')),check:stable.find(id=>!id.endsWith('-lite'))}};
const call=async(key,path,body)=>{const r=await fetch(BASE+path,{method:body?'POST':'GET',headers:{authorization:'Bearer '+key,'content-type':'application/json'},signal:AbortSignal.timeout(60000),...body&&{body:JSON.stringify(body)}}),
  j=await r.json().catch(()=>({}));if(!r.ok){const m=(Array.isArray(j)?j[0]:j)?.error?.message||'answered '+r.status,e=Error('Gemini: '+m);e.over=r.status==429||/quota|exhausted|rate/i.test(m);throw e}return j};
/* one ask() for compose() and the other jobs: Gemini while it has room, then the fallback, which may be null */
/* the free tier allows about 15 requests a minute to Flash-Lite and 5 to Flash, so requests are spaced out to stay under that */
const GAP={lite:4500,full:13000},last={};const wait=ms=>new Promise(r=>setTimeout(r,ms));
export function both(key,memo,fallback,now=Date.now(),{gap=GAP}={}){const g=memo.gemini??={};
  const open=()=>!!key&&now>=(g.rest||0)&&g.models?.write&&g.models?.check;
  const ask=async(model,system,user)=>{
    if(open()){const m=model==WRITER?g.models.write:model==CHECKER?g.models.check:model;
      const kind=m.endsWith('-lite')?'lite':'full',due=(last[kind]||0)+gap[kind]-Date.now();if(due>0)await wait(due);last[kind]=Date.now();
      try{const j=await call(key,'chat/completions',{model:m,messages:[{role:'system',content:system},{role:'user',content:user}],temperature:.2,max_tokens:4000,reasoning_effort:'low'});
        const day=new Date(now).toISOString().slice(0,10);if(g.day!=day){g.day=day;g.n={}}g.n[m]=(g.n[m]||0)+1;
        return{text:j.choices?.[0]?.message?.content||'',cost:0,by:m}}
      catch(e){if(!e.over||!fallback)throw e;g.rest=now+REST}}
    if(!fallback){const e=Error('no AI available right now');e.over=true;throw e}return fallback(model,system,user)};
  ask.open=open;
  /* the list of models is read once a day */
  ask.ready=async()=>{if(!key||g.models&&now-(g.looked||0)<864e5)return;try{const l=await call(key,'models');const p=pick((l.data||[]).map(x=>String(x.id).replace(/^models\//,'')));if(p.write&&p.check)g.models=p;g.looked=now}catch(e){g.error=e.message;g.looked=now}};
  return ask}
