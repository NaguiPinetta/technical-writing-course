# Lesson 2.1 · One idea in a sentence

**Covers:** why long sentences with several ideas are hard to act on; how to split them; how to name conditions. **Does not cover:** who does the action (Lesson [2.2](2-2-name-who-does-what.md)), cutting empty words (Lesson [2.3](2-3-cutting-words-that-do-nothing.md)), or when to use a list (Lesson [3.4](../m03-structure/3-4-lists-tables-or-text.md)).

## 1 · The idea

You can carry one full cup across a room without looking at it. Give somebody four cups at once and they watch the cups, not the way, and something spills.

A sentence that holds several ideas asks the reader to carry them all until the full stop. Here is one from the Heronbill page about reminders, as you find it:

> Notices are then sent to the relevant clients when an invoice is about to become due, provided that the prerequisites are met, and it is also possible for a test to be performed beforehand.

That is 34 words and three ideas: when a message goes out, a condition, and a way to test. The condition is the part that matters most, and it says only that "the prerequisites are met". Which ones?

Split first, and the holes show:

1. Reminders go out when an invoice is about to be due.
2. Some things must be true.
3. You can test first.

Sentence 2 now says nothing, and in the long version that was harder to see. So ask the program what must be true. Run `remind`, and Heronbill gives a bill a reminder when:

- the bill is not paid,
- it is due today or within the number of days in `REMIND_DAYS`,
- it has had no reminder yet,
- the customer has an email address.

Now each fact can have its own sentence:

```
Reminders go out when you run remind. With REMIND_DAYS=3, a bill
gets one if it is due today or in the next three days. A paid bill
gets none.
```

Take any bill, and you can check each of these sentences against it. The other two conditions and the test are left for you, in section 3.

**One idea** means one thing the reader can understand, check or do. It does not mean a very short sentence. "A bill gets a reminder if it is unpaid and due soon" joins two conditions that belong together. Text made only of five-word sentences reads like a list of commands, and the links between ideas are lost. Keep the words that carry the link: if, because, so, but.

The checks in this course set a limit, 18 words in this lesson. The number is there to make you look again. It is not a law of English.

To find the joints, look for the words that glue ideas together: "and it is also", "which", "provided that", "when" in the middle of a long run. Each is a place where one sentence could end. Then read the new sentences in order. A reader should meet what starts the action, then what must be true, then how to test it.

## 2 · Why it matters

- **A reader acts on one thing at a time.** Each condition on its own line of thought can be checked against their bill.
- **Splitting exposes gaps.** "Provided that the prerequisites are met" hid four conditions.
- **A wrong part is easier to fix.** When a rule changes, you change one sentence.
- **It helps readers who read slowly in English.** They reach a full stop, and a rest, sooner.

## 3 · Try it

About fifteen minutes. You take the long sentence apart.

1. Open the Check it card after this one. Put a slash in the sentence where each new idea starts.
2. In your copy of Heronbill, set `REMIND_DAYS=3` and run `node heronbill.mjs remind --dry-run`. Note who is skipped and why.
3. Write one sentence that says what starts a reminder.
4. Say when a bill gets a reminder: payment, days, an earlier reminder, address. Replace "prerequisites" and "relevant" with the facts.
5. Put the test in its own sentence, with the name of the option. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 2.1`. It writes the same text to `~/writing-practice/2-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 2.1 ~/writing-practice/2-1.md`. It looks for sentence length and for the conditions by their words. It cannot tell whether you stated them correctly. Compare with the list above and with the program.

**What you should see:** (1) Before you change anything, one of the nine points passes, the title. (2) "B-104 skipped: no address", and B-105 and B-106 would be reminded. (3) to (5) The points pass as you add each sentence, and the length point passes when no sentence has more than 18 words.

## 4 · On your own work

Find your longest sentence that tells somebody what happens or what to do. Give it fifteen minutes.

- Mark each idea with a slash.
- Write each as its own sentence.
- Look for words that stand in for facts, such as "if applicable", and replace them.
- Join two sentences again where the reader needs the link.

## 5 · Check yourself

1. What counts as one idea? **One thing the reader can understand, check or do.**
2. What does splitting often reveal? **Facts that were missing or hidden behind general words.**
3. Is a shorter sentence always better? **No, very short sentences can lose the links between ideas.**
4. Where did the four conditions come from? **From the program.**

## 6 · Writing note

In section 2 of your [writing record](../../kit/writing-record.md), copy one long sentence of yours and the sentences you made from it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

The word limits in the checks are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You can carry one full cup across a room without even watching it. Now carry four at once. You watch the cups and not the floor, and something spills.

A long sentence with several ideas is a tray of cups. The reader has to hold all of them until the full stop.

Listen to this one, from the reminders page of our billing program, Heronbill. Notices are then sent to the relevant clients when an invoice is about to become due, provided that the prerequisites are met, and it is also possible for a test to be performed beforehand. Did you catch which conditions have to be met? You could not, because the sentence never says.

So split it. Messages go out before a bill is due. Some things must be true. You can test first. Now the middle sentence stands alone, and it is plainly empty.

That is the second gift of splitting. It shows you the holes. To fill this one, ask the program. A bill gets a reminder when somebody runs the command, the bill is not paid, the due date is close, it has had no reminder before, and the customer has an email address.

Now each fact gets its own sentence, and a reader can check them one by one against the bill in front of them.

Do not go too far, though. One idea does not mean five words. If you chop everything into tiny pieces, you lose the words that join them, such as if, because and so. A reader then has to guess how the pieces fit. Two conditions that belong together can share a sentence.

The limit on words that our checker uses is only a prompt to look again. It is not a law.

Notice what the shop gains. Before, somebody whose customer got no message could only guess. Now they can ask four short questions. Is the bill paid? Is it close to its date? Was a reminder sent already? Is there an address? Each sentence has become a thing to check, and the first one that fails gives the reason.

So find the longest sentence you have that tells somebody what happens. Put a mark where each new idea starts. Write them apart, and see which one turns out to say nothing. Then go and find the fact, and keep your before and after in your writing record.

</details>
