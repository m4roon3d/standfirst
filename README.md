# standfirst

A news reader. It checks the public feeds of about 285 outlets, groups reports of the same event into one story, and shows who carries it and how reliable they are.

**https://m4roon3d.github.io/standfirst/**

It starts with tech and crypto. Twenty-nine more topics can be turned on in the app, from AI and supply chain to cricket and Bengaluru.

## How it works

There is no server. A GitHub Actions workflow (`.github/workflows/publish.yml`) runs every five minutes, or as close to that as GitHub manages:

1. `collect/collect.mjs` asks every feed for news, politely: it names itself, skips feeds that haven't changed, asks quiet feeds less often, and backs off from feeds that fail.
2. `collect/match.js` decides which reports are about the same event, by comparing the rarer words they share.
3. `collect/edition.js` picks the headline and summary for each story and ranks each topic. Stories that several trusted outlets carry come first.
4. `collect/docs.js` finds the filings, laws, court records, papers and wire reports that outlets link to, so a story can show them.
5. `collect/ai.js` adds a short summary to stories that two or more outlets carry (see below).
6. The result is written to `site/data/` and the `site/` folder is published to GitHub Pages.

The reports of the last seven and a half days are kept between runs in the Actions cache. If the cache is lost, the next run starts again: it reads every feed afresh and asks blogs for their older pages, so most of the week comes back.

`site/data/<topic>.json` is today's edition plus what just came in. `site/data/week/<topic>.json` is the biggest stories of each of the last seven days, loaded only when someone picks a past day. `site/data/now.json` is what an open app asks for every minute.

## Reading an article

Nothing opens a new tab. Outlets whose servers allow it (`collect/frames.js`, checked weekly by `tools/frames.mjs`) are read inside the app. The others take over the page, and Back returns to the same story at the same place. A story only one outlet has goes straight to its article.

`site/` is plain HTML, CSS and JavaScript with no build step. What a reader chooses or saves stays in their browser.

## Summaries written by AI

They run on the free daily allowance of Cloudflare Workers AI, through the small Worker in `ai/`. On Cloudflare's free plan nothing can be charged: once the 10,000 units of a day are used, requests are refused. In practice that lasts about 24 hours, not until midnight UTC as Cloudflare's pages say, so the collector counts the last 24 hours, stops at 9,000 and spends at most about 1,200 an hour. After a refusal it waits twenty minutes and asks again.

- Gemma 4 26B writes a summary and, where the reports show it, why the story matters. It sees only the outlets' headlines and feed summaries, never the articles.
- Plain rules in `collect/ai.js` then throw out anything with a number or name the reports don't have, anything copied, and empty phrases.
- gpt-oss-120b checks what is left against the reports, line by line. What fails gets one more try, and is then left out.
- A story is written again when it reaches 4, 8 and 16 outlets, or when it moves on to another headline. Today's stories come first, and older days are filled in with what is left.
- Without the key, or when the allowance is used up, stories open with an outlet's own summary, as they did before.

The texts are always labelled, and can be turned off on any story or under Sources. `.github/workflows/timer.yml` puts both Workers on Cloudflare; run it again after changing `TIMER_TOKEN`, because the AI Worker's key follows from it.

## Working on it

```
npm test                                          # parser, editions, story matching and the rules for AI texts
node collect/collect.mjs state.json site/data     # collect real stories (add SHOW=1 to print them)
python3 -m http.server -d site 8000               # then open http://localhost:8000
```

- **Add an outlet:** one line in `OUTLETS` and at least one in `FEEDS`, in `collect/feeds.js`. Check first that the site's `robots.txt` lets readers have the feed.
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
