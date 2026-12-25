# Lesson 11.7 · Examples that match the API

**Covers:** writing request and response examples that are true; running them on a clean copy; keeping them true. **Does not cover:** code samples in guides in general (Lesson [7.5](../m07-guides-and-tutorials/7-5-code-samples-people-can-copy.md)) or automatic checks in a pipeline (Lesson [13.5](../m13-documents-next-to-the-code/13-5-automatic-checks-for-links-and-style.md)).

## 1 · The idea

The picture on a seed packet shows red tomatoes. If yellow ones come up, you stop trusting the next packet too.

An **example** in API documentation is one request and the reply it gets. Readers copy the request and compare the reply with theirs. An example that was typed from memory fails in small ways. Here is one that looks fine:

```
GET /v1/bills?limit=100

200 OK
{ "bills": [ ... ], "total": 12 }
```

Both halves are wrong. The request gets 400 with `E13`, and no reply of Heronbill has a field `total`. A true example comes from running it:

```bash
curl -i -H "Authorization: Bearer $HERONBILL_KEY" \
  "http://localhost:4180/v1/bills?status=open&limit=2"
```

```
HTTP/1.1 200 OK
{ "bills": [
    { "id": "B-104", "customer": "C-04", "amount": 210, "currency": "EUR",
      "due": "2027-03-12", "status": "open", "reminded": null },
    { "id": "B-105", "customer": "C-05", "amount": 95.25, "currency": "EUR",
      "due": "2027-03-11", "status": "open", "reminded": null } ],
  "next": "B-105" }
```

(Lines are joined here; some headers are left out.)

Four habits keep examples true.

**State the starting point.** This reply is from a fresh copy, with the practice date 2027-03-10. After somebody pays B-104, it is gone from the open bills. Say which data the example assumes.

**Copy, do not retype.** If you shorten a reply, say so, and cut whole items, not parts of a line.

**Show one thing each.** One example for the normal case, and one for the refusal people meet most.

**Run them again after each release.** An example can be tested: run the command and compare the status and the fields. For the status alone:

```bash
curl -s -o /dev/null -w "%{http_code}\n" \
  -H "Authorization: Bearer $HERONBILL_KEY" \
  "http://localhost:4180/v1/bills?limit=100"
```

It prints `400`. Keep such lines in a file next to the page, with the answer you expect. Running them takes a minute. Do it on a copy, because examples that pay or remind change the data, and a second run then gets 409.

Some parts differ each time, such as the `Date` header. Compare what the reader relies on: status, field names, and values that the starting data fixes.

## 2 · Why it matters

- **Readers copy examples first.** A request in a box is the quickest thing on the page to try.
- **One false example casts doubt on the rest.** After a 400 from a copied line, what else is old?
- **A test finds the change before a user does.** The limit changed in version 1.4; a saved call with `limit=100` would have shown it.
- **A stated start explains differences.** A reader who sees other bills knows why.

## 3 · Try it

About twenty minutes. You run five examples and write what they really do.

1. Make a fresh copy of Heronbill and start the server. Set `HERONBILL_KEY` to the read key.
2. Example A: the status command above, with `limit=100`.
3. Example B: `curl -i -X POST -H "Authorization: Bearer $HERONBILL_KEY" http://localhost:4180/v1/bills/B-105/payment`.
4. Example C: `curl -i -H "Authorization: $HERONBILL_KEY" http://localhost:4180/v1/bills`.
5. Example D: `curl -H "Authorization: Bearer $HERONBILL_KEY" "http://localhost:4180/v1/bills?limit=5&after=B-105"`.
6. Stop the server. Open the Check it card after this one, write the five results and press Check.

**Check your work:** use the Check it card after this one. It compares your five results with what a fresh copy answers. It cannot see your terminal.

**What you should see:** (2) to (4) Three refusals with three different statuses. Look closely at C: the key is right, and one word is missing. (5) Five bills and a value for `next`. (6) "5 of 5 right". If D differs, check the quotation marks around the address. Without them, the shell does not pass on what follows the `&`.

## 4 · On your own work

Take the examples in one page of yours. Give it about thirty minutes.

- Start from a clean state and run each one as written.
- Replace each reply with the real one.
- Save the commands and the expected status codes in one file.

If an example cannot run without your own account or data, say what the reader must change, and use a placeholder for it.

Do not add examples for every parameter. Two that are true help more than ten that nobody has run.

## 5 · Check yourself

1. Where does the reply in an example come from? **From running the request, not from memory.**
2. Why state the starting data? **The reply depends on it, and it changes.**
3. What do you compare when you test an example? **Status, field names and the values the start fixes.**
4. Why test on a copy? **Some examples change data.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write when your examples are run again and by whom. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The manual page of curl describes `-i`, `-s`, `-o` and `-w`.

The four habits are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A seed packet shows red tomatoes. Yellow ones come up. You will not trust the next packet either.

An example in interface documentation is a request and the reply it gets. It is the part readers copy first.

Here is one that looks right. It asks Heronbill for a hundred bills, and the reply has a field with the total. Both are inventions. The program refuses a hundred, and it has never sent a total. Somebody typed it from memory.

A true example comes from the terminal. Run the request, and paste what comes back.

Then say where you started from. A fresh copy of the practice data, on the practice date. If you have paid a bill since, your list is different, and the reader needs to know that theirs may be too.

If the reply is long, shorten it, and say that you did. Show the normal case, and the refusal people meet most.

And then test them. A test can be small. Run the command, print only the status number, and compare it with the number you expect. Keep those lines in a file beside the page. Run them after each release. When the limit went down, one saved line with a hundred in it would have shown the problem before any user met it.

Never test on the real data. An example that marks a bill as paid really does it, and the second run is refused. Work on a copy.

Do not compare everything. The date in the reply changes each time. Compare what a reader relies on, the status, the names of the fields, and the values that the starting data fixes.

Now every request on the page does what the page says it does.

One change in the data is enough to make an honest example look wrong. So write one line above the replies, saying that they come from the fresh practice data. A reader with other bills then knows that the difference is in the data, and not in their request.

Your turn. Take one page of your own, start clean, and run each example exactly as written.

</details>
