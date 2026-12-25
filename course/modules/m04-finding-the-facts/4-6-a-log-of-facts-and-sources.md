# Lesson 4.6 · A log of facts and sources

**Covers:** what to record about each fact; how to decide which source wins; how to keep the log small. **Does not cover:** gathering the facts (Lessons [4.1](4-1-try-it-yourself-first.md) to [4.5](4-5-forums-and-communities.md)), requirements (Lesson [5.1](../m05-requirements/5-1-what-a-requirement-is-and-what-it-is-not.md)), or choosing sources for an AI pipeline (Lesson [18.2](../m18-a-documentation-pipeline-with-ai/18-2-choosing-sources-and-which-one-wins.md)).

## 1 · The idea

In a freezer, the box with a label, "lentil soup, 3 May", gets eaten. The box without one gets looked at, smelt, put back and thrown out in a year.

A fact without its source and date is that second box. A **fact log** is a table with one claim on each row and where it came from. These are the columns this course uses:

| Column | What it holds |
|---|---|
| fact | one claim that can be true or false |
| source | who or what says it |
| date | the date of the source, or of your test |
| checked | how you checked it: ran, read, asked, not yet |
| status | confirmed, wrong, open |

Heronbill shows why. On one subject you have three voices:

- The planning note of 2 November 2026: reminders run by themselves every night, from 0 to 60 days.
- Tomas on 4 March 2027: "Up to 60, I think. Or 30."
- The program: 30 runs, 31 stops with E15.

The note is a plan. Its own last line says it was partly built and not updated. Tomas built the thing and is unsure. The program answers.

**Which source wins** depends on the question, so write the order down. For "what does it do today", this course ranks them:

1. The program, run by you.
2. The code.
3. The change list.
4. What the builder says.
5. Old plans, old pages, old replies, forum posts.

For "what should it do", the order differs: a plan the team agreed may win, and a program that disagrees has a bug. The `remind` command and Tomas agree that late bills get nothing, though he thinks they should. The page says what happens; the wish goes elsewhere.

Date each row, even when the date is today. A test from March says nothing about a release in June, and the date is how a reader of your log can tell.

Keep **wrong** rows. The next writer will find the planning note too, and your row tells them the question is closed.

## 2 · Why it matters

- **You can answer "are you sure?"** with a line, a test and a date.
- **You know what to check again.** After a release, look at the rows the change touches.
- **Conflicts become visible.** Two rows that disagree are a question to settle before anybody publishes one of them.
- **Guesses stay guesses.** "open" in a column is harder to forget than a doubt in your head.

Keep it small. Log facts that would hurt if wrong: names, limits, defaults, what cannot be undone. A log of every sentence will be abandoned.

## 3 · Try it

About twenty minutes. Three claims about reminders are stated as if they were sure. Put them on record.

1. Open the Check it card after this one. For each claim in the old text, write down which source you think it came from. Read `sources/planning-note-1.3.md` in your copy of Heronbill.
2. Test in your copy. Set `REMIND_DAYS=30`, then `31`, and run `node heronbill.mjs remind --dry-run` each time. Then set `3` and run `remind` twice.
3. Make a table with the five columns. Give each claim a row, with a status.
4. Add a row for what you saw, with the program as its source.
5. Add "## Which source wins" and write your order. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 4.6`. It writes the same text to `~/writing-practice/4-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 4.6 ~/writing-practice/4-6.md`. It looks for the columns, the sources, a claim that did not hold and the order. It cannot tell whether your "confirmed" rows were tested. That is what the "checked" column is for, so fill it honestly.

**What you should see:** (1) All three claims are in the planning note; before you change anything, one of the seven points passes, the headings. (2) With 30, a list of bills; with 31, `Error E15: Bad REMIND_DAYS`; the second `remind` sends nobody a second email. (3) and (4) The table points pass. (5) Seven of seven.

## 4 · On your own work

Start a log for one page of yours. Spend twenty minutes.

- Take the five facts that would cost most if wrong.
- For each, fill in the five columns. "not yet" is a fair answer.
- Change the page only where a row says confirmed or wrong. Leave open rows for the builder.

## 5 · Check yourself

1. What are the five columns? **Fact, source, date, checked and status.**
2. Which source wins on what the program does today? **The running program.**
3. Why keep a wrong claim in the log? **So that nobody brings it back from an old source.**
4. Which facts go in? **Those that would hurt if they were wrong.**

## 6 · Writing note

In section 4 of your [writing record](../../kit/writing-record.md), write your order of sources. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The [fact log](../../kit/fact-log.md) in the writing kit is the same table, ready to copy.

The columns and the order of sources are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Look in a freezer. The box marked lentil soup, May, gets eaten. The box with no label gets picked up, turned over, put back, and thrown away next year.

A fact with no source and no date is the box with no label.

A fact log is a small table. Each row holds one claim, who says it, the date, how you checked it, and its status.

Heronbill shows why you want it. An old planning note says reminders run by themselves every night, and you can set up to sixty days. Tomas, who built it, says sixty, I think, or thirty. The program itself accepts thirty and stops at thirty one. Three voices, and only one of them can be run.

So write down which source wins. For what the tool does today, run it. After that comes the code, then the list of changes, then what the builder says, and last the old plans and old replies. For what the tool should do, the order can be different. A plan the team agreed may win, and then the program has a bug.

Keep the rows that turned out wrong. The next person will find that old plan too, and your row tells them the question has been settled.

Keep it small. A log of every sentence gets abandoned in a week. Log what would hurt if it were wrong. Names, limits, defaults, and anything that cannot be undone.

Put a date on every row, even when it is today. A test from March says nothing about a release in June.

And be honest in the column that says how you checked. Not yet is a fine thing to write. A guess dressed as confirmed is how the freezer fills up again.

Then, when somebody asks, are you sure, you can answer with a line, a test and a date. After a release you know which rows to test again. And two rows that disagree are a question to settle before either one is published.

Now put the three old claims about reminders on record, test them on your copy, and say which source wins. Then start a log for one page of your own, with five facts.

</details>
