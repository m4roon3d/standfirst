/* Turns the pile of recent reports into stories, and stories into one edition per topic. No network here. */
import{createHash}from'node:crypto';
import{OUTLETS,FEEDS,TOPICS,PARENT,SLOW,SUBS,NOISE,SOFT,LOCAL}from'./feeds.js';import{rating,ratedBy}from'./ratings.js';import{Rarity,tokens,vector,place,twin,Index,like}from'./match.js';
export const KEEP=180*36e5; /* how long a report stays in play */
const id=s=>createHash('sha256').update(s).digest('base64url').replace(/[-_]/g,'').slice(0,9).toLowerCase();
/* a rating from the games, film or music list says nothing about an outlet's other reporting */
const ONLY={g:'gaming',f:'film',m:'music'};
const covers=n=>{const t=ONLY[ratedBy(OUTLETS[n].site)];return!t||FEEDS.some(f=>f.n==n&&f.t==t)};
export const quality=n=>{const o=OUTLETS[n];return o.k=='o'||o.k=='w'?'o':covers(n)?rating(o.site):'u'};
export const listed=n=>{const o=OUTLETS[n];return o.k=='o'||o.k=='w'||!covers(n)?'':ratedBy(o.site)};
const CRYPTO=/\b(bitcoin|btc|crypto(?!graph|log)\w*|ethereum|stablecoins?|blockchain|coinbase|binance|defi|nfts?|web3|dogecoin|solana|xrp|tokens?|tokeni[sz]\w*|on-?chain|wallets?|altcoins?|usdt|usdc|tether|ripple|zcash|hyperliquid|aave|kalshi|polymarket|digital assets?|satoshi|\$?mstr|bitmine)\b/i;
const TECHY=/\b(ai|a\.i\.|chips?|software|cyber\w*|data|online|digital|app|apps|robot\w*|algorithm\w*|tech\w*|quantum)\b/i;

