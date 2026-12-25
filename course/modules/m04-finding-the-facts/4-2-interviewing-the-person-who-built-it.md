# Lesson 4.2 · Interviewing the person who built it

**Covers:** how to prepare a short talk with the builder; which questions get facts; what to do with the answers. **Does not cover:** trying the thing yourself (Lesson [4.1](4-1-try-it-yourself-first.md)), reading code and changes (Lesson [4.3](4-3-reading-code-tickets-and-changes.md)), or having a spec reviewed (Lesson [6.7](../m06-specs-and-design-documents/6-7-reviewing-a-spec-and-closing-open-questions.md)).

## 1 · The idea

You have ten minutes with a doctor. You do not use them on things you could have read from your own notes. You arrive with what you noticed, when it started, and the two questions that worry you.

An interview with the builder works the same way. Their time is the scarce part. Ask only what the program, the code and the files cannot tell you: why it is so, what was meant, what can go wrong, what happens next.

Tomas built Heronbill. On 4 March the writer asked him how many days of reminders can be set. His answer:

> "Up to 60, I think. Or 30. Look in the code."

That is an honest answer, and it shows two things. Do not ask a person for a number that the program holds. And mark what they are unsure of, so that "I think" does not turn into a fact on your page.

**Before the talk**

1. Try it yourself, so you can say "I ran this and got that".
2. Write your questions, most important first. You may not reach the last one.
3. Ask for a set time, say twenty minutes, and keep to it.

**During the talk**

- Ask about **one concrete case**. "How do reminders work?" invites a long tour. "The last time a customer got no reminder, where did you look first?" gets facts.
- Ask what goes wrong: "What could break if somebody does this?"
- Let them show you. At their own screen, people often remember a step they would leave out when they describe it.
- Repeat back what you heard: "So the API has to be restarted, and the commands do not?"

**After the talk**

Write your notes the same day. Mark each line as tried, not yet tried, or unsure. Test what can be tested. Send them the part about their words and ask them to correct it.

If they cannot meet, send the same two questions in writing. Say which one matters more, and by what date you need it.

## 2 · Why it matters

- **Some facts live in one head.** Why Heronbill uses files and no database is written in no code. Tomas knows: Ines backs up one folder and is done.
- **A prepared person gets a second talk.** Somebody whose twenty minutes were well used will answer your next message.
- **People remember their plans as facts.** A builder may describe what they meant to build. Check it against what runs.
- **Open questions pull the interesting stories.** Those are pleasant and fill the time. Keep them for the end.

## 3 · Try it

About twenty minutes. A bill was marked as paid by mistake, and no command undoes it. Prepare the talk with Tomas.

1. Open the Check it card after this one and read what you have.
2. In your copy, run `node heronbill.mjs help`, and find the function `pay` in `heronbill.mjs`. Write what you tried.
3. Say what only Tomas can tell you.
4. Write two questions, each about a concrete action, file or risk. Each ends with a question mark.
5. Ask for a number of minutes, and say how you will confirm your notes. Press Check.

**Check your work:** use the Check it card after this one. It looks for something you tried, two questions that are not wide open, a time and a way to confirm. It cannot tell whether your questions are the right ones. For each, ask yourself: could I have found this without him?

**What you should see:** (1) One support request and two facts about files; before you write, none of the six parts is ready. (2) The list of commands has no undo. (3) Something like how he did it and what he watches out for. (4) A question that starts "How does it work" does not pass. (5) All six parts are ready.

## 4 · On your own work

Think of one person who knows something your documents need. Spend twenty minutes preparing.

- Write three questions that nothing else can answer.
- Cross out any that the code or the product answers, and go and look.
- Ask for the time in a message that says what it is for. If you built it all yourself, interview yourself in writing, and test each answer as if a stranger gave it.

## 5 · Check yourself

1. What do you ask a builder? **What nothing else can tell you: reasons, intentions, risks and plans.**
2. What makes a good question? **It is about one concrete case.**
3. What do you do with "I think"? **Mark it unsure and check it.**
4. What happens after the talk? **Write the notes the same day, test what you can, and have the person correct their part.**

## 6 · Writing note

In section 4 of your [writing record](../../kit/writing-record.md), write who knows what about your product, and one question that is still open. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The notes of the talk with Tomas are in `practice/heronbill/sources/interview-tomas.md`. They are notes, not a transcript.

The steps before, during and after are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You have ten minutes with a doctor. You do not spend them on your date of birth. You arrive with what you noticed, when it began, and the two things that worry you.

The person who built your tool is that doctor. Their time is what you have least of. So ask what nothing else can answer. Why is it like this? What did you mean? What can go wrong? What comes next?

Tomas built Heronbill. When the writer asked him how many days of reminders can be set, he said, up to sixty, I think, or thirty, look in the code. It is an honest answer, and a lesson. The program knows that number. A person only remembers it. And when somebody says I think, your notes should say it too.

So prepare. Use the thing first, so you can say, I ran this and got that. Put your questions in order, because you may not reach the last. Ask for a set time and keep it.

Then ask about one real case. How do reminders work will get you a long tour. The last time a customer got no reminder, where did you look first, will get you facts. Ask what could break. Ask them to show you. Then say back what you heard, so they can catch your mistake while you are still there.

Avoid the friendly wide question. Tell me about reminders. It feels polite, and twenty minutes later you have a good story and no setting names.

Afterwards, write your notes the same day. Mark what you tested and what you have not. Send them their part and let them correct it.

Some facts live in one head. The reason Heronbill keeps bills in files is written in no code, and Tomas knows it. So keep that door open. A person whose twenty minutes were used well will answer your next message too. If they cannot meet, send your two questions in writing and say which matters more.

Now prepare a talk for a real problem. Somebody at the shop marked the wrong bill as paid, and there is no command to undo it. Only Tomas knows how he fixed it. Write what you tried, two sharp questions, and the minutes you ask for.

</details>
