# Lesson 11.4 · Describing one endpoint

**Covers:** the parts of the description of one endpoint; what the call changes and whether it can be undone; a fixed shape for every call. **Does not cover:** parameters and their limits in detail (Lesson [11.5](11-5-parameters-limits-and-defaults.md)) or the table of errors (Lesson [11.6](11-6-errors-and-how-to-recover.md)).

## 1 · The idea

A parcel locker shows you, before you press the button, which door will open, what it will cost and whether you can still change your mind. After the door shuts, it is too late to read that.

An **endpoint** is one address of an API together with one method, such as `POST /v1/bills/B-105/payment`. Its description answers, in the same order every time:

1. **What it does**, and what it changes.
2. **What you need**: which key, which values.
3. **What you send**: path, query and body.
4. **What you get** when it works, with a real reply.
5. **What can go wrong**, with status and code.

The old page says, for this call:

> POST payment

It does not say which bill, that the change is saved, or that there is no way back. This is the same call described:

> **Mark a bill as paid.** `POST /v1/bills/{id}/payment` sets the bill to paid with today's date. It needs the write key and no body. **There is no undo.** Check the number first.

And the reply to a call that works:

```
HTTP/1.1 200 OK
{ "id": "B-104", "customer": "C-04", "amount": 210, "currency": "EUR",
  "due": "2027-03-12", "status": "paid", "reminded": null }
```

(Printed here on fewer lines.)

Call it again and you get 409 with `E30`, "Already paid". So a repeated call does no further harm, which a developer wants to know when a connection breaks: ask again, and a 409 tells you that the bill is paid.

**Side effects are the part people forget.** A side effect is anything the call does besides answering. Paying saves the data and writes a line in the log. Sending a reminder, `POST /v1/bills/{id}/reminder`, also writes a file in `outbox/`. Try that one before you describe it. The `remind` command skips overdue bills and follows `REMIND_DAYS`. The API call does neither: it writes a reminder for the overdue bill B-107, even with reminders off. A writer who copied the rule of the command into the reference would be wrong.

That is the general rule: describe what this endpoint does when you call it, not what a similar feature does elsewhere.

## 2 · Why it matters

- **A call can change things.** Someone trying out an API must know which calls only read and which do not.
- **The same shape every time lets people skim.** A reader who has read one description knows where the key is mentioned in the next.
- **The unhappy replies are half of the work.** A program has to handle them, so the page has to name them.
- **"No undo" at the top is cheap.** In March the shop wrote to support after marking the wrong bill as paid.

## 3 · Try it

About twenty-five minutes. You describe the payment call in the definition.

1. In a fresh copy of Heronbill, start the server. Set `HERONBILL_KEY` to the read key and `HERONBILL_WRITE_KEY` to the write key.
2. Run `curl -i -X POST -H "Authorization: Bearer $HERONBILL_KEY" http://localhost:4180/v1/bills/B-104/payment`. Then use the write key, twice. Then try `B-999`. Stop the server.
3. Open the Check it card after this one. Give the call a summary and a description: what it changes, which key, no undo.
4. Describe the parameter.
5. List each answer you saw, with when it happens and its code. Add the two for a missing key and too many calls. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 11.4`. It writes the same text to `~/writing-practice/11-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 11.4 ~/writing-practice/11-4.md`. It checks the YAML, the codes and the warning. It cannot tell whether your warning is clear enough to stop a hurried reader.

**What you should see:** (2) 403 with E05, then 200, then 409 with E30, then 404 with E21. (3) Before you change anything, 0 of 7 points pass. (4) and (5) The points pass as the answers appear.

## 4 · On your own work

Choose the call or command of yours that changes the most. Give it about twenty-five minutes.

- Write the five parts, in order.
- List the side effects: what is saved, sent or deleted.
- Say whether running it twice is safe, after you have tried it.

Leave the read-only calls for later.

## 5 · Check yourself

1. What is an endpoint? **One address together with one method.**
2. What is a side effect? **Something the call does besides answering.**
3. What happens when a payment call is sent twice? **The second one gets 409 with E30 and changes nothing.**
4. Why test the reminder call instead of copying the command's rules? **The call behaves differently: it also reminds overdue bills.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write which call or command of yours cannot be undone. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- OpenAPI Specification 3.1, for the fields of an operation: `summary`, `description`, `parameters` and `responses`.

The five parts and their order are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A parcel locker tells you which door will open and whether you can cancel, before you press the button. After the door shuts, reading that is no use.

An endpoint is one address of an interface together with one method. Its description should tell you everything before you press.

What does it do and what does it change? What do you need? What do you send? What comes back when it works? What can go wrong? Same order, every endpoint.

The old page about Heronbill says, for the payment call, two words. Post payment. It does not say that the change is saved, or that there is no way back.

So write it. This call marks a bill as paid with today's date. It needs the write key and no body. There is no undo, so check the number first. Then show a real reply, and name the refusals. The read key is refused. An unknown bill is not found. And a bill that is already paid answers with a conflict.

That last one is worth a sentence. If the line drops and a developer does not know whether the payment arrived, they can send it again, and the conflict tells them that the bill is paid.

There is a second call that sends a reminder, and there is a command that does the same job. It is tempting to copy the rules of the command. The command skips overdue bills and obeys the setting. Try the call and you find that it does neither. It writes a reminder for an overdue bill even when reminders are switched off. Describe what the endpoint does, not what its cousin does.

What changed? Somebody can read one screen and decide whether to make the call.

Look for side effects as well. A call that pays also writes a line in the log. A call that reminds also writes a file. The reader cannot see that from the reply, and they need to know it before they try the call on real bills.

Your turn. Take the call or command of yours that changes the most, write its five parts, and run it twice to see what the second time does.

</details>
