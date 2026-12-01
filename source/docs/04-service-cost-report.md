# Service cost report ($0)
| Service | Plan | Use | Limit to watch |
|---|---|---|---|
| GitHub Pages | Free | hosts dist/ | 1 GB site, 100 GB/month soft bandwidth |
| Cloudflare Workers | Free | counter API | 100,000 requests/day |
| Cloudflare D1 | Free | counter table | 5 million row reads/day, 100,000 writes/day, 5 GB |
| Domain | none | use github.io (or workers.dev) | buy nothing |
| Gemini | user's own free key | analysis | Google's free quota, set by Google |
| AdSense | free to join | revenue | n/a |
No Supabase, no paid service. Plan limits quoted from memory of the providers' published free tiers; recheck on cloudflare.com/plans before relying on them. The Worker uses 1 request per block of up to 25 photos, so 100k requests/day covers a very large audience. GLOBAL_LIMIT (default 200000 photos/day) in wrangler.toml protects the free quota.
Deploy the counter: `cd worker; npx wrangler d1 create stock-metadata-counter`, paste the id into wrangler.toml, set ALLOWED_ORIGIN to your site origin, `npx wrangler d1 execute stock-metadata-counter --remote --file=schema.sql`, `npx wrangler secret put SECRET`, `npx wrangler deploy`. Put the resulting https URL into settings `counterUrl`, rebuild. (Not done: needs the owner's Cloudflare account.)
