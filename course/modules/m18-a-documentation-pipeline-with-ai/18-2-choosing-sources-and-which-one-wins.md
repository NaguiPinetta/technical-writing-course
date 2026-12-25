# Lesson 18.2 · Choosing sources, and which one wins

**Covers:** which files the pipeline may read; what each source can and cannot know; which one wins when two disagree. **Does not cover:** how to interview a builder (Lesson [4.2](../m04-finding-the-facts/4-2-interviewing-the-person-who-built-it.md)), or keeping a log by hand (Lesson [4.6](../m04-finding-the-facts/4-6-a-log-of-facts-and-sources.md)).

## 1 · The idea

At a family table, three people give three birth years for a grandmother. Repeating a year louder settles nothing. Somebody goes to the drawer and takes out the birth certificate. A certificate knows the date. It does not know what she liked to cook.

Each source of a pipeline is like that: good for some questions and useless for others. A **source** is anything the pipeline reads facts from. Choosing them means writing down, before any drafting, which one wins on which question.

The shop has a problem ready-made. How many days can `REMIND_DAYS` hold?

| Source | What it says |
|---|---|
| planning note, November 2026 | 0 to 60 |
| interview with Tomas | "Up to 60, I think. Or 30. Look in the code." |
| the program, tried | 31 gives `Error E15: Bad REMIND_DAYS`; 30 works |

The program wins, because the question is about what the program does today. This course ranks them for behaviour in this order:

1. **The program**, tried in a copy. It shows what happens.
2. **The change list** of the release. It says what was meant to change, and when.
3. **The interview.** It holds reasons, plans and habits that no code shows.
4. **The planning note.** It says what somebody wanted before the release.

For other questions the order changes. "Why files and not a database?" The program cannot say. Tomas can. "What does Ines want next?" Only `wish-list.md` knows. Support requests say what confuses people, and no word of them proves how the program behaves: S-01 answered "Set REMINDER_DELAY", which was true in January and is wrong now.

Write the ranking in a small file, `sources.md`:

```
Behaviour: program > change list > interview > planning note (old)
Reasons and plans: interview > planning note
What people ask: support, search terms, page feedback (never proof of behaviour)
```

A source you do not list is not read. That is a safety choice as well as a quality one.

One case needs a different answer. When the program and the change list disagree, do not write the program's behaviour quietly into the pages. Either the change list is wrong or the program has a fault, and the builder has to say which. The program wins about what happens today, and the disagreement goes to the builder. Until it is settled, mark the fact open.

## 2 · Why it matters

- **A model may not tell you that sources disagree.** Given 30 and 60, a draft may pick either, or write "up to 60 days" with confidence. A ranking settles it before the draft.
- **Sources age.** A planning note is accurate about its day and wrong about yours.
- **Some questions have no source.** Finding that out is a result: it is a gap to fill.
- **The reader never sees your sources.** They see one sentence and act on it.

## 3 · Try it

About fifteen minutes. You decide which source settles each question.

1. Open the Check it card after this one.
2. Try `REMIND_DAYS=31` and `REMIND_DAYS=30` in your copy of Heronbill, with `node heronbill.mjs remind --dry-run`.
3. Read the interview for the answer about running by itself.
4. Read change 67 in `sources/changes-1.4.md` for the API limit.
5. Find the file that holds the reason for plain files, and the one with wishes.
6. Answer every line and press Check.

**Check your work:** use the Check it card after this one. It checks values and which kind of source you name. It cannot check that your ranking fits your own project; you have to argue that yourself.

**What you should see:** (1) Seven lines. (2) `Error E15: Bad REMIND_DAYS` at 31; "reminders on, 30 days" and more lines at 30. (3) "No. People think it does." (4) The highest limit is 50, it was 100. (5) `interview-tomas.md` and `wish-list.md`. (6) "7 of 7 right". An empty card says "0 of 7 right".

## 4 · On your own work

Give it twenty minutes.

- List every place facts about your product live, including your own head.
- For each, write what it can know and how old it gets.
- Write the ranking for behaviour in one line.
- Leave out a source you cannot open again later. A fact from it cannot be checked.

## 5 · Check yourself

1. Which source wins about behaviour? **The program, tried in a copy.**
2. Why does the interview not settle the highest days? **Tomas was not sure and said to look in the code.**
3. What can support requests prove? **What confuses people, not how the program behaves.**
4. Where do reasons come from? **The interview, or the person who decided.**
5. What happens to a source you do not list? **The pipeline does not read it.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write your ranking of sources for behaviour, in one line. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Module [4](../m04-finding-the-facts/README.md) is about finding facts in general.

The ranking is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Three relatives give three years for the year a grandmother was born. The loudest one is not the answer. Somebody opens the drawer and takes out the birth certificate. The certificate knows the date. It knows nothing about what she liked to cook. Each source is good for some questions.

A pipeline needs that decided before it drafts anything.

At the framing shop, the question is how many days the reminder setting can hold. An old planning note says up to sixty. The man who built the program says up to sixty, or thirty, look in the code. And the program itself, when you try thirty one, answers with an error. Thirty works. The program wins.

So for behaviour we rank the sources. First the program, tried in a copy. Then the change list of the release. Then the interview. Last the planning note, which says what somebody hoped for, before the release.

For other questions the order is different. Why are there plain files and no database? No code can tell you that. The builder can. What does the owner of the shop want next? Only her list of wishes knows.

And support messages are a special case. They show you what people find confusing. They do not show what the program does. In January, the answer in one of them was to set reminder delay. It was true then. It is wrong now.

A language model that reads all of these may not stop to ask you which is right. It may pick one, or blend them, and write it with full confidence. So you decide first, in a short file, and you give the model only what you listed. A source that is not on the list is not read.

Sometimes no source can answer. Write that down too. It is not a failure of the pipeline. It is a gap with a name, and you know who to ask.

There is one case to treat differently. If the program and the change list disagree, something is broken, either the list or the program. Do not quietly document what you observed. Mark the fact open and take it to the builder. The answer may be a correction to the program and not to a page.

Now your own project. Where do facts live, including in your head? Write beside each what it can know, then the ranking for behaviour, in one line.

</details>
