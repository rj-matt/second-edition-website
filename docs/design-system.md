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
| `display-2xl` | DM Sans | 88px / 1.0 (44px on phones); one statement per page at most (Phase 7) | 400 |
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
| wordmark | DM Sans + DM Serif Display italic | 22px (28px in the footer); "edition" at 1.06em | 400 |

**The serif accent** (`.serif`, or the `serif` prop on `Hero`, `Section`, `Capabilities` and `CTABand`, which all render through `Accented`) sets one word of each h1 and h2 in DM Serif Display italic, wherever it falls, in `accent` on light grounds and `mist` on deep bands (D76): "A more *considered* approach.", "The *complete* picture.", "Built for you. *Owned* by you." The Home hero's tagline is the one exception: plain sans, so the lockup above it is the one mixed-face element (D78). A place name such as "Bay Area." counts as one word. One per heading, never more; a one-word heading may be all accent ("*Questions.*"). Never body text, h3s or buttons. The wordmark's "edition" is set in the same face, but it's part of the logo, not an accent (D67).

## Scales

- **Spacing:** `space-1` 4px · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 24 · `space-6` 32 · `space-7` 48 · `space-8` 64 · `space-9` 96 · `space-10` 128.
- **Radius:** `radius-0` 0 (default) · `radius-s` 2px (inputs, buttons and header controls). There is no pill radius: controls are square-cornered and architectural (D68).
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
| `OrganicBoundary` | Organic boundaries | Sweeping curve with an optional Sandstone line. Once per page at most, into the closing band (D69) |
| `StageLine` | Alignment | Stages on one shared axis: horizontal from 760px, vertical below; an ordered list underneath. Now for short sequences on light grounds only |
| `JourneyRibbon` | Audience journey (D78) | The five audience outcomes under the partners' glass ribbon artwork, a faint twist at Discover gathering to a full fold at Act, with a registration point on its lower edge and a leader line down to each label (SVG over the picture). From 760px the labels stand in five columns, each starting on its line (20% into the column); on phones the ribbon sits on top and the labels are listed beneath. Draws in once, left to right, on entering view; static with reduced motion or without JavaScript. Home only |
| `StageRipple` | Still water (D76) | The five stages as rings spreading over water: Discover the widest ring, Act at the centre. Rings are CSS hairlines in `mist` that brighten towards the centre and fade as they curve away. Each stage is its name, with the number beside it, over its description. From 960px they run sideways in one row, each inside the left side of its ring, the arcs shrinking towards Act; below that they stack under shallower rings (D77). An ordered list underneath. Deep bands only. Now the Assessment page's five areas only |
| `TestWindow` | Test window | The assessment: a clear aperture drawn in SVG over the generated field image, with a tidy listing inside. On the Assessment page and the gallery; Home uses the transformation demo instead (D71) |
| `DeepField` | Oceanic depth | The generated field behind deep bands |
| `CapabilityArt` | Convergence | One glass object per capability, shown together at rest; the selected one grows to fill the frame (D72). Generated images rather than SVG; pair it with the capability list |
| `Hallmark` | Hallmark | The mark in Sandstone inside a single hairline ring, beside the commitments (D67) |

## Homepage composition (Stillwater Phase 4, D61–D63)

