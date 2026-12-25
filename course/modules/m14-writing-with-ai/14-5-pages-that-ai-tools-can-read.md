# Lesson 14.5 · Pages that AI tools can read

**Covers:** why a section should make sense on its own; plain Markdown and exact names; what llms.txt is and is not. **Does not cover:** the marks that travel between sites (Lesson [13.1](../m13-documents-next-to-the-code/13-1-markdown-that-travels.md)), or building your own assistant over your pages (Module [18](../m18-a-documentation-pipeline-with-ai/README.md)).

## 1 · The idea

A page torn from a cookbook lies on the table. It says "add the rest and bake as before". Before what? The rest of what? The page was fine inside the book.

Readers land in the middle of your pages, from a search. AI tools often do something similar: they pick out a piece of a page and answer from that piece. A **self-contained section** makes sense to someone who has read nothing else.

Here is a section of an imagined Heronbill page:

```markdown
### Setting it

As mentioned above, set it to 3 and run it again.
This also applies to the other one.
```

**Saved answer, written for this course,** from a tool that was given only this section and asked how to turn on reminders:

> Set the limit to 3 and restart the API.

It is wrong, and the section gave it nothing to be right with. A person would be as lost.

The same section, standing alone:

```markdown
### Turn on reminders in Heronbill 1.4

In `settings.txt`, set `REMIND_DAYS=3`. Then run `node heronbill.mjs remind`.
```

Four habits do most of the work:

- **A heading that names the task and the thing,** not "Setting it".
- **Exact names:** the file, the setting, the command, the error code.
- **No pointing elsewhere in the page** with "above", "the other one" or "as before". Name the thing, or link to it.
- **Plain Markdown,** with text for anything that a picture shows.

You may hear of **llms.txt**. It is a proposal: a Markdown file at the root of a site that lists the main pages with short descriptions, for AI tools to read. It is not a standard, and you cannot count on a given tool to read it. It does no harm to have one if your pages are already good. It does not repair pages that are unclear.

Also do not write one version for people and a hidden one for machines. They drift apart, and nobody reads the hidden one to check it.

Self-contained does not mean everything in every section. It means enough to act safely: the names, the version where it matters, and any warning that belongs to this step. The longer story can be a link. If a section warns that paying has no undo, keep that warning next to the pay command, not only at the top of the page.

## 2 · Why it matters

- **You do not control where a reader starts.** A search result or a quoted piece may be all they see.
- **A tool repeats what it was given.** A vague piece leads to a confident, vague or wrong answer.
- **Exact names connect the question to the page.** Someone who types `REMIND_DAYS` or E13 finds it only if the page says it.
- **The same work serves people.** A screen reader user jumping between headings gains too.

## 3 · Try it

About fifteen minutes. You make another weak section stand alone. It is about the API that will not start.

1. Open the Check it card after this one. List every word that points to something you cannot see.
2. See the problem yourself. Run `node heronbill.mjs serve` in one terminal of your practice copy and again in a second one. Read the error, then request S-16 in `sources/support-requests.csv`.
3. Write a heading that names the error. Say which version it is for, what the error means, the whole command with another port, and the address that callers now use.
4. Read your section as if it were the only text you had. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 14.5`. It writes the same text to `~/writing-practice/14-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 14.5 ~/writing-practice/14-5.md`. It cannot tell whether a section is understood by itself. Show it to somebody who has not seen the lesson.

**What you should see:** (1) "It", "above", "something else", "the other number", "as before". Before you start, two of the eight points pass. (2) "Error E31: Port in use". (3) The points pass one by one. (4) All eight pass. Stop the first API with Ctrl+C.

## 4 · On your own work

Pick the page that people find by search most. Give it twenty minutes.

- Read one section in the middle with the rest covered.
- Replace each pointer with the name of the thing.
- Make each heading say its task. Do not add an llms.txt file yet if the pages still have these faults.

## 5 · Check yourself

1. What is a self-contained section? **One that makes sense without the rest of the page.**
2. Is llms.txt a standard? **No. It is a proposal.**
3. Why write exact names? **So that a search or a question for that name finds the section.**
4. Why not keep a hidden version for machines? **It drifts apart, and nobody checks it.**

## 6 · Writing note

In section 14 of your [writing record](../../kit/writing-record.md), write which pages a tool or a search is most likely to quote, and whether their sections stand alone. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The llms.txt proposal, published at llmstxt.org.
- CommonMark, a specification of Markdown.

The four habits are a choice of this course. The saved answer was written for this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A page torn out of a cookbook lies on the table. It says, add the rest and bake as before. The rest of what? Before what? Inside the book it made sense.

Your pages get torn out too. A search drops a reader into the middle. An AI tool may pick out one piece and answer from that piece alone.

Picture a Heronbill section headed setting it. It says, as mentioned above, set it to three and run it again. In the saved answer for this lesson, a tool given only that piece says to set the limit to three and restart the server. That is wrong, and the piece gave it no way to be right. A person would be just as lost.

A section that stands alone has a heading that names the task. It gives exact names: the settings file, remind days, the remind command. It does not say above, or the other one. It says the thing. And it is written in plain Markdown, with words for anything a picture shows.

You may hear about a file called llms dot text. It is a proposal for a list of your main pages that AI tools could read. It is not a standard, and you cannot count on any tool to read it. It will not repair a page that is unclear.

Do not write a special hidden version for machines. It drifts away from the real one, and nobody reads it to notice.

Standing alone does not mean repeating everything. It means enough to act safely. The names, the version where it matters, and any warning that belongs to this step. If paying a bill cannot be undone, say so beside the pay command, not only at the top of the page. The longer story can be a link.

The same work helps a person who jumps from heading to heading with a screen reader.

Now take the weak section in the exercise, about a server that will not start, and rewrite it so that it could be the only thing somebody reads. Then pick the page that gets searched most in your own project, cover everything but one section, and read it cold.

</details>
