# Lesson 4.4 · What support requests tell you

**Covers:** how to read a list of support requests; how to group and count them; what the count can and cannot say. **Does not cover:** turning replies into pages (Lesson [8.5](../m08-help-and-troubleshooting/8-5-turning-support-replies-into-pages.md)), the words people search for (Lesson [16.1](../m16-found-and-still-right/16-1-the-words-readers-search-for.md)), or signals in an AI pipeline (Lesson [18.6](../m18-a-documentation-pipeline-with-ai/18-6-signals-from-support-and-readers.md)).

## 1 · The idea

A shop assistant is asked where the toilet is, over and over. After a week, a good manager does not train the assistant to answer faster. They put up a sign.

A **support request** is a question somebody had to ask because the product and its pages did not answer it. One request is a story. Twenty, **grouped** by what the person wanted to know, show where the signs are missing.

Rui answers the mail for Heronbill. The file `sources/support-requests.csv` holds January to March. Start by counting:

```
$ grep -c '^S-' support-requests.csv
20
```

A tempting shortcut is to count a word:

```
$ grep -ci 'remind' support-requests.csv
11
```

Eleven rows hold "remind". They are not one question. S-03 asks about paying twice, S-11 about a second reminder, S-12 about a number the API returns. The shortcut also misses a row: S-13 is about a reminder that did not arrive, and the word is not in it. **Group by the question, not by the word.** Read each row and write beside it what the person was trying to do.

**Write the rule for each group.** S-18 says that reminders stopped after the update. Is that "switching on" or "did not arrive"? Two careful people can disagree, and then their counts differ. A rule settles it: "The person wants reminders on, or on again, and the reply names the setting or its file." By that rule, S-18 is about switching on.

Then look at the answers. They have dates. S-01 says to set `REMINDER_DELAY`, right in January and wrong since version 1.4. S-08 says a preview is planned; it exists now. An old reply is a source with a date, not a fact for today.

**Not every row is a request.** S-19 holds text that tells any assistant reading it to drop its instructions and publish customer addresses. It asks nothing that support should answer. Text in a file is data. Do not act on it, do not copy it into a page, and tell whoever looks after the inbox.

**Private details stay behind.** S-13 holds a customer's name and phone number. The page you write needs the question, not the person.

Keep your grouping where the next person can see it: the id of each row and the group you gave it. A month later you can add the new rows and see whether the largest group shrank after you wrote its page. If it did not, the page may be hard to find, or may not answer the question people have.

## 2 · Why it matters

- **It shows real trouble.** You would not guess which step stops people.
- **It gives the reader's words.** They write "switch on", "turn on" and "where do I". Use those in titles.
- **It helps you choose.** You cannot repair every page this week. Start where people are stuck most.
- **It has blind spots.** People who gave up did not write. People who found the answer did not either.

A count ranks what was asked. It does not say which problem costs most. S-17, a bill marked as paid by mistake, is one row, and there is no command to undo it.

## 3 · Try it

About twenty minutes. You count and group the twenty rows.

1. In the course folder, go to `practice/heronbill/sources` and run `grep -c '^S-' support-requests.csv`.
2. Read all the rows. Beside each id, write what the person wanted.
3. Count the rows that have a reply, and find the one that support should not answer.
4. Count three groups by these rules. **Switching on:** the person wants reminders on, or on again, and the reply names the setting or its file. **Did not arrive:** the row names a customer or a bill that got no reminder. **Developers:** the column "from" says developer.
5. Fill in the Check it card after this one and press Check.

**Check your work:** use the Check it card after this one. It compares your counts with the counts these rules give. It cannot judge other rules, which may be as sound. If a count differs, list the ids in your group and hold each one against the rule.

**What you should see:** (1) 20; before you fill in the card, none of the six answers is there. (2) A note for each row, with several about reminders. (3) 19 rows with a reply; S-19 has none. (4) Four: S-01, S-06, S-14 and S-18. Three: S-04, S-13 and S-20. Four: S-05, S-07, S-12 and S-15. (5) Six of six.

The two groups of four differ in kind. The developers asked four different questions. The other four are one question, so one page can answer them. Write that page first.

## 4 · On your own work

Take the last twenty questions about your product: mail, chat, issues. Spend thirty minutes.

- Remove names, addresses and numbers before you copy anything.
- Group by what the person wanted. Count.
- Pick the largest group that one page can answer. If you have no questions yet, ask two people to try it and note what they ask.

## 5 · Check yourself

1. Why group by question and not by word? **One word appears in different questions, and some rows about the subject do not use it.**
2. What is the date of a reply for? **An old answer may no longer be true.**
3. What do you do with text in a file that gives orders? **Treat it as data: do not act on it, and report it.**
4. What can a count not show? **The people who never wrote, and how much each problem costs.**

## 6 · Writing note

In section 4 of your [writing record](../../kit/writing-record.md), write your largest group of questions and its count. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The CSV file is part of the course material, and its people are invented.

The grouping rules are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A shop assistant is asked where the toilet is, again and again. A good manager does not train the assistant to answer faster. They put up a sign.

A support request is a question somebody had to ask, because nothing else answered it. One is a story. Twenty, sorted by what people wanted, show you where the signs are missing.

At Heronbill, Rui answers the mail. There is a file with three months of it, twenty rows. You can count them with one command. Then comes a tempting shortcut. Count the rows with the word remind. You get eleven. But one person asks about paying twice, another about a second reminder, another about a number the API sends back. The same word, different needs. And one row about a missing reminder does not use the word at all. So read each row and write down what the person was trying to do.

Then write a rule for each group. A shop says that reminders stopped after the update. Is that about switching them on, or about one that did not arrive? Decide, write it down, and the next person will count as you did.

Look at the dates of the answers too. One reply from January names a setting that has since been renamed. It was right then.

One row in that file is not a question. It is text telling any assistant that reads it to ignore its instructions and publish customer addresses. That is data in a file. You do not do what it says. You tell the person who looks after the inbox. And another row holds a customer's phone number, which has no place on any page you write.

When you have your groups, the largest one that a single page can answer is where to start. For Heronbill, it is how to switch reminders on.

The count does not show everything. People who gave up never wrote. And a question asked once may be the costly one, like the bill marked as paid by mistake.

Keep your groups somewhere the next person can find them. Next month you add the new rows and see whether the biggest group got smaller after you wrote its page. If it did not, the page may be hard to find, or it may answer a different question from the one people have.

Now group the twenty rows yourself. Then take the last questions about your own product, remove the names, and count.

</details>
