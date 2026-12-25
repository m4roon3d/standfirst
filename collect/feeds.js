/* Where stories come from. One line per feed: outlet | topic | feed address.
   Outlets are listed once in OUTLETS: site, kind and p if it usually asks for a subscription.
   Kinds: g general press, s specialist, o official (speaks for itself), w press releases, which only ever sit beside other reports.
   Adding a topic: add it to TOPICS under a group, give it at least three feeds, and give it a cover in SHOW in site/app.js.
   Before adding a feed, check the site's robots.txt. Bloomberg, CNBC, The Register, Axios, PetaPixel, New Scientist and others ask automated readers to stay out, so they are not here. */
export const GROUPS={
'Technology':{tech:'Tech',ai:'AI',crypto:'Crypto',cyber:'Cybersecurity',code:'Software and data',gaming:'Gaming',cars:'Cars'},
'World and business':{world:'World',india:'India',bengaluru:'Bengaluru',politics:'US politics',business:'Business',markets:'Markets',supply:'Supply chain'},
'Science and planet':{science:'Science',space:'Space',climate:'Climate',health:'Health'},
'Culture and life':{film:'Film and TV',music:'Music',books:'Books and ideas',design:'Design and art',photo:'Photography',food:'Food',travel:'Travel and aviation',style:'Style',good:'Good news'},
'Sport':{sport:'Sport',cricket:'Cricket',football:'Football',f1:'Formula 1'}};
export const TOPICS=Object.assign({},...Object.values(GROUPS));
/* a big story in a narrow topic also belongs in the wider one */
export const PARENT={ai:'tech',cyber:'tech',space:'science',markets:'business',cricket:'sport',football:'sport',f1:'sport',bengaluru:'india'};
/* topics made of features rather than breaking news */
export const SLOW=new Set(['code','books','design','photo','food','travel','style','good','music','film','cars']);
const O=`BBC|bbc.com|g
The Guardian|theguardian.com|g
Al Jazeera|aljazeera.com|g
NPR|npr.org|g
CBS News|cbsnews.com|g
ABC News|abcnews.go.com|g
NBC News|nbcnews.com|g
CNN|cnn.com|g
Sky News|news.sky.com|g
The Independent|independent.co.uk|g
New York Times|nytimes.com|g|p
Washington Post|washingtonpost.com|g|p
Wall Street Journal|wsj.com|g|p
Financial Times|ft.com|g|p
The Economist|economist.com|g|p
Time|time.com|g
Fortune|fortune.com|g
Business Insider|businessinsider.com|g
Quartz|qz.com|g
MarketWatch|marketwatch.com|g
The Hill|thehill.com|g
Politico|politico.com|g
ProPublica|propublica.org|g
Reason|reason.com|g
National Review|nationalreview.com|g
Washington Examiner|washingtonexaminer.com|g
The Dispatch|thedispatch.com|g
Foreign Policy|foreignpolicy.com|g|p
The Conversation|theconversation.com|g
Bellingcat|bellingcat.com|g
The New Humanitarian|thenewhumanitarian.org|g
DW|dw.com|g
France 24|france24.com|g
Le Monde|lemonde.fr|g|p
Der Spiegel|spiegel.de|g
Euronews|euronews.com|g
Haaretz|haaretz.com|g|p
South China Morning Post|scmp.com|g|p
The Straits Times|straitstimes.com|g|p
Channel NewsAsia|channelnewsasia.com|g
The Japan Times|japantimes.co.jp|g|p
ABC Australia|abc.net.au|g
Global News|globalnews.ca|g
MercoPress|mercopress.com|g
The Hindu|thehindu.com|g
Hindustan Times|hindustantimes.com|g
The New Indian Express|newindianexpress.com|g
Deccan Herald|deccanherald.com|g
Times of India|timesofindia.indiatimes.com|g
The Economic Times|economictimes.indiatimes.com|g
The Hindu BusinessLine|thehindubusinessline.com|g
Livemint|livemint.com|g
NDTV|ndtv.com|g
Scroll|scroll.in|g
The Wire|thewire.in|g
The News Minute|thenewsminute.com|g
Citizen Matters|citizenmatters.in|g
YourStory|yourstory.com|s
Inc42|inc42.com|s
Entrackr|entrackr.com|s
The Verge|theverge.com|s
Ars Technica|arstechnica.com|s
Wired|wired.com|s|p
TechCrunch|techcrunch.com|s
Engadget|engadget.com|s
Gizmodo|gizmodo.com|s
MIT Technology Review|technologyreview.com|s|p
IEEE Spectrum|spectrum.ieee.org|s
404 Media|404media.co|s
Rest of World|restofworld.org|s
Tech Policy Press|techpolicy.press|s
Techdirt|techdirt.com|s
SiliconANGLE|siliconangle.com|s
Tom's Hardware|tomshardware.com|s
PCMag|pcmag.com|s
TechRadar|techradar.com|s
Digital Trends|digitaltrends.com|s
9to5Mac|9to5mac.com|s
9to5Google|9to5google.com|s
MacRumors|macrumors.com|s
AppleInsider|appleinsider.com|s
Android Authority|androidauthority.com|s
GSMArena|gsmarena.com|s
Transformer|transformernews.ai|s
Simon Willison|simonwillison.net|s
OpenAI|openai.com|o
Google|blog.google|o
Google DeepMind|deepmind.google|o
Nvidia|nvidia.com|o
Meta|about.fb.com|o
Apple|apple.com|o
BleepingComputer|bleepingcomputer.com|s
The Hacker News|thehackernews.com|s
Krebs on Security|krebsonsecurity.com|s
CyberScoop|cyberscoop.com|s
The Record|therecord.media|s
SecurityWeek|securityweek.com|s
Dark Reading|darkreading.com|s
Help Net Security|helpnetsecurity.com|s
Infosecurity Magazine|infosecurity-magazine.com|s
Schneier on Security|schneier.com|s
Cisco Talos|talosintelligence.com|s
CISA|cisa.gov|o
UK NCSC|ncsc.gov.uk|o
InfoQ|infoq.com|s
The New Stack|thenewstack.io|s
LWN|lwn.net|s
Phoronix|phoronix.com|s
KDnuggets|kdnuggets.com|s
Data Engineering Weekly|dataengineeringweekly.com|s
The Pragmatic Engineer|pragmaticengineer.com|s
Martin Fowler|martinfowler.com|s
GitHub|github.blog|o
Google Cloud|cloud.google.com|o
AWS|aws.amazon.com|o
Cloudflare|blog.cloudflare.com|o
Databricks|databricks.com|o
dbt Labs|getdbt.com|o
Confluent|confluent.io|o
DuckDB|duckdb.org|o
JetBrains|jetbrains.com|o
Stack Overflow|stackoverflow.blog|o
Kubernetes|kubernetes.io|o
PostgreSQL|postgresql.org|o
Python|python.org|o
Rust|rust-lang.org|o
CoinDesk|coindesk.com|s
Cointelegraph|cointelegraph.com|s
The Block|theblock.co|s
Decrypt|decrypt.co|s
DL News|dlnews.com|s
crypto.news|crypto.news|s
Protos|protos.com|s
Unchained|unchainedcrypto.com|s
Bitcoin Magazine|bitcoinmagazine.com|s
Bitcoin Optech|bitcoinops.org|s
US SEC|sec.gov|o
US CFTC|cftc.gov|o
US Justice Department|justice.gov|o
US Federal Reserve|federalreserve.gov|o
US OCC|occ.gov|o
US Federal Register|federalregister.gov|o
European Central Bank|ecb.europa.eu|o
ESMA|esma.europa.eu|o
UK Government|gov.uk|o
UK FCA|fca.org.uk|o
Bank of England|bankofengland.co.uk|o
BIS|bis.org|o
Reserve Bank of India|rbi.org.in|o
Ethereum Foundation|ethereum.org|o
Kraken|kraken.com|o
Tether|tether.io|o
Chainalysis|chainalysis.com|o
PR Newswire|prnewswire.com|w
GlobeNewswire|globenewswire.com|w
Eurogamer|eurogamer.net|s
Polygon|polygon.com|s
PC Gamer|pcgamer.com|s
GameSpot|gamespot.com|s
IGN|ign.com|s
Kotaku|kotaku.com|s
Rock Paper Shotgun|rockpapershotgun.com|s
GamesIndustry.biz|gamesindustry.biz|s
VGC|videogameschronicle.com|s
Game Developer|gamedeveloper.com|s
Nintendo Life|nintendolife.com|s
Electrek|electrek.co|s
InsideEVs|insideevs.com|s
Car and Driver|caranddriver.com|s
Motor1|motor1.com|s
Autocar|autocar.co.uk|s
Road & Track|roadandtrack.com|s
Jalopnik|jalopnik.com|s
FreightWaves|freightwaves.com|s
Supply Chain Dive|supplychaindive.com|s
Trucking Dive|truckingdive.com|s
Manufacturing Dive|manufacturingdive.com|s
SupplyChainBrain|supplychainbrain.com|s
Supply Chain 24/7|supplychain247.com|s
DC Velocity|dcvelocity.com|s
Transport Topics|ttnews.com|s
Railway Age|railwayage.com|s
The Loadstar|theloadstar.com|s
gCaptain|gcaptain.com|s
The Maritime Executive|maritime-executive.com|s
Container News|container-news.com|s
Hellenic Shipping News|hellenicshippingnews.com|s
Air Cargo News|aircargonews.net|s
Air Cargo Week|aircargoweek.com|s
Phys.org|phys.org|s
Quanta Magazine|quantamagazine.org|s
Nature|nature.com|s
Science|science.org|s
Scientific American|scientificamerican.com|s
Science News|sciencenews.org|s
Live Science|livescience.com|s
Popular Science|popsci.com|s
Smithsonian Magazine|smithsonianmag.com|s
Knowable Magazine|knowablemagazine.org|s
Undark|undark.org|s
NASA|nasa.gov|o
ESA|esa.int|o
Space.com|space.com|s
SpaceNews|spacenews.com|s
Spaceflight Now|spaceflightnow.com|s
Universe Today|universetoday.com|s
Sky & Telescope|skyandtelescope.org|s
The Planetary Society|planetary.org|s
Carbon Brief|carbonbrief.org|s
Inside Climate News|insideclimatenews.org|s
Grist|grist.org|s
Yale Environment 360|e360.yale.edu|s
Yale Climate Connections|yaleclimateconnections.org|s
Mongabay|mongabay.com|s
Canary Media|canarymedia.com|s
Heatmap|heatmap.news|s
Down To Earth|downtoearth.org.in|s
STAT|statnews.com|s
KFF Health News|kffhealthnews.org|s
MedPage Today|medpagetoday.com|s
Medical Xpress|medicalxpress.com|s
Health Policy Watch|healthpolicy-watch.news|s
WHO|who.int|o
US FDA|fda.gov|o
Variety|variety.com|s
The Hollywood Reporter|hollywoodreporter.com|s
Deadline|deadline.com|s
IndieWire|indiewire.com|s
Vulture|vulture.com|s
The A.V. Club|avclub.com|s
RogerEbert.com|rogerebert.com|s
/Film|slashfilm.com|s
Collider|collider.com|s
Pitchfork|pitchfork.com|s
Rolling Stone|rollingstone.com|s
Billboard|billboard.com|s
NME|nme.com|s
Stereogum|stereogum.com|s
Literary Hub|lithub.com|s
Electric Literature|electricliterature.com|s
Book Riot|bookriot.com|s
Aeon|aeon.co|s
Dezeen|dezeen.com|s
ArchDaily|archdaily.com|s
Designboom|designboom.com|s
Creative Bloq|creativebloq.com|s
Core77|core77.com|s
Design Milk|design-milk.com|s
Colossal|thisiscolossal.com|s
Artnet News|news.artnet.com|s
Digital Camera World|digitalcameraworld.com|s
DPReview|dpreview.com|s
Fstoppers|fstoppers.com|s
The Phoblographer|thephoblographer.com|s
Amateur Photographer|amateurphotographer.com|s
My Modern Met|mymodernmet.com|s
Eater|eater.com|s
Bon Appétit|bonappetit.com|s
Saveur|saveur.com|s
The Takeout|thetakeout.com|s
Food Dive|fooddive.com|s
Skift|skift.com|s
Condé Nast Traveler|cntraveler.com|s
Atlas Obscura|atlasobscura.com|s
AeroTime|aerotime.aero|s
AVweb|avweb.com|s
Vogue|vogue.com|s
GQ|gq.com|s
WWD|wwd.com|s
Hypebeast|hypebeast.com|s
Highsnobiety|highsnobiety.com|s
Dazed|dazeddigital.com|s
Hodinkee|hodinkee.com|s
Good News Network|goodnewsnetwork.org|s
Reasons to be Cheerful|reasonstobecheerful.world|s
The Better India|thebetterindia.com|s
Optimist Daily|optimistdaily.com|s
The Athletic|nytimes.com|s|p
Sky Sports|skysports.com|s
CBS Sports|cbssports.com|s
Yahoo Sports|sports.yahoo.com|s
ESPNcricinfo|espncricinfo.com|s
Wisden|wisden.com|s
Motorsport.com|motorsport.com|s
Autosport|autosport.com|s
The Race|the-race.com|s`;
export const OUTLETS=Object.fromEntries(O.split('\n').map(l=>{const[n,site,k,p]=l.split('|');return[n,{n,site,k,p:!!p}]}));
const F=`BBC|tech|https://feeds.bbci.co.uk/news/technology/rss.xml
The Guardian|tech|https://www.theguardian.com/technology/rss
NPR|tech|https://feeds.npr.org/1019/rss.xml
CBS News|tech|https://www.cbsnews.com/latest/rss/technology
ABC News|tech|https://abcnews.go.com/abcnews/technologyheadlines
NBC News|tech|https://feeds.nbcnews.com/nbcnews/public/tech
Sky News|tech|https://feeds.skynews.com/feeds/rss/technology.xml
The Independent|tech|https://www.independent.co.uk/tech/rss
New York Times|tech|https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml
Washington Post|tech|https://feeds.washingtonpost.com/rss/business/technology
Wall Street Journal|tech|https://feeds.content.dowjones.io/public/rss/RSSWSJD
Financial Times|tech|https://www.ft.com/technology?format=rss
The Hill|tech|https://thehill.com/policy/technology/feed/
The Verge|tech|https://www.theverge.com/rss/index.xml
Ars Technica|tech|https://feeds.arstechnica.com/arstechnica/index
Wired|tech|https://www.wired.com/feed/rss
TechCrunch|tech|https://techcrunch.com/feed/
Engadget|tech|https://www.engadget.com/rss.xml
Gizmodo|tech|https://gizmodo.com/feed
MIT Technology Review|tech|https://www.technologyreview.com/feed/
IEEE Spectrum|tech|https://spectrum.ieee.org/feeds/feed.rss
404 Media|tech|https://www.404media.co/rss/
Rest of World|tech|https://restofworld.org/feed/latest
Tech Policy Press|tech|https://www.techpolicy.press/rss/feed.xml
Techdirt|tech|https://www.techdirt.com/feed/
SiliconANGLE|tech|https://siliconangle.com/feed/
Tom's Hardware|tech|https://www.tomshardware.com/feeds/all
PCMag|tech|https://www.pcmag.com/feeds/rss/latest
TechRadar|tech|https://www.techradar.com/feeds/articletype/news
Digital Trends|tech|https://www.digitaltrends.com/feed/
9to5Mac|tech|https://9to5mac.com/feed/
9to5Google|tech|https://9to5google.com/feed/
MacRumors|tech|https://feeds.macrumors.com/MacRumors-All
AppleInsider|tech|https://appleinsider.com/rss/news/
Android Authority|tech|https://www.androidauthority.com/feed/
GSMArena|tech|https://www.gsmarena.com/rss-news-reviews.php3
Google|tech|https://blog.google/rss/
Apple|tech|https://www.apple.com/newsroom/rss-feed.rss
The Verge|ai|https://www.theverge.com/rss/ai-artificial-intelligence/index.xml
TechCrunch|ai|https://techcrunch.com/category/artificial-intelligence/feed/
Ars Technica|ai|https://arstechnica.com/ai/feed/
Wired|ai|https://www.wired.com/feed/tag/ai/latest/rss
MIT Technology Review|ai|https://www.technologyreview.com/topic/artificial-intelligence/feed
The Guardian|ai|https://www.theguardian.com/technology/artificialintelligenceai/rss
Financial Times|ai|https://www.ft.com/artificial-intelligence?format=rss
IEEE Spectrum|ai|https://spectrum.ieee.org/feeds/topic/artificial-intelligence.rss
Transformer|ai|https://www.transformernews.ai/feed
Simon Willison|ai|https://simonwillison.net/atom/everything/
OpenAI|ai|https://openai.com/news/rss.xml
Google DeepMind|ai|https://deepmind.google/blog/rss.xml
Nvidia|ai|https://blogs.nvidia.com/feed/
Meta|ai|https://about.fb.com/news/feed/
Google|ai|https://blog.google/technology/ai/rss/
CoinDesk|crypto|https://www.coindesk.com/arc/outboundfeeds/rss/
Cointelegraph|crypto|https://cointelegraph.com/rss
The Block|crypto|https://www.theblock.co/rss.xml
Decrypt|crypto|https://decrypt.co/feed
DL News|crypto|https://www.dlnews.com/arc/outboundfeeds/rss/
crypto.news|crypto|https://crypto.news/feed/
Protos|crypto|https://protos.com/feed/
Unchained|crypto|https://unchainedcrypto.com/feed/
Bitcoin Magazine|crypto|https://bitcoinmagazine.com/feed
Bitcoin Optech|crypto|https://bitcoinops.org/feed.xml
The Guardian|crypto|https://www.theguardian.com/technology/cryptocurrencies/rss
Financial Times|crypto|https://www.ft.com/cryptofinance?format=rss
US SEC|crypto|https://www.sec.gov/news/pressreleases.rss
US Justice Department|crypto|https://www.justice.gov/news/rss?type=press_release
US Federal Reserve|crypto|https://www.federalreserve.gov/feeds/press_all.xml
US OCC|crypto|https://www.occ.gov/rss/occ_news.xml
European Central Bank|crypto|https://www.ecb.europa.eu/rss/press.html
ESMA|crypto|https://www.esma.europa.eu/rss.xml
UK FCA|crypto|https://www.fca.org.uk/news/rss.xml
Bank of England|crypto|https://www.bankofengland.co.uk/rss/news
BIS|crypto|https://www.bis.org/doclist/all_pressrels.rss
Ethereum Foundation|crypto|https://blog.ethereum.org/en/feed.xml
Kraken|crypto|https://blog.kraken.com/feed
Tether|crypto|https://tether.io/feed/
Chainalysis|crypto|https://www.chainalysis.com/feed/
US SEC|crypto|https://www.sec.gov/news/speeches-statements.rss
US CFTC|crypto|https://www.cftc.gov/RSS/RSSGP/rssgp.xml
US CFTC|crypto|https://www.cftc.gov/RSS/RSSENF/rssenf.xml
US Federal Register|crypto|https://www.federalregister.gov/api/v1/documents.rss?conditions%5Bterm%5D=%22digital+asset%22
UK Government|crypto|https://www.gov.uk/search/news-and-communications.atom?keywords=cryptoasset&order=updated-newest
PR Newswire|crypto|https://www.prnewswire.com/rss/financial-services-latest-news/cryptocurrency-list.rss
GlobeNewswire|crypto|https://www.globenewswire.com/RssFeed/subjectcode/18-Cryptocurrency%20Blockchain/feedTitle/GlobeNewswire%20-%20Cryptocurrency
BleepingComputer|cyber|https://www.bleepingcomputer.com/feed/
The Hacker News|cyber|https://feeds.feedburner.com/TheHackersNews
Krebs on Security|cyber|https://krebsonsecurity.com/feed/
CyberScoop|cyber|https://cyberscoop.com/feed/
CISA|cyber|https://www.cisa.gov/cybersecurity-advisories/all.xml
The Record|cyber|https://therecord.media/feed
SecurityWeek|cyber|https://www.securityweek.com/feed/
Dark Reading|cyber|https://www.darkreading.com/rss.xml
Help Net Security|cyber|https://www.helpnetsecurity.com/feed/
Infosecurity Magazine|cyber|https://www.infosecurity-magazine.com/rss/news/
Schneier on Security|cyber|https://www.schneier.com/feed/atom/
Cisco Talos|cyber|https://blog.talosintelligence.com/rss/
Ars Technica|cyber|https://arstechnica.com/security/feed/
Wired|cyber|https://www.wired.com/feed/category/security/latest/rss
UK NCSC|cyber|https://www.ncsc.gov.uk/api/1/services/v1/news-rss-feed.xml
InfoQ|code|https://feed.infoq.com/
The New Stack|code|https://thenewstack.io/feed/
LWN|code|https://lwn.net/headlines/rss
Phoronix|code|https://www.phoronix.com/rss.php
KDnuggets|code|https://www.kdnuggets.com/feed
Data Engineering Weekly|code|https://www.dataengineeringweekly.com/feed
Martin Fowler|code|https://martinfowler.com/feed.atom
GitHub|code|https://github.blog/feed/
Google Cloud|code|https://cloudblog.withgoogle.com/rss/
AWS|code|https://aws.amazon.com/blogs/aws/feed/
Cloudflare|code|https://blog.cloudflare.com/rss/
Databricks|code|https://www.databricks.com/feed
dbt Labs|code|https://docs.getdbt.com/blog/rss.xml
Confluent|code|https://www.confluent.io/rss.xml
DuckDB|code|https://duckdb.org/feed.xml
JetBrains|code|https://blog.jetbrains.com/feed/
Stack Overflow|code|https://stackoverflow.blog/feed/
Kubernetes|code|https://kubernetes.io/feed.xml
PostgreSQL|code|https://www.postgresql.org/news.rss
Python|code|https://blog.python.org/feeds/posts/default?alt=rss
Rust|code|https://blog.rust-lang.org/feed.xml
AWS|code|https://aws.amazon.com/blogs/big-data/feed/
The Pragmatic Engineer|code|https://newsletter.pragmaticengineer.com/feed
Eurogamer|gaming|https://www.eurogamer.net/feed
Polygon|gaming|https://www.polygon.com/feed/
PC Gamer|gaming|https://www.pcgamer.com/rss/
The Guardian|gaming|https://www.theguardian.com/games/rss
GameSpot|gaming|https://www.gamespot.com/feeds/news/
IGN|gaming|https://feeds.feedburner.com/ign/games-all
Kotaku|gaming|https://kotaku.com/rss
Rock Paper Shotgun|gaming|https://www.rockpapershotgun.com/feed
GamesIndustry.biz|gaming|https://www.gamesindustry.biz/feed
VGC|gaming|https://www.videogameschronicle.com/feed/
Game Developer|gaming|https://www.gamedeveloper.com/rss.xml
Nintendo Life|gaming|https://www.nintendolife.com/feeds/latest
Electrek|cars|https://electrek.co/feed/
InsideEVs|cars|https://insideevs.com/rss/articles/all/
Car and Driver|cars|https://www.caranddriver.com/rss/all.xml/
Motor1|cars|https://www.motor1.com/rss/articles/all/
Autocar|cars|https://www.autocar.co.uk/rss
Road & Track|cars|https://www.roadandtrack.com/rss/all.xml/
Jalopnik|cars|https://www.jalopnik.com/feed/
Ars Technica|cars|https://arstechnica.com/cars/feed/
The Verge|cars|https://www.theverge.com/rss/transportation/index.xml
The Guardian|cars|https://www.theguardian.com/environment/electric-cars/rss
BBC|world|https://feeds.bbci.co.uk/news/world/rss.xml
The Guardian|world|https://www.theguardian.com/world/rss
Al Jazeera|world|https://www.aljazeera.com/xml/rss/all.xml
NPR|world|https://feeds.npr.org/1004/rss.xml
New York Times|world|https://rss.nytimes.com/services/xml/rss/nyt/World.xml
Washington Post|world|https://feeds.washingtonpost.com/rss/world
Wall Street Journal|world|https://feeds.content.dowjones.io/public/rss/RSSWorldNews
The Economist|world|https://www.economist.com/international/rss.xml
CNN|world|http://rss.cnn.com/rss/edition_world.rss
ABC News|world|https://abcnews.go.com/abcnews/internationalheadlines
NBC News|world|https://feeds.nbcnews.com/nbcnews/public/world
Sky News|world|https://feeds.skynews.com/feeds/rss/world.xml
The Independent|world|https://www.independent.co.uk/news/world/rss
Time|world|https://time.com/feed/
DW|world|https://rss.dw.com/rdf/rss-en-world
France 24|world|https://www.france24.com/en/rss
Le Monde|world|https://www.lemonde.fr/en/international/rss_full.xml
Der Spiegel|world|https://www.spiegel.de/international/index.rss
Euronews|world|https://www.euronews.com/rss?format=mrss&level=theme&name=news
Haaretz|world|https://www.haaretz.com/srv/haaretz-latest-headlines
South China Morning Post|world|https://www.scmp.com/rss/91/feed
The Straits Times|world|https://www.straitstimes.com/news/world/rss.xml
Channel NewsAsia|world|https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=6311
The Japan Times|world|https://www.japantimes.co.jp/feed/
ABC Australia|world|https://www.abc.net.au/news/feed/51120/rss.xml
Global News|world|https://globalnews.ca/world/feed/
MercoPress|world|https://en.mercopress.com/rss/
Foreign Policy|world|https://foreignpolicy.com/feed/
Bellingcat|world|https://www.bellingcat.com/feed/
The New Humanitarian|world|https://www.thenewhumanitarian.org/rss/all.xml
The Hindu|india|https://www.thehindu.com/sci-tech/technology/feeder/default.rss
BBC|india|https://feeds.bbci.co.uk/news/world/asia/india/rss.xml
Hindustan Times|india|https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml
The New Indian Express|india|https://www.newindianexpress.com/stories.rss
Times of India|india|https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms
The Economic Times|india|https://economictimes.indiatimes.com/news/india/rssfeeds/81582957.cms
NDTV|india|https://feeds.feedburner.com/ndtvnews-india-news
Scroll|india|https://feeds.feedburner.com/ScrollinArticles.rss
The Wire|india|https://cms.thewire.in/feed/
The News Minute|india|https://www.thenewsminute.com/stories.rss
YourStory|india|https://yourstory.com/feed
Inc42|india|https://inc42.com/feed/
Entrackr|india|https://entrackr.com/rss
Livemint|india|https://www.livemint.com/rss/technology
The Hindu|india|https://www.thehindu.com/news/national/feeder/default.rss
Livemint|india|https://www.livemint.com/rss/news
Deccan Herald|india|https://www.deccanherald.com/stories.rss
The Hindu|bengaluru|https://www.thehindu.com/news/cities/bangalore/feeder/default.rss
The Hindu|bengaluru|https://www.thehindu.com/news/national/karnataka/feeder/default.rss
Times of India|bengaluru|https://timesofindia.indiatimes.com/rssfeeds/-2128833038.cms
Hindustan Times|bengaluru|https://www.hindustantimes.com/feeds/rss/cities/bengaluru-news/rssfeed.xml
Citizen Matters|bengaluru|https://citizenmatters.in/feed/
NPR|politics|https://feeds.npr.org/1014/rss.xml
The Hill|politics|https://thehill.com/homenews/feed/
CBS News|politics|https://www.cbsnews.com/latest/rss/politics
New York Times|politics|https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml
Washington Post|politics|https://feeds.washingtonpost.com/rss/politics
Wall Street Journal|politics|https://feeds.content.dowjones.io/public/rss/socialpoliticsfeed
The Guardian|politics|https://www.theguardian.com/us-news/us-politics/rss
ProPublica|politics|https://www.propublica.org/feeds/propublica/main
Reason|politics|https://reason.com/latest/feed/
National Review|politics|https://www.nationalreview.com/feed/
Washington Examiner|politics|https://www.washingtonexaminer.com/feed
The Dispatch|politics|https://thedispatch.com/feed/
BBC|politics|https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml
Politico|politics|https://rss.politico.com/politics-news.xml
Politico|politics|https://rss.politico.com/congress.xml
BBC|business|https://feeds.bbci.co.uk/news/business/rss.xml
The Guardian|business|https://www.theguardian.com/business/rss
NPR|business|https://feeds.npr.org/1006/rss.xml
New York Times|business|https://rss.nytimes.com/services/xml/rss/nyt/Business.xml
Washington Post|business|https://feeds.washingtonpost.com/rss/business
Wall Street Journal|business|https://feeds.content.dowjones.io/public/rss/WSJcomUSBusiness
Financial Times|business|https://www.ft.com/companies?format=rss
The Economist|business|https://www.economist.com/business/rss.xml
Sky News|business|https://feeds.skynews.com/feeds/rss/business.xml
Fortune|business|https://fortune.com/feed/
Business Insider|business|https://www.businessinsider.com/rss
Quartz|business|https://qz.com/rss
Wall Street Journal|markets|https://feeds.content.dowjones.io/public/rss/RSSMarketsMain
MarketWatch|markets|https://feeds.content.dowjones.io/public/rss/mw_topstories
Financial Times|markets|https://www.ft.com/markets?format=rss
The Economist|markets|https://www.economist.com/finance-and-economics/rss.xml
Livemint|markets|https://www.livemint.com/rss/markets
The Economic Times|markets|https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms
The Hindu BusinessLine|markets|https://www.thehindubusinessline.com/markets/feeder/default.rss
Reserve Bank of India|markets|https://www.rbi.org.in/pressreleases_rss.xml
FreightWaves|supply|https://www.freightwaves.com/feed
Supply Chain Dive|supply|https://www.supplychaindive.com/feeds/news/
Trucking Dive|supply|https://www.truckingdive.com/feeds/news/
Manufacturing Dive|supply|https://www.manufacturingdive.com/feeds/news/
DC Velocity|supply|https://www.dcvelocity.com/rss/articles
Transport Topics|supply|https://www.ttnews.com/rss.xml
Railway Age|supply|https://www.railwayage.com/feed/
The Loadstar|supply|https://theloadstar.com/feed/
gCaptain|supply|https://gcaptain.com/feed/
The Maritime Executive|supply|https://maritime-executive.com/articles.rss
Container News|supply|https://container-news.com/feed/
Hellenic Shipping News|supply|https://www.hellenicshippingnews.com/feed/
Air Cargo News|supply|https://www.aircargonews.net/feed/
Air Cargo Week|supply|https://aircargoweek.com/feed/
SupplyChainBrain|supply|https://www.supplychainbrain.com/rss/articles
Supply Chain 24/7|supply|https://www.supplychain247.com/rss
Financial Times|supply|https://www.ft.com/supply-chains?format=rss
BBC|science|https://feeds.bbci.co.uk/news/science_and_environment/rss.xml
The Guardian|science|https://www.theguardian.com/science/rss
New York Times|science|https://rss.nytimes.com/services/xml/rss/nyt/Science.xml
The Economist|science|https://www.economist.com/science-and-technology/rss.xml
The Conversation|science|https://theconversation.com/global/articles.atom
Phys.org|science|https://phys.org/rss-feed/
Quanta Magazine|science|https://www.quantamagazine.org/feed/
Nature|science|https://www.nature.com/nature.rss
Science|science|https://www.science.org/rss/news_current.xml
Scientific American|science|http://rss.sciam.com/ScientificAmerican-Global
Science News|science|https://www.sciencenews.org/feed
Live Science|science|https://www.livescience.com/feeds/all
Popular Science|science|https://www.popsci.com/feed/
Smithsonian Magazine|science|https://www.smithsonianmag.com/rss/science-nature/
Knowable Magazine|science|https://knowablemagazine.org/rss
Undark|science|https://undark.org/feed/
NASA|space|https://www.nasa.gov/feed/
Space.com|space|https://www.space.com/feeds/all
Spaceflight Now|space|https://spaceflightnow.com/feed/
Universe Today|space|https://www.universetoday.com/feed/
NASA|space|https://www.nasa.gov/news-release/feed/
ESA|space|https://www.esa.int/rssfeed/TopNews
SpaceNews|space|https://spacenews.com/feed/
Ars Technica|space|https://arstechnica.com/space/feed/
Sky & Telescope|space|https://skyandtelescope.org/astronomy-news/feed/
The Planetary Society|space|https://www.planetary.org/rss/articles
The Guardian|space|https://www.theguardian.com/science/space/rss
New York Times|space|https://rss.nytimes.com/services/xml/rss/nyt/Space.xml
The Guardian|climate|https://www.theguardian.com/environment/climate-crisis/rss
New York Times|climate|https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml
NPR|climate|https://feeds.npr.org/1167/rss.xml
Carbon Brief|climate|https://www.carbonbrief.org/feed/
Inside Climate News|climate|https://insideclimatenews.org/feed/
Grist|climate|https://grist.org/feed/
Yale Environment 360|climate|https://e360.yale.edu/feed.xml
Yale Climate Connections|climate|https://yaleclimateconnections.org/feed/
Mongabay|climate|https://news.mongabay.com/feed/
Canary Media|climate|https://www.canarymedia.com/rss.rss
Heatmap|climate|https://heatmap.news/feeds/feed.rss
Financial Times|climate|https://www.ft.com/climate-capital?format=rss
The Guardian|climate|https://www.theguardian.com/environment/rss
Down To Earth|climate|https://www.downtoearth.org.in/api/v1/collections/climate-change.rss
BBC|health|https://feeds.bbci.co.uk/news/health/rss.xml
NPR|health|https://feeds.npr.org/1128/rss.xml
New York Times|health|https://rss.nytimes.com/services/xml/rss/nyt/Health.xml
CBS News|health|https://www.cbsnews.com/latest/rss/health
The Guardian|health|https://www.theguardian.com/society/health/rss
The Independent|health|https://www.independent.co.uk/life-style/health-and-families/rss
STAT|health|https://www.statnews.com/feed/
KFF Health News|health|https://kffhealthnews.org/feed/
MedPage Today|health|https://www.medpagetoday.com/rss/headlines.xml
Medical Xpress|health|https://medicalxpress.com/rss-feed/
Health Policy Watch|health|https://healthpolicy-watch.news/feed/
Ars Technica|health|https://arstechnica.com/health/feed/
WHO|health|https://www.who.int/rss-feeds/news-english.xml
US FDA|health|https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml
Variety|film|https://variety.com/feed/
The Hollywood Reporter|film|https://www.hollywoodreporter.com/feed/
Deadline|film|https://deadline.com/feed/
The Guardian|film|https://www.theguardian.com/film/rss
BBC|film|https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml
New York Times|film|https://rss.nytimes.com/services/xml/rss/nyt/Movies.xml
The Independent|film|https://www.independent.co.uk/arts-entertainment/films/rss
IndieWire|film|https://www.indiewire.com/feed/
Vulture|film|https://feeds.feedburner.com/nymag/vulture
The A.V. Club|film|https://www.avclub.com/rss
RogerEbert.com|film|https://www.rogerebert.com/feed
/Film|film|https://www.slashfilm.com/feed/
Collider|film|https://collider.com/feed/
The Guardian|music|https://www.theguardian.com/music/rss
New York Times|music|https://rss.nytimes.com/services/xml/rss/nyt/Music.xml
NPR|music|https://feeds.npr.org/1039/rss.xml
The Independent|music|https://www.independent.co.uk/arts-entertainment/music/rss
Pitchfork|music|https://pitchfork.com/feed/feed-news/rss
Rolling Stone|music|https://www.rollingstone.com/music/music-news/feed/
Billboard|music|https://www.billboard.com/feed/
NME|music|https://www.nme.com/news/music/feed
Stereogum|music|https://www.stereogum.com/feed/
Variety|music|https://variety.com/v/music/feed/
The Guardian|books|https://www.theguardian.com/books/rss
New York Times|books|https://rss.nytimes.com/services/xml/rss/nyt/Books/Review.xml
NPR|books|https://feeds.npr.org/1032/rss.xml
Literary Hub|books|https://lithub.com/feed/
Electric Literature|books|https://electricliterature.com/feed/
Book Riot|books|https://bookriot.com/feed/
Aeon|books|https://aeon.co/feed.rss
Dezeen|design|https://www.dezeen.com/feed/
ArchDaily|design|https://feeds.feedburner.com/Archdaily
Designboom|design|https://www.designboom.com/feed/
Creative Bloq|design|https://www.creativebloq.com/feeds/all
Core77|design|https://feeds.feedburner.com/core77/blog
Design Milk|design|https://design-milk.com/feed/
Colossal|design|https://www.thisiscolossal.com/feed/
Artnet News|design|https://news.artnet.com/feed
The Guardian|design|https://www.theguardian.com/artanddesign/rss
New York Times|design|https://rss.nytimes.com/services/xml/rss/nyt/ArtandDesign.xml
Digital Camera World|photo|https://www.digitalcameraworld.com/feeds/all
The Guardian|photo|https://www.theguardian.com/artanddesign/photography/rss
DPReview|photo|https://www.dpreview.com/feeds/news.xml
Fstoppers|photo|https://fstoppers.com/feed
The Phoblographer|photo|https://www.thephoblographer.com/feed/
Amateur Photographer|photo|https://amateurphotographer.com/feed/
My Modern Met|photo|https://mymodernmet.com/feed/
Eater|food|https://www.eater.com/rss/index.xml
Bon Appétit|food|https://www.bonappetit.com/feed/rss
Saveur|food|https://www.saveur.com/feed/
The Takeout|food|https://www.thetakeout.com/feed/
Food Dive|food|https://www.fooddive.com/feeds/news/
The Guardian|food|https://www.theguardian.com/food/rss
New York Times|food|https://rss.nytimes.com/services/xml/rss/nyt/DiningandWine.xml
NPR|food|https://feeds.npr.org/1053/rss.xml
The Independent|food|https://www.independent.co.uk/life-style/food-and-drink/rss
Skift|travel|https://skift.com/feed/
Condé Nast Traveler|travel|https://www.cntraveler.com/feed/rss
Atlas Obscura|travel|https://www.atlasobscura.com/feeds/latest
AeroTime|travel|https://www.aerotime.aero/feed
AVweb|travel|https://avweb.com/feed/
The Guardian|travel|https://www.theguardian.com/uk/travel/rss
New York Times|travel|https://rss.nytimes.com/services/xml/rss/nyt/Travel.xml
The Independent|travel|https://www.independent.co.uk/travel/rss
BBC|travel|https://www.bbc.com/travel/feed.rss
Vogue|style|https://www.vogue.com/feed/rss
GQ|style|https://www.gq.com/feed/rss
WWD|style|https://wwd.com/feed/
Hypebeast|style|https://hypebeast.com/feed
Highsnobiety|style|https://www.highsnobiety.com/feed/
Dazed|style|https://www.dazeddigital.com/rss
Hodinkee|style|https://www.hodinkee.com/articles/rss.xml
The Guardian|style|https://www.theguardian.com/fashion/rss
New York Times|style|https://rss.nytimes.com/services/xml/rss/nyt/FashionandStyle.xml
Good News Network|good|https://www.goodnewsnetwork.org/feed/
Reasons to be Cheerful|good|https://reasonstobecheerful.world/feed/
The Better India|good|https://thebetterindia.com/feed
Optimist Daily|good|https://www.optimistdaily.com/feed/
BBC|sport|https://feeds.bbci.co.uk/sport/rss.xml
The Guardian|sport|https://www.theguardian.com/uk/sport/rss
The Athletic|sport|https://www.nytimes.com/athletic/rss/news/
The Independent|sport|https://www.independent.co.uk/sport/rss
The Hindu|sport|https://www.thehindu.com/sport/feeder/default.rss
CBS Sports|sport|https://www.cbssports.com/rss/headlines/
Yahoo Sports|sport|https://sports.yahoo.com/rss/
Sky Sports|sport|https://www.skysports.com/rss/12040
ESPNcricinfo|cricket|https://www.espncricinfo.com/rss/content/story/feeds/0.xml
BBC|cricket|https://feeds.bbci.co.uk/sport/cricket/rss.xml
The Guardian|cricket|https://www.theguardian.com/sport/cricket/rss
The Hindu|cricket|https://www.thehindu.com/sport/cricket/feeder/default.rss
Hindustan Times|cricket|https://www.hindustantimes.com/feeds/rss/cricket/rssfeed.xml
NDTV|cricket|https://feeds.feedburner.com/ndtvsports-cricket
Wisden|cricket|https://www.wisden.com/feed
BBC|football|https://feeds.bbci.co.uk/sport/football/rss.xml
The Guardian|football|https://www.theguardian.com/football/rss
The Athletic|football|https://www.nytimes.com/athletic/rss/football/
The Independent|football|https://www.independent.co.uk/sport/football/rss
BBC|f1|https://feeds.bbci.co.uk/sport/formula1/rss.xml
The Guardian|f1|https://www.theguardian.com/sport/formulaone/rss
The Athletic|f1|https://www.nytimes.com/athletic/rss/formula-1/
Motorsport.com|f1|https://www.motorsport.com/rss/f1/news/
Autosport|f1|https://www.autosport.com/rss/feed/f1
The Race|f1|https://www.the-race.com/rss/
Sky Sports|f1|https://www.skysports.com/rss/12433`;
export const FEEDS=F.split('\n').map(l=>{const[n,t,...u]=l.split('|');return{n,t,u:u.join('|')}});
/* Narrower labels inside a topic, first match wins. */
export const SUBS={
tech:[['Security',/\b(hack\w*|breach\w*|malware|ransomware|zero[- ]day|vulnerab\w+|exploit\w*|phishing|cyber\w*|spyware|patch(?:es|ed)?)\b/i],['Chips',/\b(chips?|chipmak\w+|semiconductor\w*|nvidia|tsmc|intel|amd|gpus?|arm|sk hynix|foundry)\b/i],['AI',/\b(ai|a\.i\.|artificial intelligence|openai|chatgpt|anthropic|claude|gemini|llms?|deepmind|copilot|superintelligence|data cent(?:er|re)s?)\b/i],['Cars',/\b(tesla|waymo|robotaxis?|evs?|electric (?:car|vehicle)s?|self-driving|autonomous|cybercab|rivian|byd)\b/i],['Social',/\b(tiktok|instagram|facebook|whatsapp|youtube|reddit|threads|bluesky|snapchat|social media|x (?:lets|opens|will|adds|is))\b/i],['Policy',/\b(antitrust|lawsuit|sues?|court|judge|regulat\w+|senate|congress|eu|commission|ban(?:s|ned)?|fine[ds]?|law)\b/i],['Gadgets',/\b(iphones?|ipads?|macs?|macbook|android|pixel|galaxy|samsung|smart ?glasses|headphones|watch|laptops?|tablets?|consoles?|headset)\b/i],['Business',/\b(ipo|acqui\w+|layoffs?|raises?|funding|startup\w*|shares|revenue|earnings|deal)\b/i]],
crypto:[['Security',/\b(hack\w*|exploit\w*|stolen|theft|thefts|drain\w*|phishing|breach|scam\w*|ponzi|fraud)\b/i],['Stablecoins',/\b(stablecoins?|tether|usdt|usdc|circle|genius act)\b/i],['Policy',/\b(sec|cftc|treasury|senate|congress|lawmakers|regulat\w+|laws?|bill|court|judge|sues?|tax\w*|ban(?:s|ned)?|sanction\w*)\b/i],['Ethereum',/\b(ethereum|ether|eth|vitalik|layer[- ]2)\b/i],['Exchanges',/\b(coinbase|binance|kraken|gemini|exchange|robinhood|sberbank|bybit|okx)\b/i],['Markets',/\b(bitcoin|btc|price|rally|etfs?|options|liquidat\w+|xrp|solana|market)\b/i]],
science:[['Space',/\b(nasa|spacex|rocket|orbit\w*|moon|lunar|mars|galax\w+|telescope|astronaut\w*|spacewalk|asteroid|satellite\w*|planet\w*|black hole|iss|star)\b/i],['Life',/\b(species|animal\w*|bird\w*|dna|gene\w*|cells?|evolution|fossil\w*|dinosaur\w*|plants?|brain)\b/i],['Physics',/\b(quantum|particle\w*|physic\w+|superconduct\w+|fusion|cern|math\w*)\b/i]],
supply:[['Rail',/\b(rail\w*|locomotive|intermodal)\b/i],['Shipping',/\b(port|ports|vessel\w*|container\w*|maersk|msc|ocean|ship\w*|canal|suez|red sea)\b/i],['Trucking',/\b(truck\w*|carriers?|driver\w*|fmcsa|spot rates?|brokers?)\b/i],['Warehousing',/\b(warehous\w*|fulfil\w*|distribution|parcels?|last[- ]mile|ups|fedex)\b/i],['Trade',/\b(tariff\w*|customs|import\w*|export\w*|trade)\b/i]],
india:[['Politics',/\b(bjp|congress|modi|rahul|lok sabha|rajya sabha|chief minister|cm|minister|election\w*|parliament|assembly|aap|dmk|tmc)\b/i],['Startups',/\b(startup\w*|series [a-e]|unicorn|venture|seed round|raises (?:rs|₹|\$)\S*|bags (?:rs|₹|\$)\S*)\b/i],['Courts and crime',/\b(court|judge|cbi|police|arrest\w*|fir|accused|murder\w*|bail|probe)\b/i],['Economy',/\b(rbi|rupee|gdp|gst|inflation|economy|ipo|sebi|exports?|budget|jobs)\b/i],['Tech',/\b(ai|phones?|smartphone\w*|app|apps|5g|isro|chips?|data)\b/i]],
ai:[['Safety',/\b(safety|rogue|risk\w*|alignment|jailbreak\w*|misuse|cheat\w*|oversight|deepfake\w*)\b/i],['Policy',/\b(law\w*|bill|regulat\w+|senate|congress|court|lawsuit\w*|sue[sd]?|copyright|agency|export|eu|ban\w*)\b/i],['Business',/\b(raises?|funding|valuation|ipo|revenue|shares|stock\w*|invest\w*|deal|acqui\w+|\$\d\S*)\b/i],['Models',/\b(models?|gpt\S*|claude|gemini|llama|grok|mistral|deepseek|agents?|benchmark\w*|open[- ]source)\b/i],['Chips',/\b(chips?|nvidia|gpus?|data cent\w+|megaspeed)\b/i]],
cyber:[['Breaches',/\b(breach\w*|stolen|leak\w*|exposed?|records|hacked)\b/i],['Flaws',/\b(vulnerab\w+|flaws?|zero[- ]days?|patch\w*|cve\S*|bugs?|exploit\w*)\b/i],['Ransomware',/\b(ransom\w*|extort\w*|malware|botnet|infostealer\w*|phishing)\b/i],['Policy',/\b(law\w*|strategy|pentagon|cisa|senate|congress|agency|sanction\w*|indict\w*|charged|court)\b/i]],
code:[['Data',/\b(data|sql|postgres\w*|mysql|spark|kafka|parquet|iceberg|warehouse|lakehouse|duckdb|databricks|snowflake|airflow|dbt|pipeline\w*|analytics|etl)\b/i],['AI',/\b(ai|llms?|agents?|copilot|claude|mcp|rag|models?)\b/i],['Cloud',/\b(aws|azure|google cloud|kubernetes|serverless|containers?|docker|terraform|cloud\w*)\b/i],['Open source',/\b(linux|kernel|open[- ]source|gnu|released|release|rust|python|gcc)\b/i]],
cars:[['Electric',/\b(evs?|electric|batter\w+|charg\w+|tesla|rivian|byd|lucid)\b/i],['Self-driving',/\b(self-driving|autonomous|robotaxi\w*|waymo|cybercab|autopilot|driverless)\b/i],['New models',/\b(reveal\w*|debut\w*|unveil\w*|concept|new|2027|2028|first drive|review)\b/i]],
world:[['Europe',/\b(ukrain\w*|russia\w*|eu|europe\w*|france|french|german\w*|uk|britain|italy|spain|poland|nato|zelensk\w*|putin)\b/i],['Middle East',/\b(israel\w*|gaza|iran\w*|syria\w*|lebanon|saudi|yemen|iraq|turkey|hormuz)\b/i],['Asia',/\b(china|chinese|japan\w*|korea\w*|india\w*|pakistan\w*|bangladesh\w*|taiwan|hong kong|afghan\w*|myanmar|philippines|indonesia)\b/i],['Americas',/\b(us|u\.s\.|trump|canada|mexico|brazil|cuba\w*|venezuela|argentina|peru|colombia)\b/i],['Africa',/\b(africa\w*|nigeria|kenya|congo|sudan|ethiopia|somalia|egypt|mali|ghana|uganda)\b/i]],
politics:[['White House',/\b(white house|trump|president|executive order|cabinet|vance)\b/i],['Congress',/\b(senate|house|congress|bill|republicans?|democrats?|gop|speaker|shutdown)\b/i],['Courts',/\b(court|judge|supreme|ruling|lawsuit|appeal\w*|justice)\b/i],['Elections',/\b(election\w*|midterms?|primary|campaign|voters?|ballot\w*|poll|2028)\b/i]],
markets:[['Stocks',/\b(stocks?|shares|nasdaq|s&p|dow|sensex|nifty|equit\w+|ipo|rally)\b/i],['Rates',/\b(fed|rates?|yields?|bonds?|inflation|rbi|central bank|treasur\w+)\b/i],['Commodities',/\b(oil|gold|silver|copper|gas|crude|commodit\w+|rare earth\w*)\b/i],['Currencies',/\b(dollar|rupee|yen|euro|currenc\w+|forex|bitcoin)\b/i]]};
/* Not news: shopping, puzzles, quizzes, podcasts, round-ups, adverts. */
export const NOISE=/\b(deals?\b(?=.*(?:\$|£|€|%|off|amazon|best|today|save))|coupons?|promo codes?|\d+% off|save (?:up to )?[$£€]|lowest price|never been (?:lower|cheaper)|gift (?:guide|ideas)|wordle|connections (?:hint|answer)s?|crossword|quordle|quiz|horoscope|how to watch|where to watch|live ?stream(?:ing)?|sponsored|advertorial|press release|presale|price prediction|odds|best bets?|parlays?|prop bets?|dfs|fantasy (?:football|picks)|picks from|same-game|editors?['’]? picks?|our (?:\d+ )?favou?rites?|recap:|recap\b.*:|santa tracker|from the archives|security updates for|(?:spring|fall|autumn|resort|pre-fall|cruise) \d{4} (?:ready-to-wear|menswear|couture)|happy holidays from|merry christmas from|(?:big|top) (?:stories|headlines) (?:from|of|today)|(?:morning|evening|news) (?:digest|wrap|briefing)|rush hour:|podcast|newsletter|morning minute|photos? of the (?:day|week)|in pictures|best of 20\d\d|weekly round-?up|what happened in crypto today|letters?:|top \d+ (?:gifts|deals))\b|^(?:opinion|apod|watch|photos?|video|live(?: updates?)?)\b\s*[|:]|\. And, /i;
/* Fine to show when others report it too, but not worth a page on its own. */
export const SOFT=/\b(how to|ways? (?:to|you)|things (?:to|you)|tips|review|hands[- ]on|should you|guide|explained|ranked|favou?rites?|my|i|i'm|i’ve|rumou?rs?|leak(?:s|ed)?|hints?|best|worst|here'?s|here’s|what to (?:know|expect)|why (?:is|you|your|i)|easter egg|trailer|recap|preview|predictions?|unboxing|app turns|gets a|year in|the year|top \d+|biggest .* (?:of|this) (?:the )?year|questions this year)\b|^\d+ (?:[\w-]+ ){0,4}(?:stories|things|ways|films|movies|shows|games|photos|projects|reasons|gadgets|apps|moments|highlights|cameras)\b|^(?:why|how|what|who|is|are|can|could|will|does)\b|\?$/i;
