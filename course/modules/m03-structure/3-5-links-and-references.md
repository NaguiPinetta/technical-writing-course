# Lesson 3.5 · Links and references

**Covers:** what a link text should say; where in a page a link belongs; how to find links that lead nowhere. **Does not cover:** which page should hold which fact (Lesson [3.6](3-6-splitting-and-joining-pages.md)), a map of all pages (Lesson [10.6](../m10-developer-documents/10-6-a-map-for-the-whole-set.md)), or automatic checks in a project (Lesson [13.5](../m13-documents-next-to-the-code/13-5-automatic-checks-for-links-and-style.md)).

## 1 · The idea

At a junction, a road sign says "Harbour 3 km". A sign that says "This way" with the same arrow gets you nowhere you chose.

A **link** is a road sign on a page. Its **link text** is the words you can click. They should tell the reader what is at the other end, so that they can decide without going there.

The front page of Heronbill says:

```markdown
For more information click [here](reminders.md).

See also [API](api.md), [FAQ](faq.md), [errors](errors.md).
```

"Here" says nothing. "API" names a thing but not why you would go. And "see also" gives a reader no way to tell whether they need it.

Name the need and the destination:

```markdown
To warn customers before a bill is due, [turn on payment reminders](reminders.md).
```

**Where a link goes** matters too. Put it where the reader needs it. A link in the middle of step 2 invites them to leave the steps halfway. If they must read something first, say so before the steps. If it is extra, put it at the end.

**A reference** is any pointer to something else: "see the table below", "Lesson 3.6", "section 2". It breaks when things move. Name what you point to as well as where it is: "the table of settings" still helps after the table has moved above.

Two smaller habits help. Use the title of the target page, or words close to it, so that the reader knows they have arrived. And do not link every time a word appears: the second link to the same page in one paragraph adds a choice and no information.

A link to another site is a promise you cannot keep alone, because that page can change or go away. Link to it when the reader needs it, and say in your own words what they will find, so that your page still makes sense if the link stops working.

## 2 · Why it matters

- **A link is a small decision.** Each one asks the reader whether to leave. Give them what they need to answer.
- **Link texts are read alone.** A screen reader can list the links of a page. A list of "here, here, here" tells a person nothing.
- **The words help search.** Somebody searching the page for "reminder" finds "turn on payment reminders".
- **Links go stale without noise.** A renamed file leaves them pointing at nothing, and nothing warns you unless you check.

A link that works can still disappoint. The reminder page behind the old "here" does not name the setting. A check of links tells you that the road exists, not that the place is worth the trip.

## 3 · Try it

About fifteen minutes. You check the links of the old documents, then repair the front page.

1. In your copy of Heronbill, run `node ~/technical-writing-course/practice/check.mjs links docs`. Read the last line.
2. Open the Check it card after this one. For each link, write what a reader would go there to do.
3. Rewrite each line so that the link text says it, in three words or more.
4. Replace "see also" and "for more information" with the case in which a reader needs the page. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 3.5`. It writes the same text to `~/writing-practice/3-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 3.5 ~/writing-practice/3-5.md`. It looks for empty link texts, short ones, the three targets and filler phrases. It cannot tell whether your text matches what the page really holds. Open each page and compare.

**What you should see:** (1) "4 links between pages work." They work, and you have seen how little they say. (2) Before you change anything, four of the seven points pass: the headings and the three targets. (3) The points about "here" and three words pass. (4) The last point passes, seven of seven.

## 4 · On your own work

Take one page of your own with several links. Give it fifteen minutes.

- Read only the link texts. Rewrite those that do not say where they lead.
- Run the link check on the folder, or click each link.
- Leave the pages at the other end for later, but note the disappointing ones.

## 5 · Check yourself

1. What should a link text say? **What the reader gets at the other end.**
2. Why is "here" a poor link text? **Read alone, it tells nothing.**
3. Where does a link to extra background go? **At the end, not in the middle of a step.**
4. What can a link check tell you? **That the target exists, not that it helps.**

## 6 · Writing note

In section 3 of your [writing record](../../kit/writing-record.md), write how you name links and when you check them. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 2.4.4 "Link Purpose (In Context)", asks that the purpose of a link can be worked out from its text or its text with its context.
- CommonMark defines the link syntax of Markdown.

The minimum of three words is a choice of this course for this exercise. A short product name can be a good link text in a sentence that explains it. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You come to a junction. One sign says, harbour, three kilometres. Another says, this way. Which one helps you choose?

A link is a road sign on a page. The words you can click are the link text. They should tell your reader what is at the other end, so they can decide without going there.

The front page of Heronbill's documents says, for more information click here. Then, see also API, FAQ, errors. Here says nothing at all. API names a thing but not why you would go. And see also gives you no way to know whether you need it.

So name the need and the place. To warn customers before a bill is due, turn on payment reminders. Now you can choose. If that is not why you came, you read on.

Where you put a link matters as well. A link in the middle of a step invites your reader to wander off halfway through. If they need something first, say so before the steps. If it is extra, put it at the end.

The same goes for pointers like see the table below. When things move, below becomes above. Name the thing you mean.

Here is the trap. You can run a check that follows every link in a folder. On the old Heronbill documents it reports that the links between pages work. And they do. But the reminder page behind here never names the setting you need. A working link and a useful link are different things.

So do both. Run the check, to catch the roads that end in a field. Then read the link texts on their own, as if you could see nothing else on the page, and ask whether you would follow them. People who use a screen reader may meet them in exactly that way.

Two small habits help. Use words close to the title of the page you point to, so your reader knows they have arrived. And do not link the same page twice in one paragraph. The second link adds a choice and no information.

Now repair the Heronbill front page, and then one of yours.

</details>
