# Local runbook: steps that must run on the student's machine

The cloud session that prepared these files couldn't install npm packages, reach InfinityFree, or push to GitHub. Every step below is therefore still **to do** on your own machine. Record the real output of each step in `docs/test-results.md` and `docs/deployment.md`.

The commands are for **Git Bash / macOS / Linux**. PowerShell equivalents are given where they differ.

## 0. Get the prepared files into your clone

You received `tsis-01.zip`, which contains the whole `tsis-01/` folder.

```bash
cd path/to/se-practice
git fetch origin
git switch week-01 && git pull --ff-only
git switch -c tsis-01          # if the branch already exists locally: git switch tsis-01
unzip ../tsis-01.zip -d .      # PowerShell: Expand-Archive ..\tsis-01.zip -DestinationPath .
git status                     # expect: ?? tsis-01/
```

Check that the copied site still matches the source portfolio, apart from the TSIS additions:

```bash
git -C ../portfolio rev-parse HEAD      # expect 3b62a29122ea9ac02d2324025758f26b700212d2
diff -rq --exclude=.git --exclude=node_modules --exclude=dist ../portfolio tsis-01/site
# Expected differences:
#   Only in tsis-01/site: tests
#   Only in tsis-01/site: vitest.config.ts
#   Only in tsis-01/site/public: .htaccess
#   Files ../portfolio/package.json and tsis-01/site/package.json differ   (2 script lines)
```

## 1. Install dependencies and add the test tooling (CP4)

These are dev dependencies only. The runtime stack doesn't change.

```bash
cd tsis-01/site
npm ci
npm install -D vitest@2.1.9 jsdom@25.0.1 @testing-library/react@16.1.0 @testing-library/dom@10.4.0 @testing-library/user-event@14.5.2 @testing-library/jest-dom@6.6.3
```

This updates `package.json` (`devDependencies`) and `package-lock.json`. Commit both.

## 2. Run the automated tests (CP4, T-01 to T-17)

```bash
npm test 2>&1 | tee ../docs/test-output.txt
```

- Paste the summary into `docs/test-results.md` exactly as printed.
- If any test fails, **record it as failed**. Then send the output back so we can tell whether the test or the expectation is wrong. AURA is not changed to make a test pass.

## 3. Production build and build checks (CP4, T-18)

```bash
npm run test:build 2>&1 | tee ../docs/build-output.txt
```

This runs `tsc -b && vite build`, then `node tests/build-check.mjs` (9 checks).

## 4. Local smoke check of deep links (CP4, before uploading)

```bash
npx vite preview --port 4173
```

In a browser, open these and confirm each page loads:
- http://localhost:4173/
- http://localhost:4173/projects/aura/cart

`vite preview` serves its own SPA fallback, so this doesn't test `.htaccess`. Step 6 does.

## 5. Build for InfinityFree with Supabase enabled (CP5)

AURA sign-up, login and reviews need the Supabase variables **at build time**.

```bash
cp .env.example .env.local      # PowerShell: Copy-Item .env.example .env.local
# Edit .env.local and set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (the anon key only — never the service_role key)
npm run test:build              # rebuilds dist/ with the variables, re-runs the 9 checks
```

`.env.local` is git-ignored. Never commit it.

## 6. Deploy to InfinityFree with HTTPS (CP5)

