# v63 - the accuracy rebuild (2026-12-18)

His complaint, from a CSV his Android assistant app produced (not this site): the caption was a
two-sentence narrative, keywords came to ~48 but carried words he bans (brunette, attractive,
gorgeous, pretty, youth, person, individual, model, elegance, grace, style), a body part on its own,
and one phrase written twice ("portrait of aa woman"). He asked for the same rules on the site and
the app: one short stock caption written from that photo, 40-50 keywords that are all really in the
photo, strongest first, no fixed template, no repeats and no near-synonyms.

What changed here (all of it runs on every row, whatever the model returned):

- `FIN_MIN`/`FIN_MAX` 20/23 -> **40/50**. `validate()` follows the same two numbers.
- `KW_BAN` is now two lists in one: the filler words as before, plus his banned words -
  brunette(s), attractive, gorgeous, pretty, beautiful, stunning, charming, cute, sexy, sensual,
  glamour(ous), chic, aesthetic, youth(ful), person(s), individual(s), model(s), elegance, grace(ful),
  style, stylish, trendy, facial features, emotion, mood, vibe - and a bare body part on its own
  (lips, nose, neck, collarbone, arm, arms, shoulder(s), chin, forehead, cheek(s)). Commercial labels
  that are not things in the photo are banned too (advertising image, commercial portrait,
  professional photography, photoshoot, photo shoot, commercial use, royalty free).
  `portrait`, `adult` and `fashion` were released from the old ban list: on a people photo they are
  true words, and the evidence gate below still refuses them when the caption does not back them.
- `FIN_OPINION`: a second guard, so an opinion word inside a longer phrase ("pretty woman") is refused
  even though the old `FIN_MOOD` only matched a whole keyword.
- `finAccept`/`finAcceptLoose`: up to **three different phrases may share one root word**
  (long hair / wavy hair / black hair are three different searches), but the same idea written twice
  is refused by a root-set signature (soft light == soft lighting), and near-synonym families are
  refused as before. New families: indoor/inside/interior, outdoor/outside/exterior,
  profile/side view/side profile, upper body/half body/waist up, gray/grey.
- `finDesc`: **one sentence only**. When the model writes two, the first sentence that names
  something is kept and the rest is dropped, then the existing 200-character trim and repeated-clause
  cut run as before.
- `kwCatTerms`: a photo with a person never gets "product photo" or "no people" from the category
  terms (a portrait was picking both up from the word "studio").
- Prompt: asks for **80-95 candidate keywords** and says the filter keeps the best 40-50, spells out
  his banned words and the bare-body-part rule, and the caption is now "8 to 18 words, never a second
  sentence, never open with A or An - open with the shot type".

Verified with a node harness on the real CSV rows that came back from the app: every banned word is
gone, the caption is one sentence under 200 characters, and a full 85-candidate reply lands at 43-50
keywords with no repeat and no near-synonym. Not verified against the live Gemini API from here (no
key), so his own phone run is the real test.

Bump: BUILD_STAMP v63, version.txt v63, service-worker cache stockmeta-dev63-v63.

- `finVisPhrases`: when a reply is thin, the facts the model itself listed as visible also become
  keywords - a colour or material joined to the noun it sits on (black hair, denim top, grey
  backdrop) - never a bare adjective and never an invented object.
- `kwCatTerms`: a photo with a person never gets "product photo" or "no people" from the category
  terms (a portrait was picking both up from the word "studio").

Measured with the harness, not the live API (no key here):
- the app's own two rows, replayed through v63: banned words all gone, caption one sentence,
  34 and 30 keywords (that old reply only had 50 candidates and half of them were banned).
- a full 85-candidate reply of the kind the new prompt asks for: 44 keywords, no banned word,
  no near-synonym, caption 93 characters in one sentence.
- a gold-ring photo still works: 36 keywords (v62 gave 23), no people words, no crash.
- `FIN_PEOPLE`: his standing rule of 2026-12-02 ("under forty, add suitable general words") is now
  carried by evidence-gated general terms that only fire on a photo with a person (portrait,
  studio portrait, portrait photography, female portrait, beauty portrait, fashion portrait,
  casual outfit, hair style, half body shot, plain backdrop, vertical portrait, bare shoulders,
  smooth skin, natural makeup, young adult, denim top, strapless top, casual wear). Each one still
  needs the words in that photo's own caption or visible list, so nothing is invented.
