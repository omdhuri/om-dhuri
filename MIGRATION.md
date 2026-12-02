# Zero-Loss Domain Migration Runbook (`omdhuri.site` -> `omdhuri.tech`)

## Single-Primary Rule
Never serve live `200 OK` pages on both `omdhuri.site` and `omdhuri.tech` simultaneously.

## Cutover Sequence
1. **Pre-warm DNS & SSL:** Attach `omdhuri.tech` and `www.omdhuri.tech` to your host, configure DNS (`A`/`CNAME`), and wait for TLS certificates to issue while temporarily redirecting `.tech` -> `.site`.
2. **Flip `VITE_SITE_URL`:** Set `VITE_SITE_URL=https://omdhuri.tech` in Vercel/Cloudflare environment variables and redeploy.
3. **Verify Single-Source Output:** Confirm `https://omdhuri.tech/` renders `omdhuri.tech` across `<link rel="canonical">`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`, `llms.txt`, and every JSON-LD `@id`.
4. **Enable 301 Redirects:** Update `vercel.json` (below) or Cloudflare Bulk Redirects (`omdhuri.site/*` -> `https://omdhuri.tech/:splat` with `301!`).
5. **Search Engines & IndexNow:**
   - Google Search Console: Verify `omdhuri.tech`, submit `https://omdhuri.tech/sitemap.xml`, and run **Settings -> Change of Address** (`omdhuri.site` -> `omdhuri.tech`).
   - Bing Webmaster Tools: Run **Site Move** (`omdhuri.site` -> `omdhuri.tech`), submit sitemap, and run `npm run indexnow` with `VITE_SITE_URL=https://omdhuri.tech`.
6. **External `sameAs` Profiles:** Update website URLs on GitHub, LinkedIn, X, Credly, Unstop, Devpost, Dev.to, YouTube, and inside `public/resume.pdf` within 48 hours.

## Post-Cutover `vercel.json`
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/:path*",
      "has": [{ "type": "host", "value": "omdhuri.site" }],
      "destination": "https://omdhuri.tech/:path*",
      "permanent": true
    },
    {
      "source": "/:path*",
      "has": [{ "type": "host", "value": "www.omdhuri.site" }],
      "destination": "https://omdhuri.tech/:path*",
      "permanent": true
    },
    {
      "source": "/:path*",
      "has": [{ "type": "host", "value": "www.omdhuri.tech" }],
      "destination": "https://omdhuri.tech/:path*",
      "permanent": true
    }
  ]
}
```
