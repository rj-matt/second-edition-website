# Design system

The full system lives in the Second Edition Design System artifact: brand book, tokens, component specifications and the working mark. This file mirrors the tokens, which are implemented as custom properties with the same names in [`src/styles/tokens.css`](../src/styles/tokens.css). If they disagree, update all three in the same pull request. The built components can be reviewed at `/gallery` (noindex, not linked).

## Color (light theme only in Stage 1)

| Token | Value | Use | Contrast on ivory-100 |
| --- | --- | --- | --- |
| `ivory-100` | `#f4efe4` | Page background | — |
| `ivory-200` | `#ebe4d4` | Alternate bands | — |
| `paper-50` | `#fbf8f1` | Form fields, summary sheet | — |
| `navy-900` | `#1b2a41` | Primary text, primary button, dark bands | 12.5:1 |
| `navy-700` | `#3a4a63` | Secondary text | 7.8:1 |
| `navy-500` | `#56657c` | Captions, input borders (also passes on ivory-200: 4.7:1) | 5.2:1 |
| `rule` | `#d9d0bd` | Decorative hairlines only | — |
| `copper-600` | `#8f5337` | Accent text, focus ring (also passes on ivory-200: 4.8:1) | 5.3:1 |
| `copper-400` | `#d19064` | Decorative; button on navy (5.4:1 with navy text) | not for text |
| `on-navy` | `#f4efe4` | Text on navy | 12.5:1 on navy |
| `error` | `#a1302a` | Form errors, with words | 6.2:1 |
| `success` | `#2f6b4f` | Confirmations | 5.5:1 |

## Type

| Style | Family | Size / line height | Weight |
| --- | --- | --- | --- |
| `display-xl` | Familjen Grotesk | 64px / 1.0 (40px on phones) | 500 |
| `display-l` | Familjen Grotesk | 44px / 1.05 (34px on phones) | 500 |
| `heading-1` | Familjen Grotesk | 32px / 1.15 (26px on phones) | 500 |
| `heading-2` | Familjen Grotesk | 24px / 1.2 | 600 |
| `heading-3` | Familjen Grotesk | 19px / 1.3 | 600 |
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
- The test-window motif appears once per screen at most, framed in a navy hairline with copper corner ticks.
- There's one signature motion: the haze clears inside a window when it first comes into view (about 900ms, ease-out). With reduced motion, it renders already clear.
- No icon library. Use the glyphs → ↓ × beside text labels.
- The component specifications (shell, actions, content blocks, forms) are in the design system artifact's Components section.
