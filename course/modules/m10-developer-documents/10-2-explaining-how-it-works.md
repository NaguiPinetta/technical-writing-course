# Lesson 10.2 · Explaining how it works

**Covers:** what an explanation is; following one action through the parts; saying what follows from the design. **Does not cover:** the steps of a task (Lesson [7.2](../m07-guides-and-tutorials/7-2-the-how-to-guide.md)), the record of why a choice was made (Lesson [10.3](10-3-decision-records.md)), or pictures of the parts (Lesson [12.3](../m12-pictures-and-demos/12-3-diagrams-with-one-message.md)).

## 1 · The idea

A friend asks how the post gets from your door to theirs. You could name the parts: a box, a van, a sorting hall. Or you could follow one letter: you drop it in the box, a van empties the box at five, the hall reads the postcode. The second answer is the one they can use.

An **explanation** is a page that helps a reader understand. They are not doing a task at that moment and they are not looking one value up. They want a picture in their head that lets them guess correctly what will happen.

Here is what Heronbill offers today under "Architecture":

> The data is stored in a file. The settings are stored in another file. There is an API.

Each sentence is true. A reader still cannot say which file to back up, or what a reminder run changes.

A useful explanation does three things.

**It names the parts with their real names.** Heronbill is one folder:

```
heronbill.mjs     the program
settings.txt      your choices
data/bills.json   customers and bills
outbox/           one text file for each reminder
heronbill.log     what was added, paid and reminded
```

**It follows one action through the parts.** When you run `remind`, the program reads the settings, then the bills. For each bill that is due soon enough, it writes a file in `outbox/`, saves the date on the bill and adds a line to the log. No email leaves the computer.

**It says what follows for the reader.** This is the part that a list of files misses. Tomas, who built Heronbill, put it like this in an interview:

> Ines backs up one folder and she is done. A database would need somebody to look after it. The price is that two people cannot write at the same moment.

From that, a reader can predict. A copy of the folder is a backup. Each change saves the whole of `data/bills.json`, so if two people write at once, one change can overwrite the other. The program does not stop them. And one more consequence: a command reads the settings each time it runs, while the API reads them once, when it starts. After a change in the settings, the running API has to be restarted.

Leave out what the reader cannot use. How the program loops over the bills, or what its functions are called, helps somebody who changes the code, and they can read it there.

## 2 · Why it matters

- **People guess when nobody explains.** The planning note said that reminders would run by themselves at night. Somebody who believes that waits for reminders that nobody is sending.
- **Consequences prevent accidents.** "Two people should not write at once" changes what Ines and Rui do on a busy morning.
- **It shortens the other pages.** A guide can say "restart the API" and link here for the reason.
- **It shows a new maintainer where to look.** A wrong amount lives in one file, and they know which.

## 3 · Try it

About twenty minutes. You write "How Heronbill works".

1. Open the Check it card after this one. It shows the old text and the two answers from the interview with Tomas.
2. In your copy of Heronbill (`node ~/technical-writing-course/practice/start.mjs heronbill`), list the folder. Run `node heronbill.mjs bills`, then list it again.
3. Write a title and one sentence that says what the whole is made of.
4. Add a part "Where things are" with each file and folder by its exact name.
5. Add a part that follows one reminder run, in the order it happens.
6. Add a part "What follows from this": how to back up, what happens with two writers, and when a restart is needed. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 10.2`. It writes the same text to `~/writing-practice/10-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 10.2 ~/writing-practice/10-2.md`. It looks for the names, the consequences and short sentences. It cannot tell whether the order of your run is right. Compare it with what `remind --dry-run` prints.

**What you should see:** (1) Before you change anything, 2 of the 10 points pass. (2) After the first command that reads the bills, a new folder `data` is there. (3) and (4) The four points about names pass. (5) The explanation grows to more than 80 words. (6) The points about backup, writing at the same moment and restart pass.

## 4 · On your own work

Choose one thing in your project that people keep guessing about. Give it about thirty minutes.

- Follow one action from start to end and write each part it touches.
- Add one sentence for each thing the reader can now predict.
- Cut the names of functions that the reader will never call.

Do not turn the page into steps. If you find yourself writing "open the file and set", that belongs in a guide.

## 5 · Check yourself

1. What does an explanation give the reader? **A picture that lets them predict what will happen.**
2. What makes a list of parts into an explanation? **Following one action through them and saying what follows.**
3. Where does the price of using files show for a reader? **Two writers at the same moment can overwrite each other.**
4. Why does the running API need a restart after a settings change? **It reads the settings once, when it starts.**

## 6 · Writing note

In section 10 of your [writing record](../../kit/writing-record.md), write one thing about your project that a user would guess wrongly. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, uses "explanation" for pages that help a reader understand.

Following one action through the parts is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A friend asks you how a letter gets from your door to theirs. You could list the parts. A post box, a van, a sorting hall. Or you could follow one letter. You drop it in the box. A van empties the box in the afternoon. In the hall a machine reads the postcode. Now your friend can guess what happens to a letter posted at night.

That is what an explanation is for. The reader is not doing a task and not looking up a value. They want a picture that lets them predict.

The page about how Heronbill works says this today. The data is stored in a file. The settings are stored in another file. There is an interface for programs. All true. And the person who looks after the shop's computer still cannot say what to back up.

So first, name the parts as they are called. One folder. The program. The settings file. A data file with customers and bills. A folder named outbox. A log.

Next, follow one action. When somebody runs the reminder command, the program reads the settings and then the bills. For each bill that is due soon, it writes a text file into the outbox, notes the date on the bill, and adds a line to the log. No email leaves the computer.

Then the part that lists always miss. What follows from this? The person who built it gave the answer in an interview. Ines backs up one folder and she is done. The price is that two people cannot safely write at the same moment. Each change saves the whole file, so one can overwrite the other, and nothing warns you.

One more thing follows. A command reads the settings every time. The interface for programs stays running and reads them only at the start. Change a setting, and you restart it.

Leave out what the reader cannot use, such as how the code loops over the bills. Somebody who changes the code will read the code.

Now pick one thing in your own project that people keep guessing about, and follow one action through it.

</details>
