# Lesson 9.4 · Error messages that help people recover

**Covers:** the three parts of an error message; writing it without blame; what to do with error codes. **Does not cover:** the help page behind a message (Lesson [8.3](../m08-help-and-troubleshooting/8-3-the-page-behind-an-error-message.md)), preventing the error with hints (Lesson [9.3](9-3-forms-hints-examples-and-required-fields.md)), or errors an API sends to programs (Lesson [11.6](../m11-api-documents/11-6-errors-and-how-to-recover.md)).

## 1 · The idea

A vending machine takes your coin, thinks, and shows "NO". Is it out of stock? Is the coin wrong? Do you try again, or walk away? A screen that says "Sold out, choose another, your coin is below" lets you go on.

An **error message** is what a product says when it cannot do what was asked. It helps a person **recover**, to get back to what they were doing, when it has three parts:

1. **What happened**, in the person's words. "This amount was not saved."
2. **What to do now.** "Write it with a dot for cents."
3. **An example**, when the problem is a format. "For example 1250.00."

Here is what Heronbill says today when the shop writes an amount the Brazilian way:

```text
$ node heronbill.mjs add --customer C-01 --amount 1.250,00 --due 2027-04-01
Error E12: Invalid amount
```

It is true, and it leaves the person where they were. The page feedback on `errors.md` includes the comment "I know it is an invalid amount. What is a valid one?" For the planned screen, the same moment can read:

```text
This amount was not saved. Write it with a dot for cents and nothing
between thousands, for example 1250.00. (E12)
```

Three choices are visible here.

**No blame.** "You entered an invalid amount" puts the fault on the person. Say what the field needs. The program was strict about a format that the person could not see.

**Keep the code, but put it last.** `E12` helps Rui in support and lets somebody search for the help page. It does not tell the person what to do, so it does not come first.

**Stay calm and short.** No "Oops", no apology that fills the line, no capital letters. Say it once, next to the field it concerns.

One message can have more than one cause. In Heronbill, `E20` appears when the customer is not on file, and also when `--customer` is left out. On a screen with a list of names, the usual cause is that nobody was chosen. The message can name both: no customer is chosen, or this one is not on file.

When you do not know the cause, say what you do know and what the person can try. Do not invent a reason.

## 2 · Why it matters

- **The person is stopped.** They cannot finish until the message gives them a next move.
- **The same question reaches support.** The requests include `E12`, `E14` and `E31`.
- **A missing example causes a second error.** Somebody who fixes the comma but leaves the dot for thousands may get a value they did not mean.
- **Blame takes the place of help.** The words spent on whose fault it was are missing from what to do next.

## 3 · Try it

About fifteen minutes. You rewrite three messages.

1. In your copy of Heronbill, run the command from section 1. Then run it with `--amount 40 --due 12/04/2027`, and once more with `--customer C-99`. The amount has to be right first, because the program stops at the first thing it refuses. Read the three answers.
2. Open the Check it card after this one. Under "Amount", write what happened, what to do and one example. Put the code at the end in brackets.
3. Do the same under "Due date", with a date in the form the program takes.
4. Under "Customer", say what to do on a screen where the person picks a name.
5. Read all three as the person who just typed the value. Remove any word that accuses them. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 9.4`. It writes the same text to `~/writing-practice/9-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 9.4 ~/writing-practice/9-4.md`. It looks for an action, an example, the codes and words of blame. It cannot tell whether your account of what happened is correct.

**What you should see:** (1) `E12`, `E14` and `E20`, each a few words long. (2) to (4) The points pass field by field. Before you start, three of the nine points pass: the headings, the codes and the sentence length. (5) "9 of 9 points pass".

## 4 · On your own work

Find the message your users are most likely to meet. Allow twenty minutes.

- Cause it yourself and copy the exact text.
- Write the three parts. If you cannot name what to do, find out from the code.
- Keep the old code or add one, so that people can search for it.

Leave log files as they are for now. They are read by a different person.

## 5 · Check yourself

1. What are the three parts? **What happened, what to do, and an example when it is a format.**
2. Where does the code go? **At the end, for support and search.**
3. Why avoid "you entered an invalid amount"? **It blames the person and still does not say what is valid.**
4. What do you write when you do not know the cause? **What you know and what to try, without an invented reason.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), copy your worst error message and write its new version under it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criteria 3.3.1 Error Identification and 3.3.3 Error Suggestion, ask that an input error is identified in text and that a known correction is suggested.

The three parts and the place of the code are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You put a coin in a vending machine. It thinks for a moment and shows one word. No. Is the shelf empty? Is your coin wrong? Should you try again? A machine that said sold out, choose another one, your coin is in the tray, would let you get on with your day.

An error message is what a product says when it cannot do what you asked. Its job is to get you back to what you were doing.

Here is Heronbill today. Somebody at the framing shop types an amount the way they write it in Brazil, with a dot for thousands and a comma for cents. The program answers, error E twelve, invalid amount. That is true. It also leaves them exactly where they were. One reader of the errors page wrote that they know it is invalid, and asked what a valid one looks like.

A message that helps has three parts. What happened. What to do now. And an example, when the problem is the shape of a value. This amount was not saved. Write it with a dot for cents and nothing between thousands, for example one thousand two hundred and fifty with a dot and two zeros.

Notice what is not there. It does not say you entered a wrong amount. The person could not see the rule. Say what the field needs. No oops, no long apology.

The code stays, at the end. It helps the person in support, and it gives people something to search for. It is not what the reader needs first.

The same move works for the date. Write year, month and day, and show a real one. For the customer, on a screen with a list of names, say choose a name from the list.

One trap. Sometimes you do not know why something failed, and it is tempting to guess, check your connection, try later. Say what you do know and what the person can try. An invented reason sends them looking in the wrong place.

The longer story, with causes and fixes, belongs on a help page. The message stays short.

Now rewrite the three messages. Then cause the most common error in your own product, copy it exactly, and give it the three parts.

</details>
