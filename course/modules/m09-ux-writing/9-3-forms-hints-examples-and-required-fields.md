# Lesson 9.3 · Forms: hints, examples and required fields

**Covers:** the label, hint and example around each field; saying which fields are required; putting the program's rules on the screen before the person types. **Does not cover:** the message when a value is refused (Lesson [9.4](9-4-error-messages-that-help-people-recover.md)), date and number formats in other countries (Lesson [17.4](../m17-localization/17-4-dates-numbers-money-names-and-units.md)), or how a form looks (the design course linked in Lesson [9.1](9-1-words-are-part-of-the-design.md)).

## 1 · The idea

At a parcel counter you get a paper form. One box says "Weight". Kilos or grams? You guess, you hand it over, and it comes back to you. A small "in kg, for example 2.5" under the box would have saved the trip.

A **hint** is a short line by a field that says what to put there before the person types. An **example** is one value that works.

The planned screen Heronbill desk has a form with three fields. They match what the command needs:

```text
node heronbill.mjs add --customer <id> --amount <n> --due <yyyy-mm-dd>
```

The first draft of the form copies the code:

```text
Cust_ID  [        ]
Amt      [        ]
Due      [        ]
```

A person at the shop does not know that Ana Lima is `C-01`, whether to write `1.250,00` or `1250.00`, or which order the date takes. The program checks all three, but only afterwards, and it stops at the first one it refuses. In the support requests, the shop asks about `E14` for the date `12/02/2027` and about `E12` for `1.250,00`.

The second draft puts the rules on the screen:

```text
Customer      [ choose by name      v ]
Amount (EUR)  [               ]  For example 95.25. Dot for cents.
                                 Nothing between thousands: 1250.00
Due date      [               ]  Year-month-day, for example 2027-04-12
All three fields are required.
```

The hint about thousands is worth a closer look. In a copy of Heronbill, `--amount 1.250` is accepted and saved as `1.25 EUR`, with no warning. Somebody who means one thousand two hundred and fifty gets a bill for one euro and a quarter. `--amount 1,5` is refused. A screen should warn about this, and the programmer should hear about it too.

For **required fields**, say which they are before the person presses the button. If all are required, one sentence does it. If only one is optional, mark that one "optional". This is a common habit. A red star with no explanation leaves the reader to guess.

Keep the hint outside the field. Grey text inside an empty field, often called a placeholder, disappears when the person starts to type, which is when they need it.

## 2 · Why it matters

- **Each refusal costs another attempt.** A hint that is read in time saves it.
- **Some wrong values are accepted.** A program that takes `1.250` as `1.25` gives no second chance at all.
- **The person cannot see your code.** `C-01` exists in the data; the name is what they have in their head.
- **A wrong hint is worse than none.** If the program changes and the hint does not, people type exactly what fails.

## 3 · Try it

About fifteen minutes. You write the words of the form.

1. In your copy of the practice tool, run `node heronbill.mjs add --customer C-01 --amount 1,5 --due 2027-04-12`. Read the answer.
2. Run it again with `--amount 1.250`, then run `node heronbill.mjs bills`. Look at the last line.
3. Open the Check it card after this one. Write a label for each field in the words of the shop. For the customer, say that the person chooses by name.
4. Write a hint for the amount with an example and a warning about separators, and a hint for the date with an example.
5. Fill the required column and write one sentence under or above the table. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 9.3`. It writes the same text to `~/writing-practice/9-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 9.3 ~/writing-practice/9-3.md`. It looks for the parts and the examples. It cannot tell whether your example is a value the program accepts, so try each one with `add`.

**What you should see:** (1) `Error E12: Invalid amount`. (2) A new bill with `1.25 EUR`. (3) to (5) The points pass one by one. Before you start, one of the eight points passes, the title. When you finish, "8 of 8 points pass".

## 4 · On your own work

Pick one form, command or configuration file that people fill in. Allow twenty minutes.

- Try three wrong values yourself: a different separator, a different date order, an empty value.
- Note what is refused and what is accepted and changed.
- Write one hint with an example for the field that went worst.

Leave fields that nobody gets wrong without a hint. A hint on each one is noise.

## 5 · Check yourself

1. When is a hint read? **Before the person types.**
2. Why not put the hint inside the empty field? **It disappears when the person starts to type.**
3. What happens with `--amount 1.250` in Heronbill? **It is accepted and saved as 1.25.**
4. If only one field is optional, what do you mark? **That one, as optional.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), write one field people get wrong, the value they typed and the hint you will add. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 3.3.2 Labels or Instructions, asks for labels or instructions where content requires input.

The advice on placeholders and optional fields is a common habit. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are at a parcel counter with a paper form. One box says weight. Kilos or grams? You guess, you hand it in, and it comes straight back. A few words under the box, in kilos, for example two point five, would have saved you the walk.

Those few words are a hint. A hint says what to put in a field before the person types, and an example shows one value that works.

The planned screen for our framing shop has a form to add a bill. Customer, amount and due date. The first draft copies the names from the code. The customer field asks for an I D. But nobody at the shop knows that Ana Lima is C zero one. So the form lets them choose by name.

The date is next. The program wants year, then month, then day. In the support mail somebody typed it the other way round and got error E fourteen. So the hint shows one real date in the right order.

And the amount. The program wants a dot before the cents and nothing between the thousands. Try this in your own copy, because it is surprising. Type one comma five and the program refuses. Type one dot two five zero, meaning one thousand two hundred and fifty, and it accepts it. It saves one euro and twenty five cents. No warning at all. So the hint must say it, and the person who builds the program should hear about it.

Then say which fields are required. Here all three are, and one sentence covers it. If only one were optional, you would mark that one. A red star with no explanation makes people guess.

One trap. It is tempting to put the hint inside the empty box as grey text. It looks clean, and it is gone as soon as somebody starts typing, which is when they need it. Keep the hint beside or under the field.

Do not add a hint to every box. Add one where people go wrong.

Now write the label and the hint for the three fields, and try each example with the program. Then take one form or settings file of your own, type wrong values into it on purpose, and see what it lets through.

</details>
