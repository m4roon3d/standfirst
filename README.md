# standfirst

A news reader. It checks the public feeds of about 700 outlets, groups reports of the same event into one story, and shows who carries it and how reliable they are.

**https://m4roon3d.github.io/standfirst/**

It starts with tech and crypto. Sixty-three more topics, in seven groups, can be turned on in the app, or opened to look inside without following them: from AI, startups and supply chain to Europe, energy and rugby, and the local news of sixteen places from Bengaluru to Toronto. Every outlet has its own page as well.

## How it works

There is no server. A GitHub Actions workflow (`.github/workflows/publish.yml`) runs every five minutes, or as close to that as GitHub manages:

1. `collect/collect.mjs` asks every feed for news, politely: it names itself, skips feeds that haven't changed, asks quiet feeds less often, and backs off from feeds that fail.
2. `collect/match.js` decides which reports are about the same event, by comparing the rarer words they share.
3. `collect/edition.js` picks the headline and summary for each story and ranks each topic. Stories that several trusted outlets carry come first. For Today, an outlet counts for half as much for every 12 hours since it wrote about a story, and a story that was at its height more than the topic's span ago (40 hours, 80 for slow topics) is left to the week, however late its last report came. A report with no date is dated when it is first seen and marked, so it can't make an older story look new.
4. `collect/docs.js` finds the filings, laws, court records, papers and wire reports that outlets link to, so a story can show them.
5. `collect/ai.js` adds a short summary to stories that two or more outlets carry (see below).
6. The result is written to `site/data/` and the `site/` folder is published to GitHub Pages.

The reports of the last seven and a half days are kept between runs in the Actions cache. If the cache is lost, the next run starts again: it reads every feed afresh and asks blogs for their older pages, so most of the week comes back.

`site/data/edition.json` lists the topics, and `site/data/sources.json` the outlets with their ratings; an open app fetches the outlets again only when their list changes. `site/data/index.json` holds both, for copies of the page from before the split. `site/data/search.json` is one short line for every story of the week in every topic, so a search doesn't load every topic: a story found there is loaded from its topic when it's opened. `site/data/<topic>.json` is today's edition plus what just came in. `site/data/week/<topic>.json` is the biggest stories of each of the last seven days, loaded only when someone picks a past day. `site/data/now.json` is what an open app asks for every minute. `site/data/breaking.json` is the last day's breaking news (see below).

## Breaking news alerts

`collect/breaking.js` calls a story breaking when at least four outlets, two of them rated reliable, report it within three hours of the first report (or six outlets of any rating but unreliable). Topics made of features, such as food or style, never count, and nor do questions and reviews. Each story is announced once, and `site/data/breaking.json` keeps the last day's. In the app a story like that carries a **Breaking** label for six hours.

Readers turn alerts on under Sources, for the topics they follow or for every topic.

- **In a browser:** the small Worker in `push/` sends a Web Push message with nothing in it to each browser that asked, and the service worker (`site/sw.js`) then reads `breaking.json` itself and shows the story. So no headline and nothing about the reader passes through the Worker, only the push address the browser gave and the topics wanted. It makes its own signing key, keeps the list in a Durable Object on Cloudflare's free plan, and looks for news every two minutes. `.github/workflows/timer.yml` puts it on Cloudflare with the same token as the others. Where push isn't available, an open tab checks every two minutes instead.
- **In the Android app:** from version 2 the app reads `breaking.json` itself about every fifteen minutes (`android/.../Alerts.java`) and asks Android once for permission to notify.

## Local news

The Local tab shows the news of the place the reader is in. The local topics are made like any other, from the city and state feeds of local and national outlets (`GROUPS.Local` and `LOCAL` in `collect/feeds.js`), and national news that names the city joins them. `LOCAL` gives the places on the map each one covers, and `data/index.json` carries them.

The page asks the browser roughly where it is, finds the nearest of those places itself, and keeps only that place's name. The position is never stored or sent anywhere. Anyone can choose a place instead, on the tab or in Settings. In the Android app, finding the place needs version 3, which lets the app's own page, and nothing else, ask Android for a rough location.

To add a place: a topic in `GROUPS.Local`, its points in `LOCAL`, at least three feeds checked with `tools/feeds.mjs`, a line in `CLAIMS` in `collect/edition.js`, and a cover in `SHOW` in `site/app.js`.

## Reading an article

Nothing opens a new tab. Outlets whose servers allow it (`collect/frames.js`, checked weekly by `tools/frames.mjs`) are read inside the app. The others take over the page, and Back returns to the same story at the same place. A story only one outlet has goes straight to its article.

`site/` is plain HTML, CSS and JavaScript with no build step. What a reader chooses or saves stays in their browser. The two typefaces, Newsreader and Schibsted Grotesk (SIL Open Font License), are served from `site/fonts/`, so the first page needs no other site.

## Summaries written by AI

