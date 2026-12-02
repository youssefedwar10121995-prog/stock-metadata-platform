# Final improvements report (v15.1)

## 1-4. Data quality (heuristic filters, tested with a MOCK Gemini only)
- Evidence rule: a keyword is kept only if every content word is backed by the visible elements the model listed, the title or description, the model's concepts, or plain colour / light / composition / mood vocabulary. Applied when 3+ visible items exist.
- People: race, ethnicity, nationality, religion, age in years, and personality / wealth traits (successful, rich, confident...) are removed from keywords, title and description. Only what is visible is kept (woman, smiling, laptop).
- Brands, generic filler (photo, stock image, beautiful, creative concept...) removed. Duplicates removed, including reordered words and plurals.
- Titles: 5-12 words, at most 70 chars, cut at a word boundary, brand-free, fall back to the description if weak.
- Keywords: up to 50. Top-up asks the model for more (up to 4 rounds) but never pads with unsupported words. An item with fewer than 50 real keywords is flagged with the existing "few keywords" chip. "Exactly 50" and "never invent" conflict when an image has little to show; the app chooses honesty over padding.

## 5. Gemini model IDs
Source: https://ai.google.dev/gemini-api/docs/deprecations (fetched 1 Dec 2026).
Removed as deprecated or no longer available: gemini-2.5-flash, gemini-2.5-pro, gemini-2.0-*, gemini-3.5-flash, gemini-3.7-flash. Kept: gemini-3.5-flash-lite (default), gemini-3.6-flash, gemini-3.8-flash, gemini-3.1-flash-lite (shutdown 7 May 2027), gemini-2.5-flash-lite (needs prior 2.5 usage). Pro, live, TTS, embedding, transcribe and Gemma IDs are excluded. The app lists models live from the user's own key, then filters them; saved deprecated choices are replaced.

## 6. CSV per site
- Shutterstock: Filename, Description, Keywords, Categories; keywords 7-50; CRLF, no BOM; description cap 150 chars (site allows more). https://submit.shutterstock.com/help/en/articles/10617486 and https://submit.shutterstock.com/help/en/articles/10617427
- Adobe Stock: title max 70, keywords max 50, 5000 rows, 1 MB; title written as plain text (commas and special characters removed). A 30-char limit for the Filename column is shown on the help page; its layout is ambiguous, so the app warns after export when file names exceed 30 chars. https://helpx.adobe.com/stock/contributor/manage-your-portfolio/csv-requirements-content.html
- Vecteezy: Filename, Title, Description, Keywords; only Filename required. https://www.vecteezy.com/blog/contributor/contributors-use-a-csv-to-upload-metadata-faster
- Freepik: semicolon-separated, title up to 100, keywords up to 50. NOT officially verified (third-party guides only).

## 8. Key storage
Gemini keys live only in this browser's IndexedDB ("stockmeta"). Backups exclude keys. Keys are sent only to generativelanguage.googleapis.com. No key appears in the page, URL, CSV, logs or the worker. Anyone with access to the browser profile can read them; remove keys on shared devices.

## 9. Billing
No payment, subscription or billing code. The app uses the user's own key; if that key belongs to a Google Cloud project with billing enabled, Google may charge for usage. Use a free AI Studio key without billing.

## 7. Not tested
A real Android phone, real Gemini output, real AdSense, a deployed Worker. Only headless Chrome (phone-sized viewport) with a mock Gemini. The older v14 suites were not re-run.

## Test result
release 38/38, ads 11/11, new data-quality suite 29/29 (tests/t_quality.js), worker suite re-run.

