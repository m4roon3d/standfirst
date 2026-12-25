/* Lets standfirst's collector use Cloudflare's free AI allowance. It answers only to the collector's key, only for these models,
   and on the free plan Cloudflare simply refuses once the day's allowance is used, so it can never cost anything. */
export const MODELS=['@cf/nvidia/nemotron-3-120b-a12b','@cf/google/gemma-4-26b-a4b-it','@cf/openai/gpt-oss-120b'];
const say=(status,o)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json'}});
/* compares every character, so the time it takes gives nothing away */
export const same=(a,b)=>{if(!b||a.length!=b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return!d};
export default{async fetch(r,env){
  if(r.method!='POST')return new Response('The AI behind standfirst’s summaries. There is nothing to see here.');
  if(!same((r.headers.get('authorization')||'').replace(/^Bearer /,''),env.AI_KEY))return say(401,{error:'wrong key'});
  if(+r.headers.get('content-length')>6e4)return say(413,{error:'too long'});
  let q;try{q=await r.json()}catch{return say(400,{error:'not JSON'})}
  if(!MODELS.includes(q.model))return say(400,{error:'not one of the models'});
  const{model,...input}=q;
  try{return say(200,await env.AI.run(model,input))}catch(e){return say(502,{error:String(e?.message||e).slice(0,300)})}}};
