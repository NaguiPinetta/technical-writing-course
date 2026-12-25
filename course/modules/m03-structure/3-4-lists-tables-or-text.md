# Lesson 3.4 · Lists, tables or text

**Covers:** when to use a numbered list, a bulleted list, a table or a paragraph; how to make a table that can be read. **Does not cover:** the wording of each step (Lesson [7.4](../m07-guides-and-tutorials/7-4-steps-that-work.md)), rules and states in a spec (Lesson [6.4](../m06-specs-and-design-documents/6-4-describing-behaviour-rules-states-and-tables.md)), or diagrams (Lesson [12.3](../m12-pictures-and-demos/12-3-diagrams-with-one-message.md)).

## 1 · The idea

A recipe card has three shapes on it. The ingredients stand in a list, so you can check your cupboard. The method is numbered, because you fry the onion before you add the rice. A note at the bottom, "it tastes better the next day", is a sentence.

Each shape tells the reader how to use what is in it. Choose by the content:

| The content is | Use | Heronbill example |
|---|---|---|
| Steps in an order | numbered list | changing a setting |
| Things of the same kind, any order | bulleted list | what a reminder email holds |
| Several things with the same facts about each | table | the six settings |
| A reason, or a line of thought | paragraph | why bills are kept in files |

Here is a paragraph about the settings file, as a tired writer might put it:

> SENDER is the name on the email, and without it the name is Heronbill. CURRENCY is the word printed after an amount, EUR if you leave it out. REMIND_DAYS is how many days before the due date a reminder can go out, from 0 to 30 [...]

To find one setting, you read them all. There are six things here, and each has a name, a purpose and a value used when the line is missing. Same facts about several things: that is a table.

A **table** works when the first column holds what the reader looks up, each column header says what its cells are, and no cell is left empty. If there is nothing to say, write "none", so that a reader knows you did not forget.

Order the rows so that a reader can guess where to look: by name, or by how often each is needed.

A paragraph is still the right shape for "because". "Heronbill keeps bills in files so that Ines can back up one folder" loses its sense when cut into bullets.

## 2 · Why it matters

- **A numbered list keeps the order.** A reader can leave, run a command and come back to step 3.
- **A table answers one question fast.** The eye goes down one column and across one row.
- **A table shows gaps.** An empty cell asks, "what happens without this setting?" A paragraph lets you skip that.
- **A list of fragments can hide the thinking.** Six bullets of three words each leave the reader to work out how they connect.

Keep tables small. On a phone, four or more columns of long text are often hard to read, so many writers stop at three.

## 3 · Try it

About twenty minutes. You give the settings paragraph the shapes its content needs.

1. Open the Check it card after this one. Count the settings in the paragraph and note which facts are given for each.
2. Make a table with three columns: the setting, what it does, and what happens without it. One row for each setting.
3. Put the range of `REMIND_DAYS` in its row.
4. Under a heading, write the change of a setting as numbered steps, each starting with what to do. There are four actions, and the last one matters only if the API is running.
5. Look at what is left over. Keep a sentence only if a reader needs it. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 3.4`. It writes the same text to `~/writing-practice/3-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 3.4 ~/writing-practice/3-4.md`. It looks for the table and its columns, the range, the steps and the restart. It cannot tell whether a cell is true. Compare your "without it" column with the function `settings` near the top of `heronbill.mjs`.

**What you should see:** (1) Six settings, each with a name, a use and a value when missing. Before you change anything, one of the seven points passes, the headings. (2) The table point passes if no cell is empty. (3) The range point passes. (4) The points about steps, verbs and restart pass. (5) With short sentences, all seven pass.

## 4 · On your own work

Find a paragraph of yours that holds several names, values or actions. Spend fifteen minutes.

- Ask what the reader does with it: look up, follow, compare or understand.
- Choose the shape that serves that, and change that one paragraph.
- Leave paragraphs that explain a reason.

## 5 · Check yourself

1. When is a list numbered? **When the order matters.**
2. What calls for a table? **Several things with the same kinds of facts about each.**
3. What goes in a cell when there is nothing to say? **A word such as "none", so that no cell is empty.**
4. What shape suits a reason? **A paragraph.**

## 6 · Writing note

In section 3 of your [writing record](../../kit/writing-record.md), note one place where your documents should become a table or numbered steps. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2, success criterion 1.3.1 "Info and Relationships", asks that structure shown visually, such as lists and tables, is also there in the markup.

The table of shapes is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a recipe card. The ingredients stand in a list, so you can check your cupboard. The method is numbered, because the onion goes in before the rice. And a note at the bottom, better the next day, is an ordinary sentence.

Each shape tells you how to use what is inside. So let the content choose. Steps in an order get numbers. Things of the same kind, in any order, get bullets. Several things with the same facts about each get a table. A reason gets a paragraph.

Now picture the settings file of Heronbill, described in one long block. Sender is the name on the email. Currency is the word after an amount. Remind days is how early a reminder can go out. Read key, write key, today. To find one of them, you read all of them.

There are six things here, and each has a name, a job, and a value that applies when you leave the line out. That is a table. Put the names in the first column, because that is what people look up.

Then something happens that a paragraph would have allowed you to skip. A cell is empty. What does the program do without this line? Now you have to find out. A table is good at showing you what you do not know.

Changing a setting is different. It is a sequence. Open the file, change the value, save, and if the API is running, start it again. Numbers.

And here is the trap. It is tempting to turn everything into bullets, because bullets look tidy. But six fragments of three words leave your reader to guess how they connect. When you are explaining why, write sentences.

Keep tables small. On a phone, many columns of long text are hard to read. Fill every cell, and write none where there is nothing to say, so the reader knows you did not forget. And give each column a name that says what its cells hold, so that somebody can go down one column and across one row and stop.

Your turn. Rewrite the settings block as a table and four steps. Then find one crowded paragraph of your own, ask what the reader does with it, and give it that shape.

</details>
