# Lesson 17.4 · Dates, numbers, money, names and units

**Covers:** how the same date and number are written in different places; what to keep fixed for a program and what to adapt for a reader; names and units. **Does not cover:** form hints in a screen (Lesson [9.3](../m09-ux-writing/9-3-forms-hints-examples-and-required-fields.md)), or choosing terms (Lesson [17.3](17-3-a-glossary-and-what-never-gets-translated.md)).

## 1 · The idea

Two friends agree to meet "on 10/03". One turns up in March. The other waits for October. Both read the note correctly, each by their own habit.

In Brazil, **10/03/2027** is 10 March 2027. In the United States, the same text is read as 3 October. And the amount **1.250,00** is one thousand two hundred and fifty in Brazil, where the dot separates thousands and the comma stands before the cents.

Heronbill accepts neither. It accepts a date as `2027-03-10`, year, month, day, and an amount as `1250.00`, with a dot before the cents and nothing for thousands. In your own copy:

```
$ node heronbill.mjs add --customer C-01 --amount 1.250,00 --due 2027-03-10
Error E12: Invalid amount
$ node heronbill.mjs add --customer C-01 --amount 1250.00 --due 10/03/2027
Error E14: Invalid date
```

Both errors are loud. The next case is quiet:

```
$ node heronbill.mjs add --customer C-01 --amount 1.250 --due 2027-03-10
B-113 added
```

A Brazilian who types `1.250` for twelve hundred and fifty creates a bill of **1.25 euros**. The program did what its rules say. A page for this reader has to warn them, because nothing else will.

The rule for a writer: **keep what the program reads, adapt what the reader reads.** In the text you can write 10/03/2027 and 1.250,00. In the command you write `2027-03-10` and `1250.00`, and say that they are the same date and amount.

Where do the local forms come from? **Unicode CLDR**, short for Common Locale Data & Rules, records how each locale writes dates, numbers and currencies. Many programs read it through their language libraries. Asked for `pt-BR`, such a library gives `10/03/2027`, `10 de março de 2027` and `€ 1.250,00`.

Three more things:

- **Money keeps its currency.** A bill in euros stays in euros. Writing it as `€ 1.250,00` changes the look. Converting it to reais would change the bill.
- **Names stay as the person writes them.** Elif Kaya is not turned into another name, and you should not assume which part comes first or that everybody has two.
- **Units need a decision.** Heronbill counts days, which travel well. A length in inches in a framing shop would not: give the unit the reader uses, and say whether it is rounded.

## 2 · Why it matters

- **A wrong date looks right.** 10/03 is a real date in both readings, so nothing warns anybody.
- **A quiet number error costs money.** A bill of 1.25 goes out instead of 1250.00, and somebody has to notice.
- **Support already saw it.** S-02 asked about the date and S-09 about `1.250,00`. Both were in the first six weeks of the records.
- **Examples teach formats.** A reader copies the shape of your example.

## 3 · Try it

About twenty minutes. You repair a note for a Brazilian reader whose command fails. Portuguese lines have their English meaning beside them.

1. Open the Check it card after this one and read the note.
2. Run its command in your copy. Read the error.
3. Repair the amount. Try again. Repair the date. Try again.
4. Run `add` with `--amount 1.250`, then `node heronbill.mjs bills`. Write down what the new bill shows.
5. Explain the date and the amount, keeping 10/03/2027 and 1.250,00 next to the forms to type.
6. Add the warning about `1.250`. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 17.4`. It writes the same text to `~/writing-practice/17-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 17.4 ~/writing-practice/17-4.md`. To try your command on a fresh copy, run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/17-4.md`. The check cannot tell whether your Portuguese is natural.

**What you should see:** (1) The note, in two languages. (2) and (3) First `Error E12: Invalid amount`; with the amount repaired, `Error E14: Invalid date`. (4) The new bill shows `1.25 EUR`. (5) and (6) "7 of 7 points pass". The note as you find it passes two points: the title and the reader's date.

## 4 · On your own work

Give it twenty minutes.

- Find every date and number in one page of yours. Mark which ones a reader types and which ones they read.
- Try your program with `1.250`, `1,250` and `10/03/2027`. Write down what each does.
- Where it accepts something silently, add a warning and report it to whoever owns the code.
- Do not convert any currency in a text.

## 5 · Check yourself

1. What is 10/03/2027 to a reader in Brazil? **10 March 2027.**
2. How does Heronbill want that date and the amount 1.250,00? **2027-03-10 and 1250.00.**
3. What does `--amount 1.250` create? **A bill of 1.25, without any warning.**
4. What is Unicode CLDR? **A public collection of how each locale writes dates, numbers and money.**
5. Should a translated page convert euros to reais? **No, that would change the bill.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write how your program wants dates and numbers, and one input it accepts that a reader might not mean. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Unicode CLDR (Common Locale Data & Rules, earlier Common Locale Data Repository), maintained by the Unicode Consortium.
- ISO 8601 is the international standard behind the year-month-day form.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Two friends agree to meet on ten slash three. One shows up in March. The other is still waiting for October. Neither made a mistake. Each read the note in the way they learned.

For a reader in Brazil, ten slash zero three slash twenty twenty-seven is the tenth of March. And an amount written with a dot after the first digit and a comma before the last two is one thousand two hundred and fifty. The dot marks thousands, the comma marks cents.

Heronbill accepts neither. It wants the year first, then the month, then the day, with hyphens. It wants a dot before the cents and nothing between the thousands. Type the Brazilian amount and it answers, invalid amount. Type the Brazilian date and it answers, invalid date. Those are good failures. You see them.

Now type one point two five zero, meaning twelve hundred and fifty. The program says bill added. And the bill is for one euro and twenty five cents. No error, no warning. It did exactly what its rules say. Only your page can save this reader.

So here is the rule. Keep what the program reads, adapt what the reader reads. In your sentences, use the forms your reader knows. In the command, use the forms the program accepts. And put the two side by side, so the reader sees that they mean the same.

Where do you learn how a place writes things? There is a public collection called Unicode C L D R, short for common locale data and rules. It records dates, numbers and money for each locale, and many programming libraries use it. Do not trust your memory for a language you do not use.

Three more points. Money keeps its currency. A bill in euros stays in euros, even if you write it the Brazilian way. Changing it to reais would change the bill. Names stay as people write them, and you cannot assume which part comes first. And units need a decision: days travel well, inches do not.

Look hard at the example in your own page. People copy its shape. If your example amount could be read two ways, somebody will read it the other way.

Now try your own program with a few local forms. See which ones it refuses and which ones it swallows. The swallowed ones are the ones to write about, and to report.

</details>
