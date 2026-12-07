// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Stage 1 builds a fully static site. The Cloudflare adapter is added in M3,
// when the first on-demand route (/api/assessment) lands. See
// docs/technical-architecture.md and docs/decision-register.md (D27).
export default defineConfig({
  // `site` is set once the domain is bought (M0 input). Canonical URLs and the
  // sitemap depend on it.
  output: 'static',
  // The temporary GitHub Pages demo serves the site from
  // /second-edition-website/ (D43); its workflow sets SITE_BASE. Everywhere
  // else, including Cloudflare, the site lives at the root.
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  devToolbar: {
    enabled: false,
  },
  // Fonts are downloaded from Google Fonts at build time and served from our
  // own domain, so visitors never make a request to Google (D33). The DM
  // family carries the site (D65): DM Sans for headings and text, DM Serif
  // Display italic for the few serif words, DM Mono for labels. Instrument
  // Sans stays only for the "second edition" wordmark, which is a logo asset
  // and doesn't change without the partners' approval.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'DM Sans',
      cssVariable: '--font-sans',
      weights: [400, 500, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'DM Serif Display',
      cssVariable: '--font-serif',
      weights: [400],
      styles: ['italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'DM Mono',
      cssVariable: '--font-mono',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
    {
      provider: fontProviders.google(),
      name: 'Instrument Sans',
      cssVariable: '--font-wordmark',
      weights: [500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
  ],
});
