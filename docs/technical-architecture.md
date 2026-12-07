# Technical architecture

Approved December 5, 2026. Provider terms were checked against official pages on that date. Re-check them when creating accounts and once a year.

## Stack

| Area | Choice | Notes |
| --- | --- | --- |
| Framework | Astro 7.4.13, pinned | Static output. One on-demand route in M3. |
| Runtime | Node 22.23.4 or newer (Node 24 in CI) | |
| Hosting | Cloudflare Workers with static assets, on the free plan | Static requests are free and unlimited. Server routes get 100,000 requests a day and 10ms of CPU per request. |
| Styling | Plain CSS: custom-property tokens, cascade layers, scoped component styles | No Tailwind |
| JavaScript | About 3 KB of plain JS (test-window reveal, phone menu, capability toggles, the transformation demo's tabs and toggle, form enhancement) | No React or GSAP |
| Content | Markdown content collections with schemas | No CMS in Stage 1 |
| Fonts | Self-hosted DM Sans, DM Serif Display italic and DM Mono, subset (D65); the wordmark uses the same families (D67) | Open licenses |
| Spam protection | Cloudflare Turnstile (free) plus a honeypot field | |
| Transactional email | Resend free plan (100 a day, 3,000 a month) | Sends from a subdomain |
| Request storage | Cloudflare D1 (free), with 12-month retention | A daily scheduled task deletes old records |
| Business email | Zoho Mail Forever Free | Webmail and app only. Confirm regional eligibility. |
| Analytics | Cloudflare Web Analytics, Google Search Console, Bing Webmaster Tools | No cookies, so no consent banner |
| Domain and DNS | Cloudflare Registrar (sold at cost) | |
| Code and CI | GitHub, with GitHub Actions | Moves to a GitHub organization before launch |

**Running cost:** about $1 a month (the domain). Everything else is on a free tier.

## Rejected or deferred

- **Rejected:** Vercel Hobby (terms reportedly limit it to non-commercial use), GitHub Pages (not for running a business, and it can't run server routes), Next.js (heavier than needed), and Squarespace or Webflow for this site (they wouldn't show our technical capability).
- **Backups:** Cloudflare Pages, Netlify Free and Eleventy.

## Assessment form (M3)

1. The form posts normally, so it works without JavaScript.
2. The endpoint validates every field, applies size limits, and checks the honeypot and Turnstile.
3. It saves the request to D1 first.
4. It sends the notification and the visitor's copy through Resend. If an email fails, the record is flagged.
5. It redirects to `/request-received`. If saving fails, the visitor sees a plain error with the studio's email address.
6. Local and preview environments use a test mode that sends no real email and stores no real records.

## Security and privacy

- **Transport and headers:** HTTPS only. Security headers are a strict CSP, HSTS, a referrer policy, a permissions policy and nosniff (the full set lands in M4). Pre-launch, `X-Robots-Tag: noindex` is set in `public/_headers`.
- **Tracking:** no cookies and no third-party trackers.
- **Secrets:** stored as Cloudflare secrets and in local `.dev.vars` (git-ignored). `.env.example` has placeholders only.
- **Dependencies:** few, pinned to exact versions, with a committed lockfile and Dependabot security alerts.
- **Accounts:** two-factor authentication on every account, with both partners as members.
- **Privacy page:** discloses what's collected and that it's stored in D1, Resend and Zoho, the 12-month retention, and how to ask for deletion.

## Quality budgets (enforced in CI from M1)

- **Speed:** LCP under 2.0s, CLS under 0.05, INP under 200ms, measured on a mid-range phone over 4G.
- **Page weight:** no more than 15 KB of compressed JavaScript per page; homepage no more than 500 KB.
- **Lighthouse:** 95 or higher in every category.
- **Correctness:** zero axe violations and zero broken internal links.

## Current state (M1)

- **Pages:** a static build of the placeholder, the 404 page and the component gallery (`/gallery`). There's no Cloudflare adapter yet (D27). `wrangler.jsonc` serves `dist/` as static assets.
- **Styles:** `src/styles/global.css` sets the cascade layer order (`reset, tokens, base, layout, components, utilities`) and imports `tokens.css`. Component styles wrap themselves in `@layer components`.
- **Fonts:** Astro's Fonts API (D33) downloads DM Sans, DM Serif Display (italic) and DM Mono at build time, serves them from `/_astro/fonts/`, and generates metric-matched fallbacks. DM Sans 400 is preloaded.
- **Shell:** `BaseLayout` (metadata, fonts, skip link, header, footer), `Header` (with the phone-menu dialog), `Footer` and `Mark`. Site-wide values live in `src/site.ts`.
- **Components:** Button, TextLink, Eyebrow, ReportList, CTABand and Disclosure.
- **Content collections:** in `src/content.config.ts`. `services` has five draft entries; `work` and `summaries` are empty until content arrives. Work entries can't be published without `permissionOnFile: true` or `concept: true`.
- **CI** runs these steps in order:
  1. type check
  2. build
  3. HTML validation
  4. internal links
  5. size budgets (`scripts/check-budgets.mjs`)
  6. Playwright tests with axe at phone and desktop sizes (`tests/`)
  7. Lighthouse CI with assertions (`lighthouserc.json`)
- **Lighthouse:** SEO isn't asserted until launch, because pre-launch `noindex` fails the crawlability audit.
- **First measurements:**
  - Lighthouse: performance 100, accessibility 100, best practices 100. LCP 0.75–0.9s, CLS 0, TBT 0 (simulated mobile).
  - Page weight about 91–95 KB, mostly fonts. JavaScript 0.3 KB.
- **Not added yet:**
  - the Cloudflare adapter, D1 and Resend (M3)
  - the `site` URL, sitemap and canonical URLs (once the domain is bought)
  - the full security headers and icon set (M4)
