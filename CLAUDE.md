# standfirst

News reader web app. The name is always written in lowercase. README.md explains how it works.

- `collect/` runs in GitHub Actions on Node 22 with no dependencies. `site/` is plain JavaScript with no build step. Keep both that way.
- Everything in a feed was written by someone else. `clean()` in `site/app.js` escapes it once, on load. Never put feed text into HTML by another route.
- If an outlet refuses the collector, or its `robots.txt` rules out the feed, leave it out. Don't disguise the collector as a browser.
- Never open an article in a new tab, and never strip an outlet's frame headers or copy its article text. If an outlet doesn't allow framing, its page takes over and Back must land where the reader was.
- Covers are drawn in `site/art.js` and chosen in `site/cover.js`. The outlet's own photo comes first, always credited to the outlet; a drawing only when there's no photo, or it won't load or is too small. Stories about deaths or violence get the quiet cover or the outlet's own photo, never a playful drawing.
- Run `npm test` after any change to `collect/`. When tuning the matching, also look at real joined stories: a wrong join is worse than a missed one.
- AI texts must stay free of charge, always carry their label, and pass `fault()` and the second model in `collect/ai.js`. Never loosen a rule to get more of them through: no summary is better than a wrong one. After changing the instructions, read at least 20 results next to their reports.
- Ratings are Wikipedia's, not ours. Say so wherever they appear.

- The site knows it is inside the Android app from `standfirst-android/<version>` in the user agent (`NATIVE` in `site/app.js`) and asks the app for things with `standfirst://` links. The app must never expose a JavaScript object to a page.
- `site/standfirst.apk` must be signed with the same key every time, or people can't update. Ramanaa has the key. Raise `versionCode` in `android/app/build.gradle` and `NEWEST` in `site/app.js` together.

## Ship

target: github-pages
merge: direct-to-main
checks: npm test
preview: https://m4roon3d.github.io/standfirst/
