# Lesson 15.2 · The announcement

**Covers:** what an announcement adds to release notes; one message for one group of readers; what goes in it and what stays in the notes. **Does not cover:** the release notes themselves (Lesson [15.1](15-1-release-notes-people-read.md)), the wording of automatic emails (Lesson [9.7](../m09-ux-writing/9-7-emails-and-notifications.md)), or posting in communities (Lesson [16.3](../m16-found-and-still-right/16-3-sharing-it-where-readers-already-are.md)).

## 1 · The idea

A school changes its opening time. The parents get a note: "Bring your child at 8.15." The teachers get another: "The first lesson starts at 8.30, the gate opens at 8.00." Same change, two notes, because the two groups must do different things.

An **announcement** is a short message that tells a group that something happened and what it means for them. Release notes wait until somebody looks. An announcement arrives.

Here is a draft for Heronbill 1.4:

> Hi all, we are thrilled to announce Heronbill 1.4, packed with exciting improvements. We have refactored internals, added a dry run, capped limits and fixed bugs. Check out the release notes for details.

Who is it for? Ines, who runs the shop, has to change one line in a file, and the message does not say so. A developer has to check one number in their code, and cannot tell which.

So write two messages. For Ines:

> Before you send the next reminders, rename REMINDER_DELAY to REMIND_DAYS in settings.txt. Heronbill 1.4 ignores the old name, so nothing is sent.

For developers:

> The highest limit in the API is now 50. A request with limit=100 gets status 400 and code E13.

Each message has the same shape:

1. **One line that says what changed for this reader.** It can be the subject line.
2. **What to do, and by when.** Here the time is "before you send the next reminders".
3. **One link to the full notes.**

The subject line does a lot of the work. "Heronbill 1.4 is here" says that something happened. "Action needed: rename one setting before your next reminders" says what it means. Use words like "action needed" only when it is true, or readers stop believing them.

**What stays out.** The list of everything else. Ines can use the trial run, so one sentence about it belongs. The API limit does not. A developer does not need the news about her morning reminders.

**Where it goes.** Send it through the way that group already hears from you: an email to Ines, a note in the changelog channel or list that developers follow. Sending it to everybody "to be safe" teaches people to skip your messages.

## 2 · Why it matters

- **People act on what concerns them.** A line meant for someone else is a line they must sort through to find theirs.
- **The deadline is real.** Ines runs the reminders every morning. If the message arrives a day after the update, one morning has already passed with nothing sent.
- **Feelings are not facts.** "Thrilled" and "exciting" tell the reader how the writer feels. The reader wanted to know what to do.
- **It cuts questions.** A message that names the change and the action leaves less to ask Rui.

## 3 · Try it

About twenty minutes. You replace the draft with two messages.

1. Open the Check it card after this one. Read the draft and underline every word that neither reader can act on.
2. Look at `sources/changes-1.4.md` in your copy of Heronbill. For each row, write I for Ines, D for developers, or a dash for nobody.
3. Under the heading "To Ines", write the action with both names of the setting, what happens without it, and the trial run `remind --dry-run`.
4. Under the heading "To developers", write the new limit, what a higher value gets, and the change for a second reminder.
5. Start each message with a subject line that says what changed for that reader.
6. End each with a link to the release notes. Write it as `[release notes for 1.4](release-notes.md)`. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 15.2`. It writes the same text to `~/writing-practice/15-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 15.2 ~/writing-practice/15-2.md`. It looks for the two parts, the right facts in each, and words of excitement. It cannot judge your tone or tell whether a message would reach anybody.

**What you should see:** (1) Words such as "thrilled", "packed" and "internals". Before you start, five of the twelve points pass, mostly because there is nothing yet to get wrong. (2) Rows 64 and 66 concern Ines, rows 67 and 69 developers. Rows 61 and 70 get a dash. (3) and (4) The points for each part pass one by one. (5) The check does not read your subject lines. Show them to a person. (6) The link point passes.

## 4 · On your own work

Take one recent change and name two groups that feel it differently. Give it fifteen minutes.

- Write one message for each, in three parts: what changed for them, what to do and by when, where to read more.
- Send nothing yet. Read each one as its reader, and cut the sentence meant for the other group.
- Leave your release notes as they are. The message points to them.

If only one group feels the change, one message is enough. If no group does, you may not need an announcement.

## 5 · Check yourself

1. How is an announcement different from release notes? **It arrives, and the notes wait to be looked up.**
2. How many groups is one message for? **One.**
3. What must the message to Ines say first? **That she must rename the setting.**
4. When is "action needed" right in a subject line? **Only when the reader must do something.**
5. Where do the other changes go? **In the release notes, behind a link.**

## 6 · Writing note

In section 15 of your [writing record](../../kit/writing-record.md), write your groups of readers and the way each one hears from you. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [15.1](15-1-release-notes-people-read.md) holds the full notes that these messages point to.

The three parts of a message are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A school moves its opening time. The parents get a note that says, bring your child at a quarter past eight. The teachers get a different note, about the first lesson and the gate. One change, two notes, because the two groups have to do different things.

An announcement is a short message that tells a group what happened and what it means for them. Release notes sit and wait until somebody looks. An announcement arrives.

Here is a first draft for our billing program, Heronbill, version one point four. Hi all, we are thrilled to announce a release packed with exciting improvements. Then a list of internals, limits and bugs, and, check out the notes.

Who is that for? Ines runs the framing shop. She has to change one line in her settings file, or her reminders stop. The message does not say so. A developer has to check a number in their code, and cannot tell which.

So we write two.

Ines gets this. Before you send the next reminders, rename the old setting to remind days. The new version ignores the old name, so nothing is sent. Then one sentence about the trial run, which shows who would get a reminder.

Developers get this. The highest limit in the A P I is now fifty. A higher number is refused with an error code. And a second reminder now gives a proper code too.

Each message has three things. What changed for you. What to do and by when. And one link to the full notes.

Give the subject line some care. A line that says the new version is here tells people that something happened. A line that says, action needed, rename one setting, tells them what it means. But only write action needed when it is true.

It feels safe to send everything to everybody. People then learn to skip your messages, and the one that matters goes by unread.

So try it. Take the draft, sort each change to Ines, to developers, or to nobody, and write two short messages. Then do the same with your own last change. Pick two groups, and give each one only what it needs to act.

</details>
