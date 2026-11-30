# Phase 1 Audit — 2026-11-30

## 1. Capabilities (checked this session)

| Tool | Available? | Use | Phase |
|---|---|---|---|
| Playwright MCP | Yes (`claude mcp list` ✔). Writes only under `C:\Users\madha`; files moved to D: after | Screenshots, a11y (axe.min.js already at `~/.playwright-mcp`), keyboard, reduced-motion | 1, 3, 6 |
| Context7 MCP | Yes ✔ | Current docs for Vite / any library chosen | 4 |
| Serena MCP | Yes ✔ | Not needed: repo is one HTML file | — |
| Figma MCP | Yes ✔ | Not planned (no Figma file shared) | — |
| Claude Docs MCP | Yes ✔ | Not planned | — |
| Skills: impeccable, frontend-design, emil-design-eng, design-taste-frontend, unslop | Yes (`~/.claude/skills`, plugins) | Direction (frontend-design), build/critique (impeccable), motion polish (emil-design-eng) | 3, 5, 7 |
| agent-skills plugin (spec-driven-development, planning-and-task-breakdown, accessibility-engineering, performance-optimization) | Yes | PLAN.md, a11y, perf | 4, 6 |
| Review agents (impeccable-finish-reviewer, agent-skills:accessibility-auditor, web-performance-auditor) | Yes | Independent Phase 7 critique | 7 |
| `gh` CLI | **No** (not installed) | Use git + public REST API via curl | all |
| Lighthouse CLI | Not checked yet; needs `npx lighthouse` (C: has 1.2 GB free — npm cache must go to D:) | Perf scores | 6 |

## 2. Repository
- `Madhavan20906/Madhavan20906.github.io`, single branch `main`, **1 commit** ("Add files via upload").
- One file: `index.html` (395 KB, of which ~373 KB is the same base64 PNG avatar inlined **3 times**).
- No build, no CNAME, no `.nojekyll`, no `404.html`, no favicon (live 404), no meta description / OG.
- Deploy: classic branch deploy from `main` root. **Note:** `.redesign/` would be served if merged as-is; Phase 4 must move to an Actions build of `dist/` (or exclude it).

## 3. Live site (Playwright, 375 / 768 / 1440 — `.redesign/shots/before-*.png`)
- Console: 1 error (`favicon.ico` 404).
- 375 px: scrollWidth 360 < viewport, no horizontal overflow. Page is 6,197 px tall on mobile.
- Hits nearly every banned pattern: dark dev theme, purple/blue gradient h1, glow dots, terminal gimmick, uniform rounded cards, grid background, fake "SYSTEM ONLINE" status.
- **Fake data:** "contribution activity" graph and heatmap are hard-coded decoration, not real activity.
- Metrics block is **duplicated** (two sections, same three numbers).
- Only 3 projects shown, all older/weaker ones; no flagship work, no contact, no resume, no education.
- a11y: avatar `alt="Madhavan"` ×3 on a hover-only effect; hover-only reveal unusable on touch/keyboard; links `target=_blank` without labels.
- Worth keeping: nothing structural. The idea that projects "react" could survive as purposeful interaction.

## 4. Candidate project ranking (evidence: local clones on D:, GitHub API, demo HTTP check)

| # | Project | Depth | Completeness | Visual material | ML/MLOps fit | Evidence / caveats |
|---|---|---|---|---|---|---|
| 1 | **AIMLP** | High | High | Low (1 image) | **Core** | Resume (AGG internship): 12 algorithms, DDM + KS drift, MLflow, PG registry. ⚠ Earlier session found DDM was a README claim not backed by code → TODO(verify). No demo. |
| 2 | **SentinelMesh** | High | High (26 commits, ~194 test files) | High (84 media) | Agents/safety | Resume metrics (50k attempts, 6,000/6,000). **Replit demo 404.** |
| 3 | **Tandem** | High | High (37 commits) | **High** (249 media) | On-device vs cloud ML routing | Live demo 200. Not on resume. |
| 4 | **AquaSentinel** | Med-High | High (17 KB README, scientific-validation doc) | Low in repo | Applied ML / data fusion | **Award verified on Devpost.** Demo on Render **timed out (90 s)**. |
| 5 | **Grant Guardian** | High | High | Med (10) | Agents | Resume metrics; demo 200. |
| 6 | Verity | High (large test suite) | Med (16 commits) | Med (45) | LLM eval-adjacent | Not on resume. Redesign in progress (per memory). |
| 7 | ProofPilot | Med-High | Med | Low | Agent governance | On resume; demo 200. |
| 8 | Enterprise AI OS Copilot | Med (2 commits) | Med | Med | RAG/agents | On resume. Thin history. |
| 9 | StockBot | Med | Med | High | ML (LSTM/PPO) | On resume (AGG). |
| — | drift_pipeline | ? | ? | ? | Core MLOps | **Repo is private / not public (API 404)** — can't link. |
| — | Edge-AI battery SOC (GRU on ESP32) | — | — | — | Embedded ML | **No repo found** locally or on GitHub. |
| — | MindTrace, CreatorPulse, EventPulse, DeskMate, ShadowProof, LastMile, CarbonTrace, EthnoTrace, TerraFuse, BeautyLoop | Varies | Varies | Varies | Lower | Index candidates. Demos 200 except noted. |

**Proposed flagships (pending your answers):** AIMLP, SentinelMesh, Tandem, AquaSentinel, Grant Guardian.

## 5. Resume vs. brief vs. site — contradictions
1. **AGG internship:** brief says "LLM API integration, speech pipelines, Android". Resume says AGG (Apr–Jun 2026) = AIMLP + StockBot; the Android voice assistant was at **Big Bang Boom Solutions** (Apr–Jun 2025).
2. **Internship count:** brief mentions one; resume says two.
3. **Award name:** resume "OneAquaHealth International Hackathon ($250 prize)"; Devpost "OneAquaHealth IEEE Global Hackathon", label "Special Mention". $250 not seen on Devpost.
4. **CodeChef:** site 2,400+, resume 2,500+.
5. **LeetCode rating 1712:** on site, not on resume ("LeetCode Knight" is). Knight ≥ 1850 by LeetCode's badge rules, so 1712 is likely stale.
6. **Positioning:** brief targets ML/MLOps; resume headline is "AI Engineer | Multi-Agent Systems, RAG & LLM Applications".
7. **Resume file** found at `D:\Download\MADHAVAN_RESUME.pdf`, not at `public/resume/…`.
