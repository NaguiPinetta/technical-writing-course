# Lesson 1.1 · Who is reading, and what they came to do

**Covers:** why a page starts with a reader and that reader's goal; how to find both from real questions; what to do when there are several. **Does not cover:** what each reader already knows (Lesson [1.2](1-2-what-the-reader-already-knows.md)), or describing one reader in a paragraph (Lesson [1.3](1-3-a-persona-in-one-paragraph.md)).

## 1 · The idea

At the information desk of a station, one person asks where platform 4 is. Their train leaves in three minutes. The next asks what there is to see in town. Both are travellers. One long answer would fail both of them.

A page has visitors like these. Each is a **reader**, a particular kind of person, with a **goal**: the thing they want to be true when they leave. Nobody opens a help page to read a help page. They open it because a reminder did not go out, or because a call to the API failed.

Write the pair down before you write the page, in one line: who, and what they came to do.

You do not have to guess. Real questions tell you. Rui answers the support email of Heronbill, and the inbox from January to March 2027 holds 20 requests. A column says who wrote: 13 from the shop, 4 from developers, 2 from customers, and 1 from somebody unknown.

Three of them, in their own words:

```
shop       "How do I switch the reminders on?"
developer  "The API returns 401 for every call."
customer   "I paid B-101 but got a reminder. Do I have to pay again?"
```

The first person wants reminders to go out. The second wants a call to succeed. The third wants to know whether they owe money. A page called "Reminders" that opens with the API would serve one of the three, and it is not the largest group.

The count does not decide alone. Customers wrote twice, but a customer who pays twice is a serious matter. Think about how often a question comes and what a wrong answer costs.

Look also for goals that the product cannot meet. The shop asks how to undo marking a bill as paid. Heronbill has no command for that. A page should say so, and what to do instead. Silence sends the reader searching.

Questions are one source. They come from people who got stuck and wrote. People who gave up do not appear in the inbox, so also ask somebody who sits next to the reader. Ines knows what goes wrong in the shop.

## 2 · Why it matters

- **A goal tells you what to leave out.** For "switch reminders on", the reasons for using plain files do not help.
- **A reader changes the words.** A developer can read "send the key in the header". Somebody at the shop may not know what a header is.
- **It settles arguments.** "Should this go here?" becomes "Does our reader need it to reach the goal?".
- **You can tell when you are done.** The page is ready when that person can do that thing.

## 3 · Try it

About ten minutes. You name the reader behind real questions.

1. Open the Check it card after this one. It shows questions A to E without the column that says who asked.
2. For each, write shop, developer or customer. Ask what the person must have in front of them to ask it: the settings file, a program that calls the API, or an email about a bill.
3. For line F, create your copy with `node ~/technical-writing-course/practice/start.mjs heronbill` if you have none yet, and open `sources/support-requests.csv`. Count the requests from the shop.
4. For line G, run `node heronbill.mjs help` in your copy. Is there a command that undoes marking a bill as paid? Answer yes or no, then press Check.

**Check your work:** use the Check it card after this one. It compares your lines with the column in the file and the commands of the program. It cannot tell you which reader matters most. That is a decision about your product.

**What you should see:** (1) Five questions and no names. (2) Two shop questions, two developer questions and one customer question. (3) 13. (4) The help lists `pay` and nothing that reverses it, so the answer is no. Seven of seven right.

## 4 · On your own work

Collect five questions that people really asked about something of yours: emails, chat messages, or what you were asked at a desk. Give it twenty minutes.

- Write each in the asker's words.
- Next to each, write who asked and what they wanted to be true.
- Pick the pair that your most read page should serve, and write it above that page.
- If you have no questions yet, write your guess and mark it as one.

## 5 · Check yourself

1. What two things do you write down before a page? **The reader and what they came to do.**
2. Who wrote most of the Heronbill support requests? **The shop.**
3. Why does the count of questions not decide alone? **A rare question can have a costly wrong answer.**
4. What should a page do about a goal the product cannot meet? **Say so, and say what to do instead.**

## 6 · Writing note

In section 1 of your [writing record](../../kit/writing-record.md), write your two most important readers, each with one thing they came to do. Mark each line decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- `practice/heronbill/sources/support-requests.csv`, the invented support inbox used here.
- The [AI product course](https://naguipinetta.github.io/ai-product-course/) covers choosing whom a product serves.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are behind the information desk of a railway station. Somebody runs up and asks for platform four, because their train leaves in three minutes. The next person asks what there is to see in town. Both are travellers. If you had one long answer for both, the first would miss the train.

Your pages have visitors like that. Each one is a particular kind of reader, with a goal. A goal is what they want to be true when they leave. Nobody opens a help page for the pleasure of it. Something did not work.

So before you write a page, write one line. Who is this, and what did they come to do?

You do not have to invent the answer. Look at real questions. Our billing program, Heronbill, has a support inbox. In three months it holds twenty requests. Most come from the shop. A few come from developers who use the API, and two from customers.

Listen to them. The shop asks, how do I switch the reminders on? A developer writes that every call fails. A customer says, I paid and got a reminder, do I have to pay again? Those are three people, with three goals, and one page cannot open with all of them.

It is tempting to serve whoever asks most and forget the rest. That would be a mistake here. A customer who pays twice is a serious thing, even if it happens rarely. Weigh how often, and also what a wrong answer costs.

And watch for goals the product cannot meet. Somebody at the shop wants to undo marking a bill as paid. The program has no command for that. Say it on the page, and say what to do instead. Silence sends people hunting.

One more thing. The inbox shows who wrote, not who gave up. So ask somebody who sits next to your readers.

Now your turn. Find five real questions about something you made. Beside each, write who asked and what they wanted. Then pick the pair your most read page should serve, and put it in your writing record.

</details>
