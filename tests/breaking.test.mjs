import assert from'node:assert/strict';import{broke,breaking,RULE}from'../collect/breaking.js';
const now=Date.parse('2026-12-26T12:00Z'),m=6e4;
const o=(n,q,ago)=>({n,q,at:now-ago*m,u:'https://x.com/'+n,h:'x'});
const story=(id,t,h,out)=>({id,t,h,also:[],from:Math.min(...out.map(x=>x.at)),out});
/* outlets within the hour, three of them reliable: breaking from the fourth */
const big=story('a','world','Earthquake strikes off the coast of Japan',[o('BBC','t',50),o('The Guardian','t',45),o('NPR','t',40),o('Al Jazeera','u',30),o('Dawn','u',20)]);
assert.equal(broke(big),now-30*m);
/* the same outlets, but the fifth came a day later: not breaking */
const slow=story('b','world','Earthquake strikes off the coast of Japan',[o('BBC','t',50*60),o('The Guardian','t',45),o('NPR','t',40),o('Al Jazeera','u',30),o('Dawn','u',20)]);
assert.equal(broke(slow),0);
/* lots of small outlets alone don't make it, many of them do */
assert.equal(broke(story('c','crypto','Bitcoin falls below a big round number',[o('A','u',50),o('B','u',40),o('C','u',30),o('D','u',20),o('E','u',10)])),0);
assert(broke(story('d','crypto','Major exchange halts withdrawals after hack',[o('A','u',50),o('B','u',40),o('C','u',30),o('D','u',25),o('E','u',20),o('F','c',15),o('G','c',12),o('H','u',10)])));
/* features and questions never do */
assert.equal(broke({...big,t:'food'}),0);assert.equal(broke({...big,h:'Why did the earthquake hit Japan?'}),0);
/* announced once, kept for a day */
const told={};let l=breaking([big],told,now);assert.equal(l.length,1);assert.equal(l[0].id,'a');assert.equal(l[0].q,3);
l=breaking([big],told,now+6e4);assert.equal(l.length,1,'still listed, not again');assert.equal(Object.keys(told).length,1);
l=breaking([big],told,now+RULE.keep+6e4);assert.equal(l.length,0);
console.log('breaking ok');
