# Lesson 5.2 · From a wish to a requirement

**Covers:** the questions that turn a wish into requirements; writing who can do what and what is true afterwards; keeping the link to the wish. **Does not cover:** speed and limits (Lesson [5.3](5-3-what-it-does-and-how-well-speed-limits-safety.md)), the checks that go with each requirement (Lesson [5.6](5-6-acceptance-checks-anyone-can-run.md)), or interviewing (Lesson [4.2](../m04-finding-the-facts/4-2-interviewing-the-person-who-built-it.md)).

## 1 · The idea

"Shorter, please", you say to the hairdresser, and sit down. A careful one asks before cutting. How short? All over, or the sides? What was wrong last time? You knew what you wanted. It was not yet in the sentence.

A wish becomes a requirement by the same questions. Ask them about one real event, not about the product in general.

Ines wrote: "I marked the wrong bill as paid last week. That must never happen again."

| Question | What you find |
|---|---|
| What happened? | A payment was entered on the wrong bill |
| Who noticed, and when? | Ines. How long after, nobody wrote down |
| What did they do then? | Asked Rui. Tomas changed the data file by hand |
| What should have been possible? | Removing the payment without Tomas |
| What is true afterwards? | The bill counts as unpaid again |

The last answer needs the program. A bill in Heronbill is open, overdue or paid. When it is not paid, the due date decides which of the other two it is. So "unpaid again" is two states:

```
Before:  R1: Undoing payments should be easy.

After:   R1: Ines must be able to remove the payment from any bill that is
         marked as paid.
         R2: After the payment is removed, the bill must be open or overdue
         again, according to its due date.
```

Each line now names a person or a thing, an action, and a result. Each has a number, so that somebody can say "R2 is wrong" in a message.

The word "any" in R1 is a proposal. Ines has not said whether it includes a bill paid months ago. Lesson [6.7](../m06-specs-and-design-documents/6-7-reviewing-a-spec-and-closing-open-questions.md) shows how to close a question like that.

The wish said "never happen again". The requirements do not promise that, because no program can know which bill Ines meant. They answer what the shop can do when it happens. If you want to prevent the mistake too, that is a further requirement, and Ines should be asked. Write the question down instead of deciding it for her.

## 2 · Why it matters

- **The wish has a gap that somebody will fill.** If you do not say what the bill is afterwards, the builder chooses, and you find out later.
- **One event is concrete.** You can ask how long it took to notice. If it was two days, a fix that works only for one minute after `pay` would not have helped.
- **A numbered line can be argued with.** A paragraph collects comments about everything at once.
- **The link back protects the reason.** Next to R1, write "wish of 9 March". Later somebody can ask why it exists and get an answer.

## 3 · Try it

About fifteen minutes. You turn another wish into requirements: "Late bills. Somebody has to tell people."

1. Open the Check it card after this one. Read the wish and the two notes under it.
2. In your copy of Heronbill, run `node heronbill.mjs bills --status overdue`. These are the bills the wish is about.
3. Put the five questions to the wish. "People" could be the customers or somebody at the shop. Choose one, and remember that it is your guess.
4. Replace R1 with one sentence that says who must be told, or must be able to do something, and about which bills. Say what they then know, for example the amount.
5. Add R2 about what is true afterwards. How would Ines see that it has happened? Keep every requirement on one line.
6. Under the list, write one question for Ines. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 5.2`. It writes the same text to `~/writing-practice/5-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 5.2 ~/writing-practice/5-2.md`. It looks for numbered lines, a binding word, a person, the late bills and what the person learns. It cannot tell whether Ines would agree.

**What you should see:** (1) A wish of two sentences, a support request and a remark by Tomas. Before you change anything, three of the six points pass. (2) B-102 and B-107. (3) Nobody has written down who "people" are. (4) to (6) With a person, the late bills and what is known afterwards, all six points pass. Solutions differ: an email to the customer and a list for Ines can both pass.

## 4 · On your own work

Take one complaint about your own product or a tool you maintain. Give it twenty minutes.

- Ask the person, or yourself, about the last time it happened.
- Fill in the five questions from the table.
- Write two numbered requirements, and next to each the date of the complaint.
- Write one thing you could not answer as an open question. Do not guess it into a requirement.

## 5 · Check yourself

1. What do you ask about, the product in general or one event? **One real event.**
2. What three things does a requirement line name here? **Who or what, the action, and the result.**
3. Why number the lines? **So that others can point at one of them.**
4. The wish says "never". What if the program cannot promise that? **Say what it can do, and ask about the rest.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), write one requirement from a complaint, with its date. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The five questions are a choice of this course.
- User stories and use cases are two other common ways to record the same things. This course does not require either.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You sit down at the hairdresser and say, shorter, please. A careful one does not start cutting. How short, they ask. Everywhere, or the sides? What did you not like last time? You knew what you wanted. It was not in your sentence yet.

A wish about software works the same way. In our framing shop, Ines wrote that she marked the wrong bill as paid last week, and that this must never happen again.

Do not start building. Ask about that one event. What happened? A payment went onto the wrong bill. How long did it take her to notice? Nobody wrote that down, so it goes on the list of questions. What did she do? She asked Rui, who answers the support mail, and Tomas, who built the program, changed the data file by hand. What should have been possible? Removing the payment without calling Tomas.

And what is true afterwards? Here you need the program. In Heronbill a bill is open, overdue or paid. When a bill is not paid, its due date decides whether it is open or overdue.

Now write it in numbered lines. Requirement one. Ines must be able to remove the payment from any bill that is marked as paid. Requirement two. After that, the bill must be open or overdue again, according to its due date.

Each line says who or what, which action, and what result. Each has a number, so that Tomas can answer, I disagree with two.

Go back to the question nobody answered. If it took her two days to notice, a fix that works only in the first minute after paying would not have helped. You find that question by looking at the event. The wish alone does not show it.

Here is the trap. The wish said never. No program can know which bill she meant to pay, so your requirements cannot promise never. They say what she can do when it happens. Perhaps she also wants to be stopped before the mistake, with a question. Ask her. Write it down as open, and do not decide it for her.

Now try it on a complaint of your own. Find the last time it happened. Write two numbered requirements, put the date of the complaint next to them, and write down the one thing you could not answer.

</details>
