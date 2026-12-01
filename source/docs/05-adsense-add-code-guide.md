# Add AdSense (after you have your Publisher ID)
1. Edit `settings/site.settings.json`: `"publisherId": "ca-pub-XXXXXXXXXXXXXXXX"` (your real ID). Optional: `"verificationMeta"` (the content value of the meta tag AdSense gives you), `"siteUrl"`, `"contactEmail"`, `"repoUrl"`.
2. Create ad units in AdSense (responsive display). Put their slot numbers in `slots.home`, `slots.results`, `slots.help`. Leave a slot empty to not use it. Optional `"autoAds": true` (default off; if on, switch off anchor and vignette formats in the AdSense console to avoid accidental clicks).
3. `node build.mjs`. The build writes the meta tag, `ads.txt` (google.com, pub-..., DIRECT, f08c47fec0942fa0), the CSP entries and the consent banner config. Publish `dist/`. Do not publish a `dist_test`/`dist_ads` build.
4. ads.txt must be reachable at the ROOT of the domain. On a github.io project site (`name.github.io/repo/`) it is not at the root, so AdSense may report ads.txt not found; a root site (user.github.io repo) or a custom domain avoids this.
5. Check the ad settings link in the footer and the consent banner. Ads appear only after Accept.
Never put your phone number, password or codes in these files. Slots never sit over analyse/upload/export buttons.
