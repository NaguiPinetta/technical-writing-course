# Lesson 7.4 · Steps that work

**Covers:** one action in each step; where, then what; conditions and warnings before the action; the result after it. **Does not cover:** what else a how-to guide holds (Lesson [7.2](7-2-the-how-to-guide.md)), blocks of code (Lesson [7.5](7-5-code-samples-people-can-copy.md)), or the confirmation a program asks for before something risky (Lesson [9.6](../m09-ux-writing/9-6-asking-before-something-risky.md)).

## 1 · The idea

You build a flat shelf from a box. Step 3 says: push in the pegs. After you have pushed them in, step 4 says: but first turn the side panel the other way. The words are all correct. The order is not.

A **step** is one thing the reader does before looking at the next line. Here are some notes about recording a payment in Heronbill:

> The bill should be verified, and then it can be marked with the pay command after its number has been found in the list of bills, and it should be noted that this cannot be undone.

One sentence holds three actions, in the wrong order, and the warning comes last. Heronbill has no command to take a payment back.

As steps:

1. List the bills and find the number.
2. Compare the name and the amount with the payment.
3. Mark the bill. There is no undo, so check the number once more.

```bash
node heronbill.mjs pay B-102
```

You see `B-102 paid`.

4. If the program answers `Error E30`, stop. The payment was recorded before.

Five habits are at work here. They are common habits of instruction writing, gathered by this course:

- **One action in one step.** Two actions joined by "and then" get two numbers.
- **Start with the verb.** The reader is the one who does it: "Compare", not "should be compared".
- **Condition first.** "If the program answers E30, stop", so that the reader knows whether the sentence is for them.
- **Warning before the action.** Above the command, never after it.
- **Result after the action.** What appears when it worked.

When the place matters, say it first: "In `settings.txt`, change the line `REMIND_DAYS=0`."

## 2 · Why it matters

- **Readers act while they read.** Somebody who sees the command runs it. A warning below arrives too late.
- **They lose their place.** A person looks at the terminal and back at the page. A number and one action let them find the line again.
- **Passive hides who acts.** "The bill should be verified" could mean the program does it. It does not.
- **A result closes the step.** Without it, the reader carries a doubt into the next one.

## 3 · Try it

About fifteen minutes. You rewrite the two notes about payments.

1. Open the Check it card after this one. Underline every action in the old sentence. There are more than two.
2. In a practice copy, run `node heronbill.mjs bills`, then `node heronbill.mjs pay B-102`, then `pay B-102` a second time. Read both answers.
3. Put the actions in the order a person does them. Give each a number and start it with a verb.
4. Put the list command in a block under its step.
5. Write the warning above the pay command.
6. Say what the reader sees after it, and what to do if the bill was paid before. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 7.4`. It writes the same text to `~/writing-practice/7-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 7.4 ~/writing-practice/7-4.md`. It looks at the number of steps, how each begins, the place of the warning and the shown result. It cannot tell whether the order is the one a person follows. Read your steps aloud while somebody does them.

**What you should see:** (1) At least three actions: find, check, mark. (2) `B-102 paid`, then `Error E30: Already paid`. In your copy the bill now stays paid. To get the starting bills back for the next lesson, delete the folder `data`; Heronbill makes it again. Before you edit, one of the nine points passes, the headings. (3) to (6) The others pass.

## 4 · On your own work

Find a list of steps you wrote, or ask your own product a task that deletes, sends or pays. Give it twenty minutes.

- Count the actions in each step. Split the ones with two.
- Move every warning above the action it protects.
- Add the result after the steps where a person could doubt.

Leave the wording of the screen itself alone for now.

## 5 · Check yourself

1. How many actions go in a step? **One.**
2. Where does a condition stand? **Before the action.**
3. Where does a warning stand? **Above the step or command it is about.**
4. What is wrong with "the bill should be verified"? **It does not say who verifies.**
5. What follows the pay command? **What the reader sees: B-102 paid.**

## 6 · Writing note

In section 7 of your [writing record](../../kit/writing-record.md), name one action in your project that cannot be undone, and where the warning for it stands today. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 2119 and RFC 8174 define "must" and "should" for requirements. In steps for a person, a plain verb is this course's choice.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are building a shelf from a flat box. Step three says, push in the pegs. You push them in. Step four says, but first turn the side panel the other way. Every word is correct, and you still have to pull the pegs out.

A step is one thing a reader does before they look at the next line.

At the framing shop, there is a note about recording a payment in Heronbill. It says that the bill should be verified, and then it can be marked with the pay command, after its number has been found, and it should be noted that this cannot be undone. One sentence, three actions, in the wrong order. And the warning comes last.

Now as steps. First, list the bills and find the number. Second, compare the name and the amount with the payment. Third, mark the bill. There is no undo, so check the number once more. Then the command. Then what you see, which is, bill one hundred and two paid. And last, if the program says it is already paid, stop, because somebody recorded it before.

Listen to how each one starts. List. Compare. Mark. The reader does it, so the verb comes first. Where there is a condition, the condition comes before the action, so that you know at once whether this line is for you.

And the warning stands above the command. This is the trap that catches good writers. You write the steps, then you remember the danger, and you add it underneath. But people act while they read. By the time they reach your warning, they have pressed the key.

So, one action in each step. Start with the verb. Condition first. Warning before. Result after.

The same facts are there. Only now they come in the order of the hands.

Your turn. Take one of your own lists of steps, or a task that deletes or sends or pays. Count the actions, split the doubles, and move every warning up.

One last check you can make yourself. Read your steps aloud while another person does them. Where they stop to ask, or do two things before you have finished the line, a step needs splitting or moving.

</details>
