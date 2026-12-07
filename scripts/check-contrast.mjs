// Checks every approved color pairing in src/styles/tokens.css against
// WCAG 2.2 AA: 4.5:1 for text, 3:1 for large text, control borders and focus
// rings. Runs in `npm run verify`. Add a row here whenever a component uses a
// new foreground and background combination.
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/tokens.css', 'utf8');
const raw = Object.fromEntries(
  [...css.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
);

function resolve(name, seen = new Set()) {
  if (seen.has(name)) throw new Error(`Token cycle at --${name}`);
  seen.add(name);
  const value = raw[name];
  if (value === undefined) throw new Error(`Unknown token --${name}`);
  const ref = value.match(/^var\(--([a-z0-9-]+)\)$/);
  if (ref) return resolve(ref[1], seen);
  if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`--${name} is not a 6-digit hex color: ${value}`);
  return value;
}

const channel = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TEXT = 4.5;
const LARGE = 3; // large text, control borders, focus rings, meaningful graphics
const lightGrounds = ['surface', 'surface-alt', 'surface-raised'];
const pairs = [
  ...['ink', 'ink-soft', 'ink-muted', 'accent-text', 'sand-text', 'error', 'success'].flatMap((fg) =>
    lightGrounds.map((bg) => [fg, bg, TEXT, 'text']),
  ),
  ['accent', 'surface', TEXT, 'text'],
  ['accent', 'surface-alt', TEXT, 'text'],
  ['on-deep', 'surface-deep', TEXT, 'text'],
  ['on-deep-soft', 'surface-deep', TEXT, 'text'],
  ['sand', 'surface-deep', TEXT, 'text'],
  ['ink', 'sand', TEXT, 'text on the on-deep button'],
  ['ink-muted', 'surface-raised', LARGE, 'input border'],
  ['focus', 'surface', LARGE, 'focus ring'],
  ['focus', 'surface-alt', LARGE, 'focus ring'],
  ['focus-on-deep', 'surface-deep', LARGE, 'focus ring'],
  // Transformation demo screens (D71)
  ...['demo-plain-ink', 'demo-plain-muted', 'demo-plain-link', 'demo-plain-open'].map((fg) => [fg, 'demo-plain-ground', TEXT, 'demo text']),
  ['demo-plain-ink', 'demo-plain-bar', TEXT, 'demo text'],
  ['demo-plain-muted', 'demo-plain-bar', TEXT, 'demo text'],
  ['demo-plain-ground', 'demo-plain-link', TEXT, 'demo button text'],
  ['demo-plain-border', 'demo-plain-ground', LARGE, 'demo field border'],
  ...['demo-bakery-ink', 'demo-bakery-soft', 'demo-bakery-crust'].map((fg) => [fg, 'demo-bakery-ground', TEXT, 'demo text']),
  ['demo-bakery-ground', 'demo-bakery-crust', TEXT, 'demo button text'],
];

let failed = 0;
for (const [fg, bg, min, use] of pairs) {
  const r = ratio(resolve(fg), resolve(bg));
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${`--${fg}`.padEnd(16)} on ${`--${bg}`.padEnd(17)} ${r.toFixed(2).padStart(5)}:1  (needs ${min}:1, ${use})`);
}
if (failed) {
  console.error(`\n${failed} pairing(s) fail WCAG 2.2 AA.`);
  process.exit(1);
}
