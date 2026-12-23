# Content and maintenance

Muster case study and publishing notes reviewed on 23 December 2026.

The site presents Mriganka's production backend work at Noduco Software (client: Vonage) and his personal applied-AI projects. Every metric must trace to the workspace résumé record or a public repository.

## Sources

- Experience, dates and metrics: `resume/resume.json` in the parent workspace, checked against the private evidence folder. Evidence is confidential and is never quoted, linked or published here.
- Jig: the public repositories jig-next, jig-bedrock and jig-herdr under github.com/ClawdBuilder.
- [Muster](https://github.com/ClawdBuilder/muster) covers CLI ownership and a read-only Skills inventory in v0.4.1. The comparison, sharing and recovery demo follows the development build. Verify the guide and changelog against a published release before changing that label.
- Client work (event workflows, catalog scale): no public source. Diagrams are simplified and step names and internals are deliberately omitted.
- Portrait: `public/image/profile.JPG`.
- Fonts: Bricolage Grotesque and JetBrains Mono via `next/font/google`, self-hosted at build time.

Demos run entirely in the browser. Their verdicts, timings, hashes and lane counts are illustrative and labelled as such on the page.

## Editing

- Edit project copy, metrics and links in `src/lib/content.ts`. Keep the two views in `src/components/demos/muster-tui-demo.tsx` consistent with the case study. Use fictional files and package versions. Test both the home page and `/work/muster/` at phone and desktop widths.
- Run `node scout/claims-check.mjs portfolio/src/lib/content.ts` from the workspace root after any change, then again on the built HTML in `out/`.
- Visual tokens, layout and motion: `src/app/globals.css`.
- Résumé PDFs: built by the workspace résumé pipeline, then copied into `public/` as `Mriganka-Mondal-Resume-Backend-SWE.pdf` and `Mriganka-Mondal-Resume-Applied-AI.pdf`. `Mriganka-Mondal-Resume.pdf` is a copy of the Backend SWE version for old links. `resume/mriganka-mondal-resume.tex` and `scripts/build-resume.mjs` are the older single-résumé pipeline and are no longer the source.
- Social card: `node scripts/build-social-card.mjs`.

Update employment duration, project status, availability and dates together. Use a measured outcome only when its baseline and method can be explained.
