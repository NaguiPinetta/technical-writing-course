# Lesson 0.2 · Meet the case: a good tool with bad documents

**Covers:** Heronbill, the shop and its people; how to get your own copy and run it; where its documents and sources are. **Does not cover:** sorting the pages by kind (Lesson [0.3](0-3-the-four-kinds-of-page-tutorial-guide-reference-explanation.md)), or reading a page to find its faults (Lesson [0.4](0-4-reading-a-page-like-a-stranger.md)).

## 1 · The idea

You move into a flat where the electricity works. Every socket is fine. But the labels in the fuse box are from the people before: "kitchen" turns off the bedroom. The wiring is good, and you still cannot use it with confidence.

Heronbill is in the same state. It is a small program that keeps bills and sends payment reminders. It works. Its documents do not.

The people in this course are invented, and so is their shop:

- **Alder Frame Shop** makes picture frames and uses Heronbill for its bills.
- **Ines** runs the shop. She runs the reminder command every morning.
- **Tomas** built Heronbill.
- **Rui** answers the support email, half a day per week.
- **You** are the person who now looks after the documents.

The program is real, small and offline. It needs Node 18 or later and nothing else. Here is part of what it says about the shop's bills:

```
$ node heronbill.mjs bills
B-101  paid     due 2027-02-12     84.00 EUR  Ana Lima
B-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa
...
B-105  open     due 2027-03-11     95.25 EUR  Elif Kaya
...
```

And here is what the documentation says about reminders: "Simply set the delay variable to the desired value and restart." The program is exact. The page is not.

In your copy you find three kinds of thing. The program and its settings file, `settings.txt`, show what is true now. The folder `docs/` holds the pages that readers get. The folder `sources/` holds what people wrote and said: support questions, notes from a talk with Tomas, an old plan, a wish list.

These disagree with each other. That is on purpose, because real projects do the same. The old plan says that reminders run by themselves every night. Tomas says they do not. When two texts disagree, you try the program.

The practice date is fixed in `settings.txt` at 10 March 2027, so your results match the lessons.

No email is ever sent. When Heronbill "emails" a customer, it writes a text file into a folder called `outbox/`. You can try anything. If you break your copy, delete the whole `heronbill` folder and make a new one.

## 2 · Why it matters

- **Practice needs something that can prove you wrong.** A sentence about Heronbill is true or it is not, and you can run the command to see.
- **One case keeps the effort on the writing.** You learn one small tool once, then use it in every module.
- **The faults are the usual ones.** A renamed setting that one page never heard of, a question answered with "see the documentation", a promise from a plan that was never built.
- **You can take the method with you.** Where this course says "run it", do the same with your own product.

## 3 · Try it

About fifteen minutes. You get your own copy and ask it seven questions.

You need Node 18 or later (`node --version` shows yours) and Git. Get the course folder once, in a terminal:

```bash
git clone https://github.com/NaguiPinetta/technical-writing-course ~/technical-writing-course
```

After that, nothing here needs a network, and there is nothing else to install.

1. In the terminal, run `node ~/technical-writing-course/practice/start.mjs heronbill`, then `cd ~/writing-practice/heronbill`.
2. Run `node heronbill.mjs bills`. Count the lines, and count how many say open and how many say overdue.
3. Run `node heronbill.mjs remind`. Copy the one line it prints.
4. Open `settings.txt` and find the line that controls reminders. Do not change it yet.
5. Read `sources/README.md`, and the first answers in `sources/interview-tomas.md`.
6. Open the Check it card after this one, answer the seven lines and press Check.

**Check your work:** use the Check it card after this one. It compares your answers with what the program and the sources say. It cannot tell whether you read the answers off your screen or guessed, and only the first way prepares you for the next lessons.

**What you should see:** (1) A line that starts with "Wrote" and gives the path of your copy, then two commands to try. (2) Twelve bills: eight open, two overdue and two paid. (3) "reminders off". (4) A line that says `REMIND_DAYS=0`, where zero means off. (5) A table of seven source files, and the statement that some disagree. (6) "7 of 7 right".

## 4 · On your own work

Choose what you will write about during this course. It can be a tool, a script, a service or a process that you know. Give it fifteen minutes.

- Write down where the truth lives: the code, a settings file, a person.
- Write down where readers get their information today.
- Do not repair anything yet. You are making a list of places.

## 5 · Check yourself

1. Who built Heronbill, and who answers support? **Tomas built it, and Rui answers support.**
2. What happens when the practice tool "sends" an email? **It writes a text file in the outbox folder.**
3. Two texts about Heronbill disagree. What do you do? **Try the program.**
4. Do reminders go out by themselves? **No, somebody runs the remind command.**
5. Which folder holds the pages that readers get? **The docs folder.**

## 6 · Writing note

In section 0 of your [writing record](../../kit/writing-record.md), name the thing you will write about and the place where you check what is true about it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- `practice/heronbill/README.md` in your copy of the course says what each file is.

Heronbill, Alder Frame Shop and its people and customers are invented for this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Imagine that you move into a new flat. The electricity is fine. Every socket works. Then something trips, you open the fuse box, and the labels were written by the people before you. The switch marked kitchen turns off the bedroom. Nothing is wrong with the wiring. You still cannot use it with any confidence.

That is Heronbill. It is a small program that keeps the bills of a picture framing shop and sends payment reminders. It works. Its documents do not.

Let me introduce the people, who are all invented. Ines runs Alder Frame Shop, and every morning she runs the reminder command. Tomas built the program. Rui answers the support email, half a day per week. And you are the person who now looks after the documents.

You get your own copy of the program. It runs on your computer, it needs no connection, and it never sends a real email. When it reminds a customer, it writes a small text file into a folder called the outbox. So try things freely.

Ask it for the bills and you see twelve of them, with a date and a status each. It is exact. Then open the page about reminders, and you read that you should set the delay variable to the desired value. Which variable? What value? The page does not say.

Beside the pages there is a folder of sources. Support questions, notes from a talk with Tomas, a plan written before an older version, a list of wishes from Ines. Some of them disagree. The old plan says that reminders run by themselves every night. Tomas says that you have to run the command.

Be careful with that plan. A written plan looks more official than a note from a chat, so it is tempting to copy it. Do not decide by how a text looks. Try the program.

So your turn. Make your copy, list the bills, run the reminder command, and find the settings file. You will see that reminders are off. Then think of the thing you want to write about yourself, and note where its truth lives. Is it in the code, in a settings file, or in the head of one person? Write that down. You will need it.

</details>
