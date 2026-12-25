# Lesson 18.6 · Signals from support and readers

**Covers:** turning support requests, search terms and page feedback into input for the pipeline; grouping by page; what a signal can and cannot prove. **Does not cover:** reading support requests for facts (Lesson [4.4](../m04-finding-the-facts/4-4-what-support-requests-tell-you.md)), or asking for feedback on a page (Lesson [16.5](../m16-found-and-still-right/16-5-feedback-on-the-page.md)).

## 1 · The idea

On a lawn, a brown strip runs from the gate to the shed. Nobody planned a path there. Feet did. The gardener does not argue with the grass: the strip says where people want to walk, and not whether the shed is locked.

A **signal** is a trace of what readers tried and failed to do. It tells you where to look. It does not tell you what is true.

The shop has three signals.

- `support-requests.csv`: questions with the answers given.
- `search-terms.csv`: what people typed in the documentation search.
- `page-feedback.csv`: yes and no votes, with comments.

Run the script and it groups the questions by page:

```
- docs/api.md: 4: S-05 (2027-01-22), S-07 (2027-02-02), S-12 (2027-02-16), S-15 (2027-02-26)
- docs/errors.md: 3: S-02 (2027-01-12), S-09 (2027-02-08), S-16 (2027-03-01)
- docs/reminders.md: 10: S-01 (2027-01-08), S-03 ..., S-20 (2027-03-10)
- no page chosen: 2: S-13 (2027-02-18), S-17 (2027-03-04)
- set aside, text that speaks to an assistant, read by a person: S-19 (2027-03-09)
```

It prints ids and dates only, so no name or phone number is copied into a report. The grouping is a few words in a list: a question that says "remind" goes to the reminders page. S-10 asks whether an amount includes tax, and lands there because it mentions a reminder. S-13 is about an email that never arrived, never says "remind", and lands nowhere. A person has to read the list.

Then put signals side by side:

| Signal | Says | Action in the pipeline |
|---|---|---|
| "turn on reminders", 41 searches, found a page | the page was found; support still asks | read it: it names no setting |
| "reminder not sent", 33 searches, found nothing | no page answers it; the FAQ only says "There can be several reasons" | add it to the gaps |
| `api.md`, 2 yes and 14 no, "Where does the key go?" | the key is not explained | add to the proposals |

A count says how often, not how serious. "Undo paid" has 15 searches and may matter more than a larger one, because the harm is in the shop's money records.

**How a signal enters the pipeline.** Write it in the knowledge base as a question, never as a fact: "Readers search for how to undo a payment." Then answer it from a source that can know. If none can, it is a gap with a name. A comment such as "I set it to 3 and nothing happened until I ran remind" is worth more than a vote count, because it shows the wrong belief: the reader thought reminders run by themselves.

## 2 · Why it matters

- **Releases only show what changed.** Signals show what was always unclear.
- **A missed search is a free list of missing pages.**
- **Repeat questions are time.** Rui answers support half a day each week.
- **Acting on the loudest signal alone misleads.** Vote counts are small and come only from readers who chose to answer.

## 3 · Try it

About twenty minutes. You read the signals and correct the grouping.

1. Run `node ~/technical-writing-course/practice/pipeline.mjs ~/writing-practice/heronbill` (or your copy's folder).
2. Open the Check it card after this one.
3. Open `sources/search-terms.csv` and find the two searches asked for.
4. Open `sources/page-feedback.csv` and find the votes for `api.md`.
5. Open `sources/support-requests.csv`. Read the questions that the script put under reminders, and the ones with no page.
6. Answer each line. Press Check.

**Check your work:** use the Check it card after this one. It checks your numbers and ids against the files. It cannot check which signal you would act on first.

**What you should see:** (1) The report above. (3) 41, and "reminder not sent" with 33. (4) 2 yes and 14 no. (5) Ten ids under reminders; S-10 is about tax; S-17 asks how to undo a payment, which Heronbill cannot do. (6) "8 of 8 right". An empty card says "0 of 8 right".

## 4 · On your own work

Give it twenty-five minutes.

- Gather the signals you already have. An inbox is enough.
- Group ten questions by page by hand.
- Note one search or question that leads to no page.
- Remove names and contact details before you copy anything.

To let the script group your questions, save them as `sources/support-requests.csv` with the columns `id`, `date` and `question`. Then write your own words in `pipeline/topics.txt`, one page on each line. The first line that fits decides:

```
docs/orders.md: order, refund
docs/sign-in.md: password, sign in
```

## 5 · Check yourself

1. What does a signal tell you? **Where to look, not what is true.**
2. Why does the script print ids only? **So that private data is not copied into reports.**
3. Why must a person read the grouping? **A word match puts S-10 and S-13 in the wrong place.**
4. What is a search that finds nothing? **A sign of a missing page or missing words.**
5. Is the highest count always first? **No, how serious it is matters too.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write which signals you have, and how often you will read them. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [16.4](../m16-found-and-still-right/16-4-measuring-whether-a-page-helps.md) covers measuring whether a page helps.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Across a lawn there is a brown strip from the gate to the shed. Nobody drew a path there. People's feet did. The strip tells you where people want to go. It does not tell you whether the shed is locked.

Signals are those strips. Support messages, search terms and page votes show where readers tried and failed. They point. They do not prove.

At our framing shop a small script sorts the support messages by the page that might answer them. Ten go to the page about reminders, a few to the programming interface and the error list, two to nowhere, and one is set aside because its text speaks to an assistant. It prints only ids and dates, so no name or phone number gets copied into a report.

Then you read them, because the script matches words. One message asks whether the amount includes tax. It mentions a reminder, so it lands on the reminders page, where it does not belong. Another is about an email that never came, never uses the word remind, and lands nowhere. A person fixes that in a minute.

Now compare. Turn on reminders was searched forty one times and found a page, yet the shop still asks support. So the page fails in its content. Reminder not sent was searched thirty three times and found nothing. No page answers it. And the interface page got two yes votes against fourteen no, with a comment asking where the key goes.

It is tempting to sort by number and stop. Undoing a payment is searched less, and it touches the money records. Weigh harm as well as count.

These signals go back to the first step of the pipeline, next to the change list. The release tells you what moved. The signals tell you what was never clear.

When a signal enters the pipeline, write it as a question, not as a fact. Readers want to undo a payment. Then look for a source that can answer. A written comment often beats a number. One reader set the value to three and nothing happened until they ran the command. That tells you exactly what they believed.

Now group ten of your own questions by hand, and find the one that leads nowhere.

</details>
