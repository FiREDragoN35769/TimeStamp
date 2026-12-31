# TimeStamp

A simple phone-friendly work time calculator.

## What it does
- Enter clock-in and clock-out times
- Subtract break minutes
- Shows total hours and minutes
- Shows decimal hours for payroll/time sheets
- Handles shifts that cross midnight

## App icon
- `assets/icon-only.png` - full 1024 px app icon
- `www/icons/` - web and PWA icons (favicon, 192, 512, maskable, apple-touch)
- `android-res/` - Android launcher icons (legacy mipmaps + adaptive icon)
- `scripts/install-android-icon.mjs` - copies the Android icons into the generated Android project

## Android build
```
npm install
npx cap add android
npm run sync:android
cd android && ./gradlew assembleRelease
```
`npm run sync:android` runs `npx cap sync android` and then installs the new launcher icon.
The GitHub Actions workflow `.github/workflows/build-android.yml` builds, signs and publishes the APK, and puts a public download link in the release notes.

## Run it
Open `index.html` in a browser, or publish the repository with GitHub Pages.
