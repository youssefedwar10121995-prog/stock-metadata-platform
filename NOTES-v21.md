# Stock Metadata: state after tonight

## Live
- Site: https://youssefedwar10121995-prog.github.io/stock-metadata-platform/ (repo root index.html)
- Commit 2217d41, md5 0d61fff0fcbb8bd19a6af74f6f7ae961 = v22 = v20 + two changes:
  - a photo whose answers keep coming back unusable is marked failed with a readable reason after
    3 tries (MAX_ITEM_TRIES), instead of being retried forever;
  - at the end of a run, any photo still pending whose file is still on the page is sent once more,
    then marked failed; a run never ends silently pending (only a photo whose file is gone after a
    reload can stay pending, with the "choose it again" note).
- v20 itself: filename-first matching with duplicate-name guard, one batch request per live key
  (cap 9), retry of the same photos on 503, batch halves only after retries fail.
- His real run on v20: 593/594 photos in 20:22, 121 Google requests, 9 keys.

## Open: batch retry (dist-v23, NOT published)
- Root cause of the earlier stall found: `renderKeys()` inside the non-array branch threw, killing
  the retry and leaving photos pending. With it removed, one unusable grouped answer costs
  2 requests instead of 11 and all 10 photos finish.
- Remaining bug: when EVERY grouped answer is unusable, v23 marks all photos failed (8 requests)
  instead of falling back to one-photo requests (live does 11 requests, all done). So the
  `singleAll(todo,st)` call after the retry apparently never runs. That is the one question left.
- Test: `node bench/badbatch.js <html> <n bad answers> <port> <dbg>`; mock flag
  `window.__mock.badBatch` in bench/mock.js.
  v22: 1 bad -> 11 requests done 10; 99 bad -> 11 requests done 10.
  v23: 1 bad -> 2 requests done 10; 99 bad -> 8 requests, all failed.

## Apps Script proxy (done, unused by the site yet)
- https://script.google.com/macros/s/AKfycbx8qmMQ_lgKr1GfXCIS6Cqzt955pmEyS-wQgl5NJUPWulRH6qSarhOEyTkxmkroLY8/exec
- token sm_1913e38cab8f4831044c6a527b111b2c; actions status/models/setup/gen; 6 slots; DAY_CAP 3000;
  status answers {'ok':true,'status':200,'slots':0,'filled':[],'setup':true} (no keys loaded).
- Missing: page-side one-shot setup button + manual route selector.

## Build commands
- python3 bench/build20.py dist-v19/index.html dist-v20/index.html   (filename index + per-key workers)
- python3 bench/build22.py dist-v20/index.html dist-v22/index.html   (attempt cap + end-of-run sweep)
- python3 bench/build23.py dist-v22/index.html dist-v23/index.html   (adds batch retry; has the open bug)
- Every build recomputes the CSP hashes; a hand-edited page without that fails with a CSP error.
- Publish: cp dist-vXX/index.html index.html; git commit; GIT_ASKPASS=/tmp/ask.sh git push origin HEAD:main;
  then confirm the live md5 equals the local one.
- Tests: bench/smoke.js, bench/persist.js, bench/nametest.js, bench/stucktest.js, bench/badbatch.js, bench/run9.js

## v25 (live, commit e4be34b, md5 9a57e75f4003fa6f4a043e702fe251b7)
- Batch answers now get the accuracy checks: the batch request also returns `visible` items per
  photo; captions must pass the caption shape and may name a body part only when it is in that
  photo's visible list (else rebuilt from visible items); keywords must be complete words backed by
  the visible list (plus a small style/light/camera vocabulary), with the single-path junk filters,
  no fragments ("che"), no invented phrases ("french lips"), no vague words ("trend"), no body
  parts that are not in the photo ("teeth"/"nostrils").
- Build: python3 bench/build25.py dist-v24/index.html dist-v25/index.html ; obf: node bench/obf.js dist-v25/index.html dist-v25obf/index.html
- Test: node bench/metatest.js <html> /tmp/meta10.json <port> <dbg>  (ten model answers for Woman 439-448,
  built by bench/mkentries.py; the mock serves them via __mkEntry override).
- Counts on those ten: 44-50 for clothed portraits, 28-38 for the extreme lip close-ups (honest limit).
- If the model omits `visible`, the evidence test is skipped (old behaviour) so nothing collapses.

