# Lesson 9.6 · Asking before something risky

**Covers:** when to ask before an action; what the question must show; how to label its two buttons. **Does not cover:** button labels in general (Lesson [9.2](9-2-buttons-and-labels-that-say-what-happens.md)), turning the wish for an undo into a requirement (Lesson [5.2](../m05-requirements/5-2-from-a-wish-to-a-requirement.md)), or message tone (Lesson [9.8](9-8-one-voice-and-a-tone-for-each-moment.md)).

## 1 · The idea

At a postbox you stop for a moment before you let go of the letter. You look at the address once more, because after the letter drops you cannot reach it.

A **confirmation** is a question a product asks before it does something that is hard to take back. It gives the person that moment at the postbox.

In Heronbill, marking a bill as paid is such an action. The command acts at once:

```text
$ node heronbill.mjs pay B-102
B-102 paid
```

There is no undo. The shop learned this: in the support requests, somebody marked the wrong bill, and Tomas changed the data file by hand. It is on the list of what Ines wants next: "That must never happen again."

A first idea for the planned screen Heronbill desk:

```text
Are you sure?
[ OK ]   [ Cancel ]
```

This asks about nothing you can check. Sure about what? Somebody who pressed the wrong row will be just as sure. A useful question shows what is about to happen. Here is one for another action that nobody can take back, sending the reminders:

```text
Send 2 reminders now?

Elif Kaya: bill B-105, 95.25 EUR, due 2027-03-11
Ana Lima: bill B-106, 130.00 EUR, due 2027-03-13
A sent reminder cannot be called back.

[ Send 2 reminders ]   [ Send nothing ]
```

It has four parts.

- **The action and the thing**, as a question in the title.
- **What identifies it**: name, amount and date. A bill number alone is easy to confuse with its neighbour.
- **What cannot be taken back**, said plainly. Say this only when it is true.
- **Two buttons that answer the question.** One repeats the action. The other says what stays as it is.

"Cancel" is often fine for the second button. On a screen about bills it could be read as "cancel the bill", so name what stays as it is.

Ask only where it counts. If every press brings up a question, people learn to answer without reading. Adding a bill needs no question. Where an action can be undone, offering undo afterwards is often kinder than asking before. That is a change to the product; the words cannot do it.

## 2 · Why it matters

- **The mistake is permanent.** A bill marked as paid gets no reminder, because `remind` skips paid bills.
- **The person checks what you show.** With the name and amount on the screen, a wrong row is visible.
- **The buttons are read even when the text is not.** "Mark as paid" carries the meaning alone.
- **Too many questions protect nothing.** Keep them for the few actions that need one.

## 3 · Try it

About fifteen minutes. You write the confirmation for one bill.

1. In your copy of Heronbill, run `node heronbill.mjs bill B-108` and note the amount, date and status. The customer in the answer is an ID; run `node heronbill.mjs bills` to see the name.
2. Run `node heronbill.mjs help`. Look for a command that would take a payment back.
3. Open the Check it card after this one. Replace the title with a question that names the action and the bill.
4. Add one line with the customer, amount and date, and one sentence that says what cannot be taken back.
5. Write the two buttons in square brackets. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 9.6`. It writes the same text to `~/writing-practice/9-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 9.6 ~/writing-practice/9-6.md`. It looks for the facts of the bill, the warning and the two buttons. It cannot tell whether the question is needed at all.

**What you should see:** (1) 320 EUR, 2027-03-15, open, and the name Bruno Costa in the list. (2) No such command. (3) to (5) The points pass one by one. Before you start, three of the ten points pass: one title, short sentences, and the way out, because of `Cancel`. At the end, "10 of 10 points pass".

## 4 · On your own work

List the actions in something you built that delete, send, pay or overwrite. Allow twenty minutes.

- For each, write whether it can be undone, after trying it on test data.
- For the worst one, write the question with its four parts.
- Remove one confirmation that guards something harmless.

Do not add the words "cannot be undone" where you have not checked.

## 5 · Check yourself

1. When is a confirmation worth asking? **Before an action that is hard or impossible to take back.**
2. What is wrong with "Are you sure?" **It shows nothing the person can check.**
3. What should the two buttons say? **One repeats the action; the other says what stays as it is.**
4. Why not confirm every action? **People learn to answer without reading.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), list the actions that cannot be undone and whether each asks first. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 3.3.4 Error Prevention (Legal, Financial, Data), asks that, on pages with legal or financial results or that change stored data of the user, a submission can be reversed, checked or confirmed.

The four parts are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are standing at a postbox with a letter half way through the slot. You look at the address one more time. You know that once it drops, your hand cannot reach it.

A confirmation is that moment, built into a product. It is a question asked before something that is hard to take back.

In Heronbill, marking a bill as paid is such a thing. You type the command, and it is done. There is no command that takes it back. The shop found out. Somebody marked the wrong bill, and the person who built the program had to change the data file by hand.

So the planned screen should ask first. A first idea says, are you sure, with OK and cancel. Think about what that gives the person. Nothing to check. Somebody who pressed the wrong row feels perfectly sure.

A useful question shows the thing. Take another action that cannot be taken back, sending the reminders. Send two reminders now? Then the two names, Elif Kaya and Ana Lima, each with the bill, the amount and the date. If one of them paid this morning, the shop can see it here and stop.

Next, say what cannot be taken back. A sent reminder cannot be called back. Say it only when it is true, and here it is.

Last, two buttons that answer the question without help. Send two reminders, and send nothing. The word cancel is often fine, but on a screen about bills somebody might read it as cancelling the bill.

Now imagine a product that asks about everything. If every click brings up a question, people start clicking yes before they have read it, and then the one question that mattered is gone too. Ask for the few actions that cannot be repaired.

And if you can change the product, an undo button is often better than a question. Words cannot create an undo. They can only be honest that there is none.

Now write the question for bill one hundred and eight. Then list what your own product deletes, sends or overwrites, try each one on test data, and find which of them should stop and ask.

</details>
