# Lesson 18.7 · AI drafts, a person approves

**Covers:** a change proposal with old text, new text and source; what a model may draft; how a person checks and approves it. **Does not cover:** removing the machine voice (Lesson [14.4](../m14-writing-with-ai/14-4-removing-the-machine-voice.md)), or review in pull requests (Lesson [13.2](../m13-documents-next-to-the-code/13-2-documents-in-pull-requests.md)).

## 1 · The idea

A tailor shortening trousers does not cut at once. They pin the fold, you look in the mirror, and then the scissors come out. The pins show the change before it is made, and they can be moved.

A **change proposal** is the pinned version of a page edit. It shows:

- the **old text**, copied exactly,
- the **new text**,
- the **source** that supports the new text,
- a line for **approval**, with a person's name and a date.

For the API page of Heronbill, as you find it:

```
## docs/api.md
Old text: - GET bills - gets bills. Parameters: status, limit (max 100), after
New text: - GET /v1/bills lists bills. Parameters: status, limit (1 to 50, default 5), after.
Source: sources/changes-1.4.md, change 67, and heronbill.mjs
Approved by:
```

The script from Lesson [18.5](18-5-from-a-release-to-a-list-of-pages-to-change.md) writes empty proposals, one for each page it found a reason for:

```
mkdir ~/writing-practice/heronbill/pipeline
node ~/technical-writing-course/practice/pipeline.mjs ~/writing-practice/heronbill --out pipeline/proposals.md
```

The name after `--out` is a place inside your copy. The first line makes the folder; leave it out if you have one.

A model can fill them. The request matters:

```
For each proposal, copy the old text exactly. Write the new text using only the facts below.
Name the fact for each claim. If no fact covers it, write "open" and do not guess.
Leave "Approved by" empty.
```

Models still add things. In the **saved answer, written for this course**, the new API text says "default 10". No fact says so: the program returns 5 bills when you give no limit. The FAQ answer says "Yes, after seven days", with the source "the usual practice of billing tools". That is no source at all.

The person who approves reads each new claim against its source, tries what can be tried, and then signs. Only then does the page change. Nothing in the pipeline publishes by itself.

**After the signature**, a person replaces the old text on the page with the new text, runs the commands the page shows, and does the same for each translation (Lesson [17.7](../m17-localization/17-7-keeping-every-language-in-step-with-the-release.md)). If your pages live in Git, each signed proposal can be one commit, with the source line in its message.

**What the approver checks**, in this order: the old text matches the page; each claim in the new text has a source you opened; names and numbers were tried; nothing else changed; no private data slipped in. Keep rejected proposals with a line saying why. After three releases, the reasons show what to add to your request, such as "never state a default that is not in the facts".

## 2 · Why it matters

- **A diff is small to read.** You judge one sentence against one source, not a rewritten page.
- **Old text protects you from invisible edits.** If the model changed more than the lines shown, you see it.
- **A source line exposes invention.** A vague source means a claim to remove or check.
- **A name makes it someone's job.** An unsigned line stays unpublished.

## 3 · Try it

About twenty minutes. You check a saved proposal with two invented claims.

1. Open the Check it card after this one.
2. Test the first claim. In one terminal run `node heronbill.mjs serve`. In a second run `curl -H "Authorization: Bearer practice-read" http://localhost:4180/v1/bills` and count the bills. Stop the server with Ctrl+C.
3. Repair the new text for `docs/api.md`.
4. For `docs/faq.md`, set `REMIND_DAYS=3` and run `node heronbill.mjs remind` twice. Then read change 69.
5. Repair the answer and its source.
6. Leave "Approved by" empty. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 18.7`. It writes the same text to `~/writing-practice/18-7.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 18.7 ~/writing-practice/18-7.md`. It checks the two planted claims and the shape. It does not read the old text for you.

**What you should see:** (2) Five bills, although there are more. (3) to (6) "7 of 7 points pass". The saved proposal passes three points: the title, the three lines for both pages and the empty approval.

## 4 · On your own work

Give it twenty-five minutes.

- Take one page from your impact list. Write one proposal by hand.
- Ask a model to write one for a second page, with your facts.
- Check every claim in it against a source.
- Publish only what you signed.

## 5 · Check yourself

1. What four lines does a proposal have? **Old text, new text, source, approved by.**
2. What was invented about the API? **A default of 10; it is 5.**
3. What should the model write without a fact? **Open, not a guess.**
4. Who publishes? **A person, after checking.**
5. Why copy the old text exactly? **So that you can see exactly what changes.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write who approves your proposals and where they are kept. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The `limit` parameter and its default are described in `practice/heronbill/openapi.yaml`, an OpenAPI Specification 3.1 file.

The proposal shape is a choice of this course. The saved answer was written for this course. All text and examples are original.

</details>

<details>

<summary>Video script</summary>

A tailor who shortens your trousers does not cut first. They pin the fold, you look in the mirror, and then the scissors come out. Pins can be moved. A cut cannot.

A change proposal is the pinned version of an edit. It has the old text, copied exactly, the new text, the source that supports the new text, and an empty line where a person will sign.

For the programming interface page of our shop, the old line says the highest limit is one hundred. The new line says from one to fifty, five if you give none. The source is change sixty seven and the program.

A model can draft these. Tell it to use only the facts you give, to name the fact behind each claim, and to write open where there is none.

And then read what comes back. A saved answer written for this course claims that the default is ten. It is not. Start the server, ask for the bills without a limit, and you get five. The same answer says you can send another reminder after seven days, and gives as its source the usual practice of billing tools. That is not a source. It is a guess. The program sends one reminder for each bill.

An invented default looks exactly like a true one. The only thing that separates them is the source you open.

So the person who approves does three things. Reads each claim against its source. Tries what can be tried. Signs, or sends it back. Only then does the page change, first in English and then in each translation. Nothing in this pipeline publishes on its own, and that is a design choice, not a missing feature.

Check in a fixed order. Does the old text match the page? Does every claim have a source you opened? Were the names and numbers tried? Did anything else change? Did any private data slip in? Keep the rejected proposals with a reason. After a few releases, the reasons tell you what to add to your request.

Start with one page. Write a proposal by hand, then let a model write the next, and compare how long the checking takes.

</details>
