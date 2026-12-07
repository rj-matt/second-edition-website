# Decision register

Statuses: **Approved** · **Proposed** · **Open** · **Deferred** · **Rejected** · **Superseded**. Add new decisions at the end, and never renumber.

## Strategy and content

| # | Decision | Status | Date |
| --- | --- | --- | --- |
| D1 | Work happens in the `second-edition-website` repository, branching from `main` | Approved | 2026-12-05 |
| D2 | Public category label: "digital presence studio" | Superseded by D45 | 2026-12-05 |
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
| D19 | Working headline "Bring the quality of your work into view." The tagline moves to About. | Superseded by D46 | 2026-12-05 |
| D20 | Four commitments: you own it, you can edit it, you'll know the costs, it's written down | Approved (see D55) | 2026-12-06 |
| D30 | Turnaround for the free summary (proposed: 5 business days) | Open | — |

## Brand and design

| # | Decision | Status | Date |
| --- | --- | --- | --- |
| D17 | Creative direction: Test Window hybrid | Superseded by D50 | 2026-12-05 |
| — | Hallmark as a standalone direction | Rejected (its commitments and warmth were borrowed) | 2026-12-05 |
| — | Alignment direction | Rejected | 2026-12-05 |
| D18 | Accent: rust copper (`copper-600` / `copper-400`). The green patina reading is dropped. | Superseded by D50 | 2026-12-05 |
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
| — | The sample summary uses a fictional organization, clearly labeled | Superseded by D41 | 2026-12-05 |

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
| D33 | Fonts use Astro's built-in Fonts API with the Google provider. Files are downloaded at build time and served from our own domain, so visitors never contact Google and no font package is needed. | Approved (M1) | 2026-12-05 |
| D34 | Test dev dependencies: @playwright/test 1.65.1, playwright-core 1.65.1 (pinned so @axe-core/playwright shares it), @axe-core/playwright 4.14.0, @lhci/cli 0.16.1. All in the approved plan; all released at least two weeks before install. | Approved (M1) | 2026-12-05 |
| D35 | Security override: `ws` pinned to 8.23.0 under wrangler's miniflare. This fixes a high-severity advisory (GHSA-37g9-w4hg-h9qr) without taking a wrangler release under two weeks old. Remove it when wrangler is upgraded. Five moderate advisories remain in @lhci/cli's dev-only toolchain (glob, minimatch, rimraf), with no non-breaking fix. Production dependencies have zero advisories. | Approved (M1) | 2026-12-05 |
| D36 | `navy-500` darkened from #5b6b82 to #56657c. The axe tests found 4.3:1 on `ivory-200` bands. It's now 4.7:1 on ivory-200 and 5.2:1 on ivory-100. | Approved (M1) | 2026-12-05 |
| D37 | The component gallery is at `/gallery` (noindex, not linked). Keep or remove it at launch. | Open (decide in M5) | — |
| D38 | The header is sticky from the top of the page, not only after the hero. It's simpler, with no scroll script, and keeps the assessment button reachable. | Superseded by D57 | 2026-12-05 |
| D39 | The phone menu is a native modal `<dialog>`. Without JavaScript, the Menu link jumps to the footer navigation, which lists every page. | Approved (M1) | 2026-12-05 |
| D40 | The link check skips the not-yet-built Stage 1 routes in `linkinator.config.json`. Remove each route from the list as its page lands in M2. | Approved (M1) | 2026-12-05 |
| D41 | The sample summary is a real preliminary assessment (a church in Pleasant Hill, CA), anonymized and published only with the church's written permission. The real name never appears in the repository or on the site. Ask once to cover both the sample and the church's case study. | Approved | 2026-12-05 |
| D42 | Understand → Refine → Create → Sustain is the client delivery process (Home). It sits alongside the assessment method (D14), which stays discover → understand → trust → engage → act. | Approved | 2026-12-05 |
| D43 | Temporary demo on GitHub Pages at `rj-matt.github.io/second-edition-website` so the partners can show the site before branding work. The repository is made public for it, by the partners' choice (GitHub Free only publishes Pages from public repositories). Forms are previews that send nothing (`site.formsLive: false`). Production stays on Cloudflare (D26); remove `.github/workflows/pages.yml` when Cloudflare is live. | Approved | 2026-12-05 |
| D44 | `copper-600` darkened from #9a5b3a to #8f5337. The axe tests found 4.2:1 on `ivory-200` bands. It's now 4.8:1 on ivory-200 and 5.3:1 on ivory-100. | Approved | 2026-12-05 |
| D45 | Public category label: "Creative strategy partners" ("a creative strategy partnership"). The assessment is the entry point, not the brand: "a creative strategy partnership, not an auditing company." | Approved | 2026-12-05 |
| D46 | Tagline "Your business, in its finest edition." retired. Home headline: "Make your best impression online." | Superseded by D51 | 2026-12-05 |
| D47 | The partners' rewrite in the Page Drafts doc sets the site voice: polished, with short headings ending in periods. Capabilities are trimmed to launch scope (no "digital marketing" or "automation"). | Approved | 2026-12-05 |
| D48 | The confirmation page moves from `/assessment/received` to `/request-received`. A page file and a folder both named `assessment` would break `/assessment` on static hosts. | Approved | 2026-12-05 |
| D49 | Until Services, Work, Privacy and Accessibility pages exist, the navigation shows About and Contact only, and the footer has no legal links. | Approved (temporary) | 2026-12-05 |
| D50 | Visual identity: Stillwater, Pacific Modernism (the partners' brief and Reference 01). It uses Deep Stillwater, Weathered Teal, Sea Mist, Sandstone and Porcelain as semantic tokens, plus derived text-safe tones checked by `npm run check:contrast`. Instrument Sans replaces Familjen Grotesk for display; Figtree and DM Mono stay. It supersedes D17, D18, D36 and D44. | Approved | 2026-12-06 |
| D51 | Hero headline "Your business, in its finest edition." returns, as the Stillwater brief specifies. | Superseded by D66 | 2026-12-06 |
| D52 | Stillwater artwork is drawn in code as SVG for now. Rendered images from the Brand & Marketing Strategist can replace pieces later (WebP, about 150 KB each at most). | Approved | 2026-12-06 |
| D53 | Selected work stays hidden until the church's written permission is on file. It's named only if that permission covers naming. | Approved | 2026-12-06 |
| D54 | Navigation: Approach and Services link to sections on the homepage, About links to its page, and Work is hidden until a project can be published. | Approved | 2026-12-06 |
| D55 | The commitments use the four original lines from the Stillwater brief: You own it. You can edit it. You'll know the costs. It's written down. | Approved | 2026-12-06 |
| D56 | Mark: keep the E-in-S prototype rather than the stacked-line S shown in the references. The vector redraw (D25) is still open. | Approved | 2026-12-06 |
| D57 | Header (Stillwater Phase 2): the header is part of the page's top composition rather than a sticky bar or a floating rounded container, as the Stillwater brief asks. It holds the monogram with the lowercase "second edition" wordmark (Instrument Sans), Approach · Services · About, and one outlined "Request an assessment ↗" button. An `overlay` option with a light tone lets it lie over dark hero artwork in Phase 4. | Approved | 2026-12-06 |
| D58 | Footer (Stillwater Phase 2): a Deep Stillwater band with soft radial light and one fine Sandstone curve (the organic boundary device), with Explore and Contact columns. | Approved | 2026-12-06 |
| D59 | Stillwater Phase 3: the graphic devices are reusable SVG and CSS components in `src/components/art/` (HeroPlanes, OrganicBoundary, StageLine, TestWindow, Convergence, Hallmark), drawn from tokens and decorative to assistive technology. The capabilities interaction (select to highlight) comes in Phase 4. | Approved | 2026-12-06 |
| D60 | Motion: slow-settle tokens (`--duration-slow`, `--ease-settle`). Reveals rewind only elements that start off screen and play once in view. Content is complete at rest and without JavaScript. Reduced motion disables them. | Approved | 2026-12-06 |
| D61 | Homepage header (Stillwater Phase 4): the header stays on the porcelain ground above the hero artwork instead of lying over it. Over the artwork the links would sit on light and dark areas that shift with the screen width, so their contrast couldn't be guaranteed. The artwork fades in just below the header, so the two still read as one composition. Revises the overlay plan in D57. | Approved | 2026-12-06 |
| D62 | Capabilities interaction: each capability title becomes a toggle button with JavaScript. Selecting one highlights its spoke and node in the convergence drawing; the descriptions are always visible, so nothing depends on the interaction. | Approved | 2026-12-06 |
| D63 | Homepage copy for Stillwater: the hero keeps one action (the secondary "Explore our approach" link is dropped, as the brief asks for a single call to action). "See what's possible." introduces the assessment, using the approved closing text. The closing uses the "Good work deserves to be seen." section, so the "Start with a conversation." heading is retired. | Approved | 2026-12-06 |
| D64 | Stillwater Phase 5: Assessment, About, Contact, the confirmation page and the 404 page use the shared Stillwater blocks. `Hero` takes artwork in a slot, `Section` gains `tone` and `split`, and `CTABand` becomes the closing band that runs into the footer. The Assessment hero shows the test window and its five areas sit on the stage line; About tells the name story in a deep band and signs the partnership with the hallmark; the 404 page gets the full shell. Copy, forms and form behavior are unchanged. | Approved | 2026-12-06 |
| D65 | Pacific Stillwater refinement (the partners' brief). **Palette:** Deep Pacific, Petrol, Tidal, Sea Glass, Sandstone and Porcelain replace the Stillwater values, with derived text-safe tones checked by `npm run check:contrast`; Tidal is for artwork only. **Type:** the DM family, chosen by the partners: DM Sans for headings and text (replacing Instrument Sans and Figtree), DM Serif Display italic for a serif accent on the last word or two of four headlines ("edition.", "possible.", "seen.", "our name."), DM Mono unchanged; all SIL OFL 1.1. The "second edition" wordmark stays in Instrument Sans, as a logo asset, until the partners decide on the wordmark explorations. **Artwork:** generated images replace the drawn hero planes on Home and the test window's field (its aperture stays in SVG), and add soft oceanic fields behind the deep bands and the closing band. They're prepared so Sea Glass text keeps at least 4.8:1 anywhere on them, and fade into `--surface-deep` at their edges. A share image (2400 × 1260 JPEG) is announced once `site` is set. Supersedes D50's palette and type, and D52's "drawn in SVG" for these pieces. | Approved | 2026-12-06 |
| D66 | Final homepage hero copy, from the partners: the headline "Designing your Digital Presence." and the lede "We integrate strategy, design and technology to shape how you are discovered, understood and experienced online." Used word for word, including "Digital Presence" in capitals, and not edited unless a partner asks. The serif accent moves to "Digital Presence.", and the share image carries the new headline. Supersedes D51. | Approved | 2026-12-06 |
| D67 | Logo family (Phase 7): the wordmark is live text, "second" in DM Sans and "edition" in DM Serif Display italic (Petrol on light grounds on screen, since the supplied Tidal is only 3.2:1 at header sizes; Sea Glass on deep), matching the supplied lockups. The mark is cut from the supplied files: the gradient version in the header, the ink version as a recolorable mask elsewhere and in the favicon. The Hallmark uses the new mark with a single Sandstone hairline ring. The closing band is signed with the mark, large and cropped. Instrument Sans and the prototype mark are retired. Interim rasters until the SVG redraw (D25). | Approved | 2026-12-06 |
| D68 | Controls are square-cornered and architectural: buttons and header controls use the 2px radius, and forward links end in an arrow. The pill radius token is removed. | Approved | 2026-12-06 |
| D69 | Organic boundaries are used once per page at most, where the page turns into its closing band. Every other band meets its neighbours at a straight edge. | Approved | 2026-12-06 |
| D70 | Selected work starts as clearly labelled concept studies until real client work has written permission (Phase 10). | Approved | 2026-12-06 |
| D71 | Stillwater Phase 8: the homepage's assessment section shows an interactive transformation demo in place of the test window. An invented bakery, Fennel & Rye, appears before and after a refresh in its search listing, homepage and custom-cake inquiry. Built in real HTML and CSS, always labelled "Invented example", with fictional details only (a `.example` web address, a 555-01xx phone number). The screens are decorative; captions and a "What changed" list tied to the five stages carry the meaning. The Assessment page keeps the test window. The demo copy is Claude's draft for the partners to edit. | Approved | 2026-12-07 |
| D72 | Stillwater Phase 9: the art-led sections. **Capabilities:** glass forms replace the convergence drawing (removed). Each capability has its own recognisable glass object (a seal for Identity, a phone for Experience, a lens for Media, a map pin for Visibility, a stepped plinth for Infrastructure, linked rings for Systems). At rest the six sit together, three over three in the list's order, as the complete picture; selecting a capability brings its object up to fill the frame while the others fade. The list is compact so all six fit on one screen. (Revised after review: the first version, six translucent ribbon layers that faded, read as too abstract and didn't overlay exactly; a ribbon form as the resting picture was a leftover of that idea.) **Approach:** each step has a picture of one glass form at a different stage, from loose ribbons (Understand) to resolved (Create), then set on a Deep Pacific plinth with a Sandstone ring (Sustain), so the last two read differently. **Closing band:** the mark cast in glass on Deep Pacific replaces the flat gradient mark. All generated in ChatGPT on Dec 7 from Claude's prompts (the mark from the partners' gradient file), prepared to the Pacific grounds, and decorative; the words beside them carry the meaning. Supersedes D52's "drawn in SVG" for the capabilities device. | Approved | 2026-12-07 |
| D73 | Transformation demo "after" screens are the partners' mockups: generated images of Fennel & Rye's listing, homepage and custom-cake form, supplied on Dec 7 and cropped to the inner screen at 9:16. The demo's phone frame is now 9:16 for both states. The "before" screens stay in HTML and CSS; the coded "after" screens and the `demo-bakery-*` tokens are removed. Captions and "What changed" notes now match the pictures (daily hours, photos, Menu and Order ahead, a reply within one to two business days). Images are decorative inside the aria-hidden stage; the words beside them carry the meaning. Refines D71's "built in real HTML and CSS" for the after state. | Approved | 2026-12-07 |
| D74 | Before sharing (partner review, Dec 7). **Hero:** the full lockup leads at display size and the tagline becomes a subtitle at `size-heading-1`; its words stay as D66 set them, and it stays the page's h1. **Header:** below 960px the assessment button is removed, leaving the lockup and Menu; its ↗ arrow rendered as an emoji on iPhone, so arrows are now → everywhere. Desktop keeps the button. On Home the header bar leaves out the lockup, since the hero sets it large just below; every other page and the phone menu keep it. **Transformation demo:** before and after sit side by side (stacked on phones) instead of a Before/After switch, which was confusing; both captions show. **Capabilities:** selecting an area shows a short blurb on what it covers, under the art from 960px and under the selected item on phones; at rest a hint says to choose one. Each area's subtitle is now the question it answers ("What happens after someone reaches out?"), replacing the descriptive lines so subtitle and blurb don't repeat each other. The questions and blurbs are Claude's draft for the partners to edit. Refines D57 and D71. | Approved | 2026-12-07 |
