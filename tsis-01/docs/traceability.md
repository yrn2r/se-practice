# TSIS #01 — Requirements traceability (draft, CP1)

**Status:** test code is written but no test has been executed yet. The "Expected" column is a source-based prediction, not a result; "Result" stays empty until a test is executed.

**Scope decision (owner, 2026-12-11):** AURA is kept exactly as it is (sign-up and login, reviews, cart, checkout and ordering, routes). Only mandatory deliverables are in scope. The tests check **existing behaviour**. Source files are not changed to make tests pass.

**Where requirements come from:**

- **B** — the TSIS #01 brief as relayed by the student (deliverables, documentation rules, scope decision).
- **A** — derived from the technical audit (`docs/audit.md`, section ids A1–A13).

**Implementation status:** **Existing** = present in the reused portfolio at `3b62a29`, unchanged. **New** = TSIS work. **Known limitation** = found by the audit, documented, not fixed (out of scope).

Paths are relative to `tsis-01/site/`.

## Functional requirements

| ID | Requirement | Src | Implementation | Status | TSIS change | Test | Result |
|---|---|---|---|---|---|---|---|
| FR-01 | The home page presents the owner and their positioning | B | `src/components/Hero.tsx`, `Nav.tsx`, `index.html` | Existing | None | T-05 | — |
| FR-02 | Visitors can navigate to each home section | A1 | `Nav.tsx:16-107` | Existing | None | T-05 | — |
| FR-03 | The site is available in EN / RU / KZ, switchable without reload | B | `src/i18n/translations.ts`, `LanguageContext.tsx`, `Nav.tsx` | Existing | None | T-01, T-04 | — |
| FR-04 | The language choice persists and defaults sensibly on the first visit | B | `LanguageContext.tsx:14-37` | Existing | None | T-02, T-03, T-04 | — |
| FR-05 | Projects are listed, with concept work labelled | A1 | `Work.tsx`, `translations.ts:24-57` | Existing | None | T-06 | — |
| FR-06 | Visitors can open the AURA case study and return to the portfolio | A6 | `Work.tsx:59,80,103`; `AuraNavbar.tsx:34-40` | Existing | None | T-06, T-08 | — |
| FR-07 | About and Services sections describe the owner | B | `About.tsx`, `Services.tsx` | Existing | None | T-05 | — |
| FR-08 | Visitors can contact the owner through working links | B | `Contact.tsx:6-22` | Existing | None | T-07 | — |
| FR-09 | AURA: browse and filter the 7-item collection; open a product page | A7 | `Collection.tsx`, `CollectionFilters.tsx`, `FragrancePage.tsx` | Existing | None | T-08, T-09, T-10 | — |
| FR-10 | AURA: Scent Finder recommends a fragrance | A7 | `ScentFinder.tsx` | Existing | None | T-14 | — |
| FR-11 | AURA: cart (add / merge / quantity / remove / subtotal, persisted) and **placing an order** through checkout | A7, B | `CartContext.tsx`, `CartPage.tsx`, `CheckoutPage.tsx` | Existing | None | T-11, T-12, T-13, T-15, T-16 | — |
| FR-12 | AURA: sign-up, login and reviews via Supabase; graceful notice when not configured | A8, B | `lib/supabase.ts`, `AuthContext.tsx`, `AuthModal.tsx`, `FragranceReviews.tsx`, `supabase_schema.sql` | Existing | None | T-17 (unconfigured path); manual check on the live site (configured path) | — |
| FR-13 | Deep links load directly on InfinityFree (Apache) | B, A1 | `BrowserRouter`; no rewrite file in the original source | **New** | Add `public/.htaccess`. This is a new file; no source changes. | T-18, T-19 | — |
| FR-14 | The personal website identifies the owner, their positioning and work | B | `Hero.tsx`, `About.tsx`, `Work.tsx`, `Contact.tsx` | Existing | None | T-05 | — |

## Non-functional requirements

