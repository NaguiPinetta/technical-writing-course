# Lesson 6.5 · Interfaces and data in a spec

**Covers:** the command and what it prints; the stored fields with an example before and after; what happens to old values. **Does not cover:** designing an API (the course [API design](https://naguipinetta.github.io/api-design-course/)) or writing API reference pages (Module [11](../m11-api-documents/README.md)).

## 1 · The idea

At a hotel desk you fill in a card: name, date of arrival, number of nights. The card leaves little to guess. A note saying "tell us about your stay" would bring back a different thing from every guest.

An **interface** is where one thing meets another: a command a person types, a call a program makes, a file another tool reads. A spec writes down the interface and the data exactly, because other people and programs will depend on them.

For the planned `unpay` command, which no version has, the interface is this:

```
node heronbill.mjs unpay B-105

prints:  B-105 unpaid, was paid 2027-03-10
errors:  E21: No such bill
         E34: Not paid          (new code, planned)
```

Every error makes the command end with exit code 1, as errors do today.

The data is one bill in `data/bills.json`:

| Field | Form | What `unpay` does |
|---|---|---|
| `id` | text such as `B-105` | Reads it to find the bill |
| `customer` | text such as `C-05` | Nothing |
| `amount` | number | Nothing |
| `due` | date, `YYYY-MM-DD` | Nothing; it decides open or overdue |
| `paid` | date, absent until paid | Removes the field |
| `reminded` | date, absent until reminded | Nothing; it stays |

Before and after:

```json
{ "id": "B-105", "customer": "C-05", "amount": 95.25,
  "due": "2027-03-11", "paid": "2027-03-10" }
```

```json
{ "id": "B-105", "customer": "C-05", "amount": 95.25,
  "due": "2027-03-11" }
```

`paid` is removed, not set to `false` or `""`. Today an unpaid bill has no such field, and the undo should leave a bill that looks like any other.

Removing a date loses information. So the spec says where it goes: into the log, as `2027-03-10 B-105 unpaid, was paid 2027-03-10`. That matters because `bill B-105` does not show the payment date at all. It shows a status. The log is where Ines can find when a payment was entered.

`status` is not in the table, because it is not stored. Heronbill works it out each time from `paid`, `due` and today's date.

## 2 · Why it matters

- **"Undo" hides choices.** Delete the field, empty it, or add a cancelled mark: three different files.
- **An example settles questions a list leaves open.** Is the date text? The example shows that it is.
- **Others read the data.** The API gives a bill with `status` and `reminded`. A new field or value could surprise a program.
- **The old value needs a home or a decision.** "We lose it" is allowed, when somebody has said yes to it.

## 3 · Try it

About twenty minutes. You write the data part for another planned change, the late notice: one email for each overdue bill. Heronbill has to remember that it was sent.

1. Make a fresh copy of Heronbill: rename the old folder if you have one, then run `node ~/technical-writing-course/practice/start.mjs heronbill`. Set `REMIND_DAYS=3`, run `node heronbill.mjs remind`, then open `data/bills.json` and find B-105. This is how the program remembers a reminder.
2. Run `node heronbill.mjs log` and find the line for B-105.
3. Open the Check it card. Decide how a bill shows that a late notice went out, and choose a name for the new field. Why would it not be enough to write a new date into `reminded`?
4. Make a table with the columns "Field", "Form" and "What the late notice does".
5. Add two JSON blocks, B-107 before and after its notice.
6. Say what it means when the new field is missing, what happens to `reminded`, and write one line for the log. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 6.5`. It writes the same text to `~/writing-practice/6-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 6.5 ~/writing-practice/6-5.md`. It looks for the table, two JSON blocks, a new field, `reminded` and the log line. It does not check that your JSON is valid, and it accepts any name for the field.

**What you should see:** (1) A bill whose last line is `"reminded": "2027-03-10"`. (2) `2027-03-10 B-105 reminded Elif Kaya`. (3) One date cannot say when two different emails were sent. (4) to (6) At the start two of the eight points pass. With the data part complete, all eight pass.

## 4 · On your own work

Take one change of yours that writes data. Give it twenty minutes.

- Write one real record before and after, with invented personal details.
- For each field that changes, say what the old value becomes.
- Name who else reads this data.
- If you cannot name them, write that as an open question.

## 5 · Check yourself

1. What is an interface? **A place where one thing meets another, such as a command or a file.**
2. What happens to `paid` in the plan? **The field is removed.**
3. Where does the old date go? **Into the log line.**
4. Why is `status` not stored? **The program works it out from the other fields and the date.**
5. Why show an example as well as a table? **It settles the form of the values.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), write which data your next change touches and what happens to old values. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- JSON is defined by RFC 8259. The date form `YYYY-MM-DD` is one of the forms in ISO 8601.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

At a hotel desk you fill in a small card. Name, day of arrival, number of nights. There is little to guess. Now imagine a sheet that only says, tell us about your stay. Every guest would hand back something different.

A spec has to be the card. Where one thing meets another, a command, a file, a call from another program, write it exactly. People and programs will depend on it.

In our framing shop we plan a command that removes a payment. It is not built. The interface is short. You type unpay and the bill number. It prints the number, the word unpaid and the old payment date. A number that does not exist gives the usual error. A bill that is not paid gives a new one.

Then the data. A bill is stored with its number, customer, amount and due date. After payment it also has a paid date, and after a reminder a reminded date.

What does the undo do? It removes the paid field. It does not set it to empty or to false. A bill that was never paid has no such field, and the undone bill should look the same. The reminder date stays, because that email really went out.

Show one bill before and one after. Two small blocks answer questions that a paragraph leaves open.

Now the question that is easy to skip. What about the date you removed? In this plan it goes into the log. That matters, because looking at a bill in Heronbill shows its status and not the day it was paid. The log is the only command that shows that day.

And the status itself is not stored anywhere. The program works it out each time from the paid date, the due date and today. So there is nothing to update.

Be careful with the word undo. It sounds complete, and it leaves the builder to choose between deleting, emptying and marking.

Take a change of yours that writes data. Copy one record with invented details, write it before and after, and say where every old value goes.

</details>
