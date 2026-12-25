# Lesson 14.2 · Giving it facts, not hopes

**Covers:** turning a log of facts into input for a draft; asking the tool to mark gaps; what still goes wrong. **Does not cover:** keeping the log of facts itself (Lesson [4.6](../m04-finding-the-facts/4-6-a-log-of-facts-and-sources.md)), the other parts of the brief (Lesson [14.1](14-1-a-brief-for-a-first-draft.md)), or checking claim by claim (Lesson [14.3](14-3-checking-every-claim.md)).

## 1 · The idea

A tailor asked to make a jacket "that fits nicely" has to guess. A tailor given your chest, shoulder and arm measurements can cut it, and will ask for the one you forgot.

A **fact** here is a statement that somebody checked, with where it was checked. "Reminders are helpful" is a hope. "`remind` sends one reminder for each bill; checked by running it twice" is a fact.

The log of facts from Module 4 is what you hand over:

| Fact | Source |
|---|---|
| `REMIND_DAYS` in `settings.txt` goes from 0 (off) to 30 | the program |
| `remind` runs only when somebody runs it | Tomas, 4 March |
| Each bill gets one reminder | support request S-11, ran the command twice |
| Overdue bills get none | ran `remind` with B-107 |
| A customer without an address is skipped | ran `remind --dry-run` |

With the table goes one instruction: **"Use only these facts. Where the page needs one that is not here, write [GAP: your question]. Do not fill it."**

**Saved answer, written for this course,** to that input:

> Set `REMIND_DAYS` in `settings.txt` to a number from 1 to 30. 0 turns reminders off. Restart Heronbill after you change the setting. Run `node heronbill.mjs remind`. Each bill gets one reminder, overdue bills get none, and a customer without an email address is skipped. [GAP: how often should the shop run the command?]

This is far closer. The gap is a real question, which you can put to Ines. But one sentence is in no row of the table: "Restart Heronbill after you change the setting." The commands read the settings file each time, so no restart is needed. Only a running API has to be restarted. The tool added a step that many programs need.

So the instruction lowers the number of guesses. It does not remove them. A gap mark tells you where the tool knows it is missing something, not where it does not know.

Two habits help. Give names exactly as the program writes them. And say which source wins when two disagree, or leave the losing one out. A tool that receives both the planning note and the change list may blend them.

Read the result against your table before anything else. Each sentence should point to a row. A sentence with no row is either a fact you know and forgot to list, or an addition. In the first case, add the row with its source. In the second, delete the sentence.

## 2 · Why it matters

- **Facts narrow the space for invention.** A draft built from rows can be traced back to rows.
- **Gap marks turn silence into questions.** Each one goes to a person who can answer.
- **Old sources leak.** Whatever you paste may come out, including what is no longer true.
- **The log stays yours.** The next tool, or the next writer, gets the same input.

## 3 · Try it

About twenty minutes. The table above is about reminders. You write the facts and the gap rule for another page: marking a bill as paid.

1. In a practice copy you can throw away, run `node heronbill.mjs pay B-104`. Run it a second time. Then try a bill that does not exist, such as B-999.
2. Look for a way back: read `node heronbill.mjs help`, and request S-17 in `sources/support-requests.csv`.
3. Open the Check it card after this one. Make a table with the columns Fact and Source, with at least five rows. Include the command, what happens the second time, and whether a payment can be undone. For the last rows, try something: an overdue bill, or, with `REMIND_DAYS=3`, `remind --dry-run` before and after paying B-105.
4. Add a heading "If a fact is missing". Say what the tool writes and what it must not do. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 14.2`. It writes the same text to `~/writing-practice/14-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 14.2 ~/writing-practice/14-2.md`. It looks for the table, three facts, sources such as "me", and the gap rule. It cannot tell whether a source really says what your row says. Open the source for each row.

**What you should see:** (1) "B-104 paid", then "Error E30: Already paid", then "Error E21: No such bill". (2) No command for it, and an answer that says the same. Before you start, two of the eight points pass. (3) and (4) The points pass one by one until all eight pass.

## 4 · On your own work

Take the brief from Lesson 14.1 and give it facts. Spend twenty minutes.

- Write five rows, each with a source you can open.
- Cross out every row whose source is "I think so", or mark it as a question.
- Add your gap rule.

## 5 · Check yourself

1. What makes a statement a fact here? **Somebody checked it, and it says where.**
2. What should the tool write when a fact is missing? **A visible gap mark with the question.**
3. Does the gap rule stop all invention? **No.**
4. What can happen if you paste two sources that disagree? **The draft may mix them.**

## 6 · Writing note

In section 14 of your [writing record](../../kit/writing-record.md), write which sources may be handed to a tool and which are out of date. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [4.6](../m04-finding-the-facts/4-6-a-log-of-facts-and-sources.md), the log of facts and sources.

The wording of the gap rule is a choice of this course. The saved answer was written for this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Ask a tailor for a jacket that fits nicely, and the tailor has to guess. Give them your chest, your shoulders and the length of your arm, and they can cut it. If one measure is missing, a good tailor asks.

Facts are your measurements. A fact is something that somebody checked, with a note of where. Reminders are helpful is a hope. Each bill gets one reminder, checked by running the command twice, is a fact.

So you hand the tool your log of facts, and you add one instruction. Use only these. Where the page needs something that is not here, write the word gap and your question.

In the saved answer for Heronbill, this works well. The setting name is right, the range is right, and it asks how often the shop should run the command. That is a good question for the person who runs the shop.

But it also says, restart Heronbill after you change the setting. No row says that. The commands read the settings file every time they run. Only the server for other programs, if it is running, needs a restart. The tool added a step because many programs want one, and it did not mark it as a gap.

So do not trust the marks too much. A gap mark shows where the tool knows something is missing. It cannot show where the tool does not know that it guessed.

Two habits help. Give names exactly as the program writes them. And leave out old sources, or say which one wins, because what you paste may come back out.

So read the result against your table. Every sentence should point to a row. If one does not, either you forgot to list a fact, and you add the row with its source, or the tool added something, and you delete it. That reading takes a few minutes, and it is much shorter than finding the fault after a reader did.

Now build a table for another page, the one about marking a bill as paid. Run the command, run it again, and look for a way back. Give every row a source, and write your rule for gaps. Then do the same for the page you briefed in the last lesson.

</details>
