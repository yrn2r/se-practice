# TSIS #01 — Technical audit of the reused portfolio

**Audit date:** 2026-12-11
**Subject:** `tsis-01/site/`, an unmodified copy of [`yrn2r/portfolio`](https://github.com/yrn2r/portfolio) at commit `3b62a29122ea9ac02d2324025758f26b700212d2` (commit date 2026-09-10)
**Deployed instance:** https://yrn2r.vercel.app/ (deployed from the `portfolio` repository, which is not part of this assignment's changes)

> **Scope decision (owner, 2026-12-11):** this audit records findings only. AURA is kept exactly as it is, including sign-up and login, reviews, cart, checkout and ordering, and all routes. Findings are **not** fixed unless a mandatory TSIS #01 deliverable needs it. Unfixed findings are listed as known limitations in `report.md` §3.5. The "Gaps" columns below describe what is missing; they are not a to-do list.

## Method and limits

- Every tracked source file was read: 47 files under `src/` plus `index.html`, configs and `supabase_schema.sql`.
- **Nothing was built, run or tested.** Package installation is blocked in the audit environment, so `npm ci`, `npm run build` and any browser check were impossible. Every "verified" status below means *confirmed by reading the source*, not observed at runtime, unless marked **(live)**.
- The live site was fetched once. It is client-rendered, so only the `<head>` metadata came back. That metadata matches `index.html`.
- Git history: only a shallow clone of the latest commit was inspected. No claims are made about how or when the existing code was written.

**Status legend:**

| Status | Meaning |
|---|---|
| ✅ Source | Confirmed by reading the code |
| ✅ Live | Observed on the deployed site |
| ⚠️ Partial | Exists, but has gaps |
| ❌ Missing | Not implemented |
| ❓ Runtime | Needs a browser or build check; not yet done |

Paths are relative to `tsis-01/site/`.

---

## A1. Pages and routes

| Route | Implementation | Status | Gaps |
|---|---|---|---|
| `/` | `src/App.tsx:8` → `src/pages/PortfolioHome.tsx`: Nav, Hero, Work, About, Services, Contact, Footer | ✅ Source | — |
| `/#work`, `#services`, `#about`, `#contact`, `#top` | Section ids in `src/components/*.tsx`; anchors in `Nav.tsx:16-21`, `Hero.tsx:81,87`, `Footer.tsx:13` | ✅ Source | — |
| `/projects/aura` | `src/App.tsx:9` → `src/projects/aura/AuraApp.tsx:21` (index → `AuraHome`) | ✅ Source | — |
| `/projects/aura/fragrance/:slug` | `AuraApp.tsx:23-26` → `pages/FragrancePage.tsx`; 7 slugs in `data/fragrances.ts` (verde, noir, eclat, sable, luna, ember, mist) | ✅ Source | An unknown slug shows an in-page "not found" message (`FragrancePage.tsx:26-28`) |
| `/projects/aura/cart` | `AuraApp.tsx:28-31` → `pages/CartPage.tsx` | ✅ Source | — |
| `/projects/aura/checkout` | `AuraApp.tsx:33-36` → `pages/CheckoutPage.tsx`; redirects to cart when the cart is empty (`CheckoutPage.tsx:18-20`) | ✅ Source | — |
| `/projects/aura/*` (unknown) | `AuraApp.tsx:38-41` → `AuraNotFound` | ✅ Source | — |
| **Any other path** (e.g. `/about`, `/foo`) | No catch-all route in `src/App.tsx` | ❌ Missing | Renders an **empty page**. A portfolio-level 404 page is needed. |
| Direct load or refresh of a deep link | `BrowserRouter` (`src/main.tsx:10`); no `vercel.json`, `_redirects` or `.htaccess` in the repo | ❓ Runtime | Without an SPA fallback, the host may return 404 for `/projects/aura/cart`. Must be checked on Vercel; on InfinityFree (Apache) it **will** need an `.htaccess` rewrite. |
| NOIR COFFEE, VERTEX projects | `src/i18n/translations.ts:41-56`; `Work.tsx:42` treats only AURA as built | ✅ Source | No pages exist for these two. They are honestly labelled "Concept project — not a real client engagement" (`translations.ts:28`). |

## A2. Translations (EN / RU / KZ)

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Three languages for the portfolio home | `src/i18n/translations.ts:9-318` has `en`, `ru` and `kz` objects covering nav, hero, work, about, services, contact and footer | ✅ Source | — |
| Key parity between languages | `type Translations = typeof translations.en` (`translations.ts:320`). The object is `as const`, and `LanguageContext.tsx:47` casts with `as Translations`. | ⚠️ Partial | The cast **hides** missing or extra keys, so TypeScript does not guarantee that RU and KZ match EN. Manual comparison found all three structurally aligned today. An automated parity test is needed. |
| Switcher UI | `src/components/Nav.tsx:51-66` (desktop) and `:93-105` (mobile); order KZ, RU, EN (`translations.ts:3-7`) | ✅ Source | The mobile buttons lack `aria-pressed` (the desktop ones have it). |
| AURA case study | No `useLanguage` anywhere under `src/projects/aura/` | ⚠️ Partial | **AURA is English-only.** Its UI strings are hard-coded (e.g. `AuraNavbar.tsx:21-25`, `CheckoutPage.tsx`, `AuthModal.tsx`). Whether this matters depends on the spec. |
| Footer name, contact labels | `Footer.tsx:11` "© {year} Yernur."; the labels Email, Telegram and GitHub are identical in all languages | ✅ Source | Acceptable (proper nouns). |
| `<html lang>` value | `LanguageContext.tsx:36` sets `document.documentElement.lang = lang` | ⚠️ Partial | Kazakh is set to **`kz`**. The valid BCP 47 / ISO 639-1 code is **`kk`**, so screen readers and search engines will not recognise it. Fix: map `kz` → `kk` for the attribute only. |
| Kazakh copy quality | `translations.ts:245`: "жасалған әзірленген" reads as two consecutive participles | ❓ Review | Should be checked by a Kazakh speaker. Not changed by the audit. |
| `<meta description>` and `<title>` | `index.html:7,9`: English only, never updated on language change | ⚠️ Partial | — |

## A3. Language persistence

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Stored choice | `localStorage` key `yernur-portfolio-lang`, written on every change (`LanguageContext.tsx:4,34-37`) | ✅ Source | — |
| Initial language | stored value → `navigator.language` (`ru` → RU, `kk` → KZ) → EN (`LanguageContext.tsx:14-29`) | ✅ Source | — |
| Invalid stored value | `stored in translations` guard (`:19`) | ✅ Source | `'toString' in translations` is `true` (inherited property), so a stored value of `toString` passes the guard and crashes rendering. Edge case; fix with `Object.hasOwn`. |
| Storage unavailable | `localStorage.getItem` and `setItem` are **not** wrapped in `try/catch` (`:17,35`) | ⚠️ Partial | Where storage access throws (blocked site data, some privacy modes), the whole app fails to mount. By contrast, the AURA cart *does* guard storage (`CartContext.tsx:28-36,43-47`). |

## A4. Responsive implementation

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Viewport meta | `index.html:6` | ✅ Source + ✅ Live | — |
| Breakpoints | Tailwind `sm` / `md` / `lg` throughout; `.container-edit` padding `px-6 md:px-10` (`index.css:40-42`) | ✅ Source | — |
| Mobile navigation | Hamburger below `md` (`Nav.tsx:69-107`, `AuraNavbar.tsx:88-122`) | ✅ Source | — |
| Hero type scale | `text-[3rem] … lg:text-[5.2rem]` (`Hero.tsx:62`) | ❓ Runtime | The long Kazakh and Russian hero words ("Разрабатываю", "Жобалаймын") at 3rem on 320–360 px screens may overflow. Needs a screenshot check. |
| Carousel controls on touch | Prev/next buttons are `hidden md:flex` and `opacity-0 group-hover:opacity-100` (`FragranceCarousel.tsx:99,108`); swiping via drag (`:74-78`) | ⚠️ Partial | Touch users have swipe and progress tabs. Keyboard users: see A5. |
| Verified across devices | — | ❓ Runtime | No screenshots at 360 / 768 / 1280 px yet. |

## A5. Accessibility

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Landmarks | `<header>`, `<nav>`, `<main>`, `<footer>` (`PortfolioHome.tsx`, `AuraLayout.tsx`) | ✅ Source | — |
| Skip link | — | ❌ Missing | Add a "Skip to content" link. |
| Heading order | Portfolio: one `h1` (Hero), `h2` per section, `h3` per item. AURA product page: `h1` name, `h2` Reviews. | ✅ Source | The portfolio `h1` is "Design. Develop. Create." and does not contain the person's name (see SEO). |
| Focus indicator | `:focus-visible` outline (`index.css:33-36`); AURA override (`aura.css:21-24`) | ✅ Source | — |
| Reduced motion | CSS rule (`index.css:49-56`, `aura.css:66-70`) | ⚠️ Partial | It only affects CSS transitions. **Framer Motion animations are JavaScript** and ignore it: there is no `useReducedMotion` or `MotionConfig reducedMotion="user"` anywhere in `src/`. |
| Mobile menu button | `Nav.tsx:69-75`: content is "☰" / "✕"; has `aria-expanded` | ⚠️ Partial | **No accessible name** (screen readers announce the symbol). AURA's button has `aria-label="Toggle menu"` (`AuraNavbar.tsx:92`). |
| Decorative hero SVG | `Hero.tsx:101-125` | ⚠️ Partial | Add `aria-hidden="true"`. |
| Project images | AURA cover `alt="AURA perfume collection"` (`ProjectVisual.tsx:12`); NOIR and VERTEX inline SVGs have no title or `aria-hidden` | ⚠️ Partial | — |
| Redundant links | Each AURA row has 3 links to the same URL (`Work.tsx:59,80,103`) | ⚠️ Minor | Extra tab stops. |
| Auth dialog | `role="dialog"`, `aria-modal`, Escape to close, labelled close button (`AuthModal.tsx:69-79,20-26`) | ⚠️ Partial | **No focus move into the dialog and no focus trap**; focus is not returned on close. Status/error messages are not in an `aria-live` region. |
| Form labels | Checkout: `<label htmlFor>` (`CheckoutPage.tsx:101-115`). Newsletter: `sr-only` label. Auth: wrapping labels. | ✅ Source | The **review textarea has no label**, only a placeholder (`FragranceReviews.tsx:155-163`). |
| Toggle-button state | Size buttons (`FragrancePage.tsx:81-91`) and star-rating buttons (`FragranceReviews.tsx:142-150`) | ⚠️ Partial | No `aria-pressed`; the selected state is conveyed only visually. |
| Carousel keyboard use | Prev/next only appear on hover (`FragranceCarousel.tsx:99,108`) | ⚠️ Partial | Visible-on-focus is missing (`group-focus-within`). A `role="tablist"` containing buttons nested in a link context. |
| Autoplay video | `CinematicMedia.tsx:37-50` (`autoPlay muted loop`), used by `AuraHero` | ⚠️ Partial | No pause control (WCAG 2.2.2). The video file doesn't exist yet, so there is no impact today. |
| Colour contrast | Body text `paper-muted #9BA3B8` on `ink #12182A`; `paper-dim #6B7285` on ink; AURA greys at 40–50 % opacity | ❓ Runtime | Needs measurement. `paper-dim` and the AURA `/40`–`/45` text are likely below 4.5:1. |
| Automated a11y check | — | ❓ Runtime | No axe or Lighthouse run yet. |

## A6. Project navigation

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Portfolio → AURA | `<Link to="/projects/aura">` ×3 (`Work.tsx:59,80,103`) | ✅ Source | — |
| AURA → portfolio | "Portfolio" link (`AuraNavbar.tsx:34-40`), "← Back to portfolio" (`AuraFooter.tsx:28-30`) | ✅ Source | — |
| In-AURA hash links | `AuraHome.tsx:14-22` scrolls to `#collection` / `#scent-finder` / `#story` after mount | ✅ Source | — |
| Scroll reset on route change | `AuraLayout.tsx:17-19` | ✅ Source | The portfolio home has none, so returning from AURA keeps the previous scroll position (❓ runtime). |
| Document title | AURA sets and restores a title (`AuraLayout.tsx:9-15`) | ✅ Source | No per-page titles (e.g. fragrance name). |

## A7. AURA functionality

| Feature | Implementation | Status | Gaps |
|---|---|---|---|
| Collection + gender filter | `Collection.tsx`, `CollectionFilters.tsx` | ✅ Source | — |
| Per-card carousel | `FragranceCarousel.tsx` (wrap-around index, drag threshold 40 px) | ✅ Source | — |
| Scent Finder quiz | `ScentFinder.tsx:13-36`: +2 for a mood match, +2 for an atmosphere match; ties keep the **first** fragrance | ✅ Source | Pure function `recommend()` is not exported, so it can't be unit-tested without a small refactor. |
| Product page | `FragrancePage.tsx`: sizes 30/50/100 ml, quantity ≥ 1, pyramid, performance bars, related items (first 2 others) | ✅ Source | — |
| Cart | `CartContext.tsx`: merges same id+size, quantity < 1 removes, subtotal from `PRICE_TABLE` (€85/125/175), stored under the `aura-cart` key with a try/catch | ✅ Source | The stored cart is not validated beyond `Array.isArray`, so a tampered entry with an unknown size gives a `NaN` subtotal. |
| Checkout | `CheckoutPage.tsx`: demo form, **values are not stored or sent anywhere** (inputs are uncontrolled and discarded); clears cart; random order number | ✅ Source | Clearly labelled as a demo (`:44,67,30`). |
| Newsletter | `Newsletter.tsx:8-12`: sets `submitted` only | ⚠️ Ethics | Shows "You're on the list" although **nothing is saved**. Misleading copy (see Section C). |
| Static reviews | 14 named quotes in `data/fragrances.ts:77-252`, 4 repeated in `components/Reviews.tsx:3-8`; always rendered as 5 stars (`FragranceReviews.tsx:98-100`) | ⚠️ Ethics | Invented people's names presented in the same format as real user reviews. The site footer does say "AURA is a fictional concept brand" (`AuraFooter.tsx:35`), but the reviews themselves are not labelled as sample content. |
| Media assets | `public/projects/aura/**` doesn't exist (only `public/aura-cover.png`, `public/favicon.svg`) | ✅ Source | All AURA imagery and video renders the labelled placeholder (`CinematicMedia.tsx:63-72`). Intentional, per `README.md`. |

## A8. Supabase integration

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Client | `src/projects/aura/lib/supabase.ts`: created only if both env vars are set, otherwise `null` | ✅ Source | — |
| Graceful degradation | `AuthContext.tsx:21-25,41,47,60`; `AuthModal.tsx:86-90` shows a "Supabase still needs to be connected" message; reviews fetch is skipped (`FragranceReviews.tsx:32`) | ✅ Source | The "not configured" message mentions `.env.local`, which is developer-facing text shown to visitors. |
| Auth | Email + password sign-up and sign-in, display name in `user_metadata`; sign-out (`AuthContext.tsx:40-62`) | ✅ Source | Whether the **deployed** site has Supabase configured is unknown (❓ runtime). |
| Reviews table | `supabase_schema.sql`: `public.reviews`, RLS enabled; public select; insert/update/delete only where `auth.uid() = user_id` | ✅ Source | Whether this schema is actually applied to the live project is unknown (❓). |
| Review author name | Taken from client-side `display_name`, falling back to the **email local-part** (`FragranceReviews.tsx:51-54`) | ⚠️ Privacy | `author_name` is client-supplied, so any name can be posted. The email fallback can publish part of a user's email address. (The sign-up form requires a name, so the fallback is rare.) |
| Moderation | — | ❌ Missing | Reviews publish immediately with no moderation or reporting. |

## A9. Environment variables

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Declared vars | `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (`.env.example`, `vite-env.d.ts:3-6`) | ✅ Source | — |
| Secrets in git | `.env`, `.env.local` and `.env.*.local` are git-ignored (`.gitignore`); `.env.example` holds placeholders only | ✅ Source | No secrets were found in tracked files. |
| Exposure model | `VITE_*` values are inlined into the public JS bundle at build time | ✅ Source | Expected for a Supabase **anon** key. Security rests on RLS (A8). The service-role key must never be used here. |
| Build-time requirement | — | ⚠️ Note | Any InfinityFree build must be made locally **with** these vars set, otherwise auth and reviews silently disable. |

## A10. Build configuration

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Scripts | `dev`, `build` = `tsc -b && vite build`, `preview` (`package.json`) | ✅ Source | **No `test` and no `lint` script.** |
| Toolchain | Vite 5.4, React 18.3, TypeScript 5.6 strict, Tailwind 3.4, PostCSS + Autoprefixer | ✅ Source | — |
| `vite.config.ts` | React plugin only; default `base: '/'` | ✅ Source | Correct for a site at the domain root (both Vercel and an InfinityFree root). |
| Lockfile | `package-lock.json` committed | ✅ Source | — |
| `tsconfig.tsbuildinfo` | Committed; contains lowercase paths from a previous local build | ⚠️ Minor | A build artefact; should be git-ignored. |
| Build succeeds | — | ❓ Runtime | **Not executed.** |
| Tests | No test framework, no test files | ❌ Missing | — |
| CI | No `.github/workflows` | ❌ Missing | — |

## A11. SEO

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| Title, description, theme colour | `index.html:7-9` | ✅ Source + ✅ Live | — |
| Open Graph | `og:title`, `og:description`, `og:type` (`index.html:18-20`) | ⚠️ Partial | Missing `og:image`, `og:url` and `twitter:card`. |
| Canonical, robots.txt, sitemap.xml | — | ❌ Missing | — |
| Structured data | — | ❌ Missing | A JSON-LD `Person` block is optional. |
| Rendering | Client-side only (an empty `#root` in the HTML) | ⚠️ Note | Crawlers that don't run JavaScript see no content. Prerendering is out of scope unless the spec requires it. |
| Name in `h1` | — | ⚠️ Partial | See A5. |
| Favicon | `public/favicon.svg` | ✅ Source | — |

## A12. Security considerations

| Item | Implementation | Status | Gaps |
|---|---|---|---|
| XSS | All content is rendered through JSX; no `dangerouslySetInnerHTML`, `innerHTML` or `eval` in `src/` | ✅ Source | — |
| External links | `target="_blank"` with `rel="noreferrer"` (`Contact.tsx:41-42,54-55`) | ✅ Source | — |
| Security headers / CSP | No `vercel.json`, no `.htaccess` | ❌ Missing | No CSP, `X-Content-Type-Options`, `Referrer-Policy` or `Permissions-Policy`. |
| Database access control | RLS policies (A8) | ✅ Source | Not verified against the live database. |
| Abuse controls | Sign-up and review posting rely on Supabase defaults | ❓ Runtime | Check the Supabase dashboard settings (email confirmation, rate limits, CAPTCHA). |
| Raw error messages | Supabase errors are shown verbatim (`AuthModal.tsx:40,49`, `FragranceReviews.tsx:69`) | ⚠️ Minor | — |
| Dependency vulnerabilities | — | ❓ Runtime | `npm audit` not run (no network). |
| Third-party requests | Google Fonts CSS and fonts (`index.html:11-16`) | ⚠️ Privacy | Each visit sends the visitor's IP to Google. Self-hosting the fonts removes this. |
| Analytics and cookies | None found (searched for `analytics`, `gtag`, `cookie`) | ✅ Source | Only `localStorage` (language, cart) plus Supabase's own auth session storage. |

---

## A13. Personal-website content: what exists and what's missing

What the site states **today** (copied verbatim from `translations.ts` and `Contact.tsx`):

- **Name:** "Yernur" (nav logo, footer). No surname.
- **Positioning:** "Digital Designer & Developer" (`index.html` title); hero "Design. Develop. Create."
- **About:** three paragraphs on design, development and AI-assisted workflow.
- **Services:** Web Design, Web Development, Interactive & Motion, AI-assisted Development.
- **Projects:** AURA (built), NOIR COFFEE and VERTEX (concepts, no pages).
- **Contact:** email, Telegram, GitHub (`Contact.tsx:6-12`).

Typically missing from a personal website (which of these TSIS #01 requires must be **confirmed against the spec**):

| Gap | Notes |
|---|---|
| Education | Not on the site. Content must come from you. |
| Skills / tech stack list | Implied in prose only. |
| Experience / CV | No CV download, no experience section. |
| Photo or avatar | None. Optional; a privacy choice. |
| Per-project details | Role, tools, dates and repository/live links for each project. |
| Privacy notice | Needed because AURA collects account data (see Section C). |
| 404 page | See A1. |

> The audit does not add any personal details. Every content addition needs your wording or approval.
