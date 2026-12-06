# second-edition-website

The official website for Second Edition, a digital presence studio in the San Francisco Bay Area. Built with [Astro](https://astro.build) and hosted on Cloudflare Workers.

**Status:** Stage 1. Home, Free assessment, About, Contact and the request confirmation page are built. Forms are previews that send nothing yet. See [docs/operations.md](docs/operations.md) for the milestone plan.

**Temporary demo:** while branding work happens, `main` also publishes to GitHub Pages at https://rj-matt.github.io/second-edition-website/ (D43). It uses the `.github/workflows/pages.yml` workflow and builds with `SITE_BASE=/second-edition-website`. Production will be on Cloudflare.

## Requirements

- Node.js 22.23.4 or newer (`.nvmrc` pins the major version used in CI)
- npm 9.6.5 or newer

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies from the lockfile |
| `npm run dev` | Start the local development server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |
| `npm run check` | Type and content checks |
| `npm run validate:html` | Validate the built HTML |
| `npm run check:links` | Check internal links in the built site |
| `npm run verify` | Run all of the checks above, in the same order as CI |
| `npm run preview` | Build, then serve the site locally with Cloudflare's runtime |
| `npm run deploy` | Deploy to Cloudflare (normally done automatically on merge) |

## How changes ship

1. Create a branch, make the change, and open a pull request.
2. GitHub Actions runs the checks, and Cloudflare posts a preview link.
3. The other partner reviews the preview, then you merge. Merging to `main` deploys to production.

## Documentation

| Document | Covers |
| --- | --- |
| [Project brief](docs/project-brief.md) | Business context, objectives, audiences, success |
| [Brand and voice](docs/brand-and-voice.md) | Creative direction, palette, type, voice |
| [Information architecture](docs/information-architecture.md) | Sitemap, navigation, page structures, request flow |
| [Content guide](docs/content-guide.md) | How to edit pages, case studies and the sample summary |
| [Design system](docs/design-system.md) | Tokens and component rules |
| [Technical architecture](docs/technical-architecture.md) | Stack, hosting, form, security, budgets |
| [Decision register](docs/decision-register.md) | Every decision and its status |
| [Operations](docs/operations.md) | Milestones, deployment, rollback, maintenance, launch checklist |

Instructions for AI coding assistants are in [CLAUDE.md](CLAUDE.md).
