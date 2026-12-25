# Lesson 18.5 · From a release to a list of pages to change

**Covers:** reading a change list into a list of affected pages; using a small search script and its limits; including translations. **Does not cover:** writing the new text (Lesson [18.7](18-7-ai-drafts-a-person-approves.md)), or release notes (Lesson [15.1](../m15-announce-and-explain/15-1-release-notes-people-read.md)).

## 1 · The idea

A shop changes its opening hours. The door sign is updated. A week later somebody stands outside at nine because the old hours are still on the leaflet and on the answering message. Nobody forgot the change. Nobody made a list of the places that say the hours.

An **impact list** is that list: for each change in a release, the pages that have to change, or a note that none does.

The release is `sources/changes-1.4.md`, six changes. A script finds some of the places. Copy Heronbill, then run:

```
node ~/technical-writing-course/practice/pipeline.mjs ~/writing-practice/heronbill
```

It reads the change list for old names and values, and prints:

```
## Pages that mention an old name or value

- docs/api.md, line 9: 100 (change 67: the old value)
- docs/pt-BR/reminders.md, line 5: REMINDER_DELAY (change 64: now called REMIND_DAYS)
- docs/release-notes.md, line 6: REMINDER_DELAY (change 64: now called REMIND_DAYS)
```

Three lines, and two lessons in them. `release-notes.md` should name the old setting, since it records the rename. A mention is not a fault. And `docs/reminders.md` is missing from the list, although it is the page that most needs change 64. It says "Simply set the delay variable" and never writes the name. A search finds words that are written. It cannot find a page that should have said something and did not.

So read the change list, row by row:

| Change | Question | Pages |
|---|---|---|
| 64 rename | Who switches reminders on? | `reminders.md`, its Portuguese page |
| 66 trial run | Who wants to check first? | `reminders.md`, its Portuguese page |
| 67 limit 50 | Who pages through bills? | `api.md`; `errors.md`, which has no E13 |
| 69 E32 | Who reads error codes? | `errors.md`, which has no E32 |
| 61 and 70 | Who notices? | no page |

The script runs no command, sends nothing and changes no page. It prints. With `--out` and a new file name, it also writes a file of empty proposals. It writes only inside your copy, and refuses a file that exists. You can read it: it is a short file, `practice/pipeline.mjs`.

You can add words of your own with `--old`, for names the change list does not give in that form. Try `--old "delay variable"`, the wording of the old reminders page. It finds `docs/reminders.md`, but only because you had read the page and knew what to look for. That is the order of work: read first, then search for what you learned.

## 2 · Why it matters

- **A missed page keeps the old truth.** The Portuguese page did.
- **A search alone gives false calm.** An empty result means the words are absent.
- **"No page" is an answer.** It shows that you considered the change.
- **The list sizes the work.** You know what has to be done before the release goes out.

## 3 · Try it

About twenty-five minutes. You build the impact list for 1.4.

1. Make a copy with `node ~/technical-writing-course/practice/start.mjs heronbill` if you have none.
2. Run the script on it. Read the three mentions.
3. Open the Check it card after this one. Add a row for each change.
4. For each, ask who notices and what they read. Write the page, or "no page".
5. Add the Portuguese page for the rename.
6. Add a line about the mention in `release-notes.md`. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 18.5`. It writes the same text to `~/writing-practice/18-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 18.5 ~/writing-practice/18-5.md`. It checks the pages the sources point to. It cannot know pages you have elsewhere, such as a website.

**What you should see:** (1) A new folder `heronbill`, or a message that it exists. (2) The three lines above. (3) to (6) "8 of 8 points pass". The starting table passes one point, the title.

## 4 · On your own work

Give it twenty-five minutes.

- Take your last release. List its changes.
- For each, write who notices and what they read.
- Search your pages for the old names. Note what the search missed.
- Fix nothing yet. Finish the list first.

The script can read your project too. It needs a folder with `docs/` (your pages, as `.md` files) and `sources/` (a file called `changes-` plus the version, such as `changes-2.0.md`). In that file, write each change as a table row that starts with its number, and state a rename the way Heronbill does: `` `OLD_NAME` is now called `NEW_NAME` ``. For everything else, use `--old`.

## 5 · Check yourself

1. What is an impact list? **For each change, the pages to change or "no page".**
2. Why is a mention not always a fault? **Release notes rightly name the old setting.**
3. What does a search miss? **Pages that should say something and use other words.**
4. Which page is easy to forget? **The translated one.**
5. What does the script change? **No page. It prints, and writes a new file only when asked.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write the places besides your pages that state facts about your product. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Keep a Changelog is a public convention for change lists that sorts changes by kind.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A shop changes its opening hours. The sign on the door is updated. A week later somebody waits outside at nine, because the leaflet and the phone message still give the old time. Nobody forgot the change. Nobody listed the places that state the hours.

A release needs that list. For each change, the pages to edit, or a note that none does.

The framing shop's release has six changes. A small script reads the change list, picks out the old names and values, and looks through the pages. It finds the old setting on the Portuguese page and in the release notes, and the old limit of one hundred on the page about the programming interface.

Two lessons hide in that short answer. The release notes should mention the old name, because they record that it was renamed. A mention is not automatically a fault. And the English page about reminders does not appear at all, although it is the one that matters most. It talks about a delay variable and never writes the name. A search finds words that are there. It cannot find a sentence that ought to be there.

So you read the change list as a person, row by row, and ask who notices this and what do they read. The new trial run belongs on the reminders page, in both languages. The error for a second reminder belongs on the error page, which does not list it yet. Two changes nobody notices get the words no page. That is a real answer, because it shows you looked.

The script itself is modest on purpose. It runs no commands, sends nothing and changes no page. You can open it and read it.

Do not trust an empty result. No matches only means those letters are absent.

You can give the script extra words to look for. If you add delay variable, the wording of the old page, it finds the reminders page. But you only knew those words because you had read it. Reading comes first, and searching spreads what you learned.

Take your own last release. List its changes, write who notices each, then search, and compare what you found with what you searched.

</details>
