# Lesson 6.3 · Options and trade-offs, written fairly

**Covers:** listing more than one way, including doing nothing; giving each a real benefit and a real cost; stating your choice and its reason. **Does not cover:** recording the decision for later readers (Lesson [10.3](../m10-developer-documents/10-3-decision-records.md)) or asking before a risky action in an interface (Lesson [9.6](../m09-ux-writing/9-6-asking-before-something-risky.md)).

## 1 · The idea

You choose how to get to a new job. The bicycle costs nothing and you arrive wet some days. The bus is dry and runs every half hour. A list where the bicycle is "healthy and free" and the bus is "a bad idea" is not a comparison.

A **trade-off** is what you give up to get something. Writing it fairly means that each option has its gain and its cost, in words that a supporter of that option would accept.

For the wrong payment, here are four ways. None is built except the first, which is what happens today.

| Option | What it gives | What it costs |
|---|---|---|
| Keep editing the file by hand | No code to write | A slip can stop the program reading its data; no log line |
| A command `unpay` (planned) | Ines fixes it herself, with a record | Code to write and test; anyone who can run commands can remove a payment |
| A payment counts only after a waiting time | A mistake seen in time never counts | A real payment looks unpaid meanwhile, so a reminder could reach somebody who paid |
| A question before `pay` | May stop the mistake | One more answer at every payment; no help once it is made |

The first cost is not a guess. In a fresh copy, after `pay B-105`, delete the `"paid"` line in `data/bills.json` and run `bills`. The comma on the line above is left behind, and instead of a list you get a message from Node that the JSON cannot be read. A careful person removes the comma too. A hurried one may not.

The waiting time has a second cost. It helps only if somebody notices before the wait is over, and nobody wrote down how long Ines took. A wait of one hour may be too short. A wait of a week leaves every payment pending for a week.

Then say what you choose and why:

```
  ## Proposed choice
  The unpay command, because it helps whenever the mistake is noticed, and
  Ines should not have to edit a file. Its cost, that payments can be
  removed, is why each removal is logged. A question before pay can be
  added later.
```

## 2 · Why it matters

- **A reader can check your weighing.** If they know something you do not, such as that the shop has a second user, they can say which cost just grew.
- **Doing nothing is always on the table.** It is often what you are really competing with.
- **A straw option is noticed.** If one row has only costs, people doubt the other rows too.
- **The cost of your choice does not disappear.** Naming it lets you soften it, here with the log.

## 3 · Try it

About twenty minutes. You compare ways to send reminders in Portuguese, another wish of the shop. Nothing for it is built.

1. In your copy of Heronbill, open `heronbill.mjs` and search for `Hello`. That is where the email text lives. Open `start.json` and look at what is saved about a customer.
2. Open the Check it card. Under the title, say that this is planned.
3. Make a table: "Option", "What it gives", "What it costs". Add three rows or more, one of them for doing nothing.
4. Read each cost as if that option were your favourite. Is it still fair?
5. Add "## Proposed choice", with the word "because". Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 6.3`. It writes the same text to `~/writing-practice/6-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 6.3 ~/writing-practice/6-3.md`. It looks for the table, the option of doing nothing, a reason and a few verdict words. It cannot tell whether your costs are true or fair.

**What you should see:** (1) The text is inside the program, in English, and a customer has an id, a name and an email address. No language. (2) to (5) At the start one of the six points passes, the title. With the table and the choice, all six pass.

## 4 · On your own work

Take a decision that is still open in your work. Give it twenty minutes.

- Write three options, one of them "leave it".
- One gain and one cost each.
- Ask somebody who prefers another option to correct your row for it.
- Write your choice, and what would make you change it.

## 5 · Check yourself

1. What is a trade-off? **What you give up to get something.**
2. Which option belongs in almost every list? **Doing nothing.**
3. How do you test that a row is fair? **A supporter of that option would accept the words.**
4. What follows the table? **The choice and its reason.**
5. Where does the cost of the chosen option go? **On the page, with what softens it.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), write one decision with the cost you accept. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The layout is a choice of this course. Decision records, in Lesson 10.3, keep the outcome and its reason for later.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You have a new job and have to choose how to get there. By bicycle it costs nothing, and some days you arrive wet. By bus you stay dry and it comes every half hour. Now imagine a list where the bicycle is healthy and free, and the bus is a bad idea. That list has already decided. It only pretends to compare.

A trade off is what you give up to get something. Written fairly, every option has its gain and its cost, in words that somebody who likes that option would accept.

Our framing shop needs a way to fix a payment entered on the wrong bill. There are four candidates.

Go on editing the data file by hand. No code to write. But try it. Delete the line with the payment and leave the comma above it, and the program can no longer read its data. No command can even list the bills.

A new command to remove the payment. The shop can fix it alone, with a record. But it is code to write and test, and whoever can run commands can remove payments.

A waiting time before a payment counts. A mistake caught early never counts. But a real payment looks unpaid for a while, and a reminder could reach somebody who has paid. And it helps only if somebody notices in time.

A question before paying. It may stop the mistake. It costs an extra answer every single time, and it does nothing afterwards.

Then comes your choice, with because. The command, because it helps whenever the mistake is noticed. Its cost is why every removal is written in the log.

Notice that the cost of the winner stays on the page. It has not gone away because you chose it. Somebody who knows that two people now use the shop computer can read that line and tell you that it matters more than you thought.

Do not add a row only so that it can be rejected. Readers notice it, and then they doubt your other rows.

Try it on a decision of your own. Three options, one of them leave it as it is. Then show your table to somebody who prefers a different row, and let them correct the words about it.

</details>
