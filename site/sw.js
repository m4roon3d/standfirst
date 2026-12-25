/* Keeps the last copy of the app and its stories, so it opens without a connection. The network always comes first. */
const NAME='standfirst-1',FILES=['./','app.css','art.js','cover.js','app.js','icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  /* a pull to refresh asks the network itself, so being offline isn't mistaken for having no news */
  if(r.method!='GET'||r.cache=='no-store')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(a=>{if(a.ok||a.type=='opaque'){const b=a.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(r,b)))}return a})));
  if(u.origin!=location.origin)return;
  const key=u.origin+u.pathname,net=fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(key,b)))}return a});net.catch(()=>{});
  const kept=()=>caches.match(key);
  /* on a slow connection the kept copy is shown after four seconds */
  e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,4000))]).catch(()=>null).then(async a=>a||await kept()||net))});
