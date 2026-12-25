# Lesson 10.6 · A map for the whole set

**Covers:** one table of all the pages with reader, question and owner; finding gaps and doubles; keeping the map short. **Does not cover:** the order in which a reader meets pages (Lesson [1.4](../m01-readers-first/1-4-the-readers-path-through-your-pages.md)), splitting and joining pages (Lesson [3.6](../m03-structure/3-6-splitting-and-joining-pages.md)), or checking pages over time (Lesson [16.6](../m16-found-and-still-right/16-6-updating-and-retiring-old-pages.md)).

## 1 · The idea

A building with several offices has a board in the lobby. Name, floor, what each one does. Without it, visitors knock on doors.

A **documentation map** is that board for your pages. It lists each page once, with who reads it, which question it answers and who keeps it right. That last person is the page's **owner**.

Heronbill's current map is the end of its README:

```
## Misc

See also [API](api.md), [FAQ](faq.md), [errors](errors.md).
```

Three links under "Misc". The release notes and the Portuguese page are not there at all. Nobody is named. A table shows more:

| Page | Reader | Question it answers | Owner |
|---|---|---|---|
| `reminders.md` | the shop | How do I send reminders? | the writer |
| `pt-BR/reminders.md` | the shop, in Portuguese | How do I send reminders? | open |
| `api.md` | a developer | How do I call it? | Tomas (to confirm) |
| on-call note (missing) | the stand-in | What do I do when it fails? | open |

Filling it in shows you things that reading single pages does not.

**Gaps.** A reader's question with no page. Searches for "undo paid" were made 15 times in February and found no page.

**Doubles.** Two pages that answer the same question will drift apart unless somebody keeps both. The Portuguese page was made from version 1.3 and still names the old setting.

**Pages with no owner.** Nobody is expected to update them. If you have a person in mind who has not agreed yet, write the name with "to confirm". If you have nobody, write "open". Both are visible questions.

**Pages with no reader.** If you cannot fill in the reader column, ask whether the page should exist.

The question column is the useful one. Write it in the reader's words, "Why was no reminder sent?", not "Reminder diagnostics". You can then hold the map against what people actually ask.

Keep the map small: one row per page, no summaries of the content. It belongs where people start, in the README or one link from it. When a page is added or removed, the row changes in the same change.

## 2 · Why it matters

- **A reader finds a page by their question.** They do not have to guess from file names.
- **A writer sees what is missing.** A gap on a table is easier to notice than a page that was never written.
- **A change has a list to walk.** When the program changes, you go down the rows and ask which answers are now wrong.
- **Ownership becomes visible.** "Open" three times in one column is a talk to have with Ines.

## 3 · Try it

About twenty minutes. You draw the map of Heronbill's documents.

1. Open the Check it card after this one.
2. In your copy, look in `docs/`. Count the pages, and do not forget the folder inside it.
3. Make a table with the columns Page, Reader, Question and Owner. Add a row for each page you found.
4. Write each question in the words a reader would use.
5. Fill in the owner. No source says who keeps the pages. Write the person you would ask (Tomas, Rui or Ines) with "to confirm", "the writer" for yourself, or "open".
6. Add at least one page that should exist and does not, and mark it "missing". Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 10.6`. It writes the same text to `~/writing-practice/10-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 10.6 ~/writing-practice/10-6.md`. It looks for the columns, enough rows, full cells and a marked gap. It cannot tell whether the owners agree.

**What you should see:** (1) Before you change anything, 2 of the 7 points pass. (2) Seven pages, one of them in `pt-BR/`. (3) to (5) The table points and the names pass. (6) The last point passes when one row says "missing".

## 4 · On your own work

List the pages of one project of yours. Give it about half an hour.

- One row per page. Fill reader and question before you open the page.
- Then open it. Does it answer that question? Mark the ones that do not.
- Put a name or "open" in each owner cell.

Do not rewrite pages today. The map tells you which one to take first.

## 5 · Check yourself

1. What are the four columns? **Page, reader, question and owner.**
2. What is an owner? **The person who keeps a page right.**
3. What do you write when nobody owns a page? **"Open", not a guessed name.**
4. Why write questions in the reader's words? **So the map can be compared with what people really ask.**

## 6 · Writing note

In section 10 of your [writing record](../../kit/writing-record.md), write the gap on your map that costs the most and who could fill it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, can help when you sort the rows into tutorials, how-to guides, reference and explanation.

The four columns are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

In the lobby of a building with many offices there is a board. Who is here, on which floor, and what they do. Without it, visitors knock on doors.

A documentation map is that board for your pages. One row for each page, with who reads it, which question it answers, and who keeps it right.

Today the map of Heronbill is one line at the bottom of the read me, under the heading miscellaneous. See also the interface page, the questions page and the errors page. The release notes are not there. The Portuguese page is not there. Nobody is named.

Make it a table. Page, reader, question, owner.

As you fill it in, things appear that no single page shows.

Gaps appear. People in the shop searched for how to undo a payment, and found nothing. So you add a row and write missing next to it.

Doubles appear. The Portuguese reminder page answers the same question as the English one. It was translated from the old version and still names the old setting. Two copies are fine only if somebody keeps both.

And pages without an owner appear. It feels tidy to put a name in every cell. If somebody has not agreed yet, write to confirm after the name. If you have nobody, write open. An honest open is a question you can take to Ines. A guessed name is a promise nobody made.

Write each question the way a reader would ask it. Why was no reminder sent? Then you can hold your map against the support mail and see whether the two match.

Keep it short. No summaries, one row per page, close to the front door.

A reader can now start from their question, and you can walk down the rows after the next release and ask which answers are now wrong.

There is one more row to look for, a page that has no reader. If you cannot say who opens it and why, ask whether it should exist at all. And when somebody adds a page or removes one, change the row in the same sitting.

Your turn. List your pages, fill in reader and question before you open them, and see which page does not answer its own.

</details>