- **Rhythm:** porcelain hero → deep band → porcelain → alternate band → porcelain → alternate band → deep closing. Bands meet at straight edges; the only organic boundary leads into the closing band (D69), which runs straight into the footer (`joinFooter` on `BaseLayout`). A joined footer marks the seam with a straight Sandstone hairline at content width; a footer on its own keeps its Sandstone curve.
- **One dominant idea per section, each at its own scale (Phase 7):** the hero artwork; the presence statement at `size-display-xl` beside its copy, over the ribbon of the five outcomes (D78); the capabilities' glass objects; the four steps, each with its glass form (Phase 9); the transformation demo (Phase 8, moved below the approach in D76); the ways to work as packages: the Assessment on the deep ground as the place to start, beside four cards marked Project or Ongoing (D76); the commitments as a narrow centred stack under the hallmark; and the closing band signed with the mark.
- **Hero:** copy on the left over porcelain, led by the full lockup in capitals (`Wordmark size="xl"`: `size-display-l`, capped at 7.6vw so it fits a 320px screen), then the descriptor eyebrow directly under it, then, after a clear pause, the h1 tagline in plain DM Sans at `size-heading-1`, in its own case (D78). The lockup is the official lowercase name at `size-display-xl` (capped at 10.4vw), "second" in DM Sans 500, the mark drawn in close; it and the descriptor rise in briefly on arrival. Home's header bar leaves out the assessment button, since the hero carries the same action (D78), and the header bar leaves its own lockup out (`BaseLayout headerBrand={false}`) so the name appears once (D74); the artwork fills the right 64% and fades in from the top, so it never sits behind the header links. Below 960px the artwork moves under the copy: beside it at tablet widths, the planes ran behind the end of the lede (Phase 6).
- **Capabilities:** `Capabilities.astro` pairs a compact text list with `CapabilityArt` (D72). The list is sized so all six fit on one screen: descriptions at `size-body-s`, two columns from 600px to 959px, and beside the art from 960px. At rest the art shows all six glass objects together, three over three in the list's order; each is scaled into place with `transform` and clipped to its own box. With JavaScript, each title becomes a toggle button (`aria-pressed`), and selecting one, or pointing at it, grows that capability's object to fill the frame while the others fade (instant under reduced motion). Each item's subtitle is the question the area answers, and a short blurb then answers it while also reading on its own as a description of the area (D74): under the art from 960px, with a hint there at rest ("Choose an area to see what it covers."), and under the selected item below 960px so it opens where the visitor tapped. All blurbs share one grid cell, so the area doesn't change height. Each toggle is `aria-describedby` its blurb; without JavaScript the blurbs aren't shown. Labels keep full contrast. Without JavaScript it's a plain list of headings beside the six together.
- **Approach (D72):** each of the four steps has a portrait picture of one glass form at a different stage: loose ribbons with construction lines (Understand), aligning (Refine), resolved with a Sandstone edge (Create), and the same form warmer with a second Sandstone edge (Sustain). Steps 2 to 4 share one geometry, so the row reads as one form resolving. The pictures stand above the rule from 760px and beside the words on phones. They share the page's porcelain ground, so the forms float; decorative, as the words carry the meaning.
- **One action per composition:** the hero and the closing each have one button; the assessment section has one text link.
- **Transformation demo (Phase 8, D71, D73):** `TransformationDemo.astro` shows an invented bakery, Fennel & Rye, before and after a refresh in three touchpoints: its search listing, its homepage and its custom-cake inquiry. The "before" screens live in `src/components/demo/`, built in HTML and CSS; the "after" screens are the partners' mockups (`src/assets/demo/`), cropped to the same 9:16 phone frame (D73). They're pictures: `aria-hidden` and `inert`, with spans in place of links and fields in the "before" screens and `alt=""` on the images. The meaning is in text beside them: a before and an after caption and a "What changed" list tagged with the assessment stages. Before and after always sit side by side, each screen up to 20rem wide, and stack below 760px; nothing has to be switched to compare them (D74). With JavaScript the touchpoints are tabs (arrow keys, Home, End); without it every touchpoint is listed in turn. It's always labelled "Invented example". The "before" screens use the `demo-plain-*` tokens only: a generic listing app and an older template site in system fonts. Second Edition's interface never uses them.
- **Buttons (D68):** a firm block with 2px corners, 52px tall. Forward links (primary and on-deep) end in → , which moves 3px on hover unless reduced motion is on. Secondary buttons, such as "Return to home", have no arrow.

## Page building blocks (Stillwater Phase 5, D64)

- **`Hero`:** eyebrow, the page's h1 at display size, a lede and at most one action. Artwork goes in the `art` slot, beside the copy from 960px and below it on phones (the Assessment page uses the test window).
- **`Section`:** `tone` sets the ground (`default`, `alt` or `deep`); a deep band meets its neighbours at straight edges (D69). `split` puts the heading in a narrower left column from 960px. Section headings are display-l.
- **`CTABand`:** the closing invitation. It brings the page's one boundary (`from` names the ground above), carries the mark cast in glass, large and cropped by the right edge (below the copy on phones, so text never crosses it; from 960px the copy is held to 34rem so it stays clear of the glass), and runs into the footer, so the page sets `joinFooter`. Home, About and the gallery end with one; pages that end in a form don't.
- **`StageLine`** also carries short ordered sequences on light grounds, such as the three next steps on the confirmation page.
- **404:** the full shell, so a broken link still leads everywhere.

