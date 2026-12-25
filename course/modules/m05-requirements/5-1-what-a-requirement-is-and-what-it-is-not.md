# Lesson 5.1 · What a requirement is, and what it is not

**Covers:** what a requirement is; how it differs from a wish, a design, a task and a fact; why the difference matters before anybody builds. **Does not cover:** turning a wish into a requirement (Lesson [5.2](5-2-from-a-wish-to-a-requirement.md)), the words must, should and may (Lesson [5.4](5-4-words-that-bind-must-should-may.md)), or deciding what is worth building (the course [PM for AI products](https://naguipinetta.github.io/ai-product-course/)).

## 1 · The idea

Water comes in under your window. You could write to the landlord "This flat is a disaster". You could write "Please put silicone round the frame". Or you could write "The window must keep the water out when it rains". Only the last one says what has to be true when the work is done, and lets the person who repairs it choose how.

A **requirement** is a sentence about what a product has to do or be, written so that somebody can later say yes, it does, or no, it does not.

At Heronbill, Ines writes on 9 March: "I marked the wrong bill as paid last week. That must never happen again." Around that one sentence, five different kinds of sentence turn up:

| Kind | Sentence | What it gives you |
|---|---|---|
| Wish | "That must never happen again." | The reason to act |
| Requirement | A person at the shop must be able to remove a payment from a bill that was marked as paid by mistake. | Something to test |
| Design | Add a command that deletes the `paid` field from the data file. | One way to do it |
| Task | Tomas writes the command next week. | Who works, and when |
| Fact | Heronbill 1.4 has no command that removes a payment. | Where you start from |

The fact you can check today, in a copy of the program:

```
$ node heronbill.mjs help
...
  pay <id>                             mark a bill as paid
  remind [--dry-run]                   send reminders for bills that are due soon
...
```

There is `pay`, and nothing that takes it back. When the shop asked in March, Tomas changed the data file by hand.

All five sentences are useful. The trouble starts when one is read as another. If the wish is read as a requirement, somebody may add a question "Are you sure?" before `pay` and report that it is done. If the design is read as a requirement, nobody asks whether there is a better way than a command.

The line between requirement and design is not sharp. "A person must be able to remove a payment from the command line" already chooses a place. Write a choice into a requirement only when it is really decided, and say by whom.

## 2 · Why it matters

- **It gives a yes or a no.** Ines cannot accept or refuse work against "never happen again". She can against "I can remove a payment I entered by mistake".
- **It leaves the builder room.** A requirement about the window lets the repairer find that the glass is cracked. An order for silicone does not.
- **It outlives the design.** If Heronbill moves from a file to a database, the sentence about removing a payment stays true.
- **It shows disagreement early.** Ines might mean "stop me before I do it" and Tomas "let me fix it afterwards". Two written requirements put that difference on the table.

## 3 · Try it

About ten minutes. You sort five sentences about another wish: late bills.

1. Open your copy of Heronbill (`node ~/technical-writing-course/practice/start.mjs heronbill` makes one). Set `REMIND_DAYS=3` in `settings.txt` and run `node heronbill.mjs remind --dry-run`, which sends nothing. Look for B-107, which was due on 8 March.
2. Open the Check it card after this one and read sentences A to E.
3. For each, ask in this order: does it say how things are today? Does it name who does the work? Does it say how to build it? Can two people test it and agree?
4. Write one line per letter, for example "A: wish", using the words wish, requirement, design, task and fact. Press Check.

**Check your work:** use the Check it card after this one. It can tell whether you sorted these five sentences as the lesson does. It cannot tell whether a sentence of your own is a good requirement.

**What you should see:** (1) B-107 is not in the list. You have checked one of the five sentences. (2) Five sentences, each of a different kind. (3) The questions remove one kind each, and what is left at the end is a wish or a requirement. (4) Five of five right. An empty card starts at none of five.

## 4 · On your own work

Take the last request somebody sent you about something you build. Give it fifteen minutes.

- Copy it word for word, with the date and the sender.
- Under it, write what kind of sentence it is.
- If it is a design ("add a button that..."), ask what it is for, and write that as a second sentence.
- Do not rewrite the original. You may need to go back to it.

## 5 · Check yourself

1. What does a requirement say? **What a product has to do or be, in a way that can be answered yes or no.**
2. What does a design say that a requirement leaves open? **How to build it.**
3. "Heronbill has no undo." Which kind is this? **A fact about today.**
4. Why keep the wish? **It says why anything is being done.**
5. When may a requirement name a way of doing it? **When that choice is really decided, and it says so.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), copy one request you are working on and name its kind. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Books and standards on requirements define the word in their own ways. The five kinds here are a choice of this course.
- Deciding what a product should do at all, and writing a product requirement document, belong to the course [PM for AI products](https://naguipinetta.github.io/ai-product-course/).

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Water is coming in under your window, and you want to write to the landlord. You could write that the flat is a disaster. That is true, perhaps, and nobody knows what to do with it. You could write, please put silicone round the frame. Now you have decided how to repair it, and you may be wrong. The glass could be cracked. Or you could write, the window must keep the water out when it rains. That one says what has to be true when the work is done. The person with the tools chooses how.

That third sentence is a requirement. It says what something has to do or be, so that later anybody can answer yes or no.

Now to our picture framing shop. It uses a small billing program called Heronbill. Ines, who runs the shop, wrote this. I marked the wrong bill as paid last week. That must never happen again.

That is a wish. It is a good one, and it tells you why to act. But you cannot test it. Never is a long time, and she did not say what she wants to be able to do.

Around it you will find other sentences. Add a command that deletes the paid field. That is a design, one way of building it. Tomas writes it next week. That is a task, with a name and a time. Heronbill has no command that removes a payment. That is a fact about today, and you can check it. Run the help, and you see a command to pay and nothing that takes it back.

And the requirement? A person at the shop must be able to remove a payment from a bill that was marked as paid by mistake. No file, no field, no button. Still, you can sit down with the finished program and say whether it does that.

Here is the trap. When a wish is treated as a requirement, somebody adds a question before paying, are you sure, and reports that the problem is solved. When a design is treated as a requirement, nobody looks for a better way.

The border is not always sharp. If you write from the command line into your requirement, you have chosen a place. That is fine when it is really decided. Say who decided it.

So take the last request that reached you. Copy it as it came. Then ask yourself which kind of sentence it is. If it tells you how to build something, ask what it is for, and write that underneath. Keep both.

</details>
