# Lesson 13.5 · Automatic checks for links and style

**Covers:** what a program can check in a page; the two checks of this course; kinds of tools; running a check on every change. **Does not cover:** whether a statement is true when no command shows it (Lesson [14.3](../m14-writing-with-ai/14-3-checking-every-claim.md)), or publishing the site (Lesson [13.6](13-6-publishing-a-documentation-site.md)).

## 1 · The idea

A smoke alarm goes off for smoke. It says nothing about a loose step or an open window. You are glad to have it, and you still look around the house.

An **automatic check** is a program that reads your pages and reports what breaks a rule. A check that reads text for faults of form is often called a **linter**.

This course ships two checks. The first follows the links between pages in a folder. After a renamed file and a mistyped heading, it says:

```
$ node ~/technical-writing-course/practice/check.mjs links docs
✗ faq.md: "setup.md" leads nowhere.
✗ faq.md: "errors.md#e33": errors.md has no such heading.

2 to fix.
```

The second runs the `node heronbill.mjs` commands in a guide on a fresh copy, after making the settings changes the guide states. A guide that still uses the old setting name fails:

```
$ node ~/technical-writing-course/practice/check.mjs run old.md
✓ settings.txt: REMINDER_DELAY=3
✗ node heronbill.mjs remind --dry-run
    warning: REMINDER_DELAY is ignored since 1.4, use REMIND_DAYS
    reminders off

1 to fix.
```

Now the other side. On the untouched Heronbill documents, the link check reports that all 4 links work. Those same pages say `limit` goes up to 100 and answer "Yes" to a second reminder. A passing check means only that this check found nothing.

Other kinds of tools:

- **Form linters** for Markdown, for example markdownlint: heading levels, list marks, spacing.
- **Style linters** for prose, for example Vale: you give it rules, such as your word table, and it reports each place.
- **Spell checkers** and **link checkers** for web addresses.

A check can run by itself on each pull request. On GitHub, a workflow file does it. In your own repository it would be `.github/workflows/docs.yml`:

```yaml
name: docs
on: pull_request
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: node tools/check-links.mjs docs
```

The file expects two things in that repository: a folder `docs/`, and the link check at `tools/check-links.mjs`. The link check of this course is one file that works alone, so you can copy it there from `~/technical-writing-course/practice/check-links.mjs`. If your check is another command, change the last line.

A command that ends with a failure code shows the check as failed. It stops the merge only if the repository requires the check. The file asks for permission to read and holds no password or key. `@v7` is a label that its owners can move to newer code. To pin an exact copy, write the full commit number of a release after the `@`.

Read a check before you trust it. The link check here looks at links written as `[text](address)` in `.md` files, and at headings in the file a link points to. It skips code blocks. It counts web addresses and says that it did not visit them. Knowing this, you do not assume that a green result covers a link it never read.

Decide too what a failure does. A broken link is certain, so it can block the change. A sentence that a style rule calls long is a judgement, so it can be a warning that the writer reads and decides about. A check that blocks on matters of taste teaches people to work around it.

## 2 · Why it matters

- **Every link gets the same attention.** The program checks the hundredth like the first.
- **Reviewers can read for meaning.** Nobody has to spend a comment on a broken link.
- **A word list can be applied each time.** Nobody has to remember the style guide for a linter to report "invoice".
- **A noisy check gets switched off.** Start with few rules that are right each time.

## 3 · Try it

About fifteen minutes. You run the link check, read the output of the other one in section 1 again, and decide what catches what.

1. Copy the practice tool with `node ~/technical-writing-course/practice/start.mjs heronbill`, or use your copy.
2. Run `node ~/technical-writing-course/practice/check.mjs links docs` inside it.
3. Add a link to a file that does not exist to `docs/faq.md`, and run it again.
4. Open the Check it card after this one. For each fault, answer with one word: links, run, style, form or person.

**Check your work:** use the Check it card after this one. It compares your five answers. It cannot tell you which checks are worth setting up for your project.

**What you should see:** (1) and (2) "4 links between pages work." (3) One line that names your new link and "1 to fix". (4) The card says how many of five are right.

Keep the list you made in step 4. It is the start of your review list: the lines marked person are what a reviewer still has to read for.

## 4 · On your own work

Add one check to your project. Give it thirty minutes.

- Pick the fault that a reader reported last.
- Run the check by hand until its report is empty or understood.
- Only then run it on every change. Leave style rules for later.

## 5 · Check yourself

1. What does the link check of this course not do? **It does not visit web addresses, because it works offline.**
2. What does a passing check prove? **Only that this check found nothing.**
3. Which kind of tool can enforce your word table? **A style linter such as Vale.**
4. What should you do before a check runs on every change? **Run it by hand until its report is understood.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write which checks run on your pages, and what only a person checks. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Vale, a linter for prose, and markdownlint, a linter for Markdown. Their documentation says how to set rules.
- GitHub Actions documentation, for the syntax of workflow files.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A smoke alarm is a fine thing. It goes off for smoke. It will not tell you about a loose step on the stairs or a window left open. You are glad to have it, and you still walk round the house.

Checks on documents are like that alarm. A program reads your pages and reports what breaks a rule.

This course gives you two. One follows the links between your pages. Rename a file, and it says which link now leads nowhere. The other takes the commands in a guide and runs them on a fresh copy of Heronbill. A guide that still uses the old name of the reminder setting fails at once, because the program says that the name is ignored.

Now look at what passes. The poor Heronbill documents pass the link check completely. Every link works. The same pages say the API gives up to one hundred bills, which is wrong, and they promise a second reminder, which does not exist. A green result means only that this check found nothing.

There are other tools. Some look at the form of Markdown, such as heading levels. Some look at prose with rules you give them, so your word list can be enforced. Vale and markdownlint are two you can read about.

A check is most useful when it runs by itself on each proposed change. The page shows a short file that does this on one code site, with no passwords in it.

Suppose you switch on every rule at once. The report fills with hundreds of lines, and soon nobody looks. Start with one check that is right each time, run it by hand, clear its report, and then let it run on every change.

Also decide what a failure does. A broken link is certain, so it can stop the change. A long sentence is a judgement, so let it be a warning that the writer reads. A check that blocks people over matters of taste teaches them to get round it. And read what a check looks at, so that you know what it never saw.

Try it now. Break a link in your copy and watch the check find it. Then decide which faults a program can catch and which need a person.

</details>
