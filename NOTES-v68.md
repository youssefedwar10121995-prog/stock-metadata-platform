# v68.0 - batches of 5 or 10 photos per request, and the photo is never touched (2026-12-20)

His decision (through main, 2026-12-20): no downscaling at all. The photo that goes to Google is the
file exactly as it sits on the phone. The only change is batching: 5 or 10 photos in one request
instead of one photo per request, with each photo still getting its own title, description, keywords
and categories.

What changed here:

- `BATCH_MAX` 1 -> **10**, and a new setting `prefs.batch` (5 or 10) shown in Settings as
  "Photos per request", with the hint that each photo keeps its own metadata and originals are never
  resized. The home screen line reads "N photos per request - each photo gets its own metadata -
  originals, never resized".
- `prepare()` no longer resizes or re-encodes. It hands over the file's own bytes and its own mime
  type (jpeg/png/webp/heic/heif); a 120 px preview is still built for the screen only. `MAXSIDE` and
  the 0.82 JPEG re-encode are gone, so nothing about the photo changes on the way out.
- `callModel()` takes `{b64,mime}` so a request can mix photo types and keep the original mime.
- `BATCH_BYTES` = 14,000,000: one request never carries more than that in base64 (Google takes about
  20 MB inline). The packer in `batchWorker` takes photos while the running estimate stays under the
  budget, so a set of large originals is split into more requests instead of failing.
- `batchPrompt(n)` is now two parts: `batchRules()` (the unchanged per-photo rules) and an intro for
  n>1 that asks for ONE JSON array with exactly n objects in the same order, and says in plain words
  that every object comes from its own photo only - no keyword, colour, garment or prop copied from
  another photo in the batch, and never the same keyword list for two photos.
- Per-photo keyword isolation guard in `processBatch`: after the answer is parsed, if any two entries
  carry nearly the same keyword list (80% of the shorter list shared, 5+ keywords each), both are
  dropped from the batch and asked for one photo at a time (`singleAll`), so a shared list cannot
  reach the CSV.
- 12 languages: `set_batch`, `set_batch_hint`, `set_batch_5/10`, `batch_line`, `batch_changed`.

Verified in a headless browser with a mock Gemini (bench rig), 1200x800 photos:

- 6 photos at "10 per request" -> ONE request carrying 6 images, each sent at its own 1200x800 and its
  own byte count (base64 length = file size x 1.333), multi-photo prompt used, and 6 rows each with
  its own keywords.
- Switching the setting to "5 photos" -> requests of 5 and 1 for 6 photos.
- A mock answer that returns the SAME keyword list for every photo -> the batch is rejected and the
  four photos are re-asked one at a time.
- Byte budget at 60 KB for the test -> requests of 2, 2, 2 instead of one oversized request.
- PNG file -> sent as image/png with its original bytes and size.

Not verified against the live Gemini API from here: both Gemini keys in the vault are dead (the test
entry's service account was deleted; the other entry's key is rejected), so the 10-per-request answer
quality is unproven until a real run on the phone.

## v68.1 - one photo at a time in memory

`processBatch` used to read and encode the whole batch with `Promise.all`. With the original bytes in
the request that means ten full-size photos held at once, which is what froze a phone in the old batch
tool. The photos are now read, hashed and encoded one after another, so the request is built from the
same bytes with one photo's buffer live at a time. Nothing else changed; the same tests pass.
