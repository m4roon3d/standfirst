/* Writes collect/ratings.js from the lists that Wikipedia's editors keep, read from Meta-Wiki's machine-readable copies (CC BY-SA 4.0).
   Usage: node tools/ratings.mjs            asks Meta-Wiki
          node tools/ratings.mjs folder     reads saved copies, named like enRSP.txt */
import{readFileSync,writeFileSync,existsSync}from'node:fs';
/* in order of say: an earlier list wins. Subject lists only count for outlets no general list covers. */
export const LISTS=[['r',['enRSP']],['n',['enNPPSG/1','enNPPSG/2']],['g',['enVGS']],['f',['enFILMR']],['m',['enAS']]];
const KIND=[[/blacklisted|deprecated|generallyunreliable/i,'x'],[/marginallyreliable|multi|noconsensus/i,'c'],[/generallyreliable/i,'t']];
const ym=s=>{const m=/(\d{4})(?:-(\d{1,2}))?/.exec(s);return m?+m[1]*12+(m[2]?+m[2]-1:0):0};
/* some ratings only hold before or after a date; a comma means and, a semicolon means or */
export const holds=(d,now=new Date)=>{if(!d)return true;const n=now.getUTCFullYear()*12+now.getUTCMonth();return d.split(';').some(d=>d.split(',').every(p=>{p=p.trim();const r=/^(\d{4}(?:-\d+)*)\s*(?:<=?|–|to|\.\.)\s*(\d{4}(?:-\d+)*)$/.exec(p);if(r)return n>=ym(r[1])&&n<=ym(r[2]);if(p[0]=='<')return n<ym(p);if(p[0]=='>')return n>=ym(p);return true}))};
export function read(text,now){const out=new Map;let kind='';
  for(const l of text.split('\n')){const h=/^=+\s*(\w+)\s*=+/.exec(l);if(h){kind=KIND.find(k=>k[0].test(h[1]))?.[1]||kind;continue}
    if(!kind)continue;for(const m of l.matchAll(/\{\{CULink\s*\|([^}]*)\}\}/g)){const a=Object.fromEntries(m[1].split('|').map(x=>{const i=x.indexOf('=');return[x.slice(0,i).trim(),x.slice(i+1).trim()]}));
      /* an entry about one author, channel, title or section says nothing about the whole outlet */
      const site=(a.url||'').toLowerCase().replace(/^(https?:\/\/)?(www\.)?/,'').replace(/\/$/,'');if(!/^[a-z0-9.-]+\.[a-z]+$/.test(site)||a.pub||a.author||a.title||!holds(a.date,now))continue;
      const old=out.get(site);if(!old||'tcx'.indexOf(kind)>'tcx'.indexOf(old))out.set(site,kind)}}
  return out}
export function combine(texts,now){const all={};for(const[code,names]of LISTS){const own=new Map;for(const n of names)for(const[s,k]of read(texts[n]||'',now)){const o=own.get(s);if(!o||'tcx'.indexOf(k)>'tcx'.indexOf(o))own.set(s,k)}for(const[s,k]of own)if(!all[s])all[s]=code+k}return all}
export function write(all,date){const by={};for(const s of Object.keys(all).sort())(by[all[s]]??=[]).push(s);
  return`/* Made by tools/ratings.mjs from lists kept by Wikipedia's editors, CC BY-SA 4.0. First letter: which list (r frequently discussed sources, n new-article reviewers' guide, g games, f film, m music). Second: t reliable, c mixed, x unreliable. */
export const RATED_ON=${JSON.stringify(date)};
const R={
${Object.keys(by).sort().map(k=>` ${k}:'${by[k].join(' ')}'`).join(',\n')}
};
const by={};for(const k in R)for(const d of R[k].split(' '))by[d]=k;
const find=site=>{const p=String(site).toLowerCase().split('.');for(let i=0;i<p.length-1;i++){const q=by[p.slice(i).join('.')];if(q)return q}return''};
export const rating=site=>find(site)[1]||'u',ratedBy=site=>find(site)[0]||'';
`}
if(process.argv[1]?.endsWith('ratings.mjs')){const dir=process.argv[2],texts={};let date='';
  for(const n of LISTS.flatMap(l=>l[1])){if(dir){texts[n]=readFileSync(`${dir}/${n.replace('/','-')}.txt`,'utf8');continue}
    const r=await fetch('https://meta.wikimedia.org/w/api.php?format=json&formatversion=2&action=query&prop=revisions&rvprop=content|timestamp&rvslots=main&titles='+encodeURIComponent('Cite_Unseen/sources/'+n),{headers:{'user-agent':'standfirst/1.0 (news reader; +https://github.com/m4roon3d/standfirst)'}});if(!r.ok)throw Error(n+' '+r.status);
    const v=(await r.json()).query.pages[0].revisions[0];texts[n]=v.slots.main.content;if(v.timestamp>date)date=v.timestamp}
  const all=combine(texts),n=Object.keys(all).length,file='collect/ratings.js',old=existsSync(file)?readFileSync(file,'utf8'):'';
  /* a vandalised or half-empty page must not wipe the ratings */
  const was=(old.match(/[a-z0-9-]+\.[a-z.]+(?=[ '"])/g)||[]).length;for(const s of['bbc.com','nytimes.com','reuters.com','theguardian.com'])if(all[s]?.[1]!='t')throw Error(s+' came out as '+all[s]+', so the ratings are left as they are');
  if(n<1200||was>1200&&n<was*.8)throw Error(`Only ${n} sites, down from ${was}, so the ratings are left as they are`);
  const text=write(all,(date||process.argv[3]||new Date().toISOString()).slice(0,10));if(text!=old)writeFileSync(file,text);
  console.log(n,'sites',Object.values(all).reduce((m,k)=>(m[k]=(m[k]||0)+1,m),{}))}
