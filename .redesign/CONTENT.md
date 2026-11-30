# Facts ledger: every shipped fact and its source

Sources: **R** = resume (`resume/Madhavan-P-Resume.pdf`), **G** = GitHub repo/code/README, **D** = Devpost, **A** = user's written answer (2026-11-30), **API** = public API checked this session.
User ruling (A): "resume is the correct one", so resume facts ship even where the public repo doesn't show them.

## Identity and contact
| Fact | Source |
|---|---|
| Madhavan P, AI engineer; multi-agent systems, RAG, MLOps | R headline, A (headline choice b) |
| Third-year B.E. CSE, Chennai Institute of Technology, 2024–2028, CGPA 8.39 | R, brief |
| Two internships | R |
| madhavan20906@gmail.com, linkedin.com/in/madhavan20906, github.com/Madhavan20906, leetcode.com/Madhavan2006 | R |
| Phone number | **not published on the page** (it is inside the resume PDF) |

## Experience
| Fact | Source |
|---|---|
| AI Intern, AGG Technology Pvt. Ltd., Apr–Jun 2026: AIMLP, StockBot | R, A (Q1 yes) |
| Full Stack Developer Intern, Big Bang Boom Solutions Pvt. Ltd., Apr–Jun 2025: MERN/Angular, hybrid Android voice assistant, React+Flask scaffold generator on Docker Compose/Render | R |

## Recognition
| Fact | Source |
|---|---|
| Special Mention, OneAquaHealth IEEE Global Hackathon 2026, for AquaSentinel | D winners list ("Winner, Special Mention"), R, G badge |
| $250 prize | R, A (Q2 yes) |
| LeetCode rating 1914 (peak), Knight, 900+ problems | A; API 2026-11-30: rating 1914, badge Knight, 927 solved |
| CodeChef 2,500+, SkillRack 500+, HackerRank 200+ | R, A (Q3 resume is right) |
| 8 certifications | R |

## Flagships
| Project | Facts | Source | Notes |
|---|---|---|---|
| SentinelMesh | ADK, Gemini 3.5 Flash, 3 sub-agents, 11 routes, Policy Twin, 20 s timeout + 2 retries, 0/50,000, 600 attacks, 6,000/6,000 | R; Policy Twin also G (ARCHITECTURE.md) | test metrics **not found in public repo**; TODO(verify) |
| Tandem | 285 tasks / 8 types / i5-1334U; 0%/97.8%, 86%/100%, cloud 97.8%; translate 33%; leaks 108→2 of 263; Wilson 95% bounds; SHA-256-chained receipts; Remote Config | G README | live demo 200 |
| AIMLP | 12 algorithms (12 classifiers + 12 regressors in code), KS-test per feature, health score, retrain vs replace with switch threshold, plain-English explanations; 3 dataset shapes, 12 MLflow runs, psql rollback, 45%-drift bug | G code (`core/decision_engine.py`, `core/drift_detector.py`), R | **DDM class exists but is not called by the decision engine**, so the site does not claim DDM. TODO(verify) |
| Grant Guardian | Bedrock + Strands, 10 tools, 4 registries, quarantine + HMAC-SHA256, escalate 2nd-order, 8 workers 6.25×, 90 tests | R; HMAC + ThreadPool in G `agent-service/main.py`; 90 tests G README badge | demo 200 |
| AquaSentinel | USGS NWIS + Open-Meteo + citizen; 24 h z-score 2.0σ/2.5σ; additive ledger (+31 +21 +17 +13 = 82); human review; Telegram/SMS/email; FHIR R4; 48–72 h grab samples; 4.5 h lead time on USGS 01646500 back-test | G README | Render demo timed out (not linked); Devpost linked instead |

## Index projects: one-liners paraphrase GitHub repo descriptions (G) or resume bullets (R: ProofPilot, Enterprise Copilot, StockBot, Android assistant). Verity's "verified quote" claim deliberately omitted (earlier session found it unbacked).
