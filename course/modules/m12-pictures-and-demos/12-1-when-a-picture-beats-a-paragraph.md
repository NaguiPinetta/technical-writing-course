# Lesson 12.1 · When a picture beats a paragraph

**Covers:** choosing between text, a table, a diagram and a screenshot by what the reader has to do; what a picture costs. **Does not cover:** choosing between lists and tables inside text (Lesson [3.4](../m03-structure/3-4-lists-tables-or-text.md)), screenshots (Lesson [12.2](12-2-screenshots-that-stay-useful.md)) or diagrams (Lesson [12.3](12-3-diagrams-with-one-message.md)) in detail.

## 1 · The idea

A friend asks how to get to your house. "Second left after the bridge" works in one sentence. The layout of a block with six identical doors does not. You draw it on the back of a receipt, because words would need a paragraph and the reader would still have to draw it in their head.

The question is not whether a page should have pictures. It is what the reader does at this point.

| The reader needs to | Usually serves best |
|---|---|
| copy a command or a value | text in a code block |
| compare several facts about several things | a table |
| follow a path that forks, or see what connects to what | a diagram |
| find a place on a screen, or recognise a sight | a screenshot |
| understand a reason | sentences |

This is a rule of thumb of this course, not a standard.

Take the reminder rule in Heronbill. In one paragraph it reads:

> When you run `remind` with `REMIND_DAYS` above 0, a bill gets a reminder if it is not paid, has not been reminded, is not overdue, is due within that many days, and its customer has an email address; a customer without one is skipped.

It is true and hard to hold. There are several questions in a row, and the reader wants to take one bill through them. A diagram does that: each question is a box, each answer an arrow.

Now take the command:

```text
node heronbill.mjs remind --dry-run
```

A picture of this would be worse than the line itself. Nobody can copy from a picture, search it, or change it with a text editor.

A **picture** here means an image file or a drawing: something the reader looks at instead of reading line by line. It has costs that a sentence does not. It goes out of date without anyone noticing. Somebody who cannot see it needs a text that does the same job (Lesson [12.4](12-4-alt-text-and-accessible-pages.md)). It has to be made again for each language if it holds words.

So a picture earns its place when the reader would otherwise have to build it in their head.

## 2 · Why it matters

- **The reader's job differs from place to place.** One page can need a command, a table and a diagram.
- **A picture of text loses what text can do.** Copying, searching and reading aloud all stop working.
- **Every picture is upkeep.** When the program changes, somebody has to find and remake it.
- **A decoration pushes the answer down.** A picture that carries no fact makes the reader scroll.

## 3 · Try it

About ten minutes. You choose a form for five things.

1. In your copy of the practice tool, run `node heronbill.mjs bills`. Count the rows and the facts in each. This is the second item on the card.
2. Open the Check it card after this one. For each line, first say what the reader does with it: copy, compare, follow, find or understand.
3. Write one word on each line: text, table, diagram or screenshot.
4. For every line where you chose a picture, say to yourself what would go out of date, and when. Press Check.

**Check your work:** use the Check it card after this one. It compares your choices with this course's table. A real page can have a good reason for another choice, such as a command shown both as text and in a picture of the screen around it.

**What you should see:** (1) Twelve bills with five facts each. (2) and (3) Five words. (4) Two lines with pictures. "5 of 5 right".

## 4 · On your own work

Open one page of your documents. Allow twenty minutes.

- At each paragraph and picture, write the reader's verb in the margin: copy, compare, follow, find, understand.
- Find one place where the form does not match the verb, and change it.
- Remove one picture that carries no fact.

Leave pictures you cannot remake until you know where they came from.

## 5 · Check yourself

1. What decides between text and a picture? **What the reader has to do at that point.**
2. When does a diagram help? **When the path forks or the parts connect.**
3. Why is a command not shown as a picture? **It cannot be copied or searched.**
4. Name one cost of a picture. **It goes out of date without anyone noticing.**

## 6 · Writing note

In section 12 of your [writing record](../../kit/writing-record.md), list the pictures your documents have and the reader's verb for each. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 1.4.5 Images of Text, asks for text rather than images of text where the technology can do the job, with stated exceptions.

The table of verbs is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A friend is on their way to your home and calls for directions. Second left after the bridge. One sentence, done. Then they reach your block, with six doors that all look alike and a courtyard behind. Now you want to draw it on the back of a receipt, because otherwise they have to draw it in their head while standing in the rain.

That is the whole question about pictures. What does the reader have to do right here?

If they need to copy something, a command or a value, give text. If they need to compare several facts about several things, give a table. If they need to follow a path that splits, draw it. If they need to find a button on a screen, show the screen. If they need to understand why, write sentences.

Heronbill has a good example of a path that splits. Which bill gets a reminder? It must not be paid, not reminded before, not overdue, due soon enough, and the customer needs an email address. In one paragraph that is true and very hard to hold. As a diagram you take one bill and follow the arrows.

The command that runs it is another matter. It is one line. A picture of that line would be worse than the line, because nobody can copy from a picture or find it with search.

Pictures also cost something. They go out of date, and nothing warns you. A reader who cannot see them needs words that do the same job. And words inside a picture must be drawn again for every language.

Leave out the picture that decorates. A banner, a stock photo, a screen shown because the page looked long and grey. The reader scrolls past it to find the answer.

So the rule of thumb is this. A picture earns its place when the reader would otherwise have to build it in their head.

Now sort the five things from Heronbill. Then open one of your own pages and write the reader's verb beside each part. Where the verb and the form disagree, you have found your change.

</details>
