/* Turns the pile of recent reports into stories, and stories into one edition per topic. No network here. */
import{createHash}from'node:crypto';
import{OUTLETS,TOPICS,SUBS,NOISE,SOFT}from'./feeds.js';import{rating}from'./ratings.js';import{Rarity,tokens,vector,place,twin,Index,like}from'./match.js';
export const KEEP=84*36e5; /* how long a report stays in play */
const id=s=>createHash('sha256').update(s).digest('base64url').replace(/[-_]/g,'').slice(0,9).toLowerCase();
export const quality=n=>{const o=OUTLETS[n];return o.k=='o'?'o':rating(o.site)};
const CRYPTO=/\b(bitcoin|btc|crypto\w*|ethereum|stablecoins?|blockchain|coinbase|binance|defi|nfts?|web3|dogecoin|solana|xrp|tokens?|tokeni[sz]\w*|on-?chain|wallets?|altcoins?|usdt|usdc|tether|ripple|zcash|hyperliquid|aave|kalshi|polymarket|digital assets?|satoshi|\$?mstr|bitmine)\b/i;
const TECHY=/\b(ai|a\.i\.|chips?|software|cyber\w*|data|online|digital|app|apps|robot\w*|algorithm\w*|tech\w*|quantum)\b/i;

/* new: [{n outlet, t topic, title, url, at, blurb, img}]. state: {items:[...]} from the last run. */
export function absorb(state,fresh,now=Date.now()){
  const items=state.items.filter(a=>now-a.at<KEEP&&OUTLETS[a.n]&&TOPICS[a.t]),seen=new Map(items.map(a=>[a.id,a])),same=new Set(items.map(a=>a.n+'|'+a.title.toLowerCase()));let added=0;
  const add=[];
  for(const a of fresh){if(now-a.at>=KEEP||NOISE.test(a.title))continue;const k=id(a.url),t=a.n+'|'+a.title.toLowerCase();
    const old=seen.get(k);if(old){if(!old.img&&a.img)old.img=a.img;continue}if(same.has(t))continue;
    /* an official feed that covers everything a body does only counts for crypto when it says so */
    if(a.t=='crypto'&&OUTLETS[a.n].k=='o'&&!CRYPTO.test(a.title+' '+a.blurb))continue;
    /* crypto outlets also write about tech in general */
    if(a.t=='crypto'&&!CRYPTO.test(a.title+' '+a.blurb)){if(!TECHY.test(a.title))continue;a.t='tech'}
    if(a.t=='tech'&&OUTLETS[a.n].k=='o'&&a.n=='CISA'&&!/exploited|emergency|directive|joint|warn/i.test(a.title))continue;
    const x={id:k,n:a.n,t:/\b(bitcoin|btc|crypto\w*|ethereum|stablecoins?)\b/i.test(a.title)&&(a.t=='tech'||a.t=='business')?'crypto':a.t,title:a.title,url:a.url,at:a.at,blurb:a.blurb,img:a.img};seen.set(k,x);same.add(t);add.push(x);added++}
  add.sort((a,b)=>a.at-b.at);
  const rar=new Rarity;for(const a of items)rar.add(tokens(a.title+' '+a.blurb));for(const a of add)rar.add(tokens(a.title+' '+a.blurb));
  const ix=new Index(rar),st=new Map;
  const put=(s,a,v)=>{s.items.push(a);a.s=s.id;s.at=Math.max(s.at||0,a.at);ix.add(s,v)};
  for(const a of items.sort((a,b)=>a.at-b.at)){let s=st.get(a.s||a.id);if(!s)st.set(a.s||a.id,s={id:a.s||a.id,items:[],at:0});put(s,a,vector(a.title,a.blurb,rar))}
  for(const a of add){const v=vector(a.title,a.blurb,rar);
    /* one outlet writing twice about a subject is a follow-up, so it needs to be closer than two outlets would */
    let s=place(v,ix.near(v),a.at);if(s&&s.items.some(b=>b.n==a.n)&&like(v,s.mid).score<.5)s=null;
    if(!s)st.set(a.id,s={id:a.id,items:[],at:0});put(s,a,v);
    for(let o,i=0;i<4&&(o=twin(s,ix.near(s.mid)));i++){const[into,from]=o.items[0].at<=s.items[0].at?[o,s]:[s,o];for(const b of from.items){b.s=into.id;into.items.push(b)}into.at=Math.max(into.at,from.at);ix.fold(into,from);st.delete(from.id);s=into}}
  return{items:[...items,...add],stories:[...st.values()],added}}

