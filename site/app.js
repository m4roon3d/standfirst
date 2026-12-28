{
const $=s=>document.querySelector(s),main=$('#main'),panel=$('#panel'),scrim=$('#scrim');
const ic=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const Q={t:'Trusted',o:'Official',c:'Mixed ratings',u:'Not rated',x:'Unreliable'},QS=['t','o','c','u','x'];
const SHOW={tech:['R','chip-bill'],ai:['S','ai'],crypto:['O','bitcoin-50k'],cyber:['P','padlock'],code:['Y','code'],gaming:['L','pad'],cars:['B','cybercab'],world:['Y','globe'],india:['P','bengaluru-funding'],bengaluru:['L','rickshaw'],politics:['S','podium'],business:['O','xerox'],markets:['P','candles'],supply:['S','ship'],science:['N','dark-galaxy'],space:['B','rocket'],climate:['S','turbine'],health:['Y','heart'],film:['R','clapper'],music:['L','vinyl'],books:['S','book'],design:['P','pencil'],photo:['Y','camera'],food:['L','bowl'],travel:['O','suitcase'],style:['P','sneaker'],good:['B','sunny'],sport:['S','trophy'],cricket:['Y','cricket'],football:['P','ball'],f1:['L','helmet'],gadgets:['S','phone'],startups:['Y','bengaluru-funding'],uk:['R','podium'],europe:['B','globe'],asia:['P','globe'],mideast:['O','globe'],africa:['Y','globe'],law:['S','gavel'],economy:['L','candles'],money:['Y','wallet'],energy:['O','turbine'],media:['P','paper'],history:['O','book'],fitness:['P','heart'],tennis:['Y','ball'],basketball:['O','basket'],nfl:['B','ball'],golf:['L','trophy'],rugby:['S','ball'],mumbai:['S','ship'],delhi:['O','podium'],chennai:['Y','sunny'],hyderabad:['P','rickshaw'],kolkata:['R','book'],pune:['B','rickshaw'],ahmedabad:['O','sunny'],kerala:['S','bird'],london:['R','storm'],newyork:['B','podium'],bayarea:['L','ai'],singapore:['P','ship'],dubai:['Y','sunny'],sydney:['S','bird'],toronto:['B','storm']};
/* what a story leans on when no trusted outlet carries it */
const CITE={'Research paper':'a research paper','Court records':'court records','Original document':'a document','US government record':'a US record','Government site':'a government site','US courts':'US court papers','UK law':'UK law'};
const cites=n=>CITE[n]||(/^(US|UK|European|Reserve|Bank of|World|White|United|Government)/.test(n)?'the '+n:n);

/* ---- inside the Android app ----
   The app shows this same page and reads every outlet's article itself, so nothing depends on an outlet allowing frames.
   Links for it start with standfirst:// and android/ in the repo answers them. NATIVE is the version that's running, NEWEST the one on offer. */
const NATIVE=+(/standfirst-android\/(\d+)/.exec(navigator.userAgent)||[])[1]||0,NEWEST=1;
const native=(what,o)=>`standfirst://${what}?`+Object.entries(o).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&');

/* ---- what the reader has chosen, kept in this browser ---- */
const KEY='standfirst-1';
const st={watch:[],topics:['tech','crypto'],hide:[],mute:[],saved:[],read:[],view:'flip',peek:0,trust:'std',ai:1,worn:{},alert:0,via:'',flashSeen:0,look:'poster',scheme:'auto',ts:1,still:0,photos:1,place:'',near:'',km:0,nearAt:0};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const keep=()=>{st.read=st.read.slice(-600);try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const flick=(list,v)=>{const i=list.indexOf(v);i<0?list.push(v):list.splice(i,1);keep();return i<0};

let tab='today',pick='all',idx=0,query='',seq=[],order=[],openId=null,kind='all',allOut=false,back=null;

/* ---- the news: data/index.json lists topics and outlets, data/<topic>.json holds that topic's stories in order ---- */
let IDX=null,TOPICS=[],topic={},SRC={},POOL={},WEEK={},STORIES=[],JUST=[],next_=null,looked=0;
/* which stories are showing: now (today's edition), new (newest first), week, or one past day such as 2026-12-24 */
let day='now';
const dayOf=t=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const back_=n=>{const d=new Date;d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return dayOf(d)};
const dayName=(d,long)=>d=='now'?'Today':d=='new'?'Just in':d=='week'?(long?'The whole week':'This week'):d==back_(1)?'Yesterday':new Date(d+'T12:00').toLocaleDateString('en-GB',long?{weekday:'long',day:'numeric',month:'short'}:{weekday:'short',day:'numeric'});
const older=()=>day!='now'&&day!='new';
const byId={},link=u=>/^https?:\/\//i.test(u||'')?u:'';
const get=async n=>{const r=await fetch(`data/${n}.json`,{cache:'no-cache'});if(!r.ok)throw Error(n+' '+r.status);return r.json()};
const paper=l=>(l||[]).filter(d=>link(d.u)).map(d=>({u:esc(d.u),n:esc(d.n),w:esc(d.w)}));
/* everything in a story was written by somebody else, so it is made safe here, once */
const clean=s=>{const{h,sum}=s;return{...s,h:esc(h),sum:esc(sum),raw:h,rawSum:sum,img:link(s.img),ai:s.ai?.s?{s:esc(s.ai.s),w:esc(s.ai.w||''),at:+s.ai.at,n:+s.ai.n}:null,cmp:s.cmp?.c?{c:esc(s.cmp.c),at:+s.cmp.at}:null,out:s.out.filter(o=>link(o.u)&&SRC[o.n]).map(o=>({...o,h:esc(o.h),u:esc(o.u),b:esc(o.b||''),g:SRC[o.n].k=='g',pr:SRC[o.n].k=='w'})),docs:paper(s.docs),wires:paper(s.wires)}};
const ORDER={t:0,o:1,c:2,u:3,x:4};
/* The outlets are in data/sources.json, fetched again only when the list of outlets changes (sv), not with every edition.
   data/edition.json is everything else. index.json, the older file with both, is the fallback. */
let SRCS=null,SV=null;
const front=async()=>{try{const[i,d]=await Promise.all([get('edition'),SRCS?null:get('sources')]);if(d){SRCS=d.sources;SV=d.sv}
  if(i.sv!=SV){const x=await get('sources');SRCS=x.sources;SV=x.sv}return{...i,sources:SRCS}}catch(e){if(/ 404$/.test(e.message))return get('index');throw e}};
const readIndex=i=>{IDX=i;TOPICS=i.topics;topic=Object.fromEntries(i.topics.map(t=>[t.id,t]));SRC=Object.fromEntries(i.sources.map(x=>[x.n,x]));st.topics=st.topics.filter(t=>topic[t])};
/* one topic failing doesn't hold up the others */
async function need(ts,into=POOL){const r=await Promise.allSettled(ts.filter(t=>!into[t]).map(async t=>{const d=await get(t);into[t]=d.stories;into[t].latest=d.latest||[];into[t].brief=d.brief||null}));const bad=r.find(x=>x.status=='rejected');if(bad)throw bad.reason}
const needWeek=async ts=>{const r=await Promise.allSettled(ts.filter(t=>!WEEK[t]).map(async t=>{WEEK[t]=(await get('week/'+t)).stories}));const bad=r.find(x=>x.status=='rejected');if(bad)throw bad.reason};
const load=async()=>{await need(st.topics);if(older())await needWeek(st.topics)};
/* what came in last for a topic, as stories */
const latestOf=t=>{const l=POOL[t]||[];return(l.latest||[]).map(x=>typeof x=='string'?l.find(s=>s.id==x):x).filter(Boolean)};
/* Every list runs in the order the news came in, newest first, and shows when each story first came in. Today and a topic's page put
   their top story ahead of it, timed by its newest report, and only This week, the biggest stories of seven days, goes by size. */
const timeline=(l,top)=>{const u=[...new Map(l.filter(Boolean).map(s=>[s.id,{...s,at:s.from}])).values()].sort((a,b)=>b.from-a.from),t=top&&u.find(s=>s.id==top.id);return t?[{...top,top:1},...u.filter(s=>s!=t)]:u};
const showing=t=>{const l=POOL[t]||[];return day=='now'?[...l,...latestOf(t)]:day=='new'?latestOf(t).map(s=>({...s,at:s.from})):day=='week'?(WEEK[t]||[]).map(s=>({...s,at:s.mid})).sort((a,b)=>b.w-a.w):(WEEK[t]||[]).filter(s=>dayOf(s.mid)==day).map(s=>({...s,at:s.from}))};
/* one list out of the topics being followed; a story in two of them appears once, where it ranks higher */
function gather(){const m=new Map;for(const t of st.topics)showing(t).forEach((s,i)=>{const o=m.get(s.id);if(!o||i<o.pos)m.set(s.id,{...clean(s),t:st.topics.includes(s.t)?s.t:t,pos:i})});
  STORIES=[...m.values()].filter(s=>s.out.length).sort((a,b)=>day!='week'?b.from-a.from:a.pos-b.pos||st.topics.indexOf(a.t)-st.topics.indexOf(b.t));dress(STORIES);STORIES.forEach(s=>byId[s.id]=s);
  /* what has just come in, for the strip on Today's cover: each story once, newest first */
  const j=new Map;if(day=='now')for(const t of st.topics){const l=POOL[t]||[];for(const x of l.latest||[]){const s=typeof x=='string'?l.find(y=>y.id==x):x;if(s&&!j.has(s.id))j.set(s.id,byId[s.id]||{...clean(s),t:st.topics.includes(s.t)?s.t:t})}}
  JUST=[...j.values()].filter(s=>s.out.length).sort((a,b)=>b.from-a.from).slice(0,40);const bare=JUST.filter(s=>!s.art);dress(bare);bare.forEach(s=>byId[s.id]=s)}
/* a story keeps the cover it was first given */
function dress(l){const fit=l.map(s=>({s,c:{id:s.id,t:s.t,h:s.raw,sum:s.rawSum,img:s.img}}));COVERS.dress(fit.map(x=>x.c),st.worn);for(const{s,c}of fit)Object.assign(s,{art:c.art,photo:c.photo,bg:c.bg,fg:c.fg})}
async function everything(){try{await need(TOPICS.map(t=>t.id))}catch(e){if(!Object.keys(POOL).length)throw e}const m=new Map;await needWeek(st.topics).catch(()=>{});for(const t of TOPICS)for(const s of[...POOL[t.id]||[],...WEEK[t.id]||[]])if(!m.has(s.id))m.set(s.id,byId[s.id]||clean(s));const l=[...m.values()].filter(s=>s.out.length);const bare=l.filter(s=>!s.art);dress(bare);bare.forEach(s=>byId[s.id]=s);return l}

/* ---- breaking news: what several outlets took up at once, from data/breaking.json ---- */
let BRK={},FLASH=[];
const getBreaking=()=>get('breaking').then(d=>{FLASH=d.items||[];BRK=Object.fromEntries(FLASH.map(b=>[b.id,b.at]));return FLASH},()=>FLASH);
const brk=s=>Date.now()-(BRK[s.id]||0)<6*36e5?'<i class="brk">Breaking</i>':'';

/* Alerts. In a browser they come as Web Push from the small Worker in push/, which only ever sends an empty nudge: the service worker
   then reads data/breaking.json itself. Where push isn't available, an open tab checks every two minutes instead. In the Android app, the app does it. */
const PUSH='https://standfirst-push.ramanan-srinivasan.workers.dev/';
const wantsIt=b=>st.alert=='all'||[b.t,...b.also||[]].some(t=>st.topics.includes(t));
const canAlert=()=>NATIVE?NATIVE>=2:'Notification'in window&&'serviceWorker'in navigator;
const ALERTS=[['off','Off','No alerts.'],['mine','Topics in Today','Only news in the topics you follow.'],['all','Every topic','Any breaking story standfirst finds, whatever its topic.']];
const alertBox=()=>`<h2 class="sub">Breaking news alerts</h2><div class="modes" role="radiogroup" aria-label="Breaking news alerts">${ALERTS.map(([m,a,b])=>`<button role="radio" data-alert="${m}" aria-checked="${(st.alert||'off')==m}"><span><b>${a}</b>${m!='off'&&(st.alert||'off')==m?`<em>${NATIVE?'On':st.via=='push'?'On, even when standfirst is closed':'On while standfirst is open'}</em>`:''}</span><p>${b}</p></button>`).join('')}</div>
  <p class="note" style="margin-top:10px">${canAlert()?'A story counts as breaking when at least four outlets, two of them rated reliable, report it within three hours. Features such as food or style never send alerts.':NATIVE?'Alerts come with the next version of the app.':'This browser can’t show alerts.'}</p>`;
/* the service worker can't read this page's storage, so what it needs is kept where it can */
const prefs=()=>caches?.open('standfirst-prefs').then(c=>c.put('prefs',new Response(JSON.stringify({alert:st.alert,topics:st.topics,watch:st.watch.map(w=>w.q),names:Object.fromEntries(TOPICS.map(t=>[t.id,t.n]))})))).catch(()=>{});
const b64key=k=>Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function subscribe(){try{if(!('PushManager'in window))return false;const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(!sub){const r=await fetch(PUSH+'key');if(!r.ok)return false;sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64key((await r.json()).key)})}
  return(await fetch(PUSH+'subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint,topics:st.alert=='all'?'all':st.topics,watch:st.watch.map(w=>w.q)})})).ok}catch{return false}}
async function unsubscribe(){try{const sub=await(await navigator.serviceWorker.ready).pushManager?.getSubscription();if(!sub)return;await fetch(PUSH+'unsubscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint})}).catch(()=>{});await sub.unsubscribe()}catch{}}
const tellApp=m=>NATIVE&&(location.href=native('alerts',{on:m||'off',topics:st.topics.join(',')}));
async function setAlerts(m){if(!canAlert())return toast(NATIVE?'Alerts come with the next version of the app':'This browser can’t show alerts');
  if(NATIVE){st.alert=m;keep();redo();toast(m?'Alerts are on':'Alerts are off');return tellApp(m)}
  if(!m){const p=st.via=='push';st.alert=0;st.via='';keep();redo();if(p)unsubscribe();return toast('Alerts are off')}
  const p=await Notification.requestPermission();if(p!='granted')return toast(p=='denied'?'Notifications are blocked for standfirst. Allow them in your browser’s site settings, then try again.':'Alerts need your permission');
  st.alert=m;st.flashSeen=Math.max(st.flashSeen,...FLASH.map(b=>b.at));keep();await prefs();st.via=await subscribe()?'push':'page';keep();redo();
  toast(st.via=='push'?'Alerts are on':'Alerts are on while standfirst is open')}
/* following another topic changes which alerts are wanted */
let following;const alertsFollow=()=>{if(!st.alert)return;clearTimeout(following);following=setTimeout(()=>{if(NATIVE)return tellApp(st.alert);prefs();if(st.via=='push'&&st.alert=='mine')subscribe()},1500)};
/* without push, an open tab checks for itself */
const say_=b=>`${topic[b.t]?.n||'News'}: ${b.n} outlets, ${b.q} of them rated reliable`;
async function flashes(){if(!st.alert||NATIVE||st.via=='push'||window.Notification?.permission!='granted')return;try{const n=await(await fetch('data/now.json',{cache:'no-store'})).json();if(!n.flash||n.flash<=st.flashSeen)return;
  const l=(await getBreaking()).filter(b=>b.at>st.flashSeen&&wantsIt(b)).slice(0,3),reg=await navigator.serviceWorker.ready;
  for(const b of l.reverse())reg.showNotification(b.h,{body:say_(b),tag:b.id,data:{id:b.id},icon:'icon-192.png',badge:'icon-192.png'});st.flashSeen=n.flash;keep()}catch{}}
setInterval(flashes,12e4);

/* ---- helpers ---- */
const PAID={has:n=>!!SRC[n]?.p};
const allowed=o=>!st.mute.includes(o.n)&&(st.trust=='all'||o.q!='x')&&(st.trust!='strict'||o.q=='t'||o.q=='o');
const kept=s=>s.out.filter(allowed),outs=s=>{const k=kept(s);return(k.length?k:s.out).slice().sort((a,b)=>QS.indexOf(a.q)-QS.indexOf(b.q))};
const count=l=>Object.fromEntries(QS.map(q=>[q,l.filter(o=>o.q==q).length]));
const SHIELD='M10 1 18.500 4v6.500C18.500 15.800 15 19.400 10 21 5 19.400 1.500 15.800 1.500 10.500V4z';
const badge=q=>`<svg class="bd ${q}" viewBox="0 0 20 22" aria-hidden="true"><path d="${SHIELD}"/><path class="m" d="${{t:'m6 11 3 3 5.500-6.500',o:'M10 6.500v0M10 10v5',c:'M10 6v6M10 15.500v0',u:'M6.500 11h7',x:'m7 8 6 6M13 8l-6 6',d:'M6 7.500h8M6 11h8M6 14.500h4.500'}[q]}"/></svg>`;
const mixBar=l=>{const c=count(l);return`<div class="mix">${QS.filter(q=>c[q]).map(q=>`<i class="${q}" style="flex:${c[q]}">${c[q]}</i>`).join('')}</div>`};
const outlets=n=>n==1?'1 outlet':n+' outlets';
const trust=s=>{const c=count(outs(s));return c.t>1?['t',c.t+' trusted outlets']:c.t?['t','1 trusted outlet']:c.o?['o','Official source']:s.docs.length?['d','Cites '+cites(s.docs[0].n)]:s.wires.length?['d','Cites '+s.wires[0].n]:['u','No trusted outlet yet']};
const ago=s=>{const m=(Date.now()-s.at)/6e4,h=m/60;return m<2?'Just now':h<1?Math.floor(m)+' min ago':h<24?Math.floor(h)+'h ago':h<48?'Yesterday':new Date(s.at).toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
const draws=id=>`<svg viewBox="0 0 400 400">${ART[id]||ART.paper}</svg>`;
/* on a past day the hour says more than the age */
const when=s=>older()&&day!='week'?clock(s.at):ago(s);
const art=s=>typeof s=='string'?`<div class="art" aria-hidden="true">${draws(s)}</div>`:s.photo&&st.photos?`<div class="art shot${FLAT[s.img]?' flat" style="background:'+FLAT[s.img]:''}" aria-hidden="true"><img src="${esc(s.img)}" alt="" referrerpolicy="no-referrer" decoding="async" loading="lazy"${CORS[host(s.img)]==1?' crossorigin="anonymous"':''} data-of="${s.id}">${s.pn?`<small class="pc">Photo: ${esc(s.pn)}</small>`:''}</div>`:`<div class="art" aria-hidden="true">${draws(s.art)}</div>`;
/* a photo that won't load is replaced by a drawing */
const noPhoto=img=>{const id=img.dataset.of,s=byId[id];if(s){s.photo=false;if(st.worn[id]){st.worn[id][1]=0;st.worn[id][3]=1;keep()}}const a=img.parentNode;a.classList.remove('shot');a.innerHTML=draws(s?.art||'paper')};
document.addEventListener('error',e=>{const i=e.target;if(!i.dataset?.of)return;
  /* a site that let standfirst look at its pictures before may have stopped: show the picture without looking */
  if(i.crossOrigin){CORS[host(i.src)]=0;keepCors();i.removeAttribute('crossorigin');i.src=i.src;return}noPhoto(i)},true);
/* and so is a thumbnail too small to fill a cover */
document.addEventListener('load',e=>{const i=e.target;if(!i.dataset?.of||!i.naturalWidth)return;if(i.naturalWidth<320)return noPhoto(i);const u=i.getAttribute('src');FLAT[u]?flat(i):i.crossOrigin?colours(i,u):flatCheck(u)},true);
/* An outlet's picture that is mostly one flat colour is a graphic, often a title card with words on it, and cropping it cuts the words off.
   Such a picture is shown whole, on its own background colour. Looking at its colours needs the outlet's server to allow it (CORS);
   where it doesn't, the picture is shown as before. Product shots on white are caught too, and look right shown whole. */
const FLAT={};
/* Looking at a picture's colours used to mean fetching it a second time. Now each site is tried once: one that allows it gets its pictures
   fetched once, in a way that can be looked at, and one that doesn't is never asked again. */
const host=u=>{try{return new URL(u).host}catch{return''}},CORS=(()=>{try{return JSON.parse(localStorage.getItem('standfirst-cors')||'{}')}catch{return{}}})();
const keepCors=()=>{try{localStorage.setItem('standfirst-cors',JSON.stringify(CORS))}catch{}};
const flat=i=>{const a=i.parentNode;if(!a?.classList.contains('shot'))return;a.classList.add('flat');a.style.background=FLAT[i.getAttribute('src')]};
function colours(t,u){if(u in FLAT&&FLAT[u])return;FLAT[u]='';try{const N=40,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(t,0,0,N,N);
    const d=x.getImageData(0,0,N,N).data,bin={};let top='',most=0;
    for(let i=0;i<d.length;i+=4){const k=(d[i]>>4)*256+(d[i+1]>>4)*16+(d[i+2]>>4),b=bin[k]||=[0,0,0,0];b[0]++;b[1]+=d[i];b[2]+=d[i+1];b[3]+=d[i+2];if(b[0]>most){most=b[0];top=k}}
    if(most<N*N*.42)return;const b=bin[top];FLAT[u]=`rgb(${Math.round(b[1]/b[0])},${Math.round(b[2]/b[0])},${Math.round(b[3]/b[0])})`;
    document.querySelectorAll('img[data-of]').forEach(i=>{if(i.getAttribute('src')==u)flat(i)})}catch{CORS[host(u)]=0;keepCors()}}
function flatCheck(u){const h=host(u);if(u in FLAT||h in CORS)return;FLAT[u]='';CORS[h]=0;const t=new Image;t.crossOrigin='anonymous';t.referrerPolicy='no-referrer';
  t.onload=()=>{CORS[h]=1;keepCors();delete FLAT[u];colours(t,u)};t.onerror=()=>keepCors();t.src=u}
const ink=s=>`style="--c:${INK[s.bg]};--f:${s.fg}${s.h.length>66?`;--k:${s.h.length>112?.74:s.h.length>88?.82:.91}`:''}"`;
const visible=t=>STORIES.filter(s=>s.t==t&&!st.hide.includes(s.t+'/'+s.s)&&kept(s).length);
/* Today, Just in and each past day run newest first, Today with its top story ahead; This week shares about 40 of the biggest stories between the topics. */
function edition(){const ts=pick=='all'?st.topics:[pick];
  if(day!='week'){const l=ts.flatMap(visible),lim=st.view=='lines'?99:40;
    /* the top story is the one ranked first in the edition, where pos counts from the top of each topic's list */
    const top=day=='now'?l.reduce((a,b)=>!a||b.pos<a.pos||b.pos==a.pos&&ts.indexOf(b.t)<ts.indexOf(a.t)?b:a,null):null;return timeline(l,top).slice(0,lim)}
  const each=st.view=='lines'||ts.length<2?1e3:Math.max(2,Math.ceil((day=='week'?40:30)/ts.length)),src=ts.flatMap(t=>visible(t).slice(0,each).map((s,i)=>[i,s])).sort((a,b)=>a[0]-b[0]||a[1].pos-b[1].pos).map(x=>x[1]),out=[];
  while(src.length){const a=out.at(-1),b=out.at(-2);let i=a&&b&&a.t==b.t?src.findIndex(s=>s.t!=a.t):0;out.push(src.splice(Math.max(i,0),1)[0])}
  return out}
const radar=list=>list.filter(s=>!outs(s).some(o=>o.g)).sort((a,b)=>outs(b).length-outs(a).length||b.at-a.at);
/* a saved story is kept whole, because it leaves the feeds after a few days */
const isSaved=id=>st.saved.some(x=>x.id==id);
const freeze=s=>({id:s.id,t:s.t,s:s.s,...s.ai&&{ai:{...s.ai,s:un(s.ai.s),w:un(s.ai.w)}},...s.cmp&&{cmp:{c:un(s.cmp.c),at:s.cmp.at}},at:s.at,from:s.from,by:s.by,h:s.raw,sum:s.rawSum,sn:s.sn,hn:s.hn,pn:s.pn,img:s.img,art:s.art,photo:s.photo,bg:s.bg,fg:s.fg,out:s.out.slice(0,14).map(o=>({n:o.n,q:o.q,at:o.at,h:un(o.h),u:un(o.u),...o.b&&{b:un(o.b)}})),docs:s.docs.map(d=>({...d,u:un(d.u)})),wires:s.wires.map(d=>({...d,u:un(d.u)}))});
const un=t=>t.replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c)),thaw=x=>({...clean(x)});
const saveBtn=s=>`<button class="rnd" data-save="${s.id}" aria-pressed="${isSaved(s.id)}" aria-label="Save story">${ic('saved')}</button>`;
const save=id=>{const on=!isSaved(id);if(on&&!byId[id])return false;on?st.saved.push(freeze(byId[id])):st.saved=st.saved.filter(x=>x.id!=id);keep();document.querySelectorAll(`[data-save="${id}"]`).forEach(x=>x.setAttribute('aria-pressed',on));return on};
/* the bookmark above an article in the Android app */
addEventListener('standfirst-save',e=>{if(isSaved(e.detail.id)!=e.detail.on)save(e.detail.id);if(tab=='saved'&&!openId)saved()});
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)};
const clock=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
const upd=()=>{if(!IDX)return'';const m=(Date.now()-IDX.updated)/6e4;return m>50?`Last updated ${ago({at:IDX.updated}).toLowerCase()}. New stories appear as soon as the next check gets through.`:`Updated ${ago({at:IDX.updated}).toLowerCase()}. New stories appear here by themselves.`};
const NOTE=()=>`${upd()} Headlines, summaries and photos belong to the outlets, and every story links to the original.`;
/* pages turn without moving when the phone asks for less motion, or when it's turned off in Settings */
const lessMotion=matchMedia('(prefers-reduced-motion:reduce)'),calm={get matches(){return!!st.still||lessMotion.matches}};
const play=(el,frames,ms,done)=>{if(calm.matches||!el.animate)return done?.();const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});let d=0;const f=()=>{if(!d){d=1;done?.();if(!done)a.cancel()}};a.onfinish=f;setTimeout(f,ms+120)};

/* ---- getting to an article ----
   Nothing opens a new tab. Outlets that allow it are read inside the app; the others take over the page, and Back returns to the same spot. */
const inApp=o=>NATIVE||SRC[o.n]?.f;
const way=(s,o)=>NATIVE?esc(native('read',{u:un(o.u),n:o.n,q:o.q,r:o.pr?'Press release':Q[o.q],t:s.raw,id:s.id})):SRC[o.n]?.f?`#${s.id}~${s.out.indexOf(o)}`:o.u;
/* a story only one outlet has, with nothing else to show, goes straight to the article */
const solo=s=>{const o=outs(s);return o.length==1&&!s.docs.length&&!s.wires.length?o[0]:null};
const seen=id=>{if(!st.read.includes(id)){st.read.push(id);keep()}};
const go=s=>{const o=solo(s);if(!o)return location.hash=s.id;seen(s.id);marks();const h=way(s,o);h[0]=='#'?location.hash=h:leaveTo(un(h),s.id)};
/* whether it's saved is added at the last moment, for the bookmark above the article */
const leaveTo=(u,id)=>location.href=NATIVE&&u.startsWith('standfirst://read')?u+'&saved='+ +isSaved(id):u;
const tag=s=>{const o=solo(s);return o?[o.q,'Read at '+o.n]:trust(s)};
const href=s=>{const o=solo(s);return o?`href="${way(s,o)}" data-seen="${s.id}"`:`href="#${s.id}"`};

/* ---- the story itself, shown inside a flip page or in the panel ---- */
/* the article the main button opens: a trusted one, without a paywall and readable in the app where there's a choice, and then the outlet whose words are already on the page */
const lead=s=>{const o=outs(s),pt=x=>({t:8,o:4,c:2,u:1,x:0})[x.q]*4-(PAID.has(x.n)?3:0)+(inApp(x)?2:0)+(x.n==s.hn)+(x.n==s.sn)/2;return o.reduce((a,b)=>pt(b)>pt(a)?b:a)};
const names=l=>l.length<3?l.join(' and '):l.length==3?`${l[0]}, ${l[1]} and ${l[2]}`:`${l[0]}, ${l[1]} and ${l.length-2} others`;
function coverage(s){const o=outs(s),c=count(o),l=o.filter(x=>kind=='all'||x.q==kind),show=allOut?l:l.slice(0,6),tr=o.filter(x=>x.q=='t').map(x=>x.n),out=st.trust=='all'?[]:s.out.filter(x=>x.q=='x').map(x=>x.n);
  const say=c.t>1?`${names(tr)} ${c.t==2?'both':'all'} report this, and each is rated reliable.`:c.t?`${tr[0]} is rated reliable. Look for a second trusted outlet before you rely on it.`:c.o?'This comes straight from the people involved. No trusted outlet has reported it here yet.':s.docs.length||s.wires.length?`No trusted outlet here has this yet, but ${(s.docs[0]||s.wires[0]).w} links to ${s.docs.length?cites(s.docs[0].n):s.wires[0].n}, so you can check it yourself.`:'None of the trusted outlets here has this yet. Check a second source before you rely on it.';
  return`<h2>${o.length==1?(c.o?'An official source':`Only ${o[0].n} has this so far`):c.t?`${c.t} trusted ${c.t==1?'outlet':'outlets'}, ${o.length} in all`:c.o?'An official source':'No trusted outlet yet'}</h2><p class="say">${say}</p>${o.length>1?mixBar(o):''}${QS.filter(q=>c[q]).length>1?`<div class="bg">${QS.filter(q=>c[q]).map(q=>`<button class="tag" data-kind="${q}" aria-pressed="${kind==q}">${badge(q)}${Q[q]}</button>`).join('')}</div>`:''}<ul>${show.map(x=>`<li><a class="out" href="${way(s,x)}">${badge(x.q)}<div><b>${x.n}</b><small>${x.pr?'Press release':Q[x.q]}${PAID.has(x.n)?', subscription':''}</small></div>${PAID.has(x.n)?ic('lock'):inApp(x)?'':ic('out')}</a></li>`).join('')}</ul>${l.length>show.length?`<button class="btn o more" data-all>Show all ${l.length}</button>`:''}${out.length?`<p class="say">Left out as unreliable: ${names(out)}.</p>`:''}`}
/* the filings, papers, laws and wire reports the outlets link to */
const proof=s=>{const l=[...s.docs.map(d=>['d',d.n,d]),...s.wires.map(d=>['t',d.n+' report',d])];return l.length?`<section class="proof"><h2>Check it yourself</h2><p class="say">What these outlets link to in their reports.</p><ul>${l.map(([q,n,d])=>`<li><a class="out" href="${d.u}">${badge(q)}<div><b>${n}</b><small>Linked by ${d.w}</small></div>${ic('out')}</a></li>`).join('')}</ul></section>`:''};
/* the same event in other outlets' words: trusted ones first, near-copies left out */
const words=t=>new Set(t.toLowerCase().match(/[a-z0-9]{4,}/g)||[]);
const tell=s=>{const got=[words(s.h)],l=[];for(const o of outs(s)){if(o.h==s.h)continue;const w=words(o.h);if(!w.size||got.some(g=>[...w].filter(x=>g.has(x)).length/w.size>.7))continue;got.push(w);l.push(o);if(l.length==5)break}return l};
const credit=(s,ai)=>{const m={};for(const[k,n]of[['headline',s.hn],['summary',!ai&&s.sn],['photo',s.photo&&s.pn]])if(n)(m[n]??=[]).push(k);const t=Object.entries(m).map(([n,k])=>(k.length>2?'headline, summary and photo':k.join(' and '))+' from '+n).join(', ');return t[0].toUpperCase()+t.slice(1)};
/* the summary a model wrote from the outlets' reports, always labelled, with the outlets' own words right after it */
const opening=s=>st.ai&&s.ai?`<p class="sum">${s.ai.s}</p><p class="by">Written by AI ${ago(s.ai).toLowerCase()} from what ${outlets(s.ai.n)} published. It can be wrong. <button class="lk" data-ai>Turn off</button></p>${s.ai.w?`<div class="why"><h2>Why it matters</h2><p>${s.ai.w}</p></div>`:''}`:s.sum?`<p class="sum">${s.sum}</p><p class="by">${credit(s)}</p>`:`<p class="sum">${s.out[0].n} gave no summary with this one. Open the story to read it.</p>`;
const voices=s=>{const t=tell(s),o=st.ai&&s.ai&&s.sum&&s.out.find(o=>o.n==s.sn);return o?[{...o,b:s.sum},...t.filter(x=>x.n!=o.n)]:t};
/* how the outlets' versions differ, written by AI from their headlines and summaries, labelled like the summary */
const differs=s=>st.ai&&s.cmp?`<div class="why cmp"><h2>How the coverage differs</h2><p>${s.cmp.c}</p><p class="by">Written by AI ${ago(s.cmp).toLowerCase()} from the outlets’ headlines and summaries. It can be wrong.</p></div>`:'';
const body=s=>{const t=voices(s),ai=st.ai&&s.ai,f=s.by&&s.out.length>1;return`<div class="body">${opening(s)}${differs(s)}${t.length?`<div class="tell"><h2>${ai?'In the outlets’ own words':'How others tell it'}</h2><dl>${t.map(o=>`<a href="${way(s,o)}"><dt>${badge(o.q)}${o.n}</dt><dd><b>${o.h}</b>${o.b?`<span>${o.b}</span>`:''}</dd></a>`).join('')}</dl></div>`:''}${ai||f?`<p class="say">${ai?credit(s,1)+'. ':''}${f?`${s.by} had it first here, ${ago({at:s.from}).toLowerCase()}.`:''}</p>`:''}<section class="who">${coverage(s)}</section>${proof(s)}</div>`};
/* Read, and the stories either side, which a swipe across the story reaches too */
const goBar=(s,pv,nx)=>{const f=lead(s);return`<div class="go"><a class="btn" href="${way(s,f)}">Read at ${f.n}</a><button class="rnd" data-prev aria-label="Previous story"${pv?'':' disabled'}>${ic('back')}</button><button class="rnd" data-next aria-label="Next story"${nx?'':' disabled'}>${ic('fwd')}</button></div>`};
const tools=s=>`<div class="tools"><button class="rnd" data-close aria-label="Close story">${ic('close')}</button>${saveBtn(s)}<button class="rnd" data-share="${s.id}" aria-label="Copy link">${ic('share')}</button></div>`;

/* ---- flip ---- */
const page=i=>i>=seq.length?endPage():poster(seq[i],i);
/* Today opens on a cover: the lead story, and what has just come in under it */
const newest=()=>day!='now'?[]:JUST.filter(s=>(pick=='all'||s.t==pick||s.also?.includes(pick))&&!st.hide.includes(s.t+'/'+s.s)&&kept(s).length&&s.id!=seq[0]?.id);
const justIn=l=>`<div class="just"><p class="jh"><b>Just in</b><button class="lk" data-day="new">See all</button></p><ul>${l.map(x=>`<li><a ${href(x)}><span>${ago({at:x.from})}</span><b>${x.h}</b></a></li>`).join('')}</ul></div>`;
const poster=(s,i)=>{const[q,label]=tag(s),o=solo(s),l=i?[]:newest().slice(0,4);return`<article class="poster${s.h.length<62?' brief':''}${l.length?' front':''}" ${ink(s)}>${art(s)}<div class="txt"><p class="meta"><b>${s.top?'Top story · ':''}${topic[s.t].n}${brk(s)}</b><span>${when(s)}</span><span>${i+1} of ${seq.length}</span></p><h2>${s.h}</h2><p class="sum">${s.sum}</p>${l.length?justIn(l):''}<div class="foot">${o?`<a class="pill" ${href(s)}>${badge(q)}<span>${label}</span></a>`:`<button class="pill" data-open="${s.id}" aria-label="Open story, ${label}">${badge(q)}<span>${label}</span></button>`}${saveBtn(s)}<button class="rnd next" data-flip="1" aria-label="Next story">${ic('next')}</button></div></div></article>`};
/* the edition ends, and the day before is one tap away */
const before=()=>{const i=day=='now'||day=='new'?0:day=='week'?9:[1,2,3,4,5,6].find(n=>back_(n)==day)||9;return i<6?back_(i+1):''};
const endPage=()=>{const b=before();return`<article class="end"><div class="top">${seq.slice(0,12).map(s=>`<div ${ink(s)} class="art">${art(s)}</div>`).join('')}</div><div class="txt"><h2>${day=='now'?'That’s today’s edition':day=='new'?'You’re up to date':day=='week'?'That was the week':'That was '+dayName(day,1).replace('Yes','yes')}</h2><p>${seq.length} stories, and nothing left to scroll. ${upd()}</p><div class="foot">${b?`<button class="btn" data-day="${b}">Go to ${dayName(b,1).replace('Yes','yes')}</button>`:'<button class="btn" data-day="now">Back to today</button>'}<a class="btn o" href="#topics">Add a topic</a></div></div></article>`};
let stage,busy=false,moved=false;
const pg=(i,c='')=>`<div class="pg ${c}">${page(i)}</div>`;
const flipping=()=>tab=='today'&&st.view=='flip'&&!!stage?.isConnected;
/* the cover's Just in tiles: as many as fit whole, in pairs, and none rather than one cut off */
const fitCover=()=>stage?.querySelectorAll('.just').forEach(j=>{const l=[...j.querySelectorAll('li')],over=()=>j.scrollHeight>j.clientHeight+1;j.hidden=false;
  /* on a short screen the tiles get smaller before any are left out */
  for(const tight of[false,true]){j.classList.toggle('tight',tight);l.forEach(x=>x.hidden=false);let n=l.length;while(n&&over()){n-=n>2?2:1;l.forEach((x,i)=>x.hidden=i>=n)}if(n)return}j.hidden=true});
/* a look's font can arrive after the cover is drawn, and change what fits */
document.fonts?.addEventListener('loadingdone',()=>fitCover());
function live(){stage.innerHTML=pg(idx,'live');fitCover();const s=seq[idx];$('#say').textContent=s?`${idx+1} of ${seq.length}. ${s.raw}`:'End of the edition'}
function layers(a,b){stage.innerHTML=`<div class="half a">${pg(a)}<i></i></div><div class="half b">${pg(b)}<i></i></div><div class="half b flap">${pg(a)}<i></i></div><div class="half a flap">${pg(b)}<i></i></div>`;fitCover()}
function pose(q){const k=stage.children;if(k.length<4)return;const w=stage.classList.contains('wide'),up=q<.5,sh=k=>k.lastElementChild.style;
  k[2].style.visibility=up?'visible':'hidden';k[3].style.visibility=up?'hidden':'visible';
  k[2].style.transform=w?`rotateY(${-180*q}deg)`:`rotateX(${180*q}deg)`;k[3].style.transform=w?`rotateY(${180-180*q}deg)`:`rotateX(${180*q-180}deg)`;
  sh(k[2]).opacity=q*.55;sh(k[3]).opacity=(1-q)*.6;sh(k[1]).opacity=Math.max(0,.5-q);sh(k[0]).opacity=Math.max(0,q-.5)}
function tween(a,b,done){if(calm.matches){pose(b);return done()}const T=140+420*Math.abs(b-a),t0=performance.now();busy=true;(function f(t){const x=Math.min(1,Math.max(0,(t-t0)/T)),e=1-Math.pow(1-x,3);pose(a+(b-a)*e);x<1?requestAnimationFrame(f):(busy=false,done())})(t0)}
function turn(d,then){const to=idx+d;if(busy||to<0||to>seq.length)return;layers(Math.min(idx,to),Math.max(idx,to));const a=d>0?0:1;pose(a);tween(a,1-a,()=>{idx=to;live();then?.()})}
/* the cover's lower half folds out into the story, on the same page */
function unfold(s){const po=stage.querySelector('.live .poster');if(!po)return;const w=stage.classList.contains('wide');
  po.insertAdjacentHTML('beforeend',tools(s));po.insertAdjacentHTML('afterend',`<div class="sheet" tabindex="-1" role="region" aria-label="${s.h}">${body(s)}${goBar(s,idx>0,true)}</div>`);
  const sh=po.nextElementSibling;po.classList.add('still','open');if(!w)sh.style.top=Math.ceil(po.querySelector('h2').getBoundingClientRect().bottom-stage.getBoundingClientRect().top+16)+'px';
  if(!w){po.classList.remove('open');po.offsetHeight;po.classList.remove('still');po.classList.add('open')}
  play(sh,[{transform:`perspective(1500px) ${w?'rotateY(-86deg)':'rotateX(86deg)'}`},{transform:'perspective(1500px) rotateX(0)'}],480);sh.focus({preventScroll:true})}
function fold(done){const sh=stage.querySelector('.sheet');if(!sh){live();return done?.()}const w=stage.classList.contains('wide');sh.previousElementSibling.classList.remove('open');sh.previousElementSibling.querySelector('.tools')?.remove();
  busy=true;play(sh,[{transform:'perspective(1500px) rotateX(0)'},{transform:`perspective(1500px) ${w?'rotateY(-88deg)':'rotateX(88deg)'}`}],260,()=>{busy=false;if(stage.isConnected)live();done?.()})}
function flip(){
  main.innerHTML='<div class="stage" tabindex="0" role="group" aria-roledescription="flip book" aria-label="Today’s stories. Use the arrow keys to turn pages and Enter to open one."></div>';stage=main.firstChild;
  const fit=()=>{const w=stage.clientWidth>stage.clientHeight*1.15;if(w!=stage.classList.contains('wide')){stage.classList.toggle('wide',w);if(openId&&stage.querySelector('.sheet')){live();unfold(byId[openId])}}};fit();const ro=new ResizeObserver(()=>{if(!stage.isConnected)return ro.disconnect();fit();fitCover()});ro.observe(stage);document.fonts?.ready.then(fitCover);
  idx=Math.min(idx,seq.length);live();
  let g=null;
  stage.onpointerdown=e=>{moved=false;if(busy||e.button||e.target.closest('.sheet'))return;g={x:e.clientX,y:e.clientY,t:e.timeStamp,d:0,q:0}};
  stage.onpointermove=e=>{if(!g||busy)return;const w=stage.classList.contains('wide'),m=w?e.clientX-g.x:e.clientY-g.y,L=(w?stage.clientWidth:stage.clientHeight)*.72;
    if(openId){if(!w&&m>34){moved=true;g=null;leave()}return}
    if(g.tug)return tug(e.clientY-g.y-9);
    if(!g.d&&(w||!idx)&&!checking){const y=e.clientY-g.y;if(y>9&&y>Math.abs(e.clientX-g.x)){moved=true;g.tug=1;try{stage.setPointerCapture(e.pointerId)}catch{}return}}
    if(!g.d){if(Math.abs(m)<9)return;const d=m<0?1:-1,to=idx+d;moved=true;if(to<0||to>seq.length){g=null;return}g.d=d;try{stage.setPointerCapture(e.pointerId)}catch{}layers(Math.min(idx,to),Math.max(idx,to))}
    g.q=Math.min(1,Math.max(0,g.d>0?-m/L:1-m/L));g.v=m/Math.max(1,e.timeStamp-g.t);pose(g.q)};
  stage.onpointerup=stage.onpointercancel=()=>{setTimeout(()=>moved=false,60);if(g?.tug){g=null;return letGo()}if(!g||!g.d){g=null;return}const{d,q,v}=g;g=null;const part=d>0?q:1-q,go=part>.3||(Math.abs(v)>.35&&Math.sign(v)==-d&&part>.04);
    tween(q,go==(d>0)?1:0,()=>{if(go)idx+=d;live()})};
  let lock=0;stage.addEventListener('wheel',e=>{if(e.target.closest('.sheet'))return;e.preventDefault();if(openId)return;const m=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(m)<12||performance.now()<lock)return;lock=performance.now()+750;turn(m>0?1:-1)},{passive:false});
  if(!st.peek&&seq.length&&!calm.matches)setTimeout(()=>{if(!stage.isConnected||g||busy||idx||openId||!seq.length)return;st.peek=1;keep();layers(0,1);tween(0,.16,()=>tween(.16,0,live))},1100)}

/* ---- cards and headlines ---- */
const cov=s=>{const[q,label]=tag(s);return`<p class="cov">${badge(q)}${label}</p>`};
const cls=s=>(st.read.includes(s.id)?' read':'')+(openId==s.id?' on':'');
const card=(s,c)=>`<article class="card ${c}${cls(s)}" data-id="${s.id}" ${ink(s)}>${art(s)}<div class="in"><p class="meta"><b>${s.top?'Top story · ':''}${topic[s.t].n}${brk(s)}</b><span>${when(s)}</span></p><h3><a ${href(s)}>${s.h}</a></h3>${c.includes('big')?`<p class="sum">${s.sum}</p>`:''}${cov(s)}</div></article>`;
const rail=(l,h,p,c='')=>`<section class="radar${c}"><div><h2>${h}</h2><p>${p}</p></div><div class="rail scroll">${l.map(s=>`<a class="mini" ${href(s)} ${ink(s)}>${art(s)}<div><h3>${s.h}</h3><span>${c?ago({at:s.from}):outs(s).length==1?outs(s)[0].n:outlets(outs(s).length)}</span></div></a>`).join('')}</div></section>`;
/* past days, at the end of Today */
const earlier=()=>day=='now'?`<div class="foot days"><button class="btn o" data-day="${back_(1)}">Yesterday</button><button class="btn o" data-day="week">This week</button></div>`:'';
function cards(){const top=seq.slice(0,4);let r=radar(seq.slice(4)).slice(0,8);if(r.length<3)r=[];const rest=seq.slice(4).filter(s=>!r.includes(s)),feed=[...top,...rest];
  const band=r.length?rail(r,'Under the radar','Only specialist outlets have these so far.'):'';
  main.innerHTML=`<div class="wrap"><h2 class="sr">Stories</h2><div class="feed">${feed.map((s,i)=>card(s,i==0?'big lead':'row')+(i==Math.min(3,feed.length-1)?band:'')).join('')}</div>${earlier()}<p class="note">${NOTE()}</p></div>`}
const line=s=>{const[q,label]=tag(s);return`<li class="ln${cls(s)}" data-id="${s.id}" ${ink(s)}><div style="grid-column:2"><a ${href(s)}><b>${s.h}</b></a><span class="lt">${badge(q)}${label}, ${when(s).replace('Yes','yes').replace('Just','just')}</span></div></li>`};
function lines(){const ts=pick=='all'?st.topics:[pick];
  if(day!='week'){order=seq;const[t,...r]=seq,top=t?.top;main.innerHTML=`<div class="wrap">${top?`<section class="grp"><h2>Top story</h2><ul>${line(t)}</ul></section>`:''}<section class="grp"><h2>${day=='now'?'Newest first':dayName(day,1)}</h2><ul>${(top?r:seq).map(line).join('')}</ul></section>${earlier()}<p class="note">${NOTE()}</p></div>`;return}
  order=ts.flatMap(t=>seq.filter(s=>s.t==t));
  main.innerHTML=`<div class="wrap">${ts.map(t=>[t,seq.filter(s=>s.t==t)]).filter(x=>x[1].length).map(([t,l])=>`<section class="grp"><h2>${topic[t].n}</h2><ul>${l.map(line).join('')}</ul></section>`).join('')}${earlier()}<p class="note">${NOTE()}</p></div>`}

/* ---- going to another day: from the end of the edition, or the strip of what just came in ---- */
const days=$('#days');
const shut=()=>{if(days.hidden)return;days.hidden=true;$('[data-days]')?.setAttribute('aria-expanded',false)};
async function setDay(d){shut();const was=day;if(openId||reading){openId=null;hidePanelNow();hideReader();history.replaceState(null,'','#today')}day=d;idx=0;
  if(older()&&st.topics.some(t=>!WEEK[t])){tab='today';wait('Getting '+dayName(d,1).replace('The','the').replace('Yes','yes'));try{await load()}catch{if(!st.topics.some(t=>WEEK[t])){day=was;toast('Couldn’t load that day. Check your connection.')}}if(day!=d&&day!=was)return}
  gather();if(tab!='today'||location.hash!='#today'){tab='today';history.replaceState(null,'','#today')}draw();$('[data-days]')?.focus({preventScroll:true})}

/* ---- tabs ---- */
function chips(){const own=st.topics;$('#chips').innerHTML=own.length?`${day!='now'?`<button class="day" data-day="now" aria-label="${dayName(day,1)}. Back to today">${ic('back')}${dayName(day)}</button>`:''}<button class="only" data-only aria-pressed="${st.trust=='strict'}" aria-label="Trusted only">${badge('t')}Trusted</button>${st.ai&&briefs().length?`<a class="brief" href="#brief">${ic('brief')}Brief</a>`:''}<button data-pick="all" aria-pressed="${pick=='all'}">Everything</button>${own.map(t=>`<button data-pick="${t}" aria-pressed="${pick==t}">${topic[t].n}</button>`).join('')}<a href="#topics">${ic('plus')}Topic</a>`:''}
function today(){
  const own=st.topics;if(pick!='all'&&!own.includes(pick))pick='all';seq=order=edition();chips();
  if(!seq.length){const has=(pick=='all'?own:[pick]).some(t=>STORIES.some(s=>s.t==t));main.innerHTML=`<div class="wrap"><div class="empty">${st.trust=='strict'&&has?'<h2>No trusted outlet has these yet</h2><p>Every story here comes from outlets nobody has rated. Turn off Trusted to read them with a label.</p><button class="btn" data-only>Show rated and unrated</button>':`<h2>${own.length?'No stories here yet':'Pick something to read about'}</h2><p>${!own.length?'Choose at least one topic and your edition builds itself.':older()?'Nothing was kept from this day for the topics you follow. Try another day.':'Everything in this topic is switched off or muted. Turn something back on under Topics or Sources.'}</p><a class="btn" href="#topics">Choose topics</a>`}</div></div>`;return}
  ({flip,cards,lines})[st.view]();main.insertAdjacentHTML('afterbegin',`<h1 class="sr">${dayName(day,1)}${pick!='all'?', '+topic[pick].n:''}</h1>`)}
const look_=id=>{const[bg,a]=SHOW[id]||['Y','paper'];return[`--c:${INK[bg]};--f:${'BNK'.includes(bg)?'#fff':'#000'}`,a]};
const tile=t=>{const on=st.topics.includes(t.id),[c,a]=look_(t.id);return`<div class="tile" style="${c}"><a href="#t:${t.id}" aria-label="${t.n}, ${t.c==1?'1 story':t.c+' stories'}">${art(a)}<span class="bt"><strong>${t.n}</strong><em>${t.c==1?'1 story':t.c+' stories'}</em></span></a><button class="tick" data-topic="${t.id}" aria-pressed="${on}" aria-label="${on?'Remove '+t.n+' from Today':'Add '+t.n+' to Today'}">${ic(on?'check':'plus')}</button></div>`};
const GSLUG=g=>'g-'+g.toLowerCase().replace(/[^a-z]+/g,'-');
let tq='';
const topicTiles=()=>{const q=tq.trim().toLowerCase(),l=TOPICS.filter(t=>!q||(t.n+' '+t.g).toLowerCase().includes(q));
  return l.length?[...new Set(l.map(t=>t.g))].map(g=>`<h2 class="sub" id="${GSLUG(g)}">${g}</h2><div class="tiles">${l.filter(t=>t.g==g).map(tile).join('')}</div>`).join(''):`<div class="empty" style="padding-top:18px"><h2>No topic called “${esc(tq)}”</h2><p>Try a broader word, or search the stories instead.</p><a class="btn" href="#search">Search stories</a></div>`};
function topics(){tq='';const gs=[...new Set(TOPICS.map(t=>t.g))];
  main.innerHTML=`<div class="wrap"><div class="hd"><h1>Topics</h1><p>${TOPICS.length} to choose from. Tap ${ic('plus')} to add one to Today, or open it to look inside.</p></div>
  <input type="search" id="tq" placeholder="Find a topic or a place" aria-label="Find a topic"><div class="jump scroll" role="group" aria-label="Go to a group">${gs.map(g=>`<button class="tag" data-jump="${GSLUG(g)}">${g}</button>`).join('')}</div>
  <div id="tl">${topicTiles()}</div>
  <a class="srcrow" href="#sources">${ic('sources')}<span><b>Sources and ratings</b><small>${IDX.sources.length} outlets, and how far you can rely on each</small></span>${ic('fwd')}</a>
  ${st.topics.map(t=>[t,[...new Set(STORIES.filter(s=>s.t==t&&s.s).map(s=>s.s))].sort()]).filter(x=>x[1].length>1).map(([t,l])=>`<h3 class="fine">Fine-tune ${topic[t].n}</h3><div class="bg">${l.map(x=>`<button class="tag" data-sub="${t}/${x}" aria-pressed="${!st.hide.includes(t+'/'+x)}">${x}</button>`).join('')}</div>`).join('')}${offer()}</div>`}
/* the Android app, offered to anyone who could use it and doesn't have the newest one */
const offer=()=>NATIVE?NATIVE<NEWEST?get_('There’s a newer version of the app','Download it and install it over this one. Your topics and saved stories stay.'):'':!NEWEST||/iPhone|iPad|Macintosh/.test(navigator.userAgent)?'':get_('standfirst for Android','Every article opens inside the app, with your place kept.');
const get_=(a,b)=>`<aside class="apk"><svg viewBox="0 0 52 52" aria-hidden="true"><path d="M10 11h32v11H10z" fill="#000"/><path d="M10 27h32v4.500H10zM10 34.500h32V39H10z" fill="#FF5038"/></svg><div><b>${a}</b><p>${b}</p></div><a class="btn" href="standfirst.apk" download>Download</a></aside>`;
const sourceList=()=>IDX.sources.slice().sort((a,b)=>ORDER[a.q]-ORDER[b.q]||b.c-a.c||a.n.localeCompare(b.n));
const srcRows=()=>{const q=query.toLowerCase(),l=sourceList().filter(o=>o.n.toLowerCase().includes(q)&&(kind=='all'||o.q==kind));return l.length?l.map(o=>{const off=!allowed(o),m=st.mute.includes(o.n),t=o.t.map(t=>topic[t].n);return`<li class="src${off?' off':''}">${badge(o.q)}<a href="#o:${encodeURIComponent(o.n)}"><b>${o.n}</b><small>${o.k=='w'?'Press releases':Q[o.q]+({g:' for games',f:' for film',m:' for music'}[o.by]||'')}, ${!o.ok?'not answering right now':(o.c==1?'1 story':o.c+' stories')+' in '+(t.length<3?t.join(' and '):t.slice(0,2).join(', ')+' and '+(t.length-2)+' more')}</small></a><button class="tag" data-mute="${esc(o.n)}">${m?'Unmute':'Mute'}</button></li>`}).join(''):`<li class="empty"><p>No source here called “${esc(query)}”.</p></li>`};
const MODES=[['strict','Trusted only','Outlets rated reliable, and official sources. Fewer stories, especially in crypto.'],['std','Balanced','Leaves out outlets rated unreliable. Everything unrated carries a label.'],['all','Everything','Every outlet, including the ones rated unreliable.']];
function sources(){query='';kind='all';const all=sourceList();
  main.innerHTML=`<div class="wrap" style="max-width:860px"><div class="hd"><h1>Sources</h1><p>${all.length} outlets, and how far you can rely on each. ${upd()}</p></div>
  <p class="note" style="margin:0 0 4px">Which outlets get in, AI summaries and breaking news alerts are in <a href="#settings">Settings</a>.</p>
  <h2 class="sub" id="rated">How outlets are rated</h2>${mixBar(all)}<ul class="kinds">${[['t','Wikipedia’s editors agree it is generally reliable.'],['o','A company, government or group in the story, speaking for itself.'],['c','Editors disagree, or it depends on the subject.'],['u','Not on any of the lists. That doesn’t make it wrong, only unchecked.'],['x','Rated unreliable, or no longer accepted as a source.']].map(([q,t])=>`<li>${badge(q)}<div><b>${Q[q]}</b><p>${t}</p></div></li>`).join('')}</ul>
  <p class="note" style="margin-top:16px">Ratings come from lists that Wikipedia’s editors keep: their <a href="https://en.wikipedia.org/wiki/Wikipedia:Reliable_sources/Perennial_sources">most discussed sources</a>, their <a href="https://en.wikipedia.org/wiki/Wikipedia:NPPSG">guide for checking new articles</a>, and separate lists for games, film and music. They are checked every week and last changed on ${new Date(IDX.rated).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}. Shared under CC BY-SA. standfirst doesn’t rate anyone itself.</p>
  <h2 class="sub">All outlets</h2><input type="search" id="srcq" placeholder="Find a source" aria-label="Find a source"><ul id="srcl" style="margin-top:8px">${srcRows()}</ul>${offer()}<p class="note">${NOTE()}</p></div>`}
/* ---- one topic, or one outlet, without following it ---- */
let bkey='';
const home=()=>tab=='browse'?bkey:tab;
async function browse(){const[,k,v]=/^([to]):(.*)$/.exec(bkey),key=decodeURIComponent(v),was=bkey,y=main.scrollTop;
  const T=k=='t'&&topic[key],O=k=='o'&&SRC[key];
  if(!T&&!O){main.innerHTML=`<div class="wrap"><div class="empty"><h2>Nothing here</h2><p>That ${k=='t'?'topic':'outlet'} isn’t in standfirst any more.</p><a class="btn" href="#${k=='t'?'topics':'sources'}">${k=='t'?'All topics':'All sources'}</a></div></div>`;return}
  const head=T?(()=>{const[c,a]=look_(key),on=st.topics.includes(key);return`<div class="bh" style="${c}">${art(a)}<div class="in"><p class="meta"><b>${T.g}</b></p><h1>${T.n}</h1><p>${T.c==1?'1 story':T.c+' stories'} today, ${T.w} this week</p><button class="btn follow" data-topic="${key}" aria-pressed="${on}">${on?ic('check')+'In Today':ic('plus')+'Add to Today'}</button></div></div>`})()
    :`<div class="hd oh">${badge(O.q)}<div><h1>${O.n}</h1><p>${O.k=='w'?'Press releases':Q[O.q]}${O.p?', usually asks for a subscription':''}. ${O.t.slice(0,O.t.length>6?5:6).map(t=>`<a href="#t:${t}">${topic[t].n}</a>`).join(', ')}${O.t.length>6?` and ${O.t.length-5} more topics`:''}.</p><p>${!O.ok?'Not answering right now. ':''}<button class="tag" data-mute="${esc(O.n)}">${st.mute.includes(O.n)?'Unmute':'Mute'}</button></p></div></div>`;
  main.innerHTML=`<div class="wrap">${head}<h2 class="sr">Stories</h2><div class="feed" id="bl"><p class="note">Getting the stories…</p></div></div>`;
  let l=[];try{if(T){await need([key]);const raw=[...POOL[key],...latestOf(key)],bare=raw.filter(s=>!byId[s.id]).map(clean);dress(bare);bare.forEach(s=>byId[s.id]=s);l=timeline(raw.map(s=>byId[s.id]).filter(s=>s?.out.length&&kept(s).length),byId[POOL[key][0]?.id])}
    /* an outlet's page goes by when that outlet itself reported each story */
    else l=(await everything()).map(s=>{const o=s.out.find(o=>o.n==key);return o&&{...s,at:o.at}}).filter(Boolean).sort((a,b)=>b.at-a.at).slice(0,60)}catch{}
  if(bkey!=was||tab!='browse')return;l=order=l.filter(s=>s&&s.out.length&&kept(s).length);
  $('#bl').outerHTML=l.length?`<div class="feed">${l.map((s,i)=>card(s,i==0?'big lead':'row')).join('')}</div><p class="note">${NOTE()}</p>`:`<div class="empty"><h2>No stories here right now</h2><p>${T?'Nothing in this topic made it into today’s edition yet.':'Nothing from this outlet is in the last week’s stories, or you’ve muted it.'}</p></div>`;
  main.scrollTop=y;marks()}
/* ---- Local: the news of the place the phone is in ----
   The phone says roughly where it is, and the page picks the nearest place standfirst has local news for. Only that place's name is kept;
   the position itself is never stored or sent anywhere. A place can also be chosen by hand, here or in Settings. */
const PLACES=()=>TOPICS.filter(t=>t.at);
const km=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const nearest=p=>PLACES().map(t=>[t,Math.min(...t.at.map(x=>km(p,x)))]).sort((a,b)=>a[1]-b[1])[0];
/* inside the Android app, finding the place needs version 3 */
const canLocate=()=>'geolocation'in navigator&&(!NATIVE||NATIVE>=3)&&isSecureContext;
const INDIA=new Set(['bengaluru','mumbai','delhi','chennai','hyderabad','kolkata','pune','ahmedabad','kerala']);
let finding=null,why='',tried=0;
function locate(){if(finding)return finding;why='';tried=Date.now();
  finding=new Promise(ok=>navigator.geolocation.getCurrentPosition(p=>{const[t,d]=nearest([p.coords.latitude,p.coords.longitude])||[];if(t){st.near=t.id;st.km=Math.round(d);st.nearAt=Date.now();keep()}ok(true)},
    e=>{why=e.code==1?'denied':'failed';ok(false)},{enableHighAccuracy:false,maximumAge:15*6e4,timeout:2e4})).finally(()=>finding=null);return finding}
const placeList=(now,auto)=>{const l=PLACES(),btn=t=>`<button class="tag" role="radio" data-place="${t.id}" aria-checked="${now==t.id}">${t.n}</button>`;
  return`<div class="places" role="radiogroup" aria-label="Place for Local news">${canLocate()?`<div class="row"><button class="tag here" role="radio" data-place="" aria-checked="${!!auto}">${ic('local')}Where I am</button></div>`:''}
  <h3>India</h3><div class="row">${l.filter(t=>INDIA.has(t.id)).map(btn).join('')}</div><h3>Around the world</h3><div class="row">${l.filter(t=>!INDIA.has(t.id)).map(btn).join('')}</div></div>`};
let choosing=false;
async function local(){const was=tab;
  const auto=!st.place,id=st.place||st.near,T=topic[id];
  /* where the phone is, looked up again after a quarter of an hour; the last place shows meanwhile */
  if(auto&&canLocate()&&!choosing&&Date.now()-Math.max(st.nearAt,tried)>15*6e4){if(!T)main.innerHTML=`<div class="wrap"><div class="finding" role="status">${ic('local')}<p>Finding local news for where you are</p></div></div>`;
    const moved=await locate();if(tab!=was)return;if(moved&&st.near!=id||!T)return local()}
  if(!T||choosing){const note=!canLocate()?(NATIVE?'Finding where you are comes with the next version of the app. Until then, choose a place.':'This browser can’t say where you are. Choose a place.')
      :why=='denied'?'standfirst isn’t allowed to know where you are. You can allow location in your phone’s settings, or choose a place.':why?'Your phone couldn’t say where you are just now. Choose a place, or try again.':'Choose the place you want local news for.';
    main.innerHTML=`<div class="wrap" style="max-width:860px"><div class="hd"><h1>Local</h1><p>${note}</p></div>${placeList(st.place,auto&&T)}${T?'<button class="btn o" data-choose="0">Done</button>':''}<p class="note">standfirst has local news for ${PLACES().length} places so far. When you use your location, only the nearest place is kept on this phone, never where you are.</p></div>`;return}
  const[c,a]=look_(id),on=st.topics.includes(id),far=auto&&st.km>60;
  const where=auto?(far?`The nearest place standfirst has local news for, about ${st.km} km from you.`:'Near you, from your phone’s location.'):'The place you chose.';
  main.innerHTML=`<div class="wrap"><div class="bh lh" style="${c}">${art(a)}<div class="in"><p class="meta"><b>Local</b></p><h1>${T.n}</h1><p class="where">${where} ${T.c==1?'1 story':T.c+' stories'} today.</p>
    <div class="acts"><button class="btn follow" data-topic="${id}" aria-pressed="${on}">${on?ic('check')+'In Today':ic('plus')+'Add to Today'}</button><button class="btn o" data-choose="1">Change place</button></div></div></div><h2 class="sr">Stories</h2><div class="feed" id="bl"><p class="note">Getting the stories…</p></div></div>`;
  let l=[];try{await need([id]);const raw=[...POOL[id],...(POOL[id].latest||[]).filter(x=>typeof x!='string')],bare=raw.filter(s=>!byId[s.id]).map(clean);dress(bare);bare.forEach(s=>byId[s.id]=s);
    l=timeline(raw.map(s=>byId[s.id]).filter(s=>s?.out.length&&kept(s).length),byId[POOL[id][0]?.id])}catch{}
  if(tab!='local'||(st.place||st.near)!=id)return;
  order=l;
  $('#bl').outerHTML=l.length?`<div class="feed">${l.map((s,i)=>card(s,i==0?'big lead':'row')).join('')}</div><p class="note">${NOTE()}</p>`
    :`<div class="empty"><h2>No local stories right now</h2><p>Nothing from ${T.n} has come in today yet. Pull down to check again.</p></div>`;marks()}
function saved(){const l=order=st.saved.map(x=>byId[x.id]??=thaw(x)).reverse();
  main.innerHTML=`<div class="wrap"><div class="hd"><h1>Saved</h1></div>${l.length?`<div class="feed">${l.map(s=>card(s,'row')).join('')}</div>`:`<div class="empty"><h2>Nothing saved yet</h2><p>Tap the bookmark on any story to keep it here for later.</p><a class="btn" href="#today">Go to Today</a></div>`}</div>`}
/* Search reads data/search.json, a short line for each of today's stories in every topic, instead of loading every topic,
   and data/search-week.json for the days before when the reader asks for them. A story found there is loaded from its own topic
   when it's opened. Without those files, search falls back to loading every topic. */
let ALL=null,FIND=null,FINDAT=0,WEEKFIND=null,wantWeek=false,finding_=null;
/* written by someone else, so made safe here, once, like clean() does for stories */
const hitOf=r=>({id:r[0],t:r[1],h:esc(r[2]),from:+r[3],o:String(r[4]).split('|').map(esc),n:+r[5],tr:+r[6],old:!!r[8],dev:r[9],hay:(r[2]+' '+String(r[4]).replace(/\|/g,' ')+' '+r[7]+' '+(topic[r[1]]?.n||'')).toLowerCase(),head:String(r[2]).toLowerCase()});
function finder(){const stale=!FIND||FINDAT<(IDX?.updated||0);if(!stale&&(!wantWeek||WEEKFIND))return Promise.resolve();
  return finding_||=(async()=>{const[d,w]=await Promise.all([stale?get('search'):null,wantWeek&&(stale||!WEEKFIND)?get('search-week'):null]);
    if(d){FIND=d.s.map(hitOf);FINDAT=Math.max(d.updated,IDX?.updated||0)}if(w)WEEKFIND=w.s.map(hitOf)})().finally(()=>finding_=null)}
const terms=q=>q.toLowerCase().match(/[\p{L}\p{N}$]+/gu)||[];
const word=w=>new RegExp('(^|[^\\p{L}\\p{N}])'+w.replace(/[$]/g,'\\$&'),'u'),starts=(hay,w)=>word(w).test(hay);
/* every word must be there, at the start of a word; a match in the headline counts most, then newer and better-covered stories */
const rank=(l,q)=>{const ws=terms(q),rx=ws.map(word),ph=q.trim().toLowerCase();if(!ws.length)return[];const out=[];
  for(const x of l){let sc=0,head=0;for(const r of rx){if(r.test(x.head)){sc+=3;head++}else if(r.test(x.hay))sc+=1;else{sc=-1;break}}
    if(sc<0)continue;if(head==ws.length)sc+=2;if(ws.length>1&&x.head.includes(ph))sc+=3;if(x.tr)sc+=.5;if(x.n>2)sc+=.5;out.push([sc,x])}
  return out.sort((a,b)=>b[0]-a[0]||b[1].from-a[1].from).slice(0,60).map(y=>y[1])};
/* topics and outlets whose names match go first, as a way straight to them */
const suggest=q=>{const ws=terms(q);if(!ws.length||q.trim().length<2)return'';const has=n=>ws.every(w=>starts(n.toLowerCase(),w));
  const t=TOPICS.filter(x=>has(x.n)).slice(0,3),o=IDX.sources.filter(x=>has(x.n)).sort((a,b)=>b.c-a.c).slice(0,3);
  return t.length||o.length?`<div class="bg sugg" role="group" aria-label="Topics and outlets">${t.map(x=>`<a class="tag" href="#t:${x.id}">${ic('topics')}${x.n}</a>`).join('')}${o.map(x=>`<a class="tag" href="#o:${encodeURIComponent(x.n)}">${badge(x.q)}${esc(x.n)}</a>`).join('')}</div>`:''};
const hit=x=>{const s=byId[x.id];if(s)return line({...s,at:x.from});const[c]=look_(x.t);
  return`<li class="ln${st.read.includes(x.id)?' read':''}" data-id="${x.id}" style="${c}"><div style="grid-column:2"><a href="#${x.id}" data-find="${x.t}"><b>${x.h}</b></a><span class="lt">${badge(x.tr?'t':'u')}${x.tr>1?x.tr+' trusted outlets':x.tr?'1 trusted outlet':x.n==1?'Read at '+x.o[0]:outlets(x.n)}, ${ago({at:x.from}).replace('Yes','yes').replace('Just','just')}</span></div></li>`};
const found=()=>{const q=query.trim();order=[];if(!q)return watchList()+`<p class="note" style="margin-top:14px">Search headlines and outlets across every topic and the whole week, including topics you haven’t turned on. End with a question mark to ask standfirst instead.</p>`;
  const extra=`<div class="qa">${st.ai?`<button class="btn o" data-ask>${ic('brief')}Ask standfirst</button>`:''}${watching(q)?'':`<button class="btn o" data-watch>${ic('next')}Watch “${esc(q)}”</button>`}</div>`+answerBox(q);
  return extra+found_(q)};
const found_=q=>{
  if(FIND){const l=order=rank(WEEKFIND?FIND.concat(WEEKFIND):FIND,q),more=WEEKFIND?`<p class="note">Today’s stories and the past week’s.</p>`:`<button class="btn o more" data-weekfind>Search the past week too</button>`;
    return suggest(q)+(l.length?`<ul>${l.map(hit).join('')}</ul>`:`<div class="empty" style="padding-top:22px"><h2>No match for “${esc(query)}”${WEEKFIND?'':' today'}</h2><p>Try a company, a coin or an outlet, such as Meta, Bitcoin or BBC.</p></div>`)+more}
  if(!ALL)return'<p class="note" style="margin-top:14px">Getting the stories…</p>';const lq=q.toLowerCase();const l=order=ALL.filter(s=>(s.raw+' '+s.rawSum+' '+s.s+' '+topic[s.t]?.n+' '+s.out.map(o=>o.n+' '+un(o.h))).toLowerCase().includes(lq)).sort((a,b)=>b.from-a.from).slice(0,60).map(s=>({...s,at:s.from}));return suggest(q)+(l.length?`<ul>${l.map(line).join('')}</ul>`:`<div class="empty" style="padding-top:22px"><h2>No match for “${esc(query)}”</h2><p>Try a company, a coin or an outlet, such as Meta, Bitcoin or BBC.</p></div>`)};
/* ---- Ask the news: a question answered by AI from the stories standfirst holds, through the small Worker in ask/ ----
   The question goes to that Worker and to Google's Gemini, and nowhere else; neither the question nor the answer is kept. */
const ASK='https://standfirst-ask.ramanan-srinivasan.workers.dev/';let ANS=null,asking='';
const answerBox=q=>{if(asking==q)return`<section class="answer" role="status"><p class="note">Asking standfirst…</p></section>`;if(!ANS||ANS.q!=q)return'';
  if(ANS.error)return`<section class="answer"><p class="note">${esc(ANS.error)}</p></section>`;
  const link=x=>`<li><a href="#${esc(x.id)}"${byId[x.id]?'':` data-find="${esc(x.t)}"`}>${esc(x.h)}</a></li>`;
  return ANS.answer?`<section class="answer"><h2>${ic('brief')}Answer</h2><p>${esc(ANS.answer)}</p><ul>${(ANS.cites||[]).map(link).join('')}</ul><p class="by">Written by AI just now from ${ANS.stories.length==1?'1 story':ANS.stories.length+' stories'} in standfirst. It can be wrong, so check the stories.</p></section>`
    :`<section class="answer"><p class="note">${ANS.stories?.length?'standfirst’s stories don’t answer that yet. These come closest:':'standfirst has no stories about that yet.'}</p>${ANS.stories?.length?`<ul>${ANS.stories.slice(0,5).map(link).join('')}</ul>`:''}</section>`};
async function askIt(){const q=query.trim();if(!q||asking)return;asking=q;ANS=null;const show=()=>{if($('#res')&&query.trim()==q)$('#res').innerHTML=found()};show();
  try{const r=await fetch(ASK,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({q})}),j=await r.json().catch(()=>({}));ANS={q,...(r.ok?j:{error:j.error||'Couldn’t ask just now. Try again in a minute.'})}}
  catch{ANS={q,error:navigator.onLine?'Couldn’t ask just now. Try again in a minute.':'You’re offline, so standfirst can’t answer right now.'}}
  asking='';show()}
