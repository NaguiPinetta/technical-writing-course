# Lesson 6.2 · The technical spec: problem, approach, limits

**Covers:** the three parts that carry a spec; writing the problem without the solution; saying what the change will not do. **Does not cover:** comparing options (Lesson [6.3](6-3-options-and-trade-offs-written-fairly.md)), states (Lesson [6.4](6-4-describing-behaviour-rules-states-and-tables.md)) or data (Lesson [6.5](6-5-interfaces-and-data-in-a-spec.md)).

## 1 · The idea

You ask a carpenter for a shelf. A good one asks what has to go on it, sketches what they will make, and says what it will not hold. Books, two boards on brackets, not the aquarium.

A technical spec does the same in three parts. The **problem** is what goes wrong today, and for whom. The **approach** is what you will change. The **limits** are what the change will not do, and what it must not break. Things that are left out on purpose are often called non-goals.

Here is the start of the spec for the undo in Heronbill. It is planned; no version has it.

```
  # Remove a wrong payment (planned, not built)

  ## Problem
  Ines marked the wrong bill as paid. From then on Heronbill treated that
  bill as paid and left it out of the reminders. To correct it, Tomas had to
  change data/bills.json by hand.

  ## Approach
  A new command, unpay <id>, removes the payment date from one paid bill.
  The bill is then open or overdue, according to its due date. The command
  writes a line in the log.

  ## Limits
  - It works at the command line only, not in the API.
  - It does not take back reminder emails.
  - It changes one bill at a time.
  - The other commands behave as before.

  ## Open questions
  - Should unpay work on a bill paid months ago? (Ines)
```

The problem names no solution. "There is no unpay command" would not be a problem statement: it is the wished answer turned round. The problem is that a wrong payment stays unless somebody edits a file, and that the reminders skip a customer who may still owe money.

The approach is short enough to disagree with. It names the command, the field it changes and the result. The details come in the parts you add in the next lessons.

## 2 · Why it matters

- **A problem first keeps the approach honest.** A reader can ask whether the approach solves it, and find another that does.
- **Limits stop quiet growth.** "While we are there" has a place to be refused.
- **Open questions are part of the page.** A spec that looks finished with a hole in it is worse than one that shows the hole.
- **"Planned" at the top protects others.** Somebody who writes the help page must not describe `unpay` as if it existed.

## 3 · Try it

About twenty minutes. You write the three parts for a second change, the **late notice**: a message about a bill that is overdue. It is planned too.

1. In your copy of Heronbill, run `node heronbill.mjs bills --status overdue`, then `node heronbill.mjs remind --dry-run` with `REMIND_DAYS=3` in `settings.txt`. Are the overdue bills in the second list?
2. Open the Check it card. Under the title, say in one sentence that this is planned.
3. Write "## Problem": which bills, and what happens to them today. The note on the card also says what the API can do. Do not mention your solution.
4. Write "## Approach": what will send or show something, and what the customer gets.
5. Write "## Limits": at least two things it will not do. Think of fees, of running by itself, of a second email. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 6.2`. It writes the same text to `~/writing-practice/6-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 6.2 ~/writing-practice/6-2.md`. It looks for the three parts, what stands in each, and long or empty words. It cannot tell whether the approach solves the problem.

**What you should see:** (1) B-102 and B-107 are overdue, and neither is in the trial run. (2) to (5) At the start two of the ten points pass: the title and the short sentence. With the three parts filled in, all ten pass.

## 4 · On your own work

Take the change you named in Lesson 6.1. Give it twenty-five minutes.

- Write the problem in three sentences or fewer, with one real case.
- Write the approach in five sentences or fewer.
- Write two limits.
- Write one open question and who can answer it.

## 5 · Check yourself

1. What does the problem part leave out? **The solution.**
2. What is a non-goal? **Something the change deliberately will not do.**
3. Why write "planned, not built"? **So that nobody takes the spec for a description of the product.**
4. What do you do with a hole you cannot fill? **Write it as an open question with a name.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), write the problem of your next change in two sentences. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Many teams have their own spec templates. These three parts and the open questions are a choice of this course.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You ask a carpenter for a shelf. A good one asks what has to go on it. Then they sketch what they will build. Then they tell you what it will not carry. Books are fine. Not the fish tank.

A technical spec has the same three parts. The problem, the approach and the limits.

In our framing shop, the billing program Heronbill can mark a bill as paid. It cannot take that back. We plan a command for it, and it is not built.

The problem goes first. Ines marked the wrong bill as paid. From then on the program treated it as paid, and left it out of the reminders, although the customer might still owe the money. To correct it, Tomas had to change the data file by hand. Notice what is missing. No new command, no solution. If you write, the problem is that there is no undo command, you have decided the answer inside the question.

Then the approach. A new command removes the payment date from one paid bill. The bill is open or overdue again, as its due date says. The command writes a line in the log. That is short enough for somebody to say, I would do it differently.

Then the limits. Only at the command line, not in the programming interface. No emails are taken back. One bill at a time. Everything else behaves as before. The word non goal is used for things you leave out on purpose.

Under them, the open questions, each with a name. Should the command work on a bill that was paid months ago? Ines can answer that.

And at the very top, the words planned, not built. The next person to write a help page will search your folder. They must not describe a command that does not exist.

Beware of the spec that looks finished. It is tidy, and it has quietly chosen an answer to something nobody asked about. Show the hole.

Now write the three parts for your own next change. Keep the problem to one real case. Keep the approach short. Name two things you will not do. Then give it to one person and ask which line they would change.

</details>
