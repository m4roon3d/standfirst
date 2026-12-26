import assert from'node:assert/strict';import{fault,vet,compose,shown,parse,text,DAILY,HOURLY,REST,spentSince,WRITER}from'../collect/ai.js';
const at=Date.parse('2026-12-25T10:00Z'),out=(n,h,b,q='t',t=at)=>({n,h,b,q,at:t,u:'https://x.y/'+n});
const S=(id,n=2,o={})=>({id,h:'Court orders Acme to stop selling drones in Norway',sum:'',sn:'',at,out:[out('BBC','Court orders Acme to stop selling drones in Norway','Judges in Oslo said on Thursday that the 4,200 drones sold there since May broke privacy law. Acme will appeal.'),out('Reuters','Acme told to halt drone sales','The U.S. company has 30 days to comply, the court said at 10.30 a.m.'),...Array.from({length:n-2},(_,i)=>out('N'+i,'Acme drones '+i,''))],...o});
const src=text(S('a'),1),ok='A Norwegian court has told Acme, an American company, that it can no longer sell its drones there because they broke privacy law. Acme says it will appeal the decision.',why='Judges say 4,200 drones have been sold since May, and Acme has 30 days to comply.';
const f=(t,r=[22,80])=>fault(t,src,r);
assert.equal(f(ok),'');assert.equal(f(why,[8,42]),'');
assert.match(f(ok.replace('Acme says it','Its owner Globex says it')),/name Globex/);assert.match(f(ok+' Globex Norway agrees.'),/name Globex/);
assert.match(f(ok+' It sold 4,300 drones.'),/number 4300/);assert.equal(f(ok+' It sold 4200 drones by 10:30 a.m.'),'');
assert.match(f(ok+' The ruling came on Friday.'),/name Friday/);assert.equal(f(ok+' The ruling came on Thursday.'),'');
assert.equal(f(ok+' The US company has a month.'),'');assert.match(f(ok+' The US Army is watching.'),/name Army/);
assert.match(f('Judges in Oslo said on Thursday that the 4,200 drones sold there since May broke privacy law, and the company has said that it will appeal.'),/copied/);
assert.equal(f('Too short.'),'too short');assert.match(f(ok+' See https://x.y for more.'),/markup/);
assert.match(vet({summary:ok,why:'The company and its customers in Norway are affected by this ruling.'},S('a')).bad[0],/empty phrase/);
assert.match(vet({summary:ok,why:'A Norwegian court has told the American company Acme that it can no longer sell drones there.'},S('a')).bad[0],/repeats/);
assert.deepEqual(parse('```json\n{"stories":[{"id":1}]}\n```'),[{id:1}]);assert.deepEqual(parse('sorry'),[]);
/* outlets rated unreliable are never read */
assert.ok(!text(S('a',2,{out:[...S('a').out,out('Rag','Aliens did it','', 'x')]}),1).includes('Aliens'));

/* a pretend model: writes the good text, and the checker says yes unless told otherwise */
const model=(o={})=>{const f=async(m,sys,u)=>{f.calls.push([m,u]);if(o.over)throw Object.assign(Error('4006: you have used up your daily free allocation'),{over:true});const n=(u.match(/^Story \d+\./gm)||[]).length;
  return{cost:10,text:JSON.stringify({stories:Array.from({length:n},(_,i)=>m==WRITER?{id:i+1,summary:o.write?.(f.calls.length)||ok,why}:{id:i+1,summary_ok:o.ok??true,why_ok:true,stakes:o.stakes??true,problem:''})})}};f.calls=[];return f};