/* ---- Watches: a company, coin or subject, and only stories the AI judged real developments ----
   Kept in this browser. While standfirst is open it looks every half hour; with alerts on in a browser, the alerts Worker looks too. */
const watching=q=>st.watch.some(w=>w.q.toLowerCase()==q.toLowerCase());
const watchNew=w=>FIND?rank(FIND,w.q).filter(x=>x.dev===1&&x.from>w.seen):[];
const watchList=()=>st.watch.length?`<section class="watches"><h2 class="sub">Watching</h2><ul>${st.watch.map((w,i)=>{const n=watchNew(w).length;return`<li><button class="wq" data-look="${i}"><b>${esc(w.q)}</b><span>${n?n+' new':'Nothing new'}</span></button><button class="rnd x" data-unwatch="${i}" aria-label="Stop watching ${esc(w.q)}">${ic('close')}</button></li>`}).join('')}</ul><p class="note">Only stories judged real developments count as new, not opinion, prices or lists.${st.alert&&st.via=='push'?' Alerts come to this browser even when standfirst is closed.':st.alert?' Alerts come while standfirst is open.':' Turn on alerts in Settings to hear about them.'}</p></section>`:'';
function watchAdd(q){q=q.trim().slice(0,60);if(!q||watching(q))return;if(st.watch.length>=10)return toast('You can watch up to 10 things');st.watch.push({q,seen:Date.now()});keep();watchPrefs();toast('Watching '+q)}
function watchSeen(i){const w=st.watch[i];if(!w)return;w.seen=Date.now();keep();watchPrefs()}
/* what the service worker and the alerts Worker need to know: the words only */
const watchPrefs=()=>{prefs();if(st.via=='push')subscribe()};
let watchedAt=0;
async function watchCheck(){if(!st.watch.length||Date.now()-watchedAt<18e5)return;watchedAt=Date.now();try{await finder()}catch{return}
  const fresh=st.watch.map(w=>[w,watchNew(w)]).filter(([,l])=>l.length);if(!fresh.length)return;
  const[w,l]=fresh[0],say=fresh.length==1?`${l.length} new on ${w.q}`:`New on ${fresh.map(([w])=>w.q).slice(0,3).join(', ')}`;toast(say);
  if(st.alert&&!NATIVE&&window.Notification?.permission=='granted'&&document.hidden)navigator.serviceWorker?.ready.then(r=>r.showNotification(un(l[0].h),{body:'Watching '+w.q,tag:'w-'+l[0].id,data:{id:l[0].id},icon:'icon-192.png',badge:'icon-192.png'})).catch(()=>{})}
