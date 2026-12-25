# Lesson 6.4 · Describing behaviour: rules, states and tables

**Covers:** naming the states a thing can be in; a table of what each command does in each state; rules that hold in all of them. **Does not cover:** fields and files (Lesson [6.5](6-5-interfaces-and-data-in-a-spec.md)) or how a screen shows a state (the course [Design](https://naguipinetta.github.io/design-course/)).

## 1 · The idea

Ask a librarian to lend you a book. What happens depends on the book. On the shelf, you take it. Already lent, you are put on a list. Reserved for somebody else, you are refused. One request, three answers.

A **state** is the situation a thing is in that changes how it answers. To describe behaviour, list the states and then what each command does in each.

A Heronbill bill has a status of open, overdue or paid. It can also carry a reminder date, which changes what `remind` does. That gives four states worth a row:

| State | `bills` shows | `pay` | `remind` |
|---|---|---|---|
| Open, not reminded | open | Marks it paid | Reminds it if it is due within `REMIND_DAYS` and has an address |
| Overdue, not reminded | overdue | Marks it paid | Leaves it out |
| Reminded, not paid | open or overdue | Marks it paid | Leaves it out |
| Paid | paid | Error E30, no change | Leaves it out |

This is how version 1.4 behaves. With `REMIND_DAYS=0`, `remind` answers "reminders off" and sends nothing. A bill due within the days but without an address gets the line "skipped: no address".

"Reminded" is not a status that the program prints. `bills` never shows it; `bill B-105` shows the date in the field `reminded`.

Writing the table also raises a question for each cell. The API can send one reminder with `POST /v1/bills/{id}/reminder`. In the trial for this lesson, it sent one for B-107, which was overdue. The `remind` command would not. "Overdue bills get no reminder" is true of one way in and not of the other. A page about behaviour has to say which.

Under a table go the **rules** that hold everywhere:

- A bill gets at most one reminder.
- A command that answers with an error leaves the bill as it was.

## 2 · Why it matters

- **A missing cell is visible.** In prose, "paid bills cannot be paid again" says nothing about overdue ones.
- **The reader looks up one case.** Support has a paid bill in front of them and reads one row.
- **Each cell is a test.** Four states and three columns give twelve things to try.
- **It finds two ways in.** Here the command and the API differ, and a sentence about "reminders" would have hidden it.

## 3 · Try it

About twenty minutes. You write the column for the planned `unpay` command, which is not built.

1. Make a fresh copy of Heronbill: rename the old folder if you have one, then run `node ~/technical-writing-course/practice/start.mjs heronbill`. Set `REMIND_DAYS=3`, run `node heronbill.mjs remind`, then `node heronbill.mjs bill B-105`. You now have a reminded bill.
2. Run `node heronbill.mjs pay B-105` and look again. Which dates does the bill have? Run `pay` once more.
3. Open the Check it card. Write one line that says the command is planned.
4. Make a table with the columns "State of the bill" and "What unpay does", and a row for open, overdue, reminded and paid. Say what happens when there is nothing to remove. The plan refuses with a new code, E34, for "not paid". If you prefer another answer, write that one.
5. In the paid row, say which state the bill is in afterwards. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 6.4`. It writes the same text to `~/writing-practice/6-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 6.4 ~/writing-practice/6-4.md`. It looks for the four rows, what happens to an unpaid bill and where a paid bill goes. It cannot tell whether your answers are wise.

**What you should see:** (1) A date in `reminded`. (2) The status is paid, the reminder date is still there, and the second `pay` gives Error E30. (3) to (5) At the start two of the eight points pass. With all four rows, all eight pass.

## 4 · On your own work

Pick one thing of yours that has a status, such as an order, a ticket or an account. Give it twenty minutes.

- List its states. Look in the code or the data, not in your head.
- Choose two or three actions and fill a table.
- Try each cell you are unsure of.
- Mark the cells nobody decided.

## 5 · Check yourself

1. What is a state? **A situation that changes how the thing answers.**
2. Which statuses does Heronbill print? **Open, overdue and paid.**
3. What does `remind` do with an overdue bill? **Leaves it out.**
4. What can the API reminder do that the command does not? **Send a reminder for an overdue bill.**
5. Where do rules for all states go? **Under the table.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), list the states of one thing in your project. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- State tables and state diagrams are common tools in software design. The Unified Modeling Language (UML) includes state machine diagrams.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Ask at the library desk for a book. What happens depends on the book. If it is on the shelf, you take it home. If it is lent, your name goes on a list. If somebody has reserved it, the answer is no. Same request, different state, different answer.

A spec describes behaviour in the same way. List the states. Then say what each command does in each one.

In Heronbill, the billing program of our framing shop, a bill is open, overdue or paid. It may also carry the date of a reminder. So four rows are useful. Open and not reminded. Overdue and not reminded. Reminded and not yet paid. And paid.

Now take the columns. Paying works in the first three rows. On a paid bill it gives an error and changes nothing. The reminder command sends only for the first row, and only when the bill is due soon enough and the customer has an address. The rest it leaves out.

As you fill the cells, questions appear. The program has a second way in, for other software. In a trial for this lesson, that way sent a reminder for a bill that was already overdue. The command would not. So the sentence, overdue bills get no reminder, is true at one door and false at the other. A table makes you notice.

For our planned command that removes a payment, which is not built, you fill one more column. On the three unpaid rows it refuses and changes nothing. On a paid bill it removes the payment, and the bill is open or overdue again, as its due date says.

Under the table, write the rules that hold everywhere. One reminder for each bill. An error changes nothing.

Most people write only the row they were thinking about, the paid one. The builder then invents the other three.

A table like this is also easy to check. Each cell is one thing to try, and somebody from support can find their case in one row.

Take something of yours with a status, an order or a ticket. Write its states from the data, not from memory. Fill two columns, and mark every cell that nobody has decided yet.

</details>
