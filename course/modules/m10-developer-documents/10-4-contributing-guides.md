# Lesson 10.4 · Contributing guides

**Covers:** what a newcomer needs before their first change; a safe way to try it; what to send and who looks at it. **Does not cover:** Git, branches and pull requests ([Git and GitHub course](https://naguipinetta.github.io/git-github-course/)), documents inside a pull request (Lesson [13.2](../m13-documents-next-to-the-code/13-2-documents-in-pull-requests.md)), or files that instruct AI agents ([AI agents at work course](https://naguipinetta.github.io/ai-agents-at-work-course/)).

## 1 · The idea

A shared kitchen has a card on the fridge. It says where the pans go, what to do before you leave, and whom to tell when the oven breaks. A card that said "please be considerate" would change nothing.

A **contributing guide** is that card for a project. It is for somebody who wants to change something and does not yet know how things are done here. It is often a file named `CONTRIBUTING.md`.

Here is a draft that many projects would recognise:

> Pull requests are welcome! Please make sure your code is clean and follows best practices.

A newcomer learns nothing they can do. What do they install? How do they try a change without sending reminders to real customers? Who reads it?

A useful guide answers five questions.

1. **What do I need?** For Heronbill, Node 18 or later and a copy of the folder.
2. **How do I try a change safely?** Work on a copy, never on the folder with the shop's bills. `node heronbill.mjs remind --dry-run` shows what would happen and sends nothing:

```
reminders off
```

That is the answer on a fresh copy, because `REMIND_DAYS` is 0. Set it to 3 in the copy and you see three bills, one of them skipped.

3. **What are the steps to a first change?** Numbered, short, ending in a way to compare before and after.
4. **What do I send?** What changed, why, and what you ran. Ask for the documents too. When version 1.4 renamed a setting, the Portuguese page kept the old name, and people who follow it get no reminders.
5. **Who looks at it, and what happens then?** A name, and an honest word about time.

The fifth question has a trap. Heronbill's sources do not say who accepts a change. Tomas built the program, so a draft can name him, but mark that as a guess and ask. A guide that invents a process misleads the first person who follows it.

Say also what you do not want. If new features need a talk first, say so before somebody spends a weekend on one.

Heronbill has no automatic tests in its folder. Do not write "run the tests". Write what a person can really run and what they should see.

## 2 · Why it matters

- **A newcomer can start without a meeting.** Each unanswered question is a message to Tomas and a wait for the answer.
- **A safe way to try protects real data.** `remind` without `--dry-run` marks bills as reminded, and each bill gets one reminder.
- **Asking for the documents keeps them true.** The person who changed the behaviour knows best which page is now wrong.
- **A named reader means the change is seen.** A change sent to "the team" can sit unread.

## 3 · Try it

About twenty minutes. You write the contributing guide of Heronbill.

1. Open the Check it card after this one and read the draft.
2. In a copy of Heronbill, run `node heronbill.mjs remind --dry-run`, set `REMIND_DAYS=3` in `settings.txt`, and run it again.
3. Write a title and say who the page is for and what they need.
4. Add a part about trying safely: work on a copy, with the dry run in a code block.
5. Write three to eight numbered steps from copying the folder to updating the pages in `docs/`.
6. Add a part about sending it: what changed, why, what you ran, and who reads it. If you are guessing the name, say so. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 10.4`. It writes the same text to `~/writing-practice/10-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 10.4 ~/writing-practice/10-4.md`. It looks for the parts and for empty demands. It cannot tell whether your process is the one the team follows.

**What you should see:** (1) Before you change anything, 2 of the 10 points pass. (2) First "reminders off", then "reminders on, 3 days" with B-104 skipped, and B-105 and B-106 that would be reminded. (3) and (4) The points about Node, the copy and the command pass. (5) The steps and the documents pass. (6) The last points pass.

## 4 · On your own work

Think of the last person who asked you how to change something you look after. Give it about twenty-five minutes.

- Write down the questions they asked, in their order. Answer each one in the guide.
- Follow your own steps on a clean copy.
- Replace one vague demand with something a person can check.

Leave rules you do not enforce off the page.

## 5 · Check yourself

1. Who reads a contributing guide? **Somebody who wants to make a change and does not know the habits here.**
2. What makes a first try safe in Heronbill? **A copy of the folder and the dry run.**
3. Why ask for the documents with the change? **Pages go out of date when behaviour changes without them.**
4. What if you do not know who accepts changes? **Mark it as a guess or open, and ask.**

## 6 · Writing note

In section 10 of your [writing record](../../kit/writing-record.md), write the command a newcomer to your project can run without harm. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Many code hosts show a link to a `CONTRIBUTING.md` file when somebody opens an issue or a change. Check how yours does it.

The five questions are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

In a shared kitchen there is a card on the fridge. Pans go under the sink. Wipe the table before you leave. If the oven breaks, tell Sam. Now picture a card that only says, please be considerate. Nothing changes.

A contributing guide is the card for a project. It is for somebody who wants to change something and does not yet know how things are done here.

A common draft says that changes are welcome, and please make sure your code is clean. The newcomer cannot do anything with that. So answer their questions.

What do I need? For Heronbill, Node version eighteen or later, and a copy of the folder.

How do I try a change without bothering real customers? Work on the copy. Then run the reminder command as a dry run. It shows who would get a reminder and sends nothing. On a fresh copy it answers, reminders off, because the setting is zero. Set it to three and you see which bills it picks. That gives the newcomer something to compare before and after their change.

What are the steps? Copy, run, change, run again, update the pages.

What do I send? What changed, why, and what you ran. And ask for the documents. When a setting was renamed in Heronbill, the Portuguese page kept the old name, and anybody who follows it gets no reminders.

Who looks at it? Here is the trap. The sources do not say who accepts changes. Tomas built the program, so you may name him in a draft, but mark it as a guess and ask him. A guide that invents a process misleads the first person who trusts it.

The same goes for tests. There are none in the folder, so do not tell anybody to run them.

With that page, a stranger can make a first change and hand it over without waiting for a meeting.

Say also what you do not want. If a new feature needs a conversation first, write that down, before somebody gives a whole weekend to it. It is kinder to say so at the door than after the work is done.

Your turn. Remember the last questions somebody asked about changing your project, and answer them on one page.

</details>
