# SIS #06 РІР‚вЂќ Report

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

## 2. Task 1 РІР‚вЂќ baseline and requirements

### 2.1 User, problem, feature and scope

The application is intended for a receptionist or employee who schedules appointments during a working day. Its purpose is to prevent appointments from being accepted outside the organisation's working hours. The user enters an appointment start time and its duration in minutes. The application checks the input and returns a clear status: ACCEPTED, REJECTED, INVALID or ERROR. When an appointment is accepted, the result also displays its calculated end time.

The scope is deliberately limited to one working-day schedule, from 09:00 to 17:00. Appointment durations must be whole numbers from 15 to 120 minutes. A start time from 09:00 through 16:45 is allowed, provided the appointment ends no later than 17:00. The same rules are implemented in JavaScript and in an Excel workbook so that both approaches can be compared using the same test cases.

The project does not include user accounts, database storage, calendar integration, notifications, payments, multiple employees, holidays, or appointment booking. It is a validation prototype, not a complete scheduling system. Inputs are processed locally; no appointment data is sent to a server.

### 2.2 Acceptance criteria

Four to six, AC1РІР‚вЂњAC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Accept a valid appointment within working hours | normal | T1 |
| AC2 | Accept an appointment starting at 09:00 | normal | T2 |
| AC3 | Accept an appointment ending exactly at 17:00 | normal | T3 |
| AC4 | Reject an appointment starting after 16:45 or ending after 17:00 | invalid input | T4 |
| AC5 | Reject a start time before 09:00 and a duration outside 15вЂ“120 whole minutes | invalid input | T5 and T6 |
| AC6 | Return a readable error for malformed time input | failure | T7 |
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

## 3. Task 2 РІР‚вЂќ code-based implementation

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
The screenshot `evidence/code-demo.png` shows the running Appointment Time Validator in a browser with its input fields and validation result. The application was opened locally from `code/index.html`.

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
|---|---|---|---|
| 1 | prompt | Asked ChatGPT to help implement an appointment validator in JavaScript with working hours and duration limits. | To create the code-based version of the feature. |
| 2 | edit | Changed the duration validation to accept only whole decimal-number strings from 15 to 120. | Testing showed that hexadecimal input such as `0x10` could otherwise be accepted. |
| 3 | decision | Chose Microsoft Excel 2013 as the low-code platform and used the same validation rules as the JavaScript version. | It was already available locally and allowed a comparison without external services. | 

## 4. Task 3 РІР‚вЂќ low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Microsoft Excel 2013 |
| Plan (`free` and its name) | Not applicable: locally installed desktop software; no cloud plan used |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `sis6.xlsx` |

### 4.2 Configuration

How each part of the contract (Р’В§2.3) is configured in the builder.

| Part | How I configured it |
|---|---|
| Inputs | Column A contains appointment start time; column B contains duration in minutes. |
| Rules | Formula checks missing inputs, valid time, whole-number duration from 15 to 120, start time from 09:00 to 16:45, and end time no later than 17:00. |
| Outputs | Column C displays ACCEPTED with calculated end time, REJECTED, INVALID or ERROR. |
| Sample data | Entered the same eight test cases used for the JavaScript implementation. |
| Expressions | Used a localized Excel formula with IF, OR, NOT, ISNUMBER, MOD, TIME and TEXT functions. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
|---|---|
| Excel formula syntax depends on the application's locale. The English formula did not work in my Excel installation. | Used the localized Russian function names and separators supported by Excel 2013. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->
The workbook validates appointment inputs but does not save bookings, manage multiple employees, synchronize with calendars or send notifications. These features are outside the prototype scope. The validation itself was tested manually in Excel.

---

## 5. Task 4 РІР‚вЂќ common test suite

At least eight cases, T1РІР‚вЂњT8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
|---|---|---|---|---|---|---|---|
| T1 | normal | 10:00, 30 min | ACCEPTED, end 10:30 | ACCEPTED, end 10:30 | PASS | ACCEPTED, end 10:30 | PASS |
| T2 | boundary | 09:00, 15 min | ACCEPTED, end 09:15 | ACCEPTED, end 09:15 | PASS | ACCEPTED, end 09:15 | PASS |
| T3 | boundary | 15:00, 120 min | ACCEPTED, end 17:00 | ACCEPTED, end 17:00 | PASS | ACCEPTED, end 17:00 | PASS |
| T4 | boundary | 16:46, 15 min | REJECTED | REJECTED | PASS | REJECTED | PASS |
| T5 | invalid | 08:59, 30 min | REJECTED | REJECTED | PASS | REJECTED | PASS |
| T6 | invalid | 10:00, 0 min | INVALID | INVALID | PASS | INVALID | PASS |
| T7 | error | abc, 30 min | ERROR | ERROR | PASS | ERROR | PASS |
| T8 | repeated | 10:00, 30 min twice | Both ACCEPTED, same result | Both ACCEPTED, same result | PASS | Both ACCEPTED, same result | PASS |

