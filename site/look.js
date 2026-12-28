/* Looks: today's Poster and four others, chosen in Settings and kept in this browser. Each look is a set of rules under :root[data-look=…] in app.css.
   This runs in <head>, before the page is drawn, so the chosen look is there from the first frame. */
const LOOKS=[
 ['poster','Poster','Bold headlines on a colour for each story. The standfirst look.',''],
 ['broadsheet','Broadsheet','A newspaper on warm paper, with serif headlines and fine rules.',''],
 ['terminal','Terminal','Dark and dense, with monospace details. Made for tech and crypto.','JetBrains+Mono:wght@400..700'],
 ['gloss','Gloss','A photo magazine: the outlet’s photo fills the cover and the headline sits on it.','Fraunces:opsz,wght@9..144,500..800'],
 ['calm','Calm','Soft colours and lighter type, for long reading and late nights.','Figtree:wght@400..700']];
function dressPage(s){const r=document.documentElement,l=LOOKS.find(x=>x[0]==s.look)||LOOKS[0];
  if(l[0]=='poster')delete r.dataset.look;else r.dataset.look=l[0];
  const scheme=l[0]=='terminal'?'dark':s.scheme||'auto';if(scheme=='auto')delete r.dataset.theme;else r.dataset.theme=scheme;
  r.style.setProperty('--ts',s.ts||1);r.classList.toggle('still',!!s.still);
  /* a look's own font is fetched only once someone picks that look */
  if(l[3]&&!document.getElementById('f-'+l[0])){const k=document.createElement('link');k.id='f-'+l[0];k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family='+l[3]+'&display=swap';document.head.append(k)}}
try{dressPage(JSON.parse(localStorage.getItem('standfirst-1')||'{}'))}catch{}
