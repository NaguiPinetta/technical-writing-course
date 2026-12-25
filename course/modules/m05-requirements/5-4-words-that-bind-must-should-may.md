# Lesson 5.4 · Words that bind: must, should, may

**Covers:** three words that say how binding a requirement is; what each asks of the builder; words to replace. **Does not cover:** what goes into the sentence (Lessons [5.2](5-2-from-a-wish-to-a-requirement.md) and [5.3](5-3-what-it-does-and-how-well-speed-limits-safety.md)), or buttons and messages the user reads (Module [9](../m09-ux-writing/README.md)).

## 1 · The idea

At a swimming pool, a sign says: you must shower before swimming, you should wear a cap, you may bring a float. Nobody reads the three lines alike. Skip the shower and you are sent back. Without a cap somebody may remind you. A float is your own business.

Requirements use the same three words. RFC 2119 defines them for standards documents. RFC 8174 adds that they have that special meaning only when they are in capitals. You are not writing a standard, but you can borrow the habit and say on your page what the words mean there. This course writes them in small letters and means this:

| Word | It means | If it is missing |
|---|---|---|
| **must** | The release is not accepted without it | The work is not done |
| **should** | It is expected | Somebody writes down why |
| **may** | It is allowed | Nothing happens |

Here is a first list for the planned `unpay` command in Heronbill, which is not built:

```
Before:  The unpay command will remove the payment from a paid bill.
         It needs to refuse a bill that is not paid.
         Ideally it writes a line in the log.
         It could print the old payment date.

After:   R1: The unpay command must remove the payment from a paid bill.
         R2: The command must refuse a bill that is not paid.
         R3: The command should write a line in the log.
         R4: The command may print the old payment date.
```

"Will" reads like a forecast. "Needs to" and "ideally" each carry a strength that the reader has to guess. After the change, Tomas can plan: two things to build, one to build unless there is a reason, one that is free.

Is R3 a "should" or a "must"? Lesson 5.3 asked for the log line with "must". Both can be defended, and the choice is not a matter of grammar. It is a decision, and Ines has to make it: would she refuse a release that removes payments without a trace? Do not settle it by picking the softer word quietly.

One "may" is a warning sign. "The user may not pay a bill twice" can mean it is forbidden or it might not happen. Write "The command must refuse a second payment."

## 2 · Why it matters

- **It sets the order of work.** When time is short, the "may" lines are dropped first, and nobody has to ask.
- **It decides what a check is for.** A failed "must" check stops the release. A missing "should" needs a sentence of reason.
- **It exposes "everything is required".** If every line is a "must", the words no longer sort anything. Ask which one you would give up.
- **One word per line keeps it whole.** "Must remove the payment and may print it" is two requirements.

## 3 · Try it

About ten minutes. You give four lines one clear strength each. They describe a **late notice**: an email about a bill that is overdue. It is another idea for the shop, and Heronbill does not have it.

1. Open the Check it card after this one. Underline every word that says how strongly something is wanted.
2. Decide for each line: would you reject the release without it, expect it, or merely allow it?
3. Rewrite each line with exactly one of must, should or may. Keep the "R" numbers. Use all three words, for practice. If your four lines need only two of them, add an R5 of your own for the third.
4. Above the list, say in one sentence that the late notice is planned. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 5.4`. It writes the same text to `~/writing-practice/5-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 5.4 ~/writing-practice/5-4.md`. It counts the binding words and looks for leftovers such as "will". It cannot tell whether a line deserves its strength.

**What you should see:** (1) The words "will", "needs to", "Ideally" and "could". At the start one of the seven points passes, the title. (2) Different people choose differently for R3, seeing the list first. (3) and (4) All seven points pass, whichever line you made "should".

## 4 · On your own work

Open a list of things you asked for: a ticket, a message, a brief. Give it fifteen minutes.

- Put must, should or may on each line.
- Count the "must" lines. For one of them, ask whether you would really hold back the release.
- Add one sentence at the top that says what your three words mean.
- Do not change anything else in the lines.

## 5 · Check yourself

1. What happens if a "must" is missing? **The work is not accepted.**
2. What does leaving out a "should" ask for? **A written reason.**
3. Which document defines these words for standards, and what does RFC 8174 add? **RFC 2119. The special meaning holds only in capitals.**
4. Why avoid "may not"? **It can mean forbidden or perhaps not.**
5. Who decides whether the log line is a "must"? **The person who accepts the work, here Ines.**

## 6 · Writing note

In section 5 of your [writing record](../../kit/writing-record.md), write what your three words mean, in one line each. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 2119, "Key words for use in RFCs to Indicate Requirement Levels", defines must, should and may, among others. RFC 8174 updates it: only the words in capitals have the defined meaning.

The meanings in the table are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

There is a sign at the swimming pool. You must shower before swimming. You should wear a cap. You may bring a float. You read three different things. Without the shower you are sent back. Without the cap somebody may remind you. The float is your own business.

Requirements can use the same three words. A document known as R F C twenty one nineteen defines them for people who write standards. A later one, R F C eighty one seventy four, adds that the special meaning holds only when the words are in capitals. You are not writing a standard. You can borrow the habit, and write at the top of your page what you mean.

In this course, must means the work is not accepted without it. Should means it is expected, and if you leave it out you write down why. May means it is allowed, and nobody waits for it.

Now the billing program of our framing shop, Heronbill. We plan a command that removes a wrong payment. It is not built. The first notes say the command will remove the payment. It needs to refuse a bill that is not paid. Ideally it writes a line in the log. It could print the old date.

Four lines, four strengths, all to be guessed. So rewrite them. It must remove the payment. It must refuse a bill that is not paid. It should write a log line. It may print the old date. Now Tomas, who builds it, knows what to do first and what is free.

But look at the log line. Is it really only a should? Would Ines accept a release that removes payments without a trace? That is not a question of grammar. It is a decision, and it is hers. Ask, instead of quietly choosing the softer word.

The other trap is a list where everything is a must. Then the words sort nothing. Pick the one line you would give up if time ran short.

Try it on a ticket or a brief of your own. Put one of the three words on each line, and one sentence at the top that says what they mean. Then look at your musts again.

</details>
