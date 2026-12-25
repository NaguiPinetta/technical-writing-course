# Lesson 10.1 · The README as a front door

**Covers:** what a README is for; the questions it answers in its first screen; what it sends to other pages. **Does not cover:** how the tool works inside (Lesson [10.2](10-2-explaining-how-it-works.md)), the first ten minutes in detail (Lesson [7.1](../m07-guides-and-tutorials/7-1-the-quick-start.md)), or how to put a README on a code host ([Git and GitHub course](https://naguipinetta.github.io/git-github-course/)).

## 1 · The idea

You arrive at a building you have never visited. At the door you want to know what this place is, whether you are in the right one, and which way to go. A leaflet about the architect can wait.

A **README** is the page that people meet first in a folder of code. Its job is the job of that door: say what this is, let a stranger decide whether it is for them, give them one first thing to try, and point to the rest.

This is the first page of Heronbill today:

> Heronbill is a robust, flexible and easy to use solution for billing functionality.

You cannot tell from it what the program does. Does it print invoices? Take card payments? Send email? In the page feedback of February, six readers said the README helped and nine said it did not. One of them asked: "What does it do?"

A front door answers in this order:

1. **What it is**, in one or two sentences with ordinary words. "Heronbill keeps the bills of a small workshop and writes reminders before they are due."
2. **What would surprise you.** Heronbill sends no email. Each reminder becomes a text file in `outbox/`. A reader who expects email needs to know this before they install anything.
3. **What you need.** Node 18 or later, and no other installs.
4. **One thing to try** that cannot break anything.
5. **Where to go next**, as links named after the question each page answers.

The first command matters. `node heronbill.mjs bills` only shows the list. `node heronbill.mjs remind` writes files and marks bills as reminded. The first one belongs at the door.

```
$ node heronbill.mjs bills
B-101  paid     due 2027-02-12     84.00 EUR  Ana Lima
B-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa
```

These are the first two of twelve lines. A stranger who sees them knows that the program runs and what it holds.

What does not belong here is everything else: the reasons behind the design, each command and its options, the history of versions. They have their own pages. A README that tries to hold them all pushes the first command far down the screen.

## 2 · Why it matters

- **A stranger decides fast.** If the top of the page does not say what the thing does, they cannot tell whether to read on.
- **A safe first step builds trust.** A command that only reads lets somebody try the program on real data without worry.
- **The surprise costs less at the door.** Somebody who learns after an hour that no email is sent has lost the hour.
- **Short pages stay true.** A README that repeats the options of `remind` has to change whenever they change.

## 3 · Try it

About twenty minutes. You rewrite the README of Heronbill.

1. Open the Check it card after this one. Read the old page and write down what a stranger still does not know.
2. Make your own copy with `node ~/technical-writing-course/practice/start.mjs heronbill`. In the new folder, run `node heronbill.mjs help`, then `node heronbill.mjs bills`.
3. Write a title and two or three sentences. Say what Heronbill keeps and what it writes. Say that no email is sent and where the reminders go.
4. Add a part called "What you need" with the Node version.
5. Add a part called "Try it" with one command that only reads, in a code block.
6. Add a part called "Where to go next" with at least two links. Name each link after what the reader wants to do. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 10.1`. It writes the same text to `~/writing-practice/10-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 10.1 ~/writing-practice/10-1.md`. It looks for the parts, the links, the length and empty praise. It cannot tell whether your first sentence is clear to a stranger. For that, show it to somebody who has never seen Heronbill and ask what it does.

**What you should see:** (1) Before you change anything, 3 of the 10 points pass. (2) A list of commands, then twelve bills. (3) The early point about reminders and the point about email pass. (4) and (5) The version and the code block pass. (6) The last points pass when the links have names and the text is under 200 words.

## 4 · On your own work

Open the README of something you built, or write its first screen if there is none. Give it about twenty minutes.

- Read only the first screen. Can you say what it does and for whom? If not, write those two sentences.
- Find the first command. Does it change or send anything? If so, put a harmless one before it.
- Move one long part to its own page and leave a link.

Leave the other pages as they are today. One door at a time.

## 5 · Check yourself

1. What is a README for? **To let a stranger see what this is, try it once and find the next page.**
2. Why does the surprise about email belong near the top? **A reader who expects email needs it before they spend time.**
3. Which first command fits Heronbill? **One that only reads, such as `bills`.**
4. Where do the reasons for the design go? **On their own page, behind a link.**

## 6 · Writing note

In section 10 of your [writing record](../../kit/writing-record.md), write one sentence that says what your project does for whom. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The CommonMark specification describes a common core of Markdown, the format of most README files.

The five questions and their order are a choice of this course, and a common habit in open source projects. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You walk up to a building you have never visited. You want three things at the door. What is this place? Am I in the right one? Which way do I go? The story of the architect can wait.

A read me is that door. It is the page people meet first when they open a folder of code.

Here is the first sentence of the read me of Heronbill, the billing program of our picture framing shop. It says that Heronbill is a robust, flexible and easy to use solution for billing functionality. Now tell me. Does it take card payments? Does it send email? You cannot know. And when readers were asked whether this page helped, more said no than yes. One of them wrote, what does it do?

So let us rebuild the door.

First, say what it is in ordinary words. Heronbill keeps the bills of a small workshop and writes reminders before they are due.

Second, say what would surprise somebody. Heronbill sends no email. Each reminder becomes a text file in a folder called outbox. That is better to hear now than after an hour of setting up.

Third, what you need. Node, version eighteen or later, and nothing else to install.

Fourth, one thing to try. Here is the trap. The most exciting command sends reminders, and it writes files and marks bills. A stranger should not do that on the first day. Choose the command that only lists the bills. It cannot break anything, and it shows that the program runs.

Fifth, the doors behind the door. A link to send a reminder, a link to use the interface for programs, a link to look up an error. Name each one after the thing the reader wants to do, so they never have to guess.

And then stop. The reasons for the design, every option, the history of versions, all of that has its own page. A read me that holds everything pushes the first command far down the screen.

A stranger can now tell what the program is, try it safely, and choose where to go.

Your turn. Open the read me of something you built. Read only the first screen. If you cannot say from it what the thing does and for whom, write those two sentences today.

</details>
