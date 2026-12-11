# Test and build results

> **Status: NOT YET EXECUTED.** No test or build in this repository has been run yet. This file must be filled in with the **real** output from `docs/runbook.md` steps 2 and 3. Do not edit the numbers by hand.

## Environment

| Item | Value |
|---|---|
| Date | _fill in_ |
| OS | _fill in_ |
| Node / npm | _output of `node -v` / `npm -v`_ |
| Commit tested | _output of `git rev-parse --short HEAD`_ |

## Automated tests (CP4): `npm test`

Command: `cd tsis-01/site && npm test`

```
(paste the full Vitest summary here, or see docs/test-output.txt)
```

| ID | Test | Result |
|---|---|---|
| T-01 | Translation structure parity | _ |
| T-02 | Stored language used on load | _ |
| T-03 | Browser-language default (3 cases) | _ |
| T-04 | Switch to KZ, persisted | _ |
| T-05 | Home sections + nav links | _ |
| T-06 | AURA link; concept labels | _ |
| T-07 | Contact links, safe external links | _ |
| T-08 | AURA home: 7 fragrances, fictional notice | _ |
| T-09 | Gender filters | _ |
| T-10 / T-10b | Product page; unknown slug | _ |
| T-11 | Cart merge | _ |
| T-12 | Cart remove + subtotal | _ |
| T-13 | Cart persistence / bad data | _ |
| T-14 | Scent Finder recommendation | _ |
| T-15 | Empty checkout redirects | _ |
| T-16 | Place order end to end | _ |
| T-17 | Account dialog without Supabase | _ |

## Build and build checks (CP4): `npm run test:build` (T-18)

```
(paste the output, or see docs/build-output.txt)
```

## Deployed checks (CP5, T-19)

Recorded in `docs/deployment.md`.

**Important:** the 17 test IDs T-01–T-17 correspond to 20 test cases because T-03 is parameterized and T-10b is an additional case. No test result is currently recorded.
