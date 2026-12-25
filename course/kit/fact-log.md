# Log of facts and sources

The question it answers: **how do we know that this is true?** [Module 4](../modules/m04-finding-the-facts/README.md) builds it. Keep it next to your documents, for example as `docs/fact-log.md`. Add a row when a page states something that would hurt if it were wrong: a name, a limit, a default, something that cannot be undone.

## The log

```markdown
# Fact log: (product), version (number)

| Fact | Source | Date | Checked | Status |
|---|---|---|---|---|
|  |  |  |  |  |

**Which source wins**

For what it does today:
For what it should do:
```

- **Fact:** one claim that can be true or false.
- **Source:** the program, a file, a person by role, a page, a thread. No customer names.
- **Date:** of the source, or of your test.
- **Checked:** ran, read, asked, or not yet, with a few words on how.
- **Status:** confirmed, wrong or open. Keep the wrong rows.

## Filled in for Heronbill

| Fact | Source | Date | Checked | Status |
|---|---|---|---|---|
| No reminder goes out by itself: somebody runs `remind` or calls the API | heronbill.mjs | 2027-03-10 | read the code, found no timer | confirmed |
| `REMIND_DAYS` goes from 0 to 30 | program | 2027-03-10 | 30 works, 31 gives E15 | confirmed |
| Reminders run every night, 0 to 60 days | planning note 1.3 | 2026-11-02 | tried 60, got E15 | wrong |
| One reminder for each bill | Tomas | 2027-03-04 | ran `remind` twice | confirmed |
| A wrong payment can be undone by editing the data file | support reply S-17 | 2027-03-04 | not yet | open |

For what Heronbill does today: the running program, then the code, the change list, what Tomas says, and old notes and replies last.

## When to look again

After each release, search the log for what the change list touches. Give those rows a new date after you have tested them.

## Done when

Each row has all five columns, the order of sources is written, and each open row has somebody who will close it.
