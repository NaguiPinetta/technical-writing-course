# Lesson 11.8 · Versions, changes and switching off

**Covers:** version numbers and what Semantic Versioning says about them; breaking changes; announcing that something will stop. **Does not cover:** release notes for all users (Lesson [15.1](../m15-announce-and-explain/15-1-release-notes-people-read.md)), keeping pages for old versions (Lesson [13.7](../m13-documents-next-to-the-code/13-7-versions-of-the-product-versions-of-the-page.md)) or how to design changes ([API Design course](https://naguipinetta.github.io/api-design-course/)).

## 1 · The idea

A bus stop moves fifty metres. A sheet on the old post says from when, where to go instead, and that the bus will not stop here any more. Without the sheet, people wait at the old post and miss the bus.

A **breaking change** is a change after which something that worked before no longer works. Heronbill has one. In version 1.4.0 the highest `limit` went from 100 to 50. A program that asked for 100 now gets 400 with `E13`.

The release notes said:

> - limit cap

Which limit? Who is hit? What to do? A notice answers:

> **The highest limit is now 50.** From version 1.4.0, released 8 March 2027, the list call accepts a `limit` of at most 50. Before, it accepted 100. A call that asks for more fails with 400 and `E13`. Set `limit` to 50 or less, and use `next` and `after` to get the rest.

Now the number. **Semantic Versioning** is a public rule for version numbers of the form MAJOR.MINOR.PATCH. In short: raise PATCH for a compatible fix, MINOR for compatible new features, and MAJOR when a change to the public interface is not compatible. By that rule, lowering the limit calls for 2.0.0. It was released as 1.4.0.

You cannot rename a release that is out. You can say the truth: this release breaks calls with a limit above 50. Do not write that the change is small, or that "most users" are unaffected, unless you know who calls. And note that the `/v1` in the address did not change, so the address gave no warning either.

**Switching something off** goes in steps. Say that a thing is **deprecated**: it still works, and it will be removed. Give the date or version of removal, say what to use instead, and only then remove it. OpenAPI lets you mark an operation or parameter `deprecated: true`, and a tool that makes pages from the file can show it.

Heronbill skipped this for `REMINDER_DELAY`: the old name was ignored from the day of the release. The log shows a warning, and reminders stopped for the shop until somebody renamed the setting.

## 2 · Why it matters

- **A caller's program runs without them watching.** It fails at night, and they learn of the change from the failure.
- **A version number is a promise readers act on.** Somebody may install a MINOR update without reading, because by the rule it is safe.
- **"What do I do?" is the real question.** One reader of the release notes asked exactly that.
- **Time to move is a courtesy with a date.** Without a date, "deprecated" reads as "perhaps never".

## 3 · Try it

About twenty minutes. You write the notice about the limit.

1. Open the Check it card after this one and read change 67.
2. In your copy, start the server and call the list with `limit=100`. Note the status and code. Stop the server.
3. Write a title that states the change, with both numbers in the first part.
4. Give the version and the release date from `sources/changes-1.4.md`.
5. Add a part "Are you affected?" that says which calls now fail and how.
6. Add a part "What to do" with the steps, including `next` and `after`. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 11.8`. It writes the same text to `~/writing-practice/11-8.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 11.8 ~/writing-practice/11-8.md`. It looks for the version, date, both numbers, the failure and the way out. It cannot tell whether the tone is honest.

**What you should see:** (2) 400 with E13. (3) Before you write, 2 of the 8 points pass, the headings and the sentence length. (4) The version and date pass. (5) and (6) The rest pass.

## 4 · On your own work

Think of the last change of yours that could stop somebody's script or habit. Give it about twenty-five minutes.

- Write the notice: what, when, who, what fails, what to do.
- Look at its version number. Does it say what Semantic Versioning, or your own rule, would say?
- If you plan to remove something, write the date and the replacement now.

Do not renumber old releases. Say what each one broke.

## 5 · Check yourself

1. What is a breaking change? **One after which something that worked stops working.**
2. Under Semantic Versioning, which number changes for it? **MAJOR.**
3. What does "deprecated" mean? **It still works now and will be removed.**
4. What broke in Heronbill 1.4.0 for API callers? **A limit above 50 is refused.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write your rule for version numbers and how long a deprecated thing stays. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Semantic Versioning 2.0.0.
- OpenAPI Specification 3.1, the `deprecated` field.
- RFC 9745 defines a `Deprecation` response header and RFC 8594 a `Sunset` header, for APIs that want to say this in replies.

The parts of the notice are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A bus stop moves down the road. A sheet on the old post says from which day, and where to go instead. No sheet, and people wait at the old post while the bus drives by.

A breaking change is one after which something that worked stops working. In the last version of Heronbill, the highest number of bills you may ask for at once went down from a hundred to fifty. A program that still asks for a hundred is refused.

The release notes said, limit cap. Two words. Which limit? Am I affected? What do I do?

A notice answers in that order. What changed, with the old and the new value. From which version and date. Who is hit, and what they will see. And the way out: ask for fifty, then follow the next value to get the rest.

Then the version number. Many projects follow a rule called Semantic Versioning, with three numbers. The last one for fixes, the middle one for new things that break nothing, and the first one for changes that do break. By that rule, this release should have started with a two. It was called one point four.

It is tempting to soften this, to say the change is minor or that hardly anyone uses large limits. You do not know who calls. Say that it breaks.

When you can plan ahead, switch things off in steps. First say that the old thing is deprecated, which means it works today and will go. Give the date and the replacement. Then remove it. Heronbill renamed a setting overnight, and the shop's reminders stopped until somebody noticed.

With such a sheet, a developer knows in a minute whether their code is hit, and how to repair it.

And notice what did not help here. The address still begins with the same version, so a program had no sign from the address that something was different. The only warning a caller could have had was a sentence written by a person, early enough to act on it.

Your turn. Take your last change that could stop somebody's script, and write its sheet for the old post.

</details>
