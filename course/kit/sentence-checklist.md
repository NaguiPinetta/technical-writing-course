# Sentence checklist

This list answers one question: can the reader act on each sentence? [Module 2](../modules/m02-clear-sentences/README.md) builds it. Keep it next to your documents, for example as `docs/sentence-checklist.md`, and use it on a draft after the content is right.

## Ask of each sentence

- [ ] **One idea.** Is there one thing to understand, check or do?
- [ ] **No stand-ins.** Are conditions named, and not called "requirements" or "if applicable"?
- [ ] **Actor.** If the reader could ask "by whom?" and needs to know, is the actor named?
- [ ] **No filler.** Does any word go without taking a fact, condition or link with it?
- [ ] **Plain words.** Would you say it this way, slowly, to a visitor?
- [ ] **Names untouched.** Are commands, files and settings spelled as the product has them, in code type?
- [ ] **One name.** Is each thing called what it is called everywhere else?
- [ ] **Calm.** No "simply", "just", "easy", "obviously" or exclamation mark?

## Table of names

```markdown
| Thing | We write | Not | Mentioned once for search |
|---|---|---|---|
| what a customer has to pay | bill | | invoice |
| who has to pay | customer | client | |
| message before the due date | reminder | notice | |
```

## A Heronbill example

Before, from the reminders page:

> The reminder functionality is disabled by default. Simply set the delay variable to the desired value and restart.

After:

> Reminders are off when you get Heronbill. To turn them on, open `settings.txt` and set `REMIND_DAYS` to a number from 1 to 30.

What changed: common words, the real name, the allowed numbers, no "simply", and no restart for commands that read the file each time.

## Done when

- [ ] Every sentence on one page was read against the eight questions.
- [ ] No fact was lost: the old and new versions were compared.
- [ ] The table of names has the words your product shows.