function search(){main.innerHTML=`<div class="wrap" style="max-width:760px"><div class="hd"><h1>Search</h1></div><input type="search" id="q" placeholder="A company, coin, outlet or topic" aria-label="Search stories" value="${esc(query)}"><div id="res" style="margin-top:8px">${found()}</div></div>`;$('#q').focus({preventScroll:true});
  const show=()=>{if($('#res'))$('#res').innerHTML=found()};
  if(!FIND||FINDAT<(IDX?.updated||0))finder().then(show,()=>{if(!ALL)everything().then(l=>{ALL=l;show()},()=>{ALL=STORIES;show();toast('Couldn’t load the other topics, so this searches yours')});else show()})}
/* a story found in search, loaded from its topic: today's edition first, then the week */
async function fetchStory(id,t){try{await need([t]);let s=[...POOL[t]||[],...latestOf(t)].find(x=>x.id==id);if(!s){await needWeek([t]);s=(WEEK[t]||[]).find(x=>x.id==id)}
    if(!s)return toast('That story has left standfirst');if(!byId[id]){const c=clean(s);dress([c]);byId[id]=c}location.hash=id}
  catch{toast('Couldn’t open that story. Check your connection.')}}

/* ---- Settings: how standfirst looks and behaves, kept in this browser ---- */
const SIZES=[[.9,'Small'],[1,'Standard'],[1.12,'Large'],[1.25,'Largest']],SCHEMES=[['auto','Match phone'],['light','Light'],['dark','Dark']],LAYOUTS=[['flip','Flip'],['cards','Cards'],['lines','Headlines']];
const seg=(name,list,now,key)=>`<div class="seg" role="radiogroup" aria-label="${name}">${list.map(([v,l])=>`<button class="tag" role="radio" data-set="${key}" data-to="${v}" aria-checked="${now==v}">${l}</button>`).join('')}</div>`;
const swit=(key,on,a,b)=>`<div class="modes"><button role="switch" data-set="${key}" data-to="${on?0:1}" aria-checked="${!!on}"><span><b>${a}</b><em>${on?'On':'Off'}</em></span><p>${b}</p></button></div>`;
const stories=m=>{const k=st.trust;st.trust=m;const r=STORIES.filter(s=>kept(s).length).length;st.trust=k;return r};
function settings(){const dark=st.look=='terminal';
  main.innerHTML=`<div class="wrap" style="max-width:860px"><div class="hd"><h1>Settings</h1><p>Everything here is kept on this device.</p></div>
  <h2 class="sub" style="margin-top:0">Look</h2><div class="looks" role="radiogroup" aria-label="Look">${LOOKS.map(([k,a,b])=>`<button role="radio" data-set="look" data-to="${k}" aria-checked="${st.look==k}"><i class="sw ${k}" aria-hidden="true"><b>Aa</b><span></span><span></span></i><span class="lk2"><b>${a}</b>${k=='poster'?'<em>Standard</em>':''}</span><p>${b}</p></button>`).join('')}</div>
  <h2 class="sub">Light or dark</h2>${dark?'<p class="say">Terminal is always dark.</p>':seg('Light or dark',SCHEMES,st.scheme,'scheme')}
  <h2 class="sub">Text size</h2>${seg('Text size',SIZES.map(([v,l])=>[String(v),l]),String(st.ts),'ts')}<p class="say sample">Stories, summaries and headline lists use this size. Today’s cover keeps its own, so it still fits on one screen.</p>
  <h2 class="sub">Reading</h2><p class="say" style="margin:0 0 8px">Today opens as</p>${seg('Today opens as',LAYOUTS,st.view,'view')}
  <div class="stack">${swit('photos',st.photos,'Outlet photos','Covers show the outlet’s own photo, credited. Off shows standfirst’s drawings instead and uses less data.')}
  ${swit('still',!st.still,'Page-turn animation',lessMotion.matches?'Your phone asks for less motion, so pages turn without animation whatever this says.':'Off turns pages straight away, with nothing sliding or folding.')}
  ${swit('ai',st.ai,'AI summaries, comparisons and briefs','When two or more outlets cover a story, it opens with a few sentences written by AI, and why it matters when the reports show it. Stories four or more outlets carry also say how their coverage differs, and each morning brings a brief of your topics. One model writes from the outlets’ headlines and summaries, and a second checks every line against them. It can still be wrong, so the outlets’ own words always follow.')}</div>
  <h2 class="sub">Local news</h2><p class="say" style="margin:0 0 8px">${st.place?'Local always shows the place you chose.':canLocate()?'Local follows your phone’s location, and shows the nearest place standfirst has news for.':NATIVE?'Following your location comes with the next version of the app. Until then, Local shows the place you choose.':'Local shows the place you choose.'}</p>${placeList(st.place,!st.place)}
  <p class="note" style="margin-top:12px">You follow ${st.topics.length==1?'1 topic':st.topics.length+' topics'}. <a href="#topics">Choose topics</a></p>
  <h2 class="sub">What gets in</h2><div class="modes" role="radiogroup" aria-label="What gets in">${MODES.map(([m,a,b])=>`<button role="radio" data-mode="${m}" aria-checked="${st.trust==m}"><span><b>${a}</b><em>${stories(m)} of ${STORIES.length} stories</em></span><p>${b}</p></button>`).join('')}</div>
  <p class="note" style="margin-top:10px">Ratings are Wikipedia’s, not standfirst’s. <a href="#sources">See how outlets are rated</a></p>
  ${alertBox()}
  <h2 class="sub">Your data</h2><div class="modes">
   <button data-wipe="read"><span><b>Clear reading history</b><em>${st.read.length==1?'1 story':st.read.length+' stories'}</em></span><p>Stories you’ve opened stop looking read.</p></button>
   <button data-wipe="saved"><span><b>Remove saved stories</b><em>${st.saved.length} saved</em></span><p>Empties Saved. This can’t be undone.</p></button>
   <button data-wipe="settings"><span><b>Reset settings</b></span><p>Back to the standard look and settings. Your topics, saved stories and muted outlets stay.</p></button></div>
  <h2 class="sub">About</h2><p class="say" style="margin:0">${NATIVE?'standfirst for Android, version '+NATIVE:'standfirst on the web'}.</p>${offer()}<p class="note">${NOTE()}</p></div>`}
