# Lesson 5.5 · Edge cases, and what is out of scope

**Covers:** finding the unusual cases before they are built; writing what happens in each; saying what the work will not do and why. **Does not cover:** a full table of states (Lesson [6.4](../m06-specs-and-design-documents/6-4-describing-behaviour-rules-states-and-tables.md)) or the text of an error message (Lesson [9.4](../m09-ux-writing/9-4-error-messages-that-help-people-recover.md)).

## 1 · The idea

A courier has your parcel. The plan is to ring the bell and hand it over. But nobody answers. Or the neighbour offers to take it. Or the address does not exist. The plan did not say, so the courier decides on the doorstep.

An **edge case** is a situation away from the usual path, where somebody has to decide what happens. **Out of scope** means: this work will not do it, and we say so.

The usual path for the planned `unpay` command (not built) is short. Ines pays the wrong bill, removes the payment, and pays the right one. To find the edges, change one thing at a time: the input, the state of the bill, what happened before.

| Case | What happens | Where the case comes from |
|---|---|---|
| The bill does not exist | Error E21, nothing changes | A typing mistake in the number |
| The bill is not paid | The command refuses, nothing changes | `unpay` run twice |
| The bill was reminded, then paid | It stays reminded and gets no second reminder | The email already left |
| The due date has passed | The bill is overdue again | B-102 was due on 20 February |

E21 is what Heronbill says today for `pay B-999`. Using it again is one decision less.

The third row is the one that is easy to miss. You can see its start today, in a fresh copy with `REMIND_DAYS=3`:

```
$ node heronbill.mjs remind
reminders on, 3 days
B-104 skipped: no address
B-105 reminded Elif Kaya
B-106 reminded Ana Lima
$ node heronbill.mjs pay B-105
B-105 paid
```

B-105 now carries two dates, one for the reminder and one for the payment. Removing the payment should not remove the fact that an email was sent.

Then draw the fence:

```
Out of scope
- Removing a payment through the API, because the shop works at the
  command line.
- Taking back a reminder email, because it has already left.
```

## 2 · Why it matters

- **Somebody decides every case anyway.** Unwritten, it is decided by whoever types the code at that moment.
- **Edges are where data gets damaged.** A second `unpay` that "succeeds" could write a log line about a payment that was not there.
- **"Out of scope" stops a silent hope.** A developer who uses the API might expect the same action there. The line tells them now.
- **A reason lets the fence move.** "Because the shop works at the command line" can be challenged when that changes.

## 3 · Try it

About fifteen minutes. You walk the edges of another planned change, the late notice: an email to a customer whose bill is overdue.

1. In your copy of Heronbill, set `REMIND_DAYS=3` and run `node heronbill.mjs remind --dry-run`. Look at the line for B-104. Then run `node heronbill.mjs bills --status overdue`. What would happen to a customer like Dora Novak once her bill is late?
2. Open the Check it card. Add a part "Edge cases" with a table of two columns, "Case" and "What happens".
3. Fill four rows or more: a customer without an address, a bill that has been paid, a customer who has had a message about this bill before, and one of your own. A bill that is due today is a good candidate.
4. Add a part "Out of scope" with at least one item, and write "because" and the reason after it. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 5.5`. It writes the same text to `~/writing-practice/5-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 5.5 ~/writing-practice/5-5.md`. It looks for the table, three of the cases and a reason. It cannot tell whether you found every edge. No list can.

**What you should see:** (1) B-104 is skipped, because no address is saved. B-102 and B-107 are overdue. (2) to (4) At the start one of the seven points passes, the title. With the table and the list of what is out, all seven pass, whatever you decided in each row.

## 4 · On your own work

Pick one command, button or form of yours. Give it twenty minutes.

- Write the usual path in two lines.
- Change one thing at a time: empty input, twice in a row, too late, the wrong person.
- For each, write what happens today, after trying it, and what should happen.
- Write one thing you will not do, with its reason.

## 5 · Check yourself

1. What is an edge case? **A situation away from the usual path that needs a decision.**
2. How do you look for more of them? **Change one thing at a time: input, state, history.**
3. Why keep the reminder date after `unpay`? **The email was sent, and that stays true.**
4. What goes after an out-of-scope item? **The reason.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), write one edge case you have not decided and one thing that is out of scope. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Looking at boundaries of inputs is a common habit in software testing. The three things to change (input, state, history) are a choice of this course.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A courier stands at your door with a parcel. The plan was simple. Ring the bell and hand it over. Nobody answers. Now what? Leave it on the step? Give it to the neighbour? The plan did not say, so the courier decides on the spot.

Software meets the same moments. An edge case is a situation off the usual path, where somebody has to decide what happens.

In our framing shop we plan a command that removes a wrong payment from a bill. It is not built. The usual path is short. Ines pays the wrong bill, removes the payment, and pays the right one.

To find the edges, change one thing at a time. Change the input. What if the bill number does not exist? Change the state. What if the bill is not paid, perhaps because she ran the command twice? Change what happened before. What if a reminder email went out for this bill, and then it was marked as paid?

That last one is easy to miss. The email has left. Removing the payment cannot call it back, so the bill should still say that it was reminded.

Write each case with what happens, in a small table. Where the program already has an answer, use it. Heronbill already says no such bill when you pay a number that is not there.

Then draw the fence. Out of scope means, this work will not do it. We will not remove payments through the programming interface, because the shop works at the command line. We will not take back emails, because that cannot be done.

The word because is important. It lets somebody say, your reason is wrong, I use the other way every day. Without a reason they can only be annoyed later.

The trap is to think your list is complete. It is not, and that is fine. It only has to hold the cases you have found, each with a decision or an open question.

Now take one command or form of your own. Try it empty, twice, and too late. Write what happens and what should. Then write one thing you will leave alone, and why.

</details>
