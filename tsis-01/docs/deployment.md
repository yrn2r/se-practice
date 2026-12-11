# Deployment

> **Status: InfinityFree NOT YET DEPLOYED.** Fill this in only after following `docs/runbook.md` steps 5–7. Do not mark anything as done without a screenshot or command output.

## Hosts

| Host | URL | Source | Status |
|---|---|---|---|
| Vercel (existing) | https://yrn2r.vercel.app/ | `yrn2r/portfolio`, unchanged | Existing before TSIS #01; re-check below |
| InfinityFree (TSIS #01) | _https://…_ | `tsis-01/site/dist/` built locally | _not yet deployed_ |

## InfinityFree compatibility assessment (from source, before deployment)

| Concern | Assessment | Handled by |
|---|---|---|
| Static hosting only (Apache, no Node) | The site is a static Vite build; only `dist/` is uploaded | Runbook step 6 |
| Client-side routes (`BrowserRouter`) | Apache returns 404 for `/projects/aura/cart` unless rewritten | `public/.htaccess` SPA fallback |
| Site at domain root | `vite.config.ts` uses the default `base: '/'` | No change needed |
| HTTPS | Free SSL is issued in the control panel; the redirect is in `.htaccess`, commented out until the certificate is active | Runbook step 6.2 and 6.4 |
| Supabase (auth, reviews) | Browser → Supabase over HTTPS works from any origin. The keys are inlined at build time. Confirmation emails need the domain in Supabase's Redirect URLs. | Runbook steps 5 and 6.5 |
| Secrets | Only the anon key is in the bundle (RLS protects the data) | `tests/build-check.mjs` |
| Vercel unaffected | Vercel builds from the `portfolio` repo and ignores `.htaccess` | — |

## Verification log (fill in)

| Check | Expected | Result | Evidence |
|---|---|---|---|
| `https://<domain>/` loads with a valid certificate | Padlock, page renders | _ | _screenshot_ |
| `http://<domain>/` redirects | 301 → https | _ | _curl output_ |
| Direct load of `/projects/aura/cart` (T-19) | Cart page, not 404 | _ | _ |
| EN / RU / KZ switch persists after reload | Language kept | _ | _ |
| Place an order | "Thank you." + AURA-###### | _ | _ |
| Sign up / sign in, post a review | Works | _ | _ |
| Vercel `/` and `/projects/aura` | Unchanged | _ | _ |

## CP5 completion items (pending)

- [ ] Verified public HTTPS URL recorded in the course `submission.yml` template.
- [ ] `python tests/check_tsis.py` executed from the repository root; output saved.
- [ ] `python tests/validate_submission.py` executed from the repository root; output saved.
- [ ] Required release tag created and pushed after deployment verification.
- [ ] Pull request opened from `tsis-01` to `week-01`, with the public HTTPS URL on the first line of its description; PR left open and unmerged.
- [ ] Section 10 reflection finalized (400–600 words) using actual test, validation and deployment outcomes.
