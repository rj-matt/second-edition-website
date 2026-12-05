// Checks every built page against the size budgets in
// docs/technical-architecture.md:
//   - JavaScript (inline and external), gzipped: 15 KB per page at most
//   - Page weight (HTML, CSS, JS, every font file the CSS references, images): 500 KB at most
// Font files are counted even if the browser wouldn't load them all, so the
// weight figure is a conservative upper bound.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const JS_BUDGET = 15 * 1024;
const PAGE_BUDGET = 500 * 1024;

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) htmlFiles.push(path);
  }
})(DIST);

const gz = (text) => gzipSync(text).length;
const local = (url) => {
  if (!url.startsWith('/') || url.startsWith('//')) return null;
  const path = join(DIST, decodeURIComponent(url.split(/[?#]/)[0]));
  return existsSync(path) ? path : null;
};
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

let failed = false;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  let js = 0;
  let weight = gz(html);
  const counted = new Set();
  const add = (path, compress) => {
    if (!path || counted.has(path)) return 0;
    counted.add(path);
    const buf = readFileSync(path);
    return compress ? gz(buf) : buf.length;
  };

  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const src = attrs.match(/\bsrc="([^"]+)"/)?.[1];
    if (src) {
      const size = add(local(src), true);
      js += size;
      weight += size;
    } else if (!/type="application\/(ld\+)?json"/.test(attrs) && body.trim()) {
      js += gz(body);
    }
  }

  const cssTexts = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  for (const [, href] of html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)) {
    const path = local(href);
    if (path && !counted.has(path)) {
      weight += add(path, true);
      cssTexts.push(readFileSync(path, 'utf8'));
    }
  }
  for (const css of cssTexts) {
    for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      weight += add(local(url), false);
    }
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    weight += add(local(src), false);
  }

  const page = relative(DIST, file);
  const jsOk = js <= JS_BUDGET;
  const weightOk = weight <= PAGE_BUDGET;
  if (!jsOk || !weightOk) failed = true;
  console.log(
    `${jsOk && weightOk ? '✓' : '✗'} ${page.padEnd(28)} JS ${kb(js).padStart(9)} / ${kb(JS_BUDGET)}   weight ${kb(weight).padStart(9)} / ${kb(PAGE_BUDGET)}`,
  );
}

if (failed) {
  console.error('\nOne or more pages are over budget.');
  process.exit(1);
}
