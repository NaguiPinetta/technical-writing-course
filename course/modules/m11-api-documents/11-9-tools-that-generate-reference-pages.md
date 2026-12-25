# Lesson 11.9 · Tools that generate reference pages

**Covers:** the kinds of tool that make reference pages; how to choose from where your facts live; what to check before you rely on one. **Does not cover:** publishing a whole documentation site (Lesson [13.6](../m13-documents-next-to-the-code/13-6-publishing-a-documentation-site.md)) or what to write into the source (Lesson [11.3](11-3-from-api-definition-to-reference-page.md)).

## 1 · The idea

Before buying a printer, you ask what you print: photos, long documents or parcel labels. The best one for photos is a poor choice for labels.

A **generator** is a tool that makes pages from a source: a definition file, comments in code, or text files. It saves typing. It writes no facts. Four kinds matter here.

**Definition viewers** take an OpenAPI file and show it as a reference page in the browser. Redoc and Swagger UI are two. Swagger UI can also let the reader send a request from the page. Input: a definition file. Output: one reference view.

**Code comment tools** read the source code and the notes written beside its functions. TypeDoc does this for TypeScript, Javadoc for Java, and Sphinx can do it for Python. Input: your code. Output: pages for people who call those functions.

**Site generators** turn a folder of text files into a site with a menu and links. Docusaurus and Sphinx are two. Some can show an API definition with an extension. Choose one when guides and reference must live together.

**Writing by hand.** A short table in a Markdown file is a valid choice. Heronbill has nine commands, and its own help text fits on one screen:

```
Heronbill 1.4.0

  bills [--status open|overdue|paid]   list bills
  bill <id>                            show one bill
  add --customer <id> --amount <n> --due <yyyy-mm-dd>
  ...
```

To choose, ask five questions:

1. **Where do the facts live?** Definition, comments or your head.
2. **What must be published together?** One reference, or guides too.
3. **Can readers send real requests?** A "try it" button sends from the browser. It needs a key typed into a page, and the API must allow calls from that page. Heronbill's API answers only calls from its own computer, and it gives web pages no permission to call it. The button on a published page would fail.
4. **What do you get out?** Plain files you can host anywhere, or a service that keeps your content.
5. **Who will update it?** A tool that needs a build step needs somebody who can repair the build.

Try two candidates on your real file for an hour. Look at a parameter with limits, an error reply and a phone screen. Whatever you choose, check what it leaves out. A tool may not show every field of the definition, and none can show what you did not write.

This course names tools as examples, not as advice. Read their current documentation before you choose.

## 2 · Why it matters

- **The source decides the upkeep.** Pages made from the file that changes with the code stay closer to it.
- **A tool can hide an empty page.** A good layout around "OK" and "Not found" still tells nothing.
- **A try button can do real things.** Against a live API, it can pay a real bill.
- **Leaving has a cost.** Text in Markdown and OpenAPI can move to another tool more easily than text typed into a service.

## 3 · Try it

About fifteen minutes. You choose a kind of tool for four cases.

1. Look at `openapi.yaml` in your copy and run `node heronbill.mjs help`.
2. Open the Check it card after this one. For each case, ask where the facts live.
3. Then ask what must be published with them.
4. Write viewer, comments, site or hand for A to D, and press Check.

**Check your work:** use the Check it card after this one. It compares your four words. Real projects can mix kinds, for example a viewer inside a site.

**What you should see:** (1) A definition file with few descriptions, and a short help text. (2) and (3) One case has only a definition, one has notes in code, one is mostly guides and one is a short list. (4) "4 of 4 right".

## 4 · On your own work

Look at the reference of one project of yours. Give it about thirty minutes.

- Answer the five questions in a few lines.
- If you have a definition file or code comments, try one tool on them on your own computer.
- Note what is missing on the result and add it to the source.

Do not move your whole documentation today.

## 5 · Check yourself

1. What does a definition viewer need? **A definition file, such as OpenAPI.**
2. What does a code comment tool read? **The source code and the notes in it.**
3. When is a site generator the better fit? **When guides and reference have to live together.**
4. What can no generator do? **Add facts that nobody wrote.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write which kind of tool makes your reference, and who repairs it when it breaks. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The documentation of Redoc, Swagger UI, Docusaurus, Sphinx, TypeDoc and Javadoc.

The four kinds and five questions are this course's way of sorting. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Before you buy a printer you ask what you print. Photographs, long documents or parcel labels. The finest photo printer is a poor label printer.

Tools that generate reference pages are the same. They make pages from a source. They save typing, and they write no facts.

There are four choices to know.

A definition viewer takes a definition file and shows it as a reference in the browser. Redoc and Swagger U I are two of these.

A code comment tool reads your source and the notes beside your functions. TypeDoc does that for TypeScript.

A site generator turns a folder of text files into a site with a menu. Docusaurus and Sphinx are two. Take one of these when guides and reference have to live together.

And the fourth choice is your own hands. Heronbill has nine commands and a help text that fits on one screen. A short table may be all it needs.

So how do you choose? Ask where the facts live, in a file, in code or in your head. Ask what has to be published together. Ask what you get out, plain files or a service that holds your words. Ask who will repair it when the build fails.

And ask about the button that lets a reader try a call from the page. It looks good in a demonstration. But it needs a key typed into a web page, the interface must allow calls from there, and against a live system it can change real data. Heronbill gives web pages no such permission, so the button would fail.

Then try two tools on your real file for an hour. Look at a limit, an error and a narrow phone screen. A handsome layout around the words OK and not found is still an empty page.

Remember too that no tool can show what you did not write. And a tool may leave out something you did write, so look for it on the finished page. Text kept in plain files can also move to another tool later.

Your turn. Answer those questions for your own reference before you install anything.

</details>
