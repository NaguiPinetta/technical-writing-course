# Guide templates

Which kind of page does this reader need, and what goes on it? [Module 7](../modules/m07-guides-and-tutorials/README.md) builds this tool. Keep it next to your documents, for example as `docs/guide-templates.md`.

| The reader | Page |
|---|---|
| has nothing set up and wants a first result | Quick start |
| uses the thing and has one goal | How-to guide |
| is learning and has no goal yet | Tutorial |

## Quick start

```markdown
# (The result the reader gets)

You need: (only what the first result cannot work without)

1. (Action)
2. (Action)

You see: (real output, pasted)

Next: [(name of one page)]((file))
```

## How-to guide

```markdown
# (Verb and goal)

(What you get, and what may surprise you.)

## Before you start
## Steps
## Check that it worked
## If it did not work
```

## Tutorial

```markdown
# (What you will make)

In this lesson you will (make one safe thing). Use a fresh practice copy.

1. (One action, exact values)
   You see: (result)

You have (made it). To do this at work, read [(guide)]((file)).
```

## Rules for every one

- One action in a step, starting with a verb. Condition and warning before the action.
- Commands alone in their blocks, without prompt signs. Output in a separate block.
- Every command run on a clean copy.

## Observation sheet

```markdown
Task as I gave it:
Where they stopped:
Their words:
What I did:
Cause in the page:
One change:
Next test with:
```

## Example from Heronbill

A quick start. Title: "See who is late". Needs: Node 18 or later, and a terminal opened in the `heronbill` folder. Step:

```bash
node heronbill.mjs bills --status overdue
```

Output in the practice copy: two lines, B-102 and B-107. Next page: the guide about reminders.

## Done when

- [ ] The title names the goal or the result.
- [ ] The commands ran as copied on a clean copy.
- [ ] The page shows what success looks like.
- [ ] One person followed it without help.
