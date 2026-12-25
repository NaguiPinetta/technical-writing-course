# Lesson 13.6 · Publishing a documentation site

**Covers:** what a documentation site is made from; what to leave out; who publishes; what to check afterwards and how to go back. **Does not cover:** the marks that a site can draw (Lesson [13.1](13-1-markdown-that-travels.md)), how readers find the site (Module [16](../m16-found-and-still-right/README.md)), or keeping old versions of pages (Lesson [13.7](13-7-versions-of-the-product-versions-of-the-page.md)).

## 1 · The idea

A baker sets out the counter before opening. The bread goes out. The order book with customers' phone numbers stays under it. Both were in the same shop all night.

A **documentation site** is a set of web pages built from your files. A **static site generator** is the program that builds them: it reads Markdown and writes pages that any web server can show. MkDocs and Docusaurus are two examples. Services such as GitHub Pages can serve the result, and hosted tools such as GitBook build from your files themselves.

The tool matters less than one choice: **which files go out.**

The Heronbill folder holds more than documents:

```
docs/            pages for readers
sources/         support requests, interview notes, plans
settings.txt     settings, with the API keys
outbox/          emails to customers
data/            bills, names and email addresses
```

The support requests include a customer's name with a phone number. A tool that publishes the whole folder publishes that line. Point the tool at `docs/` and nothing else.

Then write the rest of the plan down:

- **Who publishes,** and when. For example: each merge to the main branch, after the checks pass.
- **What you check after.** Open the address. Follow one link. Search one word. Look at the version on the page.
- **How to go back.** Publish the previous version again. Try it once before you need it.

A build that succeeds is not a page that reads well. A table may be cut off on a phone, or a mark from Lesson 13.1 may show as raw signs. Look at the real page.

Publishing is hard to take back. Other people and other programs may copy a page within hours. If something private went out, removing the page is the first step, not the last: a key that was shown has to be replaced.

Two smaller choices save trouble later. First, keep the addresses of pages stable. When a file is renamed, the old address stops working for everyone who saved it, so either keep the name or set up a redirect from the old one. Second, decide who holds the account that publishes. If only one person can publish, a wrong page stays up while they are away. Write down where the account is, without writing its password into the files.

## 2 · Why it matters

- **A published folder publishes everything in it.** Notes that felt private sit one level above the pages.
- **Readers see the site, not the file.** Faults that appear only after the build are invisible in your editor.
- **A plan for going back turns a bad release into a short one.** Without it, you fix under pressure.

## 3 · Try it

About fifteen minutes. You write the publishing plan for the Heronbill pages. You publish nothing.

1. List the folders and files of your practice copy.
2. Open the Check it card after this one. Name the source folder.
3. Under "Left out", name at least two things that must stay private, and why.
4. Say who publishes and when.
5. Say what you check after publishing, and how you go back. Press Check.

**Check your work:** use the Check it card after this one. It looks for the five parts. It cannot tell whether your tool is set up that way. Look at the built site before you trust the plan.

**What you should see:** (1) Folders for documents and sources, the settings file, `data/` once you have run a command, and `outbox/` if you sent reminders. `start.json` holds the customers too. (2) to (5) The first line counts the parts that are ready, up to five of five.

A good plan passes a small test: a colleague who has never published could follow it on a day you are away. Read your five lines with that person in mind, and replace words such as "as usual" with what is done.

## 4 · On your own work

Look at what your project publishes today. Give it twenty minutes.

- Open the built site or package and search it for one word that only your private notes use.
- Write down the folder that goes out.
- Find out how to publish the previous version. Do not change the setup today.

## 5 · Check yourself

1. What does a static site generator do? **It builds web pages from your files.**
2. What is the first thing to decide? **Which files go out.**
3. Is a successful build enough? **No. Open the real page and look.**
4. A key appeared on a public page. Is removing the page enough? **No. The key has to be replaced.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write which folder is published, by whom, and how you go back. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The documentation of MkDocs, Docusaurus, GitHub Pages or GitBook, whichever you use.

The plan's five parts are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Before the bakery opens, the baker sets out the counter. The bread goes out. The order book, with names and phone numbers, stays underneath. Both were in the same room all night. Somebody decided what goes on top.

A documentation site is built from your files. A program reads your Markdown pages and writes web pages. Several tools do this, and some services host the result. The tool matters less than one decision: which files go out.

Look at the Heronbill folder. There are pages for readers. There are also support requests, one of which holds a customer's name and phone number. There are the settings with the keys, and the emails to customers. If the whole folder goes out, all of that goes with it. So the plan says it plainly: publish the documents folder and nothing else.

Then three more lines. Who publishes, and when. What you look at afterwards: open the address, follow a link, search a word, read the version on the page. And how to go back, which means publishing the previous version again. Try that once on a calm day.

Here is the trap. The build finishes without an error, and you close the window. A successful build does not mean a readable page. A wide table may be cut off on a phone. A special mark may show as raw signs. Go and look.

And remember that publishing is hard to undo. Others may copy a page quickly. If a key went out, taking the page down is not enough. The key has to be replaced.

Two smaller things. Keep page addresses stable, because people save them. If you rename a file, send the old address to the new one. And make sure more than one person can publish, or a wrong page stays up while somebody is on holiday. Write down where the account is, never its password.

A good test of the plan is whether a colleague who has never published could follow it on a day when you are away. Where it says as usual, write what is done.

Now write the plan for Heronbill, and then search your own published site for a word that only your private notes use.

</details>
