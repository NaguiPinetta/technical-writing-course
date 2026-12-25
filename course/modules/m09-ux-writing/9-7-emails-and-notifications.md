# Lesson 9.7 · Emails and notifications

**Covers:** the subject line; what a message sent to somebody must contain; thinking about the reader who has already done the thing. **Does not cover:** release notes (Lesson [15.1](../m15-announce-and-explain/15-1-release-notes-people-read.md)), announcements to many people (Lesson [15.2](../m15-announce-and-explain/15-2-the-announcement.md)), or translating messages (Lesson [17.2](../m17-localization/17-2-writing-text-that-translates-well.md)).

## 1 · The idea

A neighbour leaves a note on your door: "Parcel." Whose? Where is it? Until when? "A parcel for you is at number 12, ring after six" lets you act without finding the neighbour first.

An email or a **notification**, a short message that a product sends to somebody, arrives when the reader is busy with something else. It cannot lean on a screen around it.

Heronbill writes its reminder as a file in `outbox/`; no email is sent. With `REMIND_DAYS=3`, one of them reads:

```text
To: elif@example.com
From: Alder Frame Shop
Subject: Bill B-105

Hello Elif Kaya,

Your bill B-105 over 95.25 EUR is due on 2027-03-11.

Alder Frame Shop
```

The text has the facts. Look at what it leaves open. The subject says "Bill B-105", which to a customer is a number. And what if Elif Kaya paid yesterday? In the support requests, a customer paid, got a reminder, and asked whether to pay again.

You will repair that one. Here is the same work on another message. Suppose Heronbill also told the shop when a reminder run is over (planned, not built). A first version:

```text
Subject: Heronbill notification

The reminder run has finished.
```

A better one:

```text
Subject: 2 reminders sent, 1 customer to call

Dora Novak got no reminder, because the shop has no email address
for her bill B-104 (210.00 EUR, due 12 March 2027). Please call.

Reminders went to Elif Kaya (B-105) and Ana Lima (B-106).

If you have already called, there is nothing left to do.
```

The moves:

- **The subject says why the message exists**, with the fact that matters: a number, an amount or a date. In a list on a phone, it may be all that the reader sees.
- **The first sentence is the news**, here the one thing left to do.
- **Write for the second reader too**: the one for whom the message is already out of date. For the customer's reminder, that is somebody who has paid. Payments are entered by hand, so this can happen.
- **Tell a customer how to ask**, with a way that exists. Do not invent a phone number.
- **Add no pressure the shop did not decide on.** Elif's bill is not late. The program knows nothing about fees.

A date written as "11 March" cannot be read as November. For a customer who reads another language, the whole message needs translating, not only the date.

Changing this text in Heronbill means changing the program, because the email is written inside `heronbill.mjs`. Your improved text is what you would hand to Tomas.

## 2 · Why it matters

- **The message stands alone.** The customer has no Heronbill to look at.
- **A vague subject may stay unopened**, or be opened in worry.
- **A missing line can cause a support request**, or a double payment.
- **It carries the shop's name.** A sharp tone from a program reads as a sharp tone from Ines.

## 3 · Try it

About fifteen minutes. You rewrite the reminder.

1. In your copy of Heronbill, set `REMIND_DAYS=3` in `settings.txt`, run `node heronbill.mjs remind`, and open `outbox/B-105.txt`.
2. Open the Check it card after this one. Rewrite the subject so that it says what the email wants and by when.
3. Keep the bill number, amount and currency in the text.
4. Add a sentence for a customer who has already paid, and one that says how to ask.
5. Read it as Elif on a phone. Cut anything that does not help them. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 9.7`. It writes the same text to `~/writing-practice/9-7.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 9.7 ~/writing-practice/9-7.md`. It looks for the facts, the two extra lines, pressure words and length. It cannot tell whether what you promise the customer is what the shop does.

**What you should see:** (1) The text shown above, and a second file for B-106. (2) to (5) Before you start, five of the nine points pass; the two about the subject, the paid case and the way to ask fail. At the end, "9 of 9 points pass".

## 4 · On your own work

Take one automatic email or notification that your product sends. Allow twenty minutes.

- Read only its subject or first line. Write what you would think it wants.
- Name one reader for whom it arrives too late or in error, and add a line for them.
- Check that each way to reply or ask really works.

Leave the legal text at the bottom to whoever is responsible for it.

## 5 · Check yourself

1. What does a subject line need to do? **Say why the message was sent, on its own.**
2. Who is the second reader of a reminder? **Somebody who has already paid.**
3. Why not write "pay immediately"? **The bill is not late and the shop decided no such thing.**
4. Where is the email text of Heronbill? **Inside the program, so a change is a change to the code.**

## 6 · Writing note

In section 9 of your [writing record](../../kit/writing-record.md), write the subject line of your most common automatic message. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The support request about a reminder after payment is in the practice folder, `sources/support-requests.csv`.

The five moves are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You come home and find a note on your door. It says one word. Parcel. Whose parcel? Where is it now? How long will it wait? A note that says a parcel for you is at number twelve, ring after six, lets you go and fetch it.

An email or a notification from a product is a note on the door. The reader is doing something else, and there is no screen around the message to explain it.

Heronbill writes a reminder for each bill that is due soon. It does not send it. It puts a text file in a folder. The one for Elif Kaya has the subject bill B one hundred and five, a greeting, one sentence with the amount and the date, and the name of the shop.

The facts are right. But look with the customer's eyes. The subject is a number. And suppose Elif paid yesterday. Must they pay again? Somebody asked the shop exactly that.

You will repair that one. Let me show the work on a different message. Imagine that Heronbill told the shop when the reminders are done. A first version has the subject Heronbill notification, and says that the run has finished. The better subject says, two reminders sent, one customer to call. That can be understood from the list of messages on a phone.

The first sentence gives the news: Dora Novak has no email address, so somebody has to call. Then a line for the second reader, the one for whom the message is already out of date. If you have already called, there is nothing left to do. In a message to a customer, also say how to ask, using a way that exists. No invented phone number.

And notice what stays out. No pay immediately, no talk of late fees. The bill is not late, and nobody at the shop decided on a fee. A program that sounds impatient makes the shop sound impatient.

One trap with dates. A date written only in figures can be read in two orders by people used to different habits. Writing the month as a word avoids that.

In Heronbill this text lives inside the program, so your new version is something you hand to the person who builds it.

Now run the reminder in your own copy, open the file, and rewrite it. Then find one message that your product sends by itself, read only its first line, and ask what a busy person would think it wants from them.

</details>
