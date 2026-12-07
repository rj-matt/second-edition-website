# Design system

The Stillwater brief (D50) sets the visual identity. The Second Edition Design System artifact still shows the earlier Test Window hybrid and is due an update. This file mirrors the tokens, which are implemented as custom properties with the same names in [`src/styles/tokens.css`](../src/styles/tokens.css). If they disagree, update all three in the same pull request. The built components can be reviewed at `/gallery` (noindex, not linked).

## Color: Pacific Stillwater (D65, light theme only)

Six palette colors: Deep Pacific `#1d343d`, Petrol `#355c65`, Tidal `#648c91`, Sea Glass `#a4bbb9`, Sandstone `#b7a689` and Porcelain `#f1efe7`. Components use the semantic tokens below, never the palette directly.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `surface` | Porcelain `#f1efe7` | Page ground (about 45–50%) | — |
| `surface-alt` | `#e6ece9` (derived) | Alternate bands | — |
| `surface-raised` | `#f8f7f2` (derived) | Form fields | — |
| `surface-deep` | Deep Pacific `#1d343d` | Dark bands, footer, primary button (about 30–35%) | — |
| `ink` | Deep Pacific `#1d343d` | Headings and body text | 11.3:1 |
| `ink-soft` | `#2e4a52` (derived) | Secondary text | 8.2:1 (7.9:1 on alt) |
| `ink-muted` | `#4a646a` (derived) | Captions, help text, input borders | 5.5:1 (5.3:1 on alt) |
| `accent` / `accent-text` | Petrol `#355c65` | Emphasis, the serif accent, labels, links (about 10–15%) | 6.4:1 (6.1:1 on alt) |
| `tidal` | Tidal `#648c91` | Artwork only, never text | 3.2:1 |
| `mist` | Sea Glass `#a4bbb9` | Artwork (about 5–10%); text only on deep | 6.5:1 on deep |
| `sand` | Sandstone `#b7a689` | Hallmark, fine lines (about 2–5%); text only on deep | 5.5:1 on deep |
| `sand-text` | `#6b5a3e` (derived) | Warm small text on light grounds | 5.8:1 (5.6:1 on alt) |
| `rule` | `#ccd5d2` (derived) | Decorative hairlines only | — |
| `on-deep` / `on-deep-soft` | Porcelain / Sea Glass | Text on dark bands | 11.3:1 / 6.5:1 |
| `focus` / `focus-on-deep` | Deep Pacific / Sandstone | Focus rings on light / dark grounds | 11.3:1 / 5.5:1 |
| `error` / `success` | `#a1302a` / `#2f6b4f` | Form states, always with words | 6.1:1 / 5.5:1 |

## Type

| Style | Family | Size / line height | Weight |
| --- | --- | --- | --- |
| `display-xl` | DM Sans | 64px / 1.0 (40px on phones) | 500 |
| `display-l` | DM Sans | 44px / 1.05 (34px on phones) | 500 |
| `heading-1` | DM Sans | 32px / 1.15 (26px on phones) | 500 |
| `heading-2` | DM Sans | 24px / 1.2 | 600 |
| `heading-3` | DM Sans | 19px / 1.3 | 600 |
| `body-l` | DM Sans | 19px / 1.6 | 400 |
| `body` | DM Sans | 17px / 1.6 | 400 |
| `body-s` | DM Sans | 15px / 1.5 | 400 |
| `button` | DM Sans | 15px / 1.2 | 600 |
| `label` | DM Mono | 12px / 1.4, uppercase, 0.08em tracking | 500 |
| `annotation` | DM Mono | 12px / 1.4, 0.04em tracking | 400 |
| serif accent | DM Serif Display italic | Inherits the heading's size | 400 |

**The serif accent** (`.serif`, or the `serif` prop on `Section` and `CTABand`) sets the last word or two of a headline in DM Serif Display italic, in `accent` on light grounds and `mist` on deep bands. It's used four times: "Digital Presence." (Home hero, D66), "possible." (Home, the test window), "seen." (Home closing) and "our name." (About). Never a whole heading, body text or buttons. The wordmark keeps Instrument Sans (D65).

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
| `HeroPlanes` | Layered perspectives | The drawn version of the hero planes, kept for the gallery; Home now uses the generated hero image (D65) |
| `OrganicBoundary` | Organic boundaries | Sweeping curve between two bands, with an optional Sandstone line |
| `StageLine` | Alignment | Stages on one shared axis: horizontal from 760px, vertical below; an ordered list underneath |
| `TestWindow` | Test window | The assessment: a clear aperture drawn in SVG over the generated field image, with a tidy listing inside |
| `DeepField` | Oceanic depth | The generated field behind deep bands (`band`) and the closing band (`closing`) |
| `Convergence` | Convergence | Six capabilities on one organic ring joined to a shared centre; pair it with a text list |
| `Hallmark` | Hallmark | The monogram in Sandstone inside a fine ring, beside the commitments |

## Homepage composition (Stillwater Phase 4, D61–D63)

- **Rhythm:** porcelain hero → deep band → porcelain → alternate band → porcelain → alternate band → deep closing. Organic boundaries join each change to or from a deep band, and the closing band runs straight into the footer (`joinFooter` on `BaseLayout`), crossed by the footer's Sandstone curve.
- **Hero:** copy on the left over porcelain; the artwork fills the right 64% and fades in from the top, so it never sits behind the header links. Below 960px the artwork moves under the copy: beside it at tablet widths, the planes ran behind the end of the lede (Phase 6).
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

## Artwork images (D65)

Generated from the prompts in the Pacific review and kept in `src/assets/pacific/`. Astro serves them as responsive WebP. Text, logos and headlines are never part of an image.

| File | Where | Preparation |
| --- | --- | --- |
| `hero.webp` | Home hero, right side; below the copy on phones | Flat areas matched to Porcelain; fades in at the top, the copy side and the bottom |
| `window.webp` | Behind the test window aperture | Flat area matched to Porcelain |
| `deep-band.webp` | Deep bands (Home presence, Assessment areas, About name story) | Softened, and the glow toned down so Sea Glass text keeps 4.8:1 anywhere |
| `closing.webp` | The closing band | As above; fades into the footer |
| `public/share.jpg` | Link previews (once `site` is set) | Headline and wordmark composited onto the share artwork, 2400 × 1260 |

## Accessibility checks (Phase 6)

Run on every page at phone and desktop sizes, in addition to axe and Lighthouse in CI:

- **Keyboard:** every stop has a visible 2px ring, is on screen and isn't covered; the skip link comes first. Standalone links and buttons are at least 44px tall, checkboxes 24px.
- **Reflow:** no sideways scrolling at 320px (1280px at 400% zoom), including with the wider text spacing of WCAG 1.4.12. Headings wrap long words.
- **Text over images:** measured on the rendered page at 390, 760, 900, 1024, 1280, 1440 and 1920px. The lowest is 4.76:1, Sea Glass text over a deep field.
- **Reduced motion:** nothing moves, and every state is complete at rest.
- **Open:** errors use the browser's own validation. Inline messages linked with `aria-describedby` and an error summary aren't built yet.