## v26 (commit 3433960, md5 f0de6d10edcb71f14af2836c96f3b8f8)
- 40-keyword rule (eeeccb2): TOPUP_POOL widened with neutral distinct terms; kwSuffix/suffixCollapse
  kills bare-noun twins (rings vs silver rings); families for outfit/brick/skin surface/closeup;
  no colour+fabric pairs. Every test photo lands on exactly 40.
- Batch rows carry no title (noTitle flag + repairItem respects it) so the card stops printing the
  description twice.
- build26.py adds: trash flag + trashView, filtered() splits the two lists, exportRows skips trashed,
  rename dialog (seq / find-replace / prefix-suffix with live preview), delete dialog (trash vs forever),
  bulk restore. CSP hashes must be recomputed AFTER the last edit (that cost a debugging round).
- Tests: bench/renametest.js drives the whole UI in Chrome (rename, trash, restore, purge, reload).
  bench/shots.js writes the screenshots to /downloads.

## v37 published (Dec 8, 2026, 11:29 AM EET)
- build: bench/build37.py (base dist-v36/index.html) -> dist-v37, obf -> dist-v37obf
- commit bf80061, live md5 03027b96b14dc94144f5211a1118d50e (verified from live URL)
- v37 content: 50-kw floor + family widening + tailFill, ci kwClean dedupe, caption subject guards,
  capPhraseRepeat/capDangle/capRepeat, descSuspect rejection in normBatchEntry, exportShutterCsv (A-G, no BOM), speed fix (widening stops when a pass adds nothing)
- sample generator: bench/sample2.js <html> writes /downloads/review-10-photos.csv and /downloads/shutterstock-10-photos.csv (10 rows, Woman 439-448, synthetic answers)
- Shutterstock categories are NAMES from their official list (help 10617427), not numeric ids; SS_CATS already matches.

## v38 published (Dec 8, 2026, 11:31 AM EET)
- build38.py patches v37: SHOT_VARS/BG_PREP/descVariants/descUsed/uniqDesc; dedupe in writeBatchItem (batch),
  single-photo path, bAudit (cross-row pass + dups count in banner), exportShutterCsv holds back repeats,
  exportAllRows marks needs_review=yes on a repeat, shutter description loses its trailing full stop.
