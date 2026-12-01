# Mriganka Mondal — portfolio

A static portfolio for backend distributed systems and applied AI work. Next.js 16 (App Router, static export), React 19 and TypeScript, in a single Dark Charcoal & Electric Lemon theme.

## Run locally

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3211. To preview the production export:

```sh
npm run check
npm start
```

`check` runs linting, a production build, type checking and export validation (internal links, anchors and the three résumé PDFs). GitHub Actions runs the same command. No API key, AI provider, database or backend server is needed.

## What's included

- Home page: waterline hero, "Core expertise" (three architecture cards with measured proof), four stacked project folders with live demos, production record, about (portrait, two-paragraph bio and core-stack cards) and contact.
- Case studies: `/work/jig/`, `/work/event-workflows/`, `/work/catalog-scale/` and `/work/bedrock-agent/`.
- Four in-browser demos: the Jig routing graph (agents → policy floor → connectors), the cancellation state machine with its progress rail, the catalog build matrix with a location slider, and the prompt-cache replay with LED bars and a step chart. All are simulations; only the figures cited in their captions were measured.
- Motion: Lenis smooth scroll (off on touch and reduced motion), GSAP ScrollTrigger, CSS scroll-driven animations behind `@supports`, and cross-document view transitions. Pages are server-rendered, so the first frame is complete without JavaScript.
- Accessibility: skip link, visible focus rings, 44px touch targets on coarse pointers and full content with `prefers-reduced-motion: reduce`.
- Two résumé downloads (Backend SWE and Applied AI), email copy, sitemap, robots file, icon and social card.

## Structure

```text
src/app/                 Pages, metadata and globals.css (design tokens, layout, motion)
src/components/          Header, curtain footer, Core expertise cards and diagrams, case-page contents, email copy
src/components/motion/   Lenis/GSAP provider, hero, folders, scroll reveals
src/components/demos/    The four interactive demos
src/lib/content.ts       All copy, metrics, projects and contact details
public/                  Portrait, résumé PDFs, icon and social card
scripts/                 Preview server, export validation and asset builders
docs/                    Content sources and verification notes
```

See [content notes](docs/CONTENT.md) for sources and editing rules.

## Publishing

The output is the `out/` directory, served from the domain root. Set `SITE_URL` to the public origin **before building** so the sitemap and social metadata are correct; the default is `https://clawdbuilder.github.io`. Root-relative URLs assume hosting at `/`.

The CI workflow validates changes and does not deploy. Nothing has been deployed from this redesign.
