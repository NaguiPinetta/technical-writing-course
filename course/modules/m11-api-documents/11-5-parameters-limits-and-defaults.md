# Lesson 11.5 · Parameters, limits and defaults

**Covers:** describing a parameter: meaning, range, default, what happens at the edges; limits on size and on rate. **Does not cover:** the whole error table (Lesson [11.6](11-6-errors-and-how-to-recover.md)) or what counts as a change of version (Lesson [11.8](11-8-versions-changes-and-switching-off.md)).

## 1 · The idea

The plate in a lift says "8 persons, 630 kg". You learn the edge before you meet it, not from the lift stopping between floors.

A **parameter** is a value that the caller sends to change what a call does. A **default** is what you get when you send nothing. A **limit** is the edge past which the API refuses.

The list call of Heronbill has three parameters. The old page says:

> Parameters: status, limit (max 100), after

The number 100 was true until version 1.4. Send it now:

```
HTTP/1.1 400 Bad Request
{ "error": { "code": "E13", "message": "Bad limit" } }
```

A reader who trusted the page has a program that fails. A parameter is described by answering:

| Name | What it does | Allowed | Left out | Wrong value |
|---|---|---|---|---|
| `status` | Only bills with this status | `open`, `overdue`, `paid` | all bills | 400, `E11` |
| `limit` | How many bills in one answer | whole numbers 1 to 50 | 5 | 400, `E13` |
| `after` | Start after this bill | the `next` of the answer before | the first bill | 404, `E21` |

Test the edges, because they are where guesses go wrong. `limit=0`, `limit=abc` and `limit=` with nothing after it all give `E13`. But `status=` with nothing gives all bills, with no error. A parameter the API does not know, such as `page=2`, is ignored without a word: you get the first page and may think it is the second.

The default deserves its own sentence. In February a developer wrote: "I only get five bills from the API. Where are the others?" The answer is in `next`. When more bills follow, it holds the number of the last one; at the end it is `null`. Call again with `after` set to it, and keep the same `status`. The bill named in `after` must be in the list you are asking for. If it was paid between two calls, a walk through the open bills answers `E21`, and you start again from the beginning.

There is also a limit that is not a parameter. The API accepts **60 calls a minute**. The next one gets 429 with `E40` and a header, `Retry-After`, with the number of seconds to wait. A limit like this belongs where a reader plans a loop, not only in the error list.

## 2 · Why it matters

- **A default is a silent decision.** Somebody who does not know it believes they got everything.
- **Ranges save trial and error.** Without them, people learn the edge from failures.
- **Ignored values are traps.** A misspelt `limt=50` gives five bills and no error.
- **Numbers go stale.** The 100 stayed on the page after the program changed.

## 3 · Try it

About twenty-five minutes. You describe the three parameters of the list call.

1. In a fresh copy, start the server and set `HERONBILL_KEY` to the read key.
2. Call `/v1/bills` with `limit=100`, `limit=0`, `status=late` and `after=B-999`. Note each status and code. Stop the server.
3. Open the Check it card after this one. Write what the call returns, then describe `status` and what happens without it.
4. Describe `limit` with its range and its default in words.
5. Describe `after` and say where its value comes from.
6. Say when each response happens, with its codes, and add the two missing answers: the one you got for `after=B-999`, and the one for too many calls. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 11.5`. It writes the same text to `~/writing-practice/11-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 11.5 ~/writing-practice/11-5.md`. It looks for the range, the default and the codes, and makes sure that the old number is gone. It cannot check that your other sentences are true.

**What you should see:** (2) 400 with E13 twice, 400 with E11, 404 with E21. (3) Before you change anything, 1 of 7 points passes, the one that finds no old limit. (4) to (6) The rest pass.

## 4 · On your own work

Take one call or command with options. Give it about twenty minutes.

- For each option, fill in the five columns of the table above.
- Try empty, too small, too large and misspelt values, and write what happens.
- Search your pages for numbers, and check each against the program.

Do not describe how the value is checked in your code.

## 5 · Check yourself

1. How many bills do you get without `limit`? **5.**
2. What is the highest value of `limit`, and what was it before 1.4? **50; it was 100.**
3. What does `next: null` mean? **There are no more bills.**
4. What happens to a parameter the API does not know? **It is ignored, without an error.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write one default of yours that surprises people. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 6585 defines the status code 429 Too Many Requests.
- OpenAPI Specification 3.1: `minimum`, `maximum`, `default` and `enum` in a parameter's schema.

The five columns are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

The plate in a lift says eight persons. You learn the edge before you meet it, and not when the lift stops between two floors.

An interface has edges too. A parameter is a value you send to change what a call does. A default is what you get when you send nothing. A limit is where you are refused.

The old page of Heronbill says that the highest limit is one hundred. That was true once. Since version one point four, a hundred is refused. A program written from that page fails.

So describe each parameter fully. What it does. What is allowed. What you get when you leave it out. And what comes back when it is wrong. For the number of bills in one answer: a whole number from one to fifty, five if you say nothing.

Five is the quiet one. A developer wrote to support that only five bills ever came back. The rest are on the next page. The answer carries a value called next. Send it back as after, and you get the following ones, until next is empty.

Then try the edges yourself, because guessing fails here. Zero is refused. Letters are refused. A misspelt parameter is worse. The interface ignores it without a word. You ask for fifty with a typing mistake, you get five, and nothing tells you.

There is also an edge that is not a parameter. Sixty calls a minute. The next one is told to slow down, and how many seconds to wait. Say that where a reader plans a loop, not only in a list of errors.

Now a developer can choose values that work without finding the walls by walking into them.

One last detail about walking through the pages. Keep the same filter on every call. And if the bill you name has left the list in the meantime, because it was paid, the interface says that there is no such bill. Start again from the beginning, and say so on the page.

Your turn. Take one option of your own tool, give it nothing, too much and a typing mistake, and write down what really happens.

</details>
