# Lesson 9.5 · Empty, loading and success messages

**Covers:** what to say when there is nothing to show, while the person waits, and after an action worked. **Does not cover:** error messages (Lesson [9.4](9-4-error-messages-that-help-people-recover.md)), messages that leave the screen such as email (Lesson [9.7](9-7-emails-and-notifications.md)), or how these states look (the design course linked in Lesson [9.1](9-1-words-are-part-of-the-design.md)).

## 1 · The idea

A shelf in a shop is empty. You cannot tell whether the bread is sold out, has not arrived yet, or is kept somewhere else. A card that says "Bread arrives at nine" answers you before you ask.

A screen has the same moments. Writers often call them **states**: what a screen shows when it has no content, when content is on its way, and when an action has worked.

Heronbill has one word for the first of these. On a fresh copy:

```text
$ node heronbill.mjs log
nothing
```

`bills` prints the same word when its list is empty. A programmer reads "the list is empty". A person at the shop may read "something is broken", or "my bills are gone". On the planned screen Heronbill desk, each state gets its own words.

**Empty.** Say what would be here, and how to add the first one.

```text
No bills yet. Choose "Add a bill" to create the first one.
```

An empty list can have another cause: a filter. If somebody shows only overdue bills and there are none, that is good news and needs other words: "No bill is overdue today." Do not offer "Add a bill" there.

**Loading.** Name what is coming: "Loading bills". If the wait is very short, show nothing; a message that flashes by is read by nobody. If it can be long, say so, but only if you know it. Do not write "This will take a few seconds" about something you have not timed.

**Success.** Say what was done, to which thing, so that it can be found again. The program already does a small version of this:

```text
B-113 added
```

On the screen: "Bill B-113 added for Ana Lima, 40.00 EUR." The number, name and amount let the person see at once if they chose the wrong customer. That matters in Heronbill, where no command corrects or deletes a bill.

Compare "Success! Your request was processed". It is cheerful, and it does not say which request.

## 2 · Why it matters

- **Silence looks like failure.** A person who sees nothing after pressing a button may press it again, and `add` would create a second bill.
- **An empty screen is often the first screen.** It is where a new user learns what the product holds.
- **Good news and no data are different.** "Nothing" for both hides which one it is.
- **A clear confirmation catches mistakes early**, while the person still remembers what they meant.

## 3 · Try it

About fifteen minutes. You write four states.

1. In your copy of Heronbill, run `node heronbill.mjs log` before doing anything else. If you have already added bills, make a second copy with `PRACTICE_ROOT=~/second node ~/technical-writing-course/practice/start.mjs heronbill`, or read the output above.
2. Run `node heronbill.mjs add --customer C-01 --amount 40 --due 2027-04-12`. Note what it says.
3. Open the Check it card after this one. Write "No bills yet" as two short sentences: what is missing and how to add one.
4. Write the loading line. Then write the line after adding bill B-113, with number, name and amount.
5. Write the line for an empty list of overdue bills. Press Check.

**Check your work:** use the Check it card after this one. It looks for the action, the thing loading, the three facts about the new bill and what was searched. It cannot tell whether the tone fits the moment.

**What you should see:** (1) The word "nothing". (2) "B-113 added" on a fresh copy; a later number if you have added bills before. (3) to (5) Each line is accepted on its own, and at the end "4 of 4 parts are ready".

## 4 · On your own work

Open something you built with no data in it. Allow twenty minutes.

- Visit each list and each search with nothing to show. Write down what appears.
- Run one action that changes something. Note whether you can tell that it worked, and on what.
- Rewrite the weakest of these.

Leave the loading lines that pass too quickly to read.

## 5 · Check yourself

1. What does an empty state say? **What would be here and how to get the first one.**
2. Why do an empty list and a filtered list need different words? **One has no data; the other has found no match, which may be good news.**
3. What belongs in a success message? **What was done and to which thing.**
4. When should you promise a waiting time? **Only when you have measured it.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), write the words for the emptiest screen or output you have. Mark them decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 4.1.3 Status Messages, asks that status messages can be announced by assistive technology without moving focus. This is work for whoever builds the screen.

The advice for the three states is a common habit. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You go to the bakery shelf and it is empty. Sold out? Not baked yet? Moved to the front? You stand there guessing. One small card, bread arrives at nine, and you know whether to wait.

Screens have the same quiet moments. There is nothing to show. Something is on its way. Or something just worked. Each moment needs its own few words.

Heronbill has one word for an empty list. Ask it for its log on a fresh copy and it answers, nothing. The list of bills says the same when it is empty. The programmer knows what that means. Somebody at the framing shop might think that the program broke, or that the bills are gone.

On the planned screen, an empty list says, no bills yet, choose add a bill to create the first one. What would be here, and how to get it.

Be careful with a second kind of empty. Someone asks to see only the overdue bills, and there are none. That is good news. Say no bill is overdue today, and do not offer to add one.

While the list loads, name what is coming. Loading bills. Do not promise a few seconds unless you have timed it.

After an action, say what was done and to what. The program already prints the bill number and the word added. The screen can say the number, the customer and the amount. Then a wrong customer is noticed right away, while the person still remembers what they meant to do. This helps in Heronbill, because no command corrects or deletes a bill.

Two things go wrong here: silence, and a cheerful success with no content. If nothing visible happens, people press the button again, and now there are two bills. If the screen says your request was processed, they still do not know which one.

So write four lines. Nothing yet, loading, added, and nothing overdue. Then open something of your own with no data in it and visit every empty corner. You will probably find a blank space or one lonely word. Give it a sentence.

</details>
