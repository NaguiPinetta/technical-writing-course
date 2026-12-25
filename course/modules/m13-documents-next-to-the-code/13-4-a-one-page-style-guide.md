# Lesson 13.4 · A one-page style guide

**Covers:** what a style guide is; what to put on one page; where the rest of the answers come from. **Does not cover:** choosing one name for one thing in a text (Lesson [2.5](../m02-clear-sentences/2-5-one-name-for-one-thing.md)), tone at different moments (Lesson [9.8](../m09-ux-writing/9-8-one-voice-and-a-tone-for-each-moment.md)), or checking rules by program (Lesson [13.5](13-5-automatic-checks-for-links-and-style.md)).

## 1 · The idea

A shared flat has a note on the fridge: bins go out on Tuesday, label your food, the last one up locks the door. It does not describe how to live. It settles the few things people would otherwise argue about each week.

A **style guide** is that note for writing. It records choices, so that nobody has to make them twice.

The Heronbill pages show what is missing. The pages about errors and the API say "bill", the old reminders page says "invoice" and also "clients", and the README says "utilise". Readers typed "invoice" into the search box 12 times in February and found no page.

A guide that says "Be clear and consistent" changes nothing, because every writer already believes they are. A guide that changes something is specific:

```markdown
| We write | We do not write |
|---|---|
| bill | invoice |
| customer | client, user (for the person who pays) |
```

Put five things on the page:

1. **Readers.** Who reads, and what they know. Two lines.
2. **Words.** The table of names, with the words you avoid.
3. **Sentences and voice.** A length to aim for, "you" for the reader, which English spelling.
4. **Form.** How titles, steps, code, dates and amounts look.
5. **Everything else.** The larger public guide you follow for the rest, if you follow one.

The fifth line saves you from writing a book. Large companies publish their guides, for example the Google developer documentation style guide and the Microsoft Writing Style Guide. You may name one and list only where you differ.

Keep it to one page. Add a rule when the same review comment has come up twice. Remove a rule that nobody has needed.

Some choices are not yours to make. Names that the program uses stay as the program writes them: `REMIND_DAYS` is not reworded into "reminder days" in a step, and the error code E12 keeps its letter and number. Say this in the guide, because a helpful writer or tool may otherwise tidy them.

The guide also needs an owner. One person says yes to a change, so that two writers do not edit the table in opposite directions. Give the date of the last change at the top.

## 2 · Why it matters

- **Reviews get shorter.** "We write bill, see the guide" ends a discussion that would repeat on every page.
- **Readers search with one word.** Two names for one thing split your pages between two searches.
- **New writers and AI tools need it written.** What lives in one person's head cannot be followed by anybody else.
- **A short page gets read.** A forty-page guide is mostly read by the person who wrote it.

## 3 · Try it

About twenty minutes. You write the Heronbill guide on one page.

1. Read `docs/reminders.md`, `docs/README.md` and `docs/errors.md` in your practice copy. Write down every pair of words for one thing, and every long word with a short twin.
2. Open the Check it card after this one. Under "Readers", say who reads.
3. Under "Words", fill the table with at least four rows.
4. Under "Sentences", give a highest number of words, say which spelling and how to address the reader.
5. Under "Form", say how file names, settings and commands are written. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 13.4`. It writes the same text to `~/writing-practice/13-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 13.4 ~/writing-practice/13-4.md`. It looks for the parts, the table, a number and short sentences. It cannot tell whether your choices suit your readers.

**What you should see:** (1) Bill and invoice, customer and client, reminder and notice, use and utilise. Before you start, three of the nine points pass. (2) to (5) The points pass one by one until all nine pass.

A second test is worth two minutes: give your guide to somebody else with one old page, and ask them to mark what breaks a rule. Where the two of you disagree about whether something breaks it, the rule is too loose. Rewrite that line with an example of each side.

## 4 · On your own work

Write the one page for your project. Give it thirty minutes.

- Start from the last comments you made or got on a text.
- List the names of the five things your pages talk about most.
- Stop at one screen of text. Leave the rest to a public guide.

## 5 · Check yourself

1. What is a style guide for? **To record choices so that they are not made again each time.**
2. Which part saves the most argument? **The table of words to write and to avoid.**
3. When do you add a rule? **When the same comment has come up twice.**
4. What covers the questions your page does not? **A public style guide that you name.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write where your style guide lives and which public guide stands behind it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Google developer documentation style guide.
- Microsoft Writing Style Guide.

The five parts and "add a rule after two comments" are choices of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

In a shared flat there is often a note on the fridge. Bins go out on Tuesday. Label your food. The last one up locks the door. It does not explain how to live. It settles the few things people would argue about every week.

A style guide is that note for writing. It records choices so that nobody has to make them twice.

The Heronbill pages could use one. One page says bill. The old reminders page says invoice, and client. Somebody wrote utilise where use would do. And readers typed invoice into the search box and found nothing, because the rest of the pages call it a bill.

Many guides start with be clear and consistent. That changes nothing. Everybody thinks they already are. What changes a text is a choice you can see: we write bill, we do not write invoice.

So put five things on one page. Who reads. A table of words we write and words we do not. How long a sentence may be, which spelling, and that we say you to the reader. How file names and commands look. And last, which public guide answers everything else. Several large companies publish theirs, so you do not have to write a book.

The page will want to grow. Every rule sounds sensible on its own. After forty pages, only the author reads it. Add a rule when the same comment has come up twice, and remove one that nobody needs.

Some words are not yours to choose. A setting name or an error code stays exactly as the program writes it. Say so in the guide, or a helpful writer will tidy them. And give the page one owner, so that two people do not change the word table in opposite directions. To test the guide, hand it to somebody with one old page and see where you disagree.

Now write the page for Heronbill. Go through the old documents, collect every pair of words for one thing, and choose. Then do it for your own project, starting from the comments you have already made on other people's text.

</details>
