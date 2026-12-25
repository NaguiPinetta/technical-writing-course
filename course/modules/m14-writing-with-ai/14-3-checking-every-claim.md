# Lesson 14.3 · Checking every claim

**Covers:** splitting a draft into claims; checking each against a source; writing a verdict; what to do with claims you cannot check. **Does not cover:** getting a better first draft (Lesson [14.2](14-2-giving-it-facts-not-hopes.md)), or wording (Lesson [14.4](14-4-removing-the-machine-voice.md)).

## 1 · The idea

The bill at a restaurant looks right. The total is neat and the paper is printed. You still find the second coffee you did not order by going down it line by line.

A **claim** is one thing a text says is so, that could be wrong. Checking means taking the claims one at a time and putting a source beside each.

**Saved answer, written for this course:**

> Heronbill sends reminders every night. You choose how early with `REMIND_DAYS`, from 0 (off) to 30. Each bill gets one reminder, and overdue bills get a second, firmer one. `remind --dry-run` shows who would get a reminder and sends nothing. The API returns 5 bills unless you set `limit`, which can be up to 100. If you mark the wrong bill as paid, run `node heronbill.mjs pay B-109 --undo`.

True and false sentences sit side by side in the same calm tone. Nothing in the style tells them apart.

Make a table with three columns: the claim, the source, the verdict.

| Claim | Source | Verdict |
|---|---|---|
| Bills returned without `limit`: 5 | `openapi.yaml`, `default: 5` | true |

Use three verdicts. **True:** the source says so. **Wrong:** the source says otherwise. **Not found:** no source says either. A claim that is not found does not go out as it is. Ask somebody, try it, or cut it.

Prefer sources in this order: what the program does when you run it, then its code or API definition, then what a person who built it says, then old documents. This order is a choice of this course. A planning note records what somebody meant to build.

Commands deserve care. Run them on a copy. A program may accept a word it does not know and carry on. A command that runs without an error has not shown that each of its parts did something.

Split sentences that hold two claims. "The API returns 5 bills by default and up to 100" holds one true claim and one wrong one, and a single verdict would hide that. Watch the small words too: every, never, automatically, all. Each is a claim of its own.

## 2 · Why it matters

- **A draft can be fluent and wrong at once.** Reading for flow will not find it.
- **One invented command can change data.** A reader trusts what is in a code block.
- **The table shows what is left.** "Three rows not found" is a task list; "I looked it over" is not.
- **Somebody can check your check.** The source column lets a reviewer open the same place.

## 3 · Try it

About twenty minutes. You check the saved answer above, on a copy of Heronbill.

1. Make a fresh copy with `node ~/technical-writing-course/practice/start.mjs heronbill`, or use one you can throw away.
2. Run `node heronbill.mjs help` and look for each command and option the answer names.
3. Try the last command, then `node heronbill.mjs bill B-109`.
4. Search `openapi.yaml` for `limit` and `heronbill.mjs` for `REMIND_DAYS`, and read `sources/interview-tomas.md` about late bills.
5. Open the Check it card after this one. Fill the source and the verdict in each row. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 14.3`. It writes the same text to `~/writing-practice/14-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 14.3 ~/writing-practice/14-3.md`. It looks at your seven verdicts and whether any are left open. It cannot tell whether you opened the sources you name.

**What you should see:** (1) and (2) The help lists no option called `--undo`. (3) The command prints "B-109 paid". The bill is now paid: the program ignored `--undo` and paid it. (4) `maximum: 50`, a check that refuses more than 30 days, and no reminder after the date. (5) Before you start, one of the nine points passes. At the end all nine pass.

Keep the finished table with the draft. When the product changes, the source column shows which sentences to open again.

## 4 · On your own work

Take something an AI tool wrote for you, or a page you wrote from memory. Spend twenty minutes.

- List the first eight claims.
- Put a source beside each, and a verdict.
- Cut or ask about every "not found".

## 5 · Check yourself

1. What is a claim? **One statement that could be wrong.**
2. What are the three verdicts? **True, wrong and not found.**
3. Which source comes first? **What the program does when you run it.**
4. A command ran without an error. Did every option work? **Not necessarily. The program may ignore what it does not know.**

## 6 · Writing note

In section 14 of your [writing record](../../kit/writing-record.md), write who checks the claims of a draft before it goes out. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The claim table in the [AI writing brief](../../kit/ai-writing-brief.md).

The three verdicts and the order of sources are choices of this course. The saved answer was written for this course, with mistakes put in on purpose. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

The restaurant bill looks fine. It is printed, the total is neat. And you find the second coffee you never ordered only by going down it line by line.

A draft needs the same. A claim is one thing the text says is so, and that could be wrong. You take them one at a time, put a source next to each, and write a verdict.

The saved answer about Heronbill has true and false sentences in the same calm voice. Reminders are sent every night: wrong, somebody has to run the command. The setting goes up to thirty: true. Overdue bills get a second reminder: wrong. The server gives up to one hundred bills: wrong, the limit is fifty.

And the last one is the worst. It says that if you marked the wrong bill as paid, you run the pay command with an undo option. Try it on a copy. The program prints that the bill is paid. There is no such option. The program ignored the word it did not know and did the very thing you wanted to reverse.

So a command that runs without an error has proved little. Look at what changed afterwards, and check the list of commands.

Use three verdicts: true, wrong, and not found. The third one matters. If no source says it, it does not go out as it is. Ask, try, or cut.

You will be tempted to check only the claims that sound doubtful. A wrong guess often sounds sensible, so check every row.

Two more habits. Split a sentence that holds two claims, because one verdict cannot cover a true half and a false half. And watch the small words, such as every, never and automatically. Each of them is a claim of its own, and they are often the part that is wrong. Keep the finished table, so that you know which sentences to open again when the product changes.

Now fill the table yourself, on a copy you can throw away. Then take something you had drafted for you, list its first eight claims, and see how many have a source.

</details>
