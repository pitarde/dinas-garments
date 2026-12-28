# Dina’s Garments download website

## Run locally

From this folder, run `npm ci` and `npm run dev`. Open [the local site](http://localhost:4173).

Run `npm run build` to generate the static website in `dist/`. Run `npm run preview` to test that build locally on port 4174.

## Add the Android release

The site shows that the download is unavailable until a link is configured. Copy `.env.example` to `.env.local`. Set `VITE_ANDROID_DOWNLOAD_URL` to an HTTPS Google Play or release link. To host a release APK with the site, place it in `public/downloads/` and set the value to `./downloads/your-release.apk`. Restart Vite or rebuild the site after changing the value.

## Design

The page is built from Ken's accepted design of 2026-12-28: the logo drawn large, with a phone in place of the needle, and one thread that sews on a button for every step of the workday.

- `src/main.jsx`: the page and all its texts (`day` and `install` are the two lists).
- `src/HeroPhone.jsx`: the phone with sample data, and the thread. When the app's Record Input screen changes, change it here too.
- `src/release.js`: the download link and the version. The version comes from `public/version.json`, which the publishing workflow writes; without that file the page leaves it out.
- `src/styles.css`: the look. The scroll animations are at the bottom, in CSS only. Browsers without them, and people who prefer less motion, see the finished page.

The font is Wix Madefor Display (free, SIL Open Font License), served from the site itself.

## Replace the warehouse photo

The photo above the footer is `public/images/warehouse-roof.webp`: the top part (1719 x 508) of `warehouse-wide.jpg`. Use a wide photo of about the same shape and change its description (`alt`) in `src/main.jsx`. `warehouse-wide.jpg` and `warehouse-close.jpg` are the original photos; the page no longer shows them.

## Publish (GitHub Pages)

Every push to `main` publishes the site (`.github/workflows/pages.yml`). To offer the app, add a release in this repository with the file `dinas-garments.apk`: the download button appears by itself and always gives the newest release.

Every publish also writes `version.json` (newest version, what is new, app file). The app reads it for **Check for updates**. Write the release notes in English, then a line with only `---`, then Filipino.
