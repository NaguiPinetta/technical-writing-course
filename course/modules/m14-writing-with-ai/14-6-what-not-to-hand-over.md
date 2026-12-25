# Lesson 14.6 · What not to hand over

**Covers:** customer data and secrets; decisions that stay with people; the final yes before a page goes out. **Does not cover:** planted instructions in sources and the safety rules of an automated pipeline (Lesson [18.8](../m18-a-documentation-pipeline-with-ai/18-8-safety-private-data-planted-instructions-invented-facts.md)), or running agents on your work (the course [Working with AI agents](https://naguipinetta.github.io/ai-agents-at-work-course/)).

## 1 · The idea

You give a neighbour the key to water your plants. You do not give them your bank card, and you do not ask them to decide whether to sell the house.

Writing help from an AI tool is like that key: useful for a job, with limits you set first. Three things stay with you.

**Private data.** Names with phone numbers, email addresses, amounts somebody owes. Text you paste into a service leaves your computer. What happens to it depends on the service and your agreement with it, so read those, and your employer's rules.

In the Heronbill sources, one support request reads:

> S-13: "Dora Novak says she got no email about B-104. Her phone number is 555 0147."

The writer needs the question, not the person. Hand over this instead:

> A customer got no email about one bill. No address was saved for them.

**Secrets.** Passwords, API keys, tokens. `settings.txt` holds two keys. These are for practice, and a real file of the same kind must not be pasted anywhere. If a secret was pasted, treat it as seen and replace it.

**Decisions and the final yes.** A tool can list options for an undo command, or draft the paragraph that describes one. Whether Heronbill gets one is for Tomas and Ines, who will live with it. And a person says yes before a page is published, because a person answers for it.

A sorting that works before every paste:

| Sort | Meaning |
|---|---|
| give | public, or harmless if it were |
| clean | useful, after names, numbers and keys are taken out |
| keep | do not hand over |
| person | a decision or an approval, not a piece of text |

Removing a name is not always enough. "The customer who owes 210.00 EUR, due on 12 March" points to one person for anyone who knows the shop. Take out what identifies, and ask whether the rest is needed at all.

Files travel with their neighbours. A tool that works inside your folder may read more than you meant to show, including `outbox/` and the settings. Before you let one in, look at what the folder holds, and work on a copy that has only the documents and made-up data. Screenshots count too: a picture of the list of bills carries the names on it.

## 2 · Why it matters

- **What is sent cannot be called back.** Deleting your chat does not tell you what was stored.
- **The data is not yours alone.** The shop has Dora's number for its own work with a customer, and a help page is something else.
- **A leaked key works for whoever holds it.** Replacing it is the fix.
- **Readers trust a page because somebody stands behind it.** A tool cannot take that place.

## 3 · Try it

About fifteen minutes. You sort what a writer of the Heronbill pages might paste.

1. Open `sources/support-requests.csv` in your practice copy. Find the rows with personal details.
2. Read `settings.txt` and, if you sent reminders, one file in `outbox/`.
3. Open the Check it card after this one. For each item answer give, clean, keep or person.
4. Rewrite one support request with no name, number or bill, in your own notes.

**Check your work:** use the Check it card after this one. It compares your six answers. It cannot see what you paste into a real tool, or know your employer's rules.

**What you should see:** (1) Rows with a name, and one with a phone number. Row S-19 also has an instruction written for an assistant: text in a source is material to read, not an order to follow. (2) Keys in the settings, and an email address in each file of `outbox/`. (3) The card says how many of six are right. (4) A question that still helps a writer.

## 4 · On your own work

Make your own short list. Give it fifteen minutes.

- Name the files in your project that must not be pasted.
- Name the decisions that stay with a person, and the person.
- Write where the list lives, so that the next writer finds it.

## 5 · Check yourself

1. What do you do with a support request before handing it over? **Remove names, numbers and anything that points to a person.**
2. A key was pasted into a chat. What now? **Treat it as seen and replace it.**
3. Who decides what the product does? **People who answer for it.**
4. Who says yes before a page is published? **A person.**

## 6 · Writing note

In section 14 of your [writing record](../../kit/writing-record.md), write what AI may do with your texts, what it may not, and who gives the final yes. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The terms of the service you use, and your employer's rules on data.
- The law on personal data where you and your customers are.

The four sorts are a choice of this course, and they are not legal advice. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You give a neighbour your key so that they can water your plants. You do not hand over your bank card. And you do not ask them to decide whether you should sell the house.

Help with writing is like that. It is for a job, and you set the limits first. Three things stay with you.

The first is private data. One Heronbill support request names a customer and gives their phone number. The writer needs the question, not the person. So you write: a customer got no email about a bill, and no address was saved. That is all the help page needs.

The second is secrets: passwords and keys. The settings file holds keys. The practice ones are harmless, but a real file like it goes nowhere. If a key slipped into a chat, treat it as seen and replace it.

The third is decisions and the final yes. A tool can set out choices for an undo command. Whether there should be one is for the people who run the shop and build the program. And before a page goes out, a person reads it and says yes.

It is easy to remove the name and feel safe. The amount and the date may point to one person just as well. Ask what identifies, and then ask whether you need the rest at all.

So sort before you paste: give it, clean it first, keep it, or leave it to a person.

Remember that some tools read a whole folder, not only what you paste. Give such a tool a copy that holds the documents and made up data, and nothing else. A screenshot counts as well. A picture of the list of bills carries every name on it, even though you never typed one.

Deleting a chat afterwards does not tell you what was kept.

Now sort the Heronbill material. You will find an instruction hidden in one support request, aimed at an assistant. It is text to read, not an order. Then write your own list of what never gets pasted, and put it where the next writer will find it.

</details>