/* re-draws Settings or Sources where it was, with the same control focused */
const again=f=>{const y=main.scrollTop;(tab=='settings'?settings:sources)();main.scrollTop=y;if(f)main.querySelector(f)?.focus({preventScroll:true})};
function setting(k,v){st[k]=k=='look'||k=='scheme'||k=='view'?v:k=='ts'?+v:k=='still'?(+v?0:1):+v;
  keep();dressPage(st);if(k=='view'||k=='photos')idx=0;again();(main.querySelector(`[data-set="${k}"][aria-checked="true"]`)||main.querySelector(`[data-set="${k}"]`))?.focus({preventScroll:true})}
function wipe(w){
  if(w=='read'){st.read=[];keep();again('[data-wipe="read"]');return toast('Reading history cleared')}
  if(w=='saved'){if(!st.saved.length)return toast('Nothing is saved');if(!confirm(`Remove all ${st.saved.length} saved stories? This can’t be undone.`))return;st.saved=[];keep();again('[data-wipe="saved"]');return toast('Saved is empty')}
  if(w=='settings'){if(!confirm('Reset the look and settings? Your topics, saved stories and muted outlets stay.'))return;Object.assign(st,{look:'poster',scheme:'auto',ts:1,still:0,photos:1,view:'flip',ai:1,trust:'std'});keep();dressPage(st);again('[data-wipe="settings"]');toast('Settings reset')}}
