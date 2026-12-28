/* Keeps the last copy of the app and its stories, so it opens without a connection. The network always comes first.
   It also shows breaking news alerts: a push arrives empty, and the story is read from data/breaking.json here. */
const NAME='standfirst-1',PREFS='standfirst-prefs',FILES=['./','app.css','look.js','art.js','cover.js','app.js','icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n!=NAME&&n!=PREFS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  /* a pull to refresh asks the network itself, so being offline isn't mistaken for having no news */
  if(r.method!='GET'||r.cache=='no-store')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(a=>{if(a.ok||a.type=='opaque'){const b=a.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(r,b)))}return a})));
  if(u.origin!=location.origin)return;
  const key=u.origin+u.pathname,net=fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(key,b)))}return a});net.catch(()=>{});
  const kept=()=>caches.match(key);
  /* on a slow connection the kept copy is shown after four seconds */
  e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,4000))]).catch(()=>null).then(async a=>a||await kept()||net))});
/* the newest breaking story the reader wants; a story already shown is shown again quietly, under the same tag, rather than not at all */
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let p={},l=[];try{p=await(await(await caches.open(PREFS)).match('prefs')).json()}catch{}
  try{l=(await(await fetch('data/breaking.json',{cache:'no-store'})).json()).items||[]}catch{}
  const want=b=>p.alert=='all'||[b.t,...b.also||[]].some(t=>(p.topics||[]).includes(t)),b=l.find(want)||l[0];
  if(!b)return self.registration.showNotification('standfirst',{body:'There’s breaking news. Open standfirst to read it.',tag:'standfirst',icon:'icon-192.png'});
  return self.registration.showNotification(b.h,{body:`${p.names?.[b.t]||'News'}: ${b.n} outlets, ${b.q} of them rated reliable`,tag:b.id,data:{id:b.id},icon:'icon-192.png',badge:'icon-192.png'})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const id=e.notification.data?.id,u=new URL(/^[a-z0-9]{3,24}$/.test(id||'')?'./#'+id:'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>c.url.startsWith(self.registration.scope));return c?c.navigate(u).then(w=>(w||c).focus()).catch(()=>self.clients.openWindow(u)):self.clients.openWindow(u)}))});
