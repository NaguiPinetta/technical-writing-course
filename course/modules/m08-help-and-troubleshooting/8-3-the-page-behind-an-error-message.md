# Lesson 8.3 · The page behind an error message

**Covers:** what a reader brings to an error page; meaning, valid value and next action; listing every code from the program. **Does not cover:** the words of the message itself (Lesson [9.4](../m09-ux-writing/9-4-error-messages-that-help-people-recover.md)), errors in an API reference (Lesson [11.6](../m11-api-documents/11-6-errors-and-how-to-recover.md)), or finding causes when there is no message (Lesson [8.2](8-2-from-symptom-to-fix.md)).

## 1 · The idea

A warning light comes on in a car. It shows a small picture and nothing else. The booklet in the glove box tells you what it means, whether you may drive on, and what to do.

An error message is the light. The **error page** is the booklet: the longer answer behind a short message. A reader arrives with the exact text, and wants to know what it means and what to do now.

Heronbill has this today:

> | E12 | Invalid amount |

A reader wrote below it: "I know it is an invalid amount. What is a valid one?"

The answer is in the program: a number greater than zero, with at most two decimal places, a point and not a comma. And nothing was saved. With a command that works, the reader can go on.

Every code, read from the program:

| Code | What it means | What to do |
|---|---|---|
| E01 Unknown command | no such command | run `node heronbill.mjs help` |
| E02 Bad key | API: key missing or wrong | send a key from `settings.txt` |
| E03 Not found | API: no such address | check the path, `/v1/bills` |
| E04 Not allowed | API: wrong method | use GET or POST as documented |
| E05 Read only key | API: change with the read key | use the write key |
| E10 Bad body | API: not JSON, or too long | send JSON, under 10,000 characters |
| E11 Bad status | unknown status | use open, overdue or paid |
| E12 Invalid amount | see above | write it as 1250.00 |
| E13 Bad limit | API: limit out of range | use 1 to 50 |
| E14 Invalid date | not a real date as year-month-day | write 2027-02-12 |
| E15 Bad REMIND_DAYS | setting out of range | use a whole number, 0 to 30 |
| E20 No such customer | unknown customer number | use one such as C-05 |
| E21 No such bill | unknown bill number | list with `bills` |
| E30 Already paid | the bill is paid | nothing to record or remind |
| E31 Port in use | something else has the port | `serve --port 4181` |
| E32 Already reminded | API: it had its reminder | do not send again |
| E33 No address | API: customer has no email | add one in `data/bills.json` |
| E40 Slow down | API: over 60 calls a minute | wait the `retry-after` seconds |
| E99 Error | API: something unexpected | check that `data/bills.json` is whole |

## 2 · Why it matters

- **The message is the search.** Readers paste it. A page that holds the exact text can be found.
- **Naming the fault is half.** "Invalid" says what was refused, not what is accepted.
- **People fear they broke something.** "Nothing was saved" lets them try again.
- **A list from memory has holes.** The old page lists six codes of nineteen.

## 3 · Try it

About fifteen minutes. You write the entry for E12.

1. In a practice copy, run `node heronbill.mjs add --customer C-05 --amount 1.250,00 --due 2027-04-02`. Then try 0, 12.345, 12,50 and 1250. Run `bills` to see what was saved.
2. Open the Check it card after this one. Use the message as the title.
3. Say in one sentence what happened, and what happened to the data.
4. List what a valid amount is, with one that works and some that do not.
5. Give one whole command in a code block. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 8.3`. It writes the same text to `~/writing-practice/8-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 8.3 ~/writing-practice/8-3.md`. It looks for the message, the three limits, a command and the word on the data. It cannot try every value. You did that in step 1.

**What you should see:** (1) `Error E12: Invalid amount` four times, then `B-113 added` for 1250. Only that bill is new. In a used copy the number may be higher. Before you edit, one of the eight points passes, the headings. (2) to (5) The others pass.

## 4 · On your own work

Search your code for the places that raise an error. Give it thirty minutes.

- List every code or message in a table. Count them against your page.
- Pick the one you hear about most and try it with wrong values.
- Write what is accepted, not only what is refused.

## 5 · Check yourself

1. What does the reader bring? **The exact text of the message.**
2. What must an entry say? **What it means, what is accepted and what to do.**
3. Why say that nothing was saved? **So the reader can safely try again.**
4. Where does the list of codes come from? **From the program.**

## 6 · Writing note

In section 8 of your [writing record](../../kit/writing-record.md), write how many error messages your project has and how many have a page. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The codes and limits were read in `practice/heronbill/heronbill.mjs`.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A warning light comes on while you drive. It is a tiny picture and nothing more. So you open the booklet, and it tells you what it means, whether you can drive on, and what to do.

The error message is the light. The page behind it is the booklet. Your reader arrives with the exact words on their screen.

In Heronbill the table of errors says E twelve, invalid amount. That is all. One reader wrote, I know it is an invalid amount. What is a valid one?

That question is the whole lesson. Telling somebody what was refused is only half. Tell them what is accepted. In Heronbill it is a number greater than zero, with no more than two digits after the point. A point, not a comma, and nothing to separate the thousands. Give one command that works.

And add one sentence that people are grateful for. Nothing was saved. Somebody who sees an error wonders whether half a bill is now in the books. It is not, so they can try again.

Do not take these limits from memory. Try them. Type the wrong values, see what the program answers, and list the bills afterwards to check what was saved.

The same goes for the list of codes. The old page shows six. The program has nineteen. Search the code for the places that stop with an error, and count.

You may want to rewrite the message itself. That is worth doing, and it is another task, for the person who builds the program. This page has to work with the words the reader sees today.

Your turn. Find the error people bring you most. Use the message as the title, try it with wrong values, and write what it means, what is accepted and what to do.

A short table of all the codes helps the reader who is not sure which one they saw. The longer entry is for the ones people bring you again and again. Start with those, and keep the table complete. When a code is added to the program, add its line the same day.

</details>
