# Aham — Mind & Wellness

**Aham** (അഹം) is a static website for a psychology and counselling practice. It is built with Astro and TypeScript, with a focus on clarity, accessibility, privacy, and performance.

## Tech stack

- Astro
- TypeScript
- Vanilla CSS
- Playwright
- axe-core

## Quick start

```bash
# Install dependencies
npm install

# Start the dev server
astro dev --background

# Run the production build
npm run build

# Run tests
npm test
```

## Content

Most site content lives in [`src/content/site.ts`](src/content/site.ts).

## Project structure

```text
aham/
├── public/                 # Static assets, favicon, manifest, service worker
├── src/
│   ├── assets/             # Brand logos and artwork
│   ├── components/         # Reusable Astro components
│   ├── content/
│   │   └── site.ts         # Site content
│   ├── layouts/
│   │   └── BaseLayout.astro # Base HTML shell and metadata
│   ├── lib/
│   │   └── validation.ts   # Validation helpers
│   ├── pages/              # Astro routes
│   ├── scripts/            # Vanilla TypeScript modules
│   └── styles/             # Global styles
└── tests/                  # End-to-end and accessibility tests
```
