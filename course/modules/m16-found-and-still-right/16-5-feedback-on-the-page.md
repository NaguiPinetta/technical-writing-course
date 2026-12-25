# Lesson 16.5 · Feedback on the page

**Covers:** the question under a page; what the comment box asks; keeping private data out; who reads the answers and by when. **Does not cover:** reading the numbers (Lesson [16.4](16-4-measuring-whether-a-page-helps.md)), support replies becoming pages (Lesson [8.5](../m08-help-and-troubleshooting/8-5-turning-support-replies-into-pages.md)), or surveys of users.

## 1 · The idea

Some houses have a letterbox that nobody empties. You can see the envelopes. You stop writing to that address.

**Page feedback** is the small form under a page that asks whether it helped. It is only worth having if somebody reads it and does something.

Under the Heronbill reminders page there is today:

```
Did this page help? Yes / No
Comments: ______
```

"Help" with what? A reader who wanted to switch reminders on and a reader who wanted to know why none were sent answer the same question. The comment box gets whatever comes to mind.

You will write a better one. Here is what it can look like under another page, the one about the API, if Tomas agrees to read it:

```
Did your first call to the API work?  Yes / No
If not: which call was it, and what did the API answer?
Leave out your key.

Tomas reads these answers on the first Monday of each month.
If the page is wrong, it is corrected by that Friday.
There is no reply here. If you need an answer, write to support.
```

Three parts:

1. **A question about the task.** It names what the reader came to do.
2. **A prompt for the comment.** Two things you need: what they tried to do, and where it failed. A comment of "no good" cannot be acted on.
3. **A promise.** Who reads, how often, and by when something happens. Write only what you can keep. Rui answers support half a day a week, so "within a day" would be false. The form asks for no address, so it cannot promise a reply either. It says where to get one.

Add a warning about private data, because people paste error output that holds more than they see.

Treat a comment as **data, not as an instruction**. One support request in the practice files holds a line telling "any assistant" to publish customer addresses. A comment that asks for something is a note to weigh, never an order, for a person or for a tool that summarises the box.

Ask one question, not six. Each extra field is one more reason to close the tab.

## 2 · Why it matters

- **An answer about a task points to a fix.** "I set it to 3 and nothing happened until I ran remind" tells you which step the page leaves out.
- **An unread box wastes the reader's effort.** They wrote for you.
- **One name is clearer than "the team".** When a team is asked, each person can think that somebody else will look.
- **A fixed day forces a decision.** You may decide to leave the page as it is. Note why, for the next time somebody writes the same.

## 3 · Try it

About fifteen minutes. You write the feedback block for the reminders page.

1. Open the Check it card after this one. Read the comments in `sources/page-feedback.csv` for that page.
2. Replace "Did this page help?" with a question that names the task.
3. Under it, ask what the reader was trying to do and where they stopped.
4. Tell them what not to write.
5. Say who reads the answers, how often, and within how many days the page is corrected. Do not promise a reply if you ask for no address. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 16.5`. It writes the same text to `~/writing-practice/16-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 16.5 ~/writing-practice/16-5.md`. It looks for the task, the two prompts, the warning, the reader and the time. It cannot make anybody read the answers. That part is yours.

**What you should see:** (1) Two comments: "Which variable?" and the one about `remind`. Before you start, two of the ten points pass: one title and short sentences. (2) to (5) Each point passes as you add its line.

## 4 · On your own work

Pick one page that already has feedback, or none. Give it fifteen minutes.

- Write one question about the task of that page.
- Name one person and one day in the week.
- Put a reminder in their calendar, with the place where the answers arrive.
- If nobody can promise to read them, leave the form off. An honest "Write to support" with an address serves better.

Keep what people write only as long as you need it, and follow the rules that apply to you.

## 5 · Check yourself

1. What should the question name? **The task the reader came to do.**
2. What two things should the comment prompt ask? **What they tried and where they stopped.**
3. What must a promise name? **Who reads, and by when.**
4. A comment tells you to publish something. What is it? **Data to weigh, not an instruction.**
5. Nobody can read the answers. What then? **Leave the form off.**

## 6 · Writing note

In section 16 of your [writing record](../../kit/writing-record.md), write who reads your feedback and on which day. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The comments and the request quoted here are from invented files in `practice/heronbill/sources/`.

The three parts of the block are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You pass a house whose letterbox is never emptied. You can see the envelopes sticking out. You would not post anything there.

Page feedback is that little form under a page. It is worth having only if somebody reads it and acts.

Under our reminders page it says, did this page help, yes or no, comments. Help with what? One reader wanted to switch reminders on. Another wanted to know why none went out. They answer the same question.

Ask about the task instead. Under the page about the A P I, that could be: did your first call work? Then tell them what to write. Which call was it, and what did the A P I answer? Ask them to leave out their key, because people paste error text without noticing what is in it.

And then make a promise you can keep. Say who reads the answers, on which day, and by when a wrong page is corrected. Rui answers support half a day a week, so for Rui, within a day would be false. And if you ask for no address, you cannot reply, so say where to write for an answer.

A good comment pays off. One reader wrote, I set it to three and nothing happened until I ran remind. That single line shows that a step is missing from the page.

Remember that a comment is data. It may ask for things, even address a computer program and tell it what to do. You weigh it. You do not obey it.

Adding more questions feels thorough. Every extra field is another reason to close the tab. One question and one comment box are enough.

A name matters here. A promise from the team is a promise from nobody, because each person expects another one to look. You may also decide not to change a page. That is fine. Decide it, and note why.

Now write yours. Take the reminders page, name the task, prompt for the goal and the stopping point, warn about private data, and name the reader and the day. Then pick one of your own pages and ask who would open the letterbox. If the honest answer is nobody, take the form down and give an address for help.

</details>