Note: The initial test suite was drafted before implementation. After clarifying the exact latest allowed start time, I revised T4 from 16:01 + 60 minutes to 16:46 + 15 minutes. Therefore, the final T4 input was not fixed before implementation.
---

## 6. Task 5 РІР‚вЂќ agentic code review

### 6.1 The review

### 6.1 The review

**How I ensured the assistant made no automatic changes:**

The assistant had no direct access to my local repository, terminal or files. I pasted the source code into the conversation for review. It could only analyze the supplied text and suggest changes; I inspected and edited all files myself.

**What I gave the assistant:**

I provided the contents of index.html, validator.js, app.js and validator.test.js, together with the appointment validation rules and the expected test behaviour.

**Prompt used (reconstructed summary, not a verbatim transcript):**

Review the supplied JavaScript appointment validator for correctness, security, maintainability, testing coverage and failure handling. Do not modify files or assume access to my repository. Identify possible defects, explain the evidence, distinguish confirmed issues from plausible concerns, and suggest tests or fixes.

**Answer and my verification:**

The assistant identified several candidates. These included hexadecimal duration input being accepted, incorrect HTML script placement, missing regression tests for fractional and above-maximum durations, and a possible failure if required DOM elements were absent. It also noted that using textContent was a security protection rather than a vulnerability. I checked the candidates by inspecting the source files and running tests. I reproduced the hexadecimal input issue, corrected the HTML structure, and added regression tests. The missing-DOM-elements concern was not reproduced, so I kept it as plausible rather than confirmed.

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1РІР‚В¦).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
|---|---|---|---|---|---|
| 1 | Hexadecimal duration such as 0x10 was accepted as 16 minutes before stricter validation. | correctness | Ran Node.js with duration "0x10". | confirmed | validator.js; reproduced ACCEPTED before the fix. |
| 2 | Script tags in the original HTML had incorrect placement and loading order. | maintainability | Inspected the original index.html. | confirmed | index.html; structure was corrected. |
| 3 | No dedicated regression test for fractional duration. | testing | Tested duration 15.5 and added an assertion. | confirmed | validator.test.js; now explicitly tests INVALID. |
| 4 | No dedicated regression test for duration above 120 minutes. | testing | Tested duration 121 and added an assertion. | confirmed | validator.test.js; now explicitly tests INVALID. |
| 5 | app.js assumes required DOM elements always exist. | failure handling | Inspected DOM element lookups and event listener setup. | plausible | app.js; no missing-element scenario was tested. |
| 6 | Using textContent prevents validation output from being interpreted as HTML. | security | Inspected result rendering in app.js. | unsupported | This is a protective practice, not a vulnerability. |

### 6.3 The first fix

**Finding:** #1

**What changed and why:** I added strict decimal-digit validation before numeric conversion. This prevents hexadecimal and fractional duration values from being accepted.

