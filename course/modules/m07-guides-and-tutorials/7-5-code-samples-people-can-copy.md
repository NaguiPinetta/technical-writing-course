# Lesson 7.5 · Code samples people can copy

**Covers:** commands that run as copied; prompt signs and placeholders; output in its own block; how to say which value to change. **Does not cover:** the order of steps (Lesson [7.4](7-4-steps-that-work.md)), examples of API requests and answers (Lesson [11.7](../m11-api-documents/11-7-examples-that-match-the-api.md)), or checking links and style by program (Lesson [13.5](../m13-documents-next-to-the-code/13-5-automatic-checks-for-links-and-style.md)).

## 1 · The idea

You copy an address from a message onto a parcel. The sender added a friendly arrow in front of the street, and you copied that too. The parcel comes back. The post office reads what is written, not what was meant.

A shell does the same with a **code sample**, the lines a reader copies to run. Here is a page about adding a bill:

```text
$ node heronbill.mjs add --customer <customer> --amount <amount> --due <date>
B-113 added
$ node heronbill.mjs bill <id>
```

Three things break when somebody copies it:

- The `$` stands for the prompt, the sign the terminal shows before you type. Pasted along, it is read as a command. In zsh, the usual shell on a Mac, the answer is `command not found: $`.
- `<customer>` and `<id>` are **placeholders**, gaps to fill in. A shell reads `<` as "take input from a file", so the line stops with an error before Heronbill runs.
- The second line is output. Pasted, the shell takes `B-113` for a command.

The repaired page:

```bash
node heronbill.mjs add --customer C-02 --amount 80.00 --due 2027-04-02
```

```text
B-113 added
```

Replace the customer, the amount and the date with yours.

The command blocks hold commands only, with real values that work in the practice copy. The answer has its own block. The sentence after says what is theirs.

The same care goes for quotes. An address with a question mark, such as `"http://localhost:4180/v1/bills?status=overdue"`, stays inside quotation marks, because some shells read `?` as a pattern for file names.

## 2 · Why it matters

- **A reader copies before they read.** The copy button takes the whole block.
- **The error does not name the page.** `command not found: $` sends the reader looking for a fault in their own computer.
- **Real values can be tested.** A program can add a bill of 80.00 for `C-02`. It cannot add one for `<customer>`.
- **Old samples mislead quietly.** A sample with a renamed setting looks as good as a right one until it runs.

## 3 · Try it

About fifteen minutes. You repair a page about looking up a bill. It has the same three faults.

1. In a practice copy, type `node heronbill.mjs bill <id>` and press Enter. Read what your shell says.
2. Open the Check it card after this one. Split the block: each command in a block marked `bash`.
3. Remove the prompt signs.
4. Put `overdue` and a real bill number where the placeholders are.
5. Run both commands and paste the list of overdue bills into a block marked `text`. If B-102 is missing, you marked it paid before: delete the folder `data` in your copy and run the command again.
6. Add one sentence that says which value the reader changes. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 7.5`. It writes the same text to `~/writing-practice/7-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 7.5 ~/writing-practice/7-5.md`. It looks for marked blocks, prompts, angle brackets and mixed output. It cannot tell whether the output you pasted is current. Run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/7-5.md` to try the commands on a fresh copy.

**What you should see:** (1) An error from the shell, not from Heronbill. Its words depend on your shell. Before you edit, one of the eight points passes, the headings. (2) to (6) The rest pass, and `run` reports both commands as working.

## 4 · On your own work

Open the page of yours with the most commands. Give it twenty minutes.

- Copy each block into a clean terminal, exactly as the page has it.
- Note each one that fails or asks you to edit it first.
- Repair those. Where a secret belongs, such as a key, use a value that nobody could mistake for a real one and say where the real one comes from. Never paste a real key into a page.

## 5 · Check yourself

1. Why leave out the `$`? **It gets copied, and the shell takes it as a command.**
2. What goes wrong with `<id>`? **The shell reads `<` as "take input from a file" and stops.**
3. Where does output go? **In a block of its own.**
4. How does the reader know what to change? **A sentence names the value to replace.**

## 6 · Writing note

In section 7 of your [writing record](../../kit/writing-record.md), write when you will run the code samples of your pages again, for example before each release. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- CommonMark, the specification of Markdown, defines fenced code blocks and the word after the opening fence.

Leaving out the prompt sign is a choice of this course. Some guides keep it and offer a copy button that drops it. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You copy an address from a message onto a parcel. The sender had put a little arrow before the street, to be friendly, and you copy the arrow too. The parcel comes back. The post office reads what is written, not what was meant.

A shell is the same. A code sample is a line that your reader will copy and run.

Look at a page about adding a bill in Heronbill. It has a dollar sign before each command. It has words in angle brackets where the customer, the amount and the date should go. And between the two commands it shows what the program printed, all in one box.

A reader presses the copy button. The dollar sign goes along, and the terminal says, command not found. The angle bracket is worse. To a shell it means, take input from a file, so the line fails before Heronbill even starts. And the line of output is read as a command too.

The repair is short. One block for each command, with nothing else in it. No prompt sign. Real values that work in the practice copy, such as customer C zero two and eighty euros. Then what comes back, in a block of its own. Then one sentence: replace the customer, the amount and the date with yours.

There is a trap. Placeholders feel more correct, because the real values will differ. But a real example can be run, by you and by a checking program, and the sentence under it tells the reader what is theirs.

And one rule with no exception here. A real key or password never goes on a page. Use a practice value.

The page still says the same about adding a bill. The difference is that everything in a command box now runs as it stands.

Your turn. Repair the page about looking up a bill. Then open your own page with the most commands. Paste each one into a clean terminal, exactly as written. Where one fails, or needs your hands first, you have found what your reader would have met.

Run your samples again after each release. A setting that was renamed looks as good on a page as a right one, and it shows itself only when somebody runs it. Better that the somebody is you.

</details>