/* ---- the morning brief: for each topic followed, the day's main stories in a short paragraph each, written by AI once a day ----
   It can be read aloud by the phone's own voice, where the browser has one, so nothing is sent anywhere to be spoken. */
const briefs=()=>st.topics.map(t=>[t,POOL[t]?.brief]).filter(([,b])=>b?.items?.length).map(([t,b])=>({t,at:+b.at,items:b.items.map(x=>({id:String(x.id),t:esc(x.t)}))}));
const voice=()=>'speechSynthesis'in window&&typeof SpeechSynthesisUtterance=='function';
let speaking=false;
function speak(){const l=briefs();if(!voice()||!l.length)return;if(speaking){speechSynthesis.cancel();speaking=false;return mark()}
  speechSynthesis.cancel();const say=l.flatMap(b=>[topic[b.t].n+'.',...b.items.map(x=>un(x.t))]);speaking=true;mark();
  say.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=1.02;if(i==say.length-1)u.onend=u.onerror=()=>{speaking=false;mark()};speechSynthesis.speak(u)})}
const mark=()=>{const b=$('[data-speak]');if(b){b.innerHTML=speaking?ic('close')+'Stop':ic('play')+'Listen';b.setAttribute('aria-pressed',speaking)}};
function brief(){const l=briefs();
  main.innerHTML=`<div class="wrap" style="max-width:760px"><div class="hd"><h1>Your brief</h1><p>${l.length?`The main stories in the topics you follow, a paragraph each.`:'No brief yet for the topics you follow. Briefs are written each morning from six, India time, for topics with at least four stories from two or more outlets.'}</p></div>
  ${l.length&&voice()?`<button class="btn listen" data-speak aria-pressed="false">${ic('play')}Listen</button>`:''}
  ${l.map(b=>`<section class="bf"><h2 class="sub">${topic[b.t].n}</h2><ul>${b.items.map(x=>`<li><a href="#${x.id}"${byId[x.id]?'':` data-find="${b.t}"`}>${x.t}</a></li>`).join('')}</ul><p class="by">Written by AI ${ago({at:b.at}).toLowerCase()} from the stories in ${topic[b.t].n}. It can be wrong, so each paragraph opens its story.</p></section>`).join('')}
  <p class="note">Brief paragraphs can be turned off with the other AI texts in <a href="#settings">Settings</a>.</p></div>`}
