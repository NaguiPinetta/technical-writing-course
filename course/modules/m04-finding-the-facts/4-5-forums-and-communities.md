# Lesson 4.5 · Forums and communities

**Covers:** what a public thread can tell you; how to judge an answer from a stranger; how to quote without exposing people. **Does not cover:** your own support mail (Lesson [4.4](4-4-what-support-requests-tell-you.md)), a customer story with a name in it (Lesson [15.4](../m15-announce-and-explain/15-4-a-customer-story-that-is-true.md)), or sharing your page in a community (Lesson [16.3](../m16-found-and-still-right/16-3-sharing-it-where-readers-already-are.md)).

## 1 · The idea

Lost in a town, you ask a passer-by. They point with confidence. Before you walk for half an hour, you wonder: do they live here, or are they guessing? Has that road changed?

A forum answer is that passer-by. It can show a real problem and sometimes a real fix. It is a **lead**: something to check, not yet a fact.

**This thread is invented for the lesson. There is no such forum, and these people do not exist.**

> *Invented example, not a real thread*
>
> **shop_owner_rj** · 12 January 2027
> Heronbill sends nothing at night. My customer Dora Novak (phone 555 0147) still has not paid. Is it broken?
>
> **frames4ever** · 12 January 2027
> Reminders run at 02:00 every night. Set `REMINDER_DELAY=60` and restart. Works for me.
>
> **quiet_ledger** · 13 January 2027
> On 1.3 nothing went out until I ran `remind` myself. I put it in the task scheduler for every morning.

The most confident reply is the second. Ask of each answer:

1. **What did they show?** A command and its output beat "works for me". quiet_ledger says what they did.
2. **When, and which version?** January is before version 1.4 of March. The setting has been renamed since.
3. **Seen or heard?** "Runs at 02:00" matches an old planning note, not the program.
4. **Can I try it?** Set 60 on 1.4 and the command stops with error E15. It accepts 0 to 30.

Agreement is weak evidence. Five people can repeat one old page.

**Quote with care.** The first post names a customer and a phone number. Do not copy them anywhere. Your note needs the claim, so write "one reply says". To quote words as they stand, ask the writer, or link to a public thread if its rules allow. A public post is not permission to move somebody's name into your documents. If private details are posted in a community you help run, ask a moderator to remove them.

A thread also has an ending you should read. A later reply may withdraw an earlier one, or the person who asked may report that nothing worked. Stop at the first confident answer and you carry the mistake with you. And when your test settles a question that is still open there, you may answer it, with the version and what you did, so that the next passer-by has something to check.

## 2 · Why it matters

- **Forums show cases you did not try.** Other computers, other habits, a task scheduler.
- **They show what people believe.** A wrong belief that comes back deserves a plain sentence on your page.
- **Old answers stay up.** They have a date, and readers may not look at it.
- **People can be harmed by copying.** A handle plus a town plus a problem may identify somebody.

## 3 · Try it

About twenty minutes. A colleague's note repeats the invented thread, names and all. Rewrite it for your team.

1. Open the Check it card after this one. List the claims in the thread, one on each line.
2. Try what you can in your copy: run `node heronbill.mjs remind --dry-run`, then set `REMIND_DAYS=60` and run it again.
3. Write a title that says what the note is about. Say that the claims come from a thread, and which version.
4. Write what is true, by the present name of the setting. Mark the claim you did not test.
5. Remove each name, handle and number. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 4.5`. It writes the same text to `~/writing-practice/4-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 4.5 ~/writing-practice/4-5.md`. It looks for names, the version, the setting and an unchecked claim. It cannot tell whether you tried anything, or whether your note still points at a person.

**What you should see:** (1) At least three claims: at night, 60 days, a task scheduler. Before you change anything, one of the eight points passes, the headings. (2) `reminders off` while the setting is 0, and with 60 `Error E15: Bad REMIND_DAYS`. (3) and (4) The points about source, version, behaviour, setting and unchecked claim pass. (5) Eight of eight.

## 4 · On your own work

Search for your product, or a tool you depend on, in a public forum or issue list. Spend twenty minutes.

- Pick one claim. Note its date and version.
- Try it. Write "confirmed", "wrong" or "not tested".
- Copy no names into your notes.

## 5 · Check yourself

1. What is a forum answer to a writer? **A lead to check.**
2. What do you look for in it? **What the person showed, the date and version, and whether you can try it.**
3. Do five agreeing replies make it true? **No. They may repeat one old page.**
4. How do you quote a stranger? **Take the claim without the name, or ask before quoting their words.**

## 6 · Writing note

In section 4 of your [writing record](../../kit/writing-record.md), write which community you read and what you do before using a claim from it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Read the rules of a community before you quote from it or post in it.

The thread is invented for this lesson. The four questions are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are lost in a town and ask somebody the way. They point without hesitating. Before you walk for half an hour, you might wonder whether they live there, and whether that road is still open.

An answer on a forum is that stranger. It can show you a real problem, sometimes a real fix. Treat it as a lead.

Here is a thread made up for this lesson. A shop owner says that Heronbill sends nothing at night, and names a customer who has not paid. One reply says, reminders run at two every night, set the delay to sixty, works for me. Another says, on the old version nothing went out until I ran the command myself, so I put it in the task scheduler.

The first reply sounds sure. Now ask four things. What did they show? When was this, and which version? Did they see it, or hear it? And can I try it?

It was posted before the latest version. The two o'clock story comes from an old plan that was never built that way. And when you set sixty days today, the program stops with an error. It takes thirty at most.

The quieter reply says what the person did. That is worth more.

The trap is counting votes. Five people can repeat one old page, and five copies of a mistake are still a mistake.

Then there are the people. The first post has a customer's name and number in it. None of that goes into your notes. You need the claim, so write, one reply says. If you want someone's exact words, ask them. Public does not mean yours to move around.

Even so, forums are worth reading. They show cases you did not try, on other computers, with other habits. They also show what people believe, and a wrong belief that keeps coming back deserves a plain sentence on your own page. Read to the end of a thread, because a later reply may take back an earlier one.

Now rewrite the note about this thread. Say what you tried, say what you did not test, and leave every person out of it. Then do the same with one claim about your own product.

</details>
