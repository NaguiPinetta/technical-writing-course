# Lesson 1.5 · One page, one goal

**Covers:** why a page serves one goal; how to spot a page with several; where the rest goes. **Does not cover:** writing the steps in full (Lesson [7.4](../m07-guides-and-tutorials/7-4-steps-that-work.md)), or deciding when to split a long page or join short ones (Lesson [3.6](../m03-structure/3-6-splitting-and-joining-pages.md)).

## 1 · The idea

Every home has a drawer with batteries, takeaway menus, a spare key and a dead phone. Everything in it is useful to somebody. Finding the key means going through all of it.

Pages turn into that drawer. Somebody knows one more thing about the subject, and the nearest page takes it in.

Here is a draft in the style of the Heronbill documents:

```
# Bills and reminders

Heronbill uses plain files, so that a backup is one folder. You can
add a bill with the add command, mark it as paid with pay, and send
reminders with remind once REMIND_DAYS is set. The API returns at
most 50 bills at a time.
```

Count the goals: understand backups, add a bill, record a payment, send reminders, use the API. Each of the five gets half a sentence or so, and none gets enough to be done. The person who wants to add a bill learns that there is a command called `add`, and nothing about what to type.

The rule of this course: a page has one **goal**, and you can write it as the title. "Add a bill" is a goal. "Bills and reminders" is a subject. A subject can take in anything that touches it, so nothing is ever out of place under it.

To repair a page:

1. Choose the goal. Ask which reader opens this page most.
2. Keep what that reader needs, and complete it: the command, the values, the sign that it worked.
3. Move each other thing to its page. If the page does not exist yet, list it.
4. Link to the next goal at the end.

For our page, the goal is adding a bill. The command becomes exact:

```
node heronbill.mjs add --customer C-01 --amount 85.50 --due 2027-04-12
```

Heronbill answers with a line such as `B-113 added`. Payments, reminders, files and the API leave the page.

One goal is not the same as one fact or a short page. A tutorial with twelve steps still has one goal. A reference page has one too: look something up in this list. And a front page, such as a README, has the goal of sending each reader on.

## 2 · Why it matters

- **The title can tell the truth.** A reader decides from "Add a bill" in one glance.
- **The page can be complete.** With one goal, there is room for the values and the check.
- **Changes have one home.** When the API limit changed from 100 to 50, one page should have needed an edit.
- **Search results fit.** Somebody who searches for adding a bill lands on a page about that.

## 3 · Try it

About fifteen minutes. You turn the crowded draft into a page that adds a bill.

1. Open the Check it card after this one. Write down each goal you find in the draft.
2. In your copy of Heronbill, run `node heronbill.mjs help`. Then try adding a bill. Customers have the codes C-01 to C-06, the amount takes a point, and the date is year, month, day.
3. Write a title that says what the reader does.
4. Write two to six numbered steps, with the whole command in a code block and what it prints.
5. Remove everything about other goals. End with a link to one of them, with a text that says where it leads. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 1.5`. It writes the same text to `~/writing-practice/1-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 1.5 ~/writing-practice/1-5.md`. To try your command on a fresh copy, run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/1-5.md`. The card cannot tell whether your link is the one your reader needs next.

**What you should see:** (1) About five goals. Before you change anything, two of the nine points pass: there is one title, and the point about link text passes because the draft has no link to judge. (2) A line such as `B-113 added`. A comma in the amount gives "Error E12: Invalid amount". (3) to (5) The points pass one by one.

Your copy now holds one bill more than the shop's twelve. To go back to the start, delete the folder `data` in your copy; the next command makes a new one.

## 4 · On your own work

Find the page of yours that grew the most. Give it twenty minutes.

- Write the goals it serves, one per line.
- Choose one and put it in the title.
- Move one other goal out, to a new page or a list of pages to write.
- Link to it. Do not delete the moved text until it has a home.

## 5 · Check yourself

1. How do you write a page's goal? **As a title that says what the reader does.**
2. Why is "Bills and reminders" a weak title? **It is a subject, so anything fits under it.**
3. Does one goal mean a short page? **No, a long tutorial can have one goal.**
4. What happens to text that does not serve the goal? **It moves to its own page, linked from here.**

## 6 · Writing note

In section 1 of your [writing record](../../kit/writing-record.md), write one page that has more than one goal, and the goal it will keep. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [0.3](../m00-start-here/0-3-the-four-kinds-of-page-tutorial-guide-reference-explanation.md), on the four kinds of page.

One goal per page, written as the title, is a habit this course recommends, not a standard. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You know the drawer. Batteries, menus from three restaurants, a spare key, an old phone. Each thing is there for a reason. And when you need the key, you go through all of it.

Pages become that drawer. Somebody learns one more thing about a subject, and the nearest page takes it in.

Here is a page in the style of our billing program, Heronbill. In one paragraph it says that the data is in plain files, that you can add a bill, mark it paid and send reminders, and that the programming interface returns at most fifty bills. That is five goals. The person who came to add a bill learns that a command exists, and not what to type.

So give each page one goal, and write it as the title. Add a bill is a goal. Bills and reminders is a subject, and under a subject nothing is ever out of place.

Then repair in order. Choose the goal. Complete it, with the real command, the values it accepts, and the line that shows it worked. In Heronbill that line says that a bill with a new number was added. Move everything else to its own page, and link to the next step.

But one goal does not mean one short page. A tutorial with many steps still has one goal. Do not chop a path into crumbs to make pages small.

Notice what the repair buys you. The title can now say exactly what the page does, so a reader decides in one glance. And when the command changes, you know which single page to open. On a crowded page, a change hides in the middle of a paragraph, and it stays wrong for a long time.

And do not throw text away because it does not fit here. Put it where it belongs, or list it as a page to write.

Now find your own most crowded page. Write its goals, one per line. Pick one for the title and move one other out. Then note in your writing record which page you changed and what it keeps.

</details>