/* A headline can place a report in a narrower topic than its feed did: topic, the topics it may come from, and the words that do it. */
const CLAIMS=[
['ai',['tech','business','world','cyber','code','markets'],/\b(AI|A\.I\.|AGI|LLMs?|OpenAI|ChatGPT|Anthropic|DeepMind|Copilot|xAI|Grok|Mistral|DeepSeek|[Aa]rtificial [Ii]ntelligence|[Cc]hatbots?|[Ss]uperintelligence|Gemini (?:AI|app|\d))\b/],
['cyber',['tech','business','world','ai','india','code'],/\b(hack(?:s|ed|ers?|ing)|cyber(?!cab|truck|punk|monday)-?\w*|data breach\w*|breach(?:es|ed)|ransomware|malware|spyware|phishing|zero[- ]days?|botnet|infostealers?|vulnerabilit(?:y|ies))\b/i],
['space',['tech','science','world','india','business'],/\b(NASA|ISRO|SpaceX|Starship|Starlink|Blue Origin|ISS|[Ss]pace [Ss]tation|[Ss]pacewalks?|[Aa]stronauts?|[Cc]osmonauts?|Mars|[Mm]oon (?:landing|mission|base|rover)|[Ss]upermoon|Artemis|[Aa]steroids?|[Rr]ocket (?:launch|lab)\w*|[Bb]lack holes?|[Gg]alaxies|Milky Way|Webb|Hubble|[Ee]xoplanets?|Gaganyaan|Chandrayaan)\b/],
['cars',['tech','business','world'],/\b(Tesla|Cybercab|Cybertruck|Waymo|Rivian|Lucid|BYD|Polestar|Volkswagen|Toyota|Hyundai|Stellantis|EVs?|[Ee]lectric (?:cars?|vehicles?|trucks?|SUVs?)|[Rr]obotaxis?|[Ss]elf-driving|[Cc]armakers?|[Aa]utomakers?)\b/],
['bengaluru',['india','tech','business'],/\b(Bengaluru|Bangalore|Karnataka|Namma Metro|BBMP|BMTC|BMRCL)\b/],
/* national news that names a city joins it too; only from the country's own news, so a company based there doesn't */
['mumbai',['india'],/\b(Mumbai|Mumbaikars?|BMC|BEST bus\w*|Thane|Navi Mumbai)\b/],
['delhi',['india'],/\b(Delhi(?:'s)? (?:Police|Metro|government|govt|High Court|HC|Assembly|CM|LG|Chief Minister|AQI|air)|Delhiites?|MCD|DTC|Gurugram|Noida)\b/],
['chennai',['india'],/\b(Chennai|Tamil Nadu|T\.N\.)\b/],
['hyderabad',['india'],/\b(Hyderabad|Telangana|Secunderabad|GHMC)\b/],
['kolkata',['india'],/\b(Kolkata|Calcutta)\b/],
['pune',['india'],/\b(Pune|Pimpri|Chinchwad)\b/],
['ahmedabad',['india'],/\b(Ahmedabad|Gandhinagar)\b/],
['kerala',['india'],/\b(Kerala|Keralam|Kochi|Thiruvananthapuram|Kozhikode|Sabarimala)\b/],
['london',['uk'],/\b(London(?:ers?)?|TfL|Sadiq Khan|Tube strikes?)\b/],
['newyork',['politics'],/\b(New York City|NYC|Mamdani|Manhattan|Brooklyn|Queens|the Bronx|Staten Island)\b/],
['bayarea',['politics'],/\b(San Francisco|Oakland|San Jose|Berkeley|Bay Area)\b(?!-based| Fed\b)/],
['singapore',['asia'],/\b(Singapore(?:ans?)?)\b/],
['dubai',['mideast'],/\b(Dubai|Abu Dhabi|Sharjah)\b(?!-based)/],
['sydney',['world'],/\b(Sydney|New South Wales|NSW)\b/],
['toronto',['world'],/\b(Toronto|Ontario|GTA)\b/],
['supply',['business','world','markets'],/\b(supply chains?|container ships?|freight|shipping (?:lines?|rates|giant)|Maersk|Suez|Panama Canal|port (?:strike|congestion)|logistics|tariffs?)\b/i],
['cricket',['sport','india'],/\b(cricket\w*|wickets?|Ashes|T20|ODI|IPL|Test (?:match|series|squad)|Boxing Day Test|batters?|bowlers?)\b/],
['football',['sport'],/\b(Premier League|Champions League|Europa League|La Liga|Serie A|Bundesliga|Women's Super League|WSL|FIFA|UEFA|strikers?|goalkeepers?|midfielders?|Man(?:chester)? (?:Utd|United|City)|Arsenal|Chelsea|Liverpool|Tottenham|Spurs|Everton|Celtic|Rangers|Real Madrid|Barcelona)\b/],
['f1',['sport'],/\b(Formula (?:1|One)|F1|Verstappen|Norris|Piastri|Leclerc|Russell|Hamilton (?:at|to|says|and) Ferrari|Grand Prix)\b/],
['tennis',['sport'],/\b(tennis|Wimbledon|Roland Garros|French Open|Australian Open|Davis Cup|Billie Jean King Cup|ATP|WTA|Djokovic|Alcaraz|Sinner|Sabalenka|Swiatek|Gauff|Zverev|Medvedev|Fritz)\b/],
['basketball',['sport'],/\b(NBA|WNBA|[Bb]asketball|LeBron|Lakers|Celtics|Warriors|Knicks|Bucks|Nuggets|Mavericks|Wembanyama|Doncic|Antetokounmpo|Steph Curry)\b/],
['nfl',['sport'],/\b(NFL|Super Bowl|[Qq]uarterbacks?|[Tt]ouchdowns?|Chiefs|Eagles|Cowboys|Patriots|Packers|49ers|Steelers|Ravens|Mahomes)\b/],
['golf',['sport'],/\b([Gg]olf\w*|PGA|LPGA|LIV|Ryder Cup|Scheffler|McIlroy|DeChambeau|Tiger Woods)\b/],
['rugby',['sport'],/\b([Rr]ugby|Six Nations|All Blacks|Springboks|Wallabies|Premiership Rugby|Super Rugby)\b/],
['gadgets',['tech'],/\b(iPhones?|iPads?|MacBooks?|Pixel \d+\w*|Galaxy (?:S|Z|Tab|Watch)\s?\w*|[Ss]martphones?|[Ss]martwatch\w*|Apple Watch|AirPods|[Ee]arbuds|[Hh]eadphones|[Ll]aptops?|[Ff]oldables?|[Ww]earables?)\b/],
['startups',['tech','business','india','ai','code'],/\b([Ss]tart-?ups?|[Uu]nicorns?|[Ss]eed round|[Ss]eries [A-E]|[Vv]enture capital\w*|VC firms?|[Ff]unding round|raises \$[\d.]+ ?(?:m|bn|million|billion))\b/],
['economy',['business','markets','world','politics','india','uk'],/\b([Ii]nflation|GDP|[Rr]ecession|[Ii]nterest rates?|[Rr]ate (?:cuts?|hikes?)|[Cc]entral bank|Federal Reserve|RBI|ECB|Bank of England|[Jj]obs report|[Uu]nemployment|[Pp]ayrolls|[Cc]onsumer prices|CPI|[Ee]conomy|[Ee]conomic growth|[Tt]rade deficit)\b/],
['energy',['climate','business','markets','world','supply','economy'],/\b([Oo]il prices?|[Cc]rude|OPEC\+?|[Nn]atural gas|LNG|[Ss]olar (?:power|farms?|panels?|plants?)|[Ww]ind (?:power|farms?|turbines?)|[Oo]ffshore wind|[Nn]uclear (?:power|plants?|reactors?)|[Pp]ower grids?|[Ee]lectricity (?:prices|bills|grid)|[Pp]ower plants?|[Bb]attery storage|[Rr]efiner(?:y|ies)|[Pp]ipelines?|[Ee]nergy prices)\b/],
['law',['politics','world','business','tech','india','uk','crypto','ai'],/\b(Supreme Court|High Court|[Aa]ppeals court|[Cc]ourt (?:rules|ruled|ruling|blocks|orders)|[Jj]udge (?:rules|ruled|blocks|orders)|[Ll]awsuit|[Vv]erdict|[Ss]entenced|[Ii]ndicted|[Cc]onvicted|[Aa]cquitted|[Cc]lass action)\b/],
['media',['business','tech','film','uk'],/\b([Nn]ewspapers?|[Nn]ewsrooms?|[Jj]ournalis(?:m|ts?)|[Bb]roadcasters?|[Pp]ress freedom|[Pp]aywalls?|[Aa]dvertis(?:ing|ers?)|[Aa]d (?:market|revenue|spending))\b/],
['history',['science','books','world'],/\b([Aa]rchaeolog\w+|[Aa]ncient|[Ee]xcavat\w+|[Tt]ombs?|[Mm]edieval|Roman (?:era|empire|fort|villa|coins?)|Neolithic|Bronze Age|Iron Age|[Pp]haraohs?|[Ss]hipwrecks?)\b/],
['fitness',['health'],/\b([Ee]xercis\w+|[Ww]orkouts?|[Mm]arathons?|[Ss]trength training|[Ff]itness|[Yy]oga|[Ss]teps a day)\b/],
['uk',['world','politics','business','economy'],/\b(UK|Britain|British|England|Scotland|Scottish|Wales|Welsh|London|Starmer|Westminster|Downing Street|NHS|Tories|Reform UK|King Charles)\b/],
['europe',['world','politics','business','economy'],/\b(Ukrain\w*|Russia\w*|Kremlin|Putin|Zelensk\w*|NATO|European Union|EU|Brussels|France|French|Macron|Germany|German|Merz|Italy|Italian|Spain|Spanish|Poland|Polish|Netherlands|Dutch|Belgi\w+|Sweden|Swedish|Norway|Norwegian|Denmark|Danish|Finland|Finnish|Greece|Greek|Hungar\w+|Orb[aá]n|Romania\w*|Serbia\w*|Austria\w*|Switzerland|Swiss|Portug\w+|Ireland|Irish)\b/],
['asia',['world','politics','business','economy'],/\b(China|Chinese|Beijing|Xi Jinping|Japan\w*|Tokyo|South Korea\w*|North Korea\w*|Seoul|Pyongyang|Kim Jong|Taiwan\w*|Hong Kong|Pakistan\w*|Bangladesh\w*|Sri Lanka\w*|Nepal\w*|Afghan\w*|Myanmar|Thailand|Thai|Vietnam\w*|Philippines|Filipino|Indonesia\w*|Malaysia\w*|Singapore\w*|Cambodia\w*)\b/],
['mideast',['world','politics','business','economy'],/\b(Israel\w*|Gaza|West Bank|Hamas|Hezbollah|Netanyahu|Iran\w*|Tehran|Syria\w*|Lebanon|Lebanese|Saudi\w*|Yemen\w*|Houthis?|Iraq\w*|Baghdad|Qatar\w*|UAE|Emirat\w*|Dubai|Turkey|Turkish|Erdogan|Egypt\w*)\b/],
['africa',['world','politics','business','economy'],/\b(Africa\w*|Nigeria\w*|Kenya\w*|Ethiopia\w*|Sudan\w*|Somali\w*|Congo\w*|Ghana\w*|Uganda\w*|Tanzania\w*|Rwanda\w*|Mali|Sahel|Burkina Faso|Senegal\w*|Cameroon\w*|Zimbabwe\w*|Mozambique|Morocc\w*|Algeria\w*|Tunisia\w*|Libya\w*)\b/]];
const RANK=['crypto','f1','cricket','football','tennis','basketball','nfl','golf','rugby','bengaluru','mumbai','delhi','chennai','hyderabad','kolkata','pune','ahmedabad','kerala','london','newyork','bayarea','singapore','dubai','sydney','toronto','cyber','ai','gadgets','startups','space','cars','markets','energy','supply','economy','money','media','law','code','climate','health','fitness','gaming','photo','film','music','books','history','design','food','travel','style','good','science','politics','india','uk','mideast','africa','asia','europe','sport','tech','business','world'];
const MONEY=/\b(bitcoin|btc|crypto(?!graph|log)\w*|ethereum|stablecoins?|coinbase|binance)\b/i;
/* the topics a report belongs to, nearest first; none means it is left out */
function places(a){const o=OUTLETS[a.n];let T=a.T;const all=a.title+' '+a.blurb;
  if(T.includes('crypto')&&!CRYPTO.test(all)){
    /* an official feed that covers everything a body does only counts for crypto when it says so; crypto outlets also write about tech in general */
    T=T.filter(t=>t!='crypto');if(!T.length){if(o.k!='s'||!TECHY.test(a.title))return[];T=['tech']}}
  else if(!T.includes('crypto')&&MONEY.test(a.title)&&T.some(t=>['tech','business','markets','world','politics','cyber'].includes(t)))T=['crypto',...T];
  for(const[t,from,re]of CLAIMS)if(!T.includes(t)&&T.some(x=>from.includes(x))&&re.test(a.title))T=[t,...T];
  return T}

/* new: [{n outlet, T topics, title, url, at, blurb, img, docs, cites}]. state: {items:[...]} from the last run. */
export function absorb(state,fresh,now=Date.now()){
  const items=state.items.filter(a=>now-a.at<KEEP&&OUTLETS[a.n]&&(a.T??=[a.t]).every(t=>TOPICS[t]));
  /* and leave crypto when they no longer count as crypto news, such as a story about cryptography */
  for(const a of items)if(a.T.length>1&&a.T.includes('crypto')&&!CRYPTO.test(a.title+' '+a.blurb))a.T=a.T.filter(t=>t!='crypto');
  /* reports kept from earlier runs find the topics added since */
  for(const a of items)for(const[t,from,re]of CLAIMS)if(!a.T.includes(t)&&a.T.some(x=>from.includes(x))&&re.test(a.title))a.T.unshift(t);
  const seen=new Map(items.map(a=>[a.id,a])),same=new Map(items.map(a=>[a.n+'|'+a.title.toLowerCase(),a]));let added=0;
  const add=[];
  for(const a of fresh){if(now-a.at>=KEEP||NOISE.test(a.title))continue;const k=id(a.url),t=a.n+'|'+a.title.toLowerCase();
    if(a.n=='CISA'&&!/exploited|emergency|directive|joint|warn/i.test(a.title))continue;
    const T=places({...a,T:a.T||[a.t]});if(!T.length)continue;
    /* the same report in two of an outlet's feeds belongs to both topics */
    const old=seen.get(k)||same.get(t);if(old){if(!old.img&&a.img)old.img=a.img;for(const x of T)if(!old.T.includes(x))old.T.push(x);continue}
    const x={id:k,n:a.n,T,title:a.title,url:a.url,at:a.at,...a.nd&&{nd:1},blurb:a.blurb,img:a.img,...a.docs&&{docs:a.docs},...a.cites&&{cites:a.cites}};seen.set(k,x);same.set(t,x);add.push(x);added++}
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

/* how well a headline works on its own: plain statements of what happened beat questions, columns and teasers */
const good=t=>{let s=0;const n=t.length;if(/\b(me|my|mine|i|i['’]m|i['’]ve|you|your|we|our|just)\b/i.test(t.replace(/[‘“"'][^’”"']*[’”"']/g,'')))s-=2;if(/^(how|why|what|where|who|when|inside|meet)\b/i.test(t))s-=1.5;s+=n>=34&&n<=82?2:n<=100?1:n>125?-2:0;if(/\?/.test(t))s-=2;if(/^(live|watch|video|podcast|opinion|analysis|review)\b|\|/i.test(t))s-=2;if(/[“”"']/.test(t))s-=.3;const w=t.split(/\s+/).slice(1).filter(x=>/^[a-z]/i.test(x)&&x.length>3),up=w.filter(x=>/^[A-Z]/.test(x)).length;if(w.length&&up/w.length<.6)s+=.8;return s};
const QN={t:0,o:1,c:2,u:3,x:4};
export function story(s,now=Date.now()){
  const by=new Map;for(const a of s.items.slice().sort((a,b)=>a.at-b.at)){const q=quality(a.n);const old=by.get(a.n);if(!old||good(a.title)>good(old.title))by.set(a.n,{...a,q})}
  const out=[...by.values()].sort((a,b)=>QN[a.q]-QN[b.q]||(OUTLETS[a.n].p-OUTLETS[b.n].p)||a.at-b.at),front=out.filter(a=>a.q!='x');const pool=front.length?front:out;
  /* a story moves on, so a later headline is favoured over "could" and "may" from before it happened */
  const t0=Math.min(...pool.map(a=>a.at)),t1=Math.max(...pool.map(a=>a.at))||1;
  const pts=a=>good(a.title)+(t1>t0?1.6*(a.at-t0)/(t1-t0):0)-(/\b(could|may|might|set to|to face|expected to)\b/i.test(a.title)?1:0)+({t:3,o:.5,c:1,u:0,x:-9})[a.q]+(OUTLETS[a.n].p?-.4:0);
  const head=pool.reduce((a,b)=>pts(b)>pts(a)?b:a),tell=[head,...pool.filter(a=>a!=head)],sum=tell.find(a=>a.blurb?.length>105&&(a.q=='t'||head.q!='t'))||tell.find(a=>a.blurb?.length>60)||pool.find(a=>a.blurb);
  const votes={};for(const a of s.items)for(const x of a.T)votes[x]=(votes[x]||0)+(OUTLETS[a.n].k=='s'?1.5:1);
  const ts=Object.keys(votes).sort((a,b)=>votes[b]-votes[a]||RANK.indexOf(a)-RANK.indexOf(b)),t=ts[0],hay=(head.title+' ').repeat(2)+out.slice(0,4).map(a=>a.title).join(' ')+' '+(sum?.blurb||'');
  /* the other topics it belongs to: one stray outlet doesn't put a story there */
  const n=x=>s.items.filter(a=>a.T.includes(x)).length,also=ts.filter(x=>x!=t&&(n(x)/s.items.length>=.34||n(x)>1&&n(x)/s.items.length>=.15));for(const x of[t,...also]){const p=PARENT[x];if(p&&out.length>1&&p!=t&&!also.includes(p))also.push(p)}
  /* documents and wire reports the outlets link to, once each, with who linked them */
  const cite=k=>{const m=new Map;for(const a of s.items)for(const[u,n]of a[k]||[])if(!m.has(u))m.set(u,{u,n,w:a.n});return[...m.values()]},docs=cite('docs').filter((c,i,l)=>l.slice(0,i).filter(x=>x.n==c.n).length<2).slice(0,4),wires=cite('cites').filter((c,i,l)=>l.findIndex(x=>x.n==c.n)==i).slice(0,3);
  const sub=(SUBS[t]||[]).map(([n,re])=>[n,(hay.match(new RegExp(re.source,'gi'))||[]).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])[0]?.[0]||'';
  const pic=pool.find(a=>a.img&&a.q!='x');
  const first=s.items.reduce((a,b)=>b.at<a.at?b:a),dated=pool.filter(a=>!a.nd);
  /* the moment the story was at its height, which decides the day it is filed under */
  const mid=s.items.map(a=>a.at).sort((a,b)=>a-b)[s.items.length>>1];
  return{id:s.id,t,s:sub,mid,at:Math.max(...(dated.length?dated:pool).map(a=>a.at)),from:first.at,by:first.n,h:head.title,hn:head.n,sum:sum?.blurb||'',sn:sum?.n||'',img:pic?.img||'',pn:pic?.n||'',also,...docs.length&&{docs},...wires.length&&{wires},out:out.map(a=>({n:a.n,u:a.url,h:a.title,q:a.q,at:a.at,...a.nd&&{nd:1},...a.blurb&&a.n!=sum?.n&&{b:a.blurb}}))}}
/* Trusted outlets count most, then how many others carry it. c counts the outlets of one rating. */
export const weight=(s,c=q=>s.out.filter(o=>o.q==q).length)=>{return Math.log2(1+c('t')*2.2+c('o')*1.1+c('c')*.9+c('u')*.6)*8+(s.sum?1:-3)-(s.out.length==1?(SOFT.test(s.h)&&!SLOW.has(s.t)?14:4):SOFT.test(s.h)?2:0)+(s.docs?1.5:0)+(s.wires?1:0)};
/* For today, what counts is how much is being said about it now. A big story keeps collecting a late report or two for days,
   so each outlet counts for half as much for every 12 hours since it wrote about it, and a story the whole week covered gives way to today's news. */
export const HALF=12*36e5;
export const score=(s,now)=>weight(s,q=>s.out.reduce((n,o)=>n+(o.q==q?.5**(Math.max(0,now-(o.nd?Math.min(o.at,s.at):o.at))/HALF):0),0))-(now-s.at)/36e5*.42-(now-s.from)/36e5*.1;
/* how many stories one outlet may have to itself, higher where few outlets cover the topic */
const FEW={...Object.fromEntries(Object.keys(LOCAL).map(t=>[t,12])),crypto:3,supply:3,good:8,photo:4,books:4,design:3,food:3,travel:3,style:3,cricket:4,f1:4,tennis:5,golf:5,rugby:4,nfl:3,basketball:3,history:4,fitness:4,money:4,media:3,law:4,africa:4,mideast:3,energy:3,economy:3,startups:3,gadgets:3};
/* what a story needs to carry when it is one of many: fewer of the outlets' own summaries */
const slim=(s,n)=>({...s,out:s.out.slice(0,18).map((o,i)=>{const{b,...x}=o;return b&&i<n?o:x})});
const pickFrom=(l,few,upto,pick=[],n={})=>{for(const s of l){if(pick.length>=upto)break;if(pick.includes(s))continue;if(s.out.length==1){const k=s.out[0].n;if((n[k]||0)>=few)continue;n[k]=(n[k]||0)+1}pick.push(s)}return pick};
export const usable=(stories,now)=>stories.map(s=>story(s,now)).filter(s=>s.out.some(o=>o.q!='x'&&OUTLETS[o.n].k!='w'));
const inTopic=(s,t)=>s.t==t||s.also.includes(t);
/* Today's edition for each topic, plus what has just come in */
export function editions(stories,now=Date.now(),size=26){
  const all=usable(stories,now),res={};
  for(const t of Object.keys(TOPICS)){const span=SLOW.has(t)?80:40,few=FEW[t]||2,n={},pick=[];
    /* a story that was at its height more than the span ago belongs to the week, however late its last report came in */
    const l=all.filter(s=>inTopic(s,t)&&now-s.at<span*36e5&&now-s.mid<span*36e5).map(s=>[score(s,now)+(s.t==t?6:0),s]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
    /* a place has more small news than a topic, and Local shows all of it */
    pickFrom(l.filter(s=>score(s,now)>-14),few,LOCAL[t]?40:size,pick,n);
    /* a quiet topic is topped up with its older news stories */
    pickFrom(l.filter(s=>!SOFT.test(s.h)),few+2,16,pick,n);
    const late=pickFrom(all.filter(s=>inTopic(s,t)&&now-s.from<30*36e5).sort((a,b)=>b.from-a.from),4,24);
    res[t]={stories:pick.map(s=>slim(s,6)),latest:late.map(s=>pick.includes(s)?s.id:slim(s,2))}}
  return res}
/* The last seven days for each topic: the biggest stories of each day, newest day first */
const DAY=864e5;
export function week(stories,now=Date.now(),size=24){
  const all=usable(stories,now),res={};
  for(const t of Object.keys(TOPICS)){const by={};for(const s of all)if(inTopic(s,t)&&now-s.mid<7*DAY)(by[Math.floor(s.mid/DAY)]??=[]).push(s);
    res[t]=Object.keys(by).sort((a,b)=>b-a).flatMap(d=>{const l=by[d].map(s=>({...s,w:Math.round(weight(s)+(s.t==t?6:0))})).sort((a,b)=>b.w-a.w),n={},pick=pickFrom(l.filter(s=>s.w>(SLOW.has(t)?-6:0)),FEW[t]||2,size,[],n);
      return pickFrom(l.filter(s=>!SOFT.test(s.h)),(FEW[t]||2)+1,12,pick,n)}).map(s=>slim(s,3))}
  return res}
