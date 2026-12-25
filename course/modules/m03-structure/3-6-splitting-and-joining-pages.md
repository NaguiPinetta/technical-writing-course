# Lesson 3.6 · Splitting and joining pages

**Covers:** when two pages should become one; when one page should become two; what to check after you move text. **Does not cover:** one goal for one page (Lesson [1.5](../m01-readers-first/1-5-one-page-one-goal.md)), a map for the whole set (Lesson [10.6](../m10-developer-documents/10-6-a-map-for-the-whole-set.md)), or removing old pages from a site (Lesson [16.6](../m16-found-and-still-right/16-6-updating-and-retiring-old-pages.md)).

## 1 · The idea

After a move you find kettles in three boxes and, in one box marked "kitchen", a kettle, tax papers and a tent. The first problem asks you to gather. The second asks you to separate.

Pages go wrong in the same two ways.

**Join** when the same fact lives in several places. In Heronbill, reminders are spread out:

- `reminders.md` says to set "the delay variable" and names no setting.
- `faq.md` answers "How do I turn on reminders?" with "See the documentation", and says you can send reminders again, which is false.
- `release-notes.md` holds the rename to `REMIND_DAYS` as one line.

A reader has to visit all three and still does not get the whole answer. Give the fact **one home**: the single page where it is written in full. The others say one line and link there.

**Split** when one page serves two readers or two jobs. `api.md` lists the calls a program can make and, at the bottom, has a part about errors. A person with an error code does not think of looking in a page called "API", and `errors.md` already exists.

Two signs that a page wants splitting: you cannot give it a title without "and", or most readers need one half and scroll past the other. Two signs that pages want joining: you update them together, or a reader cannot do the task without opening both.

Length alone is not a sign. A long table of settings that people search is fine as one page. Two pages of four lines each may be one page.

When you join, you choose between texts that disagree. Do not merge them by copying both. Find out which is true (Lesson [4.6](../m04-finding-the-facts/4-6-a-log-of-facts-and-sources.md)) and write that once. When you split, give each new page its own title and its own first sentence, and leave a link where the text used to be, for the reader who comes to the old place out of habit.

## 2 · Why it matters

- **A copy goes out of date without you.** When version 1.4 renamed the setting, the Portuguese page kept the old name. Each copy is one more place to remember.
- **Two answers are worse than one.** A reader who meets "yes" on one page and "no" on another trusts neither.
- **A page with two jobs has a vague title.** It is found by neither group of readers.
- **Too many small pages make a maze.** Each split adds a click and a title to choose between.

## 3 · Try it

About twenty minutes. You write a plan before you move a line. Moving comes later, when the plan holds.

1. Open the Check it card after this one and read what is in `docs/`.
2. Name the English files that tell a shop something about reminders. There are three.
3. Choose one home, and say why a reader would look there.
4. Say what stays on the other pages. They should point home, not repeat it.
5. Name one page that does two jobs, both of them, and where the second goes.
6. Write what you will check after the move. Think about what points at moved text, and about other languages. Press Check.

**Check your work:** use the Check it card after this one. It looks for the file names, for links in your plan and for the checks. It cannot tell whether your plan is a good one. Read it to somebody and ask where they would look for reminders.

**What you should see:** (1) Seven files. Before you write, none of the five parts is ready. (2) `reminders.md`, `faq.md` and `release-notes.md`. (3) A home and a reason in a sentence. (4) The part passes when it mentions a link. (5) `api.md` or `faq.md`, with its two jobs. (6) Links, or the translation in `pt-BR/`.

## 4 · On your own work

Pick one subject that your documents mention in more than one place. Give it thirty minutes.

- Search all pages for it and list the files.
- Choose the home. Write the plan in the same five parts.
- Do not delete a page yet. Replace the copied text with a link, and keep the old address working.

## 5 · Check yourself

1. When do you join? **When the same fact lives in several places, or a task needs two pages.**
2. When do you split? **When one page serves two jobs or two readers.**
3. What is a fact's home? **The one page where it is written in full; others link to it.**
4. What can break when text moves? **Links, saved addresses and translations.**
5. Is a long page a reason to split? **Not by itself.**

## 6 · Writing note

In section 3 of your [writing record](../../kit/writing-record.md), name one fact that has more than one home in your documents, and the home you choose. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, separates pages by the need they serve, which helps to see a page with two jobs.

The signs for splitting and joining are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You have moved house. There are kettles in three different boxes. And in one box marked kitchen you find a kettle, your tax papers, and a tent. The first problem asks you to gather. The second asks you to separate.

Pages go wrong in the same two ways.

Join them when one fact lives in several places. In Heronbill, the facts about reminders are spread out. The reminder page says to set the delay variable and never names it. The questions page asks how to turn reminders on, and answers, see the documentation. The release notes hold the new name of the setting in one short line. A reader can visit all three and still not get the answer.

So give the fact one home. One page holds it in full. The others say a line and point there.

Split when one page has two jobs. The API page explains what a program can ask for, and at the bottom it talks about errors. A shop owner staring at an error code will not think of opening a page about the API.

How do you know? If the title needs the word and, think about splitting. If you always change two pages together, think about joining. Length alone tells you little. A long table that people search is fine where it is.

And the trap. You move the text, it looks clean, and you stop. But something was pointing at the old place. A link. A saved address. A translation. The Portuguese page of Heronbill still uses the old name of the setting, because nobody remembered it was a copy.

That is why you write the plan first. Which files hold the fact. Which one is home. What stays on the others. Which page to split. What to check afterwards.

When you join, you may find that two pages disagree. Do not keep both. Find out which is true and write it once. And when you split, give each new page its own title and first sentence, and leave a link where the text used to be, for the person who goes there out of habit.

Write that plan for Heronbill now. Then pick one subject in your own documents, search for it, and count how many homes it has.

</details>