const TABS={today,local,topics,sources,saved,search,browse,settings,brief};
function draw(){const t=tab=='today';$('#fresh').hidden=!next_||!t||older();shut();$('#views').hidden=$('#chips').hidden=!t;document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view==st.view));
  const lit=tab=='browse'||tab=='sources'?'topics':tab=='brief'?'today':tab;tab=='settings'?$('#gear').setAttribute('aria-current','page'):$('#gear').removeAttribute('aria-current');document.querySelectorAll('#nav a').forEach(a=>a.hash=='#'+lit?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));main.scrollTop=0;TABS[tab]()}

/* ---- opening and closing: the list or cover underneath never goes away ---- */
const docked=matchMedia('(min-width:1100px)');
const marks=()=>document.querySelectorAll('[data-id]').forEach(e=>{e.classList.toggle('read',st.read.includes(e.dataset.id));e.classList.toggle('on',e.dataset.id==openId)});
let slide=0;
function showPanel(s){const was=!panel.hidden,i=order.findIndex(x=>x.id==s.id),d=slide;slide=0;
  panel.innerHTML=`<div class="ph" ${ink(s)}><i class="grip"></i>${art(s)}${tools(s)}<div class="in"><p class="meta"><b>${topic[s.t].n}${brk(s)}</b>${s.s?`<span>${s.s}</span>`:''}<span>${when(s)}</span></p><h2>${s.h}</h2></div></div>${body(s)}${goBar(s,i>0,order[i+1])}`;
  panel.hidden=false;panel.scrollTop=0;panel.setAttribute('aria-label',s.raw);panel.setAttribute('role',docked.matches?'region':'dialog');document.body.classList.add('has');scrim.hidden=false;panel.style.transform='';
  if(!was)play(panel,[{transform:innerWidth<700?'translateY(100%)':'translateX(60px)',opacity:innerWidth<700?1:0},{transform:'none',opacity:1}],360);
  else if(d)play(panel,[{transform:`translateX(${d*48}px)`,opacity:.3},{transform:'none',opacity:1}],240);
  panel.querySelector('[data-close]').focus({preventScroll:true})}