const good=t=>{let s=0;const n=t.length;s+=n>=34&&n<=82?2:n<=100?1:n>125?-2:0;if(/\?/.test(t))s-=2;if(/^(live|watch|video|podcast|opinion|analysis|review)\b|\|/i.test(t))s-=2;if(/[“”"']/.test(t))s-=.3;const w=t.split(/\s+/).slice(1).filter(x=>/^[a-z]/i.test(x)&&x.length>3),up=w.filter(x=>/^[A-Z]/.test(x)).length;if(w.length&&up/w.length<.6)s+=.8;return s};
const QN={t:0,o:1,c:2,u:3,x:4};
export function story(s,now=Date.now()){
  const by=new Map;for(const a of s.items.slice().sort((a,b)=>a.at-b.at)){const q=quality(a.n);const old=by.get(a.n);if(!old||good(a.title)>good(old.title))by.set(a.n,{...a,q})}
  const out=[...by.values()].sort((a,b)=>QN[a.q]-QN[b.q]||(OUTLETS[a.n].p-OUTLETS[b.n].p)||a.at-b.at),front=out.filter(a=>a.q!='x');const pool=front.length?front:out;
  const pts=a=>good(a.title)+({t:3,o:.5,c:1,u:0,x:-9})[a.q]+(OUTLETS[a.n].p?-.4:0);
  const head=pool.reduce((a,b)=>pts(b)>pts(a)?b:a),tell=[head,...pool.filter(a=>a!=head)],sum=tell.find(a=>a.blurb?.length>105&&(a.q=='t'||head.q!='t'))||tell.find(a=>a.blurb?.length>60)||pool.find(a=>a.blurb);
  const votes={};for(const a of s.items)votes[a.t]=(votes[a.t]||0)+(OUTLETS[a.n].k=='s'&&a.t!='tech'?2:1);
  const t=Object.keys(votes).sort((a,b)=>votes[b]-votes[a]||(b==head.t)-(a==head.t))[0],hay=(head.title+' ').repeat(2)+out.slice(0,4).map(a=>a.title).join(' ')+' '+(sum?.blurb||'');
  const sub=(SUBS[t]||[]).map(([n,re])=>[n,(hay.match(new RegExp(re.source,'gi'))||[]).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])[0]?.[0]||'';
  const pic=pool.find(a=>a.img&&a.q!='x');
  const first=s.items.reduce((a,b)=>b.at<a.at?b:a);
  return{id:s.id,t,s:sub,at:Math.max(...pool.map(a=>a.at)),from:first.at,by:first.n,h:head.title,hn:head.n,sum:sum?.blurb||'',sn:sum?.n||'',img:pic?.img||'',pn:pic?.n||'',/* the other topics it belongs to: one stray outlet doesn't put a story there */
    also:Object.keys(votes).filter(x=>x!=t&&votes[x]/s.items.length>=.2),out:out.map(a=>({n:a.n,u:a.url,h:a.title,q:a.q,at:a.at}))}}
/* Trusted outlets count most, then how many others carry it, then how recent it is. */
export const score=(s,now)=>{const c=q=>s.out.filter(o=>o.q==q).length;return Math.log2(1+c('t')*2.2+c('o')*1.1+c('c')*.9+c('u')*.6)*8-(now-s.at)/36e5*.42-(now-s.from)/36e5*.1+(s.sum?1:-3)-(s.out.length==1?(SOFT.test(s.h)?14:4):SOFT.test(s.h)?2:0)};
/* how many stories one outlet may have to itself, higher where few outlets cover the topic */
const FEW={supply:5,photo:5,india:4,climate:4,crypto:3,health:4,science:3};
export function editions(stories,now=Date.now(),size=26){
  const all=stories.map(s=>story(s,now)).filter(s=>s.out.some(o=>o.q!='x')),res={};
  for(const t of Object.keys(TOPICS)){const span=['tech','crypto','world','business','sport'].includes(t)?40:72;
    const l=all.filter(s=>(s.t==t||(s.also.includes(t)&&s.out.length>2))&&now-s.at<span*36e5).map(s=>[score(s,now),s]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
    /* no single outlet may fill a topic */
    const n={},pick=[],fill=(l,few,upto)=>{for(const s of l){if(pick.length>=upto)break;if(pick.includes(s))continue;if(s.out.length==1){const k=s.out[0].n;if((n[k]||0)>=few)continue;n[k]=(n[k]||0)+1}pick.push(s)}};
    fill(l.filter(s=>score(s,now)>-14),FEW[t]||2,size);
    /* a quiet topic is topped up with its older news stories */
    fill(l.filter(s=>!SOFT.test(s.h)),(FEW[t]||2)+2,16);
    res[t]=pick}
  return res}
