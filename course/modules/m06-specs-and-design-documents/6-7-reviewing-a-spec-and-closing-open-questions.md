# Lesson 6.7 · Reviewing a spec and closing open questions

**Covers:** what a reviewer looks for; giving each open question an owner and a date; writing the answer back into the spec. **Does not cover:** reviewing someone's prose (Lesson [13.3](../m13-documents-next-to-the-code/13-3-reviewing-someones-writing.md)) or reviewing code.

## 1 · The idea

Before the invitations are printed, a second person reads them. They are not asked whether they like the font. They are asked: is the date right, is the address there, would you know when to arrive?

A spec review asks about four things, line by line.

| What the line is | Example | Repair |
|---|---|---|
| Wrong | "Heronbill has a command `unpay`." | Correct it: it is planned |
| Vague | "The command should be fast enough." | A number and a condition |
| Open with no owner | "This will be decided at some point." | A name and a date |
| Fine | "`unpay` refuses a bill that is not paid, with E34, and changes no file." | Leave it |

An **open question** is something the spec needs and nobody has decided. It is closed when the answer is written where the reader needs it:

```
Before:  Open: Should unpay work on a bill paid months ago? Will be decided.

While open:
| Question | Who decides | By | Answer |
| unpay on a bill paid months ago? | Ines | 16 March | |

Closed:  unpay must work on any paid bill, however old. (Ines, 15 March)
```

The third form goes into the rules of the spec, and the row keeps the answer. A decision that stays only in a chat is lost to the person who builds from the page.

**In this course the question is still open.** The answer above only shows the form: Ines has not been asked. Wherever the plan speaks of any paid bill, read it as a proposal.

Ask reviewers for what you need. "Any thoughts?" brings thoughts. "Ines, is any row of the state table wrong for the shop?" brings an answer. Ines knows the shop, Tomas the code, and Rui what people write to support.

Read the draft once for each mark, if it is short. A first pass for wrong lines, with the program open beside it, finds different things from a pass for lines that two builders would read differently.

The writer of the spec closes the questions. The reviewer's job is to make them visible. That means saying which line, what is missing and who could know, not rewriting the page. A comment such as "line C: who decides this, and by when?" can be acted on in a minute.

## 2 · Why it matters

- **A wrong line about today spreads.** A spec that says a command exists can be copied into a help page.
- **A question without a name waits.** Everybody thinks somebody else has it.
- **The answer belongs in the text.** The next reader, or the agent from Lesson 6.6, reads the spec and not your inbox.
- **A review has an end.** When the questions have answers and nothing is left that would change the build, say "agreed", with the date.

## 3 · Try it

About ten minutes. You sort four lines of a draft for the late notice, the planned email about an overdue bill.

1. In your copy of Heronbill, set `REMIND_DAYS=3`. Run `node heronbill.mjs bills --status overdue`, then `node heronbill.mjs remind --dry-run`. Keep both lists open while you read.
2. Open the Check it card after this one.
3. For each line ask: is it true today? Could two builders read it differently? Is something undecided, with no owner?
4. Write "A:" and one of wrong, vague, open or fine, and so on to D. Press Check.

**Check your work:** use the Check it card after this one. It compares your four words with this lesson. It cannot review a real spec for you.

**What you should see:** (1) B-102 and B-107 are overdue, and the trial run names neither. (2) and (3) Each question catches a different line. (4) Four of four right. An empty card starts at none of four.

## 4 · On your own work

Take a spec or a plan that is waiting. Give it twenty minutes.

- Mark each line that is wrong, vague or open.
- Put the open ones in the table, with one name and a date each.
- Send each person only their question, with the line it comes from.
- When an answer arrives, write it into the text the same day.

## 5 · Check yourself

1. What four marks does this lesson use? **Wrong, vague, open and fine.**
2. What does an open question need? **Somebody who decides and a date.**
3. When is it closed? **When the answer is written into the spec.**
4. Why not ask "any thoughts?"? **It does not say what you need from that person.**
5. Who checks what the shop needs? **Ines.**

## 6 · Writing note

In section 6 of your [writing record](../../kit/writing-record.md), list your open questions, each with who decides. Mark each open, or decided once answered.

<details>

<summary>Sources and further reading</summary>

- Review habits differ from team to team. The four marks and the question table are a choice of this course.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Before the invitations are printed, somebody else reads them. You do not ask whether they like the letters. You ask if the date is right, if the address is there, and if they would know when to come.

A spec deserves the same kind of reading. Go line by line and ask what each one is.

A line can be wrong. The draft for our framing shop says that the billing program has a command to remove a payment. It does not. The command is planned. Run the help and see.

A line can be vague. It should be fast enough. Enough for whom, with how many bills? Put a number and a condition there.

A line can be open. Whether it works on bills paid long ago will be decided at some point. By whom? When? Without a name, everybody thinks somebody else is on it. So give it one person and one date.

And a line can be fine. The planned command refuses a bill that is not paid, and changes no file. You can test that. Leave it alone.

Then the part that is often skipped. When the answer comes, write it into the spec, as a rule, with who said it and when. Ines has not answered ours yet, so in our plan the question about old bills stays open. An answer that lives only in a chat will not be found by the person who builds from the page, or by an agent.

Ask each reviewer for what only they know. Ask Ines whether any row is wrong for the shop. Ask Tomas whether the code allows it. Ask Rui what customers write in. A request for any thoughts gets thoughts.

Some reviews never end. New ideas keep arriving. When the open questions have answers and nothing left would change what gets built, write agreed and the date. New ideas go into a later list.

Your part as reviewer is to make the gaps visible. You do not have to rewrite the page. Say which line, what is missing and who could know.

Now take a plan of yours that is waiting. Mark what is wrong, vague or open. Then send one person one question, with the line it came from.

</details>
