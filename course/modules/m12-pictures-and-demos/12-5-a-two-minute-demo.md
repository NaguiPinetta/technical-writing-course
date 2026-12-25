# Lesson 12.5 · A two-minute demo

**Covers:** planning a short demonstration: one goal, a known starting state, a few steps, a visible proof and a way on if it fails. **Does not cover:** turning a page into a talk (Lesson [15.5](../m15-announce-and-explain/15-5-turning-a-page-into-a-talk.md)), tutorials people follow themselves (Lesson [7.3](../m07-guides-and-tutorials/7-3-the-tutorial.md)) or the announcement around a release (Lesson [15.2](../m15-announce-and-explain/15-2-the-announcement.md)).

## 1 · The idea

Somebody shows a flat to a visitor. A good showing does not open each cupboard. It starts at the door, walks to the thing the visitor asked about, turns on the tap to show that the water runs, and stops.

A **demo** is that walk through a product: somebody shows it working, live or recorded. In two minutes there is room for one goal.

A weak plan for Heronbill is "show the reminders". A plan that somebody else could follow is this:

| Part | For Heronbill |
|---|---|
| Goal | Ines can see who would get a reminder before any is written. |
| Start state | A fresh copy, large text, `REMIND_DAYS=0`. |
| Steps | Run the trial, show "reminders off", set 3, save, run again. |
| Proof | B-105 and B-106 would be reminded; B-104 is skipped. |
| If it fails | Open the settings file, check that it is saved, run again. |
| Time | 2 minutes, timed once. |

The command in the middle is the safe one:

```text
node heronbill.mjs remind --dry-run
```

It writes no reminder and changes no bill, so you can rehearse it as often as you like and get the same lines. Rehearsal is where you find the step that needs a sentence of explanation, and the one that nobody needs. A demo that runs `remind` without `--dry-run` changes the data: the second time, B-105 and B-106 are not listed, because each bill gets one reminder.

The **start state** is the part most often left to chance. Write down what must be open, which settings have which value, and how to get back there. Here: a new copy of the practice tool. Use invented data, close other windows, and turn off notifications.

Keep the screen readable for the watcher: large letters, a short command prompt and an empty window before you begin. If you present live, type slowly enough to be followed, or paste from your plan.

Show the problem before the answer. "reminders off" first, then the four lines, lets the watcher see what the one setting does. Say what you are about to do, do it, then say what to look at. Silence while typing leaves people watching the cursor.

## 2 · Why it matters

- **Attention is on one thing.** A second feature pushes the first out.
- **A live product can differ from your memory.** A known start state removes most surprises.
- **A visible proof lets people judge.** "It worked" is your word; four lines on a screen are not.
- **A written plan can be given by somebody else**, and checked against the product after a release.

## 3 · Try it

About fifteen minutes. You write the plan and walk it once.

1. Make a new copy of the practice tool in an empty folder, with `PRACTICE_ROOT=~/demo node ~/technical-writing-course/practice/start.mjs heronbill`.
2. Run `node heronbill.mjs remind --dry-run`, set `REMIND_DAYS=3` in `settings.txt`, and run it again. Note both outputs.
3. Open the Check it card after this one. Fill in the goal and the start state.
4. Write the steps in order with the command, then the proof and what you do if it fails.
5. Read the steps aloud while doing them, with a clock. Write the time. Press Check.

**Check your work:** use the Check it card after this one. It looks for the six parts, the trial command and a time of two minutes or less. It cannot time you or tell whether the watcher cares about your goal.

**What you should see:** (1) A new folder. (2) "reminders off", then the four lines. (3) and (4) Each part is accepted on its own. (5) "6 of 6 parts are ready".

## 4 · On your own work

Choose one thing people ask you to show. Allow twenty minutes.

- Write the six parts.
- Rehearse once from the start state, with a clock.
- Cut one step that does not lead to the proof.

If you record it, check the picture for names, keys and messages before you share it. Keep the plan next to the recording, so that it can be made again.

## 5 · Check yourself

1. How many goals fit in two minutes? **One.**
2. Why use `--dry-run` in the demo? **It writes no reminder and changes no bill, so it can be repeated.**
3. What is the start state? **What must be open and set before you begin, and how to get back to it.**
4. What should the demo end on? **A proof the watcher can see.**

## 6 · Writing note

In section 12 of your [writing record](../../kit/writing-record.md), write the goal of your next demo and its start state. Mark them decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The behaviour of `remind --dry-run` is in the practice program, `heronbill.mjs`.

The six parts are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Somebody is showing a flat. A good host does not open every cupboard. They start at the door, go to the thing the visitor asked about, turn on the tap to show that the water runs, and stop there.

A demo is that walk through a product. In two minutes there is room for one goal.

For Heronbill the goal is this. Ines can see who would get a reminder before any is written. Not a tour of reminders, one thing she can do afterwards.

Then the starting state. A fresh copy of the program, text large enough to read, reminder days still set to zero, other windows closed. Write it down, with the way to get back there. This is the part people leave to chance, and it is why a demo that worked last night shows something else today.

Now the steps. Run the trial command. It says reminders off. That is the problem, shown first. Open the settings, set the days to three, save, run the trial again. Four lines appear. Elif Kaya and Ana Lima would be reminded, and Dora Novak's bill is skipped, because there is no address. That is the proof, on the screen, for anybody to read.

Say what you are going to do, do it, and say what to look at.

The trial run is chosen with care. It writes no reminder and changes no bill, so you can rehearse ten times and see the same lines. Run the real command instead, and on your second try those two bills are gone from the list.

Plan one failure too. If it still says reminders off, check that the file was saved. Having that sentence ready keeps you calm.

Watch out for the extra minute. While I am here, let me also show you. That is where the one goal gets lost. If people want more, they will ask.

Write all of it down, short enough to read at a glance, so that a colleague could give the same demo when you are away. Now write the plan and walk it once with a clock. Then take something people often ask you to show, give it one goal and a proof, and cut the step that leads nowhere near it.

</details>
