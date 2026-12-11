# SIS 06 — Test Cases

| ID | Category | Start | Duration (min) | Expected result |
|---|---|---:|---:|---|
| T1 | Normal | 10:00 | 30 | ACCEPTED, ends at 10:30 |
| T2 | Boundary — opening | 09:00 | 15 | ACCEPTED, ends at 09:15 |
| T3 | Boundary — closing | 15:00 | 120 | ACCEPTED, ends at 17:00 |
| T4 | Boundary — exceeds closing | 16:46 | 15 | REJECTED: outside working hours |
| T5 | Invalid — before opening | 08:59 | 30 | REJECTED: outside working hours |
| T6 | Invalid — duration | 10:00 | 0 | INVALID: duration must be 15–120 minutes |
| T7 | Error — malformed time | abc | 30 | ERROR: enter a valid start time |
| T8 | Repeated input | 10:00 | 30, twice | Both attempts return the same ACCEPTED result |

## Test execution

Results will be recorded after testing both implementations.

