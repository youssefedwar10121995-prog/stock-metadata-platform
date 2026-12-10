# v62 — the keyword and caption polish (2026-12-10)

His rules, decided on the gold-ring sample: 20 to 23 keywords and never fewer than 20; no repeated
root word and no near-synonym padding, every keyword a different idea; strongest first; one plain
caption under 200 characters with no repeated clause; nothing that is not visible in that photo; and
no fixed keyword skeleton carried from one photo to the next.

What changed (all of it runs on every row, whatever the model returned):

- `finalKeywords()` — one keyword per root word (gold ring / gold jewelry / gold color / gold
  accessory can no longer coexist), no near-synonym families (loop/circle, shine/gloss, stack/layered,
  thin/delicate...), no mood or marketing words, no negative phrases. It fills to 20 from what the
  model itself listed as visible, then from evidence-gated trade words, and only as a last resort
  from its own dropped words. Cap 23. Then it orders the row: subject and real details first, then
  background and light, then the shot type, then the plain trade words.
- `finDesc()` — drops a clause or a sentence that repeats what is already said, cuts a repeated
  phrase, keeps it under 200 characters, and replaces a caption that opens with "The items..." with
  the object itself.
- `titleEchoes()` — the card no longer prints the model's title above the caption when the title is
  just the caption again. That was the "the description is repeated" he saw.
- `polishStored()` — rows saved by an older build go through the same polish once at startup, so the
  photos he already generated do not have to be run again (no request, no quota).
- The prompt asks for 20-23 different ideas and one plain caption, so the model needs less cleaning.
- `validate()` now checks the 20-23 window instead of the old 7-50.

Verified with bench/ab62.js: the same model answers through v61 and v62, and bench/mig62.js for the
startup pass. No JS or CSP errors in either build.