const now=Date.parse('2026-12-25T12:00Z');
{const memo={},m=model(),l=[S('a'),S('b',4),S('c'),{...S('d'),out:S('d').out.slice(0,1)}],r=await compose(l,[],memo,m,{now});
  assert.equal(r.wrote,3);assert.equal(m.calls.length,2);assert.equal(spentSince(memo,0),20);assert.equal(memo.done.d,undefined);assert.deepEqual(shown(memo,l[0]),{s:ok,w:why,at:now,n:2});assert.equal(shown(memo,l[3]),null);
  /* nothing is written twice, until a story has grown or moved on */
  await compose(l,[],memo,m,{now});assert.equal(m.calls.length,2);
  await compose([S('b',9)],[],memo,m,{now});assert.equal(m.calls.length,4);
  await compose([S('b',9,{h:'Acme appeals',at:now+1})],[],memo,m,{now:now+3*36e5});assert.equal(m.calls.length,6);
  /* of what was spent before, only the 20 from three hours later still count a day on, plus the new 20 */
  await compose([S('z',4)],[],memo,m,{now:now+864e5});assert.equal(spentSince(memo,0),40)}
/* a draft that breaks a rule gets one more try, and is then left out */
{const memo={},m=model({write:n=>n==1?ok.replace('Acme says it','Its owner Globex says it'):ok});assert.equal((await compose([S('a',4)],[],memo,m,{now})).wrote,1);assert.equal(m.calls.length,3);assert.match(m.calls[1][1],/turned down: summary: name Globex/)}
{const memo={},r=await compose([S('a',4)],[],memo,model({ok:false}),{now});assert.equal(r.wrote,0);assert.equal(shown(memo,S('a')),null);const m=model();await compose([S('a',4)],[],memo,m,{now});assert.equal(m.calls.length,0)}
{const memo={};await compose([S('a',4)],[],memo,model({stakes:false}),{now});assert.deepEqual(shown(memo,S('a')),{s:ok,at:now,n:4})}
/* the allowance counts the last 24 hours, whatever the date, and no hour takes too much of it */
{const go=async(spent,t=now)=>{const m=model();await compose([S('a',4)],[],{spent,done:{}},m,{now:t});return m.calls.length},mid=Date.parse('2026-12-26T00:00:31Z');
  assert.equal(await go([[now-20*36e5,DAILY]]),0);assert.equal(await go([[now-25*36e5,DAILY]]),2);assert.equal(await go([[mid-2*36e5,DAILY]],mid),0);
  assert.equal(await go([[now-18e5,HOURLY]]),0);assert.equal(await go([[now-61*6e4,HOURLY]]),2);
  const old=model();await compose([],[S('old')],{spent:[[now-5*36e5,DAILY/2]],done:{}},old,{now});assert.equal(old.calls.length,0)}
/* a refusal means a short wait, and then another try */
{const memo={},m=model({over:true}),r=await compose([S('a',4)],[],memo,m,{now});assert.match(r.error,/4006/);assert.equal(memo.done.a,undefined);await compose([S('a',4)],[],memo,m,{now:now+3e5});assert.equal(m.calls.length,1);const g=model();await compose([S('a',4)],[],memo,g,{now:now+REST});assert.equal(g.calls.length,2);assert.equal(memo.done.a.s,ok)}
/* two small stories wait for company, and older days wait for today */
{const memo={},m=model(),t=Math.floor(now/9e5)*9e5+3e5;await compose([S('a')],[],memo,m,{now:t});assert.equal(m.calls.length,0);await compose([S('a')],[S('old')],memo,m,{now:t+6e5});assert.equal(m.calls.length,2);assert.ok(memo.done.a&&!memo.done.old);await compose([S('a')],[S('old')],memo,m,{now:t+9e5});assert.ok(memo.done.old)}
/* the Worker answers only to its key, and only for the two models */
const{default:W}=await import('../ai/worker.js'),env={AI_KEY:'k'.repeat(64),AI:{run:async(m,i)=>({m,i})}},call=(key,body)=>W.fetch(new Request('https://w.dev/',{method:'POST',headers:{authorization:'Bearer '+key},body:JSON.stringify(body)}),env);
assert.equal((await call('wrong',{model:WRITER})).status,401);assert.equal((await call('',{model:WRITER})).status,401);assert.equal((await W.fetch(new Request('https://w.dev/',{method:'POST',body:'{}'}),{AI:env.AI})).status,401);
assert.equal((await call(env.AI_KEY,{model:'@cf/other'})).status,400);assert.deepEqual(await(await call(env.AI_KEY,{model:WRITER,messages:[]})).json(),{m:WRITER,i:{messages:[]}});
console.log('ai ok');