- No icon library. Use the glyphs → ↓ × beside text labels. Avoid ↗ and other arrows iOS draws as emoji (D74).
- The component specifications (shell, actions, content blocks, forms) are in the design system artifact's Components section.

## Artwork images (D65)

Generated from the prompts in the Pacific review (Phase 9: in ChatGPT from Claude's prompts, Dec 7) and kept in `src/assets/pacific/`. The raw files aren't kept in the repository; the chats can export them again. Astro serves them as responsive WebP. Text, logos and headlines are never part of an image.

| File | Where | Preparation |
| --- | --- | --- |
| `hero.webp` | Home hero, right side; below the copy on phones | Ribbons folding like the mark, in Petrol, Tidal and Sea Glass with a Sandstone edge (Phase 8, from the partners). Flat area matched to Porcelain and smoothed; fades in at the top, the copy side and the bottom. Checked clear of the hero text from 960px to 1920px |
| `window.webp` | Behind the test window aperture | Flat area matched to Porcelain |
| `deep-band.webp` | Deep bands (Home presence, Assessment areas, About name story) | Softened, and the glow toned down so Sea Glass text keeps 4.8:1 anywhere |
| `mark-gradient.webp` | The header lockup | The supplied gradient mark, trimmed. Interim until the vector redraw (D25, D67) |
| `cap-identity.webp`, `cap-experience.webp`, `cap-media.webp`, `cap-visibility.webp`, `cap-infrastructure.webp`, `cap-systems.webp` | The capabilities art | Six objects, each on one shared 1280 × 896 frame, so the same image serves the group and the close-up. Flat area matched to `surface-alt` with feathered edges (D72) |
| `approach-1.webp` … `approach-4.webp` | The four approach steps | One shared 4:5 crop so the forms line up. Flat area matched to Porcelain and smoothed. Sustain adds a Deep Pacific plinth and a Sandstone ring so it reads differently from Create (D72) |
| `journey-ribbon.png` | Home, the audience journey | The partners' ribbon (Dec 7), on a transparent ground, cropped to the ribbon with an 8px margin (2114 × 609). Served as WebP; a mask keeps its left end faint so it gathers towards Act. Registration points are measured against its own pixels (D78) |
| `closing-monogram.webp` | The closing band | The mark cast in glass, from the partners' gradient mark as reference. Ground matched to Deep Pacific, shown at 80% opacity (D72) |
| `src/assets/demo/listing-after.webp`, `homepage-after.webp`, `inquiry-after.webp` | The transformation demo's "after" screens | The partners' mockups, cropped inside their frame lines to 9:16 and saved at 720 × 1280 (D73). Not Pacific artwork: they show the invented bakery's own identity |
| `public/share.jpg` | Link previews (once `site` is set) | Headline and wordmark composited onto the share artwork, 2400 × 1260 |

## Accessibility checks (Phase 6)

Run on every page at phone and desktop sizes, in addition to axe and Lighthouse in CI:

- **Keyboard:** every stop has a visible 2px ring, is on screen and isn't covered; the skip link comes first. Standalone links and buttons are at least 44px tall, checkboxes 24px.
- **Reflow:** no sideways scrolling at 320px (1280px at 400% zoom), including with the wider text spacing of WCAG 1.4.12. Headings wrap long words.
- **Text over images:** measured on the rendered page at 390, 760, 900, 1024, 1280, 1440 and 1920px. The lowest is 4.76:1, Sea Glass text over a deep field. The closing band's text, measured line by line over the glass mark at 14 widths from 390 to 1920px, never drops below 6.4:1 (Phase 9).
- **Reduced motion:** nothing moves, and every state is complete at rest.
- **Open:** errors use the browser's own validation. Inline messages linked with `aria-describedby` and an error summary aren't built yet.
