# Lesson 2.5 · One name for one thing

**Covers:** why two words for one thing confuse; how to pick the name; how to help readers who search with another word. **Does not cover:** choosing the words on screens (Lesson [9.8](../m09-ux-writing/9-8-one-voice-and-a-tone-for-each-moment.md)), researching search words (Lesson [16.1](../m16-found-and-still-right/16-1-the-words-readers-search-for.md)), or a glossary for translation (Lesson [17.3](../m17-localization/17-3-a-glossary-and-what-never-gets-translated.md)).

## 1 · The idea

In one family the thing that changes the television channel is the remote, the zapper and the clicker. The family copes. A visitor asked to "pass the clicker" looks around for something else.

At school you may have learned not to repeat a word. In technical writing, repeat it. When the word changes, a careful reader asks whether the thing changed too.

The Heronbill page about reminders starts by calling them reminders. Then the words change:

> Notices are then sent to the relevant clients when an invoice is about to become due.

The program says:

```
add --customer <id> --amount <n> --due <yyyy-mm-dd>
remind [--dry-run]    send reminders for bills that are due soon
```

So there are bills, customers and reminders. A new helper at the shop may wonder whether a notice is something other than a reminder, and whether an invoice is a second kind of document beside a bill. There is none. With the words of the program:

> When you run `remind`, customers get a reminder about a bill that is due soon.

**One name for one thing** means that you pick a word and use it everywhere: pages, buttons, messages and replies to customers. Pick the name that the product already shows, because you can change a page more cheaply than a command that people have learned. If the product's word is wrong, say so to whoever builds it.

Write the choices down:

| Thing | We write | Not |
|---|---|---|
| what a customer has to pay | bill | invoice |
| who has to pay | customer | client |
| the message before the due date | reminder | notice |

There is a catch. Readers bring their own words. In February 2027, "invoice" was typed 12 times into the search box of the documentation, and no page was found. If you remove the word completely, those readers stay lost.

So mention the other word once, where the thing is introduced, and then use your own: "Some people call a bill an invoice." A search finds the page, and the reader learns your word.

Watch for the opposite fault too: one word for two things. If "account" means both a customer and a login, give each its own.

The same rule covers actions. If the command is `pay`, do not call the action "settle" in one place and "close the bill" in another. Say that you mark a bill as paid, which is what the program's help says, because `pay` moves no money: it records that money arrived.

## 2 · Why it matters

- **The reader does not have to decide whether two words match.** That is work you can do once for everybody.
- **Searching works.** A reader who finds "reminder" in a message can search for "reminder" and reach the page.
- **Errors and pages agree.** "Already reminded" leads to a page about reminders, not about notices.
- **It stops small disagreements in the team.** The table answers "what do we call this?".

## 3 · Try it

About ten minutes. You give each thing in a paragraph one name.

1. Open the Check it card after this one. Circle every word for the money request, the person and the message.
2. In your copy of Heronbill, run `node heronbill.mjs help`. Note the word the program uses for each.
3. Rewrite the paragraph with those three words. Change the title if you need to.
4. Add one sentence that says that some people call a bill an invoice. Use that word nowhere else. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 2.5`. It writes the same text to `~/writing-practice/2-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 2.5 ~/writing-practice/2-5.md`. It looks for the three words, the two that must go, and the search word once. It cannot find second names that are not on its list.

**What you should see:** (1) Invoice twice, clients and client, and notices and notice. (2) The words bill, customer and, in the command `remind`, reminder. Before you change anything, three of the eight points pass: the title, the search word and sentence length. (3) and (4) The other five pass, and "invoice" appears once.

## 4 · On your own work

List the three things your product handles most. Give it twenty minutes.

- Next to each, write every word you find for it in pages, screens and messages.
- Pick the one the product shows.
- Write the table with "We write" and "Not".
- Where readers use another word, mention it once on the page that introduces the thing.

## 5 · Check yourself

1. Why repeat a word instead of varying it? **A new word suggests a new thing.**
2. Which name do you pick? **The one the product already shows.**
3. What happened to searches for "invoice"? **No page was found for any of them.**
4. How do you serve readers who use another word? **Mention it once, then use your own.**

## 6 · Writing note

In section 2 of your [writing record](../../kit/writing-record.md), add your table of names. Mark each line decided, guess (?) or open. The [sentence checklist](../../kit/sentence-checklist.md) has a place for it too.

<details>

<summary>Sources and further reading</summary>

- `practice/heronbill/sources/search-terms.csv`, the invented search log used here.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

In some homes, the thing that changes the channel is the remote, the zapper and the clicker, all in one evening. The family knows. A visitor who is asked to pass the clicker starts looking for a second gadget.

Perhaps you learned at school to avoid repeating a word. On a technical page, do repeat it. When the word changes, a careful reader asks whether the thing changed too.

Our billing program, Heronbill, has a page that talks about notices sent to clients about an invoice. The program itself says bill, customer and remind. A new helper at the shop may wonder whether an invoice is some other paper. It is not.

So choose one name for each thing and use it everywhere. Take the name the product already shows, because pages are easier to change than commands people have learned. Then write a small table. We write bill, not invoice. We write customer, not client. We write reminder, not notice.

There is a catch. Your readers bring their own words. At the shop's documentation, people searched for invoice twelve times in a month and found no page. If you erase that word, they stay lost.

So mention it once, where the bill is introduced. Some people call a bill an invoice. The search now lands, and the reader picks up your word. After that sentence, say bill.

This feels strange at first, because repeating a word can sound dull. Your reader is not reading for the sound. They are looking for the thing.

And check the reverse as well. One word that means two things is just as bad.

One name also joins your pages to your messages. When the program says already reminded, a reader can type reminder into the search box and land on the page about reminders. If that page calls them notices, the reader may find nothing, and write to Rui instead.

So list the three things your product handles most. Collect every word you use for each, choose one, and note the others. Put the table in your writing record, so that the next person who writes does not invent a fourth name.

</details>
