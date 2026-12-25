# Lesson 14.1 · A brief for a first draft

**Covers:** what to tell an AI tool before it drafts a page; the six parts of a brief; what it should do when a fact is missing. **Does not cover:** collecting the facts you hand over (Lesson [14.2](14-2-giving-it-facts-not-hopes.md)), or checking the draft (Lesson [14.3](14-3-checking-every-claim.md)).

## 1 · The idea

You send a friend to buy paint. "Get some paint" brings home a tin of something. "Two litres of white for the bathroom ceiling, not glossy, and ring me if they have none" brings home the right tin, or a phone call.

A **brief** is a short note that says what a text must do, before anyone writes it. An AI tool needs one as much as a person does, and it will not ring you unless you ask it to.

Here is a request with nothing else in it, and what came back.

> Write a help page about reminders in Heronbill.

**Saved answer, written for this course:**

> Heronbill keeps you on top of your payments. Reminders are sent every night, so there is nothing you need to do. Set `REMINDER_DELAY` to any value up to 60 days. Each customer can receive up to three reminders for a bill, and late bills are chased too.

It reads smoothly. Against the program, every sentence after the first is wrong. `remind` runs only when somebody runs it. The setting is `REMIND_DAYS`, from 0 to 30. A bill gets one reminder, and an overdue bill gets none. These are the claims of an old planning note. A tool that was given nothing fills the space with what sounds likely.

A brief has six parts:

1. **Reader.** Who will use the page, and what they know.
2. **Goal.** What they can do after reading.
3. **Facts.** What is true, from a source you trust.
4. **Limits.** What the product does not do, and what the page must not promise.
5. **Form.** The kind of page, its length, its headings, the words from your style guide.
6. **Missing facts.** What to do when something is not in the facts.

The sixth part is the one people leave out. Without it, a gap gets filled with a guess that looks like the rest. Say: "If a fact is not listed, write [GAP: the question]. Do not guess."

Limits matter for the same reason. A tool asked to write about reminders may assume they run by themselves, because many programs work that way. One line, "It does not run by itself", closes that door. It does not guarantee the result, so you still check.

Keep the brief in a file next to your documents, not only in a chat window. When a draft comes back with a fault, ask which part of the brief let it through, and fix that line. After a few pages, your brief holds what you have learnt, and the next writer starts from there.

## 2 · Why it matters

- **A draft inherits what you leave out.** The reader of the page cannot see which sentences were guesses.
- **Fixing costs more than saying.** Six lines of brief replace a round of corrections.
- **The brief is reusable.** Reader, form and missing-fact rule stay the same for your next page.
- **It helps even without AI.** A colleague can write from the same six parts.

## 3 · Try it

About fifteen minutes. You write the brief for a page about reminders.

1. Read the saved answer above again and underline each claim you would not put your name to.
2. Look in your practice copy for the right facts: `node heronbill.mjs help`, `settings.txt` and `sources/interview-tomas.md`. Tomas is not sure of the highest number of days, so search `heronbill.mjs` for `REMIND_DAYS`.
3. Open the Check it card after this one. Write the reader and the goal.
4. Write the facts, with the exact setting name, and the limits.
5. Write the form, and what the tool must do with a missing fact. Press Check.

**Check your work:** use the Check it card after this one. It looks for the six parts, the setting name and a rule for gaps. It cannot tell whether your facts are true or whether they are enough.

**What you should see:** (1) Four or more claims: every night, the old name, 60 days, three reminders, late bills. (2) The command list has `remind [--dry-run]`, and no command that runs on a timetable. The code refuses a number above 30. (3) to (5) The first line counts the parts that are ready, up to six of six.

If you have an AI tool, you may send it your brief and compare. Nothing in this module needs one.

## 4 · On your own work

Write the brief for a page you have been putting off. Give it twenty minutes.

- Fill all six parts before you open any tool.
- Where you cannot fill "Facts", you have found the real work.
- Put no customer data or passwords in it (Lesson [14.6](14-6-what-not-to-hand-over.md)).

## 5 · Check yourself

1. What are the six parts of a brief? **Reader, goal, facts, limits, form and missing facts.**
2. What happens to a gap when you give no rule for it? **It may be filled with a guess that looks like fact.**
3. Why list what the product does not do? **So that the draft does not promise it.**
4. Does a good brief make checking unnecessary? **No.**

## 6 · Writing note

In section 14 of your [writing record](../../kit/writing-record.md), write your rule for missing facts, in the words you will give the tool. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The [AI writing brief](../../kit/ai-writing-brief.md) of this module.

The six parts are a choice of this course. The saved answer was written for this course and is not the output of a named product. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You ask a friend to buy paint. If you say, get some paint, you will get a tin of something. If you say two litres of white for the bathroom ceiling, not glossy, and ring me if they have none, you get the right tin, or a phone call.

A brief is that second request, for a piece of writing. An AI tool needs it too, and it will not ring you unless you ask.

Here is what happens without one. Somebody asks for a help page about reminders in Heronbill and says nothing else. The saved answer in this lesson says that reminders go out every night, that the delay can be up to sixty days, and that late bills are chased too. It reads well. None of it is true for the program. Reminders go out only when somebody runs the command, the limit is thirty days, and late bills get nothing.

So the brief has six parts. Who reads. What they can do afterwards. The facts. The limits, meaning what the product does not do. The form of the page. And what to do when a fact is missing.

That last part is the one people forget. Tell the tool: if a fact is not listed, write the word gap and the question, and do not guess. Otherwise the guess arrives dressed like everything else.

Even a good brief does not give you a true page. It gives you a better draft, and checking that draft is still your job.

Keep the brief in a file beside your documents. When a draft comes back with a fault, ask which line of the brief let it through, and change that line. After a few pages the brief holds what you have learnt, and the next writer starts from there, with or without a tool.

Now write the brief for the reminders page, using the program and the interview as sources. Then write one for a page of your own that you keep putting off. If you cannot fill in the facts, you have found the work that comes first.

</details>
