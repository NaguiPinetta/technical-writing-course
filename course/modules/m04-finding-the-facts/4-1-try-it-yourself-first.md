# Lesson 4.1 · Try it yourself first

**Covers:** why you use the thing before you describe it; how to try it safely; how to write down what you saw. **Does not cover:** asking the builder (Lesson [4.2](4-2-interviewing-the-person-who-built-it.md)), reading the code (Lesson [4.3](4-3-reading-code-tickets-and-changes.md)), or watching another person try (Lesson [7.6](../m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md)).

## 1 · The idea

A friend asks for directions to the baker. You have walked past it for years. Then you try to say where to turn, and you are not sure whether it is the first street or the second. Walking the route once would settle it.

Before you write about something, **use it**. Run the command, fill in the form, make the mistake on purpose. What you see is a **first-hand fact**: you can say where it came from, and you can get it again.

The error page of Heronbill says:

> | E12 | Invalid amount |

It does not say which amounts are invalid. A minute in the terminal does:

```
$ node heronbill.mjs add --customer C-01 --amount 12,50 --due 2027-04-01
Error E12: Invalid amount
$ node heronbill.mjs add --customer C-01 --amount 1250.00 --due 2027-04-01
B-113 added
```

Now you can write what no page said: use a point for the cents, as in `1250.00`.

Try it in three rounds:

1. **The ordinary way.** Do the task as the reader would, from the start.
2. **The wrong ways.** A comma, an empty value, the same command twice. Readers will do these.
3. **The way back.** Try to undo it. If you cannot, the page must say so before the step.

**Work on a copy.** Trying things changes data. Heronbill's practice tool gives you your own folder, and no email is sent: emails become files in `outbox/`. With a real system, use a test account, and ask before you touch anything that other people use.

**Write as you go.** For each try, note what you typed, what came back, the version and the date. Memory smooths over the step where you hesitated, and that step is often what the reader needs.

Keep the record as plain as the terminal. Copy the command and the answer as they are, without tidying. A reply you retype from memory may differ by one word from the real one, and that word may be the one a reader searches for.

## 2 · Why it matters

- **Old pages describe an old product.** The program shows what happens now.
- **You learn the reader's trouble.** Where you stopped, they will stop.
- **You get exact words.** The message on the screen is what a reader will search for.
- **It saves the builder's time.** You ask them only what you could not find out.

Trying has a limit. It shows what happened in your case, on your computer, with your data. It does not show why, or what was intended, or whether it happens for everyone.

## 3 · Try it

About twenty minutes. You collect five facts first-hand. The pages answer some of them with two words, and others not at all.

1. Make a fresh copy: `node ~/technical-writing-course/practice/start.mjs heronbill`, and go into the folder. If you made one before, choose a new place: `PRACTICE_ROOT=~/writing-practice/try-2 node ~/technical-writing-course/practice/start.mjs heronbill`.
2. Add a bill with the amount `12,50`. Then add one for customer `C-99`. Note the codes.
3. Add a bill with the due date `2027-01-05`, which is before the practice date. Show it with `node heronbill.mjs bill` and the number you got.
4. Run `node heronbill.mjs pay B-105` twice. Note the second answer.
5. Run `node heronbill.mjs help` and look for a way back from `pay`. Then fill in the Check it card after this one and press Check.

**Check your work:** use the Check it card after this one. It compares your five answers with what the program does. It cannot tell whether you ran the commands, and it cannot find the facts you did not think of.

**What you should see:** (1) A copy with the settings file and the program. Before you fill in the card, none of the five answers is there. (2) E12 and E20. (3) The bill is accepted, with `"status": "overdue"`, so `remind` will pass over it. (4) "B-105 paid", then an E30 error. (5) The list of commands holds no undo.

## 4 · On your own work

Choose one task that your documents describe. Give it thirty minutes.

- Do it from a clean start, following only the page. Note where you used knowledge the page did not give.
- Make two mistakes on purpose and copy the messages.
- Change one sentence of the page to match what you saw. Leave the rest until you have asked about it.

## 5 · Check yourself

1. Why use the thing first? **To get facts you have seen yourself, as they are now.**
2. What are the three rounds? **The ordinary way, the wrong ways and the way back.**
3. What do you note for each try? **What you typed, what came back, the version and the date.**
4. What can trying not tell you? **Why it happens, what was intended, and whether it happens for everyone.**

## 6 · Writing note

In section 4 of your [writing record](../../kit/writing-record.md), write one thing you learned by trying that your documents do not say. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Run `node heronbill.mjs version` to note the version you tried, 1.4.0 in this course.

The three rounds are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A friend asks you the way to the baker. You have passed it a hundred times. And then, halfway through your answer, you are not sure. Is it the first street on the left, or the second? Walking there once would settle it.

Writing about a tool is giving directions. So walk the route first.

In Heronbill, the error page says that E twelve means invalid amount. Fine, but which amounts are invalid? Open a terminal and try. Twelve comma fifty. Refused. Twelve hundred and fifty, with a point before the cents. Accepted. In a minute you have learned something that no page said, and you can get the same result again whenever somebody doubts it.

Try in three rounds. First the ordinary way, as your reader would. Then the wrong ways. A comma, a customer who does not exist, the same command twice. Readers will do all of these. Then the way back. Can you undo it? In Heronbill there is no command that undoes a payment. That belongs on the page before the step, not after.

Work on a copy. Trying changes data, and you do not want to practise on somebody's real bills.

And write as you go. What you typed, what came back, which version, which day. An hour later your memory will have tidied away the moment where you hesitated, and that moment is often exactly where your reader will need help.

Here is the limit. Trying shows what happened, to you, this time. It does not tell you why, or what the builder meant, or whether it goes the same way for everyone. For that you will ask, and read.

Notice what else you bring home. The message on your screen is the exact text your reader will search for. The place where you got stuck is where they will get stuck. And when you do go to the person who built it, you ask only what you could not find out yourself.

Now make your own copy of Heronbill and collect five facts first-hand. Then take one task from your own documents, follow only what is written, and notice each time you use something you already knew.

</details>
