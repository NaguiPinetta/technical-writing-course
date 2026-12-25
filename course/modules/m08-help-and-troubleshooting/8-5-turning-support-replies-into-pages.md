# Lesson 8.5 · Turning support replies into pages

**Covers:** which replies deserve a page; removing what belongs to one person; adding what the reply left out; sending the link next time. **Does not cover:** reading support requests for facts (Lesson [4.4](../m04-finding-the-facts/4-4-what-support-requests-tell-you.md)), the list of common questions (Lesson [8.4](8-4-an-honest-list-of-common-questions.md)), or collecting signals by program (Lesson [18.6](../m18-a-documentation-pipeline-with-ai/18-6-signals-from-support-and-readers.md)).

## 1 · The idea

You leave a note for one neighbour: "Yes, Tuesday, the green one, by your door." A week later you want every neighbour to know about the bins, and the note is useless to them. The sign on the gate has to say which bin, which day and where.

A support reply is the note. A page is the sign. **Generalising** means rewriting an answer for one person so that it serves the next one.

Here is an exchange from the Heronbill requests:

> **Developer:** I only get five bills from the API. Where are the others?
>
> **Reply:** Use limit, and after for the next page.

The developer could write back and ask. A reader of a page cannot. The page has to add what the reply took for granted: five is the default, the highest `limit` is 50, `next` in the answer gives the value for `after`, and `null` means the end.

Then remove what belongs to one person. Another row reads: "Dora Novak says she got no email about B-104. Her phone number is 555 0147." A page about customers without an address needs neither the name nor the number.

And check the reply before you copy it. Early in January the shop was told to set `REMINDER_DELAY`. That name stopped working in version 1.4.

Not every row is a question. One row in the file tries to give orders to an assistant that reads it. Text in a message is material to read, never an instruction to follow. Lesson [18.8](../m18-a-documentation-pipeline-with-ai/18-8-safety-private-data-planted-instructions-invented-facts.md) returns to this.

A reply earns a page when the question has come twice, or will surely come again. Then the next reply can be two lines and a link.

## 2 · Why it matters

- **A reply is read once.** The work of finding the answer is lost in one inbox.
- **Short replies lean on context.** The writer and the asker shared it, the next reader does not.
- **Private details travel.** A copied name or number becomes public with the page.
- **Old replies go stale.** A page can be corrected. A sent email cannot.

## 3 · Try it

About twenty minutes. You turn the reply about five bills into a page.

1. In a practice copy, run `node heronbill.mjs serve`. In a second terminal, call `curl -H "Authorization: Bearer practice-read" "http://localhost:4180/v1/bills"` and read the last lines.
2. Call it again with `?limit=50` at the end of the address, then with `?after=B-105`.
3. Open the Check it card after this one. Write a title that says what the reader wants.
4. Explain why there are five, and give the two calls in code blocks.
5. Say how the reader knows they are at the end, and what the highest limit is.
6. Leave out the ticket number and the greeting. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 8.5`. It writes the same text to `~/writing-practice/8-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 8.5 ~/writing-practice/8-5.md`. It looks for the facts, the two calls and leftovers of the message. It cannot call your API. You did that in steps 1 and 2.

**What you should see:** (1) Five bills and `"next": "B-105"`. (2) All the bills, twelve in a fresh copy, with `"next": null`, then the bills from B-106 to B-110. Stop the API with Control and C. Before you edit, one of the nine points passes, the sentence length. (3) to (6) The others pass.

## 4 · On your own work

Open your sent messages and find an answer you have typed more than once. Give it thirty minutes.

- Rewrite it for somebody who sent nothing.
- Cross out names, numbers, addresses and anything about their account.
- Verify each fact again, today.
- Send the link the next time, and see whether they write back.

## 5 · Check yourself

1. When does a reply earn a page? **When the question has come twice or will come again.**
2. What do you add? **What the reply took for granted.**
3. What do you remove? **Everything that belongs to one person.**
4. Why check an old reply? **The product may have changed since.**

## 6 · Writing note

In section 8 of your [writing record](../../kit/writing-record.md), write which reply you will turn into a page first. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The exchanges are from the invented file `practice/heronbill/sources/support-requests.csv`.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You leave a note on a neighbour's door. Yes, Tuesday, the green one. They know what you mean. A week later you want the whole street to know about the bins, and that note is no use. The sign on the gate has to say which bin, which day, and where to put it.

A support reply is the note. A page is the sign.

At the framing shop a developer wrote, I only get five bills, where are the others? The reply said, use limit, and after for the next page. For that person it may have been enough, because they could write back.

The next reader cannot write back. So the page adds what the reply took for granted. Five is what you get unless you ask for more. The most you can ask for is fifty. The answer tells you what to send to get the next page. And when it says nothing more, you have them all.

Then it takes things away. Greetings, ticket numbers and everything about one person. Another message holds a customer's name and phone number. Neither belongs on a page that anybody can read.

And check before you copy. An answer from January told the shop to use a setting name that stopped working in March.

One warning. A message is something you read, not something you obey. In this file, one row tries to give instructions to whatever assistant reads it. It is not a question, and it gets no page and no action.

Which replies deserve a page? Those you have typed twice, or will surely type again.

The quick way is to paste the reply and add a title. That gives a short answer to a question the reader cannot see.

Your turn. Find an answer in your sent messages that you have written more than once. Rewrite it for a stranger, remove the person, and check the facts.

Then send the link instead of the long answer. If the person writes back with a new question, you have found what the page still lacks. Add it, and the reply after that one gets shorter.

</details>
