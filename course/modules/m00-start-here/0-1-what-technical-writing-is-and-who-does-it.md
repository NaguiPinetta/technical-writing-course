# Lesson 0.1 · What technical writing is, and who does it

**Covers:** what technical writing is; how it differs from other writing; who does it in a small team; what this course practises. **Does not cover:** the product the course works on (Lesson [0.2](0-2-meet-the-case-a-good-tool-with-bad-documents.md)), or the four kinds of page (Lesson [0.3](0-3-the-four-kinds-of-page-tutorial-guide-reference-explanation.md)).

## 1 · The idea

You are going away for a week, and a neighbour will water your plants. You leave a note: which key, which plants, how much water, what to do if the tap drips. You will not be there to explain. The note has to work on its own.

**Technical writing** is writing that lets somebody do something, or decide something, about a thing that was built. It has to work when you are not in the room.

That covers more than manuals: a README, the words on a button, an error message, the description of an API, a note that says what changed in a release, and the plan you write before you build.

Here is the first line of the README of Heronbill, the small billing program that this course works on:

> Heronbill is a robust, flexible and easy to use solution for billing functionality.

A reader cannot do anything with it. They do not learn what the program handles, whether it is meant for them, or what to try. The same place could say this:

> Heronbill keeps the bills of a small workshop. It can also send a customer a reminder before a bill is due.

Now a reader can decide. Somebody who runs a workshop keeps reading. Somebody who needs payroll leaves, and that is also a good result.

**Who does it?** Some teams have a **technical writer**, a person whose job is this. Many have none. Then the writing falls to whoever built the thing, or to whoever answers the questions. Tomas built Heronbill, and Rui answers its support email. Each of them writes about it, whether or not they would call it writing.

So this course is for people who build. You need no writing background. You already have the part that is hardest to get from outside: you know, or can find out, how the thing behaves.

Knowing it is also the risk. When you know a tool well, you skip what feels too plain to say: which folder, which file, which word means what. You do not notice the gap, because your head fills it in. Much of this course is practice in seeing it.

How do you know that such a text is good? Look at what the reader can do afterwards. After the old first line of Heronbill: nothing. After the new one: decide whether to stay.

**What you do in this course.** A lesson hands you a text that does not work yet, most often from Heronbill. You repair it, a check reads the result, and then you make the same move on something of your own. By the end of this module you will have found a place where a newcomer gets stuck on one of your own pages, and repaired it.

## 2 · Why it matters

- **The text works when you are away.** A page answers at night, to somebody who would not write to you.
- **A question answered once stays answered.** In the Heronbill support inbox, the shop asks three times how to turn reminders on.
- **Writing shows what you have not decided.** To write "a customer gets one reminder for each bill", somebody must know that it is one.
- **A wrong text can cost more than a missing one.** The Heronbill FAQ says that you can send a reminder again. The program does not allow it, so the reader who believes the page waits for an email that does not come.

## 3 · Try it

About ten minutes. You rewrite the opening of the README.

1. Open the Check it card after this one. Read the starting text and ask: after this line, what could I do?
2. Say in your own words what the program handles: bills, and reminders to customers before a bill is due.
3. Say who it is for. Alder Frame Shop, a picture framing shop, uses it.
4. Give the reader one thing to try. Put `node heronbill.mjs bills` in a code block, with a line that says what it shows.
5. Delete every word that praises and cannot be checked. Keep each sentence short, then press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 0.1`. It writes the same text to `~/writing-practice/0-1.md`. Lesson 0.2 shows how to get the `technical-writing-course` folder.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 0.1 ~/writing-practice/0-1.md`. It looks for the facts, the command, the praise words and long sentences. It cannot tell whether your sentences are true or useful to a real shop.

**What you should see:** (1) Before you change anything, two of the six points pass: the title and the sentence length. A short text can pass those and still say nothing. (2) to (4) The points about what it does, who it is for and what to try pass one by one. (5) The last point clears when "robust", "flexible" and the other praise words are gone.

## 4 · On your own work

Open the first screen of something you built: a README, a landing page of your documentation, the top of a shared note. Give it fifteen minutes.

- Read the first two sentences as a stranger. Can you say what the thing does, for whom, and what to try?
- Add what is missing, in words you would say to a person across a table.
- Leave the rest of the page alone. Later modules give you tools for it.

## 5 · Check yourself

1. What is technical writing for? **To let somebody do or decide something about a thing that was built.**
2. Does an error message count as technical writing? **Yes, the reader has to act on it without you.**
3. Who writes when a team has no technical writer? **The people who built the thing or who answer questions about it.**
4. Why is knowing your tool well also a risk? **You skip what feels plain, and your head fills the gap.**

## 6 · Writing note

In section 0 of your [writing record](../../kit/writing-record.md), write what you document and who writes it today. If the answer is "nobody in particular", write that. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The [Git and GitHub course](https://naguipinetta.github.io/git-github-course/) covers the README as part of a repository. Module 10 of this course returns to what goes in it.

The description of technical writing given here is this course's own wording, not a standard. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are going away for a week, and a neighbour has offered to water your plants. So you leave a note. Which key opens the door. Which plants want a lot of water, and which want almost none. What to do if the tap drips. You will not be there to answer. The note has to work on its own.

That is the heart of technical writing. It is writing that lets somebody do something, or decide something, about a thing that was built, while you are somewhere else.

It is more than manuals. The first page of a project is technical writing. So is the word on a button, the message that appears when something fails, and the short note that says what changed in a new version.

Let us look at a real first line. Heronbill is a small program that handles the bills of a picture framing shop. Its front page says that it is a robust, flexible and easy to use solution for billing functionality. Now ask yourself, after that sentence, what can you do? Nothing. You do not know what it handles, whether it is for you, or what to try.

Here is another way to say it. Heronbill keeps the bills of a small workshop. It can also send a customer a reminder before a bill is due. Now you can decide. If you run a workshop, you read on. If you were looking for payroll, you leave, and that saves your afternoon.

So who writes these things? Some teams have a technical writer. Many do not. Then it falls to the person who built the tool, or the person who answers the questions. At our shop, that means Tomas, who wrote the program, and Rui, who answers the support mail.

If you build things, this course is for you. You need no background in writing. You already have something a writer has to work hard for, which is knowledge of how the thing behaves.

And that knowledge is also the trap. When you know your tool well, you leave out what feels too plain to say. Which folder. Which file. Your head fills the gap, so you never see it. Your reader falls into it.

What changed in our example is small. Praise went out, and facts went in. And that is how this course goes. You get a text that does not work yet, you repair it, and then you do the same to something of your own. So try it now. Take the first two sentences of something you made, and ask what a stranger could do after reading them. Then write down, in your own notes, what you document and who writes it today.

</details>
