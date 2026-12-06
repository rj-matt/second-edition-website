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
  // own domain, so visitors never make a request to Google (D33).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Instrument Sans',
      cssVariable: '--font-display',
      weights: [500, 600],
      // Italic for the occasional emphasis the Stillwater brief allows (D50).
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Figtree',
      cssVariable: '--font-body',
      weights: [400, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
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
  ],
});
