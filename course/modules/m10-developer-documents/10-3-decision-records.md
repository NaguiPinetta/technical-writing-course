# Lesson 10.3 · Decision records

**Covers:** what a decision record holds; context, decision and consequences; when to write one and what to do when it changes. **Does not cover:** comparing options before a decision (Lesson [6.3](../m06-specs-and-design-documents/6-3-options-and-trade-offs-written-fairly.md)) or how the result works today (Lesson [10.2](10-2-explaining-how-it-works.md)).

## 1 · The idea

In an old flat you find a tap that has been capped. Should you open it? A tag that said "capped in May, the pipe behind it leaks" would answer in five seconds. Without it you either leave it for ever or find out with a mop.

A **decision record** is that tag. It is a short note about one choice: what the situation was, what was chosen, and what followed from the choice. You may also meet the name **architecture decision record**, or ADR.

Heronbill keeps its bills in plain files and not in a database. A new maintainer will ask why. The old page answers:

> The philosophy behind the tool is that billing should be simple, and it was therefore decided to utilise plain files.

That gives nothing to check. Simple for whom? What was given up? A record says it:

```
Title: Keep the data in files, not in a database
Status: accepted, noted on 4 March 2027
Context: A small shop. Ines makes the backup herself, by copying one
folder. A database would need somebody to look after it.
Decision: We keep customers and bills as plain files in one folder.
Consequences: A backup is a copy of one folder. A person can open the
files. Two people cannot safely write at the same moment.
```

Four things make it useful.

**The context describes what was true then.** It is what somebody later compares with what is true now. If the shop one day has somebody who looks after a database, one line of the context is no longer right.

**The decision is one sentence that starts with "We".** A reader should not have to dig it out of a story.

**The consequences include the costs.** A record with only good results reads like an advertisement, and nobody can tell what to watch. Tomas named the cost himself, so write it down.

**The status says whether it still holds.** A record is not edited when the choice changes. You write a new one and mark the old one as replaced by it. The history then stays readable.

Be honest about where the note comes from. This one was written after the fact, from a talk with Tomas. The sources do not say which other options he weighed, so the record does not invent any.

Write a record when a choice is hard to undo, or when somebody will ask about it again. The colour of a heading needs none.

## 2 · Why it matters

- **It stops the same argument twice.** "Why not a database?" gets an answer that a person can read and then disagree with on facts.
- **It protects choices that look strange.** Somebody who does not know the reason may "tidy" the files into a database that Ines cannot back up by copying a folder.
- **It says when to look again.** A consequence such as "two people cannot write at once" is a warning light for a growing shop.
- **It takes a quarter of an hour.** Remembering the reason a year later takes longer and may give a different one.

## 3 · Try it

About fifteen minutes. You write the record for files instead of a database.

1. Open the Check it card after this one and read the notes from the talk.
2. Fill in **Status** with one word about where it stands.
3. Fill in **Context**: who makes the backup and how, and what a database would need. Do not mention the choice yet.
4. Fill in **Decision** with one sentence that starts with "We".
5. Fill in **Consequences** with what gets better and what it costs. Press Check.

**Check your work:** use the Check it card after this one. It looks for a status, for the facts in the context, for the choice and for the cost. It cannot tell whether your reasons are the real ones. Only Tomas can confirm that.

**What you should see:** (1) With the box as it starts, 1 of 4 parts is ready, the decision line. It passes although "because it is better" gives no reason, so rewrite it anyway. (2) and (3) Status and context pass. (4) Your new sentence still passes. (5) The last part passes when it names the trouble with two writers.

## 4 · On your own work

Find a choice in your project that a newcomer would question. Give it about twenty minutes.

- Write the context first, as it was then, without defending anything.
- Write at least one cost. If you cannot find one, ask somebody who dislikes the choice.
- Put the note next to the code, for example in `docs/decisions/`, with a number and a title.

Leave old choices that nobody asks about.

## 5 · Check yourself

1. What are the three main parts? **Context, decision and consequences.**
2. Why describe the context as it was then? **So a later reader can see what has changed.**
3. What happens to a record when the choice changes? **A new record replaces it, and the old one is marked, not rewritten.**
4. What is wrong with consequences that are all good? **Nobody can tell what the choice costs or what to watch.**

## 6 · Writing note

In section 10 of your [writing record](../../kit/writing-record.md), list one decision that deserves a record and who remembers the reason. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Michael Nygard, "Documenting Architecture Decisions", 2011, an article that made this short form widely known.

His form also has a title and a status. The place of the files is a common habit, and the exercise is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You move into an old flat and find a tap that somebody has capped. Do you open it? A small tag that said, capped in May, the pipe behind it leaks, would answer in five seconds. Without the tag you leave it for ever, or you find out with a mop.

A decision record is that tag. It is a short note about one choice.

Heronbill keeps the shop's bills in plain files, not in a database. Sooner or later somebody new will ask why. The old page says that the philosophy behind the tool is that billing should be simple. Simple for whom? What was given up? You cannot check any of it.

A record has three main parts.

Context comes first. What was true at the time? A small shop. Ines makes the backup herself, by copying one folder. A database would need somebody to look after it.

Then the decision, in one sentence that starts with we. We keep the data as plain files in one folder.

Then the consequences. It is tempting to list only the good ones. A backup is one copy. A person can open the files. But there is a price, and the person who built the program named it himself. Two people cannot safely write at the same moment. Leave that out and the note reads like an advertisement.

Add a status, such as accepted. When the choice changes one day, do not edit the old note. Write a new one and mark the old one as replaced. The story stays readable.

And be honest about the source. This record was written afterwards, from a conversation. We do not know which other options were weighed, so we do not make any up.

What does the next maintainer get from it? If three people start entering bills, one line in the consequences tells them that it is time to look again.

When is a record worth the quarter of an hour? When the choice is hard to undo, or when somebody is sure to ask about it again. Nobody needs a note about the colour of a heading. Everybody who joins the shop will wonder about the files.

Your turn. Find one choice in your project that a newcomer would question, and write its tag.

</details>
