# Design system

The Stillwater brief (D50) sets the visual identity. The Second Edition Design System artifact still shows the earlier Test Window hybrid and is due an update. This file mirrors the tokens, which are implemented as custom properties with the same names in [`src/styles/tokens.css`](../src/styles/tokens.css). If they disagree, update all three in the same pull request. The built components can be reviewed at `/gallery` (noindex, not linked).

## Color: Stillwater (D50, light theme only)

Components use the semantic tokens, never the five palette colors directly. `npm run check:contrast` verifies every pairing below.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `surface` | Porcelain `#f1efe7` | Page ground (about 45–50%) | — |
| `surface-alt` | `#e6e2d6` (derived) | Alternate bands | — |
| `surface-raised` | `#f8f7f2` (derived) | Form fields | — |
| `surface-deep` | Deep Stillwater `#293b3c` | Dark bands, footer, primary button (about 30–35%) | — |
| `ink` | Deep Stillwater `#293b3c` | Headings and body text | 10.2:1 |
| `ink-soft` | `#3f5455` (derived) | Secondary text | 7.0:1 (6.2:1 on alt) |
| `ink-muted` | `#536665` (derived) | Captions, help text, input borders | 5.3:1 (4.7:1 on alt) |
| `accent` | Weathered Teal `#546f6d` | Emphasis, large text (about 10–15%) | 4.7:1 (large only on alt) |
| `accent-text` | `#4a6362` (derived) | Small accent text, labels, links | 5.6:1 (5.0:1 on alt) |
| `mist` | Sea Mist `#a3b3aa` | Artwork (about 5–10%); text only on deep | 5.4:1 on deep |
| `sand` | Sandstone `#c1b6a0` | Hallmark, fine metallic lines (about 2–5%); text only on deep | 5.9:1 on deep |
| `sand-text` | `#6e5f47` (derived) | Warm small text on light grounds | 5.4:1 (4.8:1 on alt) |
| `rule` | `#d3cdbf` (derived) | Decorative hairlines only | — |
| `on-deep` / `on-deep-soft` | Porcelain / Sea Mist | Text on dark bands | 10.2:1 / 5.4:1 |
| `focus` / `focus-on-deep` | Deep Stillwater / Sandstone | Focus rings on light / dark grounds | 10.2:1 / 5.9:1 |
| `error` / `success` | `#a1302a` / `#2f6b4f` | Form states, always with words | 6.1:1 / 5.5:1 |

## Type

| Style | Family | Size / line height | Weight |
| --- | --- | --- | --- |
| `display-xl` | Instrument Sans | 64px / 1.0 (40px on phones) | 500 |
| `display-l` | Instrument Sans | 44px / 1.05 (34px on phones) | 500 |
| `heading-1` | Instrument Sans | 32px / 1.15 (26px on phones) | 500 |
| `heading-2` | Instrument Sans | 24px / 1.2 | 600 |
| `heading-3` | Instrument Sans | 19px / 1.3 | 600 |
| `body-l` | Figtree | 19px / 1.6 | 400 |
| `body` | Figtree | 17px / 1.6 | 400 |
| `body-s` | Figtree | 15px / 1.5 | 400 |
| `button` | Figtree | 15px / 1.2 | 600 |
| `label` | DM Mono | 12px / 1.4, uppercase, 0.08em tracking | 500 |
| `annotation` | DM Mono | 12px / 1.4, 0.04em tracking | 400 |

## Scales

- **Spacing:** `space-1` 4px · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 24 · `space-6` 32 · `space-7` 48 · `space-8` 64 · `space-9` 96 · `space-10` 128.
- **Radius:** `radius-0` 0 (default) · `radius-s` 2px (inputs) · `radius-pill` 999px (buttons only).
- **Stroke:** `stroke-hairline` 1px · `stroke-strong` 1.5px · `stroke-focus` 2px.
- **Layout:** `content-max` 1200px · `measure` 68ch · `measure-lede` 60ch · `target-min` 44px. Breakpoints are 640, 960 and 1200px.

## Rules

- Structure comes from rules (lines), not boxes or shadows. There are no drop shadows.
- The test-window motif appears once per screen at most, framed in an ink hairline. It belongs to the assessment, and the area outside it is never shown as dirty or broken (D50).
- Motion is slow and purposeful (`--duration-slow` 1400ms, `--ease-settle`). The test window's aperture opens once when it first comes into view. Elements are finished at rest, and the script only rewinds ones that start off screen, so content never waits on JavaScript. With reduced motion, nothing moves (D60).

## Graphic devices (Stillwater Phase 3, D59)

All are SVG and CSS in `src/components/art/`, drawn from the tokens, decorative (`aria-hidden`), and shown at `/gallery`.

| Component | Device | Use |
| --- | --- | --- |
| `HeroPlanes` | Layered perspectives | Hero artwork: translucent sea-glass planes, a Sandstone edge, a website composition etched in the back plane |
| `OrganicBoundary` | Organic boundaries | Sweeping curve between two bands, with an optional Sandstone line |
| `StageLine` | Alignment | Stages on one shared axis: horizontal from 760px, vertical below; an ordered list underneath |
| `TestWindow` | Test window | The assessment: a clear aperture over an atmospheric field, with a tidy listing inside |
| `Convergence` | Convergence | Six capabilities on one organic ring joined to a shared centre; pair it with a text list |
| `Hallmark` | Hallmark | The monogram in Sandstone inside a fine ring, beside the commitments |

## Homepage composition (Stillwater Phase 4, D61–D63)

- **Rhythm:** porcelain hero → deep band → porcelain → alternate band → porcelain → alternate band → deep closing. Organic boundaries join each change to or from a deep band, and the closing band runs straight into the footer (`joinFooter` on `BaseLayout`), crossed by the footer's Sandstone curve.
- **Hero:** copy on the left over porcelain; the artwork fills the right 64% and fades in from the top, so it never sits behind the header links. On phones the artwork moves below the copy.
- **Capabilities:** `Capabilities.astro` pairs the text list with the convergence drawing. With JavaScript, each title becomes a toggle button (`aria-pressed`); selecting one, or pointing at it, brings its spoke and node forward while the others recede. Labels keep full contrast. Without JavaScript it's a plain list of headings.
- **One action per composition:** the hero and the closing each have one button; the test window section has one text link.

## Page building blocks (Stillwater Phase 5, D64)

- **`Hero`:** eyebrow, the page's h1 at display size, a lede and at most one action. Artwork goes in the `art` slot, beside the copy from 960px and below it on phones (the Assessment page uses the test window).
- **`Section`:** `tone` sets the ground (`default`, `alt` or `deep`); put an `OrganicBoundary` above and below a deep band. `split` puts the heading in a narrower left column from 960px. Section headings are display-l.
- **`CTABand`:** the closing invitation. It brings its own boundary (`from` names the ground above) and runs into the footer, so the page sets `joinFooter`. Home, About and the gallery end with one; pages that end in a form don't.
- **`StageLine`** also carries short ordered sequences on light grounds, such as the three next steps on the confirmation page.
- **404:** the full shell, so a broken link still leads everywhere.

- No icon library. Use the glyphs → ↗ ↓ × beside text labels; ↗ marks the assessment call to action (D57).
- The component specifications (shell, actions, content blocks, forms) are in the design system artifact's Components section.
