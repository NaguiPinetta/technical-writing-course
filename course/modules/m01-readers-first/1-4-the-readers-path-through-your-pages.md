# Lesson 1.4 · The reader's path through your pages

**Covers:** how a reader moves from page to page; how to trace one path; how to find dead ends and missing links. **Does not cover:** how to word a link (Lesson [3.5](../m03-structure/3-5-links-and-references.md)), splitting and joining pages (Lesson [3.6](../m03-structure/3-6-splitting-and-joining-pages.md)), or a map of a whole set of documents (Lesson [10.6](../m10-developer-documents/10-6-a-map-for-the-whole-set.md)).

## 1 · The idea

In a hospital you follow signs for the X-ray department. Lift, second floor, turn left. Then comes a junction with no sign. Each sign before it was fine. The walk as a whole failed.

A reader rarely stays on one page. They arrive somewhere, follow a link or a search result, and go on until they have what they came for or give up. That route is the **reader's path**. A **dead end** is a page where the goal is not met and nothing says where to go next.

You find these by walking, as one reader with one goal, using only what is on the pages.

Take a case from the inbox. The shop updated Heronbill to version 1.4, and reminders stopped. The program now prints:

```
warning: REMINDER_DELAY is ignored since 1.4, use REMIND_DAYS
```

Suppose that somebody did not see that line and goes to the documentation. They start at `README.md`. It links to four pages: reminders, API, FAQ and errors. They choose reminders, and read:

> Simply set the delay variable to the desired value and restart. [...] If it does not work, contact support.

That is the dead end. The page has no link and no name of a setting. The answer exists: `release-notes.md` says that `REMINDER_DELAY` became `REMIND_DAYS`. No page that this reader saw links to it.

Written down, the path is short:

| Step | Page | What happens |
|---|---|---|
| 1 | README.md | chooses "reminders" from the links |
| 2 | reminders.md | no name, no next step |
| 3 | (support) | writes an email to Rui |

Read alone, each page shows only part of the fault. The reminders page is vague, and the release notes look complete. The walk shows that one needs the other and does not lead there.

The repair can be one sentence with a link, on the page where the reader stops: "Reminders stopped after an update? See the release notes." Better still is to correct the reminders page itself. Do both where you can.

Readers do not all start at the front. A search can drop them in the middle, so each page should say where it is and offer a way on.

## 2 · Why it matters

- **A correct page can be useless if it is not found.** The release notes hold the fix, out of the reader's way.
- **Dead ends become email.** Somebody then answers by hand what a link would have answered.
- **Walking finds missing pages too.** When no page could hold the next step, you know what to write.
- **It is cheap to repeat.** After each release, walk the two or three paths that matter most.

## 3 · Try it

About fifteen minutes. You walk another path, for a developer with a different question.

1. Open the Check it card after this one. Its source gives the question from the inbox: "What does 409 mean when I send a reminder?"
2. In your copy of Heronbill, open `docs/README.md`. Write down who is reading and what they came to do.
3. Choose a link as a developer who calls the API would, and open the page. Use only what the pages have told you so far.
4. Note the pages in order with their file names, and the place where you cannot go on.
5. Now leave the role. Look through the other files in `docs/` for reasons why Heronbill refuses a reminder. Say from which page to which page you would add a link, then press Check.

**Check your work:** use the Check it card after this one. It looks for the five parts, file names in the path and in the link, and a dead end said in more than a word. It cannot tell whether a reader would really choose the link you chose.

**What you should see:** (1) and (2) A developer who wants to know why a reminder was refused. (3) The front page offers four links, and one is the API. (4) The API page stops you: "Standard HTTP codes are used", no list of them and no link. (5) `errors.md` has "Already paid" and "No address". Heronbill sends the code of such an error together with the 409. The third reason, a bill that was reminded before, is on no page, so after the link one row is still missing. The card says "5 of 5 parts are ready".

## 4 · On your own work

Pick one goal your reader has often. Give it twenty minutes.

- Start where they would start, perhaps a search engine or your README.
- Write each page in the order you open it.
- Mark the first place where you had to use knowledge that is not on the page.
- Add one link or one sentence there.

## 5 · Check yourself

1. What is a dead end? **A page where the goal is not met and nothing says where to go.**
2. Why did the release notes not help the reader? **No page on their path linked to them.**
3. Can you find a dead end by reading one page alone? **Often not, you have to walk from page to page.**
4. Where do readers start? **Anywhere, for example from a search result.**

## 6 · Writing note

In section 1 of your [writing record](../../kit/writing-record.md), write the path for your main reader's main goal, and where it breaks. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- `practice/heronbill/docs/` in your copy, which is where the path above runs.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are in a hospital, looking for the X ray department. A sign says take the lift. The next says second floor. The next says turn left. And then you reach a junction with no sign at all. Every sign you saw was correct, and you are still lost.

Your pages are signs like that. A reader rarely stays on one. They arrive somewhere, follow a link or a search result, and go on until they have what they came for, or they give up. That route is the reader's path. Where they can go no further, it is a dead end.

Here is a real case from our billing program, Heronbill. After an update, the reminders at the shop stopped. The setting had been renamed.

Walk it with me. You start at the front page. It offers four links, and you choose the one about reminders. It tells you to set the delay variable to the desired value. It names no setting and offers no link. If it does not work, contact support. So you write an email.

And the answer was there all along. The release notes say that the old name became the new one. Nothing on your way led there.

No single page shows the whole fault. You see it by walking.

Do not walk as yourself. You know where the release notes are, so you go straight to them and all seems well. Walk as your reader, and click only what is on the page in front of you.

The repair is small. On the page where the reader stops, add one sentence with a link. Did the reminders stop after an update? See the release notes. Better still, correct the page too.

There is a second thing to remember. Not everybody starts at the front. A search can drop a reader into the middle of your pages, with no idea what came before. So each page should say what it is about and offer a way onward, even the small ones that you think nobody lands on first.

Now pick one goal your own reader has often. Start where they would start, write down each page, and mark the first place where you needed something that was not there. Put that path in your writing record.

</details>