They run on free allowances only. With the `GEMINI_API_KEY` secret set (a key from Google AI Studio for a project with no billing), Gemini's free tier writes first (`collect/gemini.js`): the newest stable Flash-Lite writes and the newest stable Flash checks, both looked up from Google's list once a day, with requests spaced to stay under its per-minute limits. When Google refuses because a limit is reached, the work goes to Cloudflare for twenty minutes. Free-tier requests may be used by Google to improve its products; they carry only the outlets' public headlines and feed summaries.

Cloudflare's part runs on the free daily allowance of Cloudflare Workers AI, through the small Worker in `ai/`. On Cloudflare's free plan nothing can be charged: once the 10,000 units of a day are used, requests are refused. In practice that lasts about 24 hours, not until midnight UTC as Cloudflare's pages say, so the collector counts the last 24 hours, stops at 9,000 and spends at most about 1,200 an hour. After a refusal it waits twenty minutes and asks again.

- Gemma 4 26B writes a summary and, where the reports show it, why the story matters. It sees only the outlets' headlines and feed summaries, never the articles.
- Plain rules in `collect/ai.js` then throw out anything with a number or name the reports don't have, anything copied, and empty phrases.
- gpt-oss-120b checks what is left against the reports, line by line. What fails gets one more try, and is then left out.
- A story is written again when it reaches 4, 8 and 16 outlets, or when it moves on to another headline. Today's stories come first, and older days are filled in with what is left.
- Without the key, or when the allowance is used up, stories open with an outlet's own summary, as they did before.

The same way, with the same plain rules and a second model's check, `collect/extras.js` writes three more:

- **How the coverage differs**, for stories four or more outlets carry: what each puts first and which facts only some report.
- **The morning brief**, once a day from six in the morning India time, for each topic with enough stories: a short paragraph for each of the main ones. The page reads it aloud with the phone's own voice where the browser has one.
- **Odd reports**: reports grouped into a story that both models say are about another event become stories of their own. Never more than a third of a story, and never the report its headline comes from.

It also marks which stories are real developments, for watches (below). The texts are always labelled, and can be turned off on any story or under Sources. `.github/workflows/timer.yml` puts both Workers on Cloudflare; run it again after changing `TIMER_TOKEN`, because the AI Worker's key follows from it.

## Ask the news and watches

**Ask:** a question ending in a question mark, or the Ask button under a search, goes to the small Worker in `ask/`. It finds at most twelve stories in `data/search.json`, has Gemini answer only from them, and returns the answer only if it passes `fault()` and a second model's check; otherwise the reader gets the stories. It answers only standfirst's own page, 20 questions a day from one address and 300 in all, and keeps neither question nor answer. `.github/workflows/timer.yml` deploys it with the Gemini key as its secret.

**Watches:** a reader can watch up to ten words or names from Search. Only stories the AI marked as real developments count. The list stays in the browser; an open page looks every half hour, and with alerts on in a browser the alerts Worker in `push/` looks too and sends an empty push, as for breaking news. The Android app shows watches while it's open.

## Working on it

```
npm test                                          # parser, editions, story matching, the rules for AI texts, breaking news and alerts
node collect/collect.mjs state.json site/data     # collect real stories (add SHOW=1 to print them)
python3 -m http.server -d site 8000               # then open http://localhost:8000
```

- **Add an outlet:** one line in `OUTLETS` and at least one in `FEEDS`, in `collect/feeds.js`. Check first that the site's `robots.txt` lets readers have the feed: `node tools/feeds.mjs candidates.txt` checks a list of them (outlet | site | kind | topic | address) for robots rules, answers and freshness, and with no list it checks every feed already in.
- **Add a topic:** `GROUPS` in `collect/feeds.js`, at least three feeds, and a cover in `SHOW` in `site/app.js`.
- **Tune the matching:** `node tests/match.test.mjs --tune -v`, which uses the labelled headlines in `tests/headlines.tsv`.
- **Refresh the ratings:** `node tools/ratings.mjs`. `.github/workflows/ratings.yml` does this every Monday and commits what changed.

Scheduled runs start from the repo's default branch but always check out and publish `main`.

GitHub pauses scheduled workflows after 60 days without a commit. If stories stop updating, open Actions and turn the workflow back on.

## Credits

Reliability ratings come from lists kept by Wikipedia's editors: [perennial sources](https://en.wikipedia.org/wiki/Wikipedia:Reliable_sources/Perennial_sources), the [reviewers' source guide](https://en.wikipedia.org/wiki/Wikipedia:NPPSG), and the video games, film and albums projects. They are read from the machine-readable copies kept for [Cite Unseen](https://meta.wikimedia.org/wiki/Cite_Unseen), CC BY-SA. Headlines, summaries and photos belong to the outlets, and every story links to the original.

## Pulling down

On every screen, pulling down asks the site for a newer edition and brings it in. It can't make the collector run sooner: that happens every five minutes, started by GitHub's timer or by the Cloudflare one in `timer/`. On the flip view it works from the first page, because pulling down further in turns back a page.

## The Android app

`android/` is a small shell around this same site, so changes to the site reach the app without a new version. Its own part is the article reader: a second web view on top, which can show every outlet, including those that don't allow frames. `android/README.md` says how to build and sign it. The finished file is `site/standfirst.apk`.
