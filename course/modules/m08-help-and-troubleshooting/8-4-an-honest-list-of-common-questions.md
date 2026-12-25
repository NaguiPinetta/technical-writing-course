# Lesson 8.4 · An honest list of common questions

**Covers:** where real questions come from; which ones to drop; answering "no" plainly; keeping the list short. **Does not cover:** turning a single reply into a page (Lesson [8.5](8-5-turning-support-replies-into-pages.md)), reading support requests for facts (Lesson [4.4](../m04-finding-the-facts/4-4-what-support-requests-tell-you.md)), or choosing search words (Lesson [16.1](../m16-found-and-still-right/16-1-the-words-readers-search-for.md)).

## 1 · The idea

A hotel keeps a card at the desk with what guests ask: when is breakfast, how do I get in after midnight, is there parking. Nobody writes "Why is this hotel wonderful?" on it, because no guest has ever asked.

A **list of common questions**, often called an FAQ, does the same for a product. It is honest when two things hold: somebody really asked each question, and each answer is true, also when it is "no".

Two of the five entries in the Heronbill FAQ:

> **Why Heronbill?** Because billing should be easy!
>
> **Can I send reminders again?** Yes.

The first is a question the maker wished for. The second is false: Heronbill sends one reminder for each bill.

The real questions are in two files. The support requests are what people wrote to Rui. The search terms are what they typed into the documentation. In February the searches were 183, and 109 of them were for terms that found no page. "undo paid" was one, with 15.

Before you write an answer, try it. The question about reminding again takes one minute: run `remind` twice with `REMIND_DAYS=3`. The second run lists no bill that was reminded before. Tomas, who built Heronbill, says the same, and calls the "Yes" in the FAQ wrong.

The honest entry:

> **Can I undo a payment?** There is no command for it. Make a copy of `data/bills.json` first. Then remove the `paid` line of that bill from the file, and the comma at the end of the line above it.

That is not a pleasant answer, and it saves a message to support. It also tells the maker what is missing.

For each question, one of three decisions:

| Decision | When |
|---|---|
| add | people ask it and the list lacks it |
| change | it is there and the answer is wrong or empty |
| drop | nobody asked |

A question with a long answer gets its own page, and the list links to it. When the product changes so that a question stops coming, the entry goes.

## 2 · Why it matters

- **Wished-for questions bury real ones.** Each one is a line to read past.
- **A false "yes" costs more than silence.** The reader plans around it.
- **A plain "no" ends the hunt.** Without it, people keep looking for a command that does not exist.
- **A long list is a sign.** Several questions about one subject usually mean a guide is missing.

## 3 · Try it

About twenty minutes. You sort the FAQ and count the searches.

1. Open the Check it card after this one. In a practice copy, open `sources/support-requests.csv` and `sources/search-terms.csv`. The fifth entry of the FAQ, about a reminder that was not sent, has its own page since Lesson [8.2](8-2-from-symptom-to-fix.md).
2. For each of the four FAQ questions on the card, look for somebody who asked it.
3. Try each answer against the program.
4. Look for two things people ask that the FAQ lacks.
5. Add up the searches that found no page.
6. In the Check it card after this one, write one decision on each line. Press Check.

**Check your work:** use the Check it card after this one. It compares your decisions and your sum with what the two files show. It cannot judge the wording of an answer you have not written. Read your new answers to somebody and ask what they would do next.

**What you should see:** (1) Twenty requests and twelve search terms. (2) Nobody asked why Heronbill or whether it is secure. (3) "Yes" to reminding again is wrong, and "See the documentation" answers nothing. (4) Undoing a payment, and the API key. (5) 109. (6) Seven of seven right.

## 4 · On your own work

Take your list of questions, or start one. Give it thirty minutes.

- Next to each question, write where it came from. No source, no entry.
- Test each answer today.
- Keep messages private: copy the question, never the name or address of the person who sent it.

## 5 · Check yourself

1. Where do the questions come from? **From what people sent and searched.**
2. What do you do with a question nobody asked? **Drop it.**
3. May an answer be "no"? **Yes, if that is the truth.**
4. What happens to a long answer? **It gets its own page, linked from the list.**

## 6 · Writing note

In section 8 of your [writing record](../../kit/writing-record.md), write the question you get most often to which the honest answer is "no" or "not yet". Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The counts come from the invented files in `practice/heronbill/sources/`.

The three decisions are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

At a hotel desk there is often a card with what guests ask. When is breakfast. How do I get in after midnight. Is there parking. Nobody prints the question, why is this hotel wonderful, because no guest has asked it.

A list of common questions does the same for a product. It is honest when somebody really asked each question, and each answer is true, even when the answer is no.

The list for Heronbill begins with, why Heronbill? Because billing should be easy. That is a question the maker wished for. Further down it asks, can I send reminders again, and answers yes. That one is false. Each bill gets one reminder.

The real questions are in two places. What people wrote to support, and what they typed into the search box. In one month there were a hundred and eighty three searches, and a hundred and nine of them were for words that found no page. One of those was, undo paid.

The honest entry says, there is no command for it. Then it says what you can do: make a copy of the data file, remove the paid line of that bill, and remove the comma at the end of the line above. It is not a happy answer. It still saves a message to support, and it shows the maker what is missing.

So for every question you decide. Add it, because people ask. Change it, because the answer is wrong or empty. Or drop it, because nobody asked.

Here is the trap. A list feels more helpful when it is long, and it is pleasant to add questions that show the product well. Each of those stands between a reader and the line they came for.

One care. These messages come from people. Copy the question, never who sent it.

Your turn. Take your list and write next to each entry where it came from. Where you find nothing, delete the entry. Then try each answer today.

Look at the list again after each release. A question that nobody can have any more should leave, and a new one may have arrived. When one subject collects several questions, that is usually a sign that a guide is missing. Write the guide and keep one line in the list.

</details>
