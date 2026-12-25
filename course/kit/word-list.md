# Interface word list

Which words does our product use, and what does each one do? Built in [Module 9](../modules/m09-ux-writing/README.md). Keep it next to the code of your screens or commands, for example as `docs/words.md`, and read it before you add a button or a message.

## The list

```markdown
**Voice:** (two or three rules a reviewer can check)

| Thing or action | Word we use | Not | Where it appears | What really happens | Undo |
|---|---|---|---|---|---|
| | | | | | |

**Messages**
| Code or state | What happened | What to do | Example value |
|---|---|---|---|
| | | | |
```

## A filled example from Heronbill

Heronbill desk is planned; the program column shows what Heronbill does today.

**Voice:** short sentences; the same names as the program; no jokes and no exclamation marks.

| Thing or action | Word we use | Not | Where it appears | What really happens | Undo |
|---|---|---|---|---|---|
| record a new bill | Add a bill | Submit | button above the list | `add` creates the bill | no command for it |
| record a payment | Mark as paid | Pay, OK | button on a bill | `pay` records it; no money moves | no |
| bill not paid, not late | open | unpaid, 0 | status column | printed by `bills` | |
| bill past its date | overdue | late | status column | `remind` skips it | |

| Code or state | What happened | What to do | Example value |
|---|---|---|---|
| E12 | The amount was not saved | Write a dot for cents, nothing between thousands | 1250.00 |
| E14 | The date was not understood | Write year, month, day | 2027-04-12 |
| no bills yet | The list is empty | Choose "Add a bill" | |

## Check before release

- [ ] Each button, read alone, says what happens.
- [ ] Each field with a format has a hint and an example that the program accepts.
- [ ] Each message says what happened and what to do, without blame.
- [ ] Each action with no undo shows what it acts on before it asks.
- [ ] One person who did not write the words was asked what they expect.

**Done when** every word on your screen or in your command output is in the list or is ordinary language, and no action has two names.
