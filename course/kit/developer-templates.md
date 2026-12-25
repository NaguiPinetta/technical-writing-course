# README and decision templates

**Question it answers:** what does a newcomer, a maintainer or a stand-in need to find first? Module [10](../modules/m10-developer-documents/README.md) builds it. Put `README.md` at the top of your project, decisions in `docs/decisions/`, and the on-call note where the person on duty will look.

## README

```markdown
# (Name)

(What it does, and for whom, in one or two sentences.)
(What would surprise a new user.)

## What you need

(Versions and accounts.)

## Try it

(One command that only reads, in a code block.)

## Where to go next

- [(What the reader wants to do)](page.md)
```

## Decision record

```markdown
# (Number) (The choice in a few words)

Status: proposed, accepted or replaced by (number)
Context: (What was true then.)
Decision: We (what is done).
Consequences: (What gets better, and what it costs.)
```

Heronbill example:

```markdown
# 1 Keep the data in files, not in a database

Status: accepted, noted on 4 March 2027
Context: A small shop. Ines makes the backup by copying one folder. A database would need somebody to look after it.
Decision: We keep customers and bills as plain files in one folder.
Consequences: A backup is one copy. Two people cannot safely write at the same moment.
```

## Note for the next person on call

| Part | Heronbill example |
|---|---|
| Check that it works | `node heronbill.mjs remind --dry-run` |
| A failure and the first move | E31: `node heronbill.mjs serve --port 4181` |
| What cannot be undone | `pay`. Copy the folder, ask Tomas |
| What a person has to start | Ines runs `remind` each morning |
| Who to ask | Tomas, who built it |

## Map of the pages

| Page | Reader | Question it answers | Owner |
|---|---|---|---|
| `reminders.md` | the shop | How do I send reminders? | the writer |
| on-call note (missing) | the stand-in | What do I do when it fails? | open |

For how to explain a design, follow one action through the parts and say what follows. For a contributing guide, answer: what do I need, how do I try safely, what are the steps, what do I send, who reads it.

## Done when

- The README's first screen says what the project does, and its first command changes nothing.
- Each record names a cost.
- Every page on the map has an owner or the word "open".
