/* Picks a cover for any story: the outlet's own photo when there is one, otherwise a drawing that fits its subject, or the topic's own drawing. */
const COVERS=(()=>{
const w=s=>new RegExp('\\b(?:'+s+')\\b','i');
/* drawing, ground colours that suit it (first is the usual one), subject */
const RULES=[
['helmet','LSY','formula (?:1|one)|f1|grand prix|verstappen|leclerc|piastri'],
['meta-glasses','YS','smart ?glasses|ar glasses|ray-ban|spectacles'],
['openai-eim1','P','agents? wedding|wedding(?=.*\\bai\\b)|ai wedding'],
['curiosity','R','rover|mars|curiosity|perseverance'],
['iss-spacewalk','N','spacewalks?|space station|iss|astronauts?'],
['moon','BN','supermoon|full moon|moon|lunar|eclipse|artemis'],
['rocket','BRN','starship|rockets?|spacex|starlink|isro|blue origin|satellites?|orbital launch|space force'],
['dark-galaxy','KN','galax(?:y|ies)|dark matter|black holes?|telescopes?|universe|cosmic|nebula|supernova|star cluster|hubble|webb'],
['atom','BN','quantum|particles?|physics|physicists?|fusion|nuclear reactors?|cern|atoms?|superconduct\\w+'],
['cybercab','BPS','tesla|cybercab|waymo|robotaxis?|evs?|electric (?:cars?|vehicles?)|self-driving|autonomous (?:cars?|vehicles?)|rivian|byd|carmakers?'],
['us-rail','YP','rail|railways?|railroads?|trains?|locomotives?|intermodal|metro'],
['ship','SPL','ports?|vessels?|container ships?|containers?|shipping|maersk|cargo|canal|tankers?|ocean freight|navy|ferry'],
['la-trucks','PLS','trucks?|truckers?|trucking|truckload|carriers|freight|parcels?|logistics|warehouses?|fmcsa|deliver(?:y|ies) (?:firm|company|drivers?)'],
['jet-engines','SY','jets?|jet engines?|aircraft|airlines?|airports?|planes?|flights?|boeing|airbus|aviation'],
['bitmine','LS','ethereum|ether|eth|bitmine|vitalik'],
['safe','RSP','(?:wallet|crypto|bitcoin|token|exchange)s?\\b.*\\b(?:theft|stolen|drained?|exploits?|heist|scams?|fraud|ponzi)|exploit losses|hot wallet|money[- ]laundering|ponzi|scams?|heist'],
['genius-act','BR','treasury|stablecoins?|federal reserve|the fed|central banks?|genius act|banks?|sec|cftc|interest rates?|rate (?:hike|cut)s?'],
['wallet','SPL','wallets?|coinbase|binance|kraken|crypto exchanges?|tokens?|tokeni[sz]\\w*|altcoins?|xrp|solana|sol'],
['padlock','PLS','encrypt\\w+|passwords?|passkeys?|privacy|data breach|breach(?:es|ed)?|records exposed|quantum-safe|log-?ins?'],
['bitcoin-50k','OPL','bitcoin|btc|crypto\\w*'],
['ios-patch','LYS','patch(?:es|ed)?|zero-?day|vulnerabilit(?:y|ies)|security (?:update|flaw|bug|hole)s?|flaws?|mitigations?|bugs?'],
['artex','NB','hack(?:ed|er|ers|ing|s)?|cyber\\w*|breach(?:es|ed)?|ransomware|malware|spyware|phishing|pentagon|botnet'],
['chip-bill','RYS','chips?|chipmakers?|semiconductors?|nvidia|tsmc|intel|amd|gpus?|sk hynix|megaspeed|supermicro|rare earths?|memory giant'],
['ny-data-centres','SPL','data cent(?:er|re)s?|cloud|servers?|outages?|aws|azure|compute'],
['code','PSY','linux|kernel|rust|python|kubernetes|databases?|postgres\\w*|sql|developers?|open[- ]source|github|compilers?|sdk|coding|programming|coreutils|parquet|data engineers?'],
['phone','PSR','iphones?|ios|android|pixel|galaxy (?:s|z)\\w*|smartphones?|phones?|foldables?|whatsapp|apps?'],
['ai','OPS','ai|a\\.i\\.|artificial intelligence|openai|chatgpt|anthropic|claude|gemini|chatbots?|llms?|deepmind|copilot|superintelligence|robots?|humanoids?'],
['x-articles','KB','x|twitter|instagram|facebook|tiktok|youtube|reddit|bluesky|threads|social media|meta|creators?|posts?'],
['virus','LSY','virus(?:es)?|measles|ebola|mers|flu|covid|vaccin\\w+|outbreaks?|bacteria|infections?|pandemic|malaria|cholera'],
['heart','YLS','hospitals?|patients?|doctors?|nhs|cancer|drugs?|medicines?|medical|treatment|surgery|health|disease|obesity|heart|clinical'],
['storm','SPL','storms?|floods?|flooding|hurricanes?|cyclones?|typhoons?|snow|heatwaves?|rain|weather|wildfires?|lightning|blizzards?'],
['turbine','SY','climate|emissions?|renewables?|solar|wind (?:farm|power|turbine)s?|carbon|fossil fuels?|energy|oil|gas|diesel|electricity|grid|cop\\d+'],
['bird','SYP','species|birds?|animals?|wildlife|whales?|genomes?|genes?|dna|evolution|fossils?|dinosaurs?|insects?|forests?|plants?|trees?|biodiversity|conservation|mistletoe'],
['cricket','SPY','cricket|wickets?|ashes|odis?|t20|ipl|batters?|bowlers?|innings|boxing day test|centurion test'],
['trophy','SPB','champions?|championships?|trophy|medals?|olympics?|nba|nfl|mlb|nhl|tennis|wimbledon|quarterbacks?|playoffs?|touchdowns?|lakers|knicks|boxing|boxer|knockout|knocked out'],
['ball','SPY','football|soccer|premier league|goalkeepers?|strikers?|fifa|uefa|champions league|world cup|spurs|arsenal|liverpool|chelsea|tottenham|man utd|manchester'],
['vinyl','LPY','albums?|songs?|singers?|rappers?|bands?|music|ep|concerts?|grammys?|eurovision|bassist|guitarist|vinyl|dj'],
['book','SPY','books?|novels?|novelist|authors?|writers?|poets?|poetry|memoirs?|library|publishers?|literary|bookshops?'],
['bowl','SLP','chefs?|restaurants?|recipes?|cook(?:ing|s|ed)?|foods?|dinners?|cuisine|wines?|turkey|cocktails?|bakery|bakers?|kitchens?|coffee|noodles?|camembert|cheese'],
['sneaker','PYS','sneakers?|shoes?|boots|nike|adidas|fashion|menswear|couture|runway|streetwear|wardrobe|ready-to-wear'],
['pad','PYS','games?|gaming|gamers?|xbox|playstation|ps5|nintendo|switch 2|steam|gta|roblox|esports|zelda|warcraft|dlc'],
['camera','YPS','cameras?|lens(?:es)?|photograph\\w*|photos?|nikon|canon|fujifilm|leica|panasonic|gopro|dji|drones?'],
['clapper','RYP','films?|movies?|box office|directors?|actors?|actress|hollywood|bollywood|netflix|disney|season \\d|tv|oscars?|cinema|series|trailer|avengers|streaming'],
['dove','BPS','truces?|ceasefires?|peace|talks|summit|treaty|diplomacy|hostages? deal|agreement'],
['galaxy-bitgo','NB','lawsuits?|sues?|sued|settle(?:s|d|ment)?'],
['podium','SY','white house|republicans?|democrats?|trump|elections?|midterms?|governors?|gop|campaigns?|prime minister|presidents?|chief minister|opposition'],
['gavel','PSL','courts?|judges?|rul(?:es|ed|ing)|charges|charged|indict\\w+|verdict|trial|convicted|sentenced|antitrust|fine[ds]?'],
['ukraine-law','BR','laws?|bills?|legislation|regulat\\w+|tax(?:es)?|guidelines|rules|ban(?:s|ned|ning)?|policy|senate|congress|parliament|lawmakers|tariffs?|executive order'],
['world-liberty','YS','stakes?|merger|acqui\\w+|takeovers?|buyout|to buy|buys|divest\\w*|sells? (?:its|his|her)|spin-?off'],
['hub-group','LPS','layoffs?|job cuts|loss(?:es)?|plunge[sd]?|sinks?|slump\\w*|falls?|fell|drops?|decline[sd]?|bankrupt\\w*|probes?|investigat\\w+|audit\\w*|recall'],
['candles','SPL','sensex|nifty|nasdaq|s&p 500|dow|stock markets?|stocks|wall street|shares|markets rally|rupee|bond yields'],
['xerox','PSL','shares|stocks?|earnings|revenue|profits?|ipo|raises?|funding|valuation|soars?|surges?|sales|growth|record high|invest(?:s|ed|ment|ments|ors?)?'],
['basket','SP','inflation|prices?|consumers?|retail\\w*|shoppers?|shopping|supermarkets?|stores?|spending|economy|jobs|wages'],
['pencil','PLY','design(?:er|ers|s|ed)?|architects?|architecture|museums?|galler(?:y|ies)|artists?|exhibitions?|typefaces?|logos?|furniture|pavilion|sculptures?|paintings?'],
['suitcase','YSO','travel\\w*|hotels?|tourists?|tourism|luggage|destinations?|resorts?|visas?|passports?'],
['rickshaw','PSL','bengaluru|bangalore|karnataka|metro|traffic|mumbai|delhi|chennai|hyderabad|pune'],
['bengaluru-funding','OP','startups?|city|housing|property|homes?']
].map(([id,bg,re])=>({id,bg,re:w(re)}));
const HOME={ai:['ai','artex'],cyber:['padlock','artex','ios-patch'],code:['code','ny-data-centres'],cars:['cybercab'],bengaluru:['rickshaw','bengaluru-funding'],politics:['podium','ukraine-law'],markets:['candles','xerox'],space:['rocket','dark-galaxy','moon'],music:['vinyl'],books:['book'],design:['pencil'],food:['bowl'],travel:['suitcase','jet-engines'],style:['sneaker'],good:['sunny','bird'],cricket:['cricket'],football:['ball'],f1:['helmet'],
  tech:['phone','x-articles','paper'],crypto:['bitcoin-50k','wallet','bitmine'],science:['atom','dark-galaxy','bird'],supply:['la-trucks','ship','us-rail'],india:['bengaluru-funding','rickshaw','paper'],world:['globe','paper'],business:['xerox','basket','paper'],climate:['turbine','storm'],health:['heart','virus'],gaming:['pad'],photo:['camera'],film:['clapper'],sport:['trophy','ball'],
  gadgets:['phone','meta-glasses'],startups:['bengaluru-funding','xerox'],uk:['podium','paper'],europe:['globe','ukraine-law'],asia:['globe','paper'],mideast:['globe','dove'],africa:['globe','paper'],law:['gavel','paper'],economy:['candles','xerox'],money:['wallet','candles'],energy:['turbine','storm'],media:['paper'],history:['book','paper'],fitness:['heart'],tennis:['ball','trophy'],basketball:['basket','trophy'],nfl:['ball','trophy'],golf:['trophy'],rugby:['ball','trophy']};
const BG={...Object.fromEntries(RULES.map(r=>[r.id,r.bg])),globe:'YSP',paper:'YPBS',trainradar:'B',sunny:'BP',quiet:'KN'};
/* no jokes on somebody's worst day */
const GRAVE=/\b(kill(?:s|ed|ing|ings)?|dead|deaths?|dies|died|dying|death toll|bomb(?:s|er|ing|ings|ed)?|shoot(?:s|ing|ings)?|shot dead|gunm[ae]n|murder\w*|homicide|suicid\w*|massacre|genocide|airstrikes?|missile strikes?|strikes? kill|war crimes?|rape[ds]?|sexual(?:ly)? (?:abuse|assault)\w*|abuse[ds]?|assault\w*|stabb\w+|hostages?|famine|starv\w+|drown\w*|crash kills|victims?|funerals?|tortur\w+|execut(?:ed|ion|ions)|traffick\w+|terror\w*|obituar\w+|landslides?|mudslides?|earthquakes?)\b/i;
const hash=s=>{let h=7;for(const c of s)h=h*31+c.charCodeAt(0)>>>0;return h};
return{BG,rules:RULES,
/* gives every story in a list its cover; what came just before is avoided */
dress(list,worn={}){const last=[],own={},ids=Object.keys(worn);if(ids.length>900)for(const k of ids.slice(0,ids.length-600))delete worn[k];
 for(const s of list){const h=s.h;let id='',photo=false;/* a story keeps its cover, unless a photo has come for it since; w[3] marks a photo that didn't load */
 const w=worn[s.id];if(w&&ART[w[0]]&&!(w[1]&&!s.img)&&!(s.img&&!w[1]&&!w[3])){s.art=w[0];s.photo=!!w[1];s.bg=w[2];s.fg='BNK'.includes(s.bg)?'#fff':'#000';last.push(s.photo?'photo':s.art);(own[s.t]??=[]).push(s.photo?'photo':s.art);(last.bg??=[]).push(s.bg);continue}
  /* the same drawing isn't used twice close together, in the whole edition or within one topic */
  const mine=own[s.t]??=[],near9=x=>last.slice(-9).includes(x)||mine.slice(-5).includes(x),near3=x=>last.slice(-3).includes(x)||mine.slice(-2).includes(x);
  if(GRAVE.test(h)){id='quiet';photo=!!s.img}
  else{const fit=[...RULES.filter(r=>r.re.test(h)),...RULES.filter(r=>r.re.test(s.sum)&&!r.re.test(h)).slice(0,1)].map(r=>r.id),fresh=fit.find(x=>!near9(x));
    const H=HOME[s.t]||HOME.world;/* the drawing is still chosen, so it is ready if the photo won't load */
    if(s.img&&!w?.[3]){photo=true;id=fresh||fit[0]||H[hash(s.id)%H.length]}else if(fresh&&fit.indexOf(fresh)<3)id=fresh;else{const home=H.filter(x=>!near3(x));id=fit.find(x=>!near3(x))||home[hash(s.id)%home.length]||H[0]}}
  const bgs=BG[id]||'Y',near=last.bg||[];let bg=bgs[hash(s.id)%bgs.length];if(photo)bg='YPSLO'[hash(s.id)%5];if(id!='quiet'&&near.at(-1)==bg){const o=[...(photo?'YPSLO':bgs)].filter(x=>x!=bg);if(o.length)bg=o[hash(s.id+'x')%o.length]}
  s.art=id;s.photo=photo;s.bg=bg;s.fg='BNK'.includes(bg)?'#fff':'#000';last.push(photo?'photo':id);mine.push(photo?'photo':id);(last.bg??=[]).push(bg);worn[s.id]=[id,photo?1:0,bg,...w?.[3]?[1]:[]]}return list}}
})();
