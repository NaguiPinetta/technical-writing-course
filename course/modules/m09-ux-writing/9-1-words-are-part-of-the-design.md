# Lesson 9.1 · Words are part of the design

**Covers:** why the words on a screen are part of how it works; the places on a screen that need words; how to find words that the person already knows. **Does not cover:** button labels in detail (Lesson [9.2](9-2-buttons-and-labels-that-say-what-happens.md)), form fields (Lesson [9.3](9-3-forms-hints-examples-and-required-fields.md)), or one name for one thing across all your pages (Lesson [2.5](../m02-clear-sentences/2-5-one-name-for-one-thing.md)).

## 1 · The idea

You walk into a room and find five light switches in a row with nothing written on them. The switches work. You still press all five to find the one over the table.

A screen without clear words is that row of switches. **UX writing** is writing the words that are part of a product: titles, buttons, field labels, messages and emails. People read them while they are doing something, so they decide what the person does next.

Heronbill has only a command line today. In this module you work on a small screen that is **planned**, not built. We call it Heronbill desk. It has a list of bills, a form to add a bill and a button to mark a bill as paid. It is drawn here in text, because the words are the exercise. Here is a first draft:

```text
Heronbill desk (planned), first draft

Bills                                              [ Submit ]
ID      Cust.   Amt      Due          St.
B-104   C-04    210      2027-03-12   0        [ OK ]
```

Nothing is wrong with the layout. But `Submit` does not say what you send, `OK` does not say what will happen to the bill, and `C-04` is not what anybody at the shop calls Dora Novak. Compare:

```text
Heronbill desk (planned), second draft

Bills                                          [ Add a bill ]
Number   Customer     Amount (EUR)   Due date     Status
B-104    Dora Novak   210.00         2027-03-12   open    [ Mark as paid ]
```

The words did not come from imagination. `open`, `overdue` and `paid` are the three states the program itself prints when you run `bills`. The amount with two decimals and the date with the year first are how it shows them.

So before you write a new word, look for the one that exists: in the program, in the support requests, in what people at the shop say out loud.

Then read each place on the screen and ask what the person needs to know there:

- **Where am I?** The title.
- **What is this?** Column headings and field labels.
- **What can I do?** Buttons and links.
- **What happened?** Messages, after an action or instead of content.

How the form and its states should look is a separate subject, covered in the [design course](https://naguipinetta.github.io/design-course/).

## 2 · Why it matters

- **People act on words.** Somebody who reads `OK` next to a bill may press it to see the bill, and Heronbill's `pay` cannot be undone.
- **Words are cheap to change before the screen exists.** A drawing in text takes a minute to edit. A built screen has code, tests and pictures that follow each word.
- **A known word needs no help page.** `Dora Novak` needs no explanation. `C-04` needs one.
- **Screen and help page can match.** When the screen says `Status` and the help page says "state", the reader has to work out that they are the same thing.

## 3 · Try it

About ten minutes. You find words for five weak places.

1. Copy the practice tool with `node ~/technical-writing-course/practice/start.mjs heronbill`, go into the new folder and run `node heronbill.mjs bills`. Write down the words it uses for a bill's state.
2. Open the Check it card after this one and read the first draft of the screen. Cover the lines under it and guess what each button does.
3. Write one line for each of the five places. For a button, start with the verb and name the thing.
4. Read your five words to yourself as a person at the shop. Would they know each one without asking? Press Check.

**Check your work:** use the Check it card after this one. It looks for a small set of words. It cannot tell whether a person at the shop would understand them; only showing them can do that (Lesson [9.9](9-9-testing-words-with-real-users.md)).

**What you should see:** (1) The words `open`, `overdue` and `paid`. (2) At least one button you cannot guess. (3) Five lines, with a verb first for each button. (4) "5 of 5 right". If a line fails, the hint says what to look at.

## 4 · On your own work

Take one screen, command output or message of something you built. Give it twenty minutes.

- Copy every word on it into a list, one per line.
- Mark each word that comes from your code: an ID, a field name, a short form.
- Next to each marked word, write the word a user would say. Mark it guess (?) until you have heard them say it.

Leave the layout and the colours as they are.

## 5 · Check yourself

1. What is UX writing? **Writing the words that are part of a product, which people read while doing something.**
2. Why does `C-04` not work on the screen? **The people at the shop know the customer by name.**
3. Where do you look for a word first? **In the program, the support requests and what users say.**
4. Is Heronbill desk part of Heronbill today? **No. It is planned; Heronbill has a command line.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), list three words on your screen or output that a user would not say, and the word they would. Mark each one decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The design course linked in section 1 covers how forms and states look.

The four questions are a choice of this course. Heronbill desk is invented and planned only. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You walk into a room you do not know. By the door there are five light switches in a row, and nothing is written on any of them. All five work. And still you stand there pressing one after another until the lamp over the table comes on.

A screen with unclear words is that row of switches. The writing on buttons, fields and messages has a name, U X writing. It is read by people who are in the middle of doing something, so each word decides what they do next.

Heronbill, the billing program of our picture framing shop, has only a command line today. But there is a plan for a small screen called Heronbill desk. A list of bills, a form to add one, and a button to mark a bill as paid. It does not exist yet, and that is a good moment to work on its words.

In the first draft, the button above the list says submit. Submit what? Next to a bill there is a button that says OK. If I press it, will it open the bill? Will it mark it as paid? The customer column says C zero four. Nobody at the shop says C zero four. They say Dora Novak.

So we change the words. The button above the list says add a bill. The button next to the bill says mark as paid. The column shows the name.

Here is the move that makes this easier. Do not invent words first. Look for the ones that already exist. The program prints open, overdue and paid when you list the bills. Use those. The support mail shows what people ask. The shop has its own way of talking.

Then look at each place on the screen and ask what the person needs there. Where am I, what is this, what can I do, and what happened.

One trap. You built the thing, so every short form is clear to you. Read your screen as somebody who has never seen your code. Or better, show it to them.

And remember why this matters in Heronbill. Marking a bill as paid cannot be undone. A button that only says OK is a small word with a large result.

Now it is your turn. Open the first draft, find the five weak places, and write what each one should say. Then do the same with one screen or one command of your own, word by word.

</details>
