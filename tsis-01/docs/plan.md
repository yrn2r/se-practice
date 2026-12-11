# TSIS #01 — Implementation plan, CP2–CP5 (mandatory scope only)

**Scope decision (owner, 2026-12-11):**

- AURA stays exactly as it is: sign-up and login, reviews, cart, checkout and ordering, and all routes.
- No redesign, no refactoring, no optional improvements.
- Only the mandatory TSIS #01 deliverables are in scope.
- Nothing is claimed without evidence.

The checkpoint mapping follows the TSIS #01 brief.

## Changes to the website

These are the only planned changes to `tsis-01/site/`. Both are additive; no existing file's behaviour changes.

| Change | Why it's needed | Files |
|---|---|---|
| Test tooling + test files | The mandatory deliverable of ≥ 12 executable tests | `package.json` (devDependencies + a `"test"` script), `vite.config.ts` (a `test` block only), new `src/test/setup.ts`, new `*.test.tsx` files |
| `public/.htaccess` (SPA fallback) | The mandatory InfinityFree compatibility check. Without it, deep links 404 on Apache. Vercel ignores this file. | new `public/.htaccess` |

Everything else found by the audit is documented as a known limitation (`report.md` §3.5) and left unchanged.

## CP2 — Design documentation (no code changes)

| # | Deliverable | Output |
|---|---|---|
| 1 | Sitemap, built from the real routes and sections (audit A1) | `docs/sitemap.md` (Mermaid source) |
| 2 | Wireframes of the current layout: home (desktop + mobile), AURA home, product page, cart, checkout | `docs/wireframes/` |
| 3 | UML 1: component diagram, from the code | `docs/uml/component-diagram.mmd` and `.svg` |
| 4 | UML 2: sequence diagram of the **place-order flow** (product → cart → checkout → confirmation) or of the language switch | `docs/uml/sequence-place-order.mmd` and `.svg` |

## CP3 — First website version and vibe-coding evidence

| # | Task | Output |
|---|---|---|
| 1 | Reuse the existing portfolio source in `site/` without redesigning it or changing AURA | `site/` copied from the recorded source commit |
| 2 | Record the first available assignment prompt and its output without inventing the original portfolio's development history | `ai-evidence.md`, Section 5 |
| 3 | Document the implementation choices and the distinction between reused code and TSIS additions | Section 5 |

## CP4 — Multilingual experience, testing, quality and agentic review

| # | Task | Output |
|---|---|---|
| 1 | Review the three-language experience and translation parity | Section 6; T-01–T-04 |
| 2 | Install test tooling, run 12+ automated tests, production build and build/security checks; record raw output | `docs/test-results.md` |
| 3 | Complete the traceability table and agentic review; record only verified findings | Sections 7–8; `docs/traceability.md`, `AI_USAGE.md`, `ai-evidence.md` |

## CP5 — Deployment and reflection

| # | Task | Output |
|---|---|---|
| 1 | Build locally with the Supabase env vars; upload `dist/` to InfinityFree `htdocs/`; activate HTTPS and verify `/`, a deep link, language switch, order flow and sign-in | `docs/deployment.md`, with URL, date and screenshots, written only after verification |
| 2 | Add the InfinityFree domain to Supabase Auth redirect URLs; preserve the existing Vercel entry | Noted in `docs/deployment.md` |
| 3 | Re-check Vercel, create the required tag and write the 400–600-word reflection | Section 10 and deployment evidence |

**InfinityFree assessment so far (from source only; nothing deployed):**

- Apache, static hosting only. Upload the contents of `dist/` only.
- `base: '/'` works at a domain root.
- The Supabase variables are baked in at build time.
- HTTPS and `.htaccess` support must be confirmed during the actual upload.

## CP5 — Final launch documentation

| # | Deliverable |
|---|---|
| 1 | `AI_USAGE.md`: tools used, for what, what was accepted or rejected, how outputs were verified |
| 2 | `ai-evidence.md`: real prompts and outputs only (exported or linked sessions, this one included) |
| 3 | `report.md`: completed in the required section structure, with the traceability "Result" column filled from executed runs only; Section 10 reflection finalized after deployment |
