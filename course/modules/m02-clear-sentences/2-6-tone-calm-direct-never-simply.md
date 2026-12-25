# Lesson 2.6 · Tone: calm, direct, never “simply”

**Covers:** what tone is in a document; words that judge the reader's effort; how to be direct and still polite. **Does not cover:** the voice of a whole product and its screens (Lesson [9.8](../m09-ux-writing/9-8-one-voice-and-a-tone-for-each-moment.md)), or the wording of errors (Lesson [9.4](../m09-ux-writing/9-4-error-messages-that-help-people-recover.md)).

## 1 · The idea

You ask at a help desk how to renew a card. "Oh, you just go to the website," says the person, already looking past you. You have been to the website. That is why you are here.

**Tone** is how a text sounds to the person reading it. A reader of documents is often in a hurry or has something that failed. A calm, direct tone serves them: say what to do, in order, without praise, jokes at their cost or alarm.

The Heronbill README says:

> Simply run the script with the desired command. For more information click here.

And the FAQ answers "Why Heronbill?" with "Because billing should be easy!".

Look at "simply". It adds no information. It tells the reader that the step is easy. If it is easy for them, the word was not needed. If it is not, the page now says that the trouble is their own. "Just", "easy", "obviously" and "of course" do the same.

**Direct** means the verb comes first in an instruction: "Run", "Open", "Read". It is not rude. A recipe says "Chop the onion" and nobody is offended. "Please kindly consider running" is longer and leaves the reader unsure whether the step is needed.

A calmer version:

```
Open a terminal in the Heronbill folder. Run this to see every
command:

node heronbill.mjs help
```

The exclamation mark goes too. It asks the reader to be excited about billing. And "click here" becomes the name of what is there, so the reader can choose.

Calm does not mean soft about risk. Where an action cannot be undone, say so plainly, before the step: "There is no command to undo this." Heronbill has no way to reverse `pay`. That sentence is direct, quiet and useful.

Tone also differs by place. A release note may be a little warmer than a page about a failure. The reader's state decides, not the writer's mood.

The same goes for apologies and cheer. A page about a failure does not need "Oops" or "Don't worry". The reader needs to know what happened, whether anything was lost, and what to do now. "Heronbill did not add the bill. Write the date as 2027-02-12." says that in two sentences, and leaves the feelings to the reader.

## 2 · Why it matters

- **A stuck reader reads judgement into small words.** "Just set the variable" is hard to hear when you cannot find it.
- **Direct steps are quicker to follow.** The action is the first word.
- **Calm makes warnings visible.** On a page without exclamation marks, one plain warning stands out.
- **Praise of your own tool is a claim the reader cannot check.** "Easy" is for them to decide.

## 3 · Try it

About fifteen minutes. You calm a note about an action that cannot be undone.

1. Open the Check it card after this one. Mark every word that judges the step, cheers or pleads.
2. The draft hides a risk in the middle. Write it as a plain sentence and put it first.
3. Give the command its own code block, with the number of a bill, for example B-102. To look at that bill, run `node heronbill.mjs bill B-102` in your copy. Do not run `pay` in the copy you keep: there is no undo.
4. Say what to do after marking the wrong bill, without "don't worry".
5. Replace "here" with a link whose text says what the reader finds there. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 2.6`. It writes the same text to `~/writing-practice/2-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 2.6 ~/writing-practice/2-6.md`. It looks for the judging words, exclamation marks, a command with the risk above it and a named link. It cannot hear your tone. Read the page aloud as if to somebody who is annoyed. `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/2-6.md` tries your commands on a fresh copy, so your own bills stay as they are.

**What you should see:** (1) Before you change anything, three of the eight points pass: the title, the link to the reminders page and sentence length. (2) and (3) The two points about the command pass when the risk stands above it. `bill B-102` shows an overdue bill and changes nothing. (4) and (5) The other three pass when the judging words, the exclamation marks and "here" are gone.

## 4 · On your own work

Search your pages for "simply", "just", "easy" and "!". Give it fifteen minutes.

- Delete each word and read the sentence again.
- Where a sentence has nothing left, say what to do or cut it.
- Start instructions with the verb.
- Keep "just" where it means time, as in "you have just saved".
- Read the changed page aloud once, as if to somebody who is annoyed.

## 5 · Check yourself

1. What is tone? **How a text sounds to the person reading it.**
2. What is wrong with "simply"? **It adds no fact and blames a reader who finds the step hard.**
3. Is starting a step with a verb rude? **No, it is how instructions are usually written.**
4. How do you warn calmly? **State the risk plainly, before the step.**

## 6 · Writing note

In section 2 of your [writing record](../../kit/writing-record.md), list the words you will no longer use about difficulty. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- `practice/heronbill/docs/README.md` and `faq.md`, where the quoted lines come from.

The list of words is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You go to a help desk to ask how to renew a card. Oh, you just go to the website, says the person, already looking at the next in line. You have been to the website. That is why you are standing there.

Tone is how a text sounds to the person reading it. And the person reading your page is often hurried, or something has just failed.

The front page of our billing program, Heronbill, says, "simply run the script with the desired command". Its questions page says billing should be easy, with an exclamation mark.

Take that first word, "simply". It carries no fact. If the step is easy for the reader, they did not need telling. If it is not, the page has just told them the fault is theirs. "Just", "easy" and "obviously" work the same way.

What helps is to be calm and direct. Direct means the action comes first. Open a terminal in the folder. Run this to see every command. Nobody finds a recipe rude for saying chop the onion.

Then name your links. Not click here, but how reminders work.

Calm does not mean gentle about danger. When something cannot be undone, say it flatly, before the step. In Heronbill there is no command to undo marking a bill as paid. A quiet sentence that says so protects the reader better than any capital letters.

Tone also follows the moment. A note about something new can be a little warmer. A page that somebody reads after a failure should be short, plain and quiet. Ask what state the reader is in when they arrive, and let that decide, not the mood you were in when you wrote it.

You do not need to sound cold to do any of this. A clear step, in order, with the right name in it, is a friendly thing to hand somebody.

So search your own pages for "simply", "just", "easy" and the exclamation mark. Delete each and read again. If nothing is left of a sentence, say what to do, or let it go. Then write in your record which words you have retired, so that they do not creep back.

</details>
