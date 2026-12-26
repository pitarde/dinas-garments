# Dina’s Garments download website

## Run locally

From this folder, run `npm ci` and `npm run dev`. Open [the local site](http://localhost:4173).

Run `npm run build` to generate the static website in `dist/`. Run `npm run preview` to test that build locally on port 4174.

## Add the Android release

The site shows that the download is unavailable until a link is configured. Copy `.env.example` to `.env.local`. Set `VITE_ANDROID_DOWNLOAD_URL` to an HTTPS Google Play or release link. To host a release APK with the site, place it in `public/downloads/` and set the value to `./downloads/your-release.apk`. Restart Vite or rebuild the site after changing the value.

## Replace a warehouse photo

The hero background uses `public/images/warehouse-wide.jpg` at larger widths and `warehouse-close.jpg` on phones. Choose landscape photos with the warehouse entrance near the center. The blur, crop, and dark overlay are controlled in `src/styles.css` under `.hero-photo` and `.hero-wrap`. Update the visible photo caption in `src/main.jsx` if the subject changes.

## Publish (GitHub Pages)

Every push to `main` publishes the site (`.github/workflows/pages.yml`). To offer the app, add a release in this repository with the file `dinas-garments.apk`: the download button appears by itself and always gives the newest release.

Every publish also writes `version.json` (newest version, what is new, app file). The app reads it for **Check for updates**. Write the release notes in English, then a line with only `---`, then Filipino.
