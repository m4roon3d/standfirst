/* Where stories come from. One line per feed: outlet | topic | feed address.
   Outlets are listed once in OUTLETS: site, kind and p if it usually asks for a subscription.
   Kinds: g general press, s specialist, o official (speaks for itself), w press releases, which only ever sit beside other reports.
   Adding a topic: add it to TOPICS under a group, give it at least three feeds, and give it a cover in SHOW in site/app.js.
   Before adding a feed, check the site's robots.txt. Bloomberg, CNBC, Reuters, AP, The Register, Axios, PetaPixel, New Scientist, Times of Israel and others ask automated readers to stay out, so they are not here. */
export const GROUPS={
'Technology':{tech:'Tech',ai:'AI',crypto:'Crypto',cyber:'Cybersecurity',code:'Software and data',gadgets:'Gadgets and phones',startups:'Startups',gaming:'Gaming',cars:'Cars'},
'News':{world:'World',india:'India',politics:'US politics',uk:'UK',europe:'Europe',asia:'Asia',mideast:'Middle East',africa:'Africa',law:'Law and courts'},
/* Local: a city or region, with the places on the map it is nearest to. The app picks the nearest one on the phone itself. */
'Local':{bengaluru:'Bengaluru',mumbai:'Mumbai',delhi:'Delhi',chennai:'Chennai',hyderabad:'Hyderabad',kolkata:'Kolkata',pune:'Pune',ahmedabad:'Ahmedabad',kerala:'Kerala',london:'London',newyork:'New York',bayarea:'San Francisco Bay Area',singapore:'Singapore',dubai:'Dubai and the UAE',sydney:'Sydney',toronto:'Toronto'},
'Business and money':{business:'Business',economy:'Economy',markets:'Markets',money:'Personal finance',energy:'Energy',supply:'Supply chain',media:'Media and marketing'},
'Science and planet':{science:'Science',space:'Space',climate:'Climate',health:'Health'},
'Culture and life':{film:'Film and TV',music:'Music',books:'Books and ideas',history:'History',design:'Design and art',photo:'Photography',food:'Food',travel:'Travel and aviation',style:'Style',fitness:'Fitness',good:'Good news'},
'Sport':{sport:'Sport',cricket:'Cricket',football:'Football',f1:'Formula 1',tennis:'Tennis',basketball:'Basketball',nfl:'American football',golf:'Golf',rugby:'Rugby'}};
export const TOPICS=Object.assign({},...Object.values(GROUPS));
/* where each local topic is, as [latitude, longitude] of the places it covers */
export const LOCAL={bengaluru:[[12.97,77.59]],mumbai:[[19.08,72.88],[19.22,72.98],[19.03,73.03]],delhi:[[28.61,77.21],[28.46,77.03],[28.54,77.39],[28.67,77.45]],chennai:[[13.08,80.27]],hyderabad:[[17.39,78.49],[17.44,78.38]],
  kolkata:[[22.57,88.36],[22.59,88.31]],pune:[[18.52,73.86],[18.63,73.8]],ahmedabad:[[23.02,72.57],[23.22,72.65]],kerala:[[9.93,76.27],[8.52,76.94],[11.26,75.78],[10.53,76.21],[9.59,76.52],[8.89,76.61]],
  london:[[51.51,-.13]],newyork:[[40.71,-74.01],[40.68,-73.94],[40.73,-73.79],[40.84,-73.87]],bayarea:[[37.77,-122.42],[37.8,-122.27],[37.34,-121.89],[37.44,-122.14],[37.87,-122.27]],
  singapore:[[1.35,103.82]],dubai:[[25.2,55.27],[24.45,54.38],[25.35,55.42]],sydney:[[-33.87,151.21]],toronto:[[43.65,-79.38],[43.59,-79.64]]};
