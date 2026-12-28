# standfirst for Android

Two web views and a little Java, with no libraries. The first shows the site. The second opens on top of it for an article and is thrown away when the article is closed. From version 2, `Alerts.java` shows breaking news alerts: when the page turns them on, it reads the site's `data/breaking.json` about every fifteen minutes. From version 3, the site's own page may ask for the phone's rough location, for the Local tab, and Android asks the reader once.

## Building

GitHub builds an unsigned app whenever `android/` changes (Actions → **Build the Android app** → the `standfirst-unsigned` file). To build it yourself: `gradle -p android assembleRelease` with Gradle 8.13 and JDK 17.

## Releasing a new version

1. Raise `versionCode` and `versionName` in `app/build.gradle`.
2. Build it, then sign it with the standfirst key:
   `apksigner sign --ks standfirst.jks --ks-key-alias standfirst --out ../site/standfirst.apk app-release-unsigned.apk`
3. Set `NEWEST` in `site/app.js` to the same number as `versionCode`. The app then offers the update by itself.

The key is not in this repository. Without it, nobody can install an update over their copy.

The typeface is Schibsted Grotesk, under the SIL Open Font License.
