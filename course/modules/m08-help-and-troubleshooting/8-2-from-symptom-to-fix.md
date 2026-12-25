# Lesson 8.2 · From symptom to fix

**Covers:** starting from what the reader sees; one check before the guesses; finding every cause in the program; a table from sign to fix. **Does not cover:** a help page for one question (Lesson [8.1](8-1-a-help-page-that-ends-the-search.md)), what each error code means (Lesson [8.3](8-3-the-page-behind-an-error-message.md)), or notes for the person on call (Lesson [10.5](../m10-developer-documents/10-5-notes-for-the-next-person-on-call.md)).

## 1 · The idea

A lamp stays dark. You do not rewire the house. You look at the switch, then the plug, then the bulb, then the fuse, cheapest first, and each look rules something out.

A **troubleshooting page** does this on paper. It starts from the **symptom**, what the reader can see, and leads to a cause and a fix.

One comment in the Heronbill page feedback reads: "I set it to 3 and nothing happened until I ran remind." The symptom is "no reminder was sent". The FAQ answers: "There can be several reasons."

The reasons are in the program. Read the part that sends reminders and there are seven:

1. Nobody ran `remind`. A setting alone sends nothing.
2. Reminders are off: `REMIND_DAYS` is 0, missing, or written under its old name.
3. The bill is paid.
4. The bill is overdue.
5. The bill is due later than the number of days.
6. The bill had its one reminder already.
7. The customer has no email address.

Only the second and the seventh say something: "reminders off" and "skipped: no address". For paid, overdue, later or already reminded bills, `remind` prints nothing. That silence is why the page is needed.

A value the program does not accept, such as 45, is a different case: `remind` stops with `Error E15`, and an error page explains it (Lesson [8.3](8-3-the-page-behind-an-error-message.md)).

So the page begins with one check that changes nothing:

```bash
node heronbill.mjs remind --dry-run
```

It shows whether reminders are on and who would get one. Then comes a table:

| What you see | Cause | What to do |
|---|---|---|
| "reminders off" | the setting | set `REMIND_DAYS=3` |
| bill not listed, status "overdue" | the date has passed | write to the customer yourself |

For a bill that is not listed, `node heronbill.mjs bill B-107` shows its status and whether it was reminded.

## 2 · Why it matters

- **The reader does not know the cause.** A page sorted by causes asks them for what they are looking for.
- **One check narrows the search.** The trial run shows at once whether reminders are on and which bills are in.
- **A silent program needs a louder page.** Nothing on the screen tells the shop that a late bill is left out.
- **The list is only true if it came from the code.** A list from memory tends to miss the rare case.

## 3 · Try it

About twenty minutes. You write the page "No reminder was sent".

1. Open the Check it card after this one. In `heronbill.mjs`, find the functions `remindAll` and `remindOne`, and note each condition that leaves a bill out.
2. In a practice copy, run the trial run with `REMIND_DAYS=0`, then with 3. If bills are missing from the list, your copy has been used: delete its folder `data` and try again.
3. Write a title in the reader's words, and the trial run as the first thing to do.
4. Make a table with the columns "What you see", "Cause" and "What to do", one row for each reason.
5. Quote the program exactly where it speaks.
6. Add how to look at one bill. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 8.2`. It writes the same text to `~/writing-practice/8-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 8.2 ~/writing-practice/8-2.md`. It looks for the title, the first check, a table of seven rows and each reason. It cannot tell whether a fix works. Try the ones you can.

**What you should see:** (1) Conditions for paid, already reminded, past, too far ahead and no address, and the test for zero days. `remindDays` also refuses values outside 0 to 30, with E15. The first reason is not in the code: it is that nothing calls the code. (2) "reminders off", then "reminders on, 3 days" with B-104 skipped and two bills that would be reminded. Before you edit, one of the eleven points passes, the headings. (3) to (6) The others pass.

## 4 · On your own work

Pick a "nothing happens" complaint about something of yours. Give it forty minutes.

- Search the code for every place that returns early without a message.
- Order the causes by how cheap they are to check.
- Write the symptom as the title. Report each silent case to whoever builds it: a message would be better than a page.

## 5 · Check yourself

1. Where does a troubleshooting page start? **At what the reader can see.**
2. What comes before the causes? **One safe check that splits them.**
3. Where do you find the causes? **In the program, then by trying.**
4. Why is `remind` hard to diagnose? **Several cases print nothing.**

## 6 · Writing note

In section 8 of your [writing record](../../kit/writing-record.md), write one symptom people report and the first check you would give them. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The causes were read in `practice/heronbill/heronbill.mjs`.

The order of checks and the three columns are choices of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A lamp stays dark. You do not rewire the house. You look at the switch, then the plug, then the bulb, then the fuse. The cheapest look comes first, and each one rules something out.

A troubleshooting page does the same on paper. It starts from the symptom, which is what the reader can see.

One reader of the Heronbill pages wrote, I set it to three and nothing happened until I ran remind. So the symptom is, no reminder was sent. And the list of common questions says, there can be several reasons. That helps nobody.

The reasons are in the program. There are seven. Nobody ran the command. Reminders are off. The bill is paid. It is overdue. It is due too far ahead. It was reminded already. Or the customer has no address.

Here is what makes this hard. Heronbill speaks up in only two of those cases. It says reminders off, or it says skipped, no address. For the others it says nothing at all.

So the page begins with one check that is safe, the trial run. It sends nothing. It shows whether reminders are on and who would get one. If your bill is there, you only have to send. If not, a table takes over. What you see, the cause, what to do. For a bill that is missing from the list, one more command shows its status and whether it was reminded.

There is a trap. It is tempting to write the causes from memory. You will remember the three you have met. Open the code and find every line that leaves a bill out.

And notice something. Where the program is silent, the best fix may be a message in the program. Tell whoever builds it.

Your turn. Take a complaint that sounds like nothing happens. Find every quiet exit, put the cheapest check first, and use the reader's words as the title.

Try the fixes too. A fix you have not tried is only a guess with a confident voice, and the person reading it has already had one thing go wrong today.

</details>
