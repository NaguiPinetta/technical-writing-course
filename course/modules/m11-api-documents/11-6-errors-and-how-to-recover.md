# Lesson 11.6 · Errors and how to recover

**Covers:** a table of errors with status, code, cause and what to do; waiting after too many calls; errors that are safe to repeat. **Does not cover:** the words of messages that people read on a screen (Lesson [9.4](../m09-ux-writing/9-4-error-messages-that-help-people-recover.md)) or one page for one error (Lesson [8.3](../m08-help-and-troubleshooting/8-3-the-page-behind-an-error-message.md)).

## 1 · The idea

The booklet in a car lists each warning light: what it looks like, what it means, and whether you may keep driving. The last column is the reason you open it.

An API answers a failed call with a **status**, a number that says what kind of failure it is, and often with a **code** of its own that says which one. Heronbill sends both:

```
HTTP/1.1 409 Conflict
{ "error": { "code": "E32", "message": "Already reminded" } }
```

The old page says:

> Standard HTTP codes are used. In case of an error, check your request.

A table turns this into help:

| Status | Code | Cause | What to do |
|---|---|---|---|
| 400 | E10, E11, E13 | Bad body, status or limit | Correct the value; do not resend as it is |
| 401 | E02 | Missing or unknown key | Check the header |
| 403 | E05 | Read key on a change | Use the write key |
| 404 | E03, E21 | No such address or bill | Check the path and the number |
| 409 | E30, E32, E33 | Already paid, already reminded, or no address | Do not repeat; the code says which it is |
| 429 | E40 | Too many calls | Wait, then repeat |
| 500 | E99 | The program failed | Check what happened, then report |

Here rows are folded to keep the page short. On your own page, give each code its row, because people search for the code.

The codes come from calling the program, not from memory. The program also knows 405 with `E04` for a method it does not support, and 422 with `E12`, `E14` or `E20` for a wrong amount, date or customer. `docs/errors.md` lists six codes without their status, and nothing about a refused key or too many calls.

**Say whether to try again.** A 400 will fail again until the request changes. A 429 will work later. Heronbill says how much later:

```
HTTP/1.1 429 Too Many Requests
retry-after: 59
{ "error": { "code": "E40", "message": "Slow down" } }
```

The number in `Retry-After` is in seconds. A program that waits that long and calls again is well behaved. One that calls at once only gets 429 again. Calls refused with 429 are not counted against you; calls refused for a bad key are.

A 500 needs care. Do not tell readers to repeat a change blindly: read the bill first and see whether the change happened.

## 2 · Why it matters

- **A program acts on the answer.** The table is what a developer turns into `if` lines.
- **"Check your request" sends people everywhere.** A cause and a move send them to one place.
- **Retrying the wrong error makes it worse.** Repeating a 401 in a loop uses up the minute's calls.
- **Searches start from the code.** In February readers searched for `e14`, `e31` and `401`.

## 3 · Try it

About twenty-five minutes. You write the error page.

1. In a fresh copy, start the server with your keys set as in Lesson 11.4.
2. Make five failures: no key, `limit=100`, a payment with the read key, a payment of the paid bill B-101 with the write key, and more than 60 calls in a minute. For the last, repeat the list call in a loop. Look at the headers with `curl -i`. Stop the server.
3. Open the Check it card after this one. Make a table with the columns Status, Code, Cause and What to do.
4. Fill in a row for each code in section 1, one code to a row.
5. In the 429 row, say what to do with `Retry-After`. In the 500 row, say whom to tell. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 11.6`. It writes the same text to `~/writing-practice/11-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 11.6 ~/writing-practice/11-6.md`. It looks for the columns, at least twelve rows and the important codes. It cannot tell whether each cause is right.

**What you should see:** (2) 401, 400, 403, 409 and then 429 with a `retry-after` header. A loop such as `for i in $(seq 1 65); do curl -s -o /dev/null -w '%{http_code} ' -H "Authorization: Bearer $HERONBILL_KEY" http://localhost:4180/v1/bills; done` prints 200 until the limit, then 429. (3) Before you write, 1 of 9 points passes. (4) and (5) The rest pass.

## 4 · On your own work

Collect the errors your tool can give. Give it about thirty minutes.

- Provoke each one and copy the real reply.
- For each, write the next move in a sentence that starts with a verb.
- Mark which are safe to repeat.

Leave errors you cannot produce or find in the code off the page.

## 5 · Check yourself

1. Which four things does each row give? **Status, code, cause and what to do.**
2. What does `Retry-After: 59` ask for? **Wait 59 seconds before calling again.**
3. Should you repeat a call that got 400? **Not until you have changed it.**
4. What do you check after a 500 on a payment? **Whether the bill is now paid.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write which of your errors may be retried and how long to wait. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 9110, HTTP Semantics, defines the status classes and the `Retry-After` header.
- RFC 6585 defines 429 Too Many Requests.
- RFC 9457 describes a standard shape for error bodies, "problem details". Heronbill uses its own shape.

The four columns are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

The booklet in a car shows each warning light, what it means, and whether you may keep driving. You open it for that last part.

A failed call to an interface comes back with a status, a number for the kind of failure, and often a code of its own for the exact one.

The old Heronbill page says that standard codes are used, and in case of an error, check your request. Check what?

Make a table. Status, code, cause, what to do. One row for each code, because people search for the code. A missing key, check the header. The read key on a change, use the write key. A bill already reminded, do not repeat the call. A limit that is too high, choose one up to fifty.

Then say whether trying again helps. A bad request will fail for ever until it changes. Too many calls will work later, and the program says how much later, in a header called retry after. The number is in seconds. Wait that long. Calling again at once only brings the same answer.

Then there is the failure nobody planned, the five hundred. It is tempting to write, try again. If the call was a payment, you do not know whether it happened. Say, read the bill first, then tell the person who built it.

And take every row from the running program. The old errors page lists six codes, and leaves out the refused key and the pause after too many calls. You find those only by making them happen.

A developer can now turn each row into a line of their own program, and knows when to wait and when to stop.

Heronbill gives the number of seconds after too many calls. It does not count the calls that it turned away for that reason. It does count the ones it refused for a wrong key, so a program that repeats a bad key in a loop uses up its own minute.

Your turn. Make your own tool fail on purpose, copy the real replies, and give each one a next move.

</details>
