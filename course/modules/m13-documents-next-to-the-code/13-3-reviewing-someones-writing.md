# Lesson 13.3 · Reviewing someone's writing

**Covers:** how to write a review comment that can be acted on; how to sort comments by weight; how to speak about the text and not the person. **Does not cover:** reviewing a spec and closing its open questions (Lesson [6.7](../m06-specs-and-design-documents/6-7-reviewing-a-spec-and-closing-open-questions.md)), or testing a page on a user (Lesson [7.6](../m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md)).

## 1 · The idea

You leave your car at a garage. A note that says "brakes not great" tells you little. A note that says "front left pad is worn through, it will scratch the disc, replace it this week" lets you act.

A **review comment** is a note on somebody's text. A useful one has three parts:

1. **The place.** Quote the words, or name the heading.
2. **The effect on the reader.** What will they do, believe or miss?
3. **A proposal.** A new sentence, or a clear change.

Compare two comments on the Heronbill page about errors:

> This page is unclear.

> **Place:** the row "E12, Invalid amount".
>
> **Effect:** somebody who typed 1.250,00 learns that it is wrong, and not how to write it.
>
> **Proposal:** add "Write the amount with a point and no comma, for example 1250.00."

The first is an opinion about the whole page. The author cannot tell what to change. The second can be checked against the program and accepted in a minute.

Then give each comment a **weight**, so that the author knows where to start:

- **Must:** the reader would do something wrong, lose something or be told something untrue. The page should not go out like this.
- **Should:** the reader would struggle, but would get there.
- **Idea:** it might be better another way. The author decides, and "no" needs no defence.

Without the weights, a remark about a comma looks as large as a false answer. These three words are a choice of this course; many teams have their own.

Speak about the text. "The answer does not say what to do" is about the page. "You did not think about the user" is about a person, and they will defend themselves instead of reading the rest.

Say what works, too, when something does, and name it: "The questions are in the words people use." The author then keeps it in the next draft.

Read the whole page once before you write the first comment. What looks missing in line three may be in line ten, and then the real comment is about the order. After reading, start with the musts. If a page has many faults of one kind, comment once, say that it repeats, and point to two places. Twenty copies of the same remark bury the one that matters.

## 2 · Why it matters

- **A comment with a proposal gets done.** The author does not have to guess what you meant.
- **Weights protect the release.** When time is short, the musts are fixed first and the ideas can wait.
- **The effect settles arguments.** Two people may differ about style. They can test what a reader would do.

## 3 · Try it

About fifteen minutes. You review the Heronbill FAQ with three comments.

1. Read the FAQ, folded inside the Check it card. For each answer, ask what a reader would do next.
2. Check the answers against the program: run `node heronbill.mjs help` in your copy, and read the interview notes in `sources/`.
3. Under "Must", write a comment on the answer that is untrue, with `Place:`, `Effect:` and `Proposal:` on three lines.
4. Under "Should", write one about the answer to "Why was no reminder sent?".
5. Under "Idea", write one more comment of your own. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 13.3`. It writes the same text to `~/writing-practice/13-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 13.3 ~/writing-practice/13-3.md`. It looks for the three weights and the three parts. It cannot tell whether your proposal is true or your tone is kind. Read it as if it were about your own page.

**What you should see:** (1) Five answers, and most leave the reader with nothing to do. (2) One reminder for each bill, so the answer "Yes" is untrue. Before you start, one of the nine points passes. (3) to (5) The points pass one by one until all nine pass.

## 4 · On your own work

Ask somebody for a page they wrote, or take one of yours that is older than a month. Give it twenty minutes.

- Write at most five comments, each with place, effect and proposal.
- Weigh each one.
- Delete the ones where you cannot name an effect on a reader.

## 5 · Check yourself

1. What are the three parts of a useful comment? **The place, the effect on the reader and a proposal.**
2. When is a comment a must? **When the reader would be misled, lose something or do something wrong.**
3. Does the author have to accept an idea? **No, and they need not defend that.**
4. What do you comment on? **The text, not the person.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write who reviews your pages and what counts as a must. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The [review list](../../kit/style-guide.md) of this module.

The three parts and the three weights are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You leave your car at a garage. You get a note back that says, brakes not great. What do you do with that? Now a different note. The front left pad is worn through, it will scratch the disc, replace it this week. That one you can act on.

A review comment on a text is the same kind of note. It needs a place, an effect and a proposal. The place is the exact words. The effect is what happens to the reader. The proposal is what to write instead.

Take the Heronbill page about errors. One row says, invalid amount, and stops there. So the comment names that row. It says what happens to the reader: somebody who typed a comma learns that the amount is wrong, and not how to write it. And it proposes a sentence. Write the amount with a point and no comma.

Compare that with, this page is unclear. The writer of the page cannot do anything with it.

Then give the comment a weight. Must means the reader would be misled or would do something wrong. Should means they would struggle but get there. Idea means it is up to the writer, and they can say no without explaining. Without weights, a remark about a comma looks as big as a false answer.

When you are annoyed, you may start to write about the person: you did not think about the user. Then they defend themselves and stop reading. Write about the page: the answer does not say what to do. And when something works, say so and name it, so that it survives the next draft.

Read the whole page before the first comment. What seems missing at the top may be at the bottom, and then your real comment is about the order. And when the same fault appears ten times, say so once and point to two places. Ten copies of one remark bury the one that matters.

Now review the page of frequent questions yourself with three comments, one of each weight. Check each answer against the program before you propose a new one. A confident proposal that is wrong does more harm than no comment.

</details>
