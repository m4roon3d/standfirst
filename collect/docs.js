/* Spots links to the thing a report is about: filings, laws, court records, research papers, official statements.
   Also spots links to the newswires, which have no public feeds of their own. */
const D=[
[/(^|\.)sec\.gov$/,'US SEC'],[/(^|\.)cftc\.gov$/,'US CFTC'],[/(^|\.)justice\.gov$/,'US Justice Department'],[/(^|\.)treasury\.gov$/,'US Treasury'],[/(^|\.)federalreserve\.gov$/,'US Federal Reserve'],[/(^|\.)occ\.gov$/,'US OCC'],[/(^|\.)irs\.gov$/,'US tax office'],[/(^|\.)ftc\.gov$/,'US FTC'],[/(^|\.)fcc\.gov$/,'US FCC'],[/(^|\.)fda\.gov$/,'US FDA'],[/(^|\.)cdc\.gov$/,'US CDC'],[/(^|\.)cisa\.gov$/,'CISA'],[/(^|\.)nist\.gov$/,'US NIST'],[/(^|\.)nasa\.gov$/,'NASA'],[/(^|\.)noaa\.gov$/,'NOAA'],[/(^|\.)gao\.gov$/,'US GAO'],[/(^|\.)bls\.gov$/,'US labour statistics'],[/(^|\.)whitehouse\.gov$/,'White House'],
[/(^|\.)(congress|house|senate)\.gov$/,'US Congress'],[/(^|\.)(govinfo|regulations)\.gov$/,'US government record'],[/(^|\.)federalregister\.gov$/,'US Federal Register'],[/(^|\.)(supremecourt|uscourts)\.gov$/,'US courts'],[/(^|\.)courtlistener\.com$/,'Court records'],[/(^|\.)documentcloud\.org$/,'Original document'],
[/(^|\.)(pmc|pubmed)\.ncbi\.nlm\.nih\.gov$|(^|\.)(arxiv\.org|biorxiv\.org|medrxiv\.org|doi\.org|cell\.com|nejm\.org|thelancet\.com|bmj\.com|jamanetwork\.com|pnas\.org|iopscience\.iop\.org)$/,'Research paper'],[/(^|\.)nature\.com$/,'Research paper',/^\/articles\/s\d/],[/(^|\.)science\.org$/,'Research paper',/^\/doi\//],
[/(^|\.)ecb\.europa\.eu$/,'European Central Bank'],[/(^|\.)esma\.europa\.eu$/,'ESMA'],[/(^|\.)europa\.eu$/,'European Union'],[/(^|\.)bankofengland\.co\.uk$/,'Bank of England'],[/(^|\.)fca\.org\.uk$/,'UK FCA'],[/(^|\.)parliament\.uk$/,'UK Parliament'],[/(^|\.)legislation\.gov\.uk$/,'UK law'],[/(^|\.)gov\.uk$/,'UK government'],
[/(^|\.)rbi\.org\.in$/,'Reserve Bank of India'],[/(^|\.)sebi\.gov\.in$/,'SEBI'],[/(^|\.)(gov|nic)\.in$/,'Government of India'],[/(^|\.)rechtspraak\.nl$/,'Dutch courts'],
[/(^|\.)who\.int$/,'WHO'],[/(^|\.)esa\.int$/,'ESA'],[/(^|\.)bis\.org$/,'BIS'],[/(^|\.)imf\.org$/,'IMF'],[/(^|\.)worldbank\.org$/,'World Bank'],[/(^|\.)un\.org$/,'United Nations'],[/(^|\.)unfccc\.int$/,'UN climate body'],
[/\.gov$/,'US government'],[/\.gov\.[a-z]{2}$|\.go(uv|b)\.[a-z]{2}$|\.go\.(jp|kr)$/,'Government site']];
const W=[[/(^|\.)reuters\.com$/,'Reuters',/^\/[a-z-]+\/.{25,}/],[/(^|\.)apnews\.com$/,'AP',/^\/article\/./],[/(^|\.)bloomberg\.com$/,'Bloomberg',/^\/(news|graphics|opinion)\/.+/]];
const say=(L,u)=>{const h=u.hostname.replace(/^www\./,'');for(const[re,n,path]of L)if(re.test(h))return!path||path.test(u.pathname)?n:'';return''};
/* html: a report's own text. own: the report's address, so an outlet's links to itself don't count */
export function links(html,own){const docs=[],cites=[],seen=new Set;let home='';try{home=new URL(own).hostname.split('.').slice(-2).join('.')}catch{}
  for(const m of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(?:"([^"]+)"|'([^']+)')/gi)){let u;try{u=new URL((m[1]||m[2]).replace(/&amp;/g,'&').trim())}catch{continue}
    if(!/^https?:$/.test(u.protocol)||u.hostname.endsWith(home)||u.username)continue;u.protocol='https:';u.hash='';for(const k of[...u.searchParams.keys()])if(/^(utm_|ref$|ref_|source$)/i.test(k))u.searchParams.delete(k);
    /* front pages, sign-up pages and pictures are not documents */
    const p=u.pathname.replace(/\/$/,'');if(p.length<6||/\.(jpe?g|png|gif|webp|mp4)$/i.test(p)||/\/(subscribe|newsletter|about|contact|privacy|images?|gallery|multimedia)(\/|$)/i.test(p)||seen.has(u.href)||u.href.length>400)continue;seen.add(u.href);
    const d=say(D,u);if(d){if(docs.length<4)docs.push([u.href,d]);continue}const w=say(W,u);if(w&&cites.length<3)cites.push([u.href,w])}
  return{docs,cites}}
