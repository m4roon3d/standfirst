# standfirst

News reader web app. The name is always written in lowercase. README.md explains how it works.

- `collect/` runs in GitHub Actions on Node 22 with no dependencies. `site/` is plain JavaScript with no build step. Keep both that way.
- Everything in a feed was written by someone else. `clean()` in `site/app.js` escapes it once, on load. Never put feed text into HTML by another route.
- If an outlet refuses the collector, or its `robots.txt` rules out the feed, leave it out. Don't disguise the collector as a browser.
- Never open an article in a new tab, and never strip an outlet's frame headers or copy its article text. If an outlet doesn't allow framing, its page takes over and Back must land where the reader was.
- Covers are drawn in `site/art.js` and chosen in `site/cover.js`. Stories about deaths or violence get the quiet cover or the outlet's own photo, never a playful drawing.
- Run `npm test` after any change to `collect/`. When tuning the matching, also look at real joined stories: a wrong join is worse than a missed one.
- Ratings are Wikipedia's, not ours. Say so wherever they appear.

## Ship

target: github-pages
merge: direct-to-main
checks: npm test
preview: https://m4roon3d.github.io/standfirst/
