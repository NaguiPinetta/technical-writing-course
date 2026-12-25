# Lesson 13.1 · Markdown that travels

**Covers:** what Markdown is; which marks work almost everywhere; which work only on some sites; how to choose. **Does not cover:** reviewing a change to a page (Lesson [13.2](13-2-documents-in-pull-requests.md)), or building a site from the files (Lesson [13.6](13-6-publishing-a-documentation-site.md)).

## 1 · The idea

You pack a phone charger for a trip. At home it fits every socket. Abroad the plug does not go in, though the charger is as good as before.

**Markdown** is a way of writing a page as plain text, with a few marks for headings, lists, links and code. A program turns the marks into a formatted page. The catch: not every program knows the same marks.

The common core has a public specification, **CommonMark**. Headings with `#`, lists, links, emphasis, quotes and fenced code blocks are in it. Around the core are **extensions**: extra marks that one tool or a group of tools added.

Here is a warning about paying a bill, written for one site:

```markdown
> [!WARNING]
> There is ==no undo==.<br>Check the number first.

{% hint style="info" %}
Look at the bill before you pay it.
{% endhint %}
```

GitHub draws the first two lines as a warning box. Elsewhere the reader may see a quote that begins with `[!WARNING]`. The `{% hint %}` lines belong to GitBook; other programs print them as they stand. The equals signs may show up as equals signs.

The same content in the core:

```markdown
**Warning:** there is no undo. Check the bill number first.

Look at the bill before you pay it.
```

It is less decorated, and it reads the same in an editor, on a code site and on a documentation site.

A short map of common marks:

| Mark | Where it comes from |
|---|---|
| `#` headings, lists, links, fenced code | CommonMark |
| Tables, task boxes `- [ ]`, `~~strikethrough~~` | GitHub Flavored Markdown, and many other tools |
| `> [!NOTE]` and `> [!WARNING]` | GitHub and some tools that follow it |
| `{% hint %}` | GitBook |
| `:::note` | Docusaurus and some other site builders |

An extension is not a mistake. If your pages are shown in one place only, and tables help the reader, use tables. Choose knowingly: use the core by default, and add an extension only after you have seen it work in every place where the page is read.

One more habit helps: write the meaning in words as well as in the mark. If a box fails to draw, the word "Warning" is still there.

## 2 · Why it matters

- **A page is read in more places than you plan.** The same file may be open in an editor, on a code site, in a package listing and in a chat window.
- **Failed marks land on the important lines.** Warnings and notes are where writers reach for decoration, so those are the lines that fill with strange signs.
- **Moving becomes work.** If you change the site builder, every private mark has to be found and replaced.

## 3 · Try it

About fifteen minutes. You turn a page full of private marks into one that travels.

1. Open the Check it card after this one. Mark every sign that is not a heading, list, link, emphasis or code.
2. For each sign, write down what it was trying to say: a warning, a note, a line break, a box to tick, a link to another page.
3. Replace each with the core. A warning becomes a paragraph that starts with the word. The double square brackets become an ordinary link to `errors.md`.
4. Put the pay command in a fenced code block, so that it can be copied.
5. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 13.1`. It writes the same text to `~/writing-practice/13-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 13.1 ~/writing-practice/13-1.md`. It looks for the private marks, the warning, the code block and the link. It cannot show you how a particular site draws the page. For that, open the page there.

**What you should see:** (1) Signs from at least four different tools. Before you start, four of the ten points pass. (2) A warning, a note, a line break, a task box and a page link. (3) and (4) The points pass one by one. (5) All ten pass, and the file reads well as plain text in your editor.

## 4 · On your own work

Take the page of your project that has the most decoration. Spend twenty minutes.

- Open it in two places where people might read it, for example your editor's preview and your code site.
- Note what differs.
- Replace only the marks that failed. Leave the tables alone if both places draw them.

## 5 · Check yourself

1. What is CommonMark? **A public specification of the core of Markdown.**
2. Are tables part of CommonMark? **No. They are an extension that many tools support.**
3. What may a reader see where an extension is unknown? **The raw signs, in the middle of the text.**
4. What should a warning contain besides its box or mark? **The meaning in words, such as "Warning".**
5. When is an extension a fair choice? **When you have seen it work wherever the page is read.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write the places where your pages are read, and which extensions you allow. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- CommonMark, a specification of Markdown.
- GitHub Flavored Markdown Spec, which builds on CommonMark and adds tables, task lists and strikethrough.
- The documentation of your site builder, for its own marks.

"Core by default" is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You pack your phone charger for a trip. At home it fits every socket in the house. You arrive, and the plug does not go in. Nothing is broken. The socket is a different shape.

Markdown works like that. You write a page as plain text, with a few marks for headings, lists, links and code. A program turns the marks into a page. But programs do not all know the same marks.

There is a common core with a public specification, called CommonMark. Headings, lists, links, emphasis, quotes and code blocks are in it. Around the core, different tools added their own extras.

Picture the warning about paying a bill in Heronbill, our framing shop's billing program. There is no undo, so the writer wants it to stand out. They use a special warning box from one code site, a hint block from a documentation tool, and double equals signs for highlighting. In its own place, each one looks fine. Anywhere else, the reader sees brackets, percent signs and equals signs in the middle of the most important sentence on the page.

The move is small. Write the word warning, make it bold if you like, and say it: there is no undo, check the bill number first. It reads the same everywhere.

Extras are allowed. Tables are an extra too, not part of the core, and many tools draw them well. If tables help your reader and you have seen them work where the page is read, keep them. The point is to choose knowingly.

A second habit protects you: put the meaning into words, not only into the mark. If the box fails to draw, the word warning is still there.

How do you know which is which? You do not have to learn every tool. Ask where your page will be read: in an editor, on a code site, on a documentation site, in a package listing. Then open it there once. What draws correctly in all of them, you keep. What shows as raw signs, you rewrite in plain words.

Now do it yourself. Take the page in the exercise, find every private mark, ask what it was trying to say, and say it with the core. Then look at your own most decorated page in two places and see what differs.

</details>
