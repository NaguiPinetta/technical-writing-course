# Page health check

It answers one question: can readers find this page, and is it still right? Module [16](../modules/m16-found-and-still-right/README.md) builds it. Keep it next to your documents, for example as `docs/page-health.md`, with one row for each page.

## The check

| Look at | Question |
|---|---|
| Words | Do the title or first lines use what readers type? |
| Labels | Do the title and description fit this page only? |
| Address | Does one address count, with a canonical link to it? |
| Signals | What do feedback and failed searches say, as "n of m"? |
| Owner | Who answers for the page? |
| Last check | When was it tried against the product? |
| Action | Keep, update, redirect or archive? |

## The table to fill in

```markdown
| Page | Reader's words | Signals | Owner | Last check | Action |
|---|---|---|---|---|---|
|  |  |  |  |  |  |
```

## Filled example

The owner name is an example. Counts are from the Heronbill practice files.

| Page | Reader's words | Signals | Owner | Last check | Action |
|---|---|---|---|---|---|
| reminders.md | turn on reminders | 3 of 31 yes; "Which variable?" | Marta | 2027-03-10 | update |
| pt-BR/reminders.md | lembretes (guess) | names the old setting | Marta | 2027-03-10 | note now, then update |
| (missing) | undo paid | 15 searches, no page | Marta | never | write it |

## Archive note

```markdown
**This page is out of date.** It describes (version or thing). The current page is [(title)](address).
Owner: (name). Last check: (date).
```

## Done when

- [ ] Each page has an owner and a date of the last check.
- [ ] Each wrong page has a note or a redirect.
- [ ] Every number is written with how many answered.
- [ ] One action is chosen for the worst page, with a date.

Run the check for your most read pages first, and again after each release.
