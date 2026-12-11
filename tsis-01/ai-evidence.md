# AI evidence: TSIS #01

Real prompts and outputs only. Prompts are quoted **verbatim** from the student's messages; long ones are shortened with "[…]". Outputs are described by the files they produced, which are in this repository, rather than retyped.

**Session:** Claude, 2026-12-11 (Asia/Almaty). Session link: https://claude.ai/code/session_01WSejmuUXrPAV8UwtJmhkt2. Access depends on the account's sharing settings. If the link isn't viewable by the instructor, attach an export or screenshots of the session.

> **To add by the student:** evidence from any other AI tool or chat used for TSIS #01, from that tool's own history. Do not reconstruct it from memory.

---

## E1: Strategy and audit request (09:39)

**Prompt (excerpt):**
> We have decided to reuse my existing personal portfolio website for TSIS #01. […] Do NOT redesign or rebuild the website unless a specific assignment requirement makes it necessary. […] DOCUMENTATION RULES: - Never fabricate historical development steps. […] - Never claim a test passed unless it was executed. - Never invent AI prompts or outputs.

**Output:** the live site returned only `<head>` metadata (client-rendered), and no repository was attached yet. The AI reported this instead of guessing.

## E2: Repository inspection (10:00)

**Prompt (excerpt):**
> Repositories: - Main assignment repository: https://github.com/yrn2r/se-practice - Existing personal portfolio: https://github.com/yrn2r/portfolio […] Do not modify or push anything yet. […] Do not expose credentials or tokens.

**Output (reported in the chat):**
- Both repos are public.
- `portfolio`: default branch `main`, head `3b62a29`.
- `se-practice`: default branch `week-01`, one commit, `README.md` empty (0 bytes).
- The session's GitHub token is invalid, so pushing isn't possible.
- Recommended: `git archive` the source commit into `tsis-01/site/`.

## E3: Technical audit and CP1 (11:19)

**Prompt (excerpt):**
> TASK: COMPLETE TECHNICAL AUDIT AND CP1 PREPARATION. […] For every finding, provide: - File path - Relevant implementation - Verification status - Missing functionality […] Do not: - Redesign the website. […] - Invent test results.

**Output:** `docs/audit.md`, `docs/traceability.md`, `report.md` (Sections 2–3), `docs/plan.md`.

## E4: Scope correction (17:48)

**Prompt (excerpt):**
> Keep AURA exactly as it currently is. Do not disable or modify: * Sign-up and login * Reviews * Cart * Checkout and ordering functionality […] Focus exclusively on completing the mandatory TSIS #01 deliverables […]

**Output:**
- The requirements were reduced: fix items were turned into documented "known limitations".
- `report.md`, `docs/traceability.md` and `docs/plan.md` were revised.
- A scope note was added to `docs/audit.md`.

## E5: CP2–CP4 (17:53)

**Prompt (excerpt):**
> Proceed with CP2 now. Prioritize mandatory deliverables only. […] After CP2, continue directly to CP3 and CP4 documentation and implementation. Give me exact commands for any steps that cannot be performed in your environment.

**Output:**
- `docs/sitemap.md` / `.mmd` / `.svg`, `docs/wireframes/wireframes.md`, `docs/uml/*.mmd` / `.svg`
- `site/tests/*`, `site/vitest.config.ts`, `site/public/.htaccess`, `site/package.json` (+2 scripts)
- `docs/runbook.md`, `docs/test-results.md`, `docs/deployment.md`, this file and `AI_USAGE.md`

## E6: Corrections made during the session (evidence of verification)

- The audit's line numbers for `FragranceCarousel.tsx`, `CinematicMedia.tsx` and `AuraFooter.tsx` were checked against the source and corrected.
- In the component diagram, `*` was rendered as italics by Mermaid. It was spotted in a rendered PNG and replaced with "(catch-all 404)" / "(any)".
- `npm pkg set` reordered `dependencies` in `package.json`. The file was restored from the source commit and only the two script lines were added.


---

## E7: Independent archive review with ChatGPT (2026-12-11)

**User prompt (verbatim):**
> Блея, братан, у него лимит. Сможешь сам дальше?

**Follow-up evidence:** the student uploaded `tsis-01.zip` for review.

**Output:** ChatGPT inspected the archive contents and key files. It identified the incomplete report (only Sections 2–3), the incorrect mapping of deployment to CP4, stale `.puml` references although the supplied diagrams are `.mmd`, and the need to document CP4 quality work separately from CP5 deployment. It updated the report, plan, runbook, deployment checklist and AI-use record. It did not change application source files or AURA. A pinned npm dependency installation attempt timed out, so tests and build remain unexecuted.

## E8: Local test and build verification follow-up (2026-12-11)

**Context:** After ChatGPT provided the local verification commands, the student ran them on their Windows environment and shared the generated output-file listing.

**Student-run results:**
-
pm test: 6 test files passed; 20 tests passed.
-
pm run test:build: production build successful.
- Build checks: 9/9 passed.
- Captured terminal output: docs/test-output.txt and docs/build-output.txt.
- Environment details: docs/environment.txt.

**ChatGPT follow-up:** identified outdated statements in AI_USAGE.md and i-evidence.md that still described tests and build as pending. The documentation was updated to distinguish the earlier AI environment limitation from the student's successful local verification.

**Remaining:** InfinityFree deployment, HTTPS and deployed checks have not yet been verified.
