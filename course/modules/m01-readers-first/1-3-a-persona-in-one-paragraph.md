# Lesson 1.3 · A persona in one paragraph

**Covers:** what a persona is; which facts belong in it; how to mark what you guessed. **Does not cover:** finding readers and their goals (Lesson [1.1](1-1-who-is-reading-and-what-they-came-to-do.md)), the pages a reader moves through (Lesson [1.4](1-4-the-readers-path-through-your-pages.md)), or the words of the reminder email itself (Lesson [9.7](../m09-ux-writing/9-7-emails-and-notifications.md)).

## 1 · The idea

You are choosing a present. "Something for an adult" leaves you wandering the shop. "Something for my uncle, who cooks every weekend and has no good knife" sends you to one shelf.

A **persona** is a short description of one typical reader that you can picture while you write. In product work it is often a whole page with a name and a photograph. For documents, one paragraph is usually enough. That is a choice of this course.

Keep a fact if it changes what you write. Cut it if it does not. Four questions cover most of it:

1. What did they come to do?
2. What do they know already?
3. What do they not know, or cannot see?
4. Where and when do they read?

Heronbill has at least four readers: Ines, who runs the shop, Rui, who answers support, a developer who calls the API, and a customer who receives a reminder. Here is Rui:

> Rui answers the support email, half a day per week. He came to find an answer he can paste into a reply. He knows the shop and the common commands. He may not know what changed in the last version unless a page says so. Perhaps he reads with the customer's email open beside the page.

Each sentence tells a writer something. Rui has little time, so answers must be quick to find. He copies them into replies, so each should make sense on its own. He may have missed the last change, so a new name must be written where he looks. The two guesses are marked, so somebody can ask him.

Now compare:

> A typical tech-savvy user who wants an easy billing solution.

It names nobody and rules nothing out. It does not help you choose between two sentences.

A persona is made from what you know. Where you guess, say so with "perhaps" or "may". A detail you invented for colour, such as a hobby, can start to steer the writing. Leave it out.

## 2 · Why it matters

- **It gives you somebody to test a sentence on.** Would this customer know the word "Heronbill"? They have no reason to.
- **It stops you writing for yourself.** The default reader in your head is you, with everything you know.
- **It is small enough to be read.** A team will reread one paragraph before writing. A long profile gets filed.
- **It shows disagreement early.** If Tomas and Rui picture different customers, the paragraph brings that out.

## 3 · Try it

About fifteen minutes. You describe the customer who receives a reminder.

1. Open the Check it card after this one. Its source shows the email Heronbill writes and two questions from customers.
2. Read the email as that person. Note what it tells them, and what it does not tell them.
3. Write one paragraph. Start with who they are and what they came to find out, using "came to" or "want to".
4. Add what they know, and what they do not know or cannot see. Heronbill is the name of the shop's tool: would they have heard of it?
5. Mark each guess with "may" or "perhaps". Keep it between 40 and 120 words and press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 1.3`. It writes the same text to `~/writing-practice/1-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 1.3 ~/writing-practice/1-3.md`. It looks for the goal, what they know and do not, a tie to the email and labels that could mean anybody. It cannot tell whether real customers are like this.

**What you should see:** (1) Before you change anything, one of the seven points passes, the title. (2) The email gives a name, a bill number, an amount, a due date and the shop's name, and nothing about how to pay. (3) to (5) The points pass as you add each part. All seven pass with a paragraph of this shape.

## 4 · On your own work

Write one persona for the reader you chose in your writing record. Give it fifteen minutes.

- Answer the four questions, one or two sentences each.
- Underline what you know from a real question or a conversation. Mark the rest as a guess.
- Then read the top of one page with this person in mind, and change one sentence for them.

## 5 · Check yourself

1. What is a persona in this course? **One paragraph about a typical reader, to picture while writing.**
2. Which facts belong in it? **Those that change what you write.**
3. What is wrong with "a tech-savvy user"? **It rules nothing out, so it helps no choice.**
4. How do you treat a guess? **Mark it with a word such as may or perhaps, and check it when you can.**

## 6 · Writing note

In section 1 of your [writing record](../../kit/writing-record.md), paste your paragraph about your main reader. Mark it decided, guess (?) or open. The [reader sheet](../../kit/reader-sheet.md) has the four questions.

<details>

<summary>Sources and further reading</summary>

- Alan Cooper's book The Inmates Are Running the Asylum made personas widely known in software design.
- The [AI product course](https://naguipinetta.github.io/ai-product-course/) uses personas when deciding what to build.

The four questions and the single paragraph are choices of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You want to buy a present. If all you know is that it is for an adult, you wander the shop. If you know it is for your uncle, who cooks every weekend and has no good knife, you walk to one shelf.

A persona does that for your writing. It is a short picture of one typical reader, so that you can ask, would this sentence work for them? You may have seen long ones, with a photograph and a biography. For documents, one paragraph will usually do.

Keep what changes your writing. What did they come to do? What do they already know? What can they not see? Where do they read?

Take Rui, who answers the support mail for our billing program, Heronbill. Rui has half a day a week. He opens the pages to find an answer he can paste into a reply. He knows the shop. Perhaps he does not know what changed in the last version, unless a page says it. Every one of those sentences changes how you write.

Now hear this one. A typical tech savvy user who wants an easy billing solution. Who is that? Anybody. It will never help you choose between two sentences.

Heronbill has other readers too, and one of them is the customer who gets a reminder by email. That one you will describe yourself. Read the email as they would, and ask what it tells them, and what it leaves out.

Go easy on the colour. It is fun to give your persona a dog and a favourite coffee. Then the invented detail starts to steer the text. Leave it out. And where you guess something that matters, say perhaps, so that somebody can check it. A guess that is written as a fact soon stops being questioned by anybody in the team.

One paragraph is also something a team will read again before writing. A long profile tends to be filed and forgotten. And if two people on the team picture different readers, writing the paragraph together brings that out early.

Now write one paragraph about your own main reader. Four questions, a sentence or two each. Underline what you really know. Then open one page and change one sentence for that person.

</details>
