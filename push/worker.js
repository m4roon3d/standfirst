/* Breaking news alerts for browsers, as Web Push messages with nothing in them. The app's service worker wakes, reads data/breaking.json
   itself and shows the story, so no story text and nothing about the reader passes through here: only the address its browser's
   push service gave it and the topics it wants. One Durable Object keeps the signing key and that list. Free plan: nothing can be charged. */
const SITE='https://m4roon3d.github.io/standfirst/',ORIGIN='https://m4roon3d.github.io',MAX=5000,PER_RUN=40;
/* only the push services browsers use, so this can't be made to call anything else */
export const HOSTS=/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com|web\.push\.apple\.com|[a-z0-9-.]+\.push\.apple\.com)$/;
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const enc=o=>b64(new TextEncoder().encode(JSON.stringify(o)));
const EC={name:'ECDSA',namedCurve:'P-256'};
export async function vapid(store){let k=await store.get('vapid');
  if(!k){const p=await crypto.subtle.generateKey(EC,true,['sign','verify']);k={priv:await crypto.subtle.exportKey('jwk',p.privateKey),pub:b64(await crypto.subtle.exportKey('raw',p.publicKey))};await store.put('vapid',k)}
  return k}
/* the signed note that tells a push service who is sending (RFC 8292) */
export async function token(k,endpoint,now=Date.now()){const head=enc({typ:'JWT',alg:'ES256'})+'.'+enc({aud:new URL(endpoint).origin,exp:Math.floor(now/1e3)+12*3600,sub:'https://github.com/m4roon3d/standfirst'});
  const key=await crypto.subtle.importKey('jwk',k.priv,EC,false,['sign']);return head+'.'+b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(head)))}
const TOPIC=/^[a-z0-9]{2,12}$/;
/* what a browser sends when it asks for alerts, checked before anything is kept */
export function reader(o){const e=o?.endpoint;let u;try{u=new URL(e)}catch{return null}
  if(u.protocol!='https:'||!HOSTS.test(u.host)||e.length>800)return null;
  const t=o.topics=='all'?'all':Array.isArray(o.topics)?o.topics.filter(x=>TOPIC.test(x)).slice(0,60):null;
  /* watches: a few words each, nothing else; kept with the push address like the topics */
  const w=Array.isArray(o.watch)?[...new Set(o.watch.filter(x=>typeof x=='string').map(x=>x.trim().toLowerCase().replace(/[^\p{L}\p{N}$ .&'-]/gu,'').slice(0,60)).filter(x=>x.length>1))].slice(0,10):[];
  return t&&(t=='all'||t.length)?{e,t,...w.length&&{w}}:null}
/* a watch matches a story when every word in it starts a word in the headline, the outlets or the other outlets' words */
const word=w=>new RegExp('(^|[^\\p{L}\\p{N}])'+w.replace(/[$.]/g,'\\$&'),'u');
export const matches=(q,r)=>{const hay=(r[2]+' '+String(r[4]).replace(/\|/g,' ')+' '+(r[7]||'')).toLowerCase(),ws=q.toLowerCase().match(/[\p{L}\p{N}$]+/gu)||[];return ws.length>0&&ws.every(x=>word(x).test(hay))};
const wants=(s,b)=>s.t=='all'||[b.t,...b.also||[]].some(x=>s.t.includes(x));
/* one run: who should hear about what has broken since the last run, and telling as many as one run may */
export async function run(store,get=fetch,now=Date.now()){
  const subs=await store.get('subs')||{},queue=await store.get('queue')||[],last=await store.get('last');let news=[];
  try{const r=await get(SITE+'data/breaking.json?'+now);if(r.ok)news=(await r.json()).items||[]}catch{}
  const fresh=news.filter(b=>b.at>(last||0)&&now-b.at<6*36e5);
  if(news.length)await store.put('last',Math.max(last||0,...news.map(b=>b.at)));
  /* the first run after setting up only notes where things stand */
  if(last!=null)for(const e in subs)if(!queue.includes(e)&&fresh.some(b=>wants(subs[e],b)))queue.push(e);
  /* watches: stories the AI judged real developments, first seen since the last look */
  if(Object.values(subs).some(x=>x.w)){const seen=await store.get('lastW');let rows=[];try{const r=await get(SITE+'data/search.json?'+now);if(r.ok)rows=(await r.json()).s||[]}catch{}
    const dev=rows.filter(r=>r[9]===1&&r[3]>(seen||0)&&now-r[3]<6*36e5);if(rows.length)await store.put('lastW',Math.max(seen||0,...rows.map(r=>r[3])));
    if(seen!=null)for(const e in subs)if(subs[e].w&&!queue.includes(e)&&dev.some(r=>subs[e].w.some(q=>matches(q,r))))queue.push(e)}
  const k=await vapid(store),batch=queue.splice(0,PER_RUN);let sent=0,gone=0;
  for(const e of batch){try{const r=await get(e,{method:'POST',headers:{authorization:`vapid t=${await token(k,e,now)}, k=${k.pub}`,ttl:'3600',urgency:'high','content-length':'0'}});
      if(r.status==404||r.status==410){delete subs[e];gone++}else if(r.ok)sent++}catch{}}
  await store.put('queue',queue);if(gone)await store.put('subs',subs);
  return{fresh:fresh.length,sent,gone,waiting:queue.length,readers:Object.keys(subs).length}}
const say=(status,o)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json','access-control-allow-origin':ORIGIN,'access-control-allow-methods':'GET, POST','access-control-allow-headers':'content-type'}});
export async function answer(store,r){const p=new URL(r.url).pathname;
  if(r.method=='OPTIONS')return say(204,{});
  if(r.method=='GET'&&p=='/key')return say(200,{key:(await vapid(store)).pub});
  if(r.method!='POST'||!['/subscribe','/unsubscribe'].includes(p))return new Response('Breaking news alerts for standfirst. There is nothing to see here.');
  if(+r.headers.get('content-length')>4000)return say(413,{error:'too long'});
  let o;try{o=await r.json()}catch{return say(400,{error:'not JSON'})}
  const subs=await store.get('subs')||{};
  if(p=='/unsubscribe'){if(typeof o?.endpoint=='string'&&subs[o.endpoint]){delete subs[o.endpoint];await store.put('subs',subs)}return say(200,{ok:true})}
  const s=reader(o);if(!s)return say(400,{error:'not a push address this sends to'});
  if(!subs[s.e]&&Object.keys(subs).length>=MAX)return say(503,{error:'full'});
  subs[s.e]={t:s.t,...s.w&&{w:s.w}};await store.put('subs',subs);return say(200,{ok:true})}
export class Box{constructor(state){this.store=state.storage}
  async fetch(r){if(new URL(r.url).pathname=='/run'){const x=await run(this.store);return say(200,x)}return answer(this.store,r)}}
const box=env=>env.BOX.get(env.BOX.idFromName('box'));
export default{
  async fetch(r,env){if(new URL(r.url).pathname=='/run')return new Response('Not here.',{status:404});return box(env).fetch(r)},
  async scheduled(_,env){const r=await box(env).fetch('https://box/run',{method:'POST'});console.log(await r.text())}};
