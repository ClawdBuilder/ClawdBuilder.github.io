# Verification — 1 December 2026

Redesign: Dark Charcoal & Electric Lemon (single theme), local build only.

## Automated checks

- `npm run check`: lint, production build, TypeScript and export validation passed. 8 HTML pages, 25 internal destinations (including anchors) and 3 résumé PDFs verified.
- Claims check (`scout/claims-check.mjs`) on `src/lib/content.ts` and every built HTML page: pass. The only warnings are OpenTelemetry mentions on the personal Jig project, which the rule allows.
- HTTP: the home page and all four case studies return 200; an unknown route returns 404 with the custom page.

## Browser checks (Playwright, Chromium)

- Viewports: 360×800, 390×844, 768×1024, 1024×768 (touch) and 1440×900, each on the home page, all four case studies and the 404 page. Also 1440×900 with `prefers-reduced-motion: reduce`.
- Across those 30 page loads: no horizontal overflow, no element past the viewport edge, no clipped text, every touch target at least 44px on coarse pointers, and no console errors.
- Screenshots reviewed for the hero, Core expertise cards and diagrams, all four folders and demos, production record, about, contact, curtain footer, mobile menu and every case-study section.
- Interactions: all five Jig tool calls route from the right agent to the right target (ALLOW reaches it, ASK holds it, DENY stops at the policy floor) with the expected verdict and log line; the workflow timeout and pod-crash runs replay correctly; the catalog slider responds to arrow keys and the 50 / 371 / 1,600 buttons; the cache tabs, Replay and memory eval work; with reduced motion every demo shows its end state at once; email copy writes the address to the clipboard; the mobile menu opens, navigates and closes; home → case study → back works; keyboard focus is visible on the header and hero controls.

## Scope

This verifies the portfolio site, not the underlying products. No AI provider calls, outreach or deployments were made. Nothing has been committed or pushed.