1. In the InfinityFree client area, create the hosting account and note the domain, e.g. `yourname.infinityfreeapp.com`.
2. **SSL:** in the control panel, open *SSL Certificates*, request the free certificate for the domain, and wait until its status is **Active**. Some InfinityFree domains need extra steps here; follow the panel's instructions.
3. **Upload:** open the File Manager (or FTP with FileZilla, using the panel's FTP details).
   - Go into `htdocs/` and delete the default `index2.html`.
   - Upload **the contents** of `tsis-01/site/dist/`, not the `dist` folder itself. That includes the hidden `.htaccess` (in FileZilla, enable *Server → Force showing hidden files*).
4. **Force HTTPS** (only once the certificate is Active):
   - In `tsis-01/site/public/.htaccess`, uncomment the three `RewriteCond`/`RewriteRule` lines under "Force HTTPS".
   - Run `npm run test:build` again and re-upload `dist/.htaccess`.
5. **Supabase:** in the Supabase dashboard, open *Authentication → URL Configuration* and add `https://<your-domain>` to the **Redirect URLs**. That way confirmation emails link back to the InfinityFree site. Don't change the existing Vercel entry.
6. **Verify**, and record each result with a screenshot in `docs/deployment.md`:
   - `https://<your-domain>/` loads with a valid padlock.
   - `http://<your-domain>/` redirects to `https://`.
   - `https://<your-domain>/projects/aura/cart` loaded **directly** shows the cart, not a 404 (T-19).
   - The EN / RU / KZ switch works, and the choice survives a reload.
   - AURA: add to cart → checkout → Place order → "Thank you." + order number.
   - AURA: Account → sign up or sign in works; a review can be posted.

   Optional, also from a terminal:

   ```bash
   curl -sI https://<your-domain>/projects/aura/cart | head -1     # expect HTTP/... 200
   curl -sI http://<your-domain>/ | grep -i '^location'             # expect https://...
   ```

## 7. Confirm Vercel is unchanged

Open https://yrn2r.vercel.app/ and https://yrn2r.vercel.app/projects/aura. Nothing in `se-practice` deploys to Vercel; it still builds from `yrn2r/portfolio`, so it should be unchanged. Record the check in `docs/deployment.md`.

## 8. Course submission files and validation scripts (CP5)

- `submission.yml` and the two official validation scripts are **not** in this archive. Do not invent their schema or replace the instructor's validators with homemade scripts.
- Obtain the official template/scripts from the course materials or instructor and place them where the course specifies. Fill in `submission.yml` with the verified InfinityFree HTTPS URL and required paths.
- From the `se-practice` repository root, run exactly `python tests/check_tsis.py` and `python tests/validate_submission.py`. Save the actual output to `tsis-01/docs/validation-output.txt`. If either script is not supplied, report that as a blocker rather than claiming validation passed.

Deliverable paths to reference:

| Deliverable | Path |
|---|---|
| Report | `tsis-01/report.md` |
| AI usage | `tsis-01/AI_USAGE.md`, `tsis-01/ai-evidence.md` |
| Audit | `tsis-01/docs/audit.md` |
| Traceability | `tsis-01/docs/traceability.md` |
| Sitemap | `tsis-01/docs/sitemap.md`, `sitemap.mmd`, `sitemap.svg` |
| Wireframes | `tsis-01/docs/wireframes/wireframes.md` |
| UML | `tsis-01/docs/uml/component-diagram.mmd`, `sequence-place-order.mmd` (+ `.svg`) |
| Tests | `tsis-01/site/tests/`, `tsis-01/site/vitest.config.ts` |
| Test and build results | `tsis-01/docs/test-results.md` |
| Deployment evidence | `tsis-01/docs/deployment.md` |
| Site source | `tsis-01/site/` |

## 9. Commit, push, tag and open the PR

```bash
cd path/to/se-practice
git add tsis-01
git status                      # make sure .env.local, node_modules/ and dist/ are NOT listed
git commit -m "TSIS-01: personal website submission"
git push -u origin tsis-01
```

After the live HTTPS site and validators are verified, create the release tag required by the course. If the course does not prescribe a tag name, use `tsis-01-final` and push it with `git push origin tsis-01-final`.

Open a pull request from `tsis-01` to `week-01` (the repository's default branch). Use the required title `TSIS 01 - Personal Website`; put the public HTTPS URL on the first line of the PR description. Keep the PR open and do not merge it. `node_modules/`, `dist/` and `.env*.local` are ignored by `tsis-01/site/.gitignore`.
