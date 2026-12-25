# Lesson 7.1 · The quick start

**Covers:** what a quick start is for; how to choose its first result; how few steps it needs; where it sends the reader next. **Does not cover:** reaching one goal in daily work (Lesson [7.2](7-2-the-how-to-guide.md)), teaching a beginner (Lesson [7.3](7-3-the-tutorial.md)), or the README as a whole (Lesson [10.1](../m10-developer-documents/10-1-the-readme-as-a-front-door.md)).

## 1 · The idea

You unpack a new kettle. The leaflet has twelve pages, and one small card on top: fill, close the lid, press the switch. A minute later you have hot water. Now you know the kettle works, and you may read about descaling later.

A **quick start** does the same for a tool. It takes somebody who has nothing yet to the first useful result, in a few minutes, on one path.

Here is what Heronbill offers today:

```text
## Usage

Simply run the script with the desired command. For more information click [here](reminders.md).
```

Which script? Which command? What should happen?

The first decision is the **result**. "Run the help command" is a result for the program, not for the reader. Somebody at a picture framing shop wants to know who is late with a payment. One command answers that:

```bash
node heronbill.mjs bills --status overdue
```

```text
B-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa
B-107  overdue  due 2027-03-08     48.00 EUR  Farid Rahimi
```

It changes no bill, so a newcomer can run it twice without harm.

The second decision is what stands before it. Only what the command cannot work without: Node 18 or later, and a terminal opened in the Heronbill folder. Reminders, the API and the settings can all wait.

So the page has five parts:

1. A title that names the result.
2. What you need, in one or two lines.
3. Two to five steps.
4. What you should see, pasted from a real run.
5. One link to the next page.

## 2 · Why it matters

- **The reader is deciding whether to continue.** A result on their own screen answers that. A paragraph about flexibility gives them nothing to try.
- **Every extra step is a place to stop.** If the quick start asks for a key or a setting that the first result does not need, somebody will get stuck on it for nothing.
- **Shown output is a test.** The reader compares their screen with yours. A difference tells them at once that something is wrong.
- **It is the page you can check most often.** It is short. Run it on a fresh copy after each release.

## 3 · Try it

About fifteen minutes. You turn the "Usage" lines into a quick start.

1. Make a practice copy with `node ~/technical-writing-course/practice/start.mjs heronbill`, and go into the folder. If you have one already and have changed bills in it, delete its folder `data`: Heronbill makes the starting bills again.
2. Run `node --version`, then the command for overdue bills. Keep what it prints.
3. Open the Check it card after this one. Write a title that names the result, not the program.
4. Add what the reader needs: the version of Node and the folder.
5. Write two or three numbered steps with each command in its own block. Paste the output into a second block marked `text`.
6. End with one link, for example to `reminders.md`, and use the name of the page as the link text. Cut "simply" and the praise. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 7.1`. It writes the same text to `~/writing-practice/7-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 7.1 ~/writing-practice/7-1.md`. It looks for the parts, the exact command, the pasted output and the length. It cannot tell whether a newcomer finishes. Run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/7-1.md` to try your commands on a fresh copy, and then give the page to a person.

**What you should see:** (1) A new folder, or a message that it exists already. (2) A version number, then two lines with B-102 and B-107. Before you edit, three of the ten points pass: the headings, the link and the length. (3) to (6) The other points pass as you add the parts.

## 4 · On your own work

Take something you built. Give it about thirty minutes.

- Write down the first thing a new user wants to have. One sentence, in their words.
- Find the shortest real path to it. Try it in an empty folder or with a new account, and note everything you had to fetch.
- Write the page with the output you got. Move every other explanation behind the one link.

If the path takes many steps because of the product, say so to whoever builds it. A page cannot shorten a long setup.

## 5 · Check yourself

1. Who is a quick start for? **Somebody who has nothing set up yet and wants a first result.**
2. How do you choose the result? **By what the reader wants to have, not by what the program can show.**
3. What belongs before the steps? **Only what the first result cannot work without.**
4. Why paste the output? **So that the reader can compare it with their own screen.**
5. Where do reminders and the API go? **On other pages, after the first result.**

## 6 · Writing note

In section 7 of your [writing record](../../kit/writing-record.md), write the first useful result of your quick start and the command or click that gives it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, describes tutorials and how-to guides. A quick start is a common habit between the two, and its five parts here are a choice of this course.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You unpack a new kettle. There is a long leaflet in the box, and on top of it a small card. Fill it, close the lid, press the switch. A minute later you have hot water, and you know the thing works. The leaflet can wait.

A quick start does the same for a tool. It takes somebody who has nothing yet to their first useful result, on one path.

Heronbill, the billing program of our picture framing shop, has a part called usage. It says, "simply run the script with the desired command", and for more information click here. Which command? What should happen? A newcomer cannot tell.

So first, choose the result. Not the help text. That shows that the program runs, but nobody at the shop wants a help text. They want to know who is late with a payment. Heronbill can say that with one command, the one that lists bills with the status overdue. It answers with two lines, two people and two amounts. And it changes nothing, so it is safe to try.

Second, ask what has to be there before that command. Node, version eighteen or later, and a terminal opened in the Heronbill folder. That is all. No key, no settings, no reminders.

Third, show what comes back. Run it yourself and paste the two lines. Now the reader can compare their screen with yours. If they match, they are through. If they do not, they know it now and not next week.

Last, one link. Where does a person go who has seen who is late? To the page about reminders. One next step, with a name that says where it leads.

You will want to show everything your tool can do, because you are proud of it. Resist that. Each extra step is a place where somebody stops. The reminders are good, and they need a setting. So they come later.

Look at what changed. The old lines asked the reader to choose a command. The new page chooses for them, and gives them something true about their own shop.

Now do it for something you built. Write down what a new user wants to have first. Find the shortest path to it on a clean machine. Write only that, paste what you saw, and point to one next page.

</details>
