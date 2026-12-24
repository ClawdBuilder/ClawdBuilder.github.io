# Content and maintenance

Portfolio copy, interactive demos and publishing notes reviewed on 24 December 2026.

The site presents Mriganka’s open-source developer & AI safety tools (`jig-next`, `muster`, `herdr-wheelhouse`, `jig-bedrock`) alongside his production backend work at Noduco Software (client: Vonage). Every metric traces to `resume/resume.json` or a public ClawdBuilder repository.

## Sources

- Experience, dates and metrics: `resume/resume.json` in the parent workspace, checked against the private evidence folder. Evidence is confidential and is never quoted, linked or published here.
- Jig Workbench: public repositories `jig-next`, `jig-bedrock` and `jig` under `github.com/ClawdBuilder`. (`jig-herdr` is retired.)
- [Muster](https://github.com/ClawdBuilder/muster) covers CLI tool ownership and agent skills (v0.5.0). The interactive TUI + CLI + Skills playground runs entirely in the browser with fictional package versions and files.
- [Wheelhouse](https://github.com/ClawdBuilder/herdr-wheelhouse) covers the Windows-first Herdr layout, custom Git/PR/PDF/Usage panels and measured command/latency reductions.
- Client work (Operator Connect event workflows, Zuora thread-permit leases, catalog scale & P1 latency, Bedrock agent evals): no public source. Diagrams are simplified and internal step names are deliberately omitted.
- Portrait: `public/image/profile.JPG`.
- Fonts: Bricolage Grotesque and JetBrains Mono via `next/font/google`, self-hosted at build time.

Demos run entirely in the browser (including live Web Crypto SHA-256 diff hashing in the Jig demo and simulated CLI commands in Muster). Only figures explicitly marked as measured represent actual benchmarks.

## Editing

- Edit project copy, metrics and links in `src/lib/content.ts`.
- Run `node scout/claims-check.mjs portfolio/src/lib/content.ts` from the workspace root after any change, then again on the built HTML in `out/`.
- Visual tokens, layout and motion: `src/app/globals.css`.
- Résumé PDFs: built by the workspace résumé pipeline (`resume/out/`), then copied into `public/` as `Mriganka-Mondal-Resume-Backend-SWE.pdf`, `Mriganka-Mondal-Resume-Applied-AI.pdf`, and `Mriganka-Mondal-Resume-FDE.pdf` (`Mriganka-Mondal-Resume.pdf` mirrors Backend SWE for older links).
- Social card: `node scripts/build-social-card.mjs`.

Update employment duration, project status, availability and dates together. Use a measured outcome only when its baseline and method can be explained.
