# Lesson 17.3 · A glossary, and what never gets translated

**Covers:** what a translation glossary holds; how to choose between two words and record why; the list of things that are copied unchanged. **Does not cover:** one name for one thing inside English (Lesson [2.5](../m02-clear-sentences/2-5-one-name-for-one-thing.md)), or checking a translation (Lesson [17.6](17-6-ai-translation-checked-by-someone-who-speaks-the-language.md)).

## 1 · The idea

You are moving house. Two people pack. One writes "kitchen" on a box, the other writes "cooking things", and in the new flat you open both to find the one pan. A label list, agreed before packing, would have saved the search.

A **translation glossary** is that list: each important term in English, the one word you use for it in the other language, and a note. A **do-not-translate list** holds what is copied letter for letter.

The hard term at the shop is "bill". Brazilian Portuguese has two candidates.

| Word | What it usually means (in English) | What a customer may hear |
|---|---|---|
| conta | a bill to pay; also an account | "here is your bill" |
| cobrança | a charge; the act of asking for payment | "we are asking you for money", often money that is late |

**This course chooses `conta`.** The reason: it is the everyday word for an amount a person has to pay, as in *conta de luz* (electricity bill). *Cobrança* leans towards chasing payment, and the `remind` command does not chase: it writes to people before the due date and skips bills that are overdue. The price of the choice: *conta* also means "account". Heronbill has no accounts, so nothing clashes today. Write that down too, so that a later feature reopens the question.

Another team could choose *cobrança* and be right about their readers. What would be wrong is to use both.

A small glossary for the shop:

| English | Portuguese | Note |
|---|---|---|
| bill | conta | the amount a customer has to pay |
| reminder | lembrete | one email for each bill |
| due date | data de vencimento | |
| overdue | vencida | past the due date |
| customer | cliente | |

Some things are names the program reads, or labels a reader has to find again:

- `REMIND_DAYS`, a setting. A translated name is ignored.
- `remind` and `--dry-run`, a command and an option.
- `settings.txt`, a file.
- B-104 and E33, a bill number and an error code.
- Heronbill, a product name.

When the program prints English, quote it in English and add the meaning. On a Portuguese page: `B-104 skipped: no address` (a conta B-104 foi ignorada porque o cliente não tem e-mail cadastrado, meaning "bill B-104 was skipped because the customer has no email address saved"). The reader finds the line on their screen and still understands it.

## 2 · Why it matters

- **Two words look like two things.** A reader who sees *conta* on one page and *fatura* (an invoice or a card statement) on the next wonders whether they owe two things.
- **A translated name breaks the step.** `DIAS_DE_LEMBRETE` in `settings.txt` does nothing, and no error says so.
- **A tool can be given the list.** A translator, a person or an AI, can only follow a glossary they were given. You can then check each term against it.
- **The reason survives the person.** The next writer finds out why it is conta without asking you.

## 3 · Try it

About fifteen minutes. You write the glossary and the do-not-translate list, and you decide about "bill".

1. Open the Check it card after this one. Open "What you work from" on the card and read the word list.
2. Fill a table with the columns English, Portuguese and Note for five terms: bill, reminder, due date, overdue and customer.
3. Choose `conta` or `cobrança` for bill. One word in the cell.
4. Under "Why this word for bill", name both words and give your reason with "because". Say what your choice costs.
5. Under "Do not translate", list the setting name, the command, a bill number and anything else the reader types or compares.
6. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 17.3`. It writes the same text to `~/writing-practice/17-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 17.3 ~/writing-practice/17-3.md`. It accepts either word for bill if you give a reason. It cannot judge whether your Portuguese notes are natural; a speaker can.

**What you should see:** (1) Seven words with their meanings. (2) to (5) The points pass one by one. (6) "7 of 7 points pass". Before you start, one point passes, the title.

## 4 · On your own work

Give it twenty minutes, with one product of yours.

- List the ten words your readers meet most. Look in your screens and your support mail.
- For each, write one translation, or one English definition if you have no second language yet.
- List every name the program reads: settings, commands, fields, codes.
- Leave doubtful words marked "open" with the name of a speaker to ask. Do not take a word from a dictionary without that check.

## 5 · Check yourself

1. What are the two lists of this lesson? **The glossary and the do-not-translate list.**
2. Which word does this course use for bill, and why? **Conta, the everyday word for an amount to pay; cobrança suggests chasing late money.**
3. What does that choice cost? **Conta also means account.**
4. How do you quote a line the program prints? **In English, with its meaning after it.**
5. Why is `REMIND_DAYS` never translated? **The program reads that exact name.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write one term where two translations compete, your choice and the reason. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The kit page [translation glossary](../../kit/translation-glossary.md) is a template to copy.

The choice of conta is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are moving house with a friend. You write kitchen on a box. Your friend writes cooking things on another. In the new flat you open five boxes to find one pan. A short list of labels, agreed before you packed, would have saved that hour.

Translators need the same list. It is called a glossary. Each important English term, the one word you use for it in the other language, and a note. Next to it sits a second list, of things that nobody translates.

At our framing shop, the hard word is bill. In Brazilian Portuguese there are two candidates. Conta is the everyday word, the one for your electricity bill. It also means account. Cobrança is a charge, or the act of asking for payment, and it often sounds like money that is late.

We choose conta. The reason is that the remind command does not chase. It writes to people before the due date and skips the late bills. A customer should read here is your bill, not we are coming for our money.

And we write down the price. Conta also means account. Today there are no accounts in Heronbill, so nothing clashes. If somebody adds them, the glossary says to look again. That note is what turns a taste into a decision.

Now the second list. The setting remind days. The remind command. The name of the settings file. Bill numbers and error codes. The product name. The program reads some of these and the reader compares others with the screen. If a translator turns remind days into Portuguese words, the program ignores the line and says nothing about it. The reader thinks reminders are on. They are not.

What about the messages the program prints? Quote them as the screen shows them, in English, and add the meaning after them in the reader's language. Then the reader can find the line and understand it.

It feels safe to write both words for bill, to please everybody. Don't. Two words look like two things, and a reader will wonder what the difference is.

So take your own product. Write down the ten words your readers meet most, and every name the program reads. Choose one word for each, or mark it open and name a person who speaks the language. A dictionary does not know your readers. That person does.

</details>
