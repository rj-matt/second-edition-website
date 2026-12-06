# Operations

Milestones, deployment, rollback, maintenance and the launch checklist. Each milestone needs the partners' approval before it starts.

## Stage 1 milestones

| Milestone | Week | Status | Done when |
| --- | --- | --- | --- |
| M0 Setup | Dec 7–11 | Code merged (PR #1); partner tasks open | A pull request produces a preview link and merging deploys. The domain is owned and hello@ works. The docs are complete. |
| M1 Foundations | Dec 14–18 | In progress (started early, Dec 5) | The component gallery passes all checks at phone and desktop widths, and both partners approve the look. |
| Content writing | Dec 21 – Jan 1 | Not started | Drafts are edited, permissions are requested, and the SVG mark is redrawn. |
| M2 Pages | Jan 4–8 | Not started | Every Stage 1 page matches its wireframe, passes the checks and works by keyboard. |
| M3 Form & data | Jan 11–15 | Not started | A request saves to D1 and both emails land in inboxes. Email failures are flagged. The privacy policy matches the code. |
| M4 Content & polish | Jan 18–22 | Not started | No placeholders remain, budgets are met, and security headers are verified. |
| M5 QA & launch | Jan 25–29 | Not started | Live on the domain, the launch checklist is complete, and a real request has run end to end. |

## Inputs needed from the partners

- **By Dec 9:** domain bought, and Zoho's regional eligibility confirmed.
- **By Dec 18:** content brief answers and the summary turnaround time.
- **By Jan 1:** edited drafts, case study permission requests sent, partner bios.
- **By Jan 8:** the SVG mark, or approval to use a temporary trace.
- **By Jan 22:** written permissions and copy sign-off.

## M0 checklist

- [x] Astro project with pinned dependencies (D32)
- [x] Placeholder and 404 pages, `noindex` until launch
- [x] `wrangler.jsonc` for static assets
- [x] CI: check, build, HTML validation, internal links
- [x] README, CLAUDE.md and the eight docs
- [ ] Domain bought at Cloudflare Registrar, with auto-renew *(partners)*
- [ ] Zoho Mail on the domain: hello@ plus personal addresses *(Architect)*
- [ ] Cloudflare and Resend accounts with the business address, two-factor authentication, both partners as members *(Architect)*
- [ ] Repository connected to Cloudflare (Workers Builds); preview links confirmed on a pull request *(Architect, with Claude)*
- [ ] `main` branch protection: pull request required, Checks must pass *(Architect)*

### Connecting Cloudflare (Workers Builds)

1. In the Cloudflare dashboard, go to Workers & Pages, then Create, then Import a repository, and connect GitHub with access limited to this repository.
2. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. The production branch is `main`.
3. Turn on builds for non-production branches, so each pull request gets a preview link.
4. Open a test pull request and confirm the preview link appears. If Workers previews fall short, fall back to Cloudflare Pages (same static output).

## M1 checklist

- [x] `tokens.css` from the design system, cascade layers, fluid type
- [x] Self-hosted fonts with metric-matched fallbacks (D33)
- [x] Page shell: skip link, header, phone menu, footer
- [x] Components: Button, TextLink, Eyebrow, ReportList, CTABand, Disclosure
- [x] Content collections with schemas
- [x] Component gallery at `/gallery`
- [x] Playwright, axe, Lighthouse CI and size budgets in CI
- [ ] Gallery reviewed on a phone and a laptop by both partners *(also covers the open "real phone" check from M0)*
- [ ] Content briefs written by Claude, then answered by the partners (due Dec 18)

## Temporary GitHub Pages demo (D43)

1. **Partners:** make the repository public (Settings → General → Danger Zone → Change visibility).
2. **Partners:** under Settings → Pages, set Source to **GitHub Actions**.
3. Merge to `main`. The "Demo site (GitHub Pages)" workflow builds with `SITE_BASE=/second-edition-website` and publishes to https://rj-matt.github.io/second-edition-website/.
4. **When Cloudflare is live:** delete `.github/workflows/pages.yml`, turn Pages off, and decide whether the repository stays public.

## Deploy routine

1. Branch from `main`, make the change, run `npm run verify`.
2. Open a pull request. Checks run and a preview link appears.
3. The other partner reviews the preview. Copy-only changes may be self-approved.
4. Merge, which deploys automatically. Spot-check the live page.

## Rollback

1. Roll back to the previous version in the Cloudflare dashboard (Deployments), or run `npx wrangler rollback`. It takes effect in seconds.
2. Revert the change in GitHub so the code matches what's live.
3. If the form is broken, put a notice on the Assessment page with the email address as text.
4. Add a short incident note below: what happened, the fix, and what will prevent it next time.

## Definition of done (every pull request)

**Automated:**
- Check, build, valid HTML and no broken links. From M1, also zero axe violations, Lighthouse 95 or higher, and the budgets in technical-architecture.md.

**Reviewed by a person:**
- Matches the wireframe and the design system (tokens only).
- Works with a keyboard and has visible focus.
- Checked on a real phone.
- Copy follows the voice guide, and every claim is true.
- No unapproved dependencies.
- Docs updated.

## Launch checklist (M5)

- [ ] Manual QA: iPhone Safari, Android Chrome, desktop Safari, Chrome and Firefox
- [ ] VoiceOver on Home, Assessment (including errors) and a case study. Keyboard-only pass.
- [ ] 200% zoom and 320px width with no horizontal scroll. Reduced-motion on.
- [ ] Proofread by the partner who didn't write each page
- [ ] Repository transferred to the GitHub organization, and Cloudflare reconnected
- [ ] Domain points at production with HTTPS, and www redirects
- [ ] SPF, DKIM and DMARC pass. A production request saves and both emails arrive, then the test record is deleted.
- [ ] `noindex` removed from `public/_headers` and `robots.txt` opened. Sitemap submitted to Search Console and Bing.
- [ ] Analytics records visits and conversions
- [ ] Google Business Profile set up as a service-area business
- [ ] Privacy and accessibility pages are accurate
- [ ] Release tagged

## Maintenance

- **Monthly (Architect):** review dependency updates, check form delivery and D1 for flagged records, look at analytics.
- **Quarterly (both):** an accessibility and performance pass, a content refresh, new case studies.
- **Yearly:** domain renewal (auto), re-check provider terms and free tiers, review the privacy policy.

## Accounts register

Record the owner, the members and the renewal date for each account. Never record passwords.

| Service | Purpose | Owner | Members | Renewal |
| --- | --- | --- | --- | --- |
| GitHub | Code, CI | — | — | Free |
| Cloudflare | Registrar, DNS, hosting, D1, Turnstile, analytics | — | — | Domain: — |
| Resend | Form email | — | — | Free |
| Zoho Mail | Business email | — | — | Free |
| Google Search Console | Search | — | — | Free |

## Incident notes

*None yet.*
