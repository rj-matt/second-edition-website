# Decision register

Statuses: **Approved** · **Proposed** · **Open** · **Deferred** · **Rejected** · **Superseded**. Add new decisions at the end, and never renumber.

## Strategy and content

| # | Decision | Status | Date |
| --- | --- | --- | --- |
| D1 | Work happens in the `second-edition-website` repository, branching from `main` | Approved | 2026-12-05 |
| D2 | Public category label: "digital presence studio" | Approved (default) | 2026-12-05 |
| D3 | Primary action: request a free preliminary assessment | Approved | 2026-12-05 |
| D4 | Staged launch, with Stage 1 in about six working weeks | Approved | 2026-12-05 |
| D5 | Brand identity and website direction developed together | Approved | 2026-12-05 |
| D6 | Proof at launch: real client projects plus clearly labeled concept work | Approved | 2026-12-05 |
| D7 | Services presented as five engagements (Assessment, Refresh, Transformation, Launch, Care). The six pillars appear in plain words as "What we work on." | Approved (default) | 2026-12-05 |
| D8 | Publishing prices | Deferred to Stage 2 | 2026-12-05 |
| D9 | Domain name | Open: availability and trademark check by the partners | — |
| D12 | Free tier: a 1–2 page summary (what's working, 3–5 prioritized observations, a quick win, a next step), a 60–90 minute cap, an optional 20–30 minute call, no scores, no budget question | Approved | 2026-12-05 |
| D13 | Featured audiences: local services and retail, churches and nonprofits. Professional practices welcome. | Approved | 2026-12-05 |
| D14 | Public journey framework: discover → understand → trust → engage → act | Approved | 2026-12-05 |
| D15 | Name-collision and trademark risk for "Second Edition" (bookstores, consignment shops) | Open: check before buying the domain | — |
| D16 | Launch with 2–3 case studies, each with written client permission | Approved (permissions Open) | 2026-12-05 |
| D19 | Working headline "Bring the quality of your work into view." The tagline moves to About. | Approved (default) | 2026-12-05 |
| D20 | Four commitments: you own it, you can edit it, you'll know the costs, it's written down | Proposed: partners to confirm each is true | — |
| D30 | Turnaround for the free summary (proposed: 5 business days) | Open | — |

## Brand and design

| # | Decision | Status | Date |
| --- | --- | --- | --- |
| D17 | Creative direction: Test Window hybrid | Approved | 2026-12-05 |
| — | Hallmark as a standalone direction | Rejected (its commitments and warmth were borrowed) | 2026-12-05 |
| — | Alignment direction | Rejected | 2026-12-05 |
| D18 | Accent: rust copper (`copper-600` / `copper-400`). The green patina reading is dropped. | Approved (default) | 2026-12-05 |
| D21 | The prototype E-in-S is the working mark for Stage 1 | Approved (provisional) | 2026-12-05 |
| D21a | Full brand refinement | Deferred to Stage 2 | 2026-12-05 |
| D25 | Vector (SVG) mark: redrawn by the Strategist, or a temporary trace by Claude | Open (needed by Jan 8) | — |
| D28 | Light theme only in Stage 1 | Proposed | 2026-12-05 |
| D29 | No icon library; glyphs beside text labels | Proposed | 2026-12-05 |

## Structure

| # | Decision | Status | Date |
| --- | --- | --- | --- |
| — | Multipage site with a narrative homepage (one page rejected) | Approved | 2026-12-05 |
| — | Stage 1 page set as listed in information-architecture.md | Approved | 2026-12-05 |
| — | Selective services (e-commerce, CRM, paid ads, advanced automation) hidden until validated | Approved | 2026-12-05 |
| — | The sample summary uses a fictional organization, clearly labeled | Approved (default) | 2026-12-05 |

## Technical

| # | Decision | Status | Date |
| --- | --- | --- | --- |
| D10 | When to move the repository to a GitHub organization | Superseded by D24 | 2026-12-05 |
| D11 | Framework, hosting and CMS | Superseded by D26 | 2026-12-05 |
| D26 | Stack: Astro 7, Cloudflare Workers (free), plain CSS, Markdown content, Turnstile, Resend, Cloudflare Web Analytics | Approved | 2026-12-05 |
| — | Vercel Hobby, GitHub Pages, Next.js, Squarespace or Webflow for this site | Rejected | 2026-12-05 |
| — | Tailwind, React, GSAP | Rejected for Stage 1 | 2026-12-05 |
| — | A CMS | Deferred to Stage 2 (Git-based editor if needed) | 2026-12-05 |
| D22 | Business email: Zoho Mail Forever Free | Approved | 2026-12-05 |
| D23 | Requests kept as email plus a D1 copy, with 12-month retention | Approved | 2026-12-05 |
| D24 | Move the repository to a GitHub organization before launch (M5), then reconnect Cloudflare | Approved | 2026-12-05 |
| D27 | M0 deploys static assets only. The Cloudflare adapter is added in M3 with the first server route. | Approved (implementation detail) | 2026-12-05 |
| D31 | Booking tool for the optional call (Zoho Bookings or Cal.com) | Open: decided in M3 after a terms check | — |
| D32 | Dependencies: astro 7.4.13; dev dependencies @astrojs/check 0.9.12, typescript 6.0.3, wrangler 4.166.0, html-validate 11.21.1, linkinator 8.1.0. All pinned, all released at least two weeks before install. | Approved (M0) | 2026-12-05 |
