# Lesson 14.4 · Removing the machine voice

**Covers:** four habits that make a draft sound mass produced; how to cut them without losing facts. **Does not cover:** words that do nothing in any text (Lesson [2.3](../m02-clear-sentences/2-3-cutting-words-that-do-nothing.md)), checking whether claims are true (Lesson [14.3](14-3-checking-every-claim.md)), or telling who wrote a text, which this lesson does not try to do.

## 1 · The idea

A shop assistant reads from a card: "Hello, how wonderful to see you, how may I make your day amazing?" You wanted to know where the glue is.

**Machine voice** is this course's name for prose that sounds like that card. It is common in drafts from AI tools, and people write it too. You cannot tell from these habits who wrote a text, and no tool should be trusted to tell you. Cut them because they cost the reader time.

**Saved answer, written for this course:**

> In today's fast-paced world, getting paid on time is more important than ever. Great question! Heronbill offers a powerful, flexible and intuitive reminder feature. It may potentially help you save time, reduce stress and improve cash flow. It is worth noting that you might want to consider setting `REMIND_DAYS` to 3. Then you can simply run `node heronbill.mjs remind`. Happy billing!

Four habits are in it:

1. **The empty opener.** A sentence about the world before the subject. Cut it. Start with what the reader does.
2. **The triplet.** Three adjectives or three benefits, because three sounds complete. Keep the ones you can show. Often that is none.
3. **The stack of hedges.** "May potentially", "you might want to consider". A **hedge** is a word that softens a claim. Keep one where you are truly unsure, and say why.
4. **Praise and cheer.** "Great question", "powerful", "Happy billing". The reader came for a task.

After:

> Set `REMIND_DAYS=3` in `settings.txt`, then run `node heronbill.mjs remind`. It reminds customers whose bill is due within three days. It runs only when you run it. A customer without an email address gets no reminder.

The second text is shorter, and every sentence now carries something. Note what happened: cutting showed the gaps. The draft did not say that reminders go out only when you run the command, or what happens without an address. Under the decoration there was little.

So cut first, then add the facts the reader needs. Do not ask a tool to "sound human". Give it your style guide and a list of what to leave out, then read the result.

Some patterns are less loud and worth a second pass: a closing paragraph that repeats the page, a question the writer asks and answers at once, and "not only this but also that" where one plain statement would do. The test is the same for all of them. Cover the words and ask what the reader has lost.

## 2 · Why it matters

- **Readers skim past filler, and past what is next to it.** A warning in the fourth sentence of cheer may be missed.
- **Praise without proof lowers trust.** "Powerful" cannot be checked; "sends one reminder for each bill" can.
- **Hedges hide the answer.** The reader cannot tell whether a step is needed.

## 3 · Try it

About fifteen minutes. You cut a second saved answer, also written for this course. It is about adding a bill, and it leaves out two facts.

1. Open the Check it card after this one. Mark each opener, triplet, hedge and praise.
2. Delete them. See what is left.
3. Put the command in a code block, with a sentence that says what it needs.
4. Read requests S-02 and S-09 in `sources/support-requests.csv` of your practice copy. They show what goes wrong with the date and the amount. Add both facts. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 14.4`. It writes the same text to `~/writing-practice/14-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 14.4 ~/writing-practice/14-4.md`. It looks for a list of phrases, the facts and the length. It cannot hear tone. Read your text aloud once.

**What you should see:** (1) At least one of each habit. Before you start, three of the seven points pass. (2) Little more than the command remains. (3) and (4) The points pass one by one until all seven pass. If you run your command in a copy, it answers with the number of the new bill.

If you use a tool for this step, compare the two texts line by line afterwards. A rewrite that sounds calmer may also have changed a number or dropped a condition.

## 4 · On your own work

Take your project's front page or README. Spend fifteen minutes.

- Cross out the first sentence and see whether anything is lost.
- Find each adjective of praise. Replace it with something a reader can check, or delete it.
- Leave the facts and the links.

## 5 · Check yourself

1. Name the four habits. **Empty openers, triplets, stacked hedges, and praise.**
2. Can these habits prove that an AI wrote a text? **No.**
3. When do you keep a hedge? **When you are truly unsure, and say why.**
4. What often appears after cutting? **Facts that were missing.**

## 6 · Writing note

In section 14 of your [writing record](../../kit/writing-record.md), list five words or phrases your pages will not use. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The [style guide](../../kit/style-guide.md) of Module 13, which is a good place for your list.

"Machine voice" and the four habits are choices of this course. The saved answer was written for this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You walk into a shop to find glue. The assistant reads from a card: how wonderful to see you, how may I make your day amazing. All you wanted was an aisle number.

Some drafts talk like that card. Tools produce it often, and people do too. It is not proof of who wrote anything, and you should not trust a tool that claims to know. The reason to cut it is plain: it costs your reader time.

The saved answer about Heronbill has four habits. An opening about the fast paced world, which says nothing about reminders. Groups of three, powerful, flexible and intuitive, because three sounds complete. Hedges on top of hedges, you might want to consider. And praise, great question, happy billing.

Cut them, and look at what is left. A setting and a command. That is a useful surprise. The draft never said that reminders go out only when you run the command, or that a customer without an email address gets nothing. The decoration covered the holes.

So the move has two halves. Cut, then add what the reader needs.

Do not cut every careful word. If you truly do not know something, say so once and say why. A hedge is honest when there is real doubt behind it.

Asking a tool to sound more human does not do this work. Give it your list of words to leave out, and then read the result yourself, aloud if you can.

There are quieter habits too. A last paragraph that says the page again. A question asked only so that the next line can answer it. For each one, cover the words and ask what the reader lost. And if a tool did the cutting, compare both versions line by line, because a calmer sentence may have lost a condition or changed a number.

Now there is a second saved answer for you, about adding a bill. Cut it down, and add the two facts it leaves out: how to write the date, and how to write the amount. After that, take your own front page, cross out the first sentence, and see whether anybody would miss it.

</details>