function hidePanel(){if(panel.hidden)return;scrim.hidden=true;document.body.classList.remove('has');const f=()=>{if(openId)return;panel.hidden=true;panel.innerHTML='';panel.getAnimations?.().forEach(a=>a.cancel())};docked.matches?f():play(panel,[{transform:panel.style.transform||'none'},{transform:innerWidth<700?'translateY(100%)':'translateX(100%)'}],220,f)}
function openStory(id){const s=byId[id];if(!openId)back=document.activeElement;const same=openId==id;openId=id;kind='all';allOut=false;if(!st.read.includes(id)){st.read.push(id);keep()}
  const i=seq.findIndex(x=>x.id==id);
  if(flipping()&&i>=0){hidePanelNow();if(same&&stage.querySelector('.sheet'))return;if(i!=idx||!stage.querySelector('.live')||stage.querySelector('.sheet')){idx=i;live()}unfold(s)}
  else{if(same&&!panel.hidden)return;panel.getAnimations?.().forEach(a=>a.cancel());showPanel(s)}
  marks()}
const hidePanelNow=()=>{panel.hidden=scrim.hidden=true;panel.innerHTML='';document.body.classList.remove('has')};
function closeStory(){if(!openId)return;openId=null;if(flipping()&&stage.querySelector('.sheet')){fold();stage.focus({preventScroll:true})}hidePanel();marks();if(tab=='saved')saved();back?.isConnected&&back!=document.body&&back.focus?.({preventScroll:true})}
/* the next or the previous story, in the order of the list or the pages it was opened from */
function step(d){if(!openId)return;if(flipping()&&stage.querySelector('.sheet')){if(idx+d<0)return;openId=null;fold(()=>turn(d,()=>{const n=seq[idx];n?location.hash=n.id:location.hash=home()}));return}
  const n=order[order.findIndex(x=>x.id==openId)+d];if(!n||d<0&&order[0]?.id==openId)return;slide=d;
  if(byId[n.id]){location.hash=n.id;document.querySelector(`[data-id="${n.id}"]`)?.scrollIntoView({block:'nearest'})}else if(n.t)fetchStory(n.id,n.t)}
const next=()=>step(1),prev=()=>step(-1);
/* a swipe across an open story goes to the next one, or back to the one before; a mostly downward pull still closes it */
{let sw=null;addEventListener('touchstart',e=>{const t=e.touches[0];sw=e.touches.length==1&&openId&&e.target.closest('#panel,.sheet')&&!e.target.closest('.scroll,input,.bg')?{x:t.clientX,y:t.clientY,t:e.timeStamp}:null},{passive:true});
  addEventListener('touchend',e=>{if(!sw)return;const t=e.changedTouches[0],x=t.clientX-sw.x,y=t.clientY-sw.y,fast=e.timeStamp-sw.t<600;sw=null;if(Math.abs(x)>70&&Math.abs(x)>Math.abs(y)*1.6&&fast)step(x<0?1:-1)},{passive:true})}
/* pull the panel down to close it */
let pull=null;
panel.addEventListener('pointerdown',e=>{if(innerWidth<700&&!e.button&&e.target.closest('.ph')&&!e.target.closest('button'))pull={y:e.clientY,t:e.timeStamp}});
addEventListener('pointermove',e=>{if(!pull)return;const m=Math.max(0,e.clientY-pull.y);pull.m=m;pull.v=m/Math.max(1,e.timeStamp-pull.t);panel.getAnimations?.().forEach(a=>a.cancel());panel.style.transform=`translateY(${m}px)`});
const drop=()=>{if(!pull)return;const{m=0,v=0}=pull;pull=null;if(m>110||(v>.5&&m>30))leave();else{panel.style.transform='';if(m)play(panel,[{transform:`translateY(${m}px)`},{transform:'none'}],200)}};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);

/* ---- reading an article inside the app ---- */
const reader=$('#reader');let reading=null,came='',hops=0,slow;
function hideReader(){if(!reading)return;reading=null;clearTimeout(slow);reader.hidden=true;reader.innerHTML='';document.body.classList.remove('reading')}
function showReader(s,i){const o=s.out[i];if(reading==s.id+'~'+i)return;reading=s.id+'~'+i;seen(s.id);marks();hops=0;
  reader.innerHTML=`<div class="rb"><button class="ico" data-leave aria-label="Back to standfirst">${ic('back')}</button><p>${badge(o.q)}<span><b>${o.n}</b><small>${o.pr?'Press release':Q[o.q]}</small></span></p>${saveBtn(s)}<a class="btn o" href="${o.u}">Full page</a></div><div class="load" role="status"><i></i><p hidden>Slow to load, or looking odd? <a href="${o.u}">Open the full page</a></p></div><iframe title="${o.h}, at ${o.n}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" allow="fullscreen"></iframe>`;
  reader.hidden=false;document.body.classList.add('reading');const f=reader.querySelector('iframe'),l=reader.querySelector('.load');
  f.onload=()=>{hops++;l.querySelector('i').hidden=true;clearTimeout(slow);if(l.querySelector('p').hidden)l.hidden=true};f.src=un(o.u);
  slow=setTimeout(()=>{if(reading)l.querySelector('p').hidden=false},7000);reader.querySelector('[data-leave]').focus({preventScroll:true})}
/* the way out: a step back, unless the article itself was browsed or the app was opened here */
function leaveReader(){const to=came||reading.split('~')[0];hops>1||!came?location.replace('#'+to):history.back()}

/* ---- wiring ---- */
let first=true;
function route(){const h=location.hash.slice(1),[id,i]=h.split('~');if(!byId[id]){const x=st.saved.find(x=>x.id==id);if(x)byId[id]=thaw(x)}
  if(i&&byId[id]){if(first)draw();first=false;const o=byId[id].out[i];if(o&&!NATIVE&&SRC[o.n]?.f)return showReader(byId[id],+i);return location.replace('#'+id)}
  hideReader();if(byId[h]){if(first)draw();first=false;openStory(h);return}
  if(/^[to]:./.test(h)){const same=tab=='browse'&&bkey==h;if(openId&&!same){openId=null;hidePanelNow()}else closeStory();if(first||!same){tab='browse';bkey=h;draw()}first=false;return}
  if(h&&!TABS[h]||h=='browse'){everything().catch(()=>{}).then(()=>{if(location.hash.slice(1)!=h)return;if(byId[id])return route();location.replace('#today');toast('That story has left the edition')});if(!first)return}
  const t=TABS[h]?h:'today',was=openId;if(t!=tab&&was){openId=null;hidePanelNow()}else closeStory();if(first||t!=tab){tab=t;choosing=false;if(t!='search')query='';draw()}first=false}
