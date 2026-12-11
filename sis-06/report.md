# SIS #06 вЂ” Report

**Name:** Akbergen Yernur
**Group:** [????? ???? ??????]
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Appointment Time Validator ? checks whether an appointment fits working hours |
| The feature (one line) | Validate appointment start time and duration against working hours |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript, HTML, CSS; no framework or external libraries |
| Low-code platform and plan | Microsoft Excel 2013 desktop; existing local installation, no cloud plan |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Environment (OS, browser, editor, runtime versions) | Windows; browser: default browser; PowerShell; Python 3.11.9; Node.js v22.15.0; Excel 2013 |

---

## 2. Task 1 вЂ” baseline and requirements

### 2.1 User, problem, feature and scope

The application is intended for a receptionist or employee who schedules appointments during a working day. Its purpose is to prevent appointments from being accepted outside the organisation's working hours. The user enters an appointment start time and its duration in minutes. The application checks the input and returns a clear status: ACCEPTED, REJECTED, INVALID or ERROR. When an appointment is accepted, the result also displays its calculated end time.

The scope is deliberately limited to one working-day schedule, from 09:00 to 17:00. Appointment durations must be whole numbers from 15 to 120 minutes. A start time from 09:00 through 16:45 is allowed, provided the appointment ends no later than 17:00. The same rules are implemented in JavaScript and in an Excel workbook so that both approaches can be compared using the same test cases.

The project does not include user accounts, database storage, calendar integration, notifications, payments, multiple employees, holidays, or appointment booking. It is a validation prototype, not a complete scheduling system. Inputs are processed locally; no appointment data is sent to a server.

### 2.2 Acceptance criteria

Four to six, AC1вЂ“AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Accept a valid appointment within working hours | normal | T1 and T3 |
| AC2 | Accept an appointment starting at 09:00 | boundary | T2 |
| AC3 | Reject an appointment starting after 16:45 or ending after 17:00 | invalid input | T4 |
| AC4 | Reject a start time before 09:00 | invalid input | T5 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Start time in HH:MM; duration as a whole number from 15 to 120 minutes |
| Outputs | ACCEPTED with calculated end time; REJECTED; INVALID; or ERROR |
| Rules | Working hours 09:00?17:00; start time 09:00?16:45 inclusive; duration 15?120 whole minutes; end time must not exceed 17:00 |
| Error feedback | Clear text message describing malformed time, invalid duration, or rejected appointment |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 10:00, 30 minutes | ACCEPTED; end 10:30 |
| 2 | 09:00, 15 minutes | ACCEPTED; end 09:15 |
| 3 | 16:46, 15 minutes | REJECTED |

---

## 3. Task 2 вЂ” code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validator.js` | Checks time format and duration |
| Core logic | `code/validator.js` | Applies working-hour rules and calculates end time |
| User-facing output | `code/index.html`, `code/app.js`, `code/style.css` | Collects input and displays the result |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
Open `index.html` in a modern web browser. No dependencies or build step are required.
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 вЂ” low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Microsoft Excel 2013 |
| Plan (`free` and its name) | Not applicable: locally installed desktop software; no cloud plan used |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `sis6.xlsx` |

### 4.2 Configuration

How each part of the contract (В§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 вЂ” common test suite

At least eight cases, T1вЂ“T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | | |
| T2 | | | | | | | |
| T3 | | | | | | | |
| T4 | | | | | | | |
| T5 | | | | | | | |
| T6 | | | | | | | |
| T7 | | | | | | | |
| T1 | normal | 10:00, 30 min | ACCEPTED, end 10:30 | ACCEPTED, end 10:30 | PASS | ACCEPTED, end 10:30 | PASS |
| T2 | boundary | 09:00, 15 min | ACCEPTED, end 09:15 | ACCEPTED, end 09:15 | PASS | ACCEPTED, end 09:15 | PASS |
| T3 | boundary | 15:00, 120 min | ACCEPTED, end 17:00 | ACCEPTED, end 17:00 | PASS | ACCEPTED, end 17:00 | PASS |
| T4 | boundary | 16:46, 15 min | REJECTED | REJECTED | PASS | REJECTED | PASS |
| T5 | invalid | 08:59, 30 min | REJECTED | REJECTED | PASS | REJECTED | PASS |
| T6 | invalid | 10:00, 0 min | INVALID | INVALID | PASS | INVALID | PASS |
| T7 | error | abc, 30 min | ERROR | ERROR | PASS | ERROR | PASS |
| T8 | repeated | 10:00, 30 min twice | Both ACCEPTED, same result | Both ACCEPTED, same result | PASS | Both ACCEPTED, same result | PASS |

---

## 6. Task 5 вЂ” agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1вЂ¦).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 вЂ” security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 вЂ” compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your В§5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 вЂ” final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

