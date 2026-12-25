# Lesson 15.3 · A technical blog post

**Covers:** when a blog post is the right page; one question and one answer; showing the evidence and the price; what to cut. **Does not cover:** explaining how a whole program works (Lesson [10.2](../m10-developer-documents/10-2-explaining-how-it-works.md)), recording a decision for the team (Lesson [10.3](../m10-developer-documents/10-3-decision-records.md)), or telling a customer's story (Lesson [15.4](15-4-a-customer-story-that-is-true.md)).

## 1 · The idea

Your neighbour asks why their bread did not rise. You do not tell them everything you know about baking. You ask what they did, give one likely reason, and say how to test it.

A **technical blog post** is a dated article in which somebody who built or tried something explains one thing to other people who build. The reader is not in the middle of a task. They are curious, or they face the same choice.

The strongest shape is one question and one answer.

Here is a plan that has neither:

> Title: Heronbill: our journey. Contents: history, architecture, the API, the settings, lessons learned, what is next.

Six topics, and no reader can say why they should start. Now the other shape:

> Question: Why does a billing tool keep its bills in files and not in a database?
> Answer: So that the person at the shop can back up one folder and be done.

Tomas, who built Heronbill, gave that reason. A post can then go through four moves:

1. **The question, early.** In the title and the first lines, so that the right reader stays.
2. **The answer, next.** Do not save it for the end. A post is not a detective story.
3. **The evidence.** Something the reader can look at or try. Run `node heronbill.mjs bills` once, and Heronbill creates the file `data/bills.json`. You can open it in any editor.
4. **The price.** What the choice costs. Here, a command that changes a bill reads the whole file and writes the whole file back, so two writes at the same moment can lose one. Tomas said it plainly: two people cannot write at the same moment.

The price is the part that makes a reader trust the rest. A post that lists only good sides reads like an advertisement, and a developer will look for the catch themselves.

**What to cut.** Anything that answers a different question, however true. How the API pages the bills is a fine post. It is another post. Keep a list of what you cut; it is your next titles.

Say also what you do not know. If you have not measured how large the file can grow before commands feel slow, do not write that it is fine for thousands of bills. Write that you have not measured it.

## 2 · Why it matters

- **A question finds its readers.** Somebody deciding between files and a database recognises the title. "Our journey" matches nobody's problem.
- **One answer can be checked.** A reader can open the file and test what you say. With six topics, there is little room to show any of them.
- **The price saves someone a mistake.** A shop with two people entering bills needs to know this before they copy your design.
- **It dates, and that is fine.** A post says what was true when you wrote it. Show the date and the version, so that a later reader can judge.

## 3 · Try it

About fifteen minutes. You plan a post about the files of Heronbill, before writing any paragraph.

1. Open the Check it card after this one. Copy the practice tool, run `node heronbill.mjs pay B-102` and open `data/bills.json`. Find the line that the command added.
2. Read the last answer in `sources/interview-tomas.md`.
3. Write the question in one sentence, ending with a question mark.
4. Write the answer in one or two sentences.
5. Under "Try it", write what the reader can look at. Under "Price", write what the choice costs.
6. Under "Left out", name two true things that belong in another post. Write a title that holds the subject of the question. Press Check.

**Check your work:** use the Check it card after this one. It looks for a question, an answer, something to look at, the price, what you left out and a title. It cannot tell whether your answer is right or whether anybody is interested. For the second, say the question to a developer and see whether they want the answer.

**What you should see:** (1) B-102 now has a line "paid": "2027-03-10". (2) One folder to back up, and no two writers at the same moment. (3) to (6) Each part turns green when it has the content the step asks for.

## 4 · On your own work

Think of one choice in your project that a person has asked you about. Give it twenty minutes.

- Write their question as they asked it.
- Answer in two sentences.
- Name one thing the reader can see, and one thing the choice costs you.
- Stop there. Write the full post only if somebody wants to read it, and leave out private names, keys and customer data.

A post about a choice you still doubt is allowed. Say that you doubt it.

## 5 · Check yourself

1. How many questions should one post answer? **One.**
2. Where does the answer go? **Near the start, right after the question.**
3. What is the price in a post? **What the choice costs or cannot do.**
4. What do you do with a true point that answers another question? **Cut it and keep it for another post.**
5. You have not measured something. What do you write? **That you have not measured it.**

## 6 · Writing note

In section 15 of your [writing record](../../kit/writing-record.md), write one question about your project that deserves a post. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The reason for the files comes from the invented interview with Tomas in the practice tool. What the program does with the file can be read in `heronbill.mjs`.

The four moves are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Your neighbour knocks and asks why their bread did not rise. You do not tell them the history of yeast. You ask what they did, give one likely reason, and tell them how to test it.

A technical blog post can work the same way. It is a dated article where somebody who built something explains one thing to other people who build. The strongest shape is one question and one answer.

Picture a plan for a post about Heronbill, our billing program. History, architecture, the A P I, the settings, lessons learned, what comes next. Six topics. Why would anybody start reading?

Now try this question. Why does a billing tool keep its bills in files and not in a database? And the answer. So that the person at the shop can back up one folder and be done. Tomas, who built it, gave that reason.

Put the question in the title, and the answer right after it. A post is not a detective story.

Then show something. Run one command that marks a bill as paid, open the bills file in any editor, and there is the new line. The reader can see that your claim is real.

Then say the price. A command that changes a bill reads the whole file and writes it all back. So two writes at the same moment can lose one. Two people cannot enter bills at once. That sentence may be the most useful one in the post, because a shop with two people at the keyboard now knows to choose differently.

The hard part is the other good stuff. You know how the A P I hands out bills in pages, and it is true and interesting. It answers a different question. Cut it, and keep it on a list. That list is your next titles.

And if you have not measured how large the file can grow, say that you have not. Do not guess.

Now plan yours. One question someone really asked you, two sentences of answer, one thing to look at, one price. Write the post once somebody wants to read it.

</details>
