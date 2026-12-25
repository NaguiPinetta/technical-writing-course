# Page plan

The question it answers: **what will this page be, before I write it?** [Module 3](../modules/m03-structure/README.md) builds it. Keep one plan for each page that matters, next to your documents, for example as `docs/page-plan.md`. Fill it in before you write, and read it again before you publish.

## The plan

```markdown
# Page plan: (file name)

- Reader and their question:
- Title (what they get):
- The answer, in one or two sentences:
- Headings, in order (one for each thing the reader comes to do):
  1.
  2.
- Shapes: what is numbered, what is a table, what stays text:
- Links out, each with the case in which a reader needs it:
- Facts this page is the home of:
- Facts it only links to:
- After moving text, check: links, saved addresses, translations
```

## Filled in for Heronbill

```markdown
# Page plan: docs/reminders.md

- Reader and their question: Ines. How do I warn customers before a bill is due?
- Title (what they get): Send a reminder before a bill is due
- The answer, in one or two sentences: Set REMIND_DAYS in settings.txt, then run
  the remind command. It sends one reminder for each bill, only when you run it.
- Headings, in order:
  1. Before you start
  2. Turn reminders on
  3. Check that it worked
  4. If a customer got no reminder
- Shapes: the steps are numbered; the reasons for no reminder are a list
- Links out: error codes, when a command stops with a code
- Facts this page is the home of: REMIND_DAYS, 0 to 30; who is skipped
- Facts it only links to: the reminder call of the API
- After moving text, check: faq.md, release-notes.md, pt-BR/reminders.md
```

## Read it before you publish

| Question | Yes? |
|---|---|
| Can the title be chosen from a list, without the page? | |
| Does the answer come before the background? | |
| Do the headings, read alone, tell what is on the page? | |
| Is each table cell filled, and each ordered action numbered? | |
| Does each link text say where it leads? | |
| Is each fact written in full in one place? | |

## Done when

The six questions are answered with yes, and somebody else can say from the plan what the page is for and what is not on it.
