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
