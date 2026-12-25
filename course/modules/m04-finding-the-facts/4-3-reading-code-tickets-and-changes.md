# Lesson 4.3 · Reading code, tickets and changes

**Covers:** what code, tickets and change lists can tell a writer; how to find a fact in code you did not write; how to judge an old entry. **Does not cover:** writing release notes (Lesson [15.1](../m15-announce-and-explain/15-1-release-notes-people-read.md)), support requests (Lesson [4.4](4-4-what-support-requests-tell-you.md)), or keeping a record of sources (Lesson [4.6](4-6-a-log-of-facts-and-sources.md)).

## 1 · The idea

A family recipe has the printed lines, and in the margin, in pencil: "less salt, 2019". The print says how the dish was meant. The pencil says what changed and when. What is in the pot tonight may differ from both.

A writer has three such layers:

- **The code** says what the program does now.
- **A change list** (commits, pull requests, a changelog) says what became different, and when.
- **A ticket**, a recorded request or problem, says what somebody wanted or saw. It may never have been built.

You do not have to understand the whole program. **Search for the word on the screen.** Heronbill's error page lists a handful of codes. Ask the program how many it has:

```
$ grep -o "E[0-9][0-9]" heronbill.mjs | sort -u | wc -l
19
```

The page is missing most of them. For one limit, search for its name:

```
$ grep -n "limit > 50" heronbill.mjs
138:  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new Fail('E13', 'Bad limit', 400);
```

(The indentation is removed here.) You can read this without knowing the language well: below 1 or above 50, the call is refused with E13. The old `docs/api.md` says "max 100".

The change list explains the difference. In `changes-1.4.md`, number 67 says that the highest limit was 100 and is now 50. So the page was right once. It has a date problem.

Commits and pull requests often carry a number or a title that names the change. Keep that number with your fact, so that the next writer can open the same entry and see what was done.

**Read an entry for who notices.** "The settings are read in one place in the code" changes nothing for a reader. "`REMINDER_DELAY` is now called `REMIND_DAYS`" changes what they type.

A comment in code can be out of date like any page. A test or a run beats a comment.

## 2 · Why it matters

- **Code holds the exact values.** Names, ranges, defaults and messages are there, spelled as the program spells them.
- **Changes show which pages to revisit.** Each rename or new limit is a search through your documents.
- **It explains reports.** A developer says a limit of 100 "worked last month in the test version". The change list shows why it now fails.
- **Tickets are easy to mistake for features.** "Customers in Brazil should get it in Portuguese" is a wish. No such thing is in Heronbill.

If you cannot read the code, ask somebody to point at the line, or ask an assistant tool to find it, and then look at the line yourself. Use such a tool only where you are allowed to share the code. The [Git and GitHub course](https://naguipinetta.github.io/git-github-course/) shows how to read the history of a file.

## 3 · Try it

About twenty minutes. You find five numbers that decide what a page may say.

1. Open the Check it card after this one. In your copy of Heronbill, run the first command shown there and add `| wc -l` to count.
2. Count the rows of codes in `docs/errors.md`.
3. Run the search for `limit`. You know the highest value from this page. Find how many bills a call returns when nobody gives a limit.
4. Search for `hits.length` and read which number it is compared with.
5. Open `~/technical-writing-course/practice/heronbill/sources/changes-1.4.md`, find the rename, and note its number. Press Check.

**Check your work:** use the Check it card after this one. It compares your five numbers with the code and the change list. It cannot tell whether you read the right line by understanding or by luck. For each number, say the line it came from.

**What you should see:** (1) 19 codes; before you fill in the card, none of the five answers is there. (2) 6 rows. (3) 5, on the line above the one with 50. (4) 60 calls in a minute, then E40. (5) Change 64.

## 4 · On your own work

Take one number or name that your documents state. Spend fifteen minutes.

- Search the code for it, or for the message near it.
- Compare. Where they differ, find the change that moved them.
- Correct that one fact on the page. Leave behaviour you cannot read for a question to the builder.

## 5 · Check yourself

1. What does the code tell you that a ticket cannot? **What the program does now.**
2. How do you find a fact in code you did not write? **Search for the word, name or number the reader sees.**
3. What do you read a change entry for? **Who notices, and which pages it affects.**
4. Is a comment in code proof? **No. It can be out of date; run it or read the line that acts.**

## 6 · Writing note

In section 4 of your [writing record](../../kit/writing-record.md), write where the change list of your product is, and who reads it for the documents. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Keep a Changelog is a public convention for writing a changelog.
- `grep` prints the lines of a file that match a pattern; your editor's search does the same job.

The three layers are a picture this course uses. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of an old family recipe. There is the printed text, and in the margin a pencil note, less salt, with a year. The print tells you how the dish was meant. The pencil tells you what changed. And what is in the pot tonight may differ from both.

A writer has the same layers. The code says what the program does now. The change list says what became different, and when. A ticket says what somebody wanted or saw, and it may never have been built.

You do not need to understand the whole program. Search for what the reader sees. Heronbill's error page lists only a few codes. Search the program for codes, and you find nineteen.

Or take a limit. The old API page says you can ask for up to a hundred bills at once. Search the code for that word, and one line says that anything above fifty is refused. You can read that line without being a programmer. Then the change list tells the story. It was a hundred, and it became fifty. The page was right once, and the date passed it by.

When you read a change, ask who notices. Moving code around changes nothing for your reader. Renaming a setting changes what they have to type.

Watch out for the trap of the wish list. Somebody wrote that customers in Brazil should get reminders in Portuguese. It reads like a feature. It is a wish. Nothing in the program does it.

And a comment inside the code is a note in the margin too. It can be old. Run the thing, or read the line that actually refuses.

The change list also tells you which pages to visit again. A renamed setting means a search through every document for the old name. If the code is beyond you, ask somebody to point at the line.

Now find five numbers in Heronbill, in the code and in the change list, and be able to point at the line each one came from. Then take one number from your own documents and search for it.

</details>
