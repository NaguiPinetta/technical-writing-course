# Lesson 16.1 · The words readers search for

**Covers:** reading what people typed into a search box; putting their words into titles and first lines; what to do when the thing they want does not exist. **Does not cover:** titles in general (Lesson [3.1](../m03-structure/3-1-titles-that-say-what-you-get.md)), one name for one thing (Lesson [2.5](../m02-clear-sentences/2-5-one-name-for-one-thing.md)), or the description under a title (Lesson [16.2](16-2-titles-descriptions-and-one-true-address.md)).

## 1 · The idea

In a hardware shop you ask for "something to hang a picture". The shelf says "wall fixings". You walk past it twice, although the thing you need is there.

A **search term** is what a reader types into a search box. It is their name for the problem, and it may not be yours.

The practice tool has a list of them for February 2027, in `sources/search-terms.csv`. Some of its lines:

```
term,searches,found_a_page
turn on reminders,41,yes
e14,19,yes
undo paid,15,no
invoice,12,no
```

Look at the last two. Readers searched "undo paid" 15 times and found no page. They searched "invoice" 12 times and found nothing, although Heronbill is full of them. The program calls them bills, and no title or heading in the documents says "invoice".

In total there are 183 searches, and 109 of them found no page.

What to do with such a word:

1. **Use it where the search can see it.** In the title, the first lines or a heading. A reader who types "invoice" should meet "bill (invoice)" in the first paragraph.
2. **Keep your own name too.** The program says "bill". Say once that they are the same thing, then keep one name.
3. **Take the error code literally.** People type "e14" because that is what the screen shows. A page about an invalid date should name E14 in its heading.
4. **Answer, even when the answer is no.**

The fourth one matters for "undo paid". Heronbill has no command that undoes a payment. The page does not exist, perhaps because there is nothing good to say. Yet a person with a wrong payment needs exactly this page:

> There is no command to undo a payment. Do not run `pay` again. Ask Rui, who answers support, and give the bill number.

The list is evidence, not an order. It counts what people typed, not why. "Backup" was searched 6 times; before writing, find out what the person wanted to back up and why.

## 2 · Why it matters

- **A right page under a wrong word is a missing page.** The reader cannot read what the search does not show.
- **The words are free research.** People tell you what they call things, in the moment they need them.
- **A "no" saves a search.** A person who reads that there is no undo stops looking and asks for help.
- **It protects the data.** Without a page, someone may open the data file and change it by guesswork.

## 3 · Try it

About twenty minutes. You write the page for the reader who typed "undo paid".

1. Open the Check it card after this one. Copy the practice tool and open `sources/search-terms.csv`. Note which terms found no page.
2. Check the facts. Run `node heronbill.mjs help` and look for a way to undo. Run `node heronbill.mjs pay B-101` and read what it says about a bill that is paid.
3. Read request S-17 in `sources/support-requests.csv`.
4. Write a title that holds the reader's words about a paid bill.
5. In the first two sentences, give the answer, including that there is no command. Name the word "invoice" once, next to "bill".
6. Say whom to ask, and what to send them. Add a command that shows the status of a bill. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 16.1`. It writes the same text to `~/writing-practice/16-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 16.1 ~/writing-practice/16-1.md`. It looks for the reader's words, an early answer and the right names. It cannot tell whether your advice is safe. Ask the person who would get the question.

**What you should see:** (1) Eight terms found no page. Before you start, four of the eleven points pass, among them one title and short sentences. (2) No undo in the list of commands, and `Error E30: Already paid`. (3) Tomas changed the file by hand. (4) to (6) The points pass one by one.

## 4 · On your own work

Find what people type when they need your project: a search log, a support inbox, or the questions in a chat. Give it twenty minutes.

- Write ten terms in their spelling.
- For each, say which page answers it, or "none".
- Add the word to the title or first lines of one page that should be found.
- Do not fill a page with words it does not answer. A reader who lands there leaves annoyed, and rightly.

Remove names, addresses and keys before you copy search terms anywhere.

## 5 · Check yourself

1. What is a search term? **What a reader typed into a search box.**
2. Why did "invoice" find nothing? **The program says "bill", and no title says "invoice".**
3. Where do you put the reader's word? **In the title, first lines or a heading.**
4. Should you write a page when the answer is no? **Yes, and say what to do instead.**
5. Does a count tell you why somebody searched? **No. Find out.**

## 6 · Writing note

In section 16 of your [writing record](../../kit/writing-record.md), write three words your readers use that your pages do not. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The counts come from the invented file `practice/heronbill/sources/search-terms.csv`.

The four moves are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You walk into a hardware shop and ask for something to hang a picture. The sign says wall fixings. You walk past it twice, although what you need is right there.

A search term is what a reader types into a search box. It is their word for the problem, and it may not be yours.

Our billing program, Heronbill, keeps a list of what readers typed into the search of its documents last February. Readers searched for undo paid fifteen times and found no page. They searched for invoice twelve times and found nothing, though the program is full of invoices. It calls them bills, and no title mentions the other word.

In all there were a hundred and eighty-three searches, and a hundred and nine found no page.

So what do you do? Put the reader's word where the search can see it, in the title, the first lines or a heading. Keep your own name as well, and say once that the two are the same thing. Take error codes exactly as they appear on the screen. And answer even when the answer is no.

That last one is undo paid. Heronbill has no command to undo a payment. So there is no page, maybe because there is nothing good to say. But the person who marked the wrong bill needs that page very much. Tell them there is no command. Tell them not to run pay again. Tell them to ask Rui, who answers support, and to give the bill number.

A list like this is evidence, not an order. It shows what people typed, not why they typed it. Somebody searched backup six times. Find out what they meant before you write.

Do not stuff a page with every popular word so that it gets found. A reader who lands on a page that does not answer them leaves annoyed.

Now write the page for undo paid. Check the program first, so that you know there really is no undo. Then give the answer in the first two sentences. After that, look at what people type about your own project, and pick one page that deserves their word.

</details>