- commit e8784a4, live md5 e7ff5356aa7c5852c19afe9fbbc063be (verified live)
- tests: 10 identical answers -> 10 distinct captions, 0 dup, 0 flagged; metatest 50 kw x10, 0 failed; sample2 clean.
- new tool: bench/checkcsv.js <csv> audits a Shutterstock/review CSV (cols, 50 kw, dup kw, dup desc, dup filename,
  dangling tail, thing-can't-wear, repeated phrase). Verified on clean + deliberately broken files.
- The user's 407 real rows live only in his phone browser IndexedDB; can't be produced here. Path: he taps
  Check captions then the Shutterstock export, and the CSV comes to us for the full audit.

## v39 + v40 published (Dec 8, 2026, 11:46 / 11:53 AM EET)
- v39 (commit 616f0e8, md5 02b6ce11e7fdafd53777b6331b7299f7): repair pass «أصلح المكرر وكمّل الـ50» (repairRowKw/repairRow/repairBatchAll — names chosen because a legacy repairItem already existed at ~3485 and hoisting silently overrode mine), GARMENT_PART list (sleeve/cuff/hem/collar/...), hand beats person when no face term, garment part phrased "on a ..." and never after wearing, descSuspect flags "wearing <part>", salvage path tops up to 50, alias() repairs the target row, stat_dups label -> "صور مكررة"/"Duplicate photos".
- v40 (commit 7df40f9, md5 9c1c66799b8a7b48b2f5bbcde360a13c): BATCH_MAX 10 -> 1 (one vision call per photo), strict prompt (name the visible body part, exact item/count/order, metal+stone only if visible, clothing as a garment, caption in the exact requested shape, never person/people/model for a body part), «انسخ أوصاف آخر ٥» (copyLast) copies "filename :: description" of the last 5 done rows.
- Verified: repair pass on seeded broken rows (41/46/0 kw -> 50, sleeve caption -> "Close-up of a hand with a gold bracelet ..."), 10 photos = 10 model calls with kw 50 each, copyLast returns 5 lines, exportShutterCsv + CSP hashes fine, node --check on both scripts.
- Harness gotcha: onPick() may auto-start the run; waitFor(`ctl.reason==='finished'`) can match the initial state — poll ctl.queue/calls instead.
- Open: the 5-photo real test must run on the user's phone (his photos + his keys are only there). He picks 5, runs, taps copy-last, and the text comes back for review before the 417 run.

## v41 published (Dec 8, 2026, 11:57 AM EET)
- commit 61f25c5, md5 55b688b5c63247a20c7a34b29d268490. New button «امسح الصور المكررة (نفس الملف بأسماء مختلفة)»:
  dedupeFiles() collapses an item's names to the first, drops pending stubs for the other names, reindexAll(),
  reports the removed names; manual confirm, no API calls, index is in-memory and rebuilt on load.
- Test: item with 3 names + 1 stub -> 2 rows, 1 name, index 2 entries, no stale key.
- Answer on the 264 desc_review rows: flags are recomputed at save (flags:(e.rebuilt?["desc_fixed"]:[]).concat(descSuspect(d)?["desc_review"]:[])),
  so a good new description clears it. BUT a done row is never regenerated (batch loop aliases it), so those rows must be
  trashed and the photos re-picked to get a new description.

## Built, NOT published (Dec 8, 2026, 12:04 PM EET) — resume here
- Live stays v41: commit 61f25c5, md5 55b688b5c63247a20c7a34b29d268490.
- dist-v42 (bench/build42.py from dist-v41): button «أعد توليد الصفوف المعلَّمة» = regenFlagged() marks done+flagged rows
  status="pending" (description/keywords kept until overwritten), regenPendingCount(), regenReport() at finish
  (regenerated / still pending / still flagged), ctl.regenDone counted in writeBatchItem via old.pendingReason.
  NOT published: end-to-end run test kept starting no run in the harness (see harness gotcha).
- dist-v44 (bench/build44.py from dist-v42): keyword filter — KW_BAN (31 phrases, his narrow list), KW_OK (49 allowed
  stock words), KW_COLOR/KW_MATERIAL, KW_SYN, kwFromPhoto, kwGate (coverage rule), kwTopUp, kwOverlapCap,
  gate+top-up inside normBatchEntry and in repairRowKw, KW_MIN_OK=15 (floor), export accepts >=15.
- BUG to fix next: on the bangle fixture the pipeline ends with 49 words of which only 3 are photo-specific, because
  normBatchEntry rejects the answer (real count < KW_MIN_OK) and writeBatchItem's salvage path starts from keywords:[]
  instead of the model's own list. Fix: salvage must use e0.keywords (gated + topped up), and/or the floor must not
  reject an answer that has real elements. kwGate itself verified good: 8 model keywords -> 7 real ones kept.
- Also pending: publish v42+v44 together once the bangle test is all-real; report md5.

## 12:05 update — still not published
- normBatchEntry(bangle entry) returns null at the CAPTION gate (`if(!descBatchOk(d,vis))return null`), before keywords are
  ever considered, so the row is written by writeBatchItem's salvage. That is why the keyword pipeline (gate + top-up)
  never runs on it and the list comes out as 3 photo words + 45 allowed stock words.
- Next: (1) find why descBatchOk rejects "Close-up of a hand with stacked gold bangles on a black long-sleeved top
  against a grey background" (18 words, valid opener) — log the failing condition; (2) make the salvage path run
  kwGate+kwTopUp on e0.keywords (the fix is in build44.py but untested end-to-end); (3) re-test the bangle fixture,
  publish v42+v44 together, send the full 50-word list + md5.
- Live is still v41: commit 61f25c5, md5 55b688b5c63247a20c7a34b29d268490.

## v45 (published, commit f14a25b, live md5 ce3565a50af618994fbacc98f30f85f7)
- builder: bench/build45.py over readable/index.html (base = published v44 source). Note: the KEYWORD list is shaped twice - normBatchEntry and, last, repairRowKw (repair pass rewrites every done row at export). Patching only normBatchEntry changes nothing visible.
- kwPolish(kw,vis,desc): one camera angle, one orientation, singular/plural follows the photo text, and every word must trace to desc/vis or be an allowed trade word.
- kwBuild(base,vis,desc): candidate pool = base + kwFromPhoto + kwPieceWords + KW_OK, then kwPolish, then slice(50). Building the pool first and filtering once is what gets to 50; topping up before filtering just fills with junk that then gets deleted.
- KW_PIECE: piece-level words each gated on a visible token (gold/metal -> tone, plated, polished/brushed, metallic finish; crystal -> faceted/inlay; bangle -> round/oval/open/hinged, set, cuff/rigid bracelet, stack).
- fashion, manicure, beauty, makeup, portrait, e-commerce, pattern removed from KW_OK.
- Result on the bangle entry: 50 keywords, 0 flags, desc unchanged, 10/10 rows done.

## v47 (published, commit 44041ef, live md5 b1457ff53b04aed7a27eb7c389706f4d)
- The keyword tail is dead at the source. normBatchEntry and repairRowKw both call kwDerive(desc,vis); kwDerive reads the CAPTION ONLY (singles, bigrams, trigrams from the caption text) and kwPolish then enforces: one camera angle, one orientation, one shape, one closure, one metal, plural only where the caption says more than one, base words (jewelry/bangle/bracelet/ring/chain/close/background/top) capped at 3 (or 1).
- Emptied so nothing can add a word: KW_SYN={}, KW_PIECE=[], REPAIR_TAIL=[], KW_OK={}; stubbed: kwFromPhoto -> [], kwTopUp -> kw, kwPieceWords -> []. "gold tone"/"gold plated" removed from KW_COLOR.
- KW_BAN carries the filler he rejected (beauty/skincare/body/people/portrait/lifestyle/fashion/manicure/photo shoot/photo studio/pattern...).
- finishSentence() completes a caption cut by the model (pops dangling prepositions/adjectives/participles, adds ".").
- One photo per request stays (BATCH_MAX=1). Settings has a new field sCap = prefs.dailyCap (default 50); batchWorker stops at the cap. Export floor KW_MIN_OK lowered 15 -> 5, so a thin but honest row still exports.
- Counts are now caption-bound: 4-15 words for the five sample captions. That is the point; more real words means richer captions, not a top-up.
- Gotcha hit twice: kwPolish(kw,vis,desc) arg order - passing (out,desc,string) throws "(vis||[]).join is not a function" and every row retries forever, which looks like a hang in metatest. Also emptying an OBJECT var (KW_SYN) with a bracket matcher leaves "};," and kills the whole page; use brace matching.

## v48 (published, commit 5db8501, live md5 8d508f27741865898cbce21d7e6fa48c)
- Caption prompt now demands 25-40 words, one sentence ending with a full stop, naming: body part/object, garment (type, colour, sleeve, texture), metal/material, background, light + direction + composition, piece details (count, shape, ornament), nails/skin. Only what is visible.
- Keyword yield is caption-bound by design: 16-word caption -> 12 keywords, 22 -> 18, 35 -> 35. No compensation anywhere.
- No bare colour or bare modifier as a keyword (KW_BARE); a colour only appears with its thing ("black top"). Bare nouns (hand, wrist, rings) still allowed.
- Phrases are built inside one clause (caption split at . , ; :) so nothing crosses a comma.
- Standalone tool for the reviewer: /downloads/keywords.js - extracts KW_BAN/kwBanned/KW_STOP/KW_BARE/KW_END_ADJ/KW_JEWEL/KW_METAL/kwWords/kwMetalOf/KW_PAIR/KW_GROUP/KW_BASE/KW_SOFT/kwPolish/kwDerive/finishSentence out of the built page and wraps a CLI. Regenerate it from the built file after any keyword change (the generator lives inline in the shell history pattern: brace/bracket matching by name).
- Known noise: chained trigrams like "studio lighting sharp" / "metal natural nails". Next: close phrases at meaning boundaries.

## v49/v50 (published: v50 commit dfa5def, live md5 4b0bdb3d65ccda3bc87a0ccb1aec2080)
- Keyword pipeline is now propose-and-validate: the vision answer carries keywords (25-35 short phrases); kwValidate() keeps a phrase only when EVERY word of it appears in the row's own caption (singular == plural). It also drops bare colour/bare modifier (KW_BARE), a metal the caption never names, a second metal, a piece the caption never names, a second camera angle, duplicates, and base-word overuse (KW_BASE caps, e.g. "top" once, bangle/bracelet/ring/chain/jewelry three).
- kwDerive() stays as the floor: if the validator keeps fewer than 5, the caption alone generates the row. Nothing is ever topped up.
- finishSentence(): only strips trailing FUNCTION words and dangling modifiers. Do not put nouns like background/shot/detail into KW_STOP or the "against a grey background" clause disappears - that was a real bug the reviewer caught. Bare-word bans belong in KW_BARE instead.
- Vision prompt: description 25-40 words, one sentence with a full stop; keywords 25-35 short real phrases, each one traceable to that description.
- Still missing (asked for, not built): the one-time "caption too thin, ask for a richer one" retry when the validated list is under 15.
- Standalone reviewer tool: /downloads/keywords.js (generated by extracting the functions from the built page; modes: caption only, caption+proposals, jsonl on stdin).

## v51 (published, commit 3783ba4, live md5 12353e7a6c5eee1493cede987c3a24d3, version.txt = v51)
- writeWithRetry(): when a row lands under 15 validated keywords, ONE extra single-photo request asks for a 35-40 word caption (batchPromptRich) and the better of the two answers is kept. Guarded by q.descRetry so a photo is never retried twice. Still one photo per request.
- Cache busting: var BUILD_STAMP="v51" + version.txt at the repo root. On load the page fetches version.txt with no-store; a mismatch reloads once with ?v=<stamp>, guarded by sessionStorage so it cannot loop. EVERY publish must bump both BUILD_STAMP and version.txt, or the reload will not fire.
- Test harness rows stay thin because the mock returns the old captions; the retry is exercised but returns the same text.

## v52 (published, commit 27bbac2, live md5 fb2160402f3462916eb9733f1615517e, version.txt = v52, BUILD_STAMP = v52)
- Caption spec: two or three sentences, 35-60 words, covering subject / garment / metal / background / light + direction + composition / details, and naming the trade word when the photo shows it (manicure, nail polish, nail art, cosmetics, beauty).
- Those five trade words are OUT of KW_BAN again; the validator (word must appear in the caption) is what keeps them honest.
- KW_SOFT is now just {close:1,up:1}: every other keyword word must literally be in the caption, so "flat lay" / "still life" no longer slip onto photos that are neither.
- BUILD_STAMP must equal version.txt on every publish, otherwise the cache check reloads the page once on every visit. Bump both in the same commit.
- Measured: a 40-word nail caption without the trade words -> 14 kept; junk dropped (flat lay, macro, luxury, trade words absent from the caption).

## v53-v55 (live: v55 commit 1ccbf96, md5 47ca1bae729910739c315678894e19f9, version.txt v55)
- The 200-char limit was the reason every caption stayed one short line: prefs.descMax cut the caption during generation. Now descMax=400 so the caption can be 3-4 sentences / 35-60 words; the CSV export cuts to Shutterstock's 200 chars at a sentence or comma boundary, and the keywords are computed from the FULL caption before that cut.
- Validator is meaning-level now: KW_NEAR_GROUPS (nail~manicure, bangle~bracelet, pendant~charm, jewelry~bracelet/bangle/ring, close~detail~macro, light~lighting, gold~golden, beige~cream) + kwSupported() used BOTH in kwValidate and inside kwPolish (kwPolish used to re-check literally and silently killed every synonym).
- Bare fragments are banned (top, down, view, clear, plain, side, front, back, shape, style, look, type, piece, part, plus every colour alone).
- kwCatTerms(): category terms (jewelry, fashion, accessory, luxury, close up, product photo, no people, copy space, shiny, handmade) appended after validation, each gated by its own evidence in the caption and skipped when a body part is visible. Measured 19 on a short caption, 24 on a 4-sentence caption, 4 on a leaf photo with zero jewellery terms leaking.
- Retry threshold is 20 keywords now.
- Ops: GitHub Pages can take 4-5 minutes to swap the file after a push; verify with curl + a random query string until the md5 matches. BUILD_STAMP in the page and version.txt must be bumped together on every publish.

## v56 (8 Dec, 3:40 PM) — one request per photo
- The batch path now IS the product: model returns title + description + keywords (20-30) + category in one JSON call.
- normBatchEntry rewritten: punctuation, repeats, BRANDS only. No kwValidate, no top-up, no derive.
- repairRowKw: same light clean (was re-running the whole validator on stored rows).
- repairRow no longer rewrites the caption with batchDesc (that was the "short caption" cause).
- Legacy multi-call path (facts/gap/rounds) never runs: processBatch salvages instead of singleAll (6-9 calls/photo gone).
- PACE_MS/PACE_MIN = 0, KEY_INFLIGHT 6, workers = live keys (cap 9). Measured: 1.00 request/photo.
- CSP connect-src was missing 'self': version.txt fetch was blocked, so cache-busting never worked. Fixed.
- Footer shows BUILD_STAMP; red bar + Refresh when version.txt differs after one auto-reload.
- Rows carry bv + req; old rows get "re-pick the photo" chip.
