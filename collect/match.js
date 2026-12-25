/* Decides when two reports are about the same event. Pure functions, no network, so tests can run them directly. */
const STOP=new Set(`a an the and or but of to in on at by for from with as is are was were be been being it its this that these those he she they them his her their you your we our us i not no nor so than then there here what which who whom why how when where will would can could may might must should has have had do does did into onto over under after before amid among about against between during out up down off more most less least very just also still yet now new news says said say told tells report reports reported reportedly according via per if while because due first last next one two three four five six seven eight nine ten year years month months week weeks day days today yesterday tomorrow monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december make makes made get gets got take takes took see sees set sets back big top best live update updates latest watch video photos explained opinion analysis review exclusive breaking inside following plans plan`.split(/\s+/));
const PHRASES=[[/\bu\.s\.a?\.?(?=\W|$)|\bunited states\b/g,' '],[/\binternational space station\b/g,' iss '],[/\bdata[\s-]cent(?:er|re)(s?)\b/g,' datacentre '],[/\bsmart[\s-]?glass(?:es)?\b/g,' smartglasses '],[/\bunited arab emirates\b|\bemirati\b/g,' uae '],[/\bnetherlands\b/g,' dutch '],[/\bworld liberty(?: financial)?\b|\bwlfi\b/g,' worldliberty '],[/\bzero[\s-]day\b/g,' zeroday '],[/\bsan francisco\b/g,' sanfrancisco '],[/\bnew york\b/g,' newyork '],[/\bstable[\s-]coin(s?)\b/g,' stablecoin '],[/\bspace[\s-]walk(s?)\b/g,' spacewalk '],[/\bartificial intelligence\b/g,' ai ']];
const SAME={btc:'bitcoin',eth:'ethereum',ether:'ethereum',russian:'russia',chinese:'china',ukrainian:'ukraine',indian:'india',british:'uk',britain:'uk',european:'eu',korean:'korea',japanese:'japan',israeli:'israel',iranian:'iran',judge:'court',ruling:'court',rules:'rule',rover:'rover',signed:'sign',signing:'sign',signs:'sign',buying:'buy',bought:'buy',buys:'buy',sold:'sell',selling:'sell',sells:'sell',sales:'sale',halts:'halt',bans:'ban',banned:'ban',astronauts:'astronaut',launches:'launch',launched:'launch',owed:'owe',owes:'owe',donated:'donate',donates:'donate',finalizes:'finalise',finalized:'finalise',finalize:'finalise',finalises:'finalise',finalised:'finalise',nears:'near',shares:'share',stocks:'stock',stolen:'steal',stole:'steal',hacked:'hack',hackers:'hack',hacker:'hack',hacks:'hack'};
const num=s=>{const m=/^([\d.]+)(k|m|mn|bn|b|t|tn)?$/.exec(s);if(!m)return s;const u={k:1e3,m:1e6,mn:1e6,bn:1e9,b:1e9,t:1e12,tn:1e12}[m[2]]||1;return'#'+Math.round(parseFloat(m[1])*u*100)/100};
const stem=w=>SAME[w]||(w.length>4?w.replace(/ies$/,'y').replace(/(ss|us|is)$|(?<=[^s])s$/,(x,k)=>k||''):w);
export function tokens(text){
  let t=' '+String(text||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']s\b/g,'').replace(/[’']/g,'')+' ';
  for(const[a,b]of PHRASES)t=t.replace(a,b);
  t=t.replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/(\d+(?:\.\d+)?)\s*-?\s*(million|billion|trillion|thousand)\b/g,(_,n,u)=>n+{million:'m',billion:'b',trillion:'t',thousand:'k'}[u]);
  const out=new Set;
  for(const w of t.split(/[^a-z0-9.]+/)){const x=w.replace(/^\.+|\.+$/g,'');if(!x||STOP.has(x))continue;if(/^\d/.test(x)){if(/^\d+(\.\d+)?(k|m|mn|bn|b|t|tn)?$/.test(x)){if(x.length>1&&!/^20[12]\d$/.test(x))out.add(num(x))}else out.add(x);continue}if(x.length<2&&x!='x')continue;const s=stem(x.replace(/\./g,''));if(s&&!STOP.has(s))out.add(s)}
  return[...out]}
