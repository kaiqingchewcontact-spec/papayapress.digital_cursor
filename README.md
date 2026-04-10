# Papaya Press (Android)

Kotlin + Jetpack Compose reader shell for **Papaya Press**: home feed, article detail, and placeholder Discover / Library tabs. Sample stories live in `SampleArticles` until you plug in a CMS or API.

## Build

```bash
./gradlew :app:assembleDebug
```

Release App Bundle (for Google Play):

```bash
./gradlew :app:bundleRelease
```

Release signing: copy `keystore.properties.example` to `keystore.properties`, add your keystore path and passwords (file is gitignored). Generate a keystore with `keytool` if you do not have one yet.

- Package: `digital.papayapress`
- Bump `versionCode` in `app/build.gradle.kts` for every Play upload.
