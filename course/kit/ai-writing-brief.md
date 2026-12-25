# AI writing brief

This answers: what do we give an AI tool, what do we check, and what stays with us? Built in [Module 14](../modules/m14-writing-with-ai/README.md). Keep it next to your style guide, for example as `docs/ai-writing-brief.md`. It works with a colleague too.

## The brief

```markdown
# Brief for (page)

## Reader
(Who, and what they know.)

## Goal
(What they can do after reading.)

## Facts
| Fact | Source |
|---|---|
| ... | ... |

## Limits
(What the product does not do. What the page must not promise.)

## Form
(Kind of page, length, headings, words from the style guide. No empty openers, triplets, praise.)

## Missing facts
Use only the facts above. Where one is missing, write [GAP: your question]. Do not guess.
```

Filled in part, for Heronbill:

```markdown
## Reader
Staff at the shop. They can edit a file and run a command.

## Facts
| Fact | Source |
|---|---|
| REMIND_DAYS in settings.txt goes from 0 (off) to 30 | the program |
| remind runs only when somebody runs it | Tomas, 4 March |

## Limits
One reminder for each bill. None for overdue bills.
```

## The claim table

| Claim | Source | Verdict |
|---|---|---|
| (one statement) | (what you opened or ran) | true, wrong or not found |

No row goes out as "not found". Run commands on a copy and look at what changed.

## Never paste

- [ ] Names with contact details or amounts
- [ ] Passwords, keys, tokens
- [ ] (your files)

Decisions about the product, and the yes before publishing, stay with: (name).

**Done when** the brief has all six parts, every claim of the draft has a source, and a named person has said yes.
