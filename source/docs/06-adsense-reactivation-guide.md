# Reactivate the existing AdSense account and link the site
You do this yourself; the assistant never logs in to Google, asks for passwords/codes, creates an account or submits for review.
1. Sign in at adsense.google.com with your own account. Read the message that says why the account is inactive (inactivity, policy, or payment/identity step). Follow exactly what the account page asks.
2. Sites > add your site URL (the published address). Choose the verification method: AdSense code snippet (needs the ID in settings, rebuild, publish), or meta tag (put the value in `verificationMeta`), or ads.txt.
3. Before requesting review, check the readiness list below. Request review yourself only when you are ready.
## Readiness (status of this build)
- Original content pages About, Contact, Privacy, Terms, How-to, Help in 12 languages: DONE.
- Privacy page covers ads, cookies, photos, keys: DONE. Consent banner: DONE but not Google-certified; enable Google's consent message for EEA/UK/CH.
- Contact method: BLOCKS REVIEW until you set `contactEmail` or `repoUrl` (no email or phone is published by default).
- Site must be published at a stable public URL: NOT DONE (no hosting for v15 yet).
- ads.txt: generated once the ID is set; location issue on github.io project sites (see add-code guide).
- Content value: the site is a tool with help pages. AdSense may judge it thin; adding a few real articles (the how-to and help pages are the start) helps. No outcome can be promised.
- Ad placement policy: no slots near buttons, no forced clicks, labelled "Advertisement". DONE.
