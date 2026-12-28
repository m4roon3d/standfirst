import assert from'node:assert/strict';import{reader,run,answer,token,vapid,matches}from'../push/worker.js';
const box=()=>{const m=new Map;return{get:async k=>structuredClone(m.get(k)),put:async(k,v)=>{m.set(k,structuredClone(v))},m}};
const FCM='https://fcm.googleapis.com/fcm/send/abc',MOZ='https://updates.push.services.mozilla.com/wpush/v2/xyz';
/* only real push services, and only sensible topics */
assert.equal(reader({endpoint:'https://evil.example/x',topics:['tech']}),null);
assert.equal(reader({endpoint:'http://fcm.googleapis.com/x',topics:['tech']}),null);
assert.equal(reader({endpoint:FCM,topics:[]}),null);
assert.deepEqual(reader({endpoint:FCM,topics:['tech','<b>','crypto']}),{e:FCM,t:['tech','crypto']});
assert.deepEqual(reader({endpoint:MOZ,topics:'all'}),{e:MOZ,t:'all'});
/* the signature checks out against the public key browsers are given */
const s=box(),k=await vapid(s),t=await token(k,FCM,Date.parse('2026-12-26T12:00Z')),[h,c,sig]=t.split('.');
const pub=await crypto.subtle.importKey('raw',Buffer.from(k.pub,'base64url'),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
assert(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},pub,Buffer.from(sig,'base64url'),new TextEncoder().encode(h+'.'+c)));
assert.equal(JSON.parse(Buffer.from(c,'base64url')).aud,'https://fcm.googleapis.com');
/* signing up through the Worker */
const post=(p,o)=>new Request('https://w.dev'+p,{method:'POST',body:JSON.stringify(o),headers:{'content-type':'application/json'}});
assert.equal((await answer(s,post('/subscribe',{endpoint:FCM,topics:['tech']}))).status,200);
assert.equal((await answer(s,post('/subscribe',{endpoint:MOZ,topics:['crypto']}))).status,200);
assert.equal((await answer(s,post('/subscribe',{endpoint:'https://x.com',topics:['tech']}))).status,400);
assert.equal(Object.keys(await s.get('subs')).length,2);
/* the first run only notes what is there; the next tells those who want it, once */
const now=Date.parse('2026-12-26T12:00Z');let news=[{id:'a',t:'world',also:[],at:now-6e5}],calls=[],status=201;
const get=async(u,o)=>{if(u.startsWith('https://m4roon3d'))return new Response(JSON.stringify({items:news}));calls.push(u);assert.match(o.headers.authorization,/^vapid t=.+, k=.+$/);return new Response('',{status})};
let r=await run(s,get,now);assert.equal(r.sent,0);assert.equal(calls.length,0);
news=[{id:'b',t:'ai',also:['tech'],at:now+6e4},...news];r=await run(s,get,now+12e4);assert.deepEqual(calls,[FCM]);assert.equal(r.sent,1);
r=await run(s,get,now+24e4);assert.equal(calls.length,1,'nothing new, nothing sent');
/* a browser that has gone is forgotten */
news=[{id:'c',t:'crypto',also:[],at:now+3e5},...news];status=410;r=await run(s,get,now+36e4);assert.deepEqual(calls.slice(1),[MOZ]);assert.equal(r.gone,1);assert.equal(Object.keys(await s.get('subs')).length,1);
assert.equal((await answer(s,post('/unsubscribe',{endpoint:FCM}))).status,200);assert.equal(Object.keys(await s.get('subs')).length,0);
/* watches: a few words kept with the address, and only stories judged real developments */
assert.deepEqual(reader({endpoint:FCM,topics:['tech'],watch:['XRP','<script>','x',' Ripple Labs ']}),{e:FCM,t:['tech'],w:['xrp','script','ripple labs']});
{const row=(id,h,at,dev=1)=>[id,'crypto',h,at,'CoinDesk|Reuters',2,1,'sec',0,dev];
  assert.ok(matches('xrp',row('a','XRP jumps after SEC deal',1)));assert.ok(!matches('xrp',row('a','Bitcoin falls, XRPL quiet',1))===false);assert.ok(!matches('ripple labs',row('a','XRP jumps',1)));
  const w=box(),t0=Date.parse('2026-12-28T10:00Z');let rows=[row('a','XRP jumps after SEC deal',t0-6e4)],sent=[];
  const g=async u=>{if(u.includes('search.json'))return new Response(JSON.stringify({s:rows}));if(u.includes('breaking.json'))return new Response(JSON.stringify({items:[]}));sent.push(u);return new Response('',{status:201})};
  await answer(w,post('/subscribe',{endpoint:FCM,topics:['tech'],watch:['xrp']}));await run(w,g,t0);assert.equal(sent.length,0,'the first look only notes where things stand');
  rows=[row('b','XRP price prediction for 2027',t0+6e4,0),...rows];await run(w,g,t0+12e4);assert.equal(sent.length,0,'not a real development');
  rows=[row('c','Ripple wins XRP case on appeal',t0+18e4),...rows];await run(w,g,t0+24e4);assert.deepEqual(sent,[FCM])}
console.log('push ok');
