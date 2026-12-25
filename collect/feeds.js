/* Where stories come from. One line per feed: outlet | topic | feed address.
   Outlets are listed once in OUTLETS: site, kind (g general press, s specialist, o official) and p if it usually asks for a subscription.
   Adding a topic: add it to TOPICS, then give it at least three feeds. */
export const TOPICS={tech:'Tech',crypto:'Crypto',science:'Science',supply:'Supply chain',india:'India',world:'World',business:'Business',climate:'Climate',health:'Health',gaming:'Gaming',photo:'Photography',film:'Film and TV',sport:'Sport'};
const O=`BBC|bbc.com|g
The Guardian|theguardian.com|g
Al Jazeera|aljazeera.com|g
NPR|npr.org|g
CBS News|cbsnews.com|g
New York Times|nytimes.com|g|p
Wall Street Journal|wsj.com|g|p
Financial Times|ft.com|g|p
CNBC|cnbc.com|g
The Hill|thehill.com|g
DW|dw.com|g
France 24|france24.com|g
The Verge|theverge.com|s
Ars Technica|arstechnica.com|s
Wired|wired.com|s|p
TechCrunch|techcrunch.com|s
Engadget|engadget.com|s
The Register|theregister.com|s
Gizmodo|gizmodo.com|s
MIT Technology Review|technologyreview.com|s|p
404 Media|404media.co|s
9to5Mac|9to5mac.com|s
MacRumors|macrumors.com|s
Digital Trends|digitaltrends.com|s
BleepingComputer|bleepingcomputer.com|s
The Hacker News|thehackernews.com|s
Krebs on Security|krebsonsecurity.com|s
CyberScoop|cyberscoop.com|s
SiliconANGLE|siliconangle.com|s
Rest of World|restofworld.org|s
OpenAI|openai.com|o
Google|blog.google|o
Apple|apple.com|o
CISA|cisa.gov|o
CoinDesk|coindesk.com|s
Cointelegraph|cointelegraph.com|s
The Block|theblock.co|s
Decrypt|decrypt.co|s
crypto.news|crypto.news|s
Protos|protos.com|s
Unchained|unchainedcrypto.com|s
Bitcoin Magazine|bitcoinmagazine.com|s
US SEC|sec.gov|o
US Federal Reserve|federalreserve.gov|o
NASA|nasa.gov|o
Space.com|space.com|s
Spaceflight Now|spaceflightnow.com|s
Universe Today|universetoday.com|s
Phys.org|phys.org|s
Quanta Magazine|quantamagazine.org|s
Nature|nature.com|s
FreightWaves|freightwaves.com|s
Supply Chain Dive|supplychaindive.com|s
The Loadstar|theloadstar.com|s
gCaptain|gcaptain.com|s
YourStory|yourstory.com|s
Inc42|inc42.com|s
The Hindu|thehindu.com|g
Livemint|livemint.com|g
Carbon Brief|carbonbrief.org|s
Inside Climate News|insideclimatenews.org|s
STAT|statnews.com|s
WHO|who.int|o
Eurogamer|eurogamer.net|s
Polygon|polygon.com|s
PC Gamer|pcgamer.com|s
PetaPixel|petapixel.com|s
Digital Camera World|digitalcameraworld.com|s
Variety|variety.com|s
The Hollywood Reporter|hollywoodreporter.com|s
Deadline|deadline.com|s
ESPNcricinfo|espncricinfo.com|s`;
export const OUTLETS=Object.fromEntries(O.split('\n').map(l=>{const[n,site,k,p]=l.split('|');return[n,{n,site,k,p:!!p}]}));
const F=`BBC|tech|https://feeds.bbci.co.uk/news/technology/rss.xml
The Guardian|tech|https://www.theguardian.com/technology/rss
NPR|tech|https://feeds.npr.org/1019/rss.xml
CBS News|tech|https://www.cbsnews.com/latest/rss/technology
New York Times|tech|https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml
Wall Street Journal|tech|https://feeds.content.dowjones.io/public/rss/RSSWSJD
Financial Times|tech|https://www.ft.com/technology?format=rss
CNBC|tech|https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=19854910
The Hill|tech|https://thehill.com/policy/technology/feed/
The Verge|tech|https://www.theverge.com/rss/index.xml
Ars Technica|tech|https://feeds.arstechnica.com/arstechnica/index
Wired|tech|https://www.wired.com/feed/rss
TechCrunch|tech|https://techcrunch.com/feed/
Engadget|tech|https://www.engadget.com/rss.xml
The Register|tech|https://www.theregister.com/headlines.atom
Gizmodo|tech|https://gizmodo.com/feed
MIT Technology Review|tech|https://www.technologyreview.com/feed/
404 Media|tech|https://www.404media.co/rss/
9to5Mac|tech|https://9to5mac.com/feed/
MacRumors|tech|https://feeds.macrumors.com/MacRumors-All
Digital Trends|tech|https://www.digitaltrends.com/feed/
BleepingComputer|tech|https://www.bleepingcomputer.com/feed/
The Hacker News|tech|https://feeds.feedburner.com/TheHackersNews
Krebs on Security|tech|https://krebsonsecurity.com/feed/
CyberScoop|tech|https://cyberscoop.com/feed/
SiliconANGLE|tech|https://siliconangle.com/feed/
Rest of World|tech|https://restofworld.org/feed/latest
OpenAI|tech|https://openai.com/news/rss.xml
Google|tech|https://blog.google/rss/
Apple|tech|https://www.apple.com/newsroom/rss-feed.rss
CISA|tech|https://www.cisa.gov/cybersecurity-advisories/all.xml
CoinDesk|crypto|https://www.coindesk.com/arc/outboundfeeds/rss/
Cointelegraph|crypto|https://cointelegraph.com/rss
The Block|crypto|https://www.theblock.co/rss.xml
Decrypt|crypto|https://decrypt.co/feed
crypto.news|crypto|https://crypto.news/feed/
Protos|crypto|https://protos.com/feed/
Unchained|crypto|https://unchainedcrypto.com/feed/
Bitcoin Magazine|crypto|https://bitcoinmagazine.com/feed
The Guardian|crypto|https://www.theguardian.com/technology/cryptocurrencies/rss
Financial Times|crypto|https://www.ft.com/cryptofinance?format=rss
US SEC|crypto|https://www.sec.gov/news/pressreleases.rss
US Federal Reserve|crypto|https://www.federalreserve.gov/feeds/press_all.xml
BBC|science|https://feeds.bbci.co.uk/news/science_and_environment/rss.xml
The Guardian|science|https://www.theguardian.com/science/rss
New York Times|science|https://rss.nytimes.com/services/xml/rss/nyt/Science.xml
NASA|science|https://www.nasa.gov/feed/
Space.com|science|https://www.space.com/feeds/all
Spaceflight Now|science|https://spaceflightnow.com/feed/
Universe Today|science|https://www.universetoday.com/feed/
Phys.org|science|https://phys.org/rss-feed/
Quanta Magazine|science|https://www.quantamagazine.org/feed/
Nature|science|https://www.nature.com/nature.rss
FreightWaves|supply|https://www.freightwaves.com/feed
Supply Chain Dive|supply|https://www.supplychaindive.com/feeds/news/
The Loadstar|supply|https://theloadstar.com/feed/
gCaptain|supply|https://gcaptain.com/feed/
YourStory|india|https://yourstory.com/feed
Inc42|india|https://inc42.com/feed/
The Hindu|india|https://www.thehindu.com/sci-tech/technology/feeder/default.rss
Livemint|india|https://www.livemint.com/rss/technology
BBC|india|https://feeds.bbci.co.uk/news/world/asia/india/rss.xml
BBC|world|https://feeds.bbci.co.uk/news/world/rss.xml
The Guardian|world|https://www.theguardian.com/world/rss
Al Jazeera|world|https://www.aljazeera.com/xml/rss/all.xml
NPR|world|https://feeds.npr.org/1004/rss.xml
New York Times|world|https://rss.nytimes.com/services/xml/rss/nyt/World.xml
DW|world|https://rss.dw.com/rdf/rss-en-world
France 24|world|https://www.france24.com/en/rss
BBC|business|https://feeds.bbci.co.uk/news/business/rss.xml
The Guardian|business|https://www.theguardian.com/business/rss
CNBC|business|https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10001147
NPR|business|https://feeds.npr.org/1006/rss.xml
New York Times|business|https://rss.nytimes.com/services/xml/rss/nyt/Business.xml
The Guardian|climate|https://www.theguardian.com/environment/climate-crisis/rss
Carbon Brief|climate|https://www.carbonbrief.org/feed/
Inside Climate News|climate|https://insideclimatenews.org/feed/
New York Times|climate|https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml
BBC|health|https://feeds.bbci.co.uk/news/health/rss.xml
NPR|health|https://feeds.npr.org/1128/rss.xml
STAT|health|https://www.statnews.com/feed/
WHO|health|https://www.who.int/rss-feeds/news-english.xml
Eurogamer|gaming|https://www.eurogamer.net/feed
Polygon|gaming|https://www.polygon.com/feed/
PC Gamer|gaming|https://www.pcgamer.com/rss/
The Guardian|gaming|https://www.theguardian.com/games/rss
PetaPixel|photo|https://petapixel.com/feed/
Digital Camera World|photo|https://www.digitalcameraworld.com/feeds/all
The Guardian|photo|https://www.theguardian.com/artanddesign/photography/rss
Variety|film|https://variety.com/feed/
The Hollywood Reporter|film|https://www.hollywoodreporter.com/feed/
Deadline|film|https://deadline.com/feed/
The Guardian|film|https://www.theguardian.com/film/rss
BBC|sport|https://feeds.bbci.co.uk/sport/rss.xml
ESPNcricinfo|sport|https://www.espncricinfo.com/rss/content/story/feeds/0.xml
The Guardian|sport|https://www.theguardian.com/uk/sport/rss`;
export const FEEDS=F.split('\n').map(l=>{const[n,t,...u]=l.split('|');return{n,t,u:u.join('|')}});
/* Narrower labels inside a topic, first match wins. */
export const SUBS={
tech:[['Security',/\b(hack\w*|breach\w*|malware|ransomware|zero[- ]day|vulnerab\w+|exploit\w*|phishing|cyber\w*|spyware|patch(?:es|ed)?)\b/i],['Chips',/\b(chips?|chipmak\w+|semiconductor\w*|nvidia|tsmc|intel|amd|gpus?|arm|sk hynix|foundry)\b/i],['AI',/\b(ai|a\.i\.|artificial intelligence|openai|chatgpt|anthropic|claude|gemini|llms?|deepmind|copilot|superintelligence|data cent(?:er|re)s?)\b/i],['Cars',/\b(tesla|waymo|robotaxis?|evs?|electric (?:car|vehicle)s?|self-driving|autonomous|cybercab|rivian|byd)\b/i],['Social',/\b(tiktok|instagram|facebook|whatsapp|youtube|reddit|threads|bluesky|snapchat|social media|x (?:lets|opens|will|adds|is))\b/i],['Policy',/\b(antitrust|lawsuit|sues?|court|judge|regulat\w+|senate|congress|eu|commission|ban(?:s|ned)?|fine[ds]?|law)\b/i],['Gadgets',/\b(iphones?|ipads?|macs?|macbook|android|pixel|galaxy|samsung|smart ?glasses|headphones|watch|laptops?|tablets?|consoles?|headset)\b/i],['Business',/\b(ipo|acqui\w+|layoffs?|raises?|funding|startup\w*|shares|revenue|earnings|deal)\b/i]],
crypto:[['Security',/\b(hack\w*|exploit\w*|stolen|theft|thefts|drain\w*|phishing|breach|scam\w*|ponzi|fraud)\b/i],['Stablecoins',/\b(stablecoins?|tether|usdt|usdc|circle|genius act)\b/i],['Policy',/\b(sec|cftc|treasury|senate|congress|lawmakers|regulat\w+|laws?|bill|court|judge|sues?|tax\w*|ban(?:s|ned)?|sanction\w*)\b/i],['Ethereum',/\b(ethereum|ether|eth|vitalik|layer[- ]2)\b/i],['Exchanges',/\b(coinbase|binance|kraken|gemini|exchange|robinhood|sberbank|bybit|okx)\b/i],['Markets',/\b(bitcoin|btc|price|rally|etfs?|options|liquidat\w+|xrp|solana|market)\b/i]],
science:[['Space',/\b(nasa|spacex|rocket|orbit\w*|moon|lunar|mars|galax\w+|telescope|astronaut\w*|spacewalk|asteroid|satellite\w*|planet\w*|black hole|iss|star)\b/i],['Life',/\b(species|animal\w*|bird\w*|dna|gene\w*|cells?|evolution|fossil\w*|dinosaur\w*|plants?|brain)\b/i],['Physics',/\b(quantum|particle\w*|physic\w+|superconduct\w+|fusion|cern|math\w*)\b/i]],
supply:[['Rail',/\b(rail\w*|locomotive|intermodal)\b/i],['Shipping',/\b(port|ports|vessel\w*|container\w*|maersk|msc|ocean|ship\w*|canal|suez|red sea)\b/i],['Trucking',/\b(truck\w*|carriers?|driver\w*|fmcsa|spot rates?|brokers?)\b/i],['Warehousing',/\b(warehous\w*|fulfil\w*|distribution|parcels?|last[- ]mile|ups|fedex)\b/i],['Trade',/\b(tariff\w*|customs|import\w*|export\w*|trade)\b/i]],
india:[['Startups',/\b(startup\w*|raises?|funding|seed|series [a-e]|ipo|unicorn|founder)\b/i],['Space',/\b(isro|gaganyaan|chandrayaan|satellite|rocket)\b/i],['Gadgets',/\b(phones?|smartphone\w*|launch(?:es|ed)?|iphone|oneplus|xiaomi|samsung)\b/i],['AI',/\b(ai|sarvam|openai|artificial intelligence)\b/i]]};
/* Not news: shopping, puzzles, quizzes, podcasts, round-ups, adverts. */
export const NOISE=/\b(deals?\b(?=.*(?:\$|£|€|%|off|amazon|best|today|save))|coupons?|promo codes?|\d+% off|save (?:up to )?[$£€]|lowest price|never been (?:lower|cheaper)|gift (?:guide|ideas)|wordle|connections (?:hint|answer)s?|crossword|quordle|quiz|horoscope|how to watch|where to watch|live ?stream(?:ing)?|sponsored|advertorial|press release|presale|price prediction|podcast|newsletter|morning minute|photos? of the (?:day|week)|in pictures|best of 20\d\d|weekly round-?up|what happened in crypto today|letters?:|top \d+ (?:gifts|deals))\b|^(?:opinion|apod|watch|photos?|video|live(?: updates?)?)\b\s*[|:]|\. And, /i;
/* Fine to show when others report it too, but not worth a page on its own. */
export const SOFT=/\b(how to|ways? (?:to|you)|things (?:to|you)|tips|review|hands[- ]on|should you|guide|explained|ranked|favou?rites?|my|i|i'm|i’ve|rumou?rs?|leak(?:s|ed)?|hints?|best|worst|here'?s|here’s|what to (?:know|expect)|why (?:is|you|your|i)|easter egg|trailer|recap|preview|predictions?|unboxing|app turns|gets a|year in|the year|top \d+|biggest .* (?:of|this) (?:the )?year|questions this year)\b|^\d+ (?:[\w-]+ ){0,4}(?:stories|things|ways|films|movies|shows|games|photos|projects|reasons|gadgets|apps|moments|highlights|cameras)\b|^(?:why|how|what|who|is|are|can|could|will|does)\b|\?$/i;
