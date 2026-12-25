# Lesson 12.3 · Diagrams with one message

**Covers:** giving a diagram one message; choosing what to leave out; writing it as text so that it can be changed. **Does not cover:** whether to draw at all (Lesson [12.1](12-1-when-a-picture-beats-a-paragraph.md)), describing states and rules in a spec (Lesson [6.4](../m06-specs-and-design-documents/6-4-describing-behaviour-rules-states-and-tables.md)) or explaining how a system works in words (Lesson [10.2](../m10-developer-documents/10-2-explaining-how-it-works.md)).

## 1 · The idea

A metro map shows lines and stations. It leaves out streets, water pipes and the height of the hills. That is why you can find your station in seconds. A map with all of those on it would be accurate and no help.

A diagram has a **message** when you can say in one sentence what question it answers. "Which status does a bill show?" is a question. "Heronbill" is not.

A first attempt often draws the parts:

```text
Heronbill --> bills.json --> settings --> remind --> outbox --> log --> API
```

Every name is real. But what does an arrow mean here: reads, writes, happens after? Nobody can use this to find out why B-107 is listed as overdue.

One question gives the diagram its shape:

```text
Which status does a bill show?

each bill
  |
  marked as paid? ----------- yes --> paid
  | no
  due date before today? ---- yes --> overdue
  | no
  open
```

Follow B-107 with your finger. It is not paid, it was due on 8 March, and the practice date is 10 March 2027, so it ends at `overdue`.

The moves:

- **Make the title the question or the answer.**
- **Give arrows one meaning.** Here each arrow is "next".
- **Give every question its ways out**, and let each one end somewhere.
- **Use the words on the screen.** `paid`, `overdue` and `open` are what the program prints.
- **Leave out what serves another question.** Files, log and API are real and belong elsewhere.
- **Say what the diagram cannot show.** Heronbill works the status out each time you ask, so a bill can become overdue overnight without anybody touching it. That goes in a sentence under the drawing.

This diagram is plain text. It can be edited like any other line and compared after a change. Tools such as Mermaid can also draw a picture from text; then publish the picture, with the same facts in words beside it (Lesson [12.4](12-4-alt-text-and-accessible-pages.md)).

## 2 · Why it matters

- **A reader brings one question.** A diagram that answers it is used; a tour of the parts is looked at and left.
- **Arrows with mixed meanings mislead**, because each reader picks one.
- **Each extra box must be read**, and kept true.
- **A rule drawn out shows its gaps.** Drawing this one raises a question: what does a bill show on its due date? It is still `open`.

## 3 · Try it

About twenty minutes. You draw another rule: which bill gets a reminder.

1. Open the Check it card after this one. The rule is written above the box, and the diagram of parts is in it.
2. In your copy of Heronbill, set `REMIND_DAYS=3` and run `node heronbill.mjs remind --dry-run`. Say for B-104, B-105 and B-107 which way each goes.
3. Change the title to the question your diagram answers.
4. In a block of three backticks, draw the questions of the rule, one under another. Join each answer to where it leads with `-->`. Plain text is enough.
5. Under the block, say in a sentence when the rule runs. Follow all three bills through your drawing. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 12.3`. It writes the same text to `~/writing-practice/12-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 12.3 ~/writing-practice/12-3.md`. It looks for the questions of the rule, for the places where a bill gets no reminder, and for parts that do not belong. It cannot tell whether your arrows lead to the right places. Follow the bills yourself.

**What you should see:** (1) A chain of seven boxes. (2) B-104 skipped, B-105 reminded, B-107 nothing, because it is overdue. (3) to (5) Before you start, two of the ten points pass: there is one title, and there are arrows. At the end, "10 of 10 points pass".

## 4 · On your own work

Pick one diagram you made, or one you wish you had. Allow twenty minutes.

- Write its question in one sentence. If you need "and", make two.
- Remove one box that does not help answer it.
- Test one real case by following it with your finger.

Leave the drawing tool and the colours as they are.

## 5 · Check yourself

1. When does a diagram have a message? **When one sentence can say which question it answers.**
2. What should an arrow mean? **One thing, the same everywhere in the diagram.**
3. Where do the files and the API go? **On a diagram or page about another question.**
4. Why keep the source as text? **It can be edited and compared after a change.**

## 6 · Writing note

In section 12 of your [writing record](../../kit/writing-record.md), write the question of the diagram your project needs most. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The rules for the status and for reminders are in the practice program, `heronbill.mjs`.

The six moves are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Look at a metro map. It shows lines and stations. It leaves out the streets, the water pipes and the hills. That is why you find your station in a few seconds. Put all of those on the same sheet and every line would be accurate and the map would be no use.

A diagram has a message when you can say in one sentence what question it answers.

Here is a first attempt for Heronbill. Boxes in a row. The program, the data file, the settings, the remind command, the outbox, the log, the interface for other programs. All of them real. But what do the arrows mean? Reads? Writes? Happens next? And can you use it to find out why a bill is listed as overdue? You cannot.

So we pick one question. Which status does a bill show? Now the drawing has a shape. Take a bill. Is it marked as paid? Then it shows paid, and we are done. If not, is the due date before today? Then it shows overdue. Otherwise it is open. Two questions, three endings.

Every arrow now means the same thing, next. The words at the ends are the ones the program prints. The files and the log are gone, because they answer a different question.

And drawing it makes you ask something that the list of parts never would. What about a bill that is due today? Follow the arrows. Today is not before today, so it is still open.

One sentence under the drawing adds what boxes cannot. Heronbill works the status out each time you ask, so a bill can become overdue overnight, and nobody has touched it.

You do not need a drawing program for this. Lines of plain text will do. When the rule changes, you edit a line. There are also tools that make a picture from text, and then you publish the picture.

Completeness will pull at you. It is tempting to add one more box to show that you know it exists. Each box is one more thing to read and to keep true.

Before you trust a drawing, test it with real cases. Now draw a longer rule, which bill gets a reminder, and walk three bills through it. Dora Novak should end at skipped, and an overdue bill at no reminder. Then take a diagram of your own, write its question, and remove what does not help answer it.

</details>