# v15.1 round 2: request count and exactly 50 keywords
Cause of 5.3 requests per image (from the code): (1) main call; (2) a full second regeneration call whenever the first result had too few keywords or a short description; (3) up to 4 top-up rounds; (4) the optional AI review pass (off by default); (5) every 429 attempt counted as a request.
Fix: one main request per image asks for 70 candidate keywords plus 12-30 visible elements. Local code filters, dedupes and ranks them. Regeneration was removed. At most ONE targeted retry runs, only when fewer than 50 valid keywords remain after local filtering; it asks for extra visible elements and keywords. If still under 50, the image is marked failed (few_keywords) and is never padded; "Retry failed" can run it again. Rate limits: wait for Google's retryDelay or an exponential backoff (5s, 10s... max 60s), pace per key grows after a 429, same call is retried (not regenerated). Default pace per key is 2500 ms.
Stored keys, results and projects use the same IndexedDB name and version; no migration or deletion code was added.
Test (mock Gemini only, tests/t_r15.js): 15 distinct images, 6 simulated 429s, 12 images with enough visible items, 2 needing one targeted retry, 1 with too few real keywords.

# v15.1d: cause proven from the real-key diagnostics file
15 photos, model gemini-3.5-flash-lite, finishReason STOP on every call, 0 rate limits, no thinking tokens, ~600 output tokens (not truncated). The model returned 70 candidates but listed only 17-25 visible elements. The evidence filter rejected 27-41 of 70 candidates per image as "not in the visible list". Rejected samples included person, face, lips, nose, clothing, pose, studio shot, indoor scene. Those are visible but the model did not list them. Mood and guess words (sensual, inner strength, wellbeing, graceful) were also rejected, correctly.
Fix: the prompt asks for 30-45 visible elements (body parts, hair, clothing, pose, expression, setting, camera angle). Basic visible vocabulary for photos with a person (face parts, clothing, pose, gaze, studio shot, indoor) is accepted without being listed. Synonym stuffing (person/human/individual, clothing/apparel/attire) keeps one word per group. Mood, wellness and age guesses are still rejected.

# v15.1e: accuracy check separate from count check (user decision 2 Dec 2026)
Accuracy: every keyword must pass the evidence, people-attribute, brand, generic and duplicate checks. Count: exactly 50 is the target (one targeted retry, never padding). A result with 7 to 49 accurate keywords is accepted and exportable with its true count, with an "Under 50 keywords (N)" notice and a reason line on the card. Fewer than 7 accurate keywords goes to review and is not exported (Shutterstock minimum is 7, maximum 50). 

# v15.1f: from the v15.1e real run
15 of 15 done, 14 at exactly 50, 1 at 44, 0 failed, 28 requests (1.87 per image), 0 rate limits. 13 images needed the retry because the first call kept 38 to 49 after filtering. Fix: the main prompt asks for 90 candidates (output stays about 700 tokens), a few more visible words are accepted (grayscale, solid, backdrop, camera, upper body, hairstyle, ears, legs, feet), and the diagnostics file now also holds the final keyword list so order and synonyms can be checked.

## v15.2 final release candidate (not pushed)
Privacy text adds: human reviewers may read free-tier content; Gemini terms limit free use in EEA/CH/UK. New test tests/t_final.js (mock Gemini, 40 checks: failed-photo retry, edit, copy, backup, wipe, restore, reload persistence, CSV for 4 sites). Not tested: real Gemini, real Android, real AdSense, deployed Worker.

## v15.3 (live, commit 3d03aca; rollback 2aeae12 = v15.2, 78bae59 = v15.1f)
Keyword post-filter: no mood/abstract words, body parts max 3 (none on underwear/swimwear), one background/hair-type/hair-colour/hair-length word, person dropped when woman/man present. Tested on the user's 15 real v15.2 lists (736 -> 576 keywords, 30-46 per image) with tests/t_v153.js plus all suites. Not tested: real Gemini with the new prompt, real Android, real AdSense.

## v15.4 (live, previous 3d03aca = v15.3)
Filter: subjective/vague/padding words removed anywhere in a phrase, body parts max 2, one background word, one wall word, bare colours not repeated; top-up request only under 40 keywords. Tested on the user's 18 real v15.3 lists (878 -> 743, 30-48 per image) plus all suites with mock Gemini. Real Gemini with v15.4 not tested by me.