addEventListener('hashchange',e=>{came=new URL(e.oldURL).hash.slice(1).split('~')[0]||tab;route()});
const leave=()=>{const h='#'+home();location.hash==h?route():location.hash=h};
const redraw=()=>{if(reading)hideReader();if(openId){openId=null;hidePanelNow();location.hash=home()}draw()};
document.addEventListener('click',e=>{
  if(moved&&stage?.contains(e.target)){e.preventDefault();return}
  if(e.target==scrim)return leave();
  const b=e.target.closest('button,a'),d=b?.dataset||{};
  if(!days.hidden&&!e.target.closest('#days,[data-days]'))shut();
  if(!b){if(e.target.closest('.sheet,#reader,#days'))return;if(e.target.closest('.stage')&&seq[idx]&&!busy)openId?leave():go(seq[idx]);return}
  if(d.seen){seen(d.seen);marks()}
  if(NATIVE&&b.protocol=='standfirst:'){e.preventDefault();return leaveTo(b.getAttribute('href'),openId||d.seen)}
  if(b.matches('#nav a,.logo')&&b.hash=='#'+tab&&tab!='browse'&&!openId){e.preventDefault();if(flipping()?idx:main.scrollTop>4){idx=0;draw()}else refresh();return}
  if(d.day)return void setDay(d.day);
  if('weekfind' in d){wantWeek=true;b.disabled=true;b.textContent='Getting the past week…';finder().then(()=>{if($('#res'))$('#res').innerHTML=found()},()=>{wantWeek=false;toast('Couldn’t load the past week. Check your connection.');if($('#res'))$('#res').innerHTML=found()});return}
  if('speak' in d)return speak();
  if('ask' in d)return void askIt();
  if('watch' in d){watchAdd(query);$('#res').innerHTML=found();return}
  if(d.unwatch){const w=st.watch.splice(+d.unwatch,1)[0];keep();watchPrefs();$('#res').innerHTML=found();return toast('Stopped watching '+w.q)}
  if(d.look){const w=st.watch[+d.look];query=w.q;$('#q').value=w.q;watchSeen(+d.look);$('#res').innerHTML=found();return}
  if(d.jump){const h=document.getElementById(d.jump);if(h)main.scrollTo({top:h.offsetTop-8,behavior:calm.matches?'auto':'smooth'});return}
  if(d.find&&b.hash&&!byId[b.hash.slice(1)]){e.preventDefault();return void fetchStory(b.hash.slice(1),d.find)}
  if('leave' in d)return leaveReader();
  if(d.view){st.view=d.view;keep();redraw()}
  else if(d.pick){pick=d.pick;idx=0;redraw();document.querySelector(`[data-pick="${pick}"]`)?.scrollIntoView({inline:'center',block:'nearest'})}
  else if('only' in d){st.trust=st.trust=='strict'?'std':'strict';keep();idx=0;redraw();toast(st.trust=='strict'?`Trusted only: ${seq.length} ${seq.length==1?'story':'stories'}`:`Balanced: ${seq.length} stories`)}
  else if(d.mode){st.trust=d.mode;keep();idx=0;again(`[data-mode="${d.mode}"]`)}
  else if(d.set)setting(d.set,d.to);
  else if(d.wipe)wipe(d.wipe);
  else if('place' in d){st.place=d.place;if(!d.place)st.nearAt=tried=0;keep();choosing=false;if(tab=='settings')again(`[data-place="${d.place}"]`);else draw();toast(d.place?'Local shows '+topic[d.place].n:'Local follows where you are')}
  else if('choose' in d){choosing=d.choose=='1';draw()}
  else if('ai' in d){st.ai=st.ai?0:1;keep();const s=byId[openId],x=b.closest('.body');if(x&&s){x.outerHTML=body(s);toast(st.ai?'AI summaries are on':'AI summaries are off. You can turn them back on in Settings.')}else again('[data-ai]')}
  else if(d.alert)setAlerts(d.alert=='off'?0:d.alert);
  else if(d.flip){d.flip=='start'?(idx=0,live()):turn(+d.flip)}
  else if(d.open)location.hash=d.open;
  else if('next' in d)next();
  else if('prev' in d)prev();
  else if(d.save)toast(save(d.save)?'Saved':'Removed from Saved')
  else if(d.topic){const on=flick(st.topics,d.topic),y=main.scrollTop;load().catch(()=>toast('Couldn’t load '+topic[d.topic].n+'. Check your connection.')).then(()=>{gather();if(tab=='topics'){const y=main.scrollTop,q=tq;topics();if(q){tq=q;$('#tq').value=q;$('#tl').innerHTML=topicTiles()}main.scrollTop=y}else if(tab=='today'&&!openId)draw()});gather();if(tab=='browse'||tab=='local'){b.setAttribute('aria-pressed',on);b.innerHTML=on?ic('check')+'In Today':ic('plus')+'Add to Today'}else{const q=tq;topics();if(q){tq=q;$('#tq').value=q;$('#tl').innerHTML=topicTiles()}main.scrollTop=y;main.querySelector(`[data-topic="${d.topic}"]`)?.focus({preventScroll:true})}idx=0;alertsFollow();toast(topic[d.topic].n+(on?' added to Today':' removed from Today'))}
  else if(d.sub){const off=flick(st.hide,d.sub);b.setAttribute('aria-pressed',!off);idx=0}
  else if(d.mute){const off=flick(st.mute,d.mute),y=main.scrollTop;if(tab=='browse')b.textContent=off?'Unmute':'Mute';else $('#srcl').innerHTML=srcRows();main.scrollTop=y;idx=0;toast(d.mute+(off?' muted':' is back'))}
  else if('close' in d)leave();
  else if(d.kind){kind=kind==d.kind?'all':d.kind;const w=b.closest('.who');w.innerHTML=coverage(byId[openId]);w.querySelector(`[data-kind="${d.kind}"]`).focus({preventScroll:true})}
  else if('all' in d){allOut=true;b.closest('.who').innerHTML=coverage(byId[openId])}
  else if(d.share){const s=byId[d.share],u=un(lead(s).u);if(NATIVE)location.href=native('share',{u,t:s.raw});else if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:s.raw,url:u}).catch(()=>{});else(navigator.clipboard?.writeText(s.raw+' '+u)||Promise.reject()).then(()=>toast('Link copied'),()=>toast('Couldn’t copy. Press and hold the outlet’s name instead.'))}
});
document.addEventListener('input',e=>{if(e.target.id=='tq'){tq=e.target.value;$('#tl').innerHTML=topicTiles()}if(e.target.id=='q'){query=e.target.value;$('#res').innerHTML=found()}if(e.target.id=='srcq'){query=e.target.value;$('#srcl').innerHTML=srcRows()}});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='q'&&/\?\s*$/.test(e.target.value)&&st.ai){e.preventDefault();return void askIt()}
  if(e.key=='Escape'){if(!days.hidden){shut();return $('[data-days]')?.focus()}if(reading)return leaveReader();if(openId)return leave()}
  if(!days.hidden&&(e.key=='ArrowDown'||e.key=='ArrowUp')){e.preventDefault();const l=[...days.children],i=l.indexOf(document.activeElement);return l[(i+(e.key=='ArrowDown'?1:l.length-1))%l.length].focus()}
  if(reading)return;
  if(openId&&!e.target.matches('input')&&(e.key=='ArrowRight'||e.key=='ArrowLeft')&&!e.altKey){e.preventDefault();return step(e.key=='ArrowRight'?1:-1)}
  if(openId&&e.key=='Tab'&&!panel.hidden&&!docked.matches){const f=[...panel.querySelectorAll('a,button')],a=document.activeElement;if(e.shiftKey&&a==f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a==f.at(-1)){e.preventDefault();f[0].focus()}return}
  if(openId||tab!='today'||st.view!='flip'||!seq.length||e.target.matches('input'))return;
  if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();turn(1)}else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();turn(-1)}else if(e.key=='Enter'&&e.target==stage&&seq[idx])go(seq[idx])});

/* ---- pulling down to check for news, on every screen ---- */
const band=$('#pull'),FAR=84,REST=66;let checking=false,held=0;
const hold=(m,text)=>{held=m;main.style.transform=m?`translateY(${m}px)`:'';band.style.height=m+'px';band.style.setProperty('--q',Math.min(1,m/FAR));if(m)band.hidden=false;if(text)band.lastElementChild.textContent=text};
const eased=on=>[main,band].forEach(e=>e.classList.toggle('ease',on));
function tug(y){eased(false);const m=y<=0?0:FAR*1.5*(1-Math.exp(-y/136));hold(m,m>=FAR?'Let go to check for news':IDX?`Updated ${ago({at:IDX.updated}).toLowerCase()}`:'Pull to try again')}
const rest=()=>{eased(true);hold(0);setTimeout(()=>{if(!held&&!checking){band.hidden=true;eased(false);band.classList.remove('busy')}},300)};
const letGo=()=>held>=FAR?refresh():rest();
const redo=()=>{if(tab=='search'){finder().then(()=>{if($('#res'))$('#res').innerHTML=found()},()=>{});return}
  if(tab=='browse')return browse();
  if(tab=='settings')return again();
  if(tab=='sources'){const q=query,k=kind;sources();query=q;kind=k;$('#srcq').value=q;$('#srcl').innerHTML=srcRows();return}idx=0;draw()};
async function refresh(){if(checking||openId&&!docked.matches||reading)return;checking=true;const t=Date.now();eased(true);hold(REST,'Checking for new stories');band.classList.add('busy');let say='';
  try{if(!IDX)await start();else{looked=t;await newer();const n=next_?unseen():0;if(older()){const w=WEEK;WEEK={};await load().catch(()=>{WEEK=w})}
      if(next_)take();gather();keep();say=n?`${n} new ${n==1?'story':'stories'}`:`Nothing new. Last update ${ago({at:IDX.updated}).toLowerCase()}`}}
  catch{say=navigator.onLine?'Couldn’t reach the news. Try again in a minute.':'You’re offline, so these are the last stories you got'}
  await new Promise(ok=>setTimeout(ok,Math.max(0,700-(Date.now()-t))));checking=false;if(say&&!/reach|offline/.test(say))redo();rest();if(say)toast(say)}
{let g=null;main.addEventListener('touchstart',e=>{const t=e.touches[0];g=checking||e.touches.length>1||openId&&!docked.matches||main.scrollTop>0||e.target.closest('.stage,input')?null:{x:t.clientX,y:t.clientY}},{passive:true});
  main.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],x=t.clientX-g.x,y=t.clientY-g.y;if(!g.on){if(y<=0?y<-6:Math.abs(x)>y&&Math.abs(x)>6||main.scrollTop>0){g=null;return}if(e.cancelable&&y>0)e.preventDefault();if(y<9)return;g.on=1}if(e.cancelable)e.preventDefault();tug(y-9)},{passive:false});
  /* a phone that is busy can end the touch itself; a pull that had already gone far enough still counts */
  const up=()=>{if(g?.on)letGo();g=null};main.addEventListener('touchend',up);main.addEventListener('touchcancel',up)}

/* ---- loading and keeping up to date ---- */
const wait=(t='Getting today’s stories')=>{$('#views').hidden=$('#chips').hidden=true;main.innerHTML=`<div class="wait" style="--c:${INK.Y}">${art('paper')}<p role="status">${t}</p></div>`};
/* an article that takes over the page must not cost the reader their place: it is noted on the way out and put back on return */
const HERE='standfirst-here',scroller=()=>stage?.isConnected&&stage.querySelector('.sheet')||(!panel.hidden&&panel);
addEventListener('pagehide',()=>{try{const s=openId&&byId[openId];sessionStorage.setItem(HERE,JSON.stringify({day,pick,idx,query,tab,at:Date.now(),y:main.scrollTop,sy:scroller()?.scrollTop||0,s:s?freeze(s):null}))}catch{}});
const here=()=>{try{const h=JSON.parse(sessionStorage.getItem(HERE)||'null'),how=performance.getEntriesByType('navigation')[0]?.type;return h&&Date.now()-h.at<6*36e5&&(how=='back_forward'||how=='reload')?h:null}catch{return null}};
async function start(){const h=here();if(h){day=h.day||'now';pick=h.pick||'all';query=h.query||''}wait(h?'One moment':undefined);looked=Date.now();
  try{readIndex(await front());await Promise.all([load(),getBreaking()])}
  catch(e){if(!IDX||st.topics.length&&!st.topics.some(t=>POOL[t])){main.innerHTML='<div class="wrap"><div class="empty" style="padding-top:40px"><h2>The stories didn’t load</h2><p>Check your connection, then try again.</p><button class="btn" data-retry>Try again</button></div></div>';return}if(older()&&!st.topics.some(t=>WEEK[t]))day='now'}
  gather();keep();if(st.alert&&!NATIVE)prefs();
  if(h){if(h.s&&!byId[h.s.id])byId[h.s.id]=thaw(h.s);idx=h.idx||0;if(TABS[h.tab])tab=h.tab}
  route();if(h){main.scrollTop=h.y||0;if(h.sy)setTimeout(()=>{const x=scroller();if(x)x.scrollTop=h.sy},60)}}
/* fetches the next edition if there is one, and says whether there was */
async function newer(){const r=await fetch('data/now.json',{cache:'no-store'});if(!r.ok)throw Error('now '+r.status);if((await r.json()).updated<=(next_?.i.updated||IDX.updated))return false;const i=await front(),pool={};await Promise.all([need(st.topics,pool),getBreaking()]);next_={i,pool};return true}
const ids=p=>Object.values(p).flatMap(l=>[...l,...l.latest]).map(s=>s.id||s),unseen=()=>{const known=new Set(ids(POOL));return new Set(ids(next_.pool).filter(id=>!known.has(id))).size};
async function look(force){if(!IDX||checking||document.hidden||!force&&Date.now()-looked<45e3)return;const gone=Date.now()-looked;looked=Date.now();
  try{if(!await newer())return;const n=unseen();
    /* nobody is in the middle of anything, or nothing new came in: take it as it is */
    if(!openId&&!reading&&(tab!='today'||older()||gone>18e5||!n))return swap(tab!='today'||older()||!n);
    if(!n)return;const b=$('#fresh');b.textContent=n==1?'1 new story':n+' new stories';b.hidden=tab!='today'||older()}catch{}}
const take=()=>{readIndex(next_.i);POOL=next_.pool;ALL=null;next_=null;$('#fresh').hidden=true};
function swap(quiet){if(!next_)return;take();if(quiet&&tab=='today')return keep();gather();keep();if(quiet)return;idx=0;redraw()}
$('#fresh').onclick=()=>swap();
document.addEventListener('click',e=>{if(e.target.closest('[data-retry]'))start()});
addEventListener('visibilitychange',()=>{look();watchCheck()});setInterval(watchCheck,6e4);setTimeout(watchCheck,8e3);addEventListener('online',()=>look(true));setInterval(look,6e4);
/* news kept in the app from an earlier visit to a past day is fetched again after half an hour */
setInterval(()=>{if(!older())WEEK={}},18e5);
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
start();
}
