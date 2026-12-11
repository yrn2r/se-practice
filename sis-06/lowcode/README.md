# Low-code implementation — Excel 2013

The feature is implemented in a local Microsoft Excel 2013 workbook.

## File

- `sis6.xlsx` — appointment validation workbook.

## Configuration

- Column A: appointment start time.
- Column B: duration in minutes.
- Column C: formula-based validation result.
- The validation formula is entered in C2 and copied down for the test rows.

## Rules implemented

- Working hours: 09:00–17:00.
- Allowed start time: 09:00–16:45 inclusive.
- Duration: 15–120 whole minutes.
- Appointment end time cannot exceed 17:00.
- Invalid or missing inputs produce an error message.
- Accepted appointments display the calculated end time.

## Limitations

This is a spreadsheet prototype, not a booking system. It does not provide user accounts, database storage, calendar integration, or multi-user access control. The workbook was tested manually in Excel 2013.
