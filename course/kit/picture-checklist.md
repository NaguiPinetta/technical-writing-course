# Picture and demo checklist

Does this picture or demo help the reader, and will it stay true? Built in [Module 12](../modules/m12-pictures-and-demos/README.md). Use it when a page with a picture is reviewed, and before a demo. It can live next to your documents, for example as `docs/pictures.md`.

## For each picture

- [ ] The reader has to follow, find or recognise something here. If they copy it, it is text.
- [ ] Terminal output is a text block, apart from the command.
- [ ] A diagram answers one question, and its title says which.
- [ ] Data in it is invented. No real names, addresses or keys.
- [ ] Alt text says what the reader needs from it, or is empty for decoration.
- [ ] Headings are real headings, and link texts name where they lead.
- [ ] The page says which version, settings and date it shows.

## The register

```markdown
| File or block | Page | Shows | Depends on | How to make it again |
|---|---|---|---|---|
| | | | | |
```

Filled example from Heronbill:

| File or block | Page | Shows | Depends on | How to make it again |
|---|---|---|---|---|
| trial run output | reminders guide | who would get a reminder | version 1.4, `REMIND_DAYS=3`, date 2027-03-10 | fresh copy, `remind --dry-run` |
| reminder rule diagram | reminders explanation | which bill gets a reminder | the rule in `heronbill.mjs` | edit the text source |

## Demo plan

```markdown
Goal:
Start state:
Steps:
Proof:
If it fails:
Time:
```

Example goal: Ines can see who would get a reminder before any is written. Start state: a fresh copy with `REMIND_DAYS=0`. Proof: B-105 and B-106 would be reminded, B-104 is skipped.

**Done when** every picture on the page passes the list and is in the register, and the demo was walked once from its start state with a clock.
