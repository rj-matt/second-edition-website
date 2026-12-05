// @ts-check
import { defineConfig } from 'astro/config';

// Stage 1 builds a fully static site. The Cloudflare adapter is added in M3,
// when the first on-demand route (/api/assessment) lands. See
// docs/technical-architecture.md and docs/decision-register.md (D27).
export default defineConfig({
  // `site` is set once the domain is bought (M0 input). Canonical URLs and the
  // sitemap depend on it.
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  devToolbar: {
    enabled: false,
  },
});
