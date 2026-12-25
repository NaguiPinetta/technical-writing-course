# Lesson 18.4 · One knowledge base: merging, conflicts and gaps

**Covers:** joining facts from several sources into one entry; recording conflicts and who decided; recording what nobody knows. **Does not cover:** choosing the sources (Lesson [18.2](18-2-choosing-sources-and-which-one-wins.md)), or searching a large knowledge base with a program, which other courses teach.

## 1 · The idea

Two friends move in together and merge their address books. One has the neighbour's old number, one the new. Nobody should average them. Somebody rings one, keeps the right one and notes why. And both books lack the plumber: that gap is worth writing on the fridge.

The **knowledge base** of the pipeline is the one merged book: for each topic, what is true now, what disagreed, and what is missing. It can be a plain Markdown file, `knowledge.md`.

Three moves:

1. **Merge** facts that say the same thing into one entry, and keep all their sources.
2. **Mark a conflict** where two disagree. A person decides, by the ranking of Lesson [18.2](18-2-choosing-sources-and-which-one-wins.md), and writes down who and when.
3. **Record a gap** where readers need something and no source has it.

Here is an entry about reminding twice:

```
## Second reminder
Now: one reminder for each bill. The remind command passes over a bill
that had one. A second try through the API gives E32.
Sources: changes-1.4.md (69), interview-tomas.md
Conflict: docs/faq.md says yes. planning-note-1.3.md says up to three.
Decided: the program and change 69 win. Writer, 2027-03-10.
```

And a gap, from S-17: somebody marked the wrong bill as paid. There is no command to undo it. The support answer says Tomas changed the file by hand. No page says anything. The entry does not invent a method:

```
## Undoing a payment
Now: no command. Gap.
Ask: Tomas. Until then, pages say there is no command.
```

A model may suggest which facts say the same thing and which clash. It does not decide. If you let it, the decision has no name on it, and nobody can ask it why next month.

**Organise by topic, not by source.** A file with one part for each source is your notes again. A file with one part for each thing a reader asks about, such as "Second reminder" or "Undoing a payment", answers a question in one place. When a release arrives, update the entries before any page: change 69 first changes what the knowledge base says, and the pages follow from it. An entry that no page uses may be a page that is missing.

## 2 · Why it matters

- **Pages stop disagreeing with each other.** They all draw from one entry.
- **A decision is made once.** The FAQ and the guide do not each guess.
- **Conflicts that are only remembered come back.** A written one stays settled, with its reason.
- **Gaps become work.** S-17 asks for a feature or for a warning on a page, and somebody can now choose.

## 3 · Try it

About twenty minutes. You write one entry, settle its conflict and record one gap.

1. Open the Check it card after this one and open "What you work from" to read the five sources.
2. Write "Merged entry": what is true about a second reminder, in plain words.
3. In "Conflict", say which sources say something else.
4. In "Decision", say which wins and why. In "Decided by", write a person and a date.
5. Write "Gap": one thing a reader needs that nothing answers. Use S-17.
6. In "Who can answer", name the person to ask. Press Check.

**Check your work:** use the Check it card after this one. It checks that each part is there and names the right things. It cannot tell whether your decision is right; the program can, so try the claim.

**What you should see:** (1) Five sources. (2) to (4) The parts about the second reminder count as ready. (5) and (6) "6 of 6 parts are ready". An empty card says "0 of 6 parts are ready".

To see the claim for yourself, set `REMIND_DAYS=3` and run `node heronbill.mjs remind` twice. The first run reminds B-105 and B-106. The second run names neither, because each has had its reminder.

## 4 · On your own work

Give it twenty-five minutes.

- Pick one topic that two of your pages mention.
- Write the entry: now, sources, conflict, decided.
- Add one gap your support messages show.
- Do not fill a gap with a guess. Write whom you will ask.

## 5 · Check yourself

1. What three things does an entry hold? **What is true now, what disagreed and what is missing.**
2. Who decides a conflict? **A person, with a date, by the ranking.**
3. What do you do with a gap? **Record it and name who can answer; do not invent.**
4. Why keep the losing claim? **So that it is known to be settled and does not return.**
5. What may a model do here? **Suggest duplicates and clashes, not decide.**

## 6 · Writing note

In section 18 of your [writing record](../../kit/writing-record.md), write one conflict between two of your pages and who decides it. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [8.5](../m08-help-and-troubleshooting/8-5-turning-support-replies-into-pages.md) turns replies into pages, one way to fill a gap.

The entry shape is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Two people move in together and put their address books into one. One has the neighbour's old number, the other the new one. You do not average two phone numbers. You ring, keep the right one, and note why. Then you notice that neither book has a plumber. That goes on the fridge.

A knowledge base for documents is that merged book. A plain file is enough. For each topic it says what is true now, what disagreed, and what is missing.

Three moves. Merge facts that say the same thing, and keep all their sources. Mark a conflict where two disagree, and let a person decide. Record a gap where readers need something that no source has.

At the framing shop, the question is whether you can send a second reminder. The help page says yes. An old plan says up to three. The builder says no, and the change list says a second try gives an error in the programming interface. So the entry says one reminder for each bill, names who disagreed, and says who decided, and when. Now every page can draw from the same line.

The gap is different. Somebody in the shop marked the wrong bill as paid. There is no command to undo it. The builder once changed the file by hand. The entry must not turn that into an instruction. It says there is no command, and it names who to ask.

Do not let the model settle conflicts. It will, if you ask, and the answer will sound reasonable. But it has no name on it. Next month nobody can ask it why, and nobody will know it was a guess. A model may point out that two facts clash. A person decides.

It takes some discipline to write the losing claim down. Keep it. A conflict that is only remembered comes back with the next writer, and one that is written stays settled.

Arrange the file by what readers ask about, not by where the facts came from. One part for the second reminder, one for undoing a payment. At each release, change the entries first and let the pages follow. And if an entry is used by no page at all, you may have found a page that is missing.

Now pick a topic that two of your own pages mention, and write its entry. You may find that you have been saying two different things for a while.

</details>
