# Style guide

Read this before writing any page. The model is
[Lesson 7.2](../course/modules/m07-guides-and-tutorials/7-2-the-how-to-guide.md), its keys file under `app/keys/` (same path)
and its entry in `app/src/lib/check/modules/m07.js`. Copy their shape and their tone.

## Who reads this
People who build software and have to explain it: developers, founders, product people. They can use a terminal and read a
little code and JSON. They know nothing about technical writing. Many read English as a second language.

## Voice
- Plain English, short sentences, common words. This course teaches clear writing, so every page is an example of it.
  Define every writing term the first time a lesson uses it, and set it in bold there.
- One idea per lesson. Start with something from everyday life, then what happens on the Heronbill page, then the name.
- Say **why** with something the reader can see or try. No "studies show", no invented numbers, quotes, companies or users
  (Heronbill, Alder Frame Shop and its people are the only invented ones). No made-up statistics about reading.
- Say what is a **standard** (name it), what is a **common habit**, and what is **a choice of this course**. Avoid "always" and "never"
  unless it is true. Do not call a text bad, ugly or beautiful. Say what is there and what it causes.
- No em dashes, no exclamation marks, no "Let's dive in". Do not use "simply", "just", "easy" or "obviously" to make
  something sound easy (quoting them as an example is fine, in quotation marks or code).
- British spelling in prose. In Portuguese examples: Brazilian Portuguese, natural, with correct accents.
- They/them for people unless this guide says otherwise: Ines (she) runs the shop, Tomas (he) built Heronbill, Rui (he) answers
  support, half a day per week. The learner is the person who now looks after the documents.

## The thread: Heronbill
Read `practice/heronbill/` completely first: the program, `docs/`, `sources/`, `openapi.yaml`. **Every fact about Heronbill in a lesson
must be true for the program.** Try it before you write it, in a copy (`PRACTICE_ROOT=<your scratch folder> node practice/start.mjs heronbill`),
and paste real output. Facts that are often got wrong:
- `remind` runs only when somebody runs it. It does not run by itself. `REMIND_DAYS` goes from 0 (off) to 30. It was `REMINDER_DELAY` before 1.4.
- With `REMIND_DAYS=3` on the practice date 2027-03-10, `remind` reminds B-105 and B-106 and skips B-104 (no address).
- One reminder for each bill. The `remind` command skips overdue bills and bills due later than the days you set. The API call for one bill (`POST /v1/bills/{id}/reminder`) checks neither: it sends one for an overdue bill too, even when `REMIND_DAYS` is 0. So write these limits as facts about the `remind` command. Commands read the settings each time; a running API must be restarted.
- API: only on this computer, `Authorization: Bearer practice-read` or `practice-write`; `limit` 1 to 50, default 5; `after` for the next page; 60 calls a minute.
- No email is sent: files in `outbox/`. There is no undo for `pay`.
- The planning note, the FAQ, `docs/api.md` and the Portuguese page contain things that are no longer true, on purpose.
Do not change files in `practice/heronbill/`. If you find a real fault there, report it.

Each lesson carries its own starting text (`start` in the module file), usually a piece of `docs/` or `sources/`, or a draft
in their style. Lessons do not depend on what the learner wrote before.

## Links to other courses (link once where it fits, do not repeat them)
Base `https://naguipinetta.github.io/`: `ai-product-course/` (what to build, requirement documents for products, personas, UX writing in AI features,
other countries), `api-design-course/` (designing an API), `git-github-course/` (Git, pull requests, commit messages, README),
`design-course/` (how forms and states look), `running-production-course/` (runbooks), `ai-agents-at-work-course/` (agent files), `ai-agents-course/` (building agents).

