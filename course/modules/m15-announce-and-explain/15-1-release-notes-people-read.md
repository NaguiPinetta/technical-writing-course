# Lesson 15.1 · Release notes people read

**Covers:** what release notes are for; saying who a change affects and what to do now; the order of the changes; the common headings Added, Changed and Fixed. **Does not cover:** telling people that the release is out (Lesson [15.2](15-2-the-announcement.md)), API versions and switching off (Lesson [11.8](../m11-api-documents/11-8-versions-changes-and-switching-off.md)), or keeping page versions (Lesson [13.7](../m13-documents-next-to-the-code/13-7-versions-of-the-product-versions-of-the-page.md)).

## 1 · The idea

A sign at your bus stop says: "From Monday, bus 12 stops across the road." You read it in five seconds and you know what to do. A sign that says "Network improvements have been made" leaves you waiting on the wrong side.

**Release notes** are the sign. They are the list of what changed in a new version of a product, written for the people who use it.

Here are the notes for Heronbill 1.4.0, as you find them:

```
- Refactored settings loader (#61)
- REMINDER_DELAY -> REMIND_DAYS
- dry run
- limit cap
- Fixed bug with E32
- Various improvements
```

The second line is the most important one. A setting has a new name. The old name is ignored, so a shop that had reminders on now sends none. The line does not say so. It looks as small as "dry run".

A useful entry answers three questions:

1. **Who notices?** Everybody who had reminders on, developers who use the API, or nobody.
2. **What is different?** In words the reader uses, with the old value and the new one.
3. **What do I do now?** A concrete action, or "nothing".

Then order matters. Put first what breaks if the reader does nothing, under its own heading, for example "Before you update":

```
If you had reminders on, rename REMINDER_DELAY to REMIND_DAYS in
settings.txt. Heronbill ignores the old name, so no reminder is sent.
```

After that come the other changes. A common habit, described by the public guide Keep a Changelog, is to group them under headings such as **Added** (new), **Changed** (works differently) and **Fixed** (a fault is gone). The guide also names Deprecated, Removed and Security. Use the ones you need.

**What to leave out.** The source file for this release is a table of changes with a column "Who notices". Two rows say "nobody": one tidies the code, one corrects a typing error in the help text. A reader can do nothing with the first. The second is harmless to mention, but it is not worth a line above anything else. The numbers of the changes, such as #61, help the team find their own work. A shop cannot use them.

## 2 · Why it matters

- **Readers scan for their own case.** Ines wants to know whether something will stop working. A developer wants to know about the API. Each must find their line without reading the rest.
- **The program will not stop anybody.** With the old name, Heronbill prints one line of warning and carries on without an error. Somebody who does not read that line sends no reminders and does not notice.
- **The notes answer the support inbox.** On 9 March the shop wrote that reminders had stopped after the update. That question is in the support requests.
- **Old notes stay useful.** Somebody who updates months later reads them in order and needs the same three answers.

## 3 · Try it

About twenty minutes. You rewrite the notes for Heronbill 1.4.0.

1. Open the Check it card after this one. Then copy the practice tool with `node ~/technical-writing-course/practice/start.mjs heronbill` and open `sources/changes-1.4.md`. Mark for each row who notices.
2. See the main change for yourself. In `settings.txt`, replace the line `REMIND_DAYS=0` with `REMINDER_DELAY=3` and run `node heronbill.mjs remind --dry-run`. Read both lines.
3. Write a title with the version number.
4. First, under its own heading, write what a reader must do: the old name, the new name, and what happens if they do nothing.
5. Write the other changes that someone notices, grouped as Added, Changed and Fixed. Name the command `remind --dry-run`. For the API, give the new limit and the two error codes.
6. Remove what nobody notices, and the change numbers. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 15.1`. It writes the same text to `~/writing-practice/15-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 15.1 ~/writing-practice/15-1.md`. It looks for the names, numbers and order, and for leftovers from the team. It cannot tell whether a sentence is true or whether your advice is wise. Compare each entry with the table.

**What you should see:** (1) Two rows that nobody notices, one for everybody who had reminders on, one for everybody, two for developers. Before you start, five of the twelve points pass: one title, the two names, E32 and short sentences. (2) A warning that `REMINDER_DELAY` is ignored, then "reminders off". (3) to (6) The points pass as you add the lines.

## 4 · On your own work

Take the last change you shipped in something you built. Give it twenty minutes.

- List the changes. Next to each, write who notices.
- For each one somebody notices, write what they must do, even if it is "nothing".
- Move anything that breaks without action to the top.
- Leave your commit messages as they are. They are for the team, and release notes are for readers.

If you have no release yet, write the note for your next one before you build it. It often shows a change you had not planned to tell anyone about.

## 5 · Check yourself

1. What three questions does a useful entry answer? **Who notices, what is different, and what to do now.**
2. Which change goes first? **The one that breaks something if the reader does nothing.**
3. What does Fixed mean as a heading? **A fault is gone.**
4. Should a tidying of the code be in the notes? **No, when no reader notices it.**
5. Why give the old name of a renamed setting? **The reader searches for the name they have in their file.**

## 6 · Writing note

In section 15 of your [writing record](../../kit/writing-record.md), write who reads your release notes and where they find them. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Keep a Changelog, a public guide to writing changelogs. It names the headings Added, Changed, Deprecated, Removed, Fixed and Security.

Putting the action that readers must take above all headings is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are at your usual bus stop. A small sign says, from Monday, bus twelve stops across the road. Five seconds, and you know what to do. Now picture a sign that says, network improvements have been made. You would wait on the wrong side of the street.

Release notes are that sign. They tell the people who use your product what changed in a new version.

Look at the notes for Heronbill, the billing program of our framing shop, version one point four. There is a line about a loader. There is one about a setting: the old name, an arrow, and the new name. There is dry run, limit cap, a bug, and various improvements.

That second line is the big one. The setting for reminders has a new name, and the old one is ignored. A shop that had reminders on now sends none. And the line looks as small as all the others.

A good entry answers three questions. Who notices this? What is different? And what do I do now?

So we put the thing that breaks first, under its own heading, before you update. If you had reminders on, rename the old setting to remind days, in the settings file. If you do not, no reminder is sent.

Then the rest. Many teams use a few plain headings, added, changed and fixed. It is a common habit, described in a public guide called Keep a Changelog. Under added goes the trial run, which shows who would get a reminder and sends nothing. Under changed goes the new limit for developers. Under fixed goes the second reminder, which now gives a proper error code.

And some things go. The tidying of the code, which nobody notices. The change numbers, which only the team can use.

Here is the trap. It is tempting to paste in your list of commits and call it done. That list is what the team did. The reader wants to know what happens to them.

And why bother with the old name of the setting? Because it is the word that sits in the reader's file. That is what they will look for.

Now try it. Open the table of changes, ask who notices each row, and write the sign. Then do the same for your own last release, and put at the top whatever breaks if people do nothing.

</details>
