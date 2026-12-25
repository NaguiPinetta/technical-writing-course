# Lesson 17.1 · Translate, localize or leave it: deciding what is worth it

**Covers:** the difference between translating, localizing and leaving a text in one language; four questions for deciding; which parts of a product a writer cannot translate alone. **Does not cover:** preparing English for translation (Lesson [17.2](17-2-writing-text-that-translates-well.md)), or dates and money (Lesson [17.4](17-4-dates-numbers-money-names-and-units.md)).

## 1 · The idea

A restaurant near a harbour gets visitors from abroad. The owner puts the menu into a second language. The list on the kitchen wall that says when the fish arrives stays as it is, because no guest reads it. And the line "ask about grandmother's soup" is rewritten, because word for word it would puzzle people.

Those are the three choices you have for every text.

- To **translate** is to say the same content in another language. The facts and the order stay.
- To **localize** is to adapt a text to a place and its people. The language changes, and so may dates, money, examples, pictures and jokes. A **locale** is the name for such a setting, a language plus a region: `pt-BR` is Portuguese as used in Brazil.
- To **leave** a text is to decide that it stays as it is, on purpose.

Alder Frame Shop now has this wish in `sources/wish-list.md`: "Customers in Brazil should get it in Portuguese." The shop also has a page in Portuguese about reminders, in `docs/pt-BR/`. So there are two different readers: a person in the shop who follows instructions, and a customer who receives an email.

The guide about reminders can be translated. The person in the shop types the same command and sees the same result.

The email is another matter. Here is one the program writes:

```
Subject: Bill B-105

Hello Elif Kaya,

Your bill B-105 over 95.25 EUR is due on 2027-03-11.
```

For a reader in Brazil, this needs Portuguese words, a date in the order they use and an amount with a comma. That is localizing. And there is a catch: these words are written inside `heronbill.mjs`, and the program has no setting for a language. A writer cannot change them in a document. What the writer can do is write the request for that change and say, on the help page, that the email is in English today.

Four questions decide each case:

1. **Who reads it, and in which language can they act?** Count real readers, such as the people in the support inbox.
2. **What happens if they misunderstand?** A wrong payment date costs more than a clumsy sentence in a blog post.
3. **How often does it change?** Each change must be made again in every language.
4. **Who will keep it right?** If nobody can read the Portuguese page next month, it will drift.

## 2 · Why it matters

- **A translation is a promise to maintain.** The Portuguese page about reminders was made at version 1.3 and still names the old setting. Lesson [17.7](17-7-keeping-every-language-in-step-with-the-release.md) repairs it.
- **Some words must not change.** `REMIND_DAYS` is read by the program. A translated name does nothing.
- **Old text gets worse in two languages.** The planning note of November 2026 says that reminders run every night. They do not. Translating it would spread that.
- **Leaving something out can be honest.** A short line "this page exists only in English" tells the reader where they stand.

## 3 · Try it

About ten minutes. You sort six texts of the shop into translate, localize or leave.

1. Open the Check it card after this one and read the six texts.
2. For each, say who reads it. A person in the shop, a customer, or nobody outside the team?
3. Look at the planning note in `practice/heronbill/sources/`. Read its last line before you choose.
4. For the email, look at the example above. List what besides the words would look foreign in Brazil.
5. For the line the program prints, ask what the reader compares your page with.
6. Write one word on each line and press Check.

**Check your work:** use the Check it card after this one. It compares your six words with one defensible choice. It cannot know your readers or your budget, so on your own project a different choice can be right if you can give the reason.

**What you should see:** (1) Six lines. (2) Three are read in the shop: the guide, the setting name and the printed line. Two are read by customers: the email and the announcement. Nobody outside the team needs the planning note. (3) "Status: partly built. Never updated after the release." (4) The date and the amount. (5) The words on their screen, in English. (6) "6 of 6 right". An empty card says "0 of 6 right".

## 4 · On your own work

Take twenty minutes and one product or project of yours.

- List up to ten texts a person can see: pages, emails, screen words, error messages.
- Answer the four questions for each. Write translate, localize or leave beside it.
- Mark the texts you cannot change alone, because they sit inside the program.
- Do not translate anything yet. The list is the work for today.

If nobody can say who reads a second language, write "leave, open" and the date on which you will ask again.

## 5 · Check yourself

1. What changes when you localize and not only translate? **Formats, money, examples, pictures and jokes can change too.**
2. What is `pt-BR`? **A locale: Portuguese as used in Brazil.**
3. Why can a writer not translate the reminder email of Heronbill? **Its words are written inside the program.**
4. Which two questions look ahead? **How often the text changes, and who will keep it right.**
5. Why leave the planning note? **It is out of date, and no reader needs it.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write which languages your readers need, and one text you will leave in one language on purpose. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Unicode CLDR, the Common Locale Data Repository, is the public collection of locale data that many programs use. Lesson [17.4](17-4-dates-numbers-money-names-and-units.md) uses it.

The four questions are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Picture a restaurant by a harbour. Visitors arrive who do not read the local language. So the owner makes a second menu. The note on the kitchen wall, the one that says when the fish comes in, stays as it is, because no guest ever reads it. And the joke about grandmother's soup gets rewritten, because word for word it would only confuse people.

That is the whole decision. Translate, localize, or leave.

To translate is to say the same thing in another language. To localize is to fit a text to a place. The words change, and so may the date, the money, the examples and the jokes. And to leave a text is to decide, on purpose, that it stays.

Now to Heronbill, the billing program of our framing shop. Ines, who runs the shop, wrote a wish. Customers in Brazil should get it in Portuguese. There is also a Portuguese help page about reminders. So we have two readers. Somebody in the shop who follows instructions, and a customer who opens an email.

The help page can be translated. Same command, same result.

The email is different. It says, your bill over ninety five euros is due on a date written year first. A reader in Brazil expects Portuguese, a familiar order for the date and a comma before the cents. So it needs localizing. Except that those words are inside the program. No document can change them. The writer's job is to ask for the change, and meanwhile to say honestly that the email is in English.

How do you decide for your own texts? Ask four things. Who reads it, and in which language can they act? What happens if they misunderstand? How often does it change? And who will keep it right?

The last one is the one people skip. A translated page is a promise. The Portuguese page at our shop was made for an older version, and it still names a setting that no longer exists. Somebody made the promise and nobody kept it.

Some things you leave without a second thought. The name of a setting, because the program reads it exactly. An old planning note, because it says that reminders run every night, and they do not. And the words the program prints, because your reader compares your page with their screen.

So make your list. Every text a person can see. Beside each, one word: translate, localize or leave. Mark the ones you cannot change alone. Translate nothing today. The list is the work.

</details>
