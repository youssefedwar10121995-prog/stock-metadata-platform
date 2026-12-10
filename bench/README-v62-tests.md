# v62 test rig

`ab62.js` and `shot62.js` drive the built page in headless Chrome (source/tests/cdp.js + bench/mock.js)
with a fixed set of model answers, so the same answers can be replayed through two builds.

    node bench/ab62.js dist-v61/index.html bench/entries62.json /tmp/photos62.json /tmp/ab.json 8411 9911

`entries62.json` holds the model answers used for the comparison: the gold-ring sample the owner sent on
2026-12-10, plus one answer per studio photo. The photo files themselves are not kept in this repo; the
harness expects a JSON array of {name,b64} for the same order.

`mig62.js` writes a row in the old shape into IndexedDB, reloads the page, and prints what the startup
pass did to it.
