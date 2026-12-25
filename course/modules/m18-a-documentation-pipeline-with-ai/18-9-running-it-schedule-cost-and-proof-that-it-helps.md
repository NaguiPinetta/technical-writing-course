# Lesson 18.9 · Running it: schedule, cost and proof that it helps

**Covers:** when the pipeline runs; the time it costs; what to measure; when to stop; connecting a real AI service as an optional last step. **Does not cover:** measuring one page (Lesson [16.4](../m16-found-and-still-right/16-4-measuring-whether-a-page-helps.md)), or letting a coding agent run steps on a schedule, which the course [Working with AI agents](https://naguipinetta.github.io/ai-agents-at-work-course/) teaches.

## 1 · The idea

A household signs up for a weekly box of vegetables. It is a good idea while they cook what arrives. When three boxes rot in the fridge, the sensible thing is to skip a week or cancel.

A pipeline is a regular delivery of work to you. It needs a schedule, a price you accept and a reason to stop.

**When it runs.** Two clocks:

- **At each release:** change list, impact list, proposals, approval. The pages change on the same day as the program.
- **On a fixed day each month:** read the signals and add gaps to the knowledge base. Then take the page that nobody has checked for the longest time, try it against the program, and write down the date. No change list will lead you to such a page.

One release, from start to end:

| When | What you do | File |
|---|---|---|
| the change list is final, before the release | write facts, update the entries, list the pages | `facts.md`, `knowledge.md`, `impact.md` |
| the days before the release | clean the input, draft, check and sign | `input.md`, `proposals.md` |
| release day | change the English pages, then the translations and their stamps; publish the release notes | the pages |
| the week after | read new support requests; write down pages you missed | `knowledge.md` |

This needs two agreements with the people who build. They send you the change list before the release, with old and new names in it. And the release steps get one more line: "proposals signed, or the page says what is out of date".

**You have the pieces already.** Your answers from this module are the first version of the files: 18.2 gives `sources.md`, 18.3 `facts.md`, 18.4 `knowledge.md`, 18.5 `impact.md`, 18.7 `proposals.md` and 18.8 `input.md`. The table from 18.1 and the plan you write today go into `docs/pipeline.md`; the kit page has the template.

**What it costs.** Mostly your time: collecting, checking facts, reading proposals. Write a budget, such as 90 minutes for each release, and write down the real minutes. If a service charges for use, that is added. This course gives no price: check the current one yourself.

**What to measure**, with things you can count:

| Measure | How you get it |
|---|---|
| minutes spent for each release | a note at the end |
| proposals rejected or corrected at approval | count them |
| pages missed, found after release | from support and readers |
| repeat questions on one topic | the ids in the report |

Compare with your own earlier releases. A number on its own proves little: fewer questions could mean fewer customers.

**When to stop.** Decide before you start, for example: if checking the drafts takes longer than writing by hand for two releases, drop the AI step and keep the lists. If an unapproved change is ever published, stop everything until you know why.

**Optional last step: a real service.** Everything so far works by hand and with saved answers. If you connect an AI service, give it only the cleaned files, have it return proposals as text, keep it without any right to publish, and keep the key outside your documents and code. Check what the service stores and who may see it. Then run one release both ways before relying on it.

**Start smaller than the plan.** Run it once by hand, for one release, with no AI at all: facts, impact list, proposals, approval. That run is your baseline for minutes and mistakes. Then add help to one step, usually the first draft, and compare. If you change several steps at once, you cannot tell which change did what. Name a second person who can run it when you are away, and let them try it from the page.

## 2 · Why it matters

- **A pipeline nobody runs is another old page.** A schedule tied to releases survives.
- **Checking costs time.** If it exceeds writing, the AI step is not helping.
- **Without a measure, you argue from impressions.**
- **A written stop rule lets you stop without a fight.**

## 3 · Try it

About twenty minutes. You write the running plan.

1. Open the Check it card after this one.
2. Under "When it runs", tie it to the release and to a day.
3. Under "Time it may take", write a number you would accept.
4. Under "What we measure", choose two things you can count.
5. Under "When we stop it", finish a sentence that begins "We stop if".
6. Fill "Who approves" and "Without AI". Press Check.

**Check your work:** use the Check it card after this one. It checks that each part holds something concrete. It cannot tell whether your budget is realistic; only a real release will.

**What you should see:** (1) Six empty parts, and "0 of 6 parts are ready" if you press Check. (2) to (5) Each part turns ready as you fill it. (6) "6 of 6 parts are ready".

## 4 · On your own work

Give it thirty minutes, then one release.

- Write the plan for your product.
- At your next release, note the minutes of each step.
- Note every correction you made at approval.
- After two releases, read the stop rule and answer it honestly.

## 5 · Check yourself

1. Which two clocks does the pipeline have? **Each release, and a fixed day each month.**
2. What is the main cost? **A person's time to check and approve.**
3. Name two measures. **Minutes for each release and proposals corrected at approval.**
4. When do you drop the AI step? **When the stop rule is met, such as checking taking longer than writing.**
5. What must a connected service never have? **The right to publish.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write your stop rule in one sentence. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The kit page [pipeline plan and safety rules](../../kit/pipeline-plan.md) puts the plan of Module 18 in one place.

The measures and the stop rules are a choice of this course. All text and examples are original.

</details>

<details>

<summary>Video script</summary>

A household orders a box of vegetables every week. It is a fine idea while they cook what arrives. When the third box rots in the fridge, it is time to skip a week or cancel.

A pipeline delivers work to you on a schedule. So it needs a schedule, a price you accept, and a reason to stop.

The schedule has two clocks. One is the release. The change list arrives before the release, you build the list of pages, the proposals get written and a person approves them, so the pages change on the same day as the program. That only works if the builders send you the list in time, so agree on it with them. The other clock is a fixed day each month, when you read what support and readers have said, and try the page that nobody has checked for the longest time.

The price is mostly your time. Collecting, checking and approving. Set a budget, ninety minutes for a release if that suits you, and write down what it really took. A service may charge as well. Look up the current price yourself.

Then measure things you can count. Minutes for each release. How many proposals you corrected before approving. Pages you missed, which readers found later. Questions that keep coming back. Compare with your own earlier releases, and be careful: fewer questions can also mean fewer customers.

Decide when to stop before you begin. If checking the drafts takes longer than writing them by hand for two releases, drop the model and keep the lists. If anything is ever published without approval, stop and find out why.

And if you want a real AI service, add it last. Give it only cleaned files. Let it return proposals as text. Give it no right to publish. Keep its key out of your documents and code, and check what it stores.

Start smaller than the plan. Do one release entirely by hand, and write down the minutes and the mistakes. That is what you compare against. Then give help to one step only, so you know what made the difference. And name a second person who can run it from the page while you are away.

It is tempting to keep running a tool because you built it. The plan is allowed to end. Write your stop rule in one sentence, today, while you still have no reason to argue with it.

</details>