| ID | Requirement | Src | Implementation | Status | TSIS change | Test | Result |
|---|---|---|---|---|---|---|---|
| NFR-01 | Responsive layout (mobile menu, breakpoints) | A4 | Tailwind breakpoints | Existing | None | Manual screenshots at 360 / 1280 px (pending) | — |
| NFR-02 | Type-safe production build | A10 | TS strict, `tsc -b && vite build` | Existing | None | T-18 | — |
| NFR-03 | Translations kept in parity | A2 | Not enforced by types | Existing (parity holds today) | Enforced by a test | T-01 | — |
| NFR-04 | At least 12 automated, executable tests run with `npm test` | B | None | **New** | Vitest, Testing Library and jsdom as dev dependencies; `test` script; test files | T-01–T-17 | — |
| NFR-05 | Vercel deployment unchanged; the same build is deployable to InfinityFree | B | Vercel deploys from `yrn2r/portfolio` | **New** (InfinityFree) | `.htaccess`; documented build and upload procedure | T-18, T-19, recorded deployment check | — |
| NFR-06 | No secrets in the repository or the build output | A9 | `.gitignore`, `.env.example` | Existing | None | T-18 (secret scan) | — |
| NFR-07 | Resilient when Supabase is not configured | A8 | Null-client guards | Existing | None | T-17 | — |
| NFR-08 | Accessibility basics: landmarks, labelled forms, focus outline | A5 | See audit A5 | Existing, with known limitations | None (gaps documented) | Covered indirectly by T-16 (fields found by label) | — |

## Privacy and ethics requirements

These are met by **existing behaviour** plus **disclosure in `report.md` §3**. No AURA changes.

| ID | Requirement | Src | Implementation | Status | TSIS change | Test | Result |
|---|---|---|---|---|---|---|---|
| PR-01 | Only owner-approved personal data is published; no ID numbers, phone or address | B | Contact: email, Telegram, GitHub | Existing | Owner confirms (§3.2) | T-07 + review | — |
| PR-02 | Concept and fictional work is disclosed | A7 | Concept note (`translations.ts:28`); AURA footer (`AuraFooter.tsx:35`) | Existing | None | T-06, T-08 | — |
| PR-03 | Demo checkout stores no personal data and says it is a demo | A7 | `CheckoutPage.tsx:12-16,30,44,67` | Existing | None | T-16 | — |
| PR-04 | Data collection is documented honestly | A8, A12 | — | **New** | Data inventory in `report.md` §3.3 | Document review | — |
| PR-05 | Ethical limitations are disclosed, not hidden (sample reviews, demo newsletter message, Google Fonts) | A7, A12 | — | **New** | `report.md` §3.4–3.5 | Document review | — |
| PR-06 | AI assistance is disclosed truthfully | B | — | **New** | `AI_USAGE.md`, `ai-evidence.md` from real sessions | Document review | — |
| PR-07 | Reuse of existing work is disclosed; no fabricated history | B | — | **New** | `report.md` §2.1 | Document review | — |

## Test plan

**Stack:** Vitest + @testing-library/react + @testing-library/user-event + @testing-library/jest-dom + jsdom. These are dev dependencies only and are **additive**, so the runtime stack doesn't change. Framer Motion's `useInView` needs an `IntersectionObserver` stub in the test setup file. That stub lives in the test setup, not in the source.

"Expected" is a **prediction from reading the source**, not a result.

