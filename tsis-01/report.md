# TSIS #01 — Personal Website: Engineering Report

**Student:** Akbergen Yernur
**Repository:** `yrn2r/se-practice`, branch `tsis-01` (submission files are in the repository root)
**Checkpoint:** CP1–CP5 (submission report; completion status is recorded per deliverable)
**Last updated:** 2026-12-11

> **Submission status.** This report records the reused portfolio, the TSIS work prepared so far, and the remaining verification steps. The local test suite and production build have been executed successfully. InfinityFree deployment, public-site verification, official course validation, and final launch evidence remain outstanding.

## Deliverables index

| Deliverable | File(s) | Status |
|---|---|---|
| Technical audit | `docs/audit.md` | Done (from source reading) |
| Requirements + traceability | `docs/traceability.md` | Done (draft); Result column pending test runs |
| Sitemap | `docs/sitemap.md`, `docs/sitemap.mmd`, `docs/sitemap.svg` | Done (CP2) |
| Wireframes | `docs/wireframes/wireframes.md` | Done (CP2) |
| UML (2) | `docs/uml/component-diagram.mmd`, `docs/uml/sequence-place-order.mmd` (+ `.svg`) | Done (CP2) |
| Tests (≥ 12) | `site/tests/`, `site/vitest.config.ts` | **Executed: 20 tests passed** |
| InfinityFree config | `site/public/.htaccess` | Written (CP5 preparation); **not yet deployed** |
| Test and build results | `docs/test-results.md` | Local tests: 20 passed; build checks: 9/9 passed; evidence document must be updated |
| Deployment (InfinityFree HTTPS) | `docs/deployment.md` | **Pending**: student's machine |
| AI usage | `AI_USAGE.md`, `ai-evidence.md` | Draft; other tools to be added by the student |
| `submission.yml`, course validation scripts | repository root / course files | **Pending**: use the official course template and scripts |
| Local steps | `docs/runbook.md` | Done |

---

## 2. Requirements and Agile plan

### 2.1 Starting point: reuse of an existing website

This assignment **reuses an existing personal portfolio**. The portfolio was not built during TSIS #01.

| | |
|---|---|
| Source repository | https://github.com/yrn2r/portfolio |
| Source commit | `3b62a29122ea9ac02d2324025758f26b700212d2` (commit date 2026-09-10) |
| Live deployment | https://yrn2r.vercel.app/ (Vercel, deployed from the source repository) |
| Copy in this repository | `tsis-01/site/`, imported unmodified (a file-by-file comparison with the source commit showed no differences) |

