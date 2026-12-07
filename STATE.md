# stock-metadata speed + server routes — state (Dec 7, 2026)

## Speed build (ready)
- `dist-v19/index.html` — built from live v18.2 by `bench/build.py` (patches the app script, recomputes CSP hashes).
- Changes: BUSY_TRIES=4 retry of the SAME batch with 1.2/2.4/4.8/9.6s + jitter; batch size only halves after every retry on every light model fails; +2 per 2 successes; 3 parallel batch workers when >=3 live keys (2 after a 429 for 60s); no loadModels() call on 503.
- Verified: 12-photo smoke (50 kw, categories), dedupe (re-pick 8 files = 0 new, 0 calls), reload keeps 8 done rows, no CSP/console errors.

## Benchmarks (95s window, mock Google, same seed)
| scenario | old | new |
|---|---|---|
| clean | 12.6/min (20) | 18.9/min (30) |
| 45% 503 | 12.6/min, batch->5 | 18.9/min, batch 10 |
| 70% 503 | 7.6/min, batch->2 | 18.9/min, batch 10 |
Harness: bench/mock.js (batch-aware mock, p503/burst/latency), bench/run.js, bench/smoke.js, bench/persist.js.

## Next: server-side routes
- Apps Script proxy in his Google account (vault login), keys in Script Properties, 5-6 slots, client rotates.
