/* the small file search reads: every story once, today's before the week's, and only what search needs */
import assert from'node:assert/strict';import{searchIndex,sourcesMark}from'../collect/search.js';
const o=(n,q,h)=>({n,q,h,u:'https://x.test/'+n,at:1});
const a={id:'a1',t:'tech',h:'Bitcoin climbs past $90,000',from:200,out:[o('Reuters','t','Bitcoin climbs past $90,000'),o('CoinDesk','c','BTC rallies as ETF inflows return'),o('Decrypt','u','Crypto market rebounds')]};
const b={id:'b2',t:'crypto',h:'Ethereum upgrade goes live',from:100,out:[o('The Block','c','Ethereum upgrade goes live')]};
const old={id:'c3',t:'tech',h:'Older story from Tuesday',from:50,out:[o('BBC','t','Older story from Tuesday'),o('CNN','t','x'),o('NPR','t','y'),o('AP','t','z')]};
const eds={tech:{stories:[a],latest:[a]},crypto:{stories:[b],latest:['b2']}},wk={tech:[a,old],crypto:[b]};
const{today,past}=searchIndex(eds,wk),l=[...today,...past];
assert.deepEqual(today.map(r=>r[0]),['a1','b2']);assert.deepEqual(past.map(r=>r[0]),['c3']);
assert.equal(l.length,3,'each story once, ids in latest skipped');
assert.deepEqual(l.map(r=>r[0]),['a1','b2','c3'],'newest first');
const[r]=l;assert.equal(r[1],'tech');assert.equal(r[5],3,'outlet count');assert.equal(r[6],1,'trusted count');assert.equal(r[8],0,'today');
assert.ok(r[7].includes('inflows')&&r[7].includes('rebounds'),'other headlines’ words');assert.ok(!r[7].includes('bitcoin'),'not the headline’s own');
assert.equal(l[2][8],1,'a story only in the week is marked');assert.equal(l[2][4].split('|').length,3,'the week keeps three outlet names');assert.equal(l[2][7],'');
assert.ok(JSON.stringify(l).length<2000);
const s=[{n:'BBC',q:'t',t:['world'],c:4,ok:true}],m=sourcesMark(s);
assert.equal(m,sourcesMark([{...s[0],c:9,ok:false,say:'answered 500'}]),'counts and answers don’t change the mark');
assert.notEqual(m,sourcesMark([{...s[0],q:'c'}]),'a new rating does');
console.log('search ok');
/* whether a story is a real development, once the AI has looked */
{const{today}=searchIndex(eds,wk,id=>id=='a1'?1:undefined);assert.equal(today[0][9],1);assert.equal(today[1].length,9)}
console.log('search dev ok');
