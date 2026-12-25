# Lesson 9.8 · One voice, and a tone for each moment

**Covers:** the difference between voice and tone; how to write down a voice so that others can follow it; how tone follows what is at stake. **Does not cover:** tone in documents (Lesson [2.6](../m02-clear-sentences/2-6-tone-calm-direct-never-simply.md)), a written style guide (Lesson [13.4](../m13-documents-next-to-the-code/13-4-a-one-page-style-guide.md)), or words around AI answers (see section 1).

## 1 · The idea

The receptionist at a clinic is the same person all day. With somebody booking a check-up they chat a little. With somebody who has arrived in pain they speak slowly and say only what is needed. You recognise them both times.

In a product, the **voice** is what stays the same: who seems to be speaking. The **tone** is how that voice changes with the moment.

On the planned screen Heronbill desk, the voice can be written in three lines:

```text
Short sentences and plain words.
The same names as the program: bill, customer, due date, paid.
We say what happened. No jokes, no exclamation marks.
```

A line such as "friendly and professional" does not help: two writers would follow it in different ways. A rule you can check against a sentence does.

Now the same voice in three moments:

| Moment | What is at stake | Words |
|---|---|---|
| A reminder was written | little | Reminder for bill B-105 written for Elif Kaya. |
| A customer has no address | something is left to do | Dora Novak has no email address, so no reminder was written. Ask for it at the next visit. |
| Before marking as paid | it cannot be undone | Mark B-108 as paid? This cannot be undone. |

The first line can be short because nothing is asked of anybody. The second is longer, since a person has to act, and it says when. The third stops the person, so it names the risk before anything else is pressed.

Today the program says of the second case:

```text
B-104 skipped: no address
```

The fact is there. On a screen for the shop it needs the name and the next step, because Dora will get no reminder until somebody acts.

The tone gets quieter and more exact as more is at stake. A light word that is pleasant on success reads badly on a failure, and worse to somebody who has met the same failure three times. When in doubt, leave the joke out.

If your product shows answers written by AI, the words around them need care of their own, such as saying that an answer may be wrong. The course on [PM for AI products](https://naguipinetta.github.io/ai-product-course/) covers that. Heronbill has no AI in it.

## 2 · Why it matters

- **Several people write the words.** Without a written voice, the screen sounds like several products.
- **The reader is in different states.** Waiting, worried or finished, they need different amounts of detail.
- **Cheerfulness is read against the situation.** "Yay, sent!" about a bill asks the shop to share a mood.
- **A checkable voice can be reviewed.** "No exclamation marks" can be searched for.

## 3 · Try it

About fifteen minutes. You write a voice and three moments.

1. In your copy of Heronbill, set `REMIND_DAYS=3` and run `node heronbill.mjs remind --dry-run`. Find the line for B-104.
2. Open the Check it card after this one. Write the voice as one or two rules that somebody could check against a sentence.
3. Write the line after a reminder for Elif Kaya.
4. Write the line for Dora Novak's missing address, with what to do.
5. Write the question before B-108 is marked as paid, with what cannot be undone.
6. Read all four aloud. Do they sound like one speaker? Press Check.

**Check your work:** use the Check it card after this one. It looks for the facts, for words that do not fit a serious moment, and for a voice described only as friendly or professional. It cannot hear whether your four lines sound like one speaker; ask a colleague to say which line stands out.

**What you should see:** (1) "B-104 skipped: no address". (2) to (5) Each part is accepted on its own. (6) "4 of 4 parts are ready".

## 4 · On your own work

Collect five messages from something you built. Allow twenty minutes.

- Put them one under another and mark the ones that sound like somebody else.
- Write two voice rules that the best of them already follows.
- Rewrite one message for a moment where the person is stuck.

Leave the marketing pages for another day; they have other aims.

## 5 · Check yourself

1. What is the difference between voice and tone? **Voice stays the same; tone changes with the moment.**
2. Why is "friendly and professional" a weak rule? **Two writers would follow it in different ways.**
3. How does tone change as more is at stake? **It gets quieter and more exact.**
4. What does the line about Dora Novak need besides the fact? **The name and what to do next.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), write two voice rules that a reviewer could check. Mark them decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The course on PM for AI products, linked in section 1, for words around AI answers.

Voice and tone are widely used terms; the three rules for Heronbill are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of the receptionist at a small clinic. In the morning somebody books a check up, and they chat a little. An hour later somebody walks in holding a hurt hand, and they speak slowly and say only what matters. It is clearly the same person.

That is the difference between voice and tone. Voice is who is speaking, and it stays. Tone is how they speak in this moment, and it moves.

For the planned screen of our framing shop, the voice fits in three rules. Short sentences and plain words. The same names as the program, bill, customer, due date, paid. We say what happened, with no jokes and no exclamation marks. Each of these can be checked against a sentence. Friendly and professional cannot, because every writer hears it differently.

Now the three moments. A reminder was written. Little is at stake, so one flat line, reminder for bill one hundred and five written for Elif Kaya.

A customer has no email address. Today the program says skipped, no address, next to a bill number. On the screen we say whose address is missing, that no reminder was written, and to ask for it at the next visit. Somebody has something to do.

And before a bill is marked as paid. This cannot be undone. No softening, no don't worry. The more that can go wrong, the quieter and more exact the voice becomes.

The trap is charm. A cheerful word on a good day seems harmless. But the same screen is read on the bad day, by somebody who has seen that message three times already. When you are unsure, leave it out.

If your product shows answers written by an AI, those need words of their own, and there is another course for that.

Read the four lines aloud before you finish. If one of them sounds brighter or stiffer than the others, that is the one to change. Now write your voice rules and the three moments for Heronbill. Then line up five messages from something you built, one under another, and listen for the one that sounds like a stranger wrote it.

</details>