| ID | Type | Behaviour checked (existing code) | Reqs | Expected |
|---|---|---|---|---|
| T-01 | Unit | `en`, `ru` and `kz` have identical key paths and array lengths | FR-03, NFR-03 | Pass |
| T-02 | Component | A stored `ru` makes the nav render "Работы" | FR-04 | Pass |
| T-03 | Component | With no stored value: `navigator.language` `kk-KZ` → KZ, `ru-RU` → RU, `de-DE` → EN | FR-04 | Pass |
| T-04 | Component | Clicking KZ changes the nav text and writes `kz` to `yernur-portfolio-lang` | FR-03, FR-04 | Pass |
| T-05 | Component | The home page renders `#work`, `#services`, `#about` and `#contact` with nav links to each | FR-01, FR-02 | Pass |
| T-06 | Component | The AURA row links to `/projects/aura`; NOIR and VERTEX show the concept note and have no link | FR-05, FR-06, PR-02 | Pass |
| T-07 | Component | Contact hrefs are `mailto:`, `https://t.me/…` and `https://github.com/yrn2r`; external links have `rel="noreferrer"` | FR-08, PR-01 | Pass |
| T-08 | Component | `/projects/aura` renders the AURA home with 7 products and the "fictional concept brand" footer | FR-06, FR-09, PR-02 | Pass |
| T-09 | Component | The "For Him" / "For Her" / "Unisex" filters show the right subsets | FR-09 | Pass |
| T-10 | Component | `/projects/aura/fragrance/verde` shows VERDE and €125 (default 50 ml); an unknown slug shows "Lost the scent." | FR-09 | Pass |
| T-11 | Unit (hook) | Adding the same id + size twice merges the quantity | FR-11 | Pass |
| T-12 | Unit (hook) | `setQuantity(…, 0)` removes the line; subtotal = Σ price × qty | FR-11 | Pass |
| T-13 | Unit (hook) | The cart is saved to `aura-cart` and restored; a non-array stored value gives an empty cart | FR-11 | Pass |
| T-14 | Component | Scent Finder: Fresh → Rain recommends VERDE | FR-10 | Pass |
| T-15 | Component | `/projects/aura/checkout` with an empty cart redirects to the cart ("Your cart is empty.") | FR-11 | Pass |
| T-16 | Component | **Place order:** with a cart line, fill the required fields → "Place order" → "Thank you." + order number; the cart is emptied | FR-11, PR-03 | Pass |
| T-17 | Component | With no Supabase env vars, "Account" opens a modal showing the not-configured notice and no password field | FR-12, NFR-07 | Pass |
| T-18 | Script | `npm run build` exits 0; `dist/index.html` exists; `dist/.htaccess` exists; no `service_role` or `.env` content in `dist/` | NFR-02, NFR-05, NFR-06, FR-13 | Unknown |
| T-19 | E2E (Playwright) or manual | A direct load of `/projects/aura/cart` on the deployed InfinityFree site returns the app | FR-13, NFR-05 | Unknown |

That is 17 Vitest tests plus 2 build/deploy checks. The 12-test minimum is met by T-01–T-17 alone.

## Known limitations (documented, not fixed: out of scope)

From the audit, kept for honesty. Details are in `docs/audit.md`.

- Unknown non-AURA URLs render an empty page (A1).
- The app fails to mount if `localStorage` throws (A3).
- Kazakh sets `<html lang="kz">`; the valid code is `kk` (A2).
- The mobile menu button has no accessible name; there's no skip link; the auth dialog has no focus trap; Framer Motion animations ignore reduced-motion (A5).
- AURA is English-only (A2).
- AURA sample reviews are not individually labelled as fictional; the demo newsletter shows a success message without storing anything; a review author name can fall back to the email prefix (A7, A8).
- Missing SEO extras and security headers (A11, A12).

## Test implementation (CP4)

The tests are written; **none has been executed yet** (see `docs/test-results.md`). Run them with `npm test` in `tsis-01/site/`.

| File | Test IDs |
|---|---|
| `site/tests/i18n.test.tsx` | T-01, T-02, T-03 (3 cases), T-04 |
| `site/tests/portfolio.test.tsx` | T-05, T-06, T-07 |
| `site/tests/aura-catalogue.test.tsx` | T-08, T-09, T-10, T-10b (unknown slug), T-14 |
| `site/tests/cart.test.tsx` | T-11, T-12, T-13 |
| `site/tests/checkout.test.tsx` | T-15, T-16 |
| `site/tests/auth.test.tsx` | T-17 |
| `site/tests/build-check.mjs` (`npm run test:build`) | T-18 (9 checks) |
| `docs/deployment.md` (manual / curl) | T-19 |

Shared setup is in `site/tests/setup.ts`. It does three things:
- stubs the browser APIs that jsdom lacks;
- skips Framer Motion animations;
- mocks the Supabase client as `null`, so that tests never contact a real project.

`site/vitest.config.ts` is a new file; `vite.config.ts` is unchanged. **No file under `site/src/` was modified.**
