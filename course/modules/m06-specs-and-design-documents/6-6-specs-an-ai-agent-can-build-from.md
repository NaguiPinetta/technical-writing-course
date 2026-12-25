# Lesson 6.6 · Specs an AI agent can build from

**Covers:** the five parts an agent needs: goal, limits, files, checks and what to ask about. **Does not cover:** standing instruction files for agents (the course [AI agents at work](https://naguipinetta.github.io/ai-agents-at-work-course/)), building agents (the course [AI agents](https://naguipinetta.github.io/ai-agents-course/)), or writing documents with AI (Module [14](../m14-writing-with-ai/README.md)).

## 1 · The idea

You leave your flat to a house sitter for a week. "Look after the place" will not do. You write: water these plants, the study stays closed, feed the cat at eight, and ring me before you let anybody in.

An **AI agent** here means an AI tool that reads files, changes them and runs commands to reach a goal you give it. It works from what you wrote and what it can find. It has not heard your talk with Ines. A spec for it needs five parts.

For the planned `unpay` command, which Heronbill does not have:

```
  ## Goal
  Add the command unpay <id>, so that the shop can remove a payment that was
  entered on the wrong bill. Behaviour and data: as in the table of states and
  the data part of this spec.

  ## Limits
  Do not change the API or the reminder email. Add no packages. Keep the
  reminded date. Other commands behave as before.

  ## Files
  You may change heronbill.mjs and docs/errors.md. Do not change
  settings.txt, start.json or anything in data/.

  ## Checks
  On a fresh copy:
  1. node heronbill.mjs pay B-105, then node heronbill.mjs unpay B-105, then
     node heronbill.mjs bill B-105 shows the status "open".
  2. node heronbill.mjs unpay B-104 ends with error E34, and data/bills.json
     is the same as before this command.

  ## Ask first
  Ask before you change the form of the data, add a confirmation question,
  or touch a file that is not listed. Ask if a check contradicts the table.
  Report what you ran and what it printed.
```

The **goal** says why, so that the agent can notice a solution that misses the point. **Limits** and **files** are the fence. **Checks** give it a way to find out that it is wrong. **Ask first** marks the decisions that are not its to make.

"Do not change anything in `data/`" is about the change to the code. The checks do write data, in the fresh copy, because `pay` does.

The same five parts help a person who joins next week.

## 2 · Why it matters

- **What is missing gets filled by a guess.** The guess can look finished and be wrong.
- **A list of files makes review shorter.** A change outside the list is seen at once.
- **Checks let it correct itself.** "Make sure it works" has no answer. A command and an expected line do.
- **"Ask first" is cheaper than undoing.** Say which decisions are yours.

A spec is a request, not a lock. If a file must not change, look at what changed afterwards, and use the permission settings of your tool where they exist.

## 3 · Try it

About twenty minutes. You write the five parts for the late notice, an email for each overdue bill. It is planned, and you choose the name of its command.

1. In your copy of Heronbill, list the folder. Decide which files a new command has to change, and which it must not. Run `node heronbill.mjs bills --status overdue` to see which bills it is about.
2. Open the Check it card. Write "Goal:" with the command and what it does for the shop.
3. Write "Limits:" with at least two things that stay as they are.
4. Write "Files:" with what may change and what may not.
5. Write "Checks:" with commands, bill numbers and what each should show. Include one case where nothing may be sent. Write "Ask first:" with two decisions you keep. Press Check.

**Check your work:** use the Check it card after this one. It looks for the five parts and a few things in each. It cannot tell whether an agent would build the right thing. The test of that is to give the spec to one, on a copy, and read every change.

**What you should see:** (1) The program is one file, `heronbill.mjs`. B-102 and B-107 are overdue. (2) to (5) At the start none of the five parts is ready. With all five written, five of five are ready.

## 4 · On your own work

Take a small task you would give an agent. Give it twenty minutes.

- Write the five parts before you open the tool.
- Run the checks yourself first: they should fail for new behaviour.
- After the agent finishes, run them again and read the list of changed files.
- Add to the spec whatever it had to guess.

## 5 · Check yourself

1. Which five parts does this lesson ask for? **Goal, limits, files, checks and ask first.**
2. What do checks give the agent? **A way to find out that it is wrong.**
3. Is a written limit a guarantee? **No, look at what changed.**
4. Why state the goal and not only the steps? **So that a solution that misses the point can be noticed.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), write what an agent must ask before doing in your project. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The courses [AI agents at work](https://naguipinetta.github.io/ai-agents-at-work-course/) and [AI agents](https://naguipinetta.github.io/ai-agents-course/) go further.

The five parts are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are leaving your flat to a house sitter for a week. Look after the place, you say, and you go. Or you write a note. Water these plants. The study stays closed. The cat eats at eight. Ring me before you let anybody in.

An AI agent is a tool that reads your files, changes them and runs commands to reach a goal. It was not in the room when you talked to the shop. It needs the note.

The note has five parts. In our framing shop we plan a command that removes a wrong payment, and it is not built. So we write them.

The goal. Add the command, so that the shop can fix a payment entered on the wrong bill. The reason matters, because it lets a builder notice an answer that misses the point.

The limits. Do not change the programming interface or the reminder email. Add no packages. Keep the reminded date.

The files. You may change the program file and the list of errors. The settings and the data stay as they are.

The checks. On a fresh copy, pay a bill, remove the payment, look at the bill, and it shows open. Then try to remove a payment from an unpaid bill, and see an error with no file changed.

And ask first. Before you change the form of the data. Before you add a question to the user. Before you touch a file that is not on the list.

One warning. A sentence that says do not change this file is a request. It is not a lock. Look at what was changed afterwards, and use the permissions of your tool where it has them.

It is easy to leave out what is obvious to you. It is obvious because you know the shop. Where something is missing, you get a guess, and it may look completely finished.

Try it on a small task. Write the five parts before you open the tool. When the work is done, run your checks and read the list of changed files. Whatever it had to guess goes into the next spec.

</details>
