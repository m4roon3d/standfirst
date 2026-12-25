/* Writes collect/frames.js: which outlets let their articles be shown inside another page. Their own servers say so, in the
   X-Frame-Options and Content-Security-Policy headers. Looks at two recent articles per outlet; an outlet with none keeps its old answer.
   Usage: node tools/frames.mjs [address of the published data] */
import{writeFileSync}from'node:fs';import{FRAMES}from'../collect/frames.js';import{OUTLETS,TOPICS}from'../collect/feeds.js';
const BASE=process.argv[2]||'https://m4roon3d.github.io/standfirst/data/',UA='standfirst/1.0 (news reader; +https://github.com/m4roon3d/standfirst)',links={};
for(const t in TOPICS)for(const f of['week/'+t,t]){try{const r=await fetch(BASE+f+'.json');if(!r.ok)continue;for(const s of(await r.json()).stories)for(const o of s.out){const l=links[o.n]??=[];if(l.length<2&&!l.includes(o.u))l.push(o.u)}}catch{}}
export const allows=h=>{if(h.get('x-frame-options'))return false;const c=/frame-ancestors([^;]*)/i.exec(h.get('content-security-policy')||'');return!c||/(^|\s)(\*|https:)(\s|$)/.test(c[1])};
/* looked at in a real browser on 25 December 2026. Their servers seem to allow it, but these refuse a browser or freeze the page */
const NO=new Set(['Book Riot','Core77','Foreign Policy','Global News',
/* and these could not be looked at, so they open as a full page */
'IGN','Le Monde','MedPage Today','PCMag','The Straits Times','Vulture']);
const yes=new Set,todo=Object.entries(links);let asked=0;
await Promise.all(Array.from({length:12},async()=>{while(todo.length){const[n,l]=todo.shift();if(!OUTLETS[n]||NO.has(n))continue;let ok=0,no=0;
  for(const u of l){try{const r=await fetch(u,{headers:{'user-agent':UA,accept:'text/html'},signal:AbortSignal.timeout(15000)});await r.body?.cancel();if(r.status==200&&allows(r.headers))ok++;else no++}catch{no++}}
  asked++;if(ok&&!no)yes.add(n)}}));
for(const n of FRAMES)if(!links[n]&&OUTLETS[n]&&!NO.has(n))yes.add(n);
if(asked<100)throw Error(`Only ${asked} outlets could be checked, so the list is left as it is`);
writeFileSync('collect/frames.js',"/* Made by tools/frames.mjs: outlets whose sites allow their articles to be shown inside another page. */\nexport const FRAMES=new Set(`"+[...yes].sort().join('\n')+"`.split('\\n'));\n");
console.log(yes.size,'of',asked,'outlets allow it');console.log('Added:',[...yes].filter(n=>!FRAMES.has(n)).join(', ')||'none');console.log('Removed:',[...FRAMES].filter(n=>!yes.has(n)).join(', ')||'none');
