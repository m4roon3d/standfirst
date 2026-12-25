import assert from'node:assert/strict';import{nudge}from'../timer/worker.js';
const now=1e12,fake=(updated,status=204)=>{const asked=[];const get=async(u,o)=>{asked.push([u,o]);return u.includes('now.json')?{json:async()=>({updated})}:{ok:status==204,status,text:async()=>'no'}};return[get,asked]};
let[g,a]=fake(now-6e4);assert.equal(await nudge({TIMER_TOKEN:'x'},g,now),'just published');assert.equal(a.length,1);
[g,a]=fake(now-5*6e4);assert.equal(await nudge({TIMER_TOKEN:'x'},g,now),'started');assert.match(a[1][0],/publish\.yml\/dispatches$/);assert.equal(a[1][1].headers.authorization,'Bearer x');
[g,a]=fake(now-5*6e4,401);await assert.rejects(nudge({TIMER_TOKEN:'x'},g,now),/401/);
assert.equal(await nudge({TIMER_TOKEN:'x'},async u=>{if(u.includes('now.json'))throw Error('down');return{ok:true}},now),'started');console.log('timer ok');
