import assert from'node:assert/strict';import{reader,run,answer,token,vapid}from'../push/worker.js';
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
console.log('push ok');
