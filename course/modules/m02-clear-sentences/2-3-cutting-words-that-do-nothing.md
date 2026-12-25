# Lesson 2.3 · Cutting words that do nothing

**Covers:** words and phrases that carry no fact; a test for each word; what to keep. **Does not cover:** splitting sentences (Lesson [2.1](2-1-one-idea-in-a-sentence.md)), choosing plain words over rare ones (Lesson [2.4](2-4-plain-words-for-readers-with-another-first-language.md)), or words that rate how hard a task is (Lesson [2.6](2-6-tone-calm-direct-never-simply.md)).

## 1 · The idea

You pack a rucksack for a long walk. Each thing you carry has a weight, so for each you ask: what happens if I leave it at home? The rain jacket stays. The third mug does not.

The reader carries every word of your page. **Filler** is a word or phrase that can be removed without losing a fact, a condition or a link between ideas.

Here are two sentences from the Heronbill documents, one from the README and one from the reminders page:

> It should be noted that Heronbill has been developed in order to facilitate the billing process of small workshops. It should be noted that reminders can be configured by the user in order to facilitate timely payment.

37 words. The facts: Heronbill handles bills for small workshops. Reminders can be set up. They are meant to get bills paid on time. Said in 17 words:

> Heronbill handles bills for small workshops. You can set up reminders to get bills paid on time.

Look for these, which turn up often:

| Filler | Often enough |
|---|---|
| it should be noted that | (nothing) |
| in order to | to |
| facilitate the billing process | handles bills |
| has been developed | (nothing) |
| can be configured by the user | you can set up |
| in the event that | if |
| is in a position to | can |

The test for one word: delete it and read again. Did a fact go? Did the reader lose a condition, a warning or a "because"? If not, leave it out.

Short is not the goal. "Set `REMIND_DAYS`" is shorter than "Set `REMIND_DAYS` to a number from 1 to 30" and worse, because a value went. Cutting removes the packing, not the contents. The words "only", "not", "before" and "if" are small and often carry the whole meaning.

Words can also be filler by being empty promises: "a variety of features is provided". Which features? Either name them or cut the sentence.

Cut in this order: first the run-up at the start of a sentence, then doubled words such as "each and every", then long phrases that have a one-word form. Do it after the facts are right. There is no point in trimming a paragraph that you are about to replace, and a short wrong sentence is still wrong.

## 2 · Why it matters

- **The fact arrives sooner.** "It should be noted that" is five words before anything happens.
- **Less to maintain and translate.** Each sentence you keep is one somebody may later have to check or put into another language.
- **Filler hides weak content.** Cut it, and a sentence with no fact inside has nowhere to hide.
- **It is a safe edit.** You can do it on any page today without finding out anything new, as long as you keep every fact.

## 3 · Try it

About ten minutes. You cut two sentences about the log of Heronbill.

1. Open the Check it card after this one. Under the draft, list the facts it holds.
2. Delete the run-up at the start of the first sentence, and read what remains.
3. Find two words that say the same thing next to each other, and keep one.
4. Two long phrases each do the work of one short word. Replace them.
5. Compare with your list. The condition and the reason must still be there. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 2.3`. It writes the same text to `~/writing-practice/2-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 2.3 ~/writing-practice/2-3.md`. It counts words, looks for the empty phrases and checks that the facts survived. It cannot tell whether your shorter text means the same. Read it next to your list of facts.

**What you should see:** (1) Four facts: each reminder is in the log, a customer without an address gets none, the log shows that too, and the shop can then call. Before you change anything, five of the seven points pass, because every fact is there. The two that fail are the length and the empty phrases. (2) to (4) The draft has 52 words, and yours will have about half. (5) All seven points pass.

## 4 · On your own work

Take one opening paragraph of yours. Give it fifteen minutes.

- Count the words.
- Delete the first words of each sentence until the first fact, and see whether anything is lost.
- Apply the one-word test to the rest.
- Count again, and check your list of facts.

## 5 · Check yourself

1. What is filler? **Words that can go without losing a fact, condition or link.**
2. What is the test for a word? **Delete it and see whether anything the reader needs went with it.**
3. Is the shortest text the best? **No, not if a value or a condition is cut.**
4. What do you do with "a variety of features is provided"? **Name the features or cut the sentence.**

## 6 · Writing note

In section 2 of your [writing record](../../kit/writing-record.md), list two filler phrases that you use. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

All text and examples in this lesson are original. The Heronbill sentences quoted are from the course's practice documents.

</details>

<details>

<summary>Video script</summary>

You are packing a rucksack for a long walk. Everything you put in, you will carry all day. So you hold each thing and ask, what happens if I leave this at home? The rain jacket goes in. The third mug stays behind.

Your reader carries your words. Filler is any word you can remove without losing a fact, a condition or a link between ideas.

Here is a sentence from our billing program, Heronbill. It should be noted that Heronbill has been developed in order to facilitate the billing process of small workshops. Now take out the weight. It should be noted that. Has been developed in order to. Process. What is left is this. Heronbill handles bills for small workshops.

Its partner says that reminders can be configured by the user in order to facilitate timely payment. Say what the reader can do. You can set up reminders to get bills paid on time. Every fact is still there, in less than half the words.

The test is small. Delete the word and read again. If nothing the reader needs went with it, leave it out.

But short is not the goal. If you cut the range of allowed numbers to save a line, the page is shorter and worse. Watch for the small words too. Only, not, before and if are tiny, and often carry the whole meaning. Cut the packing, and keep the contents.

Some sentences turn out to be all packing. A variety of features is provided. Which ones? Name them, or let the sentence go.

There is a reason to do this edit early. It needs no new research, so you can do it on any page today. And once the packing is gone, a weak sentence can no longer look important. You see what the page really knows, and what is still missing from it.

Now take one opening paragraph of your own. Count the words. Cut the run-up to the first fact in each sentence. Count again, and check that no fact fell out on the way. Then note in your writing record the filler phrases you reach for.

</details>