/* a big story in a narrow topic also belongs in the wider one */
export const PARENT={ai:'tech',cyber:'tech',gadgets:'tech',space:'science',markets:'business',economy:'business',startups:'business',cricket:'sport',football:'sport',f1:'sport',tennis:'sport',basketball:'sport',nfl:'sport',golf:'sport',rugby:'sport',bengaluru:'india',mumbai:'india',delhi:'india',chennai:'india',hyderabad:'india',kolkata:'india',pune:'india',ahmedabad:'india',kerala:'india',london:'uk',singapore:'asia',dubai:'mideast',europe:'world',asia:'world',mideast:'world',africa:'world',fitness:'health'};
/* topics made of features rather than breaking news */
export const SLOW=new Set(['code','books','design','photo','food','travel','style','good','music','film','cars','history','fitness','money']);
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
Mid-day|mid-day.com|g
Pune Mirror|punemirror.com|g
Telangana Today|telanganatoday.com|g
DeshGujarat|deshgujarat.com|g
Mathrubhumi|mathrubhumi.com|g
Onmanorama|onmanorama.com|g
MyLondon|mylondon.news|g
Londonist|londonist.com|g
Gothamist|gothamist.com|g
THE CITY|thecity.nyc|g
amNY|amny.com|g
SF Standard|sfstandard.com|g
Mission Local|missionlocal.org|g
SFist|sfist.com|g
Berkeleyside|berkeleyside.org|g
The Independent Singapore|theindependent.sg|g
Khaleej Times|khaleejtimes.com|g
Gulf News|gulfnews.com|g
CityNews|citynews.ca|g
NOW Toronto|nowtoronto.com|g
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
The Race|the-race.com|s
The Next Web|thenextweb.com|s
Mashable|mashable.com|s
Fast Company|fastcompany.com|g
Slashdot|slashdot.org|s
Platformer|platformer.news|s
Big Technology|bigtechnology.com|s
Android Police|androidpolice.com|s
XDA|xda-developers.com|s
Notebookcheck|notebookcheck.net|s
ServeTheHome|servethehome.com|s
TechSpot|techspot.com|s
Neowin|neowin.net|s
Windows Central|windowscentral.com|s
How-To Geek|howtogeek.com|s
Tom's Guide|tomsguide.com|s
PhoneArena|phonearena.com|s
Gadgets 360|gadgets360.com|s
Light Reading|lightreading.com|s
DatacenterDynamics|datacenterdynamics.com|s
Semafor|semafor.com|g
TechNode|technode.com|s
MediaNama|medianama.com|s
Analytics India Magazine|analyticsindiamag.com|s
Interconnects|interconnects.ai|s
One Useful Thing|oneusefulthing.org|s
Hugging Face|huggingface.co|o
Latent Space|latent.space|s
Bitcoin.com News|news.bitcoin.com|s
CryptoSlate|cryptoslate.com|s
BeInCrypto|beincrypto.com|s
Glassnode|glassnode.com|o
Security Affairs|securityaffairs.com|s
DataBreaches.net|databreaches.net|s
Risky Business|risky.biz|s
SANS ISC|isc.sans.edu|s
Google Project Zero|googleprojectzero.blogspot.com|o
Microsoft|microsoft.com|o
Unit 42|unit42.paloaltonetworks.com|s
WeLiveSecurity|welivesecurity.com|s
Check Point Research|research.checkpoint.com|s
Troy Hunt|troyhunt.com|s
Go|go.dev|o
Node.js|nodejs.org|o
Docker|docker.com|o
Apache Software Foundation|apache.org|o
Netflix Tech Blog|netflixtechblog.com|o
Meta Engineering|engineering.fb.com|o
Dropbox Tech|dropbox.tech|o
GitLab|about.gitlab.com|o
Microsoft Developer Blogs|devblogs.microsoft.com|o
ByteByteGo|blog.bytebytego.com|s
Towards Data Science|towardsdatascience.com|s
Smashing Magazine|smashingmagazine.com|s
Destructoid|destructoid.com|s
Push Square|pushsquare.com|s
Pure Xbox|purexbox.com|s
Siliconera|siliconera.com|s
GamesRadar+|gamesradar.com|s
Gematsu|gematsu.com|s
GamesBeat|gamesbeat.com|s
Shacknews|shacknews.com|s
Insider Gaming|insider-gaming.com|s
The Drive|thedrive.com|s
Carscoops|carscoops.com|s
CleanTechnica|cleantechnica.com|s
Teslarati|teslarati.com|s
Electrive|electrive.com|s
RNZ|rnz.co.nz|g
The Atlantic|theatlantic.com|g
Middle East Eye|middleeasteye.net|g
Al-Monitor|al-monitor.com|g
The National|thenationalnews.com|g
Arab News|arabnews.com|g
Kyiv Independent|kyivindependent.com|g
Meduza|meduza.io|g
Euractiv|euractiv.com|s
RTÉ|rte.ie|g
Notes from Poland|notesfrompoland.com|g
The Diplomat|thediplomat.com|g
Asia Times|asiatimes.com|g
Hong Kong Free Press|hongkongfp.com|g
Taipei Times|taipeitimes.com|g
Yonhap|en.yna.co.kr|g
Dawn|dawn.com|g
Kathmandu Post|kathmandupost.com|g
Nikkei Asia|asia.nikkei.com|g|p
The Africa Report|theafricareport.com|g
AllAfrica|allafrica.com|g
Daily Maverick|dailymaverick.co.za|g
Premium Times|premiumtimesng.com|g
TechCabal|techcabal.com|s
Mexico News Daily|mexiconewsdaily.com|g
Sydney Morning Herald|smh.com.au|g
iNews|inews.co.uk|g
Evening Standard|standard.co.uk|g
New Statesman|newstatesman.com|g
The Telegraph|telegraph.co.uk|g|p
India Today|indiatoday.in|g
Newslaundry|newslaundry.com|g
News18|news18.com|g
The South First|thesouthfirst.com|g
Vox|vox.com|g
Slate|slate.com|g
Roll Call|rollcall.com|g
The Bulwark|thebulwark.com|g
The American Conservative|theamericanconservative.com|g
The Free Press|thefp.com|g
Mother Jones|motherjones.com|g
The Nation|thenation.com|g
SCOTUSblog|scotusblog.com|s
Lawfare|lawfaremedia.org|s
Above the Law|abovethelaw.com|s
Courthouse News|courthousenews.com|s
Inc.|inc.com|s
Entrepreneur|entrepreneur.com|s
Kiplinger|kiplinger.com|s
Marginal Revolution|marginalrevolution.com|s
Noahpinion|noahpinion.blog|s
Project Syndicate|project-syndicate.org|s
VoxEU|cepr.org|s
Liberty Street Economics|libertystreeteconomics.newyorkfed.org|o
OilPrice|oilprice.com|s
Utility Dive|utilitydive.com|s
pv magazine|pv-magazine.com|s
Energy-Storage.news|energy-storage.news|s
Renewable Energy World|renewableenergyworld.com|s
Volts|volts.wtf|s
State of the Planet|news.climate.columbia.edu|s
DeSmog|desmog.com|s
Sifted|sifted.eu|s
EU-Startups|eu-startups.com|s
Y Combinator|ycombinator.com|o
Investing.com|investing.com|s
Seeking Alpha|seekingalpha.com|s
Splash247|splash247.com|s
Seatrade Maritime|seatrade-maritime.com|s
Logistics Insider|logisticsinsider.in|s
ScienceAlert|sciencealert.com|s
New Atlas|newatlas.com|s
Nautilus|nautil.us|s
ScienceDaily|sciencedaily.com|s
Physics World|physicsworld.com|s
NASASpaceflight|nasaspaceflight.com|s
Payload|payloadspace.com|s
EarthSky|earthsky.org|s
Astronomy|astronomy.com|s
Fierce Healthcare|fiercehealthcare.com|s
BioPharma Dive|biopharmadive.com|s
Healthcare Dive|healthcaredive.com|s
US CDC|cdc.gov|o
The BMJ|bmj.com|s
Runner's World|runnersworld.com|s
Men's Health|menshealth.com|s
Women's Health|womenshealthmag.com|s
Outside|outsideonline.com|s
TVLine|tvline.com|s
Decider|decider.com|s
What's on Netflix|whats-on-netflix.com|s
Den of Geek|denofgeek.com|s
Bollywood Hungama|bollywoodhungama.com|s
Anime News Network|animenewsnetwork.com|s
Loudwire|loudwire.com|s
Spin|spin.com|s
Music Business Worldwide|musicbusinessworldwide.com|s
The Paris Review|theparisreview.org|s
Big Think|bigthink.com|s
Noema|noemamag.com|s
The Marginalian|themarginalian.org|s
Psyche|psyche.co|s
UX Collective|uxdesign.cc|s
Architectural Digest|architecturaldigest.com|s
ARTnews|artnews.com|s
Yanko Design|yankodesign.com|s
Photography Life|photographylife.com|s
35mmc|35mmc.com|s
Digital Photography School|digital-photography-school.com|s
British Journal of Photography|bjp-online.com|s
Japan Camera Hunter|japancamerahunter.com|s
Shutterbug|shutterbug.com|s
Civil Eats|civileats.com|s
The Kitchn|thekitchn.com|s
Punch|punchdrink.com|s
VinePair|vinepair.com|s
Smitten Kitchen|smittenkitchen.com|s
The Points Guy|thepointsguy.com|s
One Mile at a Time|onemileatatime.com|s
Simple Flying|simpleflying.com|s
View from the Wing|viewfromthewing.com|s
Head for Points|headforpoints.com|s
AirlineGeeks|airlinegeeks.com|s
Fashionista|fashionista.com|s
Harper's Bazaar|harpersbazaar.com|s
Elle|elle.com|s
Esquire|esquire.com|s
Glossy|glossy.co|s
Monochrome|monochrome-watches.com|s
aBlogtoWatch|ablogtowatch.com|s
Fratello|fratellowatches.com|s
YES! Magazine|yesmagazine.org|s
Fix the News|fixthenews.com|s
Good Good Good|goodgoodgood.co|s
Sunny Skyz|sunnyskyz.com|s
HistoryExtra|historyextra.com|s
JSTOR Daily|daily.jstor.org|s
Archaeology Magazine|archaeology.org|s
Nieman Lab|niemanlab.org|s
Press Gazette|pressgazette.co.uk|s
Poynter|poynter.org|s
Columbia Journalism Review|cjr.org|s
Digiday|digiday.com|s
Adweek|adweek.com|s
NerdWallet|nerdwallet.com|s
SB Nation|sbnation.com|s
Sportstar|sportstar.thehindu.com|s
FourFourTwo|fourfourtwo.com|s
Football365|football365.com|s
Formula 1|formula1.com|o
RaceFans|racefans.net|s
PlanetF1|planetf1.com|s
Crash|crash.net|s
Pro Football Talk|profootballtalk.nbcsports.com|s
Golf Monthly|golf-monthly.co.uk|s
Planet Rugby|planetrugby.com|s
ThePrint|theprint.in|g
Business Today|businesstoday.in|g
The Quint|thequint.com|g
CNBC-TV18|cnbctv18.com|g
Free Press Journal|freepressjournal.in|g
Frontline|frontline.thehindu.com|g
Deccan Chronicle|deccanchronicle.com|g
India TV|indiatvnews.com|g
ABP Live|news.abplive.com|g
The Pioneer|dailypioneer.com|g
Newsable|newsable.asianetnews.com|g
DT Next|dtnext.in|g
The Siasat Daily|siasat.com|g
The Hans India|thehansindia.com|g
Millennium Post|millenniumpost.in|g
Los Angeles Times|latimes.com|g
Fox News|foxnews.com|g
blogTO|blogto.com|g
Newsweek|newsweek.com|g
New York Post|nypost.com|g
ABC7 News|abc7news.com|g
ABC7 New York|abc7ny.com|g
NBC Bay Area|nbcbayarea.com|g
PIX11|pix11.com|g
NBC New York|nbcnewyork.com|g
Metro|metro.co.uk|g
Mirror|mirror.co.uk|g
PBS NewsHour|pbs.org|g
The Scotsman|scotsman.com|g
Manchester Evening News|manchestereveningnews.co.uk|g
Irish Independent|independent.ie|g
Irish Times|irishtimes.com|g|p
The Moscow Times|themoscowtimes.com|g
Novaya Gazeta Europe|novayagazeta.eu|g
The Journal|thejournal.ie|g
Ukrainska Pravda|pravda.com.ua|g
Asharq Al-Awsat|english.aawsat.com|g
KQED|kqed.org|g
ANSA|ansa.it|g
Gulf Business|gulfbusiness.com|g
Malay Mail|malaymail.com|g
The Local|thelocal.com|g
The Express Tribune|tribune.com.pk|g
Prothom Alo|en.prothomalo.com|g
Rappler|rappler.com|g
The Korea Times|koreatimes.co.kr|g
VnExpress International|e.vnexpress.net|g
Daily Mirror Sri Lanka|dailymirror.lk|g
Philippine Daily Inquirer|inquirer.net|g
Bangkok Post|bangkokpost.com|g
The Age|theage.com.au|g
The Korea Herald|koreaherald.com|g
The Business Times|businesstimes.com.sg|g|p
SBS News|sbs.com.au|g
Stuff|stuff.co.nz|g
NZ Herald|nzherald.co.nz|g
Buenos Aires Times|batimes.com.ar|g
Africanews|africanews.com|g
Rio Times|riotimesonline.com|g
Nation Africa|nation.africa|g
The Citizen|citizen.co.za|g
BusinessDay Nigeria|businessday.ng|g
Mail & Guardian|mg.co.za|g
The Punch|punchng.com|g
Fox Business|foxbusiness.com|g
Forbes|forbes.com|g
LiveLaw|livelaw.in|s
TheStreet|thestreet.com|g
CFO Dive|cfodive.com|s
Payments Dive|paymentsdive.com|s
Banking Dive|bankingdive.com|s
Retail Dive|retaildive.com|s
Construction Dive|constructiondive.com|s
HR Dive|hrdive.com|s
Marketing Dive|marketingdive.com|s
Grocery Dive|grocerydive.com|s
ESG Dive|esgdive.com|s
Smart Cities Dive|smartcitiesdive.com|s
Waste Dive|wastedive.com|s
Forbes India|forbesindia.com|g
Econbrowser|econbrowser.com|s
Campaign|campaignlive.com|s
afaqs|afaqs.com|s
Rigzone|rigzone.com|s
Energy Monitor|energymonitor.ai|s
Mercom India|mercomindia.com|s
ET EnergyWorld|energy.economictimes.indiatimes.com|s
ET Infra|infra.economictimes.indiatimes.com|s
9to5Toys|9to5toys.com|s
JOC|joc.com|s|p
Android Central|androidcentral.com|s
Gizbot|gizbot.com|s
TechPowerUp|techpowerup.com|s
BGR|bgr.com|s
Hackaday|hackaday.com|s
TechRepublic|techrepublic.com|s
Lifehacker|lifehacker.com|s
The Stack|thestack.technology|s
Computerworld|computerworld.com|s
Unite.AI|unite.ai|s
Digital Journal|digitaljournal.com|g
VentureBeat|venturebeat.com|s
MarkTechPost|marktechpost.com|s
ITPro|itpro.com|s
Ahead of AI|magazine.sebastianraschka.com|s
Logistics Management|logisticsmgmt.com|s
Startup Daily|startupdaily.net|s
Silicon Republic|siliconrepublic.com|s
Mistral AI|mistral.ai|o
NewsBTC|newsbtc.com|s
Bitcoinist|bitcoinist.com|s
Finextra|finextra.com|s
U.Today|u.today|s
Pulse 2.0|pulse2.com|s
CryptoPotato|cryptopotato.com|s
Coinpedia|coinpedia.org|s
CoinJournal|coinjournal.net|s
The Defiant|thedefiant.io|s
Finbold|finbold.com|s
Malwarebytes Labs|malwarebytes.com|o
The Information|theinformation.com|s|p
Coinspeaker|coinspeaker.com|s
StartupTalky|startuptalky.com|s
CryptoNews|cryptonews.com|s
ET Auto|auto.economictimes.indiatimes.com|s
GBHackers|gbhackers.com|s
Autoweek|autoweek.com|s
Game Rant|gamerant.com|s
Dexerto|dexerto.com|s
TheGamer|thegamer.com|s
Esports Insider|esportsinsider.com|s
Rushlane|rushlane.com|s
SpacePolicyOnline|spacepolicyonline.com|s
Space Explored|spaceexplored.com|s
Autocar Professional|autocarpro.in|s
Dialogue Earth|dialogue.earth|s
Medscape|medscape.com|s
Screen Rant|screenrant.com|s
ET HealthWorld|health.economictimes.indiatimes.com|s
Uproxx|uproxx.com|s
Kirkus Reviews|kirkusreviews.com|s
Kerrang!|kerrang.com|s
The New Yorker|newyorker.com|g
Hyperallergic|hyperallergic.com|s
Rolling Stone India|rollingstoneindia.com|s
History Today|historytoday.com|s
Wallpaper*|wallpaper.com|s
It's Nice That|itsnicethat.com|s
Koimoi|koimoi.com|s
Vogue India|vogue.in|s
Live from a Lounge|livefromalounge.com|s
Afar|afar.com|s
Upworthy|upworthy.com|s
Sports Illustrated|si.com|s
NBC Sports|nbcsports.com|g
Football London|football.london|s
Football España|football-espana.net|s
Cricket Addictor|cricketaddictor.com|s
Empire|empireonline.com|s
Bleacher Report|bleacherreport.com|g
Tennis Majors|tennismajors.com|s
CricTracker|crictracker.com|s
Tennis365|tennis365.com|s
Pro Football Network|profootballnetwork.com|s
Pro Football Focus|pff.com|s
GPFans|gpfans.com|s
Golf.com|golf.com|s
Football Italia|football-italia.net|s
Motorsport Week|motorsportweek.com|s
Rugby World|rugbyworld.com|s
Ubitennis|ubitennis.net|s
The 42|the42.ie|s
Ruck|ruck.co.uk|s
BasketNews|basketnews.com|s`;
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
The Next Web|tech|https://thenextweb.com/feed
Mashable|tech|https://mashable.com/feeds/rss/all
Fast Company|tech|https://www.fastcompany.com/technology/rss
Slashdot|tech|https://rss.slashdot.org/Slashdot/slashdotMain
Platformer|tech|https://www.platformer.news/rss/
Big Technology|tech|https://www.bigtechnology.com/feed
ServeTheHome|tech|https://www.servethehome.com/feed/
TechSpot|tech|https://www.techspot.com/backend.xml
Neowin|tech|https://www.neowin.net/news/rss/
Light Reading|tech|https://www.lightreading.com/rss.xml
DatacenterDynamics|tech|https://www.datacenterdynamics.com/en/rss/
TechNode|tech|https://technode.com/feed/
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
Analytics India Magazine|ai|https://analyticsindiamag.com/feed/
Interconnects|ai|https://www.interconnects.ai/feed
One Useful Thing|ai|https://www.oneusefulthing.org/feed
Hugging Face|ai|https://huggingface.co/blog/feed.xml
Latent Space|ai|https://www.latent.space/feed
AWS|ai|https://aws.amazon.com/blogs/machine-learning/feed/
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
Bitcoin.com News|crypto|https://news.bitcoin.com/feed/
CryptoSlate|crypto|https://cryptoslate.com/feed/
BeInCrypto|crypto|https://beincrypto.com/feed/
Glassnode|crypto|https://insights.glassnode.com/rss/
The Economic Times|crypto|https://economictimes.indiatimes.com/markets/cryptocurrency/rssfeeds/82519373.cms
The Block|crypto|https://www.theblock.co/rss/policy
Decrypt|crypto|https://decrypt.co/feed/policy
CoinDesk|crypto|https://www.coindesk.com/arc/outboundfeeds/rss/?outputType=xml&_website=coindesk&category=policy
Cointelegraph|crypto|https://cointelegraph.com/rss/tag/regulation
The Hindu BusinessLine|crypto|https://www.thehindubusinessline.com/money-and-banking/feeder/default.rss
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
Security Affairs|cyber|https://securityaffairs.com/feed
DataBreaches.net|cyber|https://databreaches.net/feed/
Risky Business|cyber|https://risky.biz/feeds/risky-business-news/
SANS ISC|cyber|https://isc.sans.edu/rssfeed_full.xml
Google Project Zero|cyber|https://googleprojectzero.blogspot.com/feeds/posts/default
Microsoft|cyber|https://www.microsoft.com/en-us/security/blog/feed/
Unit 42|cyber|https://unit42.paloaltonetworks.com/feed/
WeLiveSecurity|cyber|https://www.welivesecurity.com/en/rss/feed/
Check Point Research|cyber|https://research.checkpoint.com/feed/
Troy Hunt|cyber|https://www.troyhunt.com/rss/
TechCrunch|cyber|https://techcrunch.com/category/security/feed/
The Verge|cyber|https://www.theverge.com/rss/cyber-security/index.xml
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
Go|code|https://go.dev/blog/feed.atom
Node.js|code|https://nodejs.org/en/feed/blog.xml
Docker|code|https://www.docker.com/blog/feed/
Apache Software Foundation|code|https://news.apache.org/feed
Netflix Tech Blog|code|https://netflixtechblog.com/feed
Meta Engineering|code|https://engineering.fb.com/feed/
Dropbox Tech|code|https://dropbox.tech/feed
GitLab|code|https://about.gitlab.com/atom.xml
Microsoft Developer Blogs|code|https://devblogs.microsoft.com/feed/
ByteByteGo|code|https://blog.bytebytego.com/feed
Towards Data Science|code|https://towardsdatascience.com/feed
Smashing Magazine|code|https://www.smashingmagazine.com/feed/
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
Destructoid|gaming|https://www.destructoid.com/feed/
Push Square|gaming|https://www.pushsquare.com/feeds/latest
Pure Xbox|gaming|https://www.purexbox.com/feeds/latest
Siliconera|gaming|https://www.siliconera.com/feed/
GamesRadar+|gaming|https://www.gamesradar.com/rss/
Gematsu|gaming|https://www.gematsu.com/feed
Ars Technica|gaming|https://arstechnica.com/gaming/feed/
The Verge|gaming|https://www.theverge.com/rss/games/index.xml
GamesBeat|gaming|https://gamesbeat.com/feed/
Shacknews|gaming|https://www.shacknews.com/feed/rss
Insider Gaming|gaming|https://insider-gaming.com/feed/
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
The Drive|cars|https://www.thedrive.com/feed
Carscoops|cars|https://www.carscoops.com/feed/
CleanTechnica|cars|https://cleantechnica.com/feed/
Teslarati|cars|https://www.teslarati.com/feed/
Electrive|cars|https://www.electrive.com/feed/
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
Semafor|world|https://www.semafor.com/rss.xml
RNZ|world|https://www.rnz.co.nz/rss/world.xml
The Atlantic|world|https://www.theatlantic.com/feed/channel/international/
Mexico News Daily|world|https://mexiconewsdaily.com/feed/
BBC|world|https://feeds.bbci.co.uk/news/world/latin_america/rss.xml
Sydney Morning Herald|world|https://www.smh.com.au/rss/feed.xml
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
MediaNama|india|https://www.medianama.com/feed/
India Today|india|https://www.indiatoday.in/rss/home
Newslaundry|india|https://www.newslaundry.com/stories.rss
News18|india|https://www.news18.com/rss/india.xml
The South First|india|https://thesouthfirst.com/feed/
The Hindu|bengaluru|https://www.thehindu.com/news/cities/bangalore/feeder/default.rss
The Hindu|bengaluru|https://www.thehindu.com/news/national/karnataka/feeder/default.rss
Times of India|bengaluru|https://timesofindia.indiatimes.com/rssfeeds/-2128833038.cms
Hindustan Times|bengaluru|https://www.hindustantimes.com/feeds/rss/cities/bengaluru-news/rssfeed.xml
Citizen Matters|bengaluru|https://citizenmatters.in/feed/
Times of India|mumbai|https://timesofindia.indiatimes.com/rssfeeds/-2128838597.cms
Hindustan Times|mumbai|https://www.hindustantimes.com/feeds/rss/cities/mumbai-news/rssfeed.xml
The Hindu|mumbai|https://www.thehindu.com/news/cities/mumbai/feeder/default.rss
Mid-day|mumbai|https://www.mid-day.com/Resources/midday/rss/mumbai-news.xml
Times of India|delhi|https://timesofindia.indiatimes.com/rssfeeds/-2128839596.cms
Hindustan Times|delhi|https://www.hindustantimes.com/feeds/rss/cities/delhi-news/rssfeed.xml
The Hindu|delhi|https://www.thehindu.com/news/cities/Delhi/feeder/default.rss
Times of India|chennai|https://timesofindia.indiatimes.com/rssfeeds/2950623.cms
The Hindu|chennai|https://www.thehindu.com/news/cities/chennai/feeder/default.rss
The Hindu|chennai|https://www.thehindu.com/news/national/tamil-nadu/feeder/default.rss
Times of India|hyderabad|https://timesofindia.indiatimes.com/rssfeeds/-2128816011.cms
The Hindu|hyderabad|https://www.thehindu.com/news/cities/Hyderabad/feeder/default.rss
The Hindu|hyderabad|https://www.thehindu.com/news/national/telangana/feeder/default.rss
Telangana Today|hyderabad|https://telanganatoday.com/hyderabad/feed
Times of India|kolkata|https://timesofindia.indiatimes.com/rssfeeds/-2128830821.cms
Hindustan Times|kolkata|https://www.hindustantimes.com/feeds/rss/cities/kolkata-news/rssfeed.xml
The Hindu|kolkata|https://www.thehindu.com/news/cities/kolkata/feeder/default.rss
Times of India|pune|https://timesofindia.indiatimes.com/rssfeeds/-2128821991.cms
Hindustan Times|pune|https://www.hindustantimes.com/feeds/rss/cities/pune-news/rssfeed.xml
Pune Mirror|pune|https://punemirror.com/feed
Times of India|ahmedabad|https://timesofindia.indiatimes.com/rssfeeds/-2128821153.cms
DeshGujarat|ahmedabad|https://www.deshgujarat.com/feed/
The Hindu|ahmedabad|https://www.thehindu.com/news/national/gujarat/feeder/default.rss
Times of India|kerala|https://timesofindia.indiatimes.com/rssfeeds/878156304.cms
The Hindu|kerala|https://www.thehindu.com/news/cities/Kochi/feeder/default.rss
The Hindu|kerala|https://www.thehindu.com/news/cities/Thiruvananthapuram/feeder/default.rss
The Hindu|kerala|https://www.thehindu.com/news/national/kerala/feeder/default.rss
Mathrubhumi|kerala|https://english.mathrubhumi.com/rss/news/kerala
Onmanorama|kerala|https://www.onmanorama.com/news/kerala.feeds.onmrss.xml
BBC|london|https://feeds.bbci.co.uk/news/england/london/rss.xml
Evening Standard|london|https://www.standard.co.uk/news/london/rss
The Guardian|london|https://www.theguardian.com/uk/london/rss
MyLondon|london|https://www.mylondon.news/news/?service=rss
Londonist|london|https://londonist.com/feed
New York Times|newyork|https://rss.nytimes.com/services/xml/rss/nyt/NYRegion.xml
Gothamist|newyork|https://gothamist.com/feed
THE CITY|newyork|https://www.thecity.nyc/feed/
amNY|newyork|https://www.amny.com/feed/
The Guardian|newyork|https://www.theguardian.com/us-news/new-york/rss
SF Standard|bayarea|https://sfstandard.com/feed/
Mission Local|bayarea|https://missionlocal.org/feed/
SFist|bayarea|https://sfist.com/rss/
Berkeleyside|bayarea|https://www.berkeleyside.org/feed
The Guardian|bayarea|https://www.theguardian.com/us-news/san-francisco/rss
The Straits Times|singapore|https://www.straitstimes.com/news/singapore/rss.xml
Channel NewsAsia|singapore|https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=10416
The Independent Singapore|singapore|https://theindependent.sg/feed/
The National|dubai|https://www.thenationalnews.com/arc/outboundfeeds/rss/category/news/uae/?outputType=xml
Khaleej Times|dubai|https://www.khaleejtimes.com/stories.rss
Gulf News|dubai|https://gulfnews.com/feed
Sydney Morning Herald|sydney|https://www.smh.com.au/rss/national/nsw.xml
The Guardian|sydney|https://www.theguardian.com/australia-news/new-south-wales/rss
The Guardian|sydney|https://www.theguardian.com/australia-news/sydney/rss
Global News|toronto|https://globalnews.ca/toronto/feed/
CityNews|toronto|https://toronto.citynews.ca/feed/
NOW Toronto|toronto|https://nowtoronto.com/feed/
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
Vox|politics|https://www.vox.com/rss/index.xml
Slate|politics|https://slate.com/feeds/all.rss
The Atlantic|politics|https://www.theatlantic.com/feed/channel/politics/
Roll Call|politics|https://rollcall.com/feed/
The Bulwark|politics|https://www.thebulwark.com/feed/
The American Conservative|politics|https://www.theamericanconservative.com/feed/
The Free Press|politics|https://www.thefp.com/feed
Mother Jones|politics|https://www.motherjones.com/feed/
The Nation|politics|https://www.thenation.com/feed/?post_type=article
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
Fast Company|business|https://www.fastcompany.com/latest/rss
Wall Street Journal|markets|https://feeds.content.dowjones.io/public/rss/RSSMarketsMain
MarketWatch|markets|https://feeds.content.dowjones.io/public/rss/mw_topstories
Financial Times|markets|https://www.ft.com/markets?format=rss
The Economist|markets|https://www.economist.com/finance-and-economics/rss.xml
Livemint|markets|https://www.livemint.com/rss/markets
The Economic Times|markets|https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms
The Hindu BusinessLine|markets|https://www.thehindubusinessline.com/markets/feeder/default.rss
Reserve Bank of India|markets|https://www.rbi.org.in/pressreleases_rss.xml
Investing.com|markets|https://www.investing.com/rss/news.rss
Seeking Alpha|markets|https://seekingalpha.com/market_currents.xml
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
Splash247|supply|https://splash247.com/feed/
Seatrade Maritime|supply|https://www.seatrade-maritime.com/rss.xml
Logistics Insider|supply|https://www.logisticsinsider.in/feed/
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
Ars Technica|science|https://arstechnica.com/science/feed/
ScienceAlert|science|https://www.sciencealert.com/feed
New Atlas|science|https://newatlas.com/index.rss
Nautilus|science|https://nautil.us/feed/
ScienceDaily|science|https://www.sciencedaily.com/rss/all.xml
Physics World|science|https://physicsworld.com/feed/
Wired|science|https://www.wired.com/feed/category/science/latest/rss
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
NASASpaceflight|space|https://www.nasaspaceflight.com/feed/
Payload|space|https://payloadspace.com/feed/
EarthSky|space|https://earthsky.org/feed/
Astronomy|space|https://www.astronomy.com/feed/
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
State of the Planet|climate|https://news.climate.columbia.edu/feed/
DeSmog|climate|https://www.desmog.com/feed/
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
Fierce Healthcare|health|https://www.fiercehealthcare.com/rss/xml
BioPharma Dive|health|https://www.biopharmadive.com/feeds/news/
Healthcare Dive|health|https://www.healthcaredive.com/feeds/news/
US CDC|health|https://tools.cdc.gov/api/v2/resources/media/132608.rss
The BMJ|health|https://www.bmj.com/rss/recent.xml
ScienceDaily|health|https://www.sciencedaily.com/rss/health_medicine.xml
The Conversation|health|https://theconversation.com/global/health/articles.atom
The Hindu|health|https://www.thehindu.com/sci-tech/health/feeder/default.rss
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
TVLine|film|https://tvline.com/feed/
Decider|film|https://decider.com/feed/
What's on Netflix|film|https://www.whats-on-netflix.com/feed/
Den of Geek|film|https://www.denofgeek.com/feed/
The Hindu|film|https://www.thehindu.com/entertainment/movies/feeder/default.rss
Bollywood Hungama|film|https://www.bollywoodhungama.com/rss/news.xml
Anime News Network|film|https://www.animenewsnetwork.com/all/rss.xml?ann-edition=w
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
Loudwire|music|https://loudwire.com/feed/
Spin|music|https://www.spin.com/feed/
Music Business Worldwide|music|https://www.musicbusinessworldwide.com/feed/
The Guardian|books|https://www.theguardian.com/books/rss
New York Times|books|https://rss.nytimes.com/services/xml/rss/nyt/Books/Review.xml
NPR|books|https://feeds.npr.org/1032/rss.xml
Literary Hub|books|https://lithub.com/feed/
Electric Literature|books|https://electricliterature.com/feed/
Book Riot|books|https://bookriot.com/feed/
Aeon|books|https://aeon.co/feed.rss
The Paris Review|books|https://www.theparisreview.org/blog/feed/
Big Think|books|https://bigthink.com/feed/
Noema|books|https://www.noemamag.com/feed/
The Marginalian|books|https://www.themarginalian.org/feed/
Psyche|books|https://psyche.co/feed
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
Fast Company|design|https://www.fastcompany.com/co-design/rss
UX Collective|design|https://uxdesign.cc/feed
Architectural Digest|design|https://www.architecturaldigest.com/feed/rss
ARTnews|design|https://www.artnews.com/feed/
Yanko Design|design|https://www.yankodesign.com/feed/
Digital Camera World|photo|https://www.digitalcameraworld.com/feeds/all
The Guardian|photo|https://www.theguardian.com/artanddesign/photography/rss
DPReview|photo|https://www.dpreview.com/feeds/news.xml
Fstoppers|photo|https://fstoppers.com/feed
The Phoblographer|photo|https://www.thephoblographer.com/feed/
Amateur Photographer|photo|https://amateurphotographer.com/feed/
My Modern Met|photo|https://mymodernmet.com/feed/
Photography Life|photo|https://photographylife.com/feed
35mmc|photo|https://www.35mmc.com/feed/
Digital Photography School|photo|https://digital-photography-school.com/feed/
British Journal of Photography|photo|https://www.1854.photography/feed/
Japan Camera Hunter|photo|https://www.japancamerahunter.com/feed/
Shutterbug|photo|https://www.shutterbug.com/rss.xml
Eater|food|https://www.eater.com/rss/index.xml
Bon Appétit|food|https://www.bonappetit.com/feed/rss
Saveur|food|https://www.saveur.com/feed/
The Takeout|food|https://www.thetakeout.com/feed/
Food Dive|food|https://www.fooddive.com/feeds/news/
The Guardian|food|https://www.theguardian.com/food/rss
New York Times|food|https://rss.nytimes.com/services/xml/rss/nyt/DiningandWine.xml
NPR|food|https://feeds.npr.org/1053/rss.xml
The Independent|food|https://www.independent.co.uk/life-style/food-and-drink/rss
Civil Eats|food|https://civileats.com/feed/
The Kitchn|food|https://www.thekitchn.com/main.rss
Punch|food|https://punchdrink.com/feed/
VinePair|food|https://vinepair.com/feed/
Smitten Kitchen|food|https://smittenkitchen.com/feed/
Skift|travel|https://skift.com/feed/
Condé Nast Traveler|travel|https://www.cntraveler.com/feed/rss
Atlas Obscura|travel|https://www.atlasobscura.com/feeds/latest
AeroTime|travel|https://www.aerotime.aero/feed
AVweb|travel|https://avweb.com/feed/
The Guardian|travel|https://www.theguardian.com/uk/travel/rss
New York Times|travel|https://rss.nytimes.com/services/xml/rss/nyt/Travel.xml
The Independent|travel|https://www.independent.co.uk/travel/rss
BBC|travel|https://www.bbc.com/travel/feed.rss
The Points Guy|travel|https://thepointsguy.com/feed/
One Mile at a Time|travel|https://onemileatatime.com/feed/
Simple Flying|travel|https://simpleflying.com/feed/
View from the Wing|travel|https://viewfromthewing.com/feed/
Head for Points|travel|https://www.headforpoints.com/feed/
AirlineGeeks|travel|https://airlinegeeks.com/feed/
Vogue|style|https://www.vogue.com/feed/rss
GQ|style|https://www.gq.com/feed/rss
WWD|style|https://wwd.com/feed/
Hypebeast|style|https://hypebeast.com/feed
Highsnobiety|style|https://www.highsnobiety.com/feed/
Dazed|style|https://www.dazeddigital.com/rss
Hodinkee|style|https://www.hodinkee.com/articles/rss.xml
The Guardian|style|https://www.theguardian.com/fashion/rss
New York Times|style|https://rss.nytimes.com/services/xml/rss/nyt/FashionandStyle.xml
Fashionista|style|https://fashionista.com/.rss/full/
Harper's Bazaar|style|https://www.harpersbazaar.com/rss/all.xml/
Elle|style|https://www.elle.com/rss/all.xml/
Esquire|style|https://www.esquire.com/rss/all.xml/
Glossy|style|https://www.glossy.co/feed/
Monochrome|style|https://monochrome-watches.com/feed/
aBlogtoWatch|style|https://www.ablogtowatch.com/feed/
Fratello|style|https://www.fratellowatches.com/feed/
Good News Network|good|https://www.goodnewsnetwork.org/feed/
Reasons to be Cheerful|good|https://reasonstobecheerful.world/feed/
The Better India|good|https://thebetterindia.com/feed
Optimist Daily|good|https://www.optimistdaily.com/feed/
YES! Magazine|good|https://www.yesmagazine.org/feed
Fix the News|good|https://fixthenews.com/feed
Good Good Good|good|https://www.goodgoodgood.co/articles/rss.xml
Sunny Skyz|good|https://www.sunnyskyz.com/rss_tebow.php
BBC|sport|https://feeds.bbci.co.uk/sport/rss.xml
The Guardian|sport|https://www.theguardian.com/uk/sport/rss
The Athletic|sport|https://www.nytimes.com/athletic/rss/news/
The Independent|sport|https://www.independent.co.uk/sport/rss
The Hindu|sport|https://www.thehindu.com/sport/feeder/default.rss
CBS Sports|sport|https://www.cbssports.com/rss/headlines/
Yahoo Sports|sport|https://sports.yahoo.com/rss/
Sky Sports|sport|https://www.skysports.com/rss/12040
SB Nation|sport|https://www.sbnation.com/rss/index.xml
Sportstar|sport|https://sportstar.thehindu.com/feeder/default.rss
ESPNcricinfo|cricket|https://www.espncricinfo.com/rss/content/story/feeds/0.xml
BBC|cricket|https://feeds.bbci.co.uk/sport/cricket/rss.xml
The Guardian|cricket|https://www.theguardian.com/sport/cricket/rss
The Hindu|cricket|https://www.thehindu.com/sport/cricket/feeder/default.rss
Hindustan Times|cricket|https://www.hindustantimes.com/feeds/rss/cricket/rssfeed.xml
NDTV|cricket|https://feeds.feedburner.com/ndtvsports-cricket
Wisden|cricket|https://www.wisden.com/feed
Sportstar|cricket|https://sportstar.thehindu.com/cricket/feeder/default.rss
BBC|football|https://feeds.bbci.co.uk/sport/football/rss.xml
The Guardian|football|https://www.theguardian.com/football/rss
The Athletic|football|https://www.nytimes.com/athletic/rss/football/
The Independent|football|https://www.independent.co.uk/sport/football/rss
Sky Sports|football|https://www.skysports.com/rss/11095
FourFourTwo|football|https://www.fourfourtwo.com/feeds/all
Football365|football|https://www.football365.com/feed
CBS Sports|football|https://www.cbssports.com/rss/headlines/soccer/
BBC|f1|https://feeds.bbci.co.uk/sport/formula1/rss.xml
The Guardian|f1|https://www.theguardian.com/sport/formulaone/rss
The Athletic|f1|https://www.nytimes.com/athletic/rss/formula-1/
Motorsport.com|f1|https://www.motorsport.com/rss/f1/news/
Autosport|f1|https://www.autosport.com/rss/feed/f1
The Race|f1|https://www.the-race.com/rss/
Sky Sports|f1|https://www.skysports.com/rss/12433
Formula 1|f1|https://www.formula1.com/content/fom-website/en/latest/all.xml
RaceFans|f1|https://www.racefans.net/feed/
PlanetF1|f1|https://www.planetf1.com/feed
Crash|f1|https://www.crash.net/rss/f1
Android Police|gadgets|https://www.androidpolice.com/feed/
XDA|gadgets|https://www.xda-developers.com/feed/
Notebookcheck|gadgets|https://www.notebookcheck.net/News.152.100.html?rss=1
Windows Central|gadgets|https://www.windowscentral.com/rss
How-To Geek|gadgets|https://www.howtogeek.com/feed/
Tom's Guide|gadgets|https://www.tomsguide.com/feeds/all
PhoneArena|gadgets|https://www.phonearena.com/feed
Gadgets 360|gadgets|https://feeds.feedburner.com/gadgets360-latest
Middle East Eye|mideast|https://www.middleeasteye.net/rss
Al-Monitor|mideast|https://www.al-monitor.com/rss
The National|mideast|https://www.thenationalnews.com/arc/outboundfeeds/rss/?outputType=xml
Arab News|mideast|https://www.arabnews.com/rss.xml
BBC|mideast|https://feeds.bbci.co.uk/news/world/middle_east/rss.xml
The Guardian|mideast|https://www.theguardian.com/world/middleeast/rss
New York Times|mideast|https://rss.nytimes.com/services/xml/rss/nyt/MiddleEast.xml
Kyiv Independent|europe|https://kyivindependent.com/news-archive/rss/
Meduza|europe|https://meduza.io/rss/en/all
Euractiv|europe|https://www.euractiv.com/feed/
RTÉ|europe|https://www.rte.ie/feeds/rss/?index=/news/
Notes from Poland|europe|https://notesfrompoland.com/feed/
BBC|europe|https://feeds.bbci.co.uk/news/world/europe/rss.xml
The Guardian|europe|https://www.theguardian.com/world/europe-news/rss
New York Times|europe|https://rss.nytimes.com/services/xml/rss/nyt/Europe.xml
DW|europe|https://rss.dw.com/rdf/rss-en-eu
France 24|europe|https://www.france24.com/en/europe/rss
The Diplomat|asia|https://thediplomat.com/feed/
Asia Times|asia|https://asiatimes.com/feed/
Hong Kong Free Press|asia|https://hongkongfp.com/feed/
Taipei Times|asia|https://www.taipeitimes.com/xml/index.rss
Yonhap|asia|https://en.yna.co.kr/RSS/news.xml
Dawn|asia|https://www.dawn.com/feeds/home
Kathmandu Post|asia|https://kathmandupost.com/rss
Nikkei Asia|asia|https://asia.nikkei.com/rss/feed/nar
BBC|asia|https://feeds.bbci.co.uk/news/world/asia/rss.xml
The Guardian|asia|https://www.theguardian.com/world/asia/rss
New York Times|asia|https://rss.nytimes.com/services/xml/rss/nyt/AsiaPacific.xml
Channel NewsAsia|asia|https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=6511
South China Morning Post|asia|https://www.scmp.com/rss/2/feed
The Japan Times|asia|https://www.japantimes.co.jp/news/feed/
The Africa Report|africa|https://www.theafricareport.com/feed/
AllAfrica|africa|https://allafrica.com/tools/headlines/rdf/latest/headlines.rdf
Daily Maverick|africa|https://www.dailymaverick.co.za/dmrss/
Premium Times|africa|https://www.premiumtimesng.com/feed
TechCabal|africa|https://techcabal.com/feed/
BBC|africa|https://feeds.bbci.co.uk/news/world/africa/rss.xml
The Guardian|africa|https://www.theguardian.com/world/africa/rss
New York Times|africa|https://rss.nytimes.com/services/xml/rss/nyt/Africa.xml
France 24|africa|https://www.france24.com/en/africa/rss
BBC|uk|https://feeds.bbci.co.uk/news/uk/rss.xml
The Guardian|uk|https://www.theguardian.com/uk-news/rss
Sky News|uk|https://feeds.skynews.com/feeds/rss/uk.xml
The Independent|uk|https://www.independent.co.uk/news/uk/rss
iNews|uk|https://inews.co.uk/feed
Evening Standard|uk|https://www.standard.co.uk/rss
New Statesman|uk|https://www.newstatesman.com/feed
The Telegraph|uk|https://www.telegraph.co.uk/rss.xml
The Guardian|uk|https://www.theguardian.com/politics/rss
BBC|uk|https://feeds.bbci.co.uk/news/politics/rss.xml
SCOTUSblog|law|https://www.scotusblog.com/feed/
Lawfare|law|https://www.lawfaremedia.org/feeds/articles
Above the Law|law|https://abovethelaw.com/feed/
Courthouse News|law|https://www.courthousenews.com/feed/
The Guardian|law|https://www.theguardian.com/law/rss
Inc.|startups|https://www.inc.com/rss
Entrepreneur|startups|https://www.entrepreneur.com/latest.rss
TechCrunch|startups|https://techcrunch.com/category/startups/feed/
TechCrunch|startups|https://techcrunch.com/category/venture/feed/
Sifted|startups|https://sifted.eu/feed
EU-Startups|startups|https://www.eu-startups.com/feed/
Y Combinator|startups|https://www.ycombinator.com/blog/rss/
Kiplinger|money|https://www.kiplinger.com/feed/all
NerdWallet|money|https://www.nerdwallet.com/blog/feed/
The Guardian|money|https://www.theguardian.com/money/rss
Livemint|money|https://www.livemint.com/rss/money
The Economic Times|money|https://economictimes.indiatimes.com/wealth/rssfeeds/837555174.cms
New York Times|money|https://rss.nytimes.com/services/xml/rss/nyt/YourMoney.xml
Marginal Revolution|economy|https://marginalrevolution.com/feed
Noahpinion|economy|https://www.noahpinion.blog/feed
Project Syndicate|economy|https://www.project-syndicate.org/rss
VoxEU|economy|https://cepr.org/rss/vox-content
Liberty Street Economics|economy|https://libertystreeteconomics.newyorkfed.org/feed/
The Guardian|economy|https://www.theguardian.com/business/economics/rss
New York Times|economy|https://rss.nytimes.com/services/xml/rss/nyt/Economy.xml
Financial Times|economy|https://www.ft.com/global-economy?format=rss
Reserve Bank of India|economy|https://www.rbi.org.in/notifications_rss.xml
The Economic Times|economy|https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms
Livemint|economy|https://www.livemint.com/rss/economy
OilPrice|energy|https://oilprice.com/rss/main
Utility Dive|energy|https://www.utilitydive.com/feeds/news/
pv magazine|energy|https://www.pv-magazine.com/feed/
Energy-Storage.news|energy|https://www.energy-storage.news/feed/
Renewable Energy World|energy|https://www.renewableenergyworld.com/feed/
The Guardian|energy|https://www.theguardian.com/environment/energy/rss
Financial Times|energy|https://www.ft.com/energy?format=rss
Volts|energy|https://www.volts.wtf/feed
Runner's World|fitness|https://www.runnersworld.com/rss/all.xml/
Men's Health|fitness|https://www.menshealth.com/rss/all.xml/
Women's Health|fitness|https://www.womenshealthmag.com/rss/all.xml/
Outside|fitness|https://www.outsideonline.com/feed/
New York Times|fitness|https://rss.nytimes.com/services/xml/rss/nyt/Well.xml
The Guardian|fitness|https://www.theguardian.com/lifeandstyle/health-and-wellbeing/rss
HistoryExtra|history|https://www.historyextra.com/feed/
JSTOR Daily|history|https://daily.jstor.org/feed/
Smithsonian Magazine|history|https://www.smithsonianmag.com/rss/history/
Archaeology Magazine|history|https://archaeology.org/feed/
The Guardian|history|https://www.theguardian.com/science/archaeology/rss
Nieman Lab|media|https://www.niemanlab.org/feed/
Press Gazette|media|https://pressgazette.co.uk/feed/
Poynter|media|https://www.poynter.org/feed/
Columbia Journalism Review|media|https://www.cjr.org/feed
The Guardian|media|https://www.theguardian.com/media/rss
Digiday|media|https://digiday.com/feed/
Adweek|media|https://www.adweek.com/feed/
Variety|media|https://variety.com/v/digital/feed/
The Guardian|science|https://www.theguardian.com/environment/wildlife/rss
Phys.org|science|https://phys.org/rss-feed/biology-news/plants-animals/
BBC|tennis|https://feeds.bbci.co.uk/sport/tennis/rss.xml
The Guardian|tennis|https://www.theguardian.com/sport/tennis/rss
Sportstar|tennis|https://sportstar.thehindu.com/tennis/feeder/default.rss
CBS Sports|basketball|https://www.cbssports.com/rss/headlines/nba/
The Guardian|basketball|https://www.theguardian.com/sport/nba/rss
BBC|basketball|https://feeds.bbci.co.uk/sport/basketball/rss.xml
Yahoo Sports|basketball|https://sports.yahoo.com/nba/rss/
CBS Sports|nfl|https://www.cbssports.com/rss/headlines/nfl/
The Guardian|nfl|https://www.theguardian.com/sport/nfl/rss
Yahoo Sports|nfl|https://sports.yahoo.com/nfl/rss/
Pro Football Talk|nfl|https://profootballtalk.nbcsports.com/feed/
BBC|golf|https://feeds.bbci.co.uk/sport/golf/rss.xml
The Guardian|golf|https://www.theguardian.com/sport/golf/rss
Golf Monthly|golf|https://www.golf-monthly.co.uk/feeds/all
BBC|rugby|https://feeds.bbci.co.uk/sport/rugby-union/rss.xml
The Guardian|rugby|https://www.theguardian.com/sport/rugby-union/rss
Planet Rugby|rugby|https://www.planetrugby.com/feed
Sky Sports|rugby|https://www.skysports.com/rss/12321
The Independent|rugby|https://www.independent.co.uk/sport/rugby/rugby-union/rss
ThePrint|india|https://theprint.in/category/politics/feed/
Business Today|business|https://www.businesstoday.in/rssfeeds/?id=home
The Quint|india|https://www.thequint.com/stories.rss
CNBC-TV18|business|https://www.cnbctv18.com/commonfeeds/v1/cne/rss/business.xml
CNBC-TV18|markets|https://www.cnbctv18.com/commonfeeds/v1/cne/rss/market.xml
Free Press Journal|india|https://www.freepressjournal.in/stories.rss
Frontline|india|https://frontline.thehindu.com/feeder/default.rss
Deccan Chronicle|india|https://www.deccanchronicle.com/google_feeds.xml
India TV|india|https://www.indiatvnews.com/rssnews/topstory-india.xml
ABP Live|india|https://news.abplive.com/news/india/feed
The Pioneer|india|https://www.dailypioneer.com/RSS/india.xml
Newsable|india|https://newsable.asianetnews.com/rss/india
DT Next|india|https://www.dtnext.in/feed
The Siasat Daily|hyderabad|https://www.siasat.com/news/hyderabad/feed/
Mid-day|india|https://www.mid-day.com/Resources/midday/rss/india-news.xml
The Hans India|hyderabad|https://www.thehansindia.com/telangana/feed
Millennium Post|delhi|https://www.millenniumpost.in/delhi/feed
Newsable|kerala|https://newsable.asianetnews.com/rss/kerala
Hindustan Times|india|https://www.hindustantimes.com/feeds/rss/cities/rssfeed.xml
NDTV|india|https://feeds.feedburner.com/ndtvnews-cities-news
Los Angeles Times|politics|https://www.latimes.com/politics/rss2.0.xml
Los Angeles Times|world|https://www.latimes.com/world-nation/rss2.0.xml
Fox News|politics|https://moxie.foxnews.com/google-publisher/politics.xml
The Hindu|india|https://www.thehindu.com/news/national/other-states/feeder/default.rss
Fox News|world|https://moxie.foxnews.com/google-publisher/world.xml
blogTO|toronto|https://feeds.feedburner.com/blogto
Newsweek|politics|https://www.newsweek.com/rss
New York Post|politics|https://nypost.com/news/feed/
ABC7 News|bayarea|https://abc7news.com/feed/
ABC7 New York|newyork|https://abc7ny.com/feed/
NBC Bay Area|bayarea|https://www.nbcbayarea.com/news/local/feed/
PIX11|newyork|https://pix11.com/feed/
NBC New York|newyork|https://www.nbcnewyork.com/news/local/feed/
Metro|uk|https://metro.co.uk/news/uk/feed/
New York Post|newyork|https://nypost.com/metro/feed/
Mirror|uk|https://www.mirror.co.uk/news/uk-news/?service=rss
PBS NewsHour|politics|https://www.pbs.org/newshour/feeds/rss/politics
The Scotsman|uk|https://www.scotsman.com/news/rss
Manchester Evening News|uk|https://www.manchestereveningnews.co.uk/news/?service=rss
PBS NewsHour|world|https://www.pbs.org/newshour/feeds/rss/world
Irish Independent|europe|https://www.independent.ie/irish-news/rss/
Irish Times|europe|https://www.irishtimes.com/arc/outboundfeeds/feed-irish-news/?from=0&size=20
The Moscow Times|europe|https://www.themoscowtimes.com/rss/news
Novaya Gazeta Europe|europe|https://novayagazeta.eu/feed/rss/en
The Journal|europe|https://www.thejournal.ie/feed/
Ukrainska Pravda|europe|https://www.pravda.com.ua/eng/rss/
Asharq Al-Awsat|mideast|https://english.aawsat.com/feed
KQED|bayarea|https://ww2.kqed.org/news/feed/
ANSA|europe|https://www.ansa.it/english/news/english_nr_rss.xml
Gulf Business|dubai|https://gulfbusiness.com/feed/
Malay Mail|asia|https://www.malaymail.com/feed/rss/malaysia
The Local|europe|https://www.thelocal.com/feeds/rss.php
The Express Tribune|asia|https://tribune.com.pk/feed/home
Prothom Alo|asia|https://en.prothomalo.com/stories.rss
Rappler|asia|https://www.rappler.com/feed/
The Korea Times|asia|https://www.koreatimes.co.kr/www/rss/nation.xml
VnExpress International|asia|https://e.vnexpress.net/rss/news.rss
Daily Mirror Sri Lanka|asia|https://www.dailymirror.lk/rss/breaking-news/108
Philippine Daily Inquirer|asia|https://www.inquirer.net/fullfeed
Bangkok Post|asia|https://www.bangkokpost.com/rss/data/topstories.xml
The Age|world|https://www.theage.com.au/rss/world.xml
The Korea Herald|asia|https://www.koreaherald.com/rss/newsAll
The Business Times|singapore|https://www.businesstimes.com.sg/rss/singapore
SBS News|world|https://www.sbs.com.au/news/topic/latest/feed
Stuff|world|https://www.stuff.co.nz/rss
NZ Herald|world|https://www.nzherald.co.nz/arc/outboundfeeds/rss/section/nz/?outputType=xml
Buenos Aires Times|world|https://www.batimes.com.ar/feed
Africanews|africa|https://www.africanews.com/feed/rss
Rio Times|world|https://www.riotimesonline.com/feed/
Nation Africa|africa|https://nation.africa/kenya/rss.xml
The Citizen|africa|https://www.citizen.co.za/feed/
BusinessDay Nigeria|africa|https://businessday.ng/feed/
Mail & Guardian|africa|https://mg.co.za/atom/
The Punch|africa|https://punchng.com/feed/
Fox Business|business|https://moxie.foxnews.com/google-publisher/latest.xml
Forbes|business|https://www.forbes.com/business/feed/
LiveLaw|law|https://www.livelaw.in/google_feeds.xml
TheStreet|markets|https://www.thestreet.com/.rss/full/
CFO Dive|business|https://www.cfodive.com/feeds/news/
Payments Dive|money|https://www.paymentsdive.com/feeds/news/
Banking Dive|money|https://www.bankingdive.com/feeds/news/
Retail Dive|business|https://www.retaildive.com/feeds/news/
Construction Dive|economy|https://www.constructiondive.com/feeds/news/
HR Dive|business|https://www.hrdive.com/feeds/news/
Marketing Dive|media|https://www.marketingdive.com/feeds/news/
Grocery Dive|supply|https://www.grocerydive.com/feeds/news/
ESG Dive|climate|https://www.esgdive.com/feeds/news/
Smart Cities Dive|economy|https://www.smartcitiesdive.com/feeds/news/
Waste Dive|climate|https://www.wastedive.com/feeds/news/
Forbes India|business|https://www.forbesindia.com/commonfeeds/v1/frb/rss/text.xml
Econbrowser|economy|https://econbrowser.com/feed
Campaign|media|https://www.campaignlive.com/rss/news
afaqs|media|https://www.afaqs.com/rss
Rigzone|energy|https://www.rigzone.com/news/rss/rigzone_latest.aspx
Energy Monitor|energy|https://www.energymonitor.ai/feed/
Mercom India|energy|https://www.mercomindia.com/feed/
ET EnergyWorld|energy|https://energy.economictimes.indiatimes.com/rss/topstories
ET Infra|supply|https://infra.economictimes.indiatimes.com/rss/topstories
The Verge|gadgets|https://www.theverge.com/rss/tech/index.xml
9to5Toys|gadgets|https://9to5toys.com/feed/
JOC|supply|https://www.joc.com/rss.xml
Android Central|gadgets|https://www.androidcentral.com/feeds/all
Gizbot|gadgets|https://www.gizbot.com/rss/gizbot-fb.xml
TechPowerUp|gadgets|https://www.techpowerup.com/rss/news
BGR|gadgets|https://bgr.com/feed/
Hackaday|tech|https://hackaday.com/blog/feed/
TechRepublic|tech|https://www.techrepublic.com/rssfeeds/articles/
Lifehacker|gadgets|https://lifehacker.com/feed/rss
The Stack|tech|https://www.thestack.technology/rss/
Computerworld|tech|https://www.computerworld.com/index.rss
Unite.AI|ai|https://www.unite.ai/feed/
Digital Journal|tech|https://www.digitaljournal.com/feed
VentureBeat|ai|https://feeds.feedburner.com/venturebeat/SZYF
MarkTechPost|ai|https://www.marktechpost.com/feed/
ITPro|tech|https://www.itpro.com/feeds/all
Ahead of AI|ai|https://magazine.sebastianraschka.com/feed
The Economic Times|startups|https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms
Logistics Management|supply|https://feeds.feedburner.com/logisticsmgmt/latest
Startup Daily|startups|https://www.startupdaily.net/feed/
Silicon Republic|tech|https://www.siliconrepublic.com/feed
Mistral AI|ai|https://mistral.ai/rss.xml
NewsBTC|crypto|https://www.newsbtc.com/feed/
Bitcoinist|crypto|https://bitcoinist.com/feed/
Finextra|startups|https://www.finextra.com/rss/headlines.aspx
U.Today|crypto|https://u.today/rss
Pulse 2.0|startups|https://pulse2.com/feed/
CryptoPotato|crypto|https://cryptopotato.com/feed/
Coinpedia|crypto|https://coinpedia.org/feed/
CoinJournal|crypto|https://coinjournal.net/feed/
The Defiant|crypto|https://thedefiant.io/feed
Finbold|crypto|https://finbold.com/feed/
Malwarebytes Labs|cyber|https://www.malwarebytes.com/blog/feed/index.xml
The Information|tech|https://www.theinformation.com/feed
Coinspeaker|crypto|https://www.coinspeaker.com/feed/
StartupTalky|startups|https://startuptalky.com/rss/
CryptoNews|crypto|https://cryptonews.com/news/feed/
TechCrunch|gadgets|https://techcrunch.com/category/hardware/feed/
Ars Technica|gadgets|https://arstechnica.com/gadgets/feed/
ET Auto|cars|https://auto.economictimes.indiatimes.com/rss/topstories
GBHackers|cyber|https://gbhackers.com/feed/
Autoweek|cars|https://www.autoweek.com/rss/all.xml/
Game Rant|gaming|https://gamerant.com/feed/
Dexerto|gaming|https://www.dexerto.com/feed/
TheGamer|gaming|https://www.thegamer.com/feed/
Esports Insider|gaming|https://esportsinsider.com/feed
Rushlane|cars|https://www.rushlane.com/feed
SpacePolicyOnline|space|https://spacepolicyonline.com/feed/
Space Explored|space|https://spaceexplored.com/feed/
Autocar Professional|cars|https://www.autocarpro.in/rssfeeds/all
Teslarati|space|https://www.teslarati.com/category/spacex/feed/
Dialogue Earth|climate|https://dialogue.earth/en/feed/
Medscape|health|https://www.medscape.com/cx/rssfeeds/2700.xml
Screen Rant|film|https://screenrant.com/feed/
ET HealthWorld|health|https://health.economictimes.indiatimes.com/rss/topstories
Uproxx|music|https://uproxx.com/music/feed/
Kirkus Reviews|books|https://www.kirkusreviews.com/feeds/rss/
Kerrang!|music|https://www.kerrang.com/feed.rss
The New Yorker|books|https://www.newyorker.com/feed/rss
Hyperallergic|design|https://hyperallergic.com/latest/rss/
Rolling Stone India|music|https://rollingstoneindia.com/feed/
History Today|history|https://www.historytoday.com/feed/rss.xml
Wallpaper*|design|https://www.wallpaper.com/feeds/all
It's Nice That|design|https://feeds2.feedburner.com/itsnicethat/SlXC
Koimoi|film|https://www.koimoi.com/feed/
Vogue India|style|https://www.vogue.in/feed/rss
Live from a Lounge|travel|https://livefromalounge.com/feed/
Afar|travel|https://www.afar.com/rss
Upworthy|good|https://www.upworthy.com/feeds/feed.rss
Times of India|sport|https://timesofindia.indiatimes.com/rssfeeds/4719148.cms
Times of India|cricket|https://timesofindia.indiatimes.com/rssfeeds/54829575.cms
Hindustan Times|sport|https://www.hindustantimes.com/feeds/rss/sports/rssfeed.xml
Sports Illustrated|sport|https://www.si.com/feed
India Today|sport|https://www.indiatoday.in/rss/1206550
NBC Sports|sport|https://www.nbcsports.com/index.atom
News18|cricket|https://www.news18.com/rss/cricket.xml
Football London|football|https://www.football.london/?service=rss
Football España|football|https://www.football-espana.net/feed
Cricket Addictor|cricket|https://cricketaddictor.com/feed/
Empire|film|https://rss.onebauer.media/api/feed-aggregator?hostname=https://www.empireonline.com
Bleacher Report|sport|https://feeds.bleacherreport.com/articles
Tennis Majors|tennis|https://www.tennismajors.com/feed
CricTracker|cricket|https://www.crictracker.com/feed/
Tennis365|tennis|https://www.tennis365.com/feed
Pro Football Network|nfl|https://www.profootballnetwork.com/feed/
Pro Football Focus|nfl|https://www.pff.com/feed
GPFans|f1|https://www.gpfans.com/en/rss.xml
Golf.com|golf|https://golf.com/feed/
Football Italia|football|https://www.football-italia.net/feed
Motorsport Week|f1|https://www.motorsportweek.com/feed/
Rugby World|rugby|https://www.rugbyworld.com/feed
Ubitennis|tennis|https://www.ubitennis.net/feed/
The 42|sport|https://www.the42.ie/feed/
Ruck|rugby|https://www.ruck.co.uk/feed/
BasketNews|basketball|https://basketnews.com/rss
The New Indian Express|bengaluru|https://www.newindianexpress.com/stories.rss?section=bengaluru
The New Indian Express|kerala|https://www.newindianexpress.com/stories.rss?section=kerala
The News Minute|bengaluru|https://www.thenewsminute.com/stories.rss?section=karnataka
Deccan Herald|bengaluru|https://www.deccanherald.com/stories.rss?section=bengaluru`;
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
