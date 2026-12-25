# Troubleshooting template

What can somebody who is stuck do next? [Module 8](../modules/m08-help-and-troubleshooting/README.md) builds this tool. Put the pages next to your other documents, for example under `docs/help/`.

## A symptom page

```markdown
# (What the reader sees, in their words)

Start with this check. It changes nothing.

(command or place to look)

| What you see | Cause | What to do |
|---|---|---|
|  |  |  |
```

## An error entry

```markdown
# (Code and message, exactly as shown)

(What happened.) (What happened to the data.)

## What is accepted
## What to do
```

## Before you publish

- [ ] The title holds the words the reader would search for.
- [ ] The answer or the first check is at the top.
- [ ] The causes were found by reading and trying the product.
- [ ] Silent cases are in the table, and reported to whoever builds it.
- [ ] Every fix was tried.
- [ ] No private detail from a support message is left.

## Example from Heronbill

Title: "No reminder was sent". First check:

```bash
node heronbill.mjs remind --dry-run
```

| What you see | Cause | What to do |
|---|---|---|
| "reminders off" | `REMIND_DAYS` is 0, missing or under its old name | Set `REMIND_DAYS=3` in `settings.txt` |
| "skipped: no address" | No email address | Add it in `data/bills.json` |

## Done when

- [ ] Somebody with the problem can follow the page to a fix, or to a clear "this cannot be done".
