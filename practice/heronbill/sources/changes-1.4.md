# Changes in 1.4.0, released 8 March 2027

| Number | Change | Who notices |
|---|---|---|
| 61 | The settings are read in one place in the code | nobody |
| 64 | `REMINDER_DELAY` is now called `REMIND_DAYS`. The old name is ignored and the log shows a warning. | everybody who had reminders on |
| 66 | `remind --dry-run` shows who would get a reminder and sends nothing | everybody |
| 67 | The highest `limit` in the API is 50. It was 100. A higher value now gives 400 with E13. | developers |
| 69 | A second reminder for the same bill now gives E32 instead of E99 | developers |
| 70 | Typing error in the help text | nobody |
