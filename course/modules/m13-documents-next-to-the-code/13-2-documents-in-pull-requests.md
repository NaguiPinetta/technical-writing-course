# Lesson 13.2 · Documents in pull requests

**Covers:** why a page belongs in the same change as the behaviour it describes; how to describe such a change; what a reviewer looks for. **Does not cover:** how to write a review comment (Lesson [13.3](13-3-reviewing-someones-writing.md)), or Git itself (the [Git and GitHub course](https://naguipinetta.github.io/git-github-course/)).

## 1 · The idea

A shop changes its opening hours. Somebody updates the till, the staff plan and the website. The sign on the door still shows the old hours, and that is what a customer reads.

A **pull request** is a proposed change that another person can look at before it becomes part of the project. When your documents are files next to the code, the page and the behaviour can travel in one pull request. Keeping documents this way is often called **docs as code**.

Heronbill shows what happens without it. Version 1.4 lowered the highest `limit` of the API from 100 to 50. The program changed. The API page did not:

```markdown
- GET bills - gets bills. Parameters: status, limit (max 100), after
```

A developer who trusts the page asks for 100 and gets status 400 with the code E13. In support request S-15 a developer reports exactly that: `limit=100` worked in a test version, and now it fails with E13.

The habit: **a change that a reader can notice changes its page in the same pull request.** The reviewer then sees the new behaviour and the new sentence side by side.

The description of the pull request helps the reviewer. Four short parts do it:

```markdown
**What changes:** the highest limit of GET /v1/bills is now 50. It was 100.
**Who notices:** developers who ask for more than 50 bills at a time.
**Pages changed:** docs/api.md and docs/release-notes.md.
**How checked:** limit=100 gives status 400 with E13; limit=50 gives the list.
```

Sometimes no page changes. Change 61 in version 1.4 moved how the settings are read inside the code, and nobody can notice it. Then the third part says "none, because nobody can notice this". Writing that line makes somebody ask the question.

A reviewer asks three things. Does the new sentence match the new behaviour? Is there another page that says the old thing? Would a reader who has the old habit learn that it changed?

The second question needs a search, not memory. Search all pages for the old value or the old name.

The same holds for a rename. When a setting gets a new name, the pages that teach it, the pages that troubleshoot it and the translated pages all carry the old one. A pull request that renames the setting and changes one page is not finished. If some pages have to wait, such as a translation, write that in the description and name who will do it. A known gap with a name is better than a silent one.

## 2 · Why it matters

- **The writer knows the facts that day.** A week later, somebody has to find out again what changed and why.
- **A missing page is visible before release.** A reviewer can say "the API page still says 100" while it costs one line.
- **The history explains the page.** Later, a reader of the project history finds the sentence and the change that caused it together.
- **Nobody has to remember a second job.** "Documents afterwards" is a task with no owner and no date.

## 3 · Try it

About fifteen minutes. The example above describes change 67. You describe change 64, the renamed setting.

1. Read the change list for 1.4 in `practice/heronbill/sources/changes-1.4.md` and find number 64.
2. Copy the practice tool with `node ~/technical-writing-course/practice/start.mjs heronbill` if you have no copy yet. Search its `docs` folder for the word `delay`, in capitals or not.
3. Open the Check it card after this one. Write what changes, with the old name and the new one.
4. Write who notices. Then name every page that speaks of the old setting, the translated one included.
5. In your copy, put `REMINDER_DELAY=3` in `settings.txt` and run `node heronbill.mjs remind --dry-run`. Then use the new name and run it again. Write what you saw, so that a reviewer can repeat it. Press Check.

**Check your work:** use the Check it card after this one. It looks for the four parts, both names and the pages. It cannot tell whether you changed the page or whether your check was run.

**What you should see:** (1) The row for 64: the setting has a new name, and the old one is ignored. (2) Three pages: `reminders.md`, which only says "the delay variable", `pt-BR/reminders.md` and `release-notes.md`. (5) With the old name, a warning and "reminders off". With the new one, "reminders on, 3 days". On the card, the first line counts the parts that are ready, up to four of four.

## 4 · On your own work

Look at your last three merged changes. Spend fifteen minutes.

- For each, ask: could a user or a developer notice it?
- If yes, search your pages for the old name or value.
- Fix one page that you find. Leave the rest on a list.

Then add one line to your pull request template: "Pages changed, or why none".

## 5 · Check yourself

1. When should a page change? **In the same pull request as a behaviour that a reader can notice.**
2. What does the reviewer compare? **The new behaviour and the new sentence.**
3. What do you write when no page changes? **"None", with the reason.**
4. How do you find other pages that say the old thing? **Search for the old value or name.**

## 6 · Writing note

In section 13 of your [writing record](../../kit/writing-record.md), write the line about pages that your pull requests will carry, and who checks it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- "Docs as code" is a common name for keeping documents in the same tools and review as the program. It is a habit, not a standard.

The four-part description is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A shop changes its opening hours. The till knows, the staff know, the website knows. The sign on the door still shows the old hours. And the sign is what the customer reads.

Documents go out of date the same way. The program changes today, and the page is left for later. Later has no date and no owner.

In Heronbill, version one point four lowered the highest number of bills that the API gives back in one call, from one hundred to fifty. The code changed. The API page still says one hundred. A developer who believes the page asks for one hundred and gets an error. They did what the page said.

A pull request is a proposed change that somebody else looks at before it goes in. When your pages live next to your code, the page can travel in the same pull request as the behaviour. The reviewer sees both side by side.

So describe the change in four short parts. What changes, with the old value and the new one. Who notices. Which pages change. And how you checked it, in a way the reviewer can repeat.

Sometimes no page changes. Moving some code around inside the program is such a case, because nobody outside can notice. Write none, and write why. That one line makes somebody stop and ask.

It is easy to change the page you remember and miss the other one. Look for the old value or the old name across all your pages before you call it done.

A reviewer then asks three things. Does the new sentence match the new behaviour? Does another page still say the old thing? And would somebody with the old habit find out that it changed? A translated page that has to wait is named in the description, with the person who will do it, so that it does not quietly stay wrong.

Now try it. Write the description for the renamed reminder setting, and find all the pages that still speak of the old one. Then take your own last three changes, ask of each one whether a user could notice it, and fix one page that still says the old thing. Git itself has its own course, linked on the page.

</details>
