# Lesson 6.1 · When a spec is worth writing

**Covers:** what a spec is; four signs that a change deserves one; how long it needs to be. **Does not cover:** what goes into it (Lesson [6.2](6-2-the-technical-spec-problem-approach-limits.md)), requirements (Module [5](../m05-requirements/README.md)), or recording a decision that is already made (Lesson [10.3](../m10-developer-documents/10-3-decision-records.md)).

## 1 · The idea

Hanging a coat hook, you hold it to the wall and drill. Carrying a wardrobe up a narrow staircase, you measure the turn first, because half way up is a bad place to learn that it does not fit.

A **spec**, short for specification, is a page written before the work that says what will be built and how it will behave. Some teams call it a design document. Names differ; this course uses spec.

Not every change needs one. Ask four things:

1. **Is there more than one reasonable way?**
2. **Is it hard to take back** once it is out?
3. **Does it touch stored data, or something others depend on?**
4. **Will somebody else build it,** a person or an AI agent?

One yes is a reason to write. Two or more make it hard to skip.

| Change in Heronbill | Signs | Spec |
|---|---|---|
| Fix a typing error in the help text | none | No |
| Remove a wrong payment (planned) | ways, stored data | Yes |
| Rename a setting | others depend on it | Yes |

The second row gets two yeses. There are several ways to do it, as Lesson [6.3](6-3-options-and-trade-offs-written-fairly.md) shows, and it changes stored data about money.

The third row happened. Version 1.4 renamed `REMINDER_DELAY` to `REMIND_DAYS`. The new code is a few characters. But every shop with reminders had the old name in its file, and the old name is now ignored. The log says:

```
2027-03-10 warning: REMINDER_DELAY is ignored since 1.4, use REMIND_DAYS
```

On 9 March the shop wrote that reminders had stopped after the update. A spec would have had to answer "what happens to the old name?" before release.

The signs look forward. They ask what could go wrong for somebody else, not how hard the work feels to you. A week of tidying inside the code may pass all four with a no, while one renamed line in a settings file does not.

The size of the page follows the size of the doubt, not of the code. Half a page is a spec. For the rename, five lines might have done: the old name, the new one, what happens to old files, how shops learn of it, and how to go back.

## 2 · Why it matters

- **A sentence is cheaper to change than released code.** Moving a decision in a text costs a minute.
- **It shows what you have not decided.** You cannot write "what happens to the reminder date" without choosing.
- **It lets somebody object in time.** Ines can read "any paid bill, however old" and say no before it exists.
- **A spec for everything wears people out.** If typos need a document, documents stop being read.

## 3 · Try it

About ten minutes. You decide which of four changes get a spec.

1. In your copy of Heronbill, open `data/bills.json`. It appears after your first command, for example `node heronbill.mjs bills`. This is the stored data that a change can damage.
2. Open the Check it card after this one and read the four changes.
3. For each, go through the four questions and count the yes answers.
4. Write "A: yes" or "A: no", one line per letter. Press Check.

**Check your work:** use the Check it card after this one. It compares your four answers with the reasoning of this lesson. For your own changes, the judgement stays yours.

**What you should see:** (1) Customers and twelve bills in one file, where a paid bill has a `paid` date. (2) and (3) Two changes have no yes at all. (4) Four of four right. An empty card starts at none of four.

## 4 · On your own work

List the next three changes you plan to make. Give it ten minutes.

- Put the four questions to each.
- For one with a yes, write the question you cannot answer yet.
- For one without, do the change and write nothing.
- If you disagree with a sign, write why. The four are a tool, not a law.

## 5 · Check yourself

1. When is a spec written? **Before the work.**
2. Name the four signs. **More than one way, hard to take back, touches data or dependencies, somebody else builds it.**
3. What sets its length? **How much is in doubt, not how much code there is.**
4. Why did the rename deserve one? **Shops had the old name in their settings file.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), name the next change that needs a spec, and which sign says so. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Teams use the names spec, design document and RFC in different ways. The four signs are a choice of this course.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

To hang a coat hook, you hold it to the wall and drill. To carry a wardrobe up a narrow staircase, you measure the turn first. Half way up is a bad place to find out that it does not fit.

A spec is that measuring. It is a page written before the work, which says what will be built and how it will behave.

You do not need one for everything. Ask four questions. Is there more than one reasonable way? Is it hard to take back? Does it touch stored data, or something that others depend on? Will somebody else build it, a person or an AI agent?

In Heronbill, the billing program of our framing shop, fixing a typing error in the help gets four noes. Do it.

Removing a wrong payment, which is planned and not built, is different. There are several ways, and it changes stored data about money. Write first.

And here is one that happened. A new version renamed the setting for reminders. The change in the code was tiny. But the shop still had the old name in its settings file, and the new version ignores it. Reminders stopped, and the shop wrote to support.

A spec would have had to answer one question before the release. What happens to the old name? Five lines would have been enough. The old name, the new name, what happens to existing files, how people hear about it, and how to go back.

So the length follows the doubt, not the code. A big dull change may need little. A small change to something people depend on may need a page.

The trap goes both ways. Without a spec, decisions get made by accident, inside the code. With a spec for every small thing, people stop reading them, and the important one is skipped with the rest.

Look at your next three changes. Ask the four questions of each. Where the answer is yes, write down the one thing you cannot answer yet. That question is the first line of your spec. Where all four are no, make the change.

</details>