## Lesson page template
```
# Lesson N.M · Title

**Covers:** ... **Does not cover:** ... (each pointer names the lesson that does, as a relative link)

## 1 · The idea
## 2 · Why it matters
## 3 · Try it
## 4 · On your own work
## 5 · Check yourself
## 6 · Writing note

<details>

<summary>Sources and further reading</summary>

- ...

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

...

</details>
```
- Length: sections 1 to 6 together 800 to 1,350 words. Video script 350 to 550 words.
- **1 · The idea**: as above, with a before and an after from Heronbill in a fenced block or a quote.
- **2 · Why it matters**: 2 to 4 bullets, each starting with a bold short claim.
- **3 · Try it**: 10 to 20 minutes. Its first line says the time: "About fifteen minutes." Numbered steps that say what to look at, what to
  change and why, using the Check it card that follows. They lead to a passing answer without printing the whole model answer.
  Then, for `page` lessons, one line:
  ``If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs N.M`. It writes the same text to `~/writing-practice/N-M.md`.``
  Then a paragraph that starts exactly with `**Check your work:**`: the Check it card after this one, and for `page` lessons
  `node ~/technical-writing-course/practice/check.mjs N.M ~/writing-practice/N-M.md`. Say what it can check and what it cannot (truth, tone, usefulness).
  Then a paragraph that starts exactly with `**What you should see:**`, numbered to match the steps. True to what happens: run the check on `start` and on `sample`.
- **4 · On your own work**: the same move on a document, tool or project of the reader. One change, its time in minutes, and what to leave alone.
- **5 · Check yourself**: 4 or 5 numbered questions, each on one line with its answer in bold: `1. Question? **Answer.**`
- **6 · Writing note**: one thing to write in section N (the module number) of the [writing record](../course/kit/writing-record.md), marked decided, guess (?) or open.
- The headings "Try it", "Check yourself" and "Writing note" are exact: the app turns them into special cards.
- Sources: name a standard or public guide only if you are sure it exists under that name (for example OpenAPI Specification 3.1, RFC 2119 and
  RFC 8174 for "must" and "should", WCAG 2.2 criteria with number and name, Keep a Changelog, Semantic Versioning, Diátaxis, CommonMark, Unicode CLDR).
  No links to pages you have not seen. Say which parts are this course's own choice.
- Ideas only, never wording, may come from the older course in `{old-course}` (its place is in your task).

## Check it entries (`app/src/lib/check/modules/mNN.js`)
Every lesson has exactly one. Kinds, rules and arguments: `app/src/lib/check/README.md`. Prefer `page` where the learner writes or repairs a
text, `answers` where they look, sort or decide, `sections` for a plan or a brief. `sample` must pass, and it must also be a text a good
editor would sign: true, complete, clear. `start` and every text in `wrongs` must fail. For `page`, wrongs should be plausible texts a learner might hand in.
Each hint says what to do next. Do not write a rule that rejects a reasonable good answer: think of three different good answers and make sure they pass.

## Video script
Read aloud by one voice, 350 to 550 words, no headings, no lists, no code. The same story as the page with the same example, in spoken sentences: an
everyday picture, what we see at Heronbill, the move, one trap, what changed, what to do now. File and setting names as people say them ("the settings file",
"remind days"). No "in this video", no "welcome back". Nothing that the page does not have.

## Module README template
```
# Module N · Title

One or two sentences: what this module is about.

| | Page | Time |
|---|---|---|
| N.1 | [Title](N-1-slug.md) | 25 min |

**By the end of this module** you can ...

**Adds to the writing kit:** the [tool](../../kit/<stem>.md).

## Milestone: use it on your own work

- **You can now:** one line.
- **Tool:** [name](../../kit/<stem>.md), and where it goes in your project.
- **Record section:** N, what it now holds.
- **Done when:** 3 to 5 checkboxes (`- [ ] ...`) that someone else can check in a few minutes.
```

## Kit tool page (`course/kit/<stem>.md`)
Title; one paragraph with the question it answers, which module builds it and where it goes in a project; then the tool itself: a checklist, a table
to fill in, or a template in a fenced block, with a short filled example from Heronbill. End with "Done when". 250 to 700 words.

## Keys files (`app/keys/<same path as the lesson>.md`)
The app shows each lesson as short key-point cards. Format, exactly:
```
# Key points · N.M Title

## What this lesson covers
at: <a phrase copied word for word from the Covers line>
One to three short lines, max 60 words.

## <Key title>
at: <a phrase copied word for word from the passage this key summarises>
...
```
Rules (checked by `npm test`): every reading card must contain the `at:` phrase of at least one key; each phrase is in exactly one reading card; max 60
words per key. Reading cards are the lesson split at `##` headings and then into pieces of about 150 words. "Try it", "Check yourself" and "Writing note"
need no keys. Pick phrases of 5 to 12 words without links or code. Typically 8 to 13 keys. To see the reading cards:
`cd app && node scripts/read-cards.mjs modules/<module>/<lesson>.md`.
