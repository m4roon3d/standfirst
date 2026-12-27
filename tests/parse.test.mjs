import assert from'node:assert/strict';import{parse,blurb,clean}from'../collect/parse.js';
const now=Date.parse('2026-12-25T12:00Z');
const rss=`<?xml version="1.0"?><rss xmlns:media="x"><channel><title>Feed</title><item><title><![CDATA[Bitcoin &amp; ether rise as traders return]]></title><link>https://a.com/x?utm_source=rss&amp;id=4#top</link><pubDate>Fri, 25 Dec 2026 06:17:18 EST</pubDate><description><![CDATA[<p>Prices rose on Friday after a quiet week. Traders pointed to thin holiday volumes and the truce.</p><script>alert(1)</script><p>The post Bitcoin appeared first on A.</p>]]></description><media:thumbnail url="https://a.com/s.jpg" width="144"/><media:content url="https://a.com/b.jpg" medium="image" width="1200"/></item>
<item><title>Short</title><link>https://a.com/2</link></item>
<item><title>A story with an escaped &lt;b&gt;title&lt;/b&gt; &amp;amp; more</title><guid>https://a.com/3</guid><description>&lt;img src="https://a.com/c.jpg" width="600"&gt;&lt;p&gt;Escaped markup must come out as plain words, not tags, in every single case.&lt;/p&gt;</description></item></channel></rss>`;
const a=parse(rss,'https://a.com/feed',now);
assert.equal(a.length,2);assert.equal(a[0].title,'Bitcoin & ether rise as traders return');assert.equal(a[0].url,'https://a.com/x?id=4');assert.equal(a[0].img,'https://a.com/b.jpg');
assert.equal(new Date(a[0].at).toISOString(),'2026-12-25T11:17:18.000Z');assert.equal(a[0].blurb,'Prices rose on Friday after a quiet week. Traders pointed to thin holiday volumes and the truce.');
assert.equal(a[1].title,'A story with an escaped title & more');assert.equal(a[1].img,'https://a.com/c.jpg');assert.ok(!/[<>]/.test(a[1].blurb));assert.equal(a[1].at,now);
const atom=`<feed xmlns="http://www.w3.org/2005/Atom"><entry><title type="html">Meta&#8217;s glasses are banned in the Netherlands</title><link rel="alternate" type="text/html" href="https://v.com/a"/><published>2026-12-24T17:00:00-05:00</published><summary type="html">&lt;p&gt;A Dutch court ruled on Thursday that sales must stop at once, citing privacy.&lt;/p&gt;</summary></entry></feed>`;
const b=parse(atom,'https://v.com/f',now);assert.equal(b[0].title,'Meta’s glasses are banned in the Netherlands');assert.equal(b[0].url,'https://v.com/a');assert.match(b[0].blurb,/^A Dutch court/);
assert.equal(clean('javascript:alert(1)','https://a.com'),'');assert.ok(blurb('x '.repeat(400),'t').length<=232);assert.equal(clean('https://a.com/x?adt_ei={{ subscriber.email_address }}&id=4','https://a.com'),'https://a.com/x?id=4');
assert.equal(blurb('DUTCH-META/GLASSES (PIX):Meta smart glasses could face a ban','Meta smart glasses could face a ban'),'');
assert.equal(a[1].at,now);assert.equal(a[1].nd,1,'a report without a date is marked');assert(!a[0].nd);
console.log('parse ok');
