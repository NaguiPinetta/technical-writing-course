# Lesson 5.6 · Acceptance checks anyone can run

**Covers:** writing a check for each requirement; the starting state, the action and the expected result; why somebody else must be able to run it. **Does not cover:** automated tests in code, or testing a guide on a person (Lesson [7.6](../m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md)).

## 1 · The idea

At a car inspection, the sheet does not say "check that the brakes are good". It says to press the pedal and see that both rear lights come on. A different inspector, on a different day, does the same and writes the same answer.

An **acceptance check** is a short procedure that says whether one requirement is met. It has three parts: where to start, what to do, and what you should then see.

```
Before:  R1: The planned command unpay must remove the payment from a
         paid bill.
         Check: it works.

After:   R1: The planned command unpay must remove the payment from a
         paid bill.
         Check: on a fresh copy, run node heronbill.mjs pay B-105, then
         node heronbill.mjs unpay B-105, then node heronbill.mjs bill B-105,
         and expect the status "open".
```

A **fresh copy** is a new copy of the practice tool, with the bills as they start. That matters: on 10 March 2027, the practice date, B-105 is due the next day, so after `unpay` it must be open. In a copy that somebody has been playing with, B-105 might already be paid, and the first command would fail.

`unpay` is planned. Run the check today and you get:

```
$ node heronbill.mjs unpay B-105
Error E01: Unknown command
```

So the check fails, and it should. It is written before the work, and it passes when the work is done. A check that passes before anything is built is testing something else.

A second kind of check looks for what must not change:

```
Check: on a fresh copy, run node heronbill.mjs bills and save a copy of
data/bills.json. Then run node heronbill.mjs unpay B-104, expect an error
that says the bill is not paid, and see that data/bills.json is still the
same as your saved copy.
```

The first command is there for a reason: Heronbill creates `data/bills.json` the first time it reads the bills.

## 2 · Why it matters

- **The writer is not there.** Ines may accept the work on a Friday when Tomas is away. The check has to carry what you know.
- **Writing it finds holes.** To write "expect...", you have to decide the status, the message and the file. Undecided points appear before the code does.
- **It names real data.** "A paid bill" can be read many ways. "B-105, after `pay`" cannot.
- **It is the same on any day.** The practice date is fixed. In the real shop, say how to get the date a check depends on.

## 3 · Try it

About fifteen minutes. You write two checks for two more requirements of `unpay`.

1. Make a fresh copy of Heronbill: rename the old folder if you have one, then run `node ~/technical-writing-course/practice/start.mjs heronbill`. Set `REMIND_DAYS=3` in `settings.txt`, then run `node heronbill.mjs remind`, `node heronbill.mjs bill B-105` and `node heronbill.mjs bill B-107`. Note the status, the due date and the reminder date of each.
2. Open the Check it card. R1 is about a bill that is past its due date. Choose one, and replace "it works" with a line that starts "Check: on a fresh copy,".
3. Write the commands in order, with the bill number, and end with what the screen shows. A payment must be there before it can be removed.
4. R2 is about the reminder date. Which commands and which setting bring a bill to the point where it has a reminder and a payment? Write them into the check. Keep each check on one line, and press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 5.6`. It writes the same text to `~/writing-practice/5-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 5.6 ~/writing-practice/5-6.md`. It looks for the starting state, the command, a bill that fits and an expected result in both checks. It does not run `unpay`, which does not exist. Then give your checks to another person, if you can, and watch them follow the words.

**What you should see:** (1) B-105 is open, due on 11 March, and has the reminder date 2027-03-10. B-107 is overdue since 8 March and has none. (2) to (4) At the start one of the seven points passes, the title. With two complete checks, all seven pass.

## 4 · On your own work

Take one requirement you wrote. Give it fifteen minutes.

- Write where to start, down to the data needed.
- Write the actions as they are typed or clicked.
- Write what is seen, and one thing that must not have changed.
- Hand it to somebody who did not write it, and do not explain.

## 5 · Check yourself

1. What three parts does a check have? **Start, action and expected result.**
2. A check for unbuilt work fails today. Is that a problem? **No, it should fail until the work is done.**
3. Why name B-105 and not "a paid bill"? **So that two people test the same thing.**
4. What can a check look for besides a new result? **That something did not change.**
5. Who should be able to run it? **Somebody who did not write it.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), write one acceptance check for your next change. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Writing tests as "given, when, then" is a common habit. It names the same three parts.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

At a car inspection, the sheet does not say, make sure the brakes are good. It says, press the pedal and see that both rear lights come on. Another inspector, on another day, does the same thing and writes the same answer.

An acceptance check is that kind of line. It says whether one requirement is met. It has three parts. Where you start, what you do, and what you should see.

Take our framing shop and its billing program, Heronbill. We plan a command that removes a payment entered by mistake. It is not built. The first requirement says that it must remove the payment from a paid bill. And the first check says, it works.

That helps nobody. Works for whom, on which bill, seen where?

Try again. Start on a fresh copy of the practice tool, so that everybody has the same bills. Pay bill one hundred and five. Then run the new command on it. Then look at the bill. You should see that its status is open, because on the practice date it is due the next day.

Now somebody who never heard your conversation can do it.

If you run it today, the program answers, unknown command. Good. The check is written before the work, and it fails until the work is done. A check that passes before anything exists is testing something else.

Write a second kind too, for what must not happen. Run the command on a bill that nobody has paid. Expect an error, and expect the data file to be exactly as before.

You will notice that writing the word expect forces decisions. Which status? Which message? If you cannot say, you have found an open question while it is still cheap.

The problem is the knowledge in your head. You know which copy, which bill, which date. Your reader does not.

The same goes for Ines, who has to accept the work, perhaps on a day when the builder is away. She should be able to read the line, type what it says and compare what she sees.

So take one requirement of your own. Write its start, its actions and what is seen. Then give it to another person and say nothing while they follow it.

</details>
