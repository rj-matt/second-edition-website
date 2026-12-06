# CLAUDE.md

Rules for AI coding assistants working in this repository. Read this first, then the relevant file in `docs/`.

## What this is

The Stage 1 website for Second Edition, a two-person digital presence studio. It's an Astro 7 static site on Cloudflare Workers, with one server route (the assessment form) arriving in M3. The site is itself the studio's main proof of quality, so craft, accessibility and honesty matter more than speed.

## Before you change anything

- **Work milestone by milestone.** The plan is in `docs/operations.md`. Each milestone (M0–M5) needs explicit approval from the partners before it starts. Don't start work from a later milestone early.
- **Check `docs/decision-register.md`.** Don't reopen an Approved decision without being asked. If a change needs a new decision, add it as Proposed and ask.
- **Branch from `main`** and open a pull request. Never push to `main` directly. Commit, push or open pull requests only when a partner asks.

## Hard rules

1. **No invented proof.** Never write testimonials, client names, logos, metrics, awards or results that aren't real and approved. Label examples as concept work, invented examples, or real work shared anonymously with permission (never a real organization's name without permission).
2. **Tokens only.** Colors, type, spacing, radii and strokes come from the design system tokens (`docs/design-system.md`). No raw values in components.
3. **Accessibility is WCAG 2.2 AA, at minimum.** That means visible focus, labeled fields, `aria-describedby` errors, 44px targets, reduced-motion support, and nothing that appears only through color or animation.
4. **Budgets are limits, not goals.** No more than 15 KB of JavaScript per page and 500 KB for the homepage. LCP under 2.0s, CLS under 0.05, INP under 200ms, Lighthouse 95 or higher.
5. **No new dependencies without approval.** Pin exact versions, choose releases at least two weeks old, and record the decision in the register.
6. **Never commit secrets.** API keys live in Cloudflare secrets and local `.dev.vars` (git-ignored). Only `.env.example` holds placeholders.
7. **Write in the voice guide.** Plain, specific and understated (`docs/brand-and-voice.md`). AI is never a headline.
8. **Privacy.** No cookies and no third-party trackers. Collect only the approved form fields. Keep the privacy page true to the code.

## Commands

- `npm run verify` runs the type check, build, HTML validation, link check and size budgets.
- `npm run verify:all` adds the Playwright and axe tests and Lighthouse, which is everything CI runs. Run it before asking for review. The first time, run `npx playwright install chromium`.
- `npm run dev` starts local development. `npm run preview` previews with Cloudflare's runtime.

## Layout

- `src/pages`: one file per route. `src/layouts`, `src/components`: Astro components with scoped CSS.
- `src/content`: Markdown content collections (services, work, summaries). Schemas are in `src/content.config.ts`.
- `src/site.ts`: site-wide settings (navigation, email, the pre-launch flag).
- `tests/`: Playwright and axe tests. Add every new route to `tests/pages.ts`, and remove it from `linkinator.config.json`'s skip list.
- `src/styles`: tokens.css and base layers. `public`: fonts, favicons, robots.txt, `_headers`.
- `docs`: the source of truth for decisions. Update it when behavior changes.
