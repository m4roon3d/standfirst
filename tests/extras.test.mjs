/* the coverage compare, the odd-report check and the morning brief, with pretend models; and Gemini first, Cloudflare behind it */
import assert from'node:assert/strict';import{extras,unjoin,compared,briefOf,vetCompare}from'../collect/extras.js';import{both,pick}from'../collect/gemini.js';import{WRITER,CHECKER}from'../collect/ai.js';
const at=Date.parse('2026-12-28T03:00Z'),o=(n,h,b='',q='t')=>({n,h,b,q,at,u:'https://x.y/'+n.replace(/ /g,'')});
const story=(id,out,h=out[0].h)=>({id,t:'cyber',h,hn:out[0].n,sum:out[0].b,sn:out[0].n,from:at,at,out});
const spark=story('sp',[o('NZ Herald','Spark says hackers stole customer data','Spark said 40,000 accounts were affected.'),o('RNZ','Spark confirms breach of customer records','The breach hit Spark’s billing system.'),o('Stuff','Spark data breach: what customers need to know','Spark has told customers to reset passwords.'),o('The Register','Vodafone UK investigates breach of support portal','Vodafone said a contractor’s login was misused.')]);
const big=story('bg',[o('BBC','Ofcom fines Meta over smart glasses privacy','Ofcom said Meta failed to warn people being filmed.'),o('Reuters','Meta fined by UK regulator over glasses','The fine is £12m, Ofcom said.'),o('The Guardian','Meta’s glasses broke privacy rules, says Ofcom','Campaigners said the fine was too small.'),o('The Verge','Meta to appeal Ofcom ruling on Ray-Ban glasses','Meta said it would appeal.')]);
const cmp='BBC and Reuters lead with Ofcom’s finding and the £12m fine, while The Verge puts Meta’s plan to appeal first. Only The Guardian reports that campaigners thought the fine was too small.';
assert.equal(vetCompare(cmp,big).bad,'');assert.match(vetCompare(cmp.replace('The Verge','Bloomberg'),big).bad,/name Bloomberg/);
/* a pretend model for all three jobs */
const fake=(o={})=>{const f=async(m,sys,u)=>{f.calls.push(m);let r;
  if(/grouped reports/.test(sys))r={stories:u.split('\n\n').map((b,i)=>{const k=b.split('\n').slice(1).findIndex(l=>/Vodafone/.test(l));return{id:i+1,other:k>=0&&(o.odd?.[m]??true)?[k+1]:[]}})};
  else if(/real developments/.test(sys))r={stories:u.split('\n\n').map((b,i)=>({id:i+1,dev:!/what customers need to know/.test(b)}))};
  else if(/compares the coverage/.test(sys))r={stories:[{id:1,ok:o.cmpOk??true}]};
  else if(/how different outlets cover/.test(sys))r={stories:[{id:1,compare:cmp}]};
  else if(/check a news reader's morning brief/.test(sys))r={brief:[1,2,3].map(n=>({n,ok:true}))};
  else r={brief:[{story:1,text:'Ofcom has fined Meta £12m because its smart glasses did not warn people being filmed, and Meta says it will appeal.'},{story:2,text:'Spark says hackers stole customer data, and it has told customers to reset their passwords.'},{story:3,text:'A third story about the regulator Ofcom and Meta glasses, told by the BBC.'}]};
  return{text:JSON.stringify(r),cost:0}};f.calls=[];return f};
const eds={cyber:{stories:[big,spark,story('c3',[o('BBC','Ofcom and Meta glasses'),o('Reuters','Ofcom glasses x')]),story('c4',[o('BBC','A fourth'),o('Reuters','A fourth too')])],latest:[]}};
{const memo={},m=fake(),r=await extras([big,spark],eds,memo,m,{now:at,until:Date.now()+9e3});
  assert.equal(r.odd,1,'both models named the Vodafone report');assert.deepEqual(memo.odd.sp.u,['https://x.y/TheRegister']);
  assert.equal(r.compared,1);assert.deepEqual(compared(memo,big),{c:cmp,at});assert.equal(compared(memo,spark),null,"its draft named an outlet that isn’t in it");
  assert.equal(r.briefs,1,'08:30 in India is after six');assert.equal(memo.dev.bg,1);assert.equal(memo.dev.sp,1);const b=briefOf(memo,'cyber');assert.equal(b.items.length,3);assert.equal(b.items[0].id,'bg');
  /* nothing done twice */
  const n=m.calls.length;await extras([big,spark],eds,memo,m,{now:at+6e4,until:Date.now()+9e3});assert.equal(m.calls.length,n)}
/* a report is split off only when both models name it */
{const memo={};await extras([spark],{},memo,fake({odd:{[WRITER]:true,[CHECKER]:false}}),{now:at,until:Date.now()+9e3});assert.deepEqual(memo.odd.sp.u,[])}
/* the split: the story keeps its own reports, and the other report becomes a story of its own */
{const l=unjoin([spark,big,'some-id'],{odd:{sp:{u:['https://x.y/TheRegister']}}});assert.equal(l.length,4);assert.equal(l[0].out.length,3);assert.equal(l[0].split,1);
  assert.equal(l[1].id,'spx0');assert.equal(l[1].h,'Vodafone UK investigates breach of support portal');assert.equal(l[1].out.length,1);assert.equal(l[2],big);assert.equal(l[3],'some-id');
  /* the headline's own report is never split off */
  assert.equal(unjoin([spark],{odd:{sp:{u:spark.out.map(x=>x.u)}}})[0],spark)}
/* the brief comes before watches and compares, so a run short of time still writes it */
{const memo={},m=fake(),seen=[];const r=await extras([big,spark],eds,memo,async(mm,sys,u)=>{seen.push(/morning brief/.test(sys)?'brief':/compares the coverage|how different outlets cover/.test(sys)?'compare':/real developments/.test(sys)?'dev':'odd');return m(mm,sys,u)},{now:at,until:Date.now()+9e3});
  assert.equal(r.briefs,1);assert.ok(seen.lastIndexOf('brief')<seen.indexOf('compare')&&seen.lastIndexOf('brief')<seen.indexOf('dev'),seen.join(' '))}
/* a brief that doesn't pass waits half an hour before another try */
{const memo={},f=fake();const bad=async(mm,sys,u)=>/check a news reader's morning brief/.test(sys)?{text:'{"brief":[]}',cost:0}:f(mm,sys,u);
  await extras([],eds,memo,bad,{now:at,until:Date.now()+9e3});assert.equal(briefOf(memo,'cyber'),null);const n=f.calls.length;
  await extras([],eds,memo,bad,{now:at+10*6e4,until:Date.now()+9e3});assert.equal(f.calls.length,n,'too soon');
  const r=await extras([],eds,memo,f,{now:at+31*6e4,until:Date.now()+9e3});assert.equal(r.briefs,1)}
/* before six in the morning in India, no brief */
{const memo={};const r=await extras([],eds,memo,fake(),{now:Date.parse('2026-12-27T23:00Z'),until:Date.now()+9e3});assert.equal(r.briefs,0)}
/* Gemini first; a refusal sends the work to Cloudflare, and Gemini rests */
assert.deepEqual(pick(['gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.6-flash','gemini-3-flash-preview','gemini-embedding-001']),{write:'gemini-3.5-flash-lite',check:'gemini-3.6-flash'});
{const seen=[];globalThis.fetch=async(u,r)=>{const b=r.body?JSON.parse(r.body):null;seen.push(b?.model||'list');
    if(!b)return new Response(JSON.stringify({data:[{id:'models/gemini-3.5-flash-lite'},{id:'models/gemini-3.6-flash'}]}));
    if(b.model=='gemini-3.6-flash')return new Response(JSON.stringify({error:{message:'Resource has been exhausted (e.g. check quota).'}}),{status:429});
    return new Response(JSON.stringify({choices:[{message:{content:'{"stories":[]}'}}]}))};
  const memo={},cf=async m=>({text:'cf '+m,cost:5}),ask=both('k',memo,cf,at,{gap:{lite:0,full:0}});await ask.ready();
  assert.equal((await ask(WRITER,'s','u')).by,'gemini-3.5-flash-lite');assert.ok(ask.open());
  assert.equal((await ask(CHECKER,'s','u')).text,'cf '+CHECKER,'refused, so Cloudflare checks');assert.ok(!ask.open(),'and Gemini rests');
  assert.equal((await ask(WRITER,'s','u')).text,'cf '+WRITER);assert.deepEqual(memo.gemini.n,{'gemini-3.5-flash-lite':1});
  /* without a key, only Cloudflare, as before */
  const plain=both('',{},cf,at);await plain.ready();assert.ok(!plain.open());assert.equal((await plain(WRITER,'s','u')).cost,5)}
console.log('extras ok');
