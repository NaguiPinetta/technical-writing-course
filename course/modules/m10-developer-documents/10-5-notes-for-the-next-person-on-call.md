# Lesson 10.5 · Notes for the next person on call

**Covers:** a short note for whoever looks after a tool when you are away; one check, the failures that happen, and whom to ask. **Does not cover:** full runbooks for services that run day and night (the runbook lessons of [Running services in production](https://naguipinetta.github.io/running-production-course/)) or a troubleshooting page for users (Lesson [8.2](../m08-help-and-troubleshooting/8-2-from-symptom-to-fix.md)).

## 1 · The idea

Before a holiday you leave a note for the person who waters your plants. Where the key is, which plant drinks daily, which one must stay dry, and your number. You do not explain botany.

**On call** means being the person who is expected to act when something stops working. A **note for the next person on call** is what they open at that moment. They may be tired, in a hurry, and new to the tool.

The shop has one maintainer in practice. Tomas built Heronbill, and Rui answers support half a day each week. If Tomas is away, what does Rui have? The documents say:

> If it does not work, contact support.

Rui is support. A useful note gives a first move:

```
Check that it works: node heronbill.mjs remind --dry-run. It sends nothing.
Reminders stopped: see REMIND_DAYS in settings.txt, 1 to 30.
Port in use (E31): node heronbill.mjs serve --port 4181
Wrong bill marked paid: there is no command to undo it. Copy the folder, ask Tomas.
Who to ask: Tomas, who built it.
```

The order of a note like this:

**A way to see the state.** One command that changes nothing, and what a good answer looks like. Here, "reminders on, 3 days".

**The failures that have really happened.** The support requests of January to March show three of the kind the person on call meets: reminders stopped after the update, the port was in use, and a wrong bill was marked paid. Write the symptom as it appears, then the move.

**What must not be done.** `pay` has no undo. Tomas once changed the data file by hand. A tired person who copies that without a backup of the folder can damage every bill. Say it before they try.

**What runs when.** `remind` runs only when somebody runs it. Ines runs it each morning. If she is on holiday, nobody does, and nothing reports it.

**Whom to ask, for what.** A name with a topic is better than "the team".

Keep it to one screen. Longer help lives behind links. For a service that many people depend on day and night, teams write runbooks with alerts and escalation, and the course on running services covers those.

## 2 · Why it matters

- **The reader is under pressure.** A command they can copy beats a paragraph they must interpret.
- **A warning prevents the second failure.** The risk after a mistake is a hurried repair.
- **Silent gaps show up late.** A job that only a person starts stops when that person is away.
- **It frees the builder.** Tomas can be unreachable for a week without the shop guessing.

## 3 · Try it

About twenty minutes. You write the note for Heronbill.

1. Open the Check it card after this one and read the three support requests.
2. In your copy, run `node heronbill.mjs remind --dry-run`. Then start `node heronbill.mjs serve`, and start it again in a second terminal to see what a busy port says. Stop the first one with Ctrl+C.
3. Fill in **Check that it works** with one harmless command.
4. Fill in **Reminders stopped** and **Port in use** with the exact setting and the exact option.
5. Fill in **Wrong bill marked paid**. Say first what is not possible, then what to do.
6. Fill in **Who to ask**, with a name and a topic. Press Check.

**Check your work:** use the Check it card after this one. It looks for a harmless command, the setting, the option, the warning and a name. It cannot tell whether the person named has agreed to be asked. Ask them.

**What you should see:** (1) At the start, 0 of 5 parts are ready. (2) "reminders off" on a fresh copy, and "Error E31: Port in use" from the second start. (3) to (6) The parts pass one by one. A line with `REMINDER_DELAY` alone does not pass, because the program ignores that name.

## 4 · On your own work

Pick something that would stop if you were away for a week. Give it about half an hour.

- Write the one command or page that shows whether it works.
- Write the last two things that broke, and what you did.
- Write what only you can do, and who could learn it.

Do not try to cover each possible failure. Add a line after each real one.

## 5 · Check yourself

1. What comes first in the note? **A way to check the state that changes nothing.**
2. Which failures go on the page? **The ones that have happened or are likely, with the move for each.**
3. Why say that there is no undo for `pay`? **So nobody tries a risky repair in a hurry.**
4. What stops silently when Ines is away? **The reminder run, because somebody has to start it.**

## 6 · Writing note

In section 10 of your [writing record](../../kit/writing-record.md), write who acts when your project stops and what they open first. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The runbook lessons in [Running services in production](https://naguipinetta.github.io/running-production-course/) go further, with alerts and escalation.

The one-screen note and its order are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Before a holiday you leave a note for the friend who waters your plants. Where the key is. Which plant drinks every day. Which one must stay dry. Your number. You do not explain botany.

A note for the person on call is that note for a tool. On call means being the one who is expected to act when something stops. That person may be tired and in a hurry.

At the frame shop, Tomas built Heronbill and Rui answers support half a day a week. If Tomas is away and something breaks, the old page tells Rui to contact support. Rui is support.

So write first moves.

Start with a way to see the state, with a command that changes nothing. The dry run of the reminder command does that.

Then the failures that really happen. Reminders stopped after an update? Look at the remind days setting. The port is already in use? Start the program on another port. A wrong bill marked as paid? Here is the trap. There is no command to undo it. The builder once repaired the data file by hand. A hurried person who copies that move, without first copying the folder, can damage every bill. So say there is no undo, and say whom to ask, before they try anything.

Then say what only runs when a person starts it. Ines runs the reminders each morning. When she is away, they stop, and nothing tells you.

Last, a name and a topic. Ask Tomas about the program. Not, ask the team.

Keep it to one screen. A service that thousands rely on needs a fuller runbook, with alerts and escalation. A small shop needs a page that can be read standing up.

Rui now has something to do in the first minute, and knows what to leave alone.

Where do the failures come from? From the questions people really sent. You do not have to imagine disasters. Take the last few months of support mail, pick the ones that stop work, and write what you see on the screen next to what you do.

Your turn. Think of what would stop if you were away for a week, and write that one screen.

</details>
