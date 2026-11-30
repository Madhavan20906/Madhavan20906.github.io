# Plan

## Architecture
Hand-written static HTML + one CSS file + one small JS file. **No build step, no framework, no runtime dependencies.**
Why: one page of content; a framework adds JS weight and a Pages-source settings change with no user-visible gain. Branch deploy from `main` keeps working, so the push itself updates the live site.
Dev-only tooling (not shipped, lives at `D:\madhavan-work\tools\site`): `sharp` (image conversion), `@fontsource-variable/*` (font files). Context7 not needed: no library APIs in shipped code.

## Deployment
- GitHub Pages user site, classic branch deploy from `main` `/`. Base path `/`.
- **No `.nojekyll`** (deliberate deviation from brief): Jekyll's default excludes dot- and underscore-prefixed paths, so `.redesign/` and `_scripts/` stay in git but are not served. No file uses front matter, so Jekyll copies HTML untouched.
- `404.html` for unknown paths. No case-study sub-pages: depth lives in the flagship sections plus each repo README.

## IA
Hero (name, thesis, resume, email, receipt) → Selected work (5 flagships) → More work (index) → Experience → What I use, and where (capabilities through products) → Recognition (award, competitive programming, certifications) → Contact.

## Content model
Copy lives in `index.html`; every fact maps to `.redesign/CONTENT.md`. A typed content file would only feed a build step we don't have.

## Tokens
Type scale (1.25 major third on 18 px body): 14.4 / 18 / 22.5 / 28 / 35 / 44 / 55 / fluid display clamp(64px, 13vw, 208px).
Spacing: 4 8 12 16 24 32 48 64 96 144. Radii: 0 (paper), 2 (buttons/inputs). Motion: 180 ms (hover), 420 ms (print line), easing cubic-bezier(.2,.7,.2,1).

## Assets
Screenshots from repos (Tandem docs/gallery, Grant-Guardian docs/images, SentinelMesh demo frames + architecture). AVIF + WebP at 800/1400 w via sharp, explicit width/height. AIMLP and AquaSentinel have no screenshots: their compositions are HTML diagrams built from the code/README.

## Budgets
Initial JS ≤ 150 KB gzip (target < 3 KB). Fonts 113 KB woff2 total. Lighthouse mobile: Perf ≥ 90, A11y 100, BP ≥ 95, SEO ≥ 95; LCP < 2.5 s, CLS < 0.05.

## Tasks
- [ ] fonts + images into repo
- [ ] index.html, site.css, site.js
- [ ] resume, favicon set, OG image, sitemap, robots, 404
- [ ] _scripts/check.mjs (resume present, local refs resolve, img dims/alt, external links 200)
- [ ] verify (Phase 6), critique (Phase 7), merge + push