/* rarity of each word over everything recent: a name nobody else uses says more than "court" or "ai" */
/* words that many unrelated stories share, so two of them together prove little */
const PLAIN=new Set('sign bill law deal plan order court rule ban report launch release sale sell buy price stock market share trump president minister government house senate congress christmas eve holiday review best top favorite favourite pick editor book club team win record fine charge case study data company firm app update feature show movie film game series try super want need better good great simple easy trick tip guide idea way thing people person holiday world time home life work start end help look know learn use turn come go give keep find show win run high low old free full real test open close call name number part place side story photo picture image season'.split(' '));
/* raise this when the matching changes, and the reports already kept are grouped again */
export const RULES=3;
export class Rarity{
  constructor(){this.n=0;this.f=new Map}
  add(tk){this.n++;for(const w of tk)this.f.set(w,(this.f.get(w)||0)+1)}
  w(t){return Math.log((this.n+20)/((this.f.get(t)||0)+.5))*(PLAIN.has(t)?.7:1)}
}
/* "OCC eases rules ahead of the GENIUS Act": what follows is background, so it counts for less */
const TAIL=/^(.{18,}?)(?:,\s+(?:citing|as|after|with|while|but|despite|and|driven)\b|\s[–—-]\s|:\s|;\s|\s(?:ahead of|amid|despite|as|after|before|while|but|following|over|because of|since)\s)(.+)$/i;
export function vector(title,blurb,rar){const v=new Map,m=TAIL.exec(title),main=m?m[1]:title,side=m?m[2]:'';
  for(const t of tokens(blurb).slice(0,28))v.set(t,.4*rar.w(t));for(const t of tokens(side))v.set(t,.6*rar.w(t));for(const t of tokens(main))v.set(t,rar.w(t));
  let n=0;for(const x of v.values())n+=x*x;return{v,n:Math.sqrt(n)||1,t:new Set(tokens(title))}}
export function like(a,b){const[s,l]=a.v.size<b.v.size?[a,b]:[b,a];let d=0;for(const[t,x]of s.v){const y=l.v.get(t);if(y)d+=x*y}let common=0,solid=0;for(const t of a.t)if(b.t.has(t)){common++;if(!PLAIN.has(t))solid++}
  /* everyday words alone never make two reports the same story */
  return{score:d/(a.n*b.n),common:solid?common:0}}
/* What a story's reports have in common. Words most of them use count fully; a word only one uses counts little. */
export function centre(vecs){const v=new Map;for(const x of vecs)for(const[t,w]of x.v)v.set(t,(v.get(t)||0)+w/vecs.length);let n=0;for(const x of v.values())n+=x*x;
  const t=new Set,need=Math.max(1,vecs.length*.34);const c=new Map;for(const x of vecs)for(const w of x.t)c.set(w,(c.get(w)||0)+1);for(const[w,k]of c)if(k>=need)t.add(w);return{v,n:Math.sqrt(n)||1,t}}
/* A report joins a story when it is close to one of its reports, or to what they share. Stories that turn out to be the same are merged. */
/* both: two stories that already have several reports each must be clearly the same to be merged */
export const JOIN={best:.38,core:.36,merge:.39,common:2,ease:.06,both:.1};
/* three shared words or more is stronger evidence than two, so it needs a little less closeness */
const ease=(n,o)=>n>=3?o.ease:0;
const far=(a,b)=>Math.min(.12,Math.abs(a-b)/36e5/24*.04);
export function place(vec,stories,at,opts=JOIN){let top=null;
  for(const s of stories){const c=like(vec,s.mid),gap=far(at,s.at);let best=0,common=c.common;for(const x of s.vecs){const r=like(vec,x);if(r.score>best){best=r.score;common=Math.max(common,r.common)}}
    if(common>=opts.common&&((best>=opts.best+gap-ease(common,opts)&&c.score>=opts.core*.6)||(s.vecs.length>1&&c.score>=opts.core+gap-ease(c.common,opts)))){const v=Math.max(best,c.score)+c.score*.5;if(!top||v>top.v)top={v,s}}}
  return top?.s||null}
/* the best other story to fold into this one, if any */
export function twin(s,stories,opts=JOIN){let top=null;for(const o of stories){if(o==s)continue;const r=like(s.mid,o.mid);if(r.common>=opts.common&&r.score>=opts.merge+far(s.at,o.at)-ease(r.common,opts)+(s.items?.length>2&&o.items?.length>2?opts.both:0)&&(!top||r.score>top.v))top={v:r.score,s:o}}return top?.s||null}
/* only stories that share a rare-enough word can match, which keeps a busy day fast */
export class Index{
  constructor(rar){this.rar=rar;this.by=new Map;this.stories=[]}
  add(s,vec){if(!s.vecs){s.vecs=[];this.stories.push(s)}if(s.vecs.length<16)s.vecs.push(vec);s.mid=centre(s.vecs);for(const t of vec.t){if(this.rar.w(t)<1.6)continue;let l=this.by.get(t);if(!l)this.by.set(t,l=new Set);l.add(s)}}
  drop(s){this.stories.splice(this.stories.indexOf(s),1);for(const l of this.by.values())l.delete(s)}
  fold(into,from){this.drop(from);for(const v of from.vecs)this.add(into,v)}
  near(vec){const c=new Set;for(const t of vec.t)for(const s of this.by.get(t)||[])c.add(s);return c}
}
