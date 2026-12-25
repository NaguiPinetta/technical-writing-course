# Lesson 1.2 · What the reader already knows

**Covers:** why the same sentence is clear to one reader and closed to another; how to list what your reader knows and does not; what to explain and what to leave out. **Does not cover:** choosing plain words for readers with another first language (Lesson [2.4](../m02-clear-sentences/2-4-plain-words-for-readers-with-another-first-language.md)), or keeping one name per thing (Lesson [2.5](../m02-clear-sentences/2-5-one-name-for-one-thing.md)).

## 1 · The idea

A flatmate asks for tea and you say "top shelf". A guest asks and you say which cupboard, which shelf and that the kettle's switch sticks. The tea has not moved. What differs is what the listener brings.

A reader brings **prior knowledge**: what they know before the first line. Words you can use without explaining them are words your reader already has. Everything else you have to explain or leave out.

Ines runs a framing shop. She knows bills, due dates, customers and email. She runs `remind` every morning, so she can type a command that is written out for her. She does not know what a "flag" or a "side effect" is, and she has no need to.

Now look at this note, written by somebody who thinks in code:

> Use `remind --dry-run` to validate your configuration before execution. The flag suppresses all side effects.

Every sentence is true. For Ines it is closed. The fact she cares about, that no customer gets an email, is inside "suppresses all side effects". A version for her:

> You can look at the list before anything goes out. [...] This sends nothing.

Sort what you might say into three piles:

| Pile | For Ines | What you do |
|---|---|---|
| Knows | bill, due date, customer, email | use the word |
| Needs and does not know | the option `--dry-run`, the line `would remind` | show or explain it |
| Does not need | how the program skips the sending | leave it out |

A developer gets different piles. To them "Bearer token in the Authorization header" is one familiar phrase, and an explanation of what an email address is would be noise.

You cannot read a reader's mind, so test your guess. Ask them to say in their own words what the page told them. Where you cannot ask, mark the guess as a guess.

Explaining too much also has a price. A reader who has to get through five known things to reach one new one starts to skim, and may skim past the new one. When some readers need a background that others have, put it in a short line or behind a link.

## 2 · Why it matters

- **An unknown word stops the reader there.** Ines cannot act on a sentence that turns on "validate your configuration".
- **A missing step looks like the reader's own fault.** "Run it" assumes they know where to type. Give the folder and the full command.
- **Known things take time too.** Each needless line is one more to get through.
- **It tells you what to test.** The words in the middle pile are the ones to check with a real person.

## 3 · Try it

About fifteen minutes. You rewrite the note about the trial run for Ines.

1. Open the Check it card after this one. Underline, on paper or in your head, each word Ines would not use in the shop.
2. In your copy of Heronbill, open `settings.txt`, set `REMIND_DAYS=3` and run `node heronbill.mjs remind --dry-run`. Read what it prints.
3. Write a title that says what she can do with this.
4. Put the whole command in a code block, with the folder she runs it in.
5. Say plainly that nothing goes out. Then quote the words she will see for a customer who would get a reminder, and say what they mean.
6. Add what a skipped line means, keep sentences short and press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 1.2`. It writes the same text to `~/writing-practice/1-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 1.2 ~/writing-practice/1-2.md`. It looks for the command, the words to avoid, the printed words and short sentences. It cannot tell whether Ines would understand it. Ask somebody who does not program.

**What you should see:** (1) Before you change anything, two of the seven points pass: the title and the sentence length. (2) The line "reminders on, 3 days", then one customer skipped and two marked "would remind". (3) to (6) The points pass one by one. The ban on programming words clears when the old two sentences are gone.

## 4 · On your own work

Take one paragraph you wrote for somebody who does not build what you build. Give it twenty minutes.

- Circle every word you learned at work.
- Put each into one of the three piles for that reader.
- Explain the middle pile, cut the third, and leave the first alone.
- Ask the reader, or somebody like them, to tell you what it says.

## 5 · Check yourself

1. What is prior knowledge? **What the reader knows before the first line.**
2. What are the three piles? **Knows, needs and does not know, does not need.**
3. Is a true sentence always a clear one? **No, the reader may not have the words in it.**
4. What is the cost of explaining too much? **Readers skim and can miss the new thing.**

## 6 · Writing note

In section 1 of your [writing record](../../kit/writing-record.md), write three words your reader already knows and three you must explain. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

The three piles are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Your flatmate asks where the tea is. Top shelf, you say, and that is enough. A guest asks the same thing. Now you say which cupboard, which shelf, and that the switch on the kettle sticks. The tea is in the same place. What differs is what the listener already knows.

Your reader arrives knowing some things and not others. The words they already have, you can use. The rest you must explain or leave out.

Think about Ines, who runs our framing shop. She knows bills, customers and due dates. Every morning she types one command to send reminders. So she can type a command that is written out for her. Programming words are another matter.

Now here is a note about the trial run. It says to use the dry run option to validate your configuration before execution, and that the flag suppresses all side effects. All of it is true. For Ines it is a closed door. The one thing she wants to hear, that no customer gets an email, is hidden inside the words side effects.

For her we would write this. You can look at the list before anything goes out. Then the command. Then, this sends nothing.

To decide what goes in, make three piles. What she knows, so use the word. What she needs and does not know, so show it or explain it. And what she does not need, such as how the program holds back the email, so leave it out.

You may think that explaining more is always kinder. It is not. A reader who must wade through five things they know may start to skim, and skim straight past the new one.

And your piles are a guess until somebody checks them. Ask your reader to tell you in their own words what the page said. Listen for where they hesitate.

So take one paragraph you wrote for somebody who does not build what you build. Circle the words you learned at work, sort them into the three piles, and note in your writing record which ones need explaining.

</details>