**The diff:**
```diff
- const minutes = Number(duration);
+ if (typeof duration !== "string" || !/^\d+$/.test(duration)) {
+   return { status: "INVALID", message: "Invalid duration." };
+ }
+ const minutes = Number(duration);

**Retest:** Input: 10:00 + 0x10
Result: INVALID
Regression test: PASS

### 6.4 The second fix

**Finding:** #2

**Diff:**

Before:
- Script elements were outside the correct HTML document structure or loaded in the wrong order.

After:
+ Script elements are inside the HTML document, with validator.js loaded before app.js.

This change ensures that the validation function is available when the application initializes and registers its event handlers.

**Retest:** The browser application opened successfully and all eight JavaScript functional tests passed.

## 7. Task 6 РІР‚вЂќ security assessment

### 7.1 Threat model

| Element | For this application |
Assets: appointment input, validation rules, result message and workbook formulas.
Trust boundaries: browser input to JavaScript validator; Excel input cells to workbook formulas.
Attack surfaces: start-time and duration fields, displayed result, editable workbook cells.
Likely misuse: malformed input, invalid duration, attempts to bypass client-side validation, or modification of workbook formulas.

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
Input/output validation: checked manually; malformed time and invalid duration are rejected.
Injection/XSS: result is displayed with textContent, so input is not interpreted as HTML.
Permissions: no accounts, roles or authentication are implemented.
Public sharing: no backend or public data storage is used.
Secrets: a manual search for password, api_key, secret, token and Bearer found only documentation and checker references, not actual credentials.

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
SAST: manual source inspection and AI-assisted read-only review; no dedicated SAST scanner was used.
DAST: manual browser testing with valid and invalid inputs.
SCA: no third-party dependencies are used; no dedicated dependency scanner was run.
Limitations: these checks provide basic prototype-level assurance, not a formal security audit.

### 7.4 Agent tool permissions and prompt-injection exposure

The AI assistant had no direct access to the local repository and could not modify files. Source code was pasted into the conversation for review. No credentials or real personal data were intentionally provided. Any copied code or documentation was treated as untrusted input and checked manually before use.

## 8. Task 7 РІР‚вЂќ compare the approaches

### 8.1 Time, in minutes

Phase	Code-based	Low-code
Setup	        15	10
Implementation	45	35
Debugging	25	20
Testing	        20	20
Note: Time values are approximate retrospective estimates, not stopwatch measurements.

### 8.2 Comparison matrix

Criterion	Code-based	Low-code	Evidence
Test pass count	8/8	8/8	Р’СЃРµ 8 СЃР»СѓС‡Р°РµРІ РїСЂРѕРІРµСЂРµРЅС‹; JavaScript вЂ” Р°РІС‚РѕРјР°С‚РёС‡РµСЃРєРёРјРё С‚РµСЃС‚Р°РјРё, Excel вЂ” РІСЂСѓС‡РЅСѓСЋ.
Customization	High	Medium	Р’ JavaScript РјРѕР¶РЅРѕ РјРµРЅСЏС‚СЊ РїСЂР°РІРёР»Р° Рё РёРЅС‚РµСЂС„РµР№СЃ РІ РѕС‚РґРµР»СЊРЅС‹С… С„Р°Р№Р»Р°С…; РІ Excel Р»РѕРіРёРєР° Р·Р°РІРёСЃРёС‚ РѕС‚ С„РѕСЂРјСѓР»С‹ Рё СЃС‚СЂСѓРєС‚СѓСЂС‹ С‚Р°Р±Р»РёС†С‹.
Maintainability	High	Medium	РљРѕРґ СЂР°Р·РґРµР»С‘РЅ РЅР° HTML, CSS Рё JS; Excel-Р»РѕРіРёРєР° СЃРѕСЃСЂРµРґРѕС‚РѕС‡РµРЅР° РІ С„РѕСЂРјСѓР»Рµ.
Security controls	Basic	Basic	Р’ JavaScript РІС‹РІРѕРґ РёСЃРїРѕР»СЊР·СѓРµС‚ textContent; РІ Excel РЅРµС‚ Р°РІС‚РѕСЂРёР·Р°С†РёРё Рё Р·Р°С‰РёС‚С‹ РѕС‚ РёР·РјРµРЅРµРЅРёСЏ С„РѕСЂРјСѓР».
Portability / versioning	High	Medium	РљРѕРґ СЂР°Р±РѕС‚Р°РµС‚ РІ СЃРѕРІСЂРµРјРµРЅРЅРѕРј Р±СЂР°СѓР·РµСЂРµ Р±РµР· Р·Р°РІРёСЃРёРјРѕСЃС‚РµР№ Рё РІРµСЂСЃРёРѕРЅРёСЂСѓРµС‚СЃСЏ С‡РµСЂРµР· Git; Excel С‚СЂРµР±СѓРµС‚ СЃРѕРІРјРµСЃС‚РёРјРѕРіРѕ С‚Р°Р±Р»РёС‡РЅРѕРіРѕ СЂРµРґР°РєС‚РѕСЂР°.
Cost	No additional cost	No additional cost	JavaScript Рё Р±СЂР°СѓР·РµСЂ Р±РµСЃРїР»Р°С‚РЅС‹; РёСЃРїРѕР»СЊР·РѕРІР°Р»СЃСЏ СѓР¶Рµ СѓСЃС‚Р°РЅРѕРІР»РµРЅРЅС‹Р№ Excel 2013.

### 8.3 My selection

**Selected:** code-based / low-code

I selected the code-based approach because it is easier to maintain, test and extend for this feature. The validation logic is separated from the user interface, and the test cases can be rerun automatically with Node.js. The Excel version also passed all eight cases and is easier for users who prefer spreadsheets, but its logic is concentrated in a formula and is more sensitive to spreadsheet structure and regional settings. For future improvements, the JavaScript version provides better portability and version control through Git.

## 9. Task 8 РІР‚вЂќ final engineering decision

### 9.1 Summary

	
Confirmed defects	Hexadecimal duration input was initially accepted; the original HTML had incorrect script placement and loading order.
Fixes	Duration validation was restricted to decimal whole numbers; HTML structure and script loading order were corrected. Additional tests cover fractional and above-maximum durations.
Remaining limitations	No database, authentication, booking persistence, multiple schedules or server-side validation.
Residual security risks	Client-side validation can be bypassed; Excel formulas can be modified. The prototype is not suitable for production booking without server-side controls.

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

Both implementations passed all eight functional test cases. The hexadecimal input issue and HTML structure issue were corrected, and additional regression tests cover fractional and above-maximum durations. However, security testing was limited to manual checks, and the application has no server-side validation or persistent storage. It is ready as a course prototype, but not as a production booking system.
---

## 10. Reflection

During this project, AI was useful for developing the JavaScript version of the Appointment Time Validator, preparing the Excel formula, designing test cases and reviewing the implementation. It helped me understand how to separate validation logic from the user interface and how to check appointment times against working-hour restrictions.

However, I learned that AI-generated code and suggestions should not be trusted without verification. One important issue was that the initial JavaScript implementation accepted hexadecimal input such as `0x10` as a valid duration. The review also identified incorrect script placement in the original HTML structure. Both issues required changes. Some other suggestions were only possible weaknesses rather than confirmed defects. For example, the concern about missing DOM elements was not reproduced during testing. The use of `textContent` was also correctly recognized as a security measure rather than a vulnerability.

I personally ran the JavaScript tests with Node.js, checked the application in a browser and tested the Excel workbook manually. Both implementations passed the eight functional cases. Overall, AI accelerated development, but manual testing and critical evaluation were necessary to establish whether the results were actually correct.

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

Tool and date	ChatGPT, 2026-12-11
Exact model	GPT-6
Prompt (summary)	Help implement an appointment time validator in JavaScript and create tests for its validation rules.
Output I used	JavaScript validation logic, HTML interface structure and test suggestions.
Problems I found in it	The initial implementation accepted hexadecimal duration input such as 0x10; the original HTML also had incorrect script placement and loading order.
Changes I made	Tightened duration validation, corrected HTML structure and added regression tests.
Verification sources	Node.js test output, browser testing and Git diff.

### 11.2 Exchange 2

Tool and date	ChatGPT, 2026-12-11
Exact model	GPT-6
Prompt (summary)	Review the application source code for correctness, security, maintainability, testing and failure handling without modifying files.
Output I used	A list of potential findings and recommendations for manual verification.
Problems I found in it	Some suggestions were coverage gaps rather than functional defects. The use of textContent was correctly identified as protection, not a vulnerability. The missing-DOM-elements concern was not reproduced.
Changes I made	Added tests for fractional and above-maximum durations; retained the existing safe output method.
Verification sources	Manual source inspection, Node.js tests and Git diff.

### 11.3 Checks I am keeping as FAIL or ERROR

schema: 1
assignment: "sis-06"

student:
  name: "Akbergen Yernur"
  student_id: "24B032187"
  group: "Monday 16:00-19:00"
  github: "yrn2r"

assistant:
  tool: "ChatGPT"
  model: "GPT-6"

app:
  name: "Appointment Time Validator"
  language: "javascript"
  lowcode_platform: "Microsoft Excel 2013"
  starting_version: "new"

counts:
  test_cases: 8
  code_pass: 8
  lowcode_pass: 8
  findings: 6
  findings_confirmed: 4
  fixes: 0
  exchanges: 0

decision:
  selected: "code-based"
  release: "ready-with-conditions"

checker:
  pass: 11
  fail: 11
  error: 0
  commit: "1742618"
  known_fails: [L5, L6, L8, L10, L11, L12, L13, L14, L15, L16, L17]

review_findings:
  - "finding 1: validator.js initially accepted hexadecimal duration 0x10; confirmed and corrected."
  - "finding 2: index.html had incorrect script placement and loading order; confirmed and corrected."
  - "finding 3: validator.test.js lacked a fractional-duration regression test; added and passed."
  - "finding 4: validator.test.js lacked an above-maximum-duration regression test; added and passed."
  - "finding 5: app.js assumes required DOM elements exist; plausible, not reproduced."
  - "finding 6: textContent was identified as XSS protection, not a vulnerability; unsupported."

honesty:
  tests_written_first: no
  review_was_read_only: yes
  simulated_never_passed: yes
  only_own_systems_tested: yes
  runs_unedited: yes
  no_secrets_or_personal_data: yes
  ai_usage_disclosed: yes
