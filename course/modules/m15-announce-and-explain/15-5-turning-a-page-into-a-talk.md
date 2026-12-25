# Lesson 15.5 · Turning a page into a talk

**Covers:** how listening differs from reading; one message; a demo and a backup for it; what to cut. **Does not cover:** writing the guide that the talk comes from (Lesson [7.2](../m07-guides-and-tutorials/7-2-the-how-to-guide.md)), recording a short demo (Lesson [12.5](../m12-pictures-and-demos/12-5-a-two-minute-demo.md)), or writing a post (Lesson [15.3](15-3-a-technical-blog-post.md)).

## 1 · The idea

You come back from a trip with three hundred photos. A friend asks how it was. If you show all of them, they stop looking. If you show the one from the top of the hill and tell what happened there, they ask for more.

A **talk** is a page that the listener cannot scroll. They cannot skip ahead or read a line again. So a talk carries less than a page.

Take the guide about reminders from Module 7. It holds the setting, the range of values, the command, the trial run, the reasons for no reminder and the way to check. Read all of this aloud in ten minutes, and the one thing worth remembering is lost among the rest.

Choose first **one message**, the one sentence you want people to remember the next day:

> You can see who gets a reminder before you send a single one.

Then give the talk three parts:

1. **The problem**, in a minute. A shop wants to remind customers, and is afraid of sending the wrong email.
2. **A demo.** Set `REMIND_DAYS=3` in `settings.txt` and run the trial run. A **demo** is showing the real thing working, in front of the audience.

   ```
   $ node heronbill.mjs remind --dry-run
   reminders on, 3 days
   B-104 skipped: no address
   B-105 would remind Elif Kaya
   B-106 would remind Ana Lima
   ```

3. **What to do next.** One address where the guide lives.

Four lines on a screen carry the message. The listener sees who would get an email, who would not, and that nothing was sent.

**Make a backup.** A demo can fail: a wrong folder, a small screen, a setting left from yesterday. Put a saved copy of the output on a slide, run the demo on a fresh copy of the tool, and make the letters large. If it fails, show the slide and go on. Do not repair it while people wait.

**Cut with a rule.** Keep a part only if the message needs it. The API keys, why the bills are in files, and the error codes are all true. The message does not need them, so they go to the guide or to questions.

## 2 · Why it matters

- **Listeners cannot go back.** Whatever they miss stays missed, so there must be less to miss.
- **One message survives the day.** Someone who remembers "try before you send" can find the rest in the guide.
- **A demo is evidence.** People see the output and need not take your word.
- **Cutting protects the time.** A talk that runs over loses its ending, and the ending holds the next step.

## 3 · Try it

About twenty minutes. You plan a ten-minute talk from the guide about reminders, without making any slides.

1. Open the Check it card after this one. Say who is listening, in one line.
2. Write the message in one sentence about seeing before sending.
3. Set up your practice copy of Heronbill with `REMIND_DAYS=3`. Run `node heronbill.mjs remind --dry-run`, look at the output, and write the command under "Demo".
4. Under "If the demo fails", write what you will show instead.
5. Under "Cut", list at least three true things that you leave out.
6. Under "Last slide", write what listeners should do next. Press Check.

**Check your work:** use the Check it card after this one. It looks for the listeners, a message, the command for the demo, a backup, your cuts and a next step. It cannot tell whether the talk fits ten minutes. For that, say it aloud once with a clock.

**What you should see:** (1) and (2) The first two parts pass. (3) The trial run prints "reminders on, 3 days" and three bills, and the demo part passes. (4) to (6) The rest passes once each part has its content.

## 4 · On your own work

Pick a page of yours that you might present. Give it twenty-five minutes.

- Write the one message. If you have two, choose, or plan two talks.
- Find the smallest demo that shows it. Try it on a clean copy.
- List what you cut, and where a listener can read it.
- Say the talk aloud once, timed. Then cut again rather than speak faster.

Use test data in the demo. A real customer's name on a large screen is a leak.

## 5 · Check yourself

1. Why does a talk carry less than a page? **The listener cannot go back or skip.**
2. What is the one message? **The sentence people should remember the next day.**
3. What do you prepare in case the demo fails? **A saved copy of the output.**
4. When do you cut a true part? **When the message does not need it.**
5. What goes on the last slide? **What to do next, with one address.**

## 6 · Writing note

In section 15 of your [writing record](../../kit/writing-record.md), write the one message of a talk about your project. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The output in this lesson is from Heronbill 1.4 with the practice date 2027-03-10.

The three parts of the talk are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You come home from a trip with three hundred photos. A friend asks how it went. Show them everything and they stop looking. Show the one from the top of the hill, tell what happened there, and they ask for more.

A talk is a page that nobody can scroll. Your listeners cannot skip ahead and cannot read a line again. So a talk has to carry less than a page does.

Say you turn our guide about payment reminders into ten minutes. The guide has the setting, the allowed values, the command, the trial run and the reasons a reminder might not go out. Read all of that aloud and you lose people early.

First choose one message. The sentence you hope they still have tomorrow. Here it is. You can see who gets a reminder before you send a single one.

Then three parts. The problem, quickly. A shop wants to remind its customers and fears sending the wrong mail. Next a demo, which means showing the real thing working. Set remind days to three, run the trial run, and four lines appear. Reminders on, one customer skipped for having no address, two who would get a mail. Nothing has been sent. Last, what to do next, with one address for the guide.

Demos fail. A wrong folder, tiny letters, yesterday's setting. So keep a saved copy of the output on a slide, start from a fresh copy of the tool, and make the letters big. If it breaks, show the slide and carry on.

Then cut. The keys for the A P I, the reason for using files, the error codes. All true. The message does not need them, so they wait in the guide.

You will want to show how much you know. A talk that runs long loses its ending, and the ending is where people learn what to do.

So plan yours. One message, one small demo, one backup, a list of cuts and a last step. Then say it aloud with a clock, and if it is too long, cut again instead of talking faster.

</details>
