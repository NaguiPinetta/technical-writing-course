# Lesson 12.2 · Screenshots that stay useful

**Covers:** when a picture of a screen is worth taking and when terminal output should be a text block; what to write beside it so that it can be checked and remade. **Does not cover:** choosing the form in general (Lesson [12.1](12-1-when-a-picture-beats-a-paragraph.md)), alt text (Lesson [12.4](12-4-alt-text-and-accessible-pages.md)) or code samples (Lesson [7.5](../m07-guides-and-tutorials/7-5-code-samples-people-can-copy.md)).

## 1 · The idea

Somebody takes a photo of the bus timetable and sends it to you. Months later you stand at the stop with it. Is it still the timetable? The photo does not say when it was taken, or which line's sheet was cut off at the edge.

A **screenshot** is a picture of what a screen showed at one moment, on one version, with one set of data. It does not change when the product does.

Heronbill runs in a terminal. A page about reminders might show this:

```markdown
![screenshot](images/terminal1.png)
```

The terminal held only text. As a picture, the reader cannot copy the command, search for "no address" or enlarge it cleanly. The same content as text:

````markdown
This output is from Heronbill 1.4 with `REMIND_DAYS=3` and the practice date 2027-03-10.

```bash
node heronbill.mjs remind --dry-run
```

```text
reminders on, 3 days
B-104 skipped: no address
B-105 would remind Elif Kaya
B-106 would remind Ana Lima
```
````

For a terminal, use a text block unless the look itself is the point, for instance a colour or a layout that text cannot keep. Put the command and its output in separate blocks, so that copying the command does not take the output with it.

For a screen with buttons, such as the planned Heronbill desk, a screenshot can be the right thing: the reader has to find a place. Then:

- **Show only the part that matters**, with enough around it to find it.
- **Use invented data.** A real customer list in a picture is published with the page.
- **Do not rely on a red circle alone.** Say in the text which button you mean, by its name.
- **Keep words in the text**, not only inside the image.

Text or picture, write what it depends on: the version, the settings and the date. Without that, a reader whose screen says `reminders off` cannot tell whether the page is wrong or their settings differ. Your future self needs it to take the picture again.

## 2 · Why it matters

- **Old pictures look true.** A reader trusts what they see and searches for a button that moved.
- **Text can be checked by a program.** A command in a block can be run again after a release.
- **Private data hides in pictures.** A name in a corner is easy to miss.
- **A stated setup saves a support request.** The reader can compare theirs.

## 3 · Try it

About fifteen minutes. You replace a picture of a terminal.

1. In your copy of Heronbill, set `REMIND_DAYS=3` in `settings.txt`, then run `node heronbill.mjs remind --dry-run`. If it lists fewer bills, you ran `remind` before; start a fresh copy in another folder.
2. Open the Check it card after this one. The picture's content is written above the box.
3. Delete the picture link and the sentence that points at it.
4. Add the command in one code block and the four lines of output in another.
5. Say above them which version, setting and date produced them. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 12.2`. It writes the same text to `~/writing-practice/12-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 12.2 ~/writing-practice/12-2.md`. It looks for the command alone in a block, the output in a block, and the three facts. To see that your command still works, use `check.mjs run` on the same file.

**What you should see:** (1) Four lines, the same as in the picture. (2) Before you start, one of the seven points passes, the title. (3) to (5) The points pass one by one, up to "7 of 7 points pass".

## 4 · On your own work

Find the oldest screenshot in your documents or README. Allow twenty minutes.

- Compare it with what you see today.
- If it shows only text, replace it with a text block.
- If it stays, write beside it, or in a comment in the file, how to take it again.

Do not edit a picture by hand to match the new version. Take it again.

## 5 · Check yourself

1. What does a screenshot not do when the product changes? **Change with it.**
2. What should terminal output usually be? **A text block, apart from the command.**
3. What three things do you write beside output? **The version, the settings and the date it depends on.**
4. What data goes in a screenshot? **Invented data only.**

## 6 · Writing note

In section 12 of your [writing record](../../kit/writing-record.md), write which pictures must be made again after your next release, and how. Mark each decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- CommonMark describes the fenced code blocks and the image syntax used here.

The advice for screenshots is a common habit. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A friend sends you a photo of the bus timetable. Some months later you are at the stop, reading it on your phone. Is it still right? The photo does not say when it was taken. It does not change when the bus company changes the times.

A screenshot is the same kind of photo. It shows one screen, at one moment, on one version, with one set of data.

A page about reminders in Heronbill shows a picture of a terminal. But a terminal holds only text. As a picture, nobody can copy the command, search for the words no address, or enlarge it without it turning soft.

So we replace it. The command goes in one text block, on its own. The four lines that the program prints go in a second block. Separate blocks matter, because someone who copies the command should not get the output with it.

Then comes the part that keeps it useful. Above the blocks, say what they depend on. Heronbill version one point four, remind days set to three, and the practice date. Without that, a reader whose screen says reminders off cannot tell whether the page is wrong or their setting is different. And you will need it yourself when you check the page after the next release.

Screens with buttons are another case. There the reader has to find a place, and a picture helps. Show only the part that matters. Use invented customers, because a real list in a picture goes out with the page. And name the button in the text too, so that a red circle is not the only pointer.

Do not touch up an old picture by painting a new word over an old button. The next person cannot tell what is real. Take it again.

Text has one more use. After a release, somebody can run the command again and compare line by line. Now turn the terminal picture into text blocks, with the setup written above. Then find the oldest screenshot you have, compare it with today, and decide whether it should be a picture at all.

</details>
