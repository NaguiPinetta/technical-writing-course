# Lesson 16.2 · Titles, descriptions and one true address

**Covers:** the title and description of a web page; one canonical address; the canonical link and OpenGraph tags, with their HTML. **Does not cover:** how search engines order results, headings inside the page (Lesson [3.3](../m03-structure/3-3-headings-people-can-scan.md)), or publishing the site (Lesson [13.6](../m13-documents-next-to-the-code/13-6-publishing-a-documentation-site.md)).

## 1 · The idea

A library book has a label on the spine and a card in the catalogue. Neither is the book. You use them to decide whether to take it from the shelf.

A web page has labels like that. They sit in the `head`, the part of the page file that is not shown in the page itself. Suppose a guide about adding bills is published at `https://docs.example.com/heronbill/add-a-bill` (an example address).

```html
<head>
  <meta charset="utf-8">
  <title>Add a bill from the command line · Heronbill</title>
  <meta name="description" content="Add a bill for a customer with one command, and check that the amount and date are right.">
  <link rel="canonical" href="https://docs.example.com/heronbill/add-a-bill">
  <meta property="og:title" content="Add a bill from the command line">
  <meta property="og:description" content="One command, and how to check what it saved.">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://docs.example.com/heronbill/add-a-bill">
  <meta property="og:image" content="https://docs.example.com/heronbill/add-a-bill.png">
  <meta property="og:image:alt" content="A terminal with the add command and the answer: B-113 added.">
</head>
```

**Title.** The text of the browser tab, and often the clickable line in search results. Make it different on every page. "Docs" on twenty pages tells nobody which tab is which.

**Description.** A sentence or two about what the reader gets. A search engine may show it under the title, or may write its own text from the page.

**Canonical link.** The same page is often reachable at several addresses, for example with `?from=newsletter` at the end. A **canonical link** names the one you consider the real one. It is defined in RFC 6596. Search engines treat it as a strong hint, not as an order. Write the full address, starting with `https://`.

**OpenGraph tags.** When someone pastes a link into a chat or social network, many of them build a small preview. They read tags from the **Open Graph protocol**, which names four basic ones: `og:title`, `og:type`, `og:image` and `og:url`. `og:description` is optional. If you give a picture, add `og:image:alt`, a text for people who cannot see it. Note that they use `property`, not `name`. Give `og:url` the same address as the canonical link.

**One true address** also means: one page for one topic. If an old and a new page both explain reminders, a tag does not fix that. Lesson [16.6](16-6-updating-and-retiring-old-pages.md) does.

## 2 · Why it matters

- **The title is read before the page.** In a tab bar or a result list it is often all the reader has.
- **A preview can mislead.** Without these tags a chat may show a random line or nothing.
- **Copies split attention.** With two addresses, people share and bookmark both, and nobody can tell which one will last.
- **A wrong canonical link hides pages.** If every page points to the home page, you have said that they are all copies of it.

## 3 · Try it

About twenty minutes. You repair the head of the reminders page.

1. Open the Check it card after this one. The text in the box holds a head with a title and a description that could belong to any page.
2. Write a title that names what the reader can do, followed by the product name.
3. Write a description of one or two sentences that says what the reader gets.
4. Add the canonical link with the full example address, starting with `https://docs.example.com/`.
5. Add `og:title`, `og:type`, `og:image` and `og:url`. Make `og:url` the same address as the canonical link. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 16.2`. It writes the same text to `~/writing-practice/16-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 16.2 ~/writing-practice/16-2.md`. It reads the text of the tags. It does not open the address, check that the picture exists, or render a preview. On a published page, look at the page source and paste the link into a chat to yourself.

**What you should see:** (1) Title "Docs", description "Documentation." Before you start, only the point about one heading passes. (2) and (3) The title and description points pass. (4) The canonical point passes. (5) All points pass when both addresses match.

## 4 · On your own work

Take one published page of yours. Give it twenty minutes.

- Open its source and find the title, description and canonical link.
- Rewrite the title and description so that they fit this page only.
- Check that the canonical address opens this page.
- Before you change a value, note the old one.

If your site tool writes the head for you, find the setting that fills each tag rather than editing the output.

## 5 · Check yourself

1. Where do these tags live? **In the head of the page.**
2. What does a canonical link name? **The one address you consider the real one.**
3. Is it an order to search engines? **No, a hint.**
4. Which four tags does the Open Graph protocol name as basic? **Title, type, image and url.**
5. Can the description shown in results differ from yours? **Yes.**

## 6 · Writing note

In section 16 of your [writing record](../../kit/writing-record.md), write the address you consider the true one for your main page. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 6596, The Canonical Link Relation.
- The Open Graph protocol, which names the basic tags `og:title`, `og:type`, `og:image` and `og:url`.
- RFC 2606 reserves `example.com` for examples.

How each search engine or chat uses these tags is up to them and can change. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A library book has a label on its spine and a card in the catalogue. Neither one is the book. You use them to decide whether to take it down.

A web page has labels like these, in a part of the file called the head, which you do not see in the page. Imagine a guide about adding bills in Heronbill, the billing program of this course, published at an example address.

First, the title. It is the text of the browser tab, and often the line you click in search results. Say what the reader can do, add a bill from the command line, then the product name. If twenty pages are all called docs, nobody can tell the tabs apart.

Second, the description. One or two sentences about what the reader gets. A search engine may show it, or may write its own.

Third, the canonical link. One page can often be reached by several addresses. The canonical link names the one you consider real. Search engines treat it as a strong hint, not as an order. Write the whole address, starting with https.

Fourth, the Open Graph tags. When someone pastes your link into a chat, many chats build a little preview from these tags. The protocol names four basic ones, for the title, the type, the picture and the address. Give the preview address the same value as the canonical link.

A common mistake is to point every page's canonical link at the home page. You have then said that all your pages are copies of it.

One more thing. If an old page and a new page both explain reminders, no tag will fix that. That is a job for updating and retiring pages.

Why bother? The title is often all a reader has, in a row of tabs or a list of results. And a chat that finds no tags may show a random line from your page, or nothing at all.

Now repair the head of another page, the one about reminders. Change the title from docs, write a description that fits this page only, add the canonical link and the four tags, and check that both addresses match. Then open the source of one of your own pages and see what it says today.

</details>
