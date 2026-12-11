# AI usage: TSIS #01

This file records how AI tools were used in TSIS #01. Evidence is in [`ai-evidence.md`](ai-evidence.md). Only real usage is listed; nothing is reconstructed.

> This record covers the Claude session and the ChatGPT review and follow-up in this assignment.

## Tools

| Tool | Where | Used for |
|---|---|---|
| Claude (Anthropic), agentic session in the Claude app; configured model `claude-sonnet-5-5` | Cloud workspace with read-only clones of `yrn2r/portfolio` and `yrn2r/se-practice` | Audit, documentation, diagrams, test code, deployment runbook |
| ChatGPT (OpenAI), this conversation | Reviewed the supplied `tsis-01.zip` archive and its contents | Independent consistency review, identification and correction of checkpoint/report/runbook mismatches; no site source changes |
| _Other tools: add from your own history_ | | |

## What the AI did (Claude session, 2026-12-11)

| Activity | Output | Human role |
|---|---|---|
| Checked GitHub access, branches and repo contents; found that `se-practice/README.md` is empty and the GitHub token in the session is invalid | Reported in the chat | Student set the strategy and the constraints |
| Read every source file of the reused portfolio and wrote a findings-only audit | `docs/audit.md` | Student decided that AURA is kept unchanged and the scope is mandatory deliverables only |
| Drafted the FR / NFR / PR requirements, traceability and test plan | `docs/traceability.md` | Student scope decisions applied in the revision |
| Drafted report Sections 2–3 | `report.md` | To be reviewed by the student |
| Sitemap, wireframes, two UML diagrams (Mermaid source; rendered to SVG to check the syntax) | `docs/sitemap.*`, `docs/wireframes/`, `docs/uml/` | To be reviewed by the student |
| Wrote 17 test cases (Vitest + Testing Library), a build-check script and `.htaccess` | `site/tests/`, `site/vitest.config.ts`, `site/public/.htaccess`, 2 script lines in `site/package.json` | Student runs them locally |
| Wrote the local runbook and result templates | `docs/runbook.md`, `docs/test-results.md`, `docs/deployment.md` | Student executes and records the results |

## Limits of the AI work (stated, not hidden)

- **Tests not executed by the AI.** Package installation was blocked in the session, so the tests and the build could not be run there. The tests were initially written without execution in the AI environment. The student subsequently ran them locally; actual results are recorded in `docs/test-results.md`.
- **The build-check script** was exercised only against dummy `dist/` folders, to check its own logic. That is not a check of the real build.
- **No deployment** was done by the AI. InfinityFree deployment and HTTPS are done and verified by the student.
- **No changes to the existing site's source:** no file under `site/src/` was modified, and AURA is unchanged.
- **Some line references** in the audit were wrong by a few lines at first. They were re-checked against the source and corrected in the same session.
- The AI did not have the course's `submission.yml` template or validation scripts, and did not create substitutes for them.
- ChatGPT did not execute Vitest or the production build. The student installed dependencies and ran both locally on 2026-12-11.

## How AI output was verified

- File and line references in the audit were spot-checked with `sed -n` against the copied source.
- Diagrams were rendered with the Mermaid CLI. A broken render (an asterisk interpreted as italics) was found and fixed.
- The copied site was compared with the source commit (`diff -rq`) to confirm it is unchanged apart from the TSIS additions.
- Tests and the production build: **passed locally**. Vitest: 20/20 tests; production build: successful; build checks: 9/9. See `docs/test-results.md`, `docs/test-output.txt` and `docs/build-output.txt`.
- ChatGPT independently inspected the ZIP file list and key documentation/source files, then corrected the CP4/CP5 mapping, report section coverage, Mermaid file extensions, and runbook submission steps. It did not alter `site/src/` or AURA.

## Human decisions and verification

### Accepted AI outputs
1. Reusing the existing portfolio instead of rebuilding it.
2. Keeping the existing AURA functionality intact, including authentication, reviews, cart and checkout.
3. Using the generated requirements, diagrams, test suite and build checks as the basis for the submission.

### Corrected AI outputs
1. Incorrect source line references in the audit were checked against the code and corrected.
2. A Mermaid rendering issue caused by an asterisk was identified and corrected.
3. Documentation statements that tests and builds were still pending were updated after the student's local successful runs.

### Rejected or deliberately out-of-scope suggestions
The student chose not to modify AURA or redesign the existing interface. Suggested optional fixes and improvements were not applied because preserving the existing application was an explicit scope decision.

### Student-run verification (2026-12-11)
- Vitest: 6 test files passed, 20 tests passed.
- Production build: successful.
- Build checks: 9/9 passed.
- InfinityFree deployment, HTTPS verification and deployed checks remain outstanding.
