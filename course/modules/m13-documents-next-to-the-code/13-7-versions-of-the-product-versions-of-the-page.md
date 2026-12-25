# Lesson 13.7 · Versions of the product, versions of the page

**Covers:** how a page says which version it is true for; what to tell readers who have an older one; where old pages go. **Does not cover:** release notes (Lesson [15.1](../m15-announce-and-explain/15-1-release-notes-people-read.md)), versions of an API and switching them off (Lesson [11.8](../m11-api-documents/11-8-versions-changes-and-switching-off.md)), or keeping translations in step (Lesson [17.7](../m17-localization/17-7-keeping-every-language-in-step-with-the-release.md)).

## 1 · The idea

A bus timetable says "valid from 3 May". With that line, you know whether the paper in your pocket still counts. Without it, you find out at the stop.

A **product version** is the number of the program someone runs. Your pages have their own states: each change makes a new one. The two move at different speeds, and readers do not all update on the same day.

Heronbill shows the gap. Version 1.4 renamed the reminder setting. The Portuguese reminders page still carries a hidden note:

```
<!-- translated from reminders.md at version 1.3 -->
```

and it still says to set `REMINDER_DELAY=3`. The reader never sees the note. On 1.4 they set the old name, and reminders stay off. In support request S-18, reminders stopped after the update.

A page that handles this says three things where the reader can see them:

1. **Which version it is for.** "This page is for Heronbill 1.4."
2. **How to find out which one you have.** `node heronbill.mjs version` prints `1.4.0`.
3. **What was different before.** "Before 1.4 the setting was `REMINDER_DELAY`. Version 1.4 ignores that name and shows a warning."

The third part is for a while. Remove it when nobody can be on the old version any more, and say in your own notes when that is.

For larger differences, there are two common ways:

- **One page with notes** such as "from 1.4". This suits a few small differences.
- **A copy of the pages for each version**, with a menu to switch. Many site tools offer this. It suits products where people stay on old versions for long. Each copy is a page to keep right.

Version numbers often follow **Semantic Versioning**, where 2.0.0 announces a breaking change. Do not lean on the number to warn people. Heronbill went from 1.3 to 1.4 and a setting stopped working. Say what breaks, in words.

Tie the check of these lines to the release. When a new version is prepared, search the pages for the old version number and decide for each place: change it, keep it as history, or delete it. A line such as "new in this version" is a trap, because it stays on the page long after the version is old. Write the number instead: "since 1.4" is still true next year.

## 2 · Why it matters

- **A true sentence can be false for this reader.** It was right for another version, and nothing on the page says so.
- **The old name is what people search for.** Keeping it in one sentence leads them to the new one.
- **Silent faults cost the most.** With the old setting, no reminder goes out, and the only sign is a warning line.

## 3 · Try it

About fifteen minutes. You give the old reminders page a version.

1. In your practice copy, run `node heronbill.mjs version`.
2. Read rows 64 and 66 of `sources/changes-1.4.md`.
3. Open the Check it card after this one. Say near the top which version the page is for, and how to find out yours.
4. Correct the setting name in the steps.
5. Add a short part for people who come from an earlier version. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 13.7`. It writes the same text to `~/writing-practice/13-7.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 13.7 ~/writing-practice/13-7.md`. Then `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/13-7.md` tries your commands. Neither can tell whether your sentence about the old version is true.

**What you should see:** (1) `1.4.0`. (2) The new name, and the trial run. (3) to (5) Before you start, two of the eight points pass. At the end all eight pass.

## 4 · On your own work

Take one page about a setting, command or screen that has changed. Spend twenty minutes.

- Add the version the page is true for, and how to check it.
- Add one sentence with the old name, if people still have it.
- Do not set up a copy of the pages per version unless people really stay behind.

## 5 · Check yourself

1. Why is a hidden comment with a version not enough? **The reader cannot see it.**
2. What three things does the page say? **The version, how to find yours, and what was different before.**
3. When is one copy of the pages per version worth it? **When people stay on old versions for a long time.**
4. Is the version number a sufficient warning? **No. Say what breaks.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write how your pages name their version and when old notes are removed. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Semantic Versioning, the public convention for numbers such as 1.4.0.

The three sentences are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A bus timetable has a small line on it: valid from the third of May. With that line you know whether the paper in your pocket still counts. Without it, you find out while waiting at the stop.

Your program has a version, and your pages change too. They move at different speeds, and your readers do not all update on the same day.

In Heronbill, version one point four renamed the reminder setting. The Portuguese page was translated from version one point three. It says so in a hidden comment that no reader ever sees. It tells them to use the old name. They do, and no reminders go out.

A page that handles this says three things where the reader can see them. Which version it is for. How to find out which version you have, with the command for that. And what was different before: the old name of the setting, and that the new version ignores it.

That old name matters. It is what people with an old habit will search for, and one sentence takes them to the new one. Remove the sentence later, when nobody can still be on the old version.

For bigger differences, some sites keep a whole copy of the pages for each version. That helps when people stay behind for years. But every copy is one more set of pages to keep right.

Do not leave the warning to the number. The step from one point three to one point four looks small, and a setting stopped working. Say what breaks, in words.

Avoid words such as new or recently. They stay on the page long after they stop being true. Write the number: since one point four. That sentence is still right next year. And at each release, search your pages for the old number and decide, place by place, whether to change it or keep it.

Now give the old reminders page its version, correct the name, and add the sentence for people coming from before. Then run its commands on a fresh copy and see that they work.

</details>
