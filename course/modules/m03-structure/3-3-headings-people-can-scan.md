# Lesson 3.3 · Headings people can scan

**Covers:** what headings are for; how to write one that says what is under it; how to order levels. **Does not cover:** the title of the whole page (Lesson [3.1](3-1-titles-that-say-what-you-get.md)), lists and tables (Lesson [3.4](3-4-lists-tables-or-text.md)), or when a part needs its own page (Lesson [3.6](3-6-splitting-and-joining-pages.md)).

## 1 · The idea

In a large supermarket you look for rice. You do not walk every aisle reading every packet. You look up at the signs: "Rice and pasta". One glance, and you turn in or walk on.

Headings are those signs. Many readers **scan**: they run their eyes down a page looking for their part, and read only there. A heading works when a person can decide from it alone.

The front page of Heronbill's documents has these:

> Introduction · Architecture · Usage · Misc

Where would you look for backup? For "how do I mark a bill as paid"? The signs say "Food". A reader has to read all of it, and then learns that the page answers neither.

Compare two headings that say what is under them:

> See which bills are open or late · Check who gets a reminder

Read only that line and you already know two things the program does for you. The headings for paying and for backup are yours to write in the exercise.

**Three habits for headings:**

1. **Say the content, not the slot.** "Introduction", "Details" and "Misc" name a place in a document. They would fit any page about anything.
2. **Keep one shape.** If one heading is a task with a verb, make its neighbours tasks too. A mix of "Bills", "How to pay" and "Reminder functionality" makes the reader work out what differs.
3. **Start with the word the reader looks for.** Eyes running down the left edge catch the first words. "How you can manage the backup of data" hides "backup".

A **heading level** is the depth of a heading: in Markdown, `#` for the page title, `##` for a part, `###` for a part of that part. Do not skip from `#` to `###`. Screen readers use the levels to let a person jump around the page, and a skipped level suggests that something is missing.

## 2 · Why it matters

- **A scanning reader finds or leaves.** If no heading matches, they conclude the page has nothing for them, even when it does.
- **Headings show your plan.** Read them alone. Two that overlap, or one that fits nothing, are easy to see there.
- **They become links.** On many sites each heading gets its own address, so you can send somebody to the exact part. A renamed heading then breaks old links.
- **They help people who do not see the page.** A screen reader can list the headings, which works when each one means something out of context.

## 3 · Try it

About fifteen minutes. A longer draft of the front page now holds the facts about paying and backup, under headings like the old ones. You give it headings that can be scanned.

1. Open the Check it card after this one. Read only the headings and write down where you would look for backup, and for paying.
2. Now read the text. Note what each part really holds. One part holds two different things.
3. Write one heading for each thing a reader comes to do. Use the same shape for all.
4. Split the part that holds two things, and move each sentence under the heading it belongs to.
5. Read your headings alone, top to bottom. Then press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 3.3`. It writes the same text to `~/writing-practice/3-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 3.3 ~/writing-practice/3-3.md`. It looks for headings that could sit on any page, for paying, reminders and backup under headings that name them, and for long sentences. It cannot tell whether a stranger would find their part. Ask one.

**What you should see:** (1) Backup is under "Misc", which you could not have guessed. Before you change anything, three of the seven points pass: levels, the number of headings and sentence length. (2) "Misc" holds reminders and backup. (3) and (4) The points about generic words, paying, reminders and backup pass one by one. (5) All seven pass.

## 4 · On your own work

Open the longest page you have. Give it twenty minutes.

- Copy its headings into an empty file and read only those.
- Rewrite the ones that could sit on any page.
- Before you rename a heading, search your documents for links to it.
- Leave the text under the headings for later.

## 5 · Check yourself

1. What does a scanning reader do? **Runs down the headings and reads only the part that seems to be theirs.**
2. What is wrong with "Misc"? **It names a place in the document, not what is there.**
3. Why keep headings in one shape? **So the reader compares what differs, not how it is said.**
4. Why not skip a level? **People and screen readers use levels to follow the structure.**

## 6 · Writing note

In section 3 of your [writing record](../../kit/writing-record.md), write the headings of your most important page as a list. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 2.4.6 "Headings and Labels", asks that headings and labels describe topic or purpose.
- CommonMark defines the `#` headings of Markdown.

The three habits are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are in a big supermarket, looking for rice. You do not read every packet on every shelf. You look up at the signs. Rice and pasta. You turn in.

Headings are those signs. Many readers scan. Their eyes go down the page looking for their part, and they read only there.

Now imagine a shop where the signs say Introduction, Architecture, Usage, and Misc. That is the front page of Heronbill's documents. Where would you look for backup, or for marking a bill as paid? You would have to read all of it, only to learn that it says neither, and many people will not get that far.

Try signs that say what is on the shelf. See which bills are open or late. Check who gets a reminder. You have read two lines, and you already know two things the program does for you.

Three habits get you there. First, say the content, not the slot. Introduction and details would fit any page about anything. Second, keep one shape. If one heading is a task, make its neighbours tasks too. Third, put the word the reader is looking for near the start, because that is where the eye lands.

Levels matter too. A title, then parts, then parts of parts, with no step missing. People who listen to a page with a screen reader use those levels to jump around.

And a trap. A heading is often also an address. Rename it, and a link that somebody saved may stop working. So search for links before you rename.

The quickest test is to copy the headings into an empty file and read them alone. You will see the two that overlap, and the one that says nothing.

Do not leave it for later. A reader who finds no matching heading concludes that the page has nothing for them, even when the answer is sitting in the middle of it.

Now do it for the Heronbill front page. The draft you get is longer than the old page, and it does cover paying and backup. One of its parts holds two different things, so split it. Then open your own longest page and read only its headings.

</details>
