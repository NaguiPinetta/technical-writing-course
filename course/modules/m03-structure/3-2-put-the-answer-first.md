# Lesson 3.2 · Put the answer first

**Covers:** where the answer goes in a page or a reply; what may come after it; how to find the answer in your own draft. **Does not cover:** titles (Lesson [3.1](3-1-titles-that-say-what-you-get.md)), headings (Lesson [3.3](3-3-headings-people-can-scan.md)), or cutting empty words (Lesson [2.3](../m02-clear-sentences/2-3-cutting-words-that-do-nothing.md)).

## 1 · The idea

On a platform you ask a guard, "Does this train stop at the airport?" You want "yes" or "no" first. The history of the line can wait, and the doors are closing.

Readers of your pages are often in that place. So give the **answer** first: the sentence that, if the reader stopped there, would let them act. Reasons, detail and background follow, in falling order of need. In journalism a similar order is called the inverted pyramid.

Ines runs the shop. She writes that reminders are on, but nothing was sent for bill B-107. A reply in the old style goes like this:

> Thank you for your message. Reminders have been part of Heronbill for a while, and they work with a setting in the settings file. When the remind command is run, the program goes through all bills. [...] As a result, no reminder was sent, because the command passes over bills that are overdue.

The answer is there, at the end. Turn the reply around:

> **B-107 got no reminder because it is overdue.** It was due on 8 March 2027, two days before today. The `remind` command passes over late bills. To collect this one, contact the customer yourself.

Ines can stop after the first line and already knows what happened.

To find the answer in your own draft, try this. Imagine the reader has ten seconds and asks, "So what?" What you say then is your first sentence. In many drafts it sits in the last paragraph, because that is where the writer got to it.

**The order after the answer** is a choice of this course:

1. The answer.
2. The reason, as short as it can be and still be checked.
3. What the reader can do now.
4. Background, only if somebody needs it, or a link to it.

## 2 · Why it matters

- **A reader may stop early.** With the answer on top, stopping costs nothing.
- **The rest becomes easier to read.** A reason makes sense when you know what it is a reason for.
- **It shows you whether you know.** If you cannot write the first sentence, you are not ready to reply. Find out first ([Module 4](../m04-finding-the-facts/README.md)).
- **Cutting gets safer.** What is at the bottom matters least, so a short version keeps the point.

There is one limit. When a step can do harm, the warning comes before the step, even if it delays the answer. Heronbill has no command that undoes `pay`, so say that before the command.

## 3 · Try it

About fifteen minutes. You turn the reply about B-107 around.

1. Open the Check it card after this one. Read the old reply and underline, or note, the one sentence that answers Ines.
2. Put the answer in the title, so that the list of replies already tells it.
3. Under the title, give the answer and the reason in the first thirty words. Keep the due date of B-107, which proves it.
4. Add what Ines can do now. The `remind` command does nothing for late bills, so say what is left to a person.
5. Remove the greeting and the history. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 3.2`. It writes the same text to `~/writing-practice/3-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 3.2 ~/writing-practice/3-2.md`. It looks for the reason near the top, the date, short sentences and a length of at most 90 words. It cannot tell whether your answer is right. For that, look at the bill in your copy: `node heronbill.mjs bill B-107` shows `"status": "overdue"`.

**What you should see:** (1) The last sentence is the answer. Before you change anything, three of the seven points pass: the title level, the date and the sentence length. (2) The point about the title passes. (3) The point about the first thirty words passes. (4) and (5) The warm-up and length points pass, and all seven are done.

## 4 · On your own work

Find a long message, ticket reply or page introduction you wrote. Spend ten minutes.

- Mark the sentence that answers. Move it to the top.
- Read on from there and delete what the reader no longer needs.
- Leave the facts as they are. This lesson changes the order, not the content.

## 5 · Check yourself

1. What goes first? **The answer: the sentence the reader could act on if they stopped there.**
2. Where does the answer often hide in a first draft? **Near the end.**
3. What comes right after the answer? **The reason, short enough to read and clear enough to check.**
4. When does something come before the answer or the step? **A warning about harm comes before the step.**
5. What if you cannot write the first sentence? **Find the facts before you write.**

## 6 · Writing note

In section 3 of your [writing record](../../kit/writing-record.md), write the first sentence of the page your readers open most. If you cannot yet, write the question and mark it open.

<details>

<summary>Sources and further reading</summary>

- "Inverted pyramid" is the common name in journalism for putting the most important information first.

The order of answer, reason, action and background is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are on a platform and the doors are about to close. You ask a guard, does this train stop at the airport? You want one word first. Yes, or no. The history of the line can wait.

People who read your pages are often standing on that platform. So give the answer first. By answer, we mean the sentence that would let your reader act if they stopped right there.

Here is our case. Ines runs the framing shop that uses Heronbill. She asks why nothing was sent for one bill, B one oh seven. The old style reply thanks her for the message. It says that reminders have been part of Heronbill for a while. It explains what the program does when the remind command runs. It goes through bills, payments, dates. And at the very end it says, no reminder was sent, because the command passes over late bills.

Everything was true. The one thing Ines wanted was last.

Turn it around. Bill B one oh seven got no reminder because it is overdue. It was due on the eighth of March, two days ago. To collect it, contact the customer yourself. She can stop after the first line and already knows.

How do you find the answer in your own draft? Imagine your reader has ten seconds and asks, so what? Whatever you say then goes on top. Often it is sitting in your last paragraph, because that is where you got to it while writing.

After the answer comes the reason, then what to do, then the background if anybody needs it.

One trap. A warning about harm does not wait its turn. Heronbill cannot undo a payment once you record it, so say that before the command, not after.

Why put it first? Because your reader may stop early, and then stopping costs them nothing. The reason also reads better when they already know what it explains. And it tests you. If you cannot write that first sentence, you do not know the answer yet, so go and find out before you reply.

Now take the old reply and turn it around yourself. Put the reason in the title, keep the date that proves it, and cut the greeting. Then open one of your own long messages, find the sentence that answers, and move it up.

</details>
