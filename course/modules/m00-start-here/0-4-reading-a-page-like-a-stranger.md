# Lesson 0.4 · Reading a page like a stranger

**Covers:** how to read your own page as somebody who does not know what you know; the reading sheet; what to do with what you find. **Does not cover:** deciding who your readers are (Lesson [1.1](../m01-readers-first/1-1-who-is-reading-and-what-they-came-to-do.md)), watching a real person follow your page (Lesson [7.6](../m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md)), or finding out what is true (Lesson [4.1](../m04-finding-the-facts/4-1-try-it-yourself-first.md)).

## 1 · The idea

A friend sends directions to their house: "Turn where the bakery used to be." To your friend this is exact. They have seen that corner a thousand times. You drive past it twice.

The writer of a page is in your friend's place. To find the gaps, you have to read as the person who has never seen the corner.

A **stranger's reading** is a slow read in the role of one person who does not know what you know. Every time that person would stop, you write it down. A **stop** is a word they do not know, a step they cannot do, a question the page raises and does not answer, or a claim they have no way to check.

Before you start, say who you are being and what you want. "A new helper at the shop who wants reminders to go out today" stops in different places from "a developer who calls the API".

Here is one line of the Heronbill FAQ:

> **How do I turn on reminders?** See the documentation.

The reader is already in the documentation. That is a stop. You write it on the **reading sheet**, a table with three columns:

| Where I stopped (words on the page) | What I wanted to know | What would help |
|---|---|---|
| "See the documentation." | Which page, and which setting? | The name of the file and the setting |

The first column copies words from the page, so that anybody can find the place. The second is a question in the reader's voice. The third is a first idea, which may be wrong.

Note what is not there: no grade and no verdict. "This FAQ is bad" gives Rui nothing to repair. "I could not find which setting" does.

While you read, do not repair. Each repair pulls you back into being the writer, and the writer sees no gaps. Read to the end, then fix.

The method has a limit. You cannot forget what you know. The role helps you notice more, and a real person will still find things you did not. A stranger's reading also does not show whether a sentence is true. The FAQ says "Yes" to sending a reminder again, and reads without trouble. Only the program shows that it is wrong.

## 2 · Why it matters

- **You find gaps before a reader does.** A stop in your sheet costs a line. A stop for Ines in the morning costs a reminder that does not go out.
- **The finding can be handed over.** A row with the words and the question makes sense to somebody who was not there.
- **It separates two jobs.** Looking and repairing use different attention, and doing both at once weakens the looking.
- **It works without any tool.** A page, a role and a table are enough.

## 3 · Try it

About fifteen minutes. You read the Heronbill FAQ as a stranger.

1. Open the Check it card after this one. Its source holds the whole FAQ, five questions.
2. After "Reading as:", write who you are and what you want, in one line.
3. Read the first question and answer. Would your stranger stop? If so, add a row, with the words copied from the page.
4. Go through the other four. You need at least three rows.
5. Read your rows again. Replace any judgement about the page with what you could not do. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 0.4`. It writes the same text to `~/writing-practice/0-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 0.4 ~/writing-practice/0-4.md`. It looks for your role, three filled rows, words from the page and words of judgement. It cannot tell whether your questions are the ones a real stranger would ask.

**What you should see:** (1) and (2) Before you write anything, two of the five points pass: the title and the absence of judging words. Your line after "Reading as:" adds a third. (3) and (4) The table point passes with the third full row, and the point about words on the page with the second quote. (5) All five points pass.

## 4 · On your own work

Pick one page about your own thing that a newcomer meets early. Give it twenty minutes.

- Write the role and the goal first.
- Read once without editing anything, and fill the sheet.
- Then repair the one row that would stop the reader completely.

## 5 · Check yourself

1. What do you decide before you read? **Who you are being and what that person wants.**
2. What goes in the first column? **The words on the page where you stopped.**
3. Why not repair while reading? **Repairing turns you back into the writer, who sees no gaps.**
4. Can a stranger's reading show that a sentence is false? **No, you have to try the program or ask.**

## 6 · Writing note

In section 0 of your [writing record](../../kit/writing-record.md), write one place where your stranger got stuck and what they wanted to know there. Mark it decided, guess (?) or open. The [reading sheet](../../kit/reading-sheet.md) is yours to copy.

<details>

<summary>Sources and further reading</summary>

The reading sheet and its three columns are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A friend sends you directions. Turn where the bakery used to be. To them, that is exact. They have seen the corner a thousand times. You drive past it twice, looking for a bakery.

When you write about your own work, you are the friend. You see things on the page that are not there, because you carry them in your head.

So here is a way to read as somebody else. Choose one person. Say who they are and what they want. For our billing program, Heronbill, take a new helper at the framing shop who wants the reminders to go out today. Then read slowly, and each time that person would stop, write it down.

The program has a page of common questions. One asks, how do I turn on reminders? The answer is, see the documentation. But the reader is already in the documentation. That is a stop.

You write it in a small table with three columns. Where I stopped, in the words of the page. What I wanted to know, as a question. And what would help. For our line, I stopped at see the documentation. I wanted to know which page and which setting. The name of the file and the setting would help.

Notice what is missing. There is no verdict. If you write that the page is bad, nobody can repair bad. If you write that you could not find the setting, somebody can add it.

Here is the trap. You see a gap and you want to fix it at once. Wait. The moment you start fixing, you are the writer again, and the writer sees no gaps. Read to the end first.

This method has a limit too. The page says that yes, you can send a reminder again. It reads smoothly, and it is false. Reading cannot show that. Trying the program can.

So take a page that newcomers meet early. Choose your stranger, read once without editing, and fill the table. Then repair the one stop that would end their visit, and note it in your writing record.

</details>
