# Lesson 7.2 · The how-to guide

**Covers:** what a how-to guide is; the parts it needs; how to end it so that the reader knows it worked; what to leave out. **Does not cover:** the first ten minutes with a tool (Lesson [7.1](7-1-the-quick-start.md)), teaching a beginner (Lesson [7.3](7-3-the-tutorial.md)), or testing the steps on a person (Lesson [7.6](7-6-watching-someone-follow-your-guide.md)).

## 1 · The idea

You are standing in a kitchen with a blocked sink. You do not want a book about plumbing. You want a card that says what to fetch, what to do, and how to tell that the water runs again.

A **how-to guide** is that card. It helps somebody who already uses the thing to reach one goal. The reader comes with the goal in mind, follows the steps, and leaves.

Here is the page about reminders in Heronbill, as you find it:

> It should be noted that reminders can be configured by the user in order to facilitate timely payment. [...] Simply set the delay variable to the desired value and restart. [...] If it does not work, contact support.

Everything in it is about reminders, and nobody can switch them on with it. Which file is it? Which variable? What is a possible value? In the support requests of January to March, the shop asks how to turn reminders on three times.

A how-to guide answers in a fixed order:

1. **A title that names the goal.** "Send a reminder before a bill is due", not "Reminder functionality".
2. **What the reader gets**, in one or two sentences, with the limits that would surprise them. Here: Heronbill sends one reminder for each bill, and only when you run the command.
3. **What must be true before.** A customer without an email address gets nothing, so this belongs before the steps.
4. **The steps.** Numbered, one action each, with the exact names and values.
5. **How to check that it worked.** A command to run and what it shows.
6. **What to do if it did not.** The one or two failures that really happen.

The fifth part is easy to forget, because the writer knows that the steps work. Without it, a reader who made a typing mistake in step 2 finds out when a customer has not paid.

In Heronbill the check is already built in. Since version 1.4 there is a trial run that sends nothing:

```bash
node heronbill.mjs remind --dry-run
```

```text
reminders on, 3 days
B-104 skipped: no address
B-105 would remind Elif Kaya
B-106 would remind Ana Lima
```

One look tells the reader that the setting arrived ("on, 3 days"), who gets an email, and why one customer does not.

**What to leave out.** How the program finds the bills, why it uses files, what else could be set. All of that may be worth a page, but a different one. Put a link at the end.

## 2 · Why it matters

- **The reader is in the middle of something.** They came with a goal. Each sentence that does not lead there is one they have to read and throw away.
- **It takes work off somebody.** The same question reached Rui in the support inbox three times. A guide with exact names answers it once.
- **A check stops silent mistakes.** With the old name of the setting, Heronbill prints one line of warning and sends nothing.
- **It is quick to keep right.** When a setting is renamed, as in version 1.4, you can see which step has to change. In a long essay, somebody has to find the places first.

## 3 · Try it

About twenty minutes. You turn the page about reminders into a guide that works.

1. Open the Check it card after this one. Read the old page and write down every question it leaves open.
2. Answer your questions from the program, not from the old page. Copy the practice tool with `node ~/technical-writing-course/practice/start.mjs heronbill`, go into the new folder, and open `settings.txt`. You are looking for the name of the setting and for its value now.
3. Set it to 3 and run `node heronbill.mjs remind --dry-run`. Read the four lines it prints. If there are fewer, your copy has been used: delete its folder `data` and run the command again.
4. Write a title that names the goal. Under it, say in two sentences what the reader gets and what will surprise them.
5. Add a part called "Before you start" about customers without an address.
6. Write the steps. One action each, starting with what to do, with the exact file, name and value.
7. Add a part that says how to check it, with the command in a code block. Add a part for the case that a customer got nothing. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 7.2`. It writes the same text to `~/writing-practice/7-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 7.2 ~/writing-practice/7-2.md`. It looks for the parts, the exact names and short sentences. It cannot tell whether the guide is true. For that, run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/7-2.md`, which tries the commands of your guide on a fresh copy of Heronbill.

**What you should see:** (1) At least three open questions: which file, which name, which value. Before you start, one of the nine points passes, the headings. (2) The line `REMIND_DAYS=0`; zero means off. (3) "reminders on, 3 days", one customer skipped and two who would get an email. (4) to (7) The points pass one by one. With `run`, you see the setting change, and for the trial run the same four lines as in step 3.

## 4 · On your own work

Pick one question that people keep asking you about something you built. Give it about thirty minutes.

- Write the question down in their words. Turn it into a title that names the goal.
- Do the task yourself, once, on a clean copy if you can. Write each action down as you do it, not from memory.
- Add the check: what does a person see when it worked?
- Leave the explanation of how it works for another page.

If you find that the guide has two goals, make two guides. "Set up reminders and change the sender" is two cards.

## 5 · Check yourself

1. Who is a how-to guide for? **Somebody who already uses the thing and wants to reach one goal.**
2. What comes before the steps? **What the reader gets, and what must be true before they start.**
3. What happens without a way to check? **A mistake stays hidden until a customer has not paid.**
4. Where does the reason for using files instead of a database go? **On another page, linked at the end.**
5. Where do the exact names and values come from? **From the program, not from the old page.**

## 6 · Writing note

In section 7 of your [writing record](../../kit/writing-record.md), write the title of the guide your project needs first, and the one thing a reader will see when it worked. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, uses the names tutorial, how-to guide, reference and explanation. Lesson [0.3](../m00-start-here/0-3-the-four-kinds-of-page-tutorial-guide-reference-explanation.md) uses the same four.

The six parts and their order are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Your kitchen sink is blocked. The water is rising. Somebody hands you a book about the history of plumbing. It may be a very good book. But what you want right now is a card. Fetch this. Do that. And here is how you can tell that the water runs again.

A how to guide is that card. It is for somebody who already uses the thing and has one goal.

Now look at the page about reminders in Heronbill, the billing program of our picture framing shop. It says that reminders can be configured by the user in order to facilitate timely payment. It says, set the delay variable to the desired value. And it says, if it does not work, contact support.

Try to follow it. Which file do you open? What is the variable called? What is a possible value? The page does not say. So people write to Rui, who answers the support mail, and in three months the shop asks the same question three times.

Let us turn it into a card.

First, the title. Not reminder functionality, but send a reminder before a bill is due. Now the reader knows that this is the right page.

Next, two sentences about what they get, including the surprises. Heronbill sends one reminder for each bill. And it only does that when you run the command.

Then, what must be true before you start. A customer without an email address gets nothing. Better to hear that now than next week.

Then the steps. Open the settings file. Set remind days to three. Run the command. One action in each step, with the exact names.

And here is the part that is easy to forget. How do I know that it worked? Heronbill has a trial run that sends nothing. It answers, reminders on, three days, and it lists who would get an email. One look, and the reader is sure.

Last, the one thing that really goes wrong. No email arrived? Then look for the words no address.

There is a trap here. You know a lot about your own tool, and you will want to explain it. How it finds the bills. Why it uses files. Keep that for another page and put a link at the end. The person with the blocked sink will thank you.

One more habit. Take the names from the program, not from the old page. In Heronbill the setting was renamed, and the old page never heard about it.

So now it is your turn. Take the old page, find the questions it leaves open, answer them from the program, and write the card. Then let the checker run your commands on a fresh copy. If they work there, they will work for your reader.

</details>
