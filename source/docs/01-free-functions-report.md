# Free functions report
Every function is free. Removed: payment/plan/Pro UI, licence keys and the licence check code, buy block, WhatsApp seller link, `newkey` tool, Pro tests.
| Function | Status |
|---|---|
| Photo upload, thumbnails, duplicate detection | free |
| Gemini analysis with your own key(s), key rotation, model list, quota/429 handling | free |
| Title, description (150 max), keywords (50, topped up, never padded) | free |
| Review, edit, select, delete results | free |
| Shutterstock CSV | free |
| Adobe Stock, Freepik, Vecteezy CSV (agency exports) | free (were Pro-only) |
| Saved projects (results stay on the device), backup/restore | free |
| 12 languages, RTL for Arabic, English default | free |
| Light/dark theme, PWA install, offline shell | free |
Daily counter: a fair per-visitor daily cap (default 2000 photos/day, counted per day-salted IP hash on the Worker; per-device fallback if the Worker is not connected). It is not tied to any subscription. The app says plainly that it does NOT guarantee Google's Gemini quota. At the limit the run stops, results are kept, the message shows the time to reset (UTC midnight) and it resumes by itself.
Note on "projects": the app has no separate project object. Saved results + backup/restore are the projects, so the ad slot sits under results.
