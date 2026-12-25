# Lesson 18.1 · The whole pipeline on one page

**Covers:** what a documentation pipeline is; its six steps; what goes into and comes out of each, and who does it. **Does not cover:** each step in detail (Lessons [18.2](18-2-choosing-sources-and-which-one-wins.md) to [18.9](18-9-running-it-schedule-cost-and-proof-that-it-helps.md)), or writing one brief for one draft (Lesson [14.1](../m14-writing-with-ai/14-1-a-brief-for-a-first-draft.md)).

## 1 · The idea

A gardener does not decide each morning what a garden is. They have a round: look at what grew, pull what should not be there, plant, water, and next season start again with what they saw. The round is written on one sheet on the shed door.

A **documentation pipeline** is that sheet for documents: a fixed series of steps, where each step takes something in and hands something on, and the last one feeds the first. AI can do some of the work inside the steps. It does not decide what is true or what gets published.

Six steps:

1. **Collect** the sources: the program, the change list, notes from talks, support requests.
2. **Distil** each source into short facts, each with where it came from.
3. **Consolidate** the facts into one **knowledge base**, a single list of what is true now. Mark what disagrees and what is missing.
4. **Draft** proposals: old text, new text and source, page by page.
5. **Approve and publish.** A person reads each proposal, then changes the page.
6. **Signals** from support, searches and page feedback go back to step 1.

Heronbill had no such sheet. Version 1.4 renamed `REMINDER_DELAY` to `REMIND_DAYS` on 8 March 2027. The next day S-18 arrived: reminders had stopped. On the day of this lesson's sources, the Portuguese page still names the old setting. The change list existed. Nothing carried it to the pages.

As a plan on one page:

```
Before:  The AI writes the documents after each release.
After:   Collect   change list, interview, support     -> a folder of dated sources
         Distil    one source                          -> facts with links (AI, writer checks)
```

The pipeline is yours to build on paper and in small files. This module uses Heronbill's sources, saved AI answers written for this course, and one short script. Nothing needs a network. Building an agent that runs steps for you, or a search over many documents, is not part of this course; see the [course on building agents](https://naguipinetta.github.io/ai-agents-course/).

**The files.** Keep the pipeline in one folder inside your copy of Heronbill, one small file for each output:

```
pipeline/
  sources.md      which files are read, and which wins
  facts.md        one line for each claim, with source, date and status
  knowledge.md    what is true now, conflicts and gaps
  impact.md       the pages a release touches
  input.md        what an AI may read: cleaned, nothing private
  proposals.md    old text, new text, source, approval
```

Lessons 18.2 to 18.8 fill these files, and Lesson [18.9](18-9-running-it-schedule-cost-and-proof-that-it-helps.md) uses them together at a release. Text files are enough. You can read them without a tool, compare two versions, and keep them with the code if you use Git.

## 2 · Why it matters

- **Each step has an output you can open.** When a page is wrong, you can walk back: proposal, fact, source.
- **The release gives it a clock.** A change list arrives with a date, so the pipeline has a moment to start.
- **AI work stays small.** A model that reads one source and returns facts is easier to check than one asked to "update the docs".
- **A person stays responsible.** The column "Who" shows where your name goes.

## 3 · Try it

About twenty minutes. You write the plan for Heronbill as one table.

1. Open the Check it card after this one. It holds one vague sentence.
2. Look at the file list in `practice/heronbill/sources/README.md`. Note which files arrive with a release and which arrive all the time.
3. Make a table with the columns Step, In, Out and Who.
4. Write one row for each step. In Who, write "writer", "AI", or both, and be exact about who checks.
5. In the row "Approve and publish", name a person.
6. Under the table, write one sentence that says where the signals go. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 18.1`. It writes the same text to `~/writing-practice/18-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 18.1 ~/writing-practice/18-1.md`. It looks for the six steps, the four columns, a person at approval and the sentence that closes the circle. It cannot tell whether your "In" is enough.

**What you should see:** (1) "The AI writes the documents after each release." (2) The change list arrives at a release; support requests and feedback arrive all month. (3) to (6) "6 of 6 points pass". The starting text passes one point, the title.

## 4 · On your own work

Give it thirty minutes.

- Draw the same table for one product of yours.
- In "In", write only things that exist today. Put "none" where nothing does.
- Mark each row "by hand" or "with help".
- Do not add a tool yet. A plan you can run by hand is the one you can later hand a part of to a program.

## 5 · Check yourself

1. What is a documentation pipeline? **A fixed series of steps with inputs and outputs, where the last feeds the first.**
2. Name the six steps. **Collect, distil, consolidate, draft, approve and publish, signals.**
3. Who publishes? **A named person.**
4. What is a knowledge base here? **One list of what is true now.**
5. What broke for the shop without a pipeline? **The rename did not reach every page.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write the six steps for your product and which ones happen today. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The kit page [pipeline plan and safety rules](../../kit/pipeline-plan.md) holds the whole plan of this module.

The six steps are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A gardener does not wake up each day and wonder what gardening is. There is a round. Look at what grew, pull what should not be there, plant, water, and next season begin with what was seen. It fits on one sheet on the shed door.

A documentation pipeline is that sheet for your documents.

Here is why our billing program needs one. In version one point four the reminder setting got a new name. One day after the release, a message came in. Reminders had stopped. And the Portuguese page still used the old name. The list of changes existed. Nothing carried it to the pages.

The pipeline has six steps. Collect the sources, such as the program, the change list, notes from a talk and support messages. Distil each one into short facts, each with where it came from. Consolidate them into one list of what is true now, and mark what disagrees or is missing. Draft proposals, with the old text, the new text and the source. Have a person approve and publish. Then take the signals from readers and support, and go round again.

Where does AI fit? Inside some steps. It can read one source and suggest facts. It can draft new text. It does not decide what is true, and it does not publish.

Watch for the sentence that only sounds like a plan. The AI writes the documents after each release. From what? Checked by whom? Published when? A table answers that. For each step, what goes in, what comes out, and who does it. The release gives the whole thing a clock, because a change list arrives with a date.

You will build this pipeline on paper and as small files. No network, no service, saved answers written for the course. If one day you connect a real service, the table stays the same.

In practice it is a folder of six small text files: the sources and their ranking, the facts, the knowledge base, the list of pages a release touches, the cleaned text an AI may read, and the proposals. You can open any of them and see what the last step produced.

Now draw your own. Six rows. In each, write only what exists today, and write none where nothing does. That word none is often the most useful thing on the page, because it shows you where the work really is.

</details>
