# Lesson 7.3 · The tutorial

**Covers:** what a tutorial teaches; how it differs from a how-to guide; why it gives no choices; how each step shows its result. **Does not cover:** the first result with a tool (Lesson [7.1](7-1-the-quick-start.md)), reaching a goal of the day (Lesson [7.2](7-2-the-how-to-guide.md)), or how a single step is worded (Lesson [7.4](7-4-steps-that-work.md)).

## 1 · The idea

A first driving lesson happens in an empty car park. The teacher does not ask where you need to go today. They say: start the engine, roll to that line, stop. You arrive nowhere, and you leave able to move a car.

A **tutorial** works like that first lesson. It is for somebody who is learning. The writer chooses what they make, and leads them along one path where they can hardly go wrong.

Here is a draft for Heronbill:

> Heronbill keeps its data as JSON, because a small shop does not need a database. You can add bills with the command line or the API, whichever you prefer.

A learner cannot prefer anything yet. They have seen neither.

The tutorial version chooses for them. You will add one bill of 40 EUR for Elif Kaya, send the reminders, and read the email that Heronbill wrote. No email leaves the computer: it becomes a file in `outbox`. So the learner can do the whole thing safely.

Each step ends with something the learner can see:

```bash
node heronbill.mjs add --customer C-05 --amount 40 --due 2027-03-12
```

```text
B-113 added
```

Then they set `REMIND_DAYS=3`, run `remind`, and read `B-113 reminded Elif Kaya`. Then they open the file and find their own 40.00 EUR in it.

| | Tutorial | How-to guide |
|---|---|---|
| Reader | is learning | already uses the thing |
| Goal | chosen by the writer | brought by the reader |
| Choices | none | those the task needs |
| Success | they can do something new | the job is done |

## 2 · Why it matters

- **A beginner cannot judge a choice.** "Command line or API" stops them before the first step.
- **A visible result builds trust.** After `B-113 added`, the learner knows that they and the program agree.
- **Explanation breaks the path.** Why the data is JSON is a fair question, and a link at the end answers it without stopping anyone.
- **A tutorial must be run often.** It depends on exact numbers. On a fresh practice copy the new bill is B-113. On a used copy it is another number, so the page has to say "use a fresh copy".

## 3 · Try it

About twenty minutes. You rewrite the draft so that a learner reaches the email.

1. Make a fresh copy in its own folder: `PRACTICE_ROOT=~/writing-practice/tutorial node ~/technical-writing-course/practice/start.mjs heronbill`. Go into `~/writing-practice/tutorial/heronbill`.
2. Do the path yourself: add the bill above, change `REMIND_DAYS` to 3 in `settings.txt`, run `node heronbill.mjs remind`, open `outbox/B-113.txt`.
3. Open the Check it card after this one. Start with a title and a sentence that says what the learner will have at the end.
4. Write the steps, one action each, with the exact command, setting and file name.
5. After each command, paste what you saw.
6. Cut every choice and the reason about JSON. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 7.3`. It writes the same text to `~/writing-practice/7-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 7.3 ~/writing-practice/7-3.md`. It looks for the exact commands, the shown results and words that offer a choice. It cannot tell whether a learner understands. For the commands, run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/7-3.md`.

**What you should see:** (1) A new copy with no bill B-113 yet. (2) `B-113 added`, then five lines, the first of them "reminders on, 3 days", then a short email. Before you edit, three of the ten points pass: the headings, the numbered steps and the sentence length. (3) to (6) The rest pass. With `run`, the guide checker adds the bill, sets the value and sends the reminders on its own copy.

## 4 · On your own work

Choose one thing a new person should be able to do after their first hour with your product. Give it about forty minutes.

- Invent a small, safe thing for them to make. No real customers, no money, nothing that cannot be thrown away.
- Do it on a clean copy and write down every action and what appeared.
- Remove each point where you wrote "or".

Do not turn your whole manual into a tutorial. One path is enough.

## 5 · Check yourself

1. Who is a tutorial for? **Somebody who is learning the thing.**
2. Who chooses the goal? **The writer.**
3. Why are there no choices? **A beginner cannot yet judge them.**
4. What ends each step? **Something the learner can see.**
5. Where does "why JSON" go? **On another page, linked at the end.**

## 6 · Writing note

In section 7 of your [writing record](../../kit/writing-record.md), write what a learner makes in your tutorial, and why it is safe to make. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, separates tutorials from how-to guides. The table above is this course's short version.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A first driving lesson happens in an empty car park. The teacher does not ask where you need to be today. They say, start the engine, roll to that line, and stop. You arrive nowhere. But you leave able to move a car.

A tutorial works in the same way. It is for somebody who is learning. You, the writer, choose what they will make, and you lead them along one path.

A draft for Heronbill, our billing program, begins like this. Heronbill keeps its data in a certain format, because a small shop needs no database. You can add bills with the command line or the programming interface, whichever you prefer. A beginner cannot prefer anything. They have seen neither of them.

So choose for them. You will add one bill of forty euros for Elif Kaya. You will send the reminders. And you will read the email that Heronbill wrote. Nothing leaves your computer, because Heronbill writes each email into a file.

Now give one action at a time, and after each one, show what appears. Add the bill, and the program says, bill one hundred and thirteen added. Set remind days to three, run remind, and you read that Elif Kaya was reminded. Open the file in the outbox, and there is your own forty euros.

That last moment is the point. The learner made something, and can see it.

The hard part is that you will want to explain. Why files, why three days, what else the command can do. Every explanation is a stop on the road. Put a link at the end and keep driving.

One more thing. A tutorial has exact numbers in it, so it breaks more easily than other pages. Say that the learner needs a fresh practice copy, and run the tutorial yourself after each release.

The draft described the program and offered choices. The new page makes one thing with the learner.

Your turn. Pick one small and safe thing a new person can make with your product. Do it on a clean copy, write down what you did and what you saw, and take out every or.

</details>
