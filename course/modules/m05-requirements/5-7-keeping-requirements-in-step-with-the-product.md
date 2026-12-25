# Lesson 5.7 · Keeping requirements in step with the product

**Covers:** why a requirement list goes out of date; giving each line a status and a date; changing and dropping lines without losing them. **Does not cover:** keeping user pages up to date (Lesson [16.6](../m16-found-and-still-right/16-6-updating-and-retiring-old-pages.md)) or versions of pages (Lesson [13.7](../m13-documents-next-to-the-code/13-7-versions-of-the-product-versions-of-the-page.md)).

## 1 · The idea

A restaurant prints its menu in spring. In June the fish is gone and two prices have changed. The waiter knows. The guest reads the paper.

A list of requirements is printed once in the same way, unless somebody changes it when the product changes. Heronbill has an example, a plan for reminders from 2 November 2026. Its first line says:

> Reminders run by themselves every night at 02:00.

In version 1.4 they run when somebody runs `remind`. You compare the other lines yourself in section 3.

At the bottom the plan says "Status: partly built. Never updated after the release." A reader cannot tell which part.

Put the status on each line instead:

```
Before:  Reminders run by themselves every night at 02:00.
         Status: partly built.

After:   R7 (dropped, because the computer's task scheduler can run the
         command): Reminders must run by themselves every night at 02:00.
         R8 (built in 1.4, checked 10 March 2027): The option --dry-run
         must show who would get a reminder and send nothing.
```

The reason in R7 is an example. The real plan gives none, and that is the trouble with it.

A status needs few words: proposed, agreed, built, dropped. "Built" comes with a version and the date somebody last ran the check. "Dropped" keeps the line, with why or when, so that nobody proposes it again as new.

Numbers stay. If R7 is dropped, the next line is still R8, and no new line is ever called R7. Messages and checks that point at a number then stay true.

The planned undo gets the same treatment. Its lines say "agreed" or "proposed" until a version has them. None of them says "built".

## 2 · Why it matters

- **An old plan reads like a fact.** A writer who trusts this one puts "it runs every night" on the help page, and the setting under a name that version 1.4 ignores.
- **A status for the whole page hides the answer.** "Partly built" sends every reader to the code.
- **Checks can be run again.** A "built" line with a check can be tested after the next release. A sentence without one can only be believed.
- **Dropped lines save a discussion.** "We left this out, and here is when" is quicker than deciding it twice.

## 3 · Try it

About fifteen minutes. You compare the old plan with the program.

1. Make a fresh copy of Heronbill: rename the old folder if you have one, then run `node ~/technical-writing-course/practice/start.mjs heronbill`. Open `settings.txt` and find the name of the reminder setting.
2. Set it to 31 and run `node heronbill.mjs remind --dry-run`. Then set it to 3 and run the same command.
3. Now run `node heronbill.mjs remind`, and run it a second time. Compare the two lists. Look for B-107, which was due on 8 March.
4. Open the Check it card and answer the four lines. Press Check.

**Check your work:** use the Check it card after this one. It compares your four answers with what version 1.4 does. It cannot check the statuses you would write in your own list.

**What you should see:** (1) The name `REMIND_DAYS`. (2) With 31 you get Error E15: Bad REMIND_DAYS; with 3 the list of bills. (3) The first run reminds B-105 and B-106; the second reminds nobody, and only B-104 is named, as skipped. B-107 is in neither. (A program that calls the API for that one bill can still send it a reminder. The command does not.) (4) Four of four right. An empty card starts at none of four.

## 4 · On your own work

Find the oldest plan or list of requirements you still keep. Give it twenty minutes.

- Pick five lines.
- Try each in the product.
- Write a status and today's date on each.
- Where the product differs, do not edit the sentence to fit. Ask which of the two is wrong.

## 5 · Check yourself

1. Which four statuses does this lesson use? **Proposed, agreed, built and dropped.**
2. What goes with "built"? **The version and the date of the last check.**
3. What happens to the number of a dropped line? **It stays with that line and is never reused.**
4. The product and a line disagree. What then? **Find out which one is wrong before editing either.**
5. May a planned command be marked "built"? **No, not until a version has it.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), write when your requirement list is checked, for example at each release. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The four statuses are a choice of this course. Ticket systems often have their own.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A restaurant prints its menu in spring. By June the fish has gone and two prices have changed. The waiter knows all this. The guest has only the paper.

Requirements age in the same way. In our framing shop there is a plan for reminders, written before an earlier version of the billing program. It says that reminders run by themselves every night. It says you may choose up to sixty days. It says a customer can get three reminders for a bill, and that late bills get their own text.

Now try the program. Nothing runs by itself. The highest number is thirty. Each bill gets one reminder. Late bills are left out by the reminder command.

The plan has one line at the end. Partly built, never updated. Which part? You would have to read the code to know.

So give every line its own status. Proposed, agreed, built or dropped. Next to built, write the version and the day somebody last checked it. Next to dropped, write when or why, and keep the line. Somebody will have the same idea again, and they can read what happened.

Keep the numbers as they are. If line seven is dropped, no other line ever becomes line seven. All the messages that mention it stay right.

Our planned command for removing a wrong payment follows the same rule. Its lines say proposed or agreed. None says built, because no version has it.

Here is the trap. When you find that the product and the line disagree, it is tempting to change the sentence to match the product and feel tidy. Stop. Perhaps the product is wrong. Perhaps the shop really needed that second reminder. Ask before you edit either one.

Why bother? Because an old plan reads like a fact. Somebody new will believe that reminders run at night, and may put that on a help page.

Try it on your oldest plan. Choose five lines, try each in the product, and write a status and a date. It will take about twenty minutes, and you may be surprised by how many words like partly you can replace with something a person can act on.

</details>
