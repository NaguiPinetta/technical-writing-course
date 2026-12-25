# Lesson 0.3 · The four kinds of page: tutorial, guide, reference, explanation

**Covers:** the four kinds of page and the reader each one serves; how to tell them apart; why mixing them hurts. **Does not cover:** how to write a how-to guide or a tutorial (Lessons [7.2](../m07-guides-and-tutorials/7-2-the-how-to-guide.md) and [7.3](../m07-guides-and-tutorials/7-3-the-tutorial.md)), reference pages for an API (Lesson [11.3](../m11-api-documents/11-3-from-api-definition-to-reference-page.md)), or explaining how a system works (Lesson [10.2](../m10-developer-documents/10-2-explaining-how-it-works.md)).

## 1 · The idea

Four texts about food can sit in one kitchen. The notes from a cooking class walk a beginner through a first loaf. A recipe tells somebody who cooks how to make bread for tonight. The label on the flour sack lists what is in it. A magazine article says why dough rises. All four are about bread, and nobody would swap them.

Pages about software come in the same four. The names below are those of **Diátaxis**, a public framework for documentation.

| Kind | The reader is | The page gives | Heronbill example |
|---|---|---|---|
| **Tutorial** | new, and learning by doing | a safe lesson with a sure result | first reminder on a practice copy |
| **How-to guide** | at work, with a goal | steps to that goal | turn reminders on |
| **Reference** | looking something up | facts, complete and in order | every error code and its text |
| **Explanation** | trying to understand | reasons and connections | why the data is in plain files |

Two questions separate them. Is the reader doing something, or trying to know something? And are they learning, or working?

- Doing and learning: a tutorial.
- Doing and working: a how-to guide.
- Knowing and working: reference.
- Knowing and learning: explanation.

Here are two lines from the Heronbill documents as they are today:

```
| E12 | Invalid amount |

The philosophy behind the tool is that billing should be simple,
and it was therefore decided to utilise plain files.
```

The first is reference: you go to it with a code in your hand. The second tries to be explanation: it answers "why", though it says little. Read it on your way to adding a bill and it is in your path.

That is the problem with a **mixed page**. Each part serves a different reader, so every reader has to step over the parts for somebody else. Tomas has a good reason for the files: Ines backs up one folder and is done. It deserves a place, and that place is not between step 2 and step 3.

The four kinds are a way to think, not four folders that you must have. A small project may need one how-to guide and one table. Not every text fits neatly: a README often holds a little of several, and links onward.

## 2 · Why it matters

- **You know what to leave out.** In a how-to guide, the history of a choice goes elsewhere. In reference, so does your advice.
- **You see what is missing.** Heronbill has no tutorial at all. Nothing takes a new helper at the shop from nothing to a first success.
- **Readers learn where to look.** A table of errors that is only a table can be scanned in seconds.
- **Reviews get a clear question.** "Which kind is this?" is easier to answer than "Is this good?".

## 3 · Try it

About fifteen minutes. You sort six pieces of real Heronbill text.

1. Open the Check it card after this one. Its source shows pieces A to F.
2. For each piece, ask the first question: is the reader doing something, or trying to know something?
3. Then ask: are they learning, or working? Write tutorial, how-to, reference or explanation.
4. Look at piece C again. Sort it by what it tries to do, not by how well it does it.
5. On the last line, name the kind that no piece has. Then press Check.

**Check your work:** use the Check it card after this one. It compares your sorting with the course's answers. It cannot judge an argument for another answer: if you can say which reader a piece serves, that reasoning is worth more than the label.

**What you should see:** (1) Six short quotes with the file or person each comes from. (2) and (3) A and E help somebody who is working to reach a goal. B and D are for looking up. D also says "max 100", and the limit is 50 since version 1.4: knowing the kind of a text does not tell you whether it is true. (4) C and F both answer "why". (5) No piece is a tutorial, and the Heronbill documents contain none. With all seven lines right the card says so.

## 4 · On your own work

Take the longest page you have about your own thing. Give it twenty minutes.

- Put a letter in front of each part: T, H, R or E.
- If one letter rules, move the other parts out, or mark them to move.
- If you find four kinds in one page, decide which reader opens it most, and keep the kind that serves them.
- Do not create empty pages for the kinds you lack. Write the list of what is missing.

## 5 · Check yourself

1. What is the difference between a tutorial and a how-to guide? **A tutorial teaches a beginner, a how-to guide helps somebody working reach a goal.**
2. Which kind is a table of settings and their allowed values? **Reference.**
3. Which kind answers "why is it built like this"? **Explanation.**
4. Which of the four do the Heronbill documents lack completely? **A tutorial.**
5. Must every project have all four? **No, they are a way to think about readers.**

## 6 · Writing note

In section 0 of your [writing record](../../kit/writing-record.md), write which of the four kinds your documents have today and which one a reader would miss most. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation by Daniele Procida, names and describes the four kinds. The two questions follow its two axes: action or knowledge, and study or work.

The kitchen comparison and the wording of the questions are this course's own. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

In one kitchen there can be four texts about bread. The notes from your first baking class, which took you slowly to a first loaf. A recipe, for tonight, when you already know how to knead. The label on the flour sack, which lists what is inside. And a magazine article about why dough rises. You would not swap them. Nobody reads a flour label to learn to bake.

Pages about software come in the same four kinds. A tutorial teaches a beginner by doing. A how to guide takes somebody who is working to one goal. Reference is for looking things up. Explanation says why. These names come from Diátaxis, a public framework for documentation.

Two questions sort them. Is the reader doing something, or trying to know something? And are they learning, or at work? Somebody who is doing and learning needs a tutorial. Doing, and at work, a guide. If they want to know a fact for their work, reference. If they want to understand, explanation.

Look at our billing program, Heronbill. Its error page has a row that says E twelve, invalid amount. That is reference. You arrive with a code and you leave with its meaning. Its front page has a sentence about the philosophy behind the tool, and why it was decided to use plain files. That is trying to be explanation.

Now imagine you are adding a bill, and the story about plain files sits between step two and step three. You have to climb over it. Every mixed page does that to somebody.

And the reason itself is a good one. Ines backs up one folder and she is done. It deserves a home. It does not belong in your way.

One warning. Once you know four kinds, you may want to create four empty sections and fill them because the boxes are there. Do not. A small project may need one guide and one table. The kinds are questions about your reader.

What did we find at Heronbill? Pieces of guides, some reference, a little explanation, and no tutorial at all. Nobody new at the shop has a safe first lesson.

So take your own longest page. Mark each part as teaching, guiding, listing or explaining. Then ask which reader opens that page most often, and move the rest out of their way. Write down which kind your readers miss.

</details>
