# Lesson 5.3 · What it does, and how well: speed, limits, safety

**Covers:** functional and non-functional requirements; giving a quality a number and a condition; speed, limits and safety. **Does not cover:** how binding each line is (Lesson [5.4](5-4-words-that-bind-must-should-may.md)), odd inputs (Lesson [5.5](5-5-edge-cases-and-what-is-out-of-scope.md)), or keeping a running system healthy (the course [Running production](https://naguipinetta.github.io/running-production-course/)).

## 1 · The idea

A lift takes you to the third floor. That is what it does. It gets there in under half a minute, carries eight people and does not move while the doors are open. That is how well it does it. A lift that reaches the third floor after an hour does the job and is useless.

A **functional requirement** says what the product does. A **non-functional requirement** says how well: how fast, how much, how safe. Many people find the second name odd. It is the common one.

For the planned command that removes a payment in Heronbill (call it `unpay`; it is not built), the first requirements were all functional. Now add the rest:

```
Before:  R3: Removing a payment should be fast and safe.

After:   R3: With 1,000 bills in the data file, unpay must finish within
         1 second on the shop computer.
         R4: When unpay refuses, the data file must be exactly as it was
         before.
         R5: Each removed payment must leave one line in the log with the
         bill number and the old payment date.
```

"Fast" became a number, a unit and a condition. "Safe" became two things that can be seen: a file that did not change, and a line that was written.

The **condition** matters as much as the number. One second with 12 bills and one second with 1,000 bills are two promises. So is one second on your computer and on an old one in a workshop.

Where do numbers come from? From measuring and from asking. On the computer used to write this lesson, today's `pay` took about 0.1 seconds with 1,100 bills. That suggests that 1 second is not hard to keep. It does not say what Ines needs. Mark a number that nobody has confirmed as a guess (?).

A limit is a number too. The API gives at most 50 bills in one answer and takes 60 calls a minute. Both are facts about today. A new requirement should not break them without saying so.

## 2 · Why it matters

- **Vague quality words end in argument.** "It is fast on my machine" answers "it should be fast" and helps nobody at the shop.
- **Safety that nobody wrote down may be missing.** Today, a second `pay` on a paid bill gives Error E30 and changes nothing. Somebody chose that. Ask for the same of `unpay`.
- **A number shows what it costs.** One tenth of a second may need different work from one second.
- **The data file holds money.** A record of what was removed lets the shop answer "was this bill ever marked as paid?".

## 3 · Try it

About fifteen minutes. You give numbers to the wish "The reminders should be faster and nicer".

1. Make a fresh copy of Heronbill: rename the old folder if you have one, then run `node ~/technical-writing-course/practice/start.mjs heronbill`. Set `REMIND_DAYS=3` in `settings.txt`, run `node heronbill.mjs remind`, and open a file in `outbox/`. Note what the email says and what a customer might miss.
2. Open the Check it card. Write R1 about what the command or the email does, for example what every email names.
3. Ask what "faster" is about. Write R2 with a number of seconds, and on the same line the condition: how many bills, on which computer.
4. Ask what a customer would see if the email were "nicer". Put it into R1 or write it as R3, for example a highest number of words, so that the text stays short. Keep every requirement on one line. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 5.3`. It writes the same text to `~/writing-practice/5-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 5.3 ~/writing-practice/5-3.md`. It looks for three lines, an action, a number with its unit and a condition. It cannot tell whether the number is right for the shop.

**What you should see:** (1) Two emails, in `B-105.txt` and `B-106.txt`, each with the bill number, amount and due date. Neither says how to reach the shop. (2) to (4) At the start one of the five points passes, the title. With three full lines, all five pass.

## 4 · On your own work

Find one quality word in your own notes, such as "fast", "secure" or "reliable". Give it fifteen minutes.

- Write what a person would see if it were true.
- Add a number with a unit, and the condition.
- Mark the number decided, or guess (?) with the way you would measure it.
- Leave the other quality words for another day.

## 5 · Check yourself

1. What does a functional requirement say? **What the product does.**
2. What does a non-functional one say? **How well: speed, limits, safety and the like.**
3. What goes with every number? **A unit and the condition it holds under.**
4. How can "safe" be made testable here? **A refused command leaves the file unchanged, and each removal is logged.**
5. A number is measured on your computer only. What is it for the shop? **A guess, until it is measured there or agreed.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), write one quality requirement with its number and condition. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The names functional and non-functional requirement are in common use in software work.
- ISO/IEC 25010 is a standard that names qualities of software products. You do not need it for this lesson.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You step into a lift and press three. It takes you to the third floor. That is what it does. It gets there quickly enough, it carries eight people, and it does not move while the doors are open. That is how well it does it. A lift that needs an hour still does the job, and you take the stairs.

Requirements come in the same two kinds. A functional requirement says what the product does. A non functional requirement says how well. The name is a little odd, and it is the usual one.

In Heronbill, the billing program of our framing shop, we plan a command that removes a payment entered by mistake. It is not built. We have said what it does. Now somebody writes that it should be fast and safe.

Nobody can test that. So take the words one at a time.

Fast. How fast, and when? With one thousand bills in the data, it must finish within one second on the shop computer. There is a number, a unit and a condition. One second with twelve bills and one second with a thousand are two different promises.

Safe. What would you see? If the command refuses, the data file is exactly as it was. And every removed payment leaves a line in the log, with the bill and the old date. Both can be looked at.

Where does the number come from? Measure what you have. On the computer used to write this lesson, paying a bill took about a tenth of a second, with eleven hundred bills. That tells you the number is realistic. It does not tell you what the shop needs. Ask, and until somebody answers, mark it as a guess.

Some words sound like a quality and measure nothing. Nicer. Modern. Robust. When you meet one, ask what a person would see if it were true. For a nicer reminder email, that might be a line that says how to reach the shop, in sixty words or fewer.

So find one such word in your own notes. Give it something to look at, a number and a condition. Then say whether the number is decided or still a guess.

</details>
