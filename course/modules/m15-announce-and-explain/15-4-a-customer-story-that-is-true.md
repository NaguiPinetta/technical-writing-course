# Lesson 15.4 · A customer story that is true

**Covers:** what a customer story is; permission; claims that can be checked; quotes; what to remove. **Does not cover:** learning about readers (Lesson [1.3](../m01-readers-first/1-3-a-persona-in-one-paragraph.md)), checking claims in a machine draft (Lesson [14.3](../m14-writing-with-ai/14-3-checking-every-claim.md)), or release news (Lesson [15.2](15-2-the-announcement.md)).

## 1 · The idea

A friend says a repair shop fixed their bicycle in a day and charged what it had said. You believe it, because your friend was there and you can ask what they paid. A leaflet that says "Customers love us" gives you nothing to ask about.

A **customer story** is a short account of how a real customer uses your product, published with their agreement. This lesson uses Alder Frame Shop. **The shop and its people are invented.** With a real customer, every rule here applies to real people.

Here is a draft somebody wrote for Heronbill:

> Alder Frame Shop transformed its billing with Heronbill and cut late payments by 40%. "It changed our lives," says Ines. The team now saves hours every week.

It sounds fine, and nothing holds it up. No file among the sources says anything about late payments before and after. Ines never said the sentence in quotation marks. Nobody counted the hours.

What do the sources say? Ines runs the reminder command every morning, as Tomas reported in the interview. That command sends one reminder for each open bill that is due within the set number of days. Late bills get none, and neither does a customer without a saved address. That is a small story, and it is true:

> Every morning, Ines runs one command. Customers whose bill is due soon get one email.

Four rules keep a story honest:

1. **Permission.** Ask before you name a customer, and show them the final text. Write down who agreed, when, and to what. They may say no later.
2. **A source for every claim.** A number needs a count: what was counted, when, by whom. "The program does X" you can test yourself.
3. **Quotes are the person's own words.** Never write a quote for somebody, not even to have it approved. A polished sentence they sign is still your sentence. If you want their words, ask a question and write down the answer.
4. **Limits stay in.** What the product does not do for this customer belongs there too.

A second-hand fact, such as Tomas saying what Ines does, is a lead. Confirm it with her before you publish.

**Do not copy private data.** The support requests name people and hold a phone number. None of that goes into a story.

## 2 · Why it matters

- **A named person can be hurt.** Words put in somebody's mouth are read as theirs, by their own customers too.
- **One false number spoils the rest.** A reader who cannot find the source of "40%" has reason to doubt the other lines.
- **It gets copied.** A claim in a story ends up on slides and in sales talk. Removing it later is hard.
- **Small truths are usable.** "She runs one command each morning" lets a reader picture whether the tool fits their day.

## 3 · Try it

About twenty minutes. You remove every claim without a source.

1. Open the Check it card after this one. Number each claim in the draft.
2. Beside each number, write where you could check it: the program, a file in `sources/`, or nowhere.
3. Delete each claim marked nowhere, and the quote.
4. Add what the sources do say: what the shop does each morning, and what gets no reminder.
5. Add one line that says the business is invented for practice, and one that says whether Ines has approved the text.
6. End with a part called "Sources" that says where each fact came from. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 15.4`. It writes the same text to `~/writing-practice/15-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 15.4 ~/writing-practice/15-4.md`. It looks for numbers, quotes and praise words that have no support, and for the parts above. It cannot check that a claim is true. Only your sources can.

**What you should see:** (1) About five claims: transformed, 40%, the quote, hours saved, customers love it. Before you start, the points for one title, the short sentences and the length pass. (2) Most of them are nowhere. (3) The points about numbers, praise and quotes pass. (4) to (6) The rest pass as you add the lines.

## 4 · On your own work

Take any sentence of praise about your own product, on a page or a slide. Give it fifteen minutes.

- Write down who says it and how you know.
- If there is no source, remove it or replace it with something you can show.
- If it names a person or company, check that you have their agreement in writing.
- Do not invent a customer to fill the gap. A page with no story is better than a false one.

Keep what you removed in a note. You might later measure one of those claims.

## 5 · Check yourself

1. What must you have before naming a customer? **Their permission, for the text they have seen.**
2. May you write a quote and ask them to approve it? **No. Write down their own words.**
3. What does a number need? **A count: what, when and by whom.**
4. Is Alder Frame Shop real? **No. It is invented for practice.**
5. What do you do with a fact that somebody else told you about the customer? **Confirm it with the customer.**

## 6 · Writing note

In section 15 of your [writing record](../../kit/writing-record.md), write who must approve a story about a customer before it is published. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The invented files in `practice/heronbill/sources/` are the only sources for the story in this lesson.

The four rules are a choice of this course. Laws on names, data and advertising differ between countries; this lesson is not legal advice. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A friend tells you a shop fixed their bicycle in a day and charged what it had promised. You believe it, because your friend was there. A leaflet that says, customers love us, gives you nothing to check.

A customer story is a short account of how a real customer uses your product, published with their agreement. In this course the customer is Alder Frame Shop. It is invented, and so are its people. With a real customer, the same rules protect real people.

Here is a draft. The shop transformed its billing and cut late payments by forty percent. It changed our lives, says Ines. The team saves hours every week.

Nothing holds it up. No source says anything about late payments before and after. Ines never said those words. Nobody counted hours.

So what do we know? Tomas, who built the program, says that Ines runs the reminder command every morning. The program itself shows that a bill due soon gets one email. A late bill gets none, and neither does a customer without an address. That is a smaller story. It is also true.

Four rules help. Ask permission and show the final text. Give every claim a source. Use only the person's own words as quotes, and never write one for them to sign. And leave the limits in.

Notice that Tomas told us what Ines does. That is a good lead, not the last word. Ask her.

Then comes the gap. When you take out the big claims, the page looks thin, and it is tempting to fill it with something that sounds right. Do not. A short true story lets a reader judge whether the tool fits their own morning.

And keep private data out. The support mails hold names and a phone number. None of that belongs in a story.

Now do it. Number every claim in the draft, write beside each one where you could check it, and cut the ones that point nowhere. Then look at your own pages for a sentence of praise, and ask who said it and how you know.

</details>