**Reused as-is (existing work, done before TSIS #01):**

- Stack: Vite, React 18, TypeScript (strict), Tailwind CSS, Framer Motion, React Router 6, Supabase JS.
- Portfolio home: `Nav`, `Hero`, `Work`, `About`, `Services`, `Contact`, `Footer` (`src/components/`).
- Trilingual content (EN / RU / KZ) with stored language choice (`src/i18n/`).
- AURA store demo (`src/projects/aura/`):
  - collection and filter, per-card carousels, Scent Finder quiz, product pages;
  - cart, checkout with order placement;
  - Supabase sign-up, login and reviews (`supabase_schema.sql`).
- Visual identity and design tokens (`tailwind.config.js`, `src/index.css`, `src/projects/aura/styles/aura.css`).

**Scope decision (owner, 2026-12-11):** AURA is kept **exactly as it is**, as a working store demo where orders can be placed. The website is not redesigned or refactored, and no optional improvements are made.

**New TSIS #01 work:**

- Technical audit of the reused code (`docs/audit.md`).
- Requirements, traceability and test plan (`docs/traceability.md`).
- Sitemap, wireframes and two UML diagrams drawn from the actual implementation.
- An automated test suite of at least 12 tests checking existing behaviour. Only test tooling and test files are added.
- An InfinityFree compatibility check: one new file, `public/.htaccess`. The Vercel deployment stays as it is.
- `AI_USAGE.md` and `ai-evidence.md`, built from real session records.

This report does not describe how the existing portfolio was originally developed. That history is outside the scope of this assignment, and none of it is reconstructed here.

### 2.2 Stakeholders and goals

| Stakeholder | Goal |
|---|---|
| Site owner (student) | Present their work honestly; be contactable; meet TSIS #01 on time |
| Visitor (recruiter, client, peer) | Understand who the owner is and what they've built, in their language |
| Course instructor | Verify requirements, design artefacts, tests, deployment and honest AI usage |

### 2.3 Requirements

IDs: **FR** = functional, **NFR** = non-functional, **PR** = privacy and ethics. The full table, with file references, tests and results, is in [`docs/traceability.md`](docs/traceability.md).

**Functional**

| ID | Requirement | Status |
|---|---|---|
| FR-01 | The home page presents the owner and their positioning | Existing |
| FR-02 | Navigation to each home section | Existing |
| FR-03 | EN / RU / KZ, switchable without reload | Existing |
| FR-04 | Language choice persists; sensible first-visit default | Existing |
| FR-05 | Projects listed, with concept work labelled | Existing |
| FR-06 | AURA case study reachable from, and returns to, the portfolio | Existing |
| FR-07 | About and Services sections | Existing |
| FR-08 | Working contact links | Existing |
| FR-09 | AURA collection, filter, product pages | Existing |
| FR-10 | AURA Scent Finder | Existing |
| FR-11 | AURA cart and **placing an order** through checkout | Existing |
| FR-12 | AURA sign-up, login and reviews (Supabase) | Existing |
| FR-13 | Deep links work on InfinityFree | New (`.htaccess`) |
| FR-14 | The personal website identifies the owner, their positioning and work | Existing |

**Non-functional**

| ID | Requirement | Status |
|---|---|---|
| NFR-01 | Responsive layout | Existing (to be checked by screenshots) |
| NFR-02 | Type-safe production build | Existing (production build executed successfully) |
| NFR-03 | Translation parity | Existing (enforced by T-01) |
| NFR-04 | At least 12 executable automated tests | New |
| NFR-05 | Vercel unchanged; deployable to InfinityFree | New (InfinityFree) |
| NFR-06 | No secrets in the repo or build | Existing |
| NFR-07 | Works when Supabase isn't configured | Existing |
| NFR-08 | Accessibility basics | Existing, with known limitations (§3.5) |

**Privacy and ethics:** PR-01 to PR-07. See Section 3 and `docs/traceability.md`.

### 2.4 Product backlog

The backlog is ordered by priority. Story points are **estimates**.

| # | User story | Reqs | Priority | SP |
|---|---|---|---|---|
| 1 | As the owner, I need an automated test suite (≥ 12 tests) proving that the existing features work, including placing an order | NFR-04, FR-01–FR-12 | Must | 5 |
| 2 | As a visitor of the InfinityFree copy, I want shared deep links to open correctly | FR-13, NFR-05 | Must | 1 |
| 3 | As the instructor, I need a sitemap, wireframes and two UML diagrams that match the real implementation | CP2 design deliverables | Must | 3 |
| 4 | As the instructor, I need quality evidence: 12+ executed tests, build/security checks and agentic review | NFR-02–NFR-08 | Must | 3 |
| 5 | As the owner, I need the site verified live on InfinityFree, with Vercel unchanged | NFR-05 | Must | 2 |
| 6 | As the instructor, I need truthful AI-usage documentation and a final reflection | PR-06 | Must | 2 |

### 2.5 Iteration plan

The checkpoint mapping follows the TSIS #01 brief.

| Checkpoint | Goal | Outputs / report sections | Status |
|---|---|---|---|
| CP1 | Requirements, Agile plan, content, privacy and ethics | Sections 2–3; audit and traceability draft | Prepared; student review required |
| CP2 | Design | Section 4; sitemap, wireframes, two UML source diagrams and rendered diagrams | Prepared |
| CP3 | First website version and documented vibe-coding workflow | Section 5; existing portfolio copied into `site/`; first available prompt/output documented | Site reused; no new redesign; prompt evidence documented |
| CP4 | Multilingual experience, traceability, testing, security/quality and agentic review | Sections 6–8; translations review, 17 test IDs / 20 cases, quality audit and AI review | Local test execution and build completed; deployment and final review pending |
| CP5 | Launch and reflection | Sections 9–10; InfinityFree HTTPS URL, deployed checks, tag, 400–600-word reflection | Pending student deployment and verification |

**Working agreements**

- One branch (`tsis-01`), with small commits that each reference requirement IDs.
- **Definition of Done:** the deliverable exists; tests are executed and their real output is recorded; the traceability row is updated. Nothing is claimed without evidence.
- AURA and the existing UI are not modified.

---

## 3. Content, privacy and ethics

### 3.1 Content inventory

| Content | Where | Existing / new |
|---|---|---|
| Name "Yernur", "Digital Designer & Developer" | `Nav.tsx`, `Footer.tsx`, `index.html` | Existing |
| Hero, About, Services copy (EN / RU / KZ) | `src/i18n/translations.ts` | Existing |
| Projects: AURA (built store demo), NOIR COFFEE and VERTEX (labelled concepts) | `translations.ts:32-57`, `Work.tsx` | Existing |
| Contact: email, Telegram, GitHub | `src/components/Contact.tsx:6-12` | Existing |
| Education, skills, experience / CV | — | Not currently included; the existing site already presents the owner, positioning, work and contact details. No extra content is added for this submission. |

### 3.2 Personal data the site publishes about the owner

The only owner data published is: first name, email address, Telegram handle and GitHub profile. Student ID, phone number, home address and date of birth are not published.

### 3.3 Data collected from visitors

| Data | Where it goes | Retention | Purpose |
|---|---|---|---|
| Language choice | Visitor's browser (`localStorage` key `yernur-portfolio-lang`) | Until cleared | Remember the language |
| AURA cart contents | Visitor's browser (`aura-cart`) | Until cleared | Demo cart |
| Checkout form (name, email, address) | **Nowhere**: the inputs are discarded on submit (`CheckoutPage.tsx:12-16`) | — | Demo order. The page states that no payment is processed. |
| Newsletter email | **Nowhere** (`Newsletter.tsx:8-12`) | — | Demo |
| AURA account: email, password, display name | Supabase Auth (if configured) | Until the account is deleted | Sign-in for reviews |
| AURA reviews: text, rating, display name, timestamp | Supabase `public.reviews`, **publicly readable** | Until deleted by the author | Product reviews. RLS lets authors change only their own reviews. |
| IP address and request metadata | Google Fonts, the hosting provider (Vercel / InfinityFree), Supabase | Per the provider | Serving the site |

No analytics, advertising trackers or cookies are set by the site's own code. The source was searched for `analytics`, `gtag` and `cookie`. Supabase keeps its auth session in browser storage.

### 3.4 Ethical considerations

1. **Honesty about the work.** NOIR COFFEE and VERTEX are labelled as concept projects (`translations.ts:28`). AURA is stated to be "a fictional concept brand created for portfolio purposes" (`AuraFooter.tsx:35`). Its checkout says that no payment is processed.
2. **Reused work is disclosed** (§2.1), and no development history is invented.
3. **Transparent AI use.** AI assistance in this assignment is disclosed in `AI_USAGE.md`, with evidence in `ai-evidence.md`. Only real prompts and outputs are included. This CP1 draft was prepared with an AI assistant (Claude) working from the repository source.
4. **Honest verification.** Test results are reported only after the tests are executed. InfinityFree deployment is claimed only after it is verified live.

### 3.5 Known limitations (disclosed, not changed: out of scope by owner decision)

The owner decided to keep AURA and the existing UI unchanged for this assignment. The audit (`docs/audit.md`) found the following. They are disclosed here rather than fixed:

- **AURA sample reviews:** 14 quotes attributed to invented names are not individually marked as fictional. The brand as a whole is disclosed as fictional in the AURA footer.
- **AURA newsletter:** shows "You're on the list" although no email is stored.
- **AURA review author name:** falls back to the part of the email before "@" when no display name exists. The sign-up form requires a name, so this case is rare.
- **No privacy notice** for AURA accounts. §3.3 documents the data that's collected.
- **Accessibility:**
  - The mobile menu button has no accessible name, and there is no skip link.
  - The auth dialog has no focus trap.
  - Framer Motion animations ignore `prefers-reduced-motion`.
  - Kazakh is marked `lang="kz"` instead of `kk`.
- **Robustness:**
  - Unknown non-AURA URLs show an empty page.
  - The site fails to load if browser storage access throws.
- AURA is English-only.

---

## 4. Design (CP2)

### 4.1 Sitemap

The sitemap in `docs/sitemap.md` describes the routes and in-page sections found in the reused implementation. It distinguishes the portfolio home, the AURA routes, the AURA dialog flows, and concept projects that do not have separate pages. The Mermaid source is `docs/sitemap.mmd`; the rendered diagram is `docs/sitemap.svg`.

### 4.2 Wireframes

`docs/wireframes/wireframes.md` contains seven low-fidelity wireframes of the existing interface, including desktop and mobile portfolio layouts and the main AURA screens. They document the implementation; they are not proposed redesigns.

### 4.3 UML diagrams

Two UML-style diagrams are supplied as Mermaid source and rendered SVG:

- `docs/uml/component-diagram.mmd` / `.svg` — component relationships based on the existing source imports and application structure.
- `docs/uml/sequence-place-order.mmd` / `.svg` — the checkout and order-confirmation sequence based on `CheckoutPage.tsx` and cart context behaviour.

The source files are retained so the diagrams can be reviewed and regenerated. The SVG files are visual renderings of those sources.

## 5. Vibe-coded implementation and prototype (CP3)

### 5.1 Starting implementation

The first website version for this submission is the existing portfolio copied into `site/` from the public source repository at commit `3b62a29122ea9ac02d2324025758f26b700212d2`. It predates TSIS #01. The source was reused rather than rebuilding or redesigning it. AURA remains unchanged, including account registration, login, reviews, cart, checkout, order confirmation and routes.

### 5.2 Changes made for TSIS #01

The submission adds documentation and design artefacts, automated tests and their configuration, a build-check script, and an Apache `.htaccess` file for the planned InfinityFree deployment. No application file under `site/src/` was changed. The test dependencies are installed as development dependencies. The test suite has been executed successfully: 20 tests passed across 6 test files. The production build and 9 additional build checks also passed.

### 5.3 Prompt and output evidence

The original portfolio's historical creation prompts are not available and are not reconstructed. The first recorded AI prompt in this TSIS workflow is the repository-audit request reproduced in `ai-evidence.md` (E1). Its output was a source-based audit and a plan for reusing the existing site. Subsequent prompts and outputs are documented in the same evidence file. This is evidence of the current assignment workflow, not a claim that the original portfolio was generated in this assignment.

## 6. Three-language experience (CP4)

The portfolio supports Kazakh, Russian and English through `site/src/i18n/translations.ts` and `LanguageContext.tsx`. The visitor can switch languages without a page reload; the selected language is stored in browser local storage. On a first visit, the app uses the browser language for Kazakh or Russian and falls back to English for other languages. The translation structure is checked by test T-01, and language selection/persistence is covered by T-02–T-04. These tests have been executed as part of the local test run. The suite reports 20 passing tests across 6 test files.

AURA itself is English-only. This limitation is disclosed in Section 3.5 and in the audit; AURA is not modified as part of this submission.

## 7. Testing, security and quality assurance (CP4)

### 7.1 Test coverage

The test suite contains 17 test IDs (T-01–T-17), represented by 20 test cases including parameterized browser-language cases and the unknown-product case. Coverage includes translation parity, language selection, portfolio navigation and contact links, AURA catalogue and filters, product routes, scent finder, cart behaviour, checkout/order confirmation, and the unconfigured Supabase state. T-18 checks the production build output and T-19 is a deployed direct-route check.

**Execution status:** `npm test` completed successfully: 6 test files and 20 tests passed. `npm run test:build` also completed successfully: the production build succeeded and all 9 additional build checks passed. These are local results, not deployed-site checks. InfinityFree direct-route checks remain pending.

### 7.2 Security and privacy review

The source audit checks environment-variable handling, the absence of committed `.env` files, Supabase integration and row-level access policies, and the build output for service-role or secret keys. The browser bundle may contain only the public Supabase anon key; the service-role key must never be used in a client build. The build checker was executed against the generated `dist/` folder. All 9 checks passed, including checks for the SPA fallback and absence of secret keys in the production output.

The visitor-data inventory and known ethical limitations are documented in Sections 3.3–3.5. AURA remains a demonstration concept: the checkout does not process payment or persist checkout form values. Supabase account and review functionality remains enabled as requested.

### 7.3 Quality status

The audit identifies accessibility, storage-resilience, language metadata, sample-review and newsletter limitations. They are recorded rather than fixed because the agreed scope is to preserve the existing site and complete mandatory deliverables only. The quality status is therefore transparent: documentation and local automated checks are prepared and executed successfully. Accessibility audits, external user testing and deployed-site verification remain outstanding.

## 8. Repository, AI workflow and agentic review (CP4)

### 8.1 Repository workflow

The submission is organized under `tsis-01/` on the `tsis-01` branch of `yrn2r/se-practice`. The original portfolio repository remains untouched. The copied site is based on the recorded source commit in Section 2.1. The branch and pull request must remain open and unmerged for submission. No commit or push has been performed from the preparation environment.

### 8.2 AI tools and human decisions

Claude was used to inspect the repositories, audit the existing source, draft requirements and traceability, create design diagrams and wireframes, write tests, and prepare the runbook. ChatGPT was used to inspect the resulting archive independently, compare the files against the known checkpoint requirements, and identify documentation inconsistencies. The student made the scope decisions, especially keeping AURA unchanged and avoiding optional redesign or features. Tool use and evidence are recorded in `AI_USAGE.md` and `ai-evidence.md`; the student must add any other AI use from their own history.

### 8.3 Agentic review findings

The independent archive review found that the initial report and plan mapped deployment to CP4 instead of CP5, the implementation plan referred to `.puml` files although the actual diagrams are `.mmd`, and the final report lacked Sections 4–10. These documentation issues are corrected in this revision. The review also confirmed that no test, build, deployment or course validator result is present in the archive. Local test and build results have since been obtained and are recorded separately. Deployment and official course validation remain pending.

## 9. Deployment and launch (CP5)

The required target is a free InfinityFree subdomain served over HTTPS. The existing Vercel deployment at `https://yrn2r.vercel.app/` predates this assignment and is not a substitute for the InfinityFree launch. `site/public/.htaccess` provides the Apache single-page-application fallback; the HTTPS redirect remains commented until the SSL certificate is active.

**Deployment status: NOT DEPLOYED.** No InfinityFree URL, certificate, upload, direct-route check, Supabase redirect configuration or screenshot is claimed in this report. Follow `docs/runbook.md`, record the actual public HTTPS URL and checks in `docs/deployment.md`, and add the required release tag only after the deployed version has been verified. Re-check the existing Vercel site without changing its source repository.

The official course validation commands are `python tests/check_tsis.py` and `python tests/validate_submission.py`. The corresponding scripts and the `submission.yml` template were not included in the supplied archive. They must be obtained from the course materials or instructor; their schema and behaviour are not guessed here.

## 10. Reflection (CP5; draft to finalize after deployment)

This submission began with an existing personal portfolio rather than a blank project. I chose to reuse it because it already represents my work, includes a portfolio home page and an AURA case study, and supports Kazakh, Russian and English. The main engineering task was therefore not to create a new visual identity, but to understand the existing implementation, document it accurately and prepare evidence that its important behaviour can be checked. I kept the original portfolio repository separate and copied the recorded source version into the assignment repository so that the work for this course could be reviewed independently.

One important scope decision was to leave AURA unchanged. It already contains a product catalogue, filters, a scent-finder interaction, a cart, a demonstration checkout, account screens and reviews. Changing those features would have increased the risk of breaking a working project and would not have helped meet the central submission requirements. Instead, I documented the existing limitations and focused on the required artefacts: requirements and traceability, sitemap, wireframes, UML diagrams, tests, deployment preparation and AI-use evidence.

The AI tools were useful for reading a large codebase, identifying routes and dependencies, drafting documentation and generating a first test suite. However, their output could not be treated as proof by itself. I reviewed the archive separately and found inconsistencies in the checkpoint mapping, diagram file extensions and report completeness. Those findings showed why an independent review matters even when an agent has already inspected the source. I also kept the distinction between tests that were written and tests that were actually executed; no successful result is claimed without terminal evidence.

The local test dependencies have been installed, and the test suite and production build have been executed successfully. The test suite reports 20 passing tests across 6 files; the production build and all 9 additional build checks passed. The remaining practical work is to deploy the static build to InfinityFree, activate HTTPS, verify public routes and the ordering flow, complete the required launch evidence, and obtain and run the official course validators. The final submission must include the actual public HTTPS URL, screenshots, validation results and release tag. These activities will not be described as successful until they have been performed and documented.

This project also illustrates a practical boundary for AI-assisted development: an agent can accelerate code reading and produce a large amount of documentation, but it cannot replace source verification, running the commands or checking the public deployment. The most useful outcome of the review was not adding features; it was identifying inconsistencies before submission and separating completed artefacts from unverified claims. The priority for the final stage is therefore reliability and traceable evidence, not further visual changes.
