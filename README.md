# Mriganka Mondal — portfolio

A static portfolio for backend distributed systems and applied AI work. Next.js 16 (App Router, static export), React 19 and TypeScript, in a single Dark Charcoal & Electric Lemon theme.

## Run locally

Use Node.js 22 and npm to match CI.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3211. To preview the production export, stop the development server and run the following commands.

```sh
npm run check
npm start
```

`check` runs linting, a production build, type checking and export validation (internal links, anchors and the three résumé PDFs). GitHub Actions runs the same command. No API key, AI provider, database or backend server is needed.

## What's included

The home page brings together five interactive case studies, production experience, a short biography and contact details.

| Project | Browser demo |
| --- | --- |
| Jig | Follow a request from an agent through policy checks to a connector. |
| Event workflows | Step through a cancellation and its progress states. |
| Catalog scale | Change the number of locations and compare build counts. |
| Bedrock agent | Replay prompt caching and inspect the chart. |
| Muster | Compare agent skills, simulate sharing and undo, or preview a CLI tool update. |

Each demo runs locally in the browser. Only figures identified as measured in the accompanying text represent actual results.

- The static export includes the initial content. Lenis, GSAP and CSS add motion where supported.
- The site includes a skip link, visible focus, larger touch targets and reduced motion support.
- Two résumé downloads (Backend SWE and Applied AI), email copy, sitemap, robots file, icon and social card.

## Structure

```text
src/app/                 Pages, metadata and globals.css (design tokens, layout, motion)
src/components/          Header, curtain footer, Core expertise cards and diagrams, case-page contents, email copy
src/components/motion/   Lenis/GSAP provider, hero, folders, scroll reveals
src/components/demos/    Five interactive demos
src/lib/content.ts       All copy, metrics, projects and contact details
public/                  Portrait, résumé PDFs, icon and social card
scripts/                 Preview server, export validation and asset builders
docs/                    Content sources and verification notes
```

See [content notes](docs/CONTENT.md) for sources and editing rules.

## Publishing

The output is the `out/` directory, served from the domain root. Set `SITE_URL` to the public origin **before building** so the sitemap and social metadata are correct. The default is `https://clawdbuilder.github.io`. Root-relative URLs assume hosting at `/`.

The CI workflow validates changes. The separate [Pages workflow](.github/workflows/deploy.yml) runs the checks and deploys the static export on pushes to `main` or a manual run. Preview changes locally before merging.
