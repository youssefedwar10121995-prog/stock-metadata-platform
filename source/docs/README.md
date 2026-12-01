# Stock Metadata v15 (free platform, AdSense-ready)

Single-purpose web app: upload photos, get titles, descriptions and keywords from Gemini using YOUR OWN Gemini key(s), export CSV for Shutterstock, Adobe Stock, Freepik and Vecteezy. Everything is free. No plans, no licence keys, no payments.

## Folders
- `src/` source (app.js, template.html, style.css, ads.js, locales/, pages/ = the 6 static pages in 12 languages)
- `settings/site.settings.json` the only file you edit to turn things on (Publisher ID, slots, contact, counter URL)
- `worker/` Cloudflare Worker + D1 daily counter (free plan), with a test (`node worker/test_worker.mjs`)
- `tests/` test suites (`tests/t_v15.js` is the v15 suite; the older t_*.js are the v14 suites, NOT re-run for v15, see 03-test-report)
- `dist/` the final site (publish this folder to GitHub Pages)
- `backup/` untouched original 193,504-byte file + SHA256SUMS
- `docs/` these reports

## Build
`node build.mjs` (needs Node 18+ and Python 3). Output: `dist/`. The build prints a release check listing what is still missing.
Test builds (never publish): `TEST_PACE=1 OUT=dist_test node build.mjs`, `TEST_ADS=1 TEST_PACE=1 OUT=dist_ads node build.mjs` (fake ad ids).
Run tests: `node tests/t_v15.js ../dist_test release` and `node tests/t_v15.js ../dist_ads ads` (needs google-chrome).
