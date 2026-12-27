import{links}from'./docs.js';
/* Reads RSS, RDF and Atom without a library. Everything returned is plain text; the app escapes it again before showing it. */
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',ndash:'–',mdash:'—',hellip:'…',pound:'£',euro:'€',copy:'©',reg:'®',trade:'™',eacute:'é'};
export const unent=s=>String(s).replace(/&(#x[\da-f]+|#\d+|\w+);/gi,(m,e)=>{if(e[0]=='#'){const n=/^#x/i.test(e)?parseInt(e.slice(2),16):+e.slice(1);return n>8&&n<0x110000&&!(n>=0xd800&&n<0xe000)?String.fromCodePoint(n):''}return ENT[e]??ENT[e.toLowerCase()]??m});
const raw=s=>/<!\[CDATA\[/.test(s)?s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,(_,x)=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')):s;
/* text inside a tag: undo CDATA and escaping once to get HTML, drop the HTML, undo entities once more */
const html=s=>unent(raw(s));
export const text=s=>unent(html(s).replace(/<(script|style|figure|table)\b[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,' ')).replace(/[\u200b-\u200f\u2028-\u202e\u2060\ufeff]/g,'').replace(/\s+/g,' ').trim();
const tag=(x,...names)=>{for(const n of names){const m=new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`,'i').exec(x);if(m&&m[1].trim())return m[1]}return''};
const attr=(t,a)=>{const m=new RegExp(`\\s${a}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`,'i').exec(t);return m?unent(m[1]??m[2]):''};
export function clean(u,base){try{const x=new URL(unent(u).trim(),base);if(!/^https?:$/.test(x.protocol))return'';x.protocol='https:';for(const k of[...x.searchParams.keys()])if(/^(utm_|at_|cmp|ocid|smid|mod$|ref$|partner|source$|campaign|fbclid|gclid|feature$|traffic_source|rss$|xtor|adt_|mc_)/i.test(k)||/[{}]/.test(x.searchParams.get(k)))x.searchParams.delete(k);x.hash='';return x.href}catch{return''}}
export function blurb(s,title,max=230){let t=text(s).replace(/\s*(The post .{0,200} (?:appeared first|first appeared) on .*|Continue reading\b.*|Read (?:more|the full story|full article)\b.*|\[(?:…|\.\.\.|&hellip;)\]|Comments? *$|Click here\b.*|Appeared first on.*)$/i,'').trim();
  if(t.toLowerCase().startsWith(title.toLowerCase()))t=t.slice(title.length).replace(/^[\s.:–—-]+/,'');
  /* some feeds put the headline again, after a wire service's label, where the summary should be */
  const flat=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'');if(flat(t).endsWith(flat(title)))return'';
  if(t.length<40)return'';if(t.length<=max)return t;
  const cut=t.slice(0,max+1),end=Math.max(...['. ','? ','! ','.” ','.’ '].map(e=>{const i=cut.lastIndexOf(e);return i<0?-1:i+e.length-1}));
  if(end>70)return cut.slice(0,end);return cut.slice(0,cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/,'')+'…'}
function image(x,base){const ok=u=>{u=clean(u,base);return u&&!/(?:pixel|tracking|1x1|spacer|avatar|gravatar|logo|icon|feedburner|\.gif(?:$|\?))/i.test(u)?u:''};let best='',size=-1;
  for(const m of x.matchAll(/<(media:content|media:thumbnail|enclosure|itunes:image|image)\b[^>]*>/gi)){const t=m[0],u=attr(t,'url')||attr(t,'href'),ty=attr(t,'type')||attr(t,'medium');if(!u||(ty&&!/image/i.test(ty)))continue;const w=+attr(t,'width')||(m[1]=='enclosure'?700:300);if(w>size&&w<2600){const o=ok(u);if(o){best=o;size=w}}}
  if(best)return best;const h=html(tag(x,'content:encoded','content','description','summary')),i=/<img\b[^>]*>/i.exec(h);if(i){const w=+attr(i[0],'width');if(!w||w>=200)return ok(attr(i[0],'src'))}return''}
export const short=t=>t.length>200?t.slice(0,200).replace(/\s+\S*$/,'').replace(/[\s,;:–—-]+$/,'')+'…':t;
export function parse(xml,base,now=Date.now()){
  const atom=/<feed[\s>]/i.test(xml.slice(0,2000)),items=xml.match(atom?/<entry[\s>][\s\S]*?<\/entry>/gi:/<item[\s>][\s\S]*?<\/item>/gi)||[],out=[];
  for(const x of items.slice(0,250)){
    const title=short(text(tag(x,'title')));if(title.length<12)continue;
    let link='';if(atom){const ls=[...x.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]);const l=ls.find(t=>{const r=attr(t,'rel');return!r||r=='alternate'})||ls[0];link=l?attr(l,'href'):''}
    if(!link)link=text(tag(x,'link'))||text(tag(x,'guid'));link=clean(link,base);if(!link)continue;
    let at=Date.parse(text(tag(x,'pubDate','published','dc:date','updated','date')).replace(/\b(EST|EDT|PST|PDT|IST|BST)\b/,z=>({EST:'-0500',EDT:'-0400',PST:'-0800',PDT:'-0700',IST:'+0530',BST:'+0100'})[z]));
    /* a report with no date, or one from the future, is dated when it was first seen, and marked so it can't make an older story look new */
    let nd=0;if(!at||at>now+6e5){at=now;nd=1}
    const L=links(['content:encoded','content','description','summary'].map(n=>html(tag(x,n))).join(' '),link);
    out.push({title,url:link,at,...nd&&{nd:1},blurb:blurb(tag(x,'description','summary','content:encoded','content'),title),img:image(x,base),...L.docs.length&&{docs:L.docs},...L.cites.length&&{cites:L.cites}})}
  return out}
