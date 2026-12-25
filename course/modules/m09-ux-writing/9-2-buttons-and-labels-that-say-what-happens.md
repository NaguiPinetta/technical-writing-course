# Lesson 9.2 · Buttons and labels that say what happens

**Covers:** how to word a button so that it says what the press does; how to word a field label; why the same action keeps the same words. **Does not cover:** hints and required fields (Lesson [9.3](9-3-forms-hints-examples-and-required-fields.md)), the question before a risky action (Lesson [9.6](9-6-asking-before-something-risky.md)), or link texts in documents (Lesson [3.5](../m03-structure/3-5-links-and-references.md)).

## 1 · The idea

In a lift, a button marked with a floor number tells you where you will be after you press it. Now picture a lift whose buttons say "Yes", "Go" and "Proceed". The motor is the same. You would not know which one to press.

A **button** is a control that does something when pressed. Its words are a promise about what happens. A **label** is the name next to a field or a value, and says what belongs there.

On the planned screen Heronbill desk, the first draft of the form has two buttons:

```text
[ OK ]   [ No ]
```

No to what? OK with what? Each one needs the question above it to make sense, and somebody in a hurry may read only the buttons. The second draft:

```text
[ Save bill ]   [ Cancel ]
```

Three habits give you most of this:

1. **Start with a verb, then the thing.** "Add a bill", "Save bill", "Mark as paid". This is a common habit in interface writing, not a law. `Cancel` alone is widely understood.
2. **Say the same thing with the same words.** The program calls its command `add` and prints `B-113 added`. It calls the other `pay` and the state `paid`. If the button says "Mark as paid", the list says `paid`, not "settled".
3. **Do not promise more than happens.** A button called "Pay" suggests that money moves. In Heronbill, `pay` records that a customer has paid. No money is sent anywhere, so "Mark as paid" is the true label.

Field labels follow a similar rule with a noun instead of a verb. `Amt` saves three letters and costs a guess. `Amount (EUR)` says what goes in, and the currency is the one in `settings.txt`.

A good test is to read the button without anything around it. Imagine a person using a screen reader, software that reads the screen aloud, who moves from button to button. "Mark as paid" still means something. "OK" does not. If ten rows each have "Mark as paid", the button should also tell that person which bill it belongs to; how to do that is for whoever builds the screen.

## 2 · Why it matters

- **The button is where reading turns into doing.** Its words are the last ones a person sees before something happens.
- **A wrong promise causes real trouble.** Somebody who thinks "Pay" sends money may wait for a payment that never leaves.
- **One word per action saves explaining.** A help page can then say "press Mark as paid" and be exact.
- **Longer is often fine.** Two or three words that are clear beat one that is short. Check that they still fit when translated (Lesson [17.5](../m17-localization/17-5-screens-and-pictures-longer-words-right-to-left.md)).

## 3 · Try it

About fifteen minutes. You replace five labels from the first draft.

1. Open the Check it card after this one. Each row says where the label is and what it does. Read the second column first.
2. In your copy of the practice tool, run `node heronbill.mjs help`. Note the words it uses for adding and paying.
3. For each button, write a verb and the thing. For the button that closes the form, say that nothing is saved, or use `Cancel`.
4. For the field, write the whole word, and the currency if you like.
5. Read the last column alone, top to bottom. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 9.2`. It writes the same text to `~/writing-practice/9-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 9.2 ~/writing-practice/9-2.md`. It looks for a filled table, a verb and noun where they belong, and none of the old labels. It cannot tell whether your words read well to a person at the shop.

**What you should see:** (1) Five rows, all with an empty last column. Before you start, two of the seven points pass: the title, and "no label from the first draft", because the last column is empty. (2) The lines `add` and `pay`. The help describes `pay` as "mark a bill as paid". (3) and (4) The points pass one by one. (5) "7 of 7 points pass".

## 4 · On your own work

Open one screen or one set of commands you built. Allow twenty minutes.

- List each button or command and, next to it, what really happens when it runs.
- Where the word and the result differ, change the word, not the result.
- Where two words name one action, keep one.

Leave the names in your API as they are; changing those breaks other people's code.

## 5 · Check yourself

1. What should a button's words tell you? **What happens when you press it.**
2. Why is "Mark as paid" truer than "Pay" in Heronbill? **The program only records the payment; no money moves.**
3. What test shows a weak label quickly? **Read the button with nothing around it.**
4. Must every button start with a verb? **No. It is a common habit, and Cancel is widely understood.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), write the one word you use for each of your three main actions. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 2.4.6 Headings and Labels, asks that headings and labels describe topic or purpose.

The three habits are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Step into a lift. One button says three, and you know where you will be after you press it. Now imagine a lift where the buttons say yes, go and proceed. Same motor, same floors, and you have no idea which one to press.

A button's words are a promise about what happens. A label is the name beside a field, and says what belongs there.

On the planned screen for our framing shop, Heronbill desk, the form for a new bill first had two buttons. OK and no. No to what? To understand them you must read the question above, and somebody in a hurry goes straight to the buttons. So they become save bill and cancel.

The first habit is to start with a verb and then name the thing. Add a bill. Save bill. Mark as paid. It is a habit, not a law. Cancel on its own is understood by most people.

The second habit is to keep one word for one action. The program says added after you add a bill and paid after you pay one. So the screen says the same. If the button says paid, the list does not say settled.

The third habit is the one that catches people. Do not promise more than happens. A button that says pay sounds as if money will move. In Heronbill nothing moves. The program writes down that the customer has paid. So the honest button says mark as paid.

For fields, use the whole word. Not the three letters a m t, but amount, and the currency beside it, euros in this shop.

Here is a quick test. Read the button with nothing around it, the way somebody hears it when a screen reader moves from button to button. Mark as paid still tells you something. OK tells you nothing.

One trap. You may want every button to be one short word, because it looks tidy. Two or three clear words are often the better choice. Check that they fit on the screen, and keep in mind that other languages can need more room.

Now take the five labels from the first draft and fill in the new ones. Then open something you built, list what each button or command really does, and fix the words where they promise something else.

</details>
