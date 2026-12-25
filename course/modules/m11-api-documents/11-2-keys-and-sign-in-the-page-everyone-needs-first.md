# Lesson 11.2 · Keys and sign-in: the page everyone needs first

**Covers:** where a key goes, what each key may do, the difference between 401 and 403, and how to write about keys without printing one. **Does not cover:** the other errors (Lesson [11.6](11-6-errors-and-how-to-recover.md)) or how to design sign-in for an API ([API Design course](https://naguipinetta.github.io/api-design-course/)).

## 1 · The idea

A hotel key card opens your room. It does not open the staff door. A card that was never set up opens nothing. These are two different problems, and the fix for one does not fix the other.

An **API key** is a secret piece of text that a program sends to show that it is allowed in. Heronbill has two, both in `settings.txt`: `READ_KEY` may read bills, and `WRITE_KEY` may also add, pay and remind.

The old page says:

> Authentication is required.

A developer needs the exact place. Heronbill expects a **header**, a named line that travels with the request:

```
Authorization: Bearer YOUR_KEY
```

The word `Bearer`, one space, then the key. Leave the word out and you get 401, even if the key is right. Capital letters do not matter in that word, so `bearer` works too, but write it as everybody does. Heronbill does not look for the key in the address, so `?key=…` is refused.

Two refusals, with the replies that Heronbill really sends:

```
HTTP/1.1 401 Unauthorized
{ "error": { "code": "E02", "message": "Bad key" } }

HTTP/1.1 403 Forbidden
{ "error": { "code": "E05", "message": "Read only key" } }
```

**401** means the program does not know who you are: no key, a wrong one, or a key without the word `Bearer`. **403** means it knows the key and this key may not do that. Here, the read key tried to change something. A page that treats them as one sends the reader to check a key that is fine.

**Show no real key.** Use a placeholder that cannot be mistaken for a value, such as `YOUR_KEY`, or an environment variable:

```bash
curl -H "Authorization: Bearer $HERONBILL_KEY" http://localhost:4180/v1/bills
```

The reader sets `HERONBILL_KEY` once in their terminal, and the page can be copied, shared and pictured without giving anything away. Heronbill's practice keys are public, but a page is a model: readers copy its habits to places where keys are real.

Say two more things. The first is to keep the key out of code, tickets and screenshots. The second is how to replace a leaked one: change it in `settings.txt` and restart the API, because the running API reads its settings when it starts.

## 2 · Why it matters

- **Nothing works before this.** In January a developer wrote to support: "The API returns 401 for every call." The answer was one line about the header.
- **The two codes have two fixes.** Telling them apart saves a round of guessing.
- **A printed key gets copied.** Once a real key is on a page, a screenshot or a repository, treat it as known and replace it.
- **A smaller key limits the damage.** A report that only reads bills should hold the read key.

## 3 · Try it

About twenty minutes. You write the page about keys.

1. In your copy, run `node heronbill.mjs serve`. In a second terminal, set `export HERONBILL_KEY=` with the value of `READ_KEY`.
2. Run the call of section 1 with `curl -i`. Then run it again without the header, and once more with the key but without the word `Bearer`.
3. With the read key, try `curl -i -X POST -H "Authorization: Bearer $HERONBILL_KEY" http://localhost:4180/v1/bills`. Stop the server.
4. Open the Check it card after this one. Write a title, the header with a placeholder and a call to copy.
5. Add the two keys by their setting names and what each may do.
6. Add the two refusals with status, code and what to do, then how to replace a key. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 11.2`. It writes the same text to `~/writing-practice/11-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 11.2 ~/writing-practice/11-2.md`. It looks for the header, the placeholder, both codes and the restart. It cannot tell a real key from an invented one, except the two practice keys.

**What you should see:** (2) 200 with bills, then 401 with E02 twice. (3) 403 with E05. (4) Before you write, 2 of the 10 points pass. (5) and (6) The rest pass. A page that shows `practice-read` or `practice-write` fails one point.

## 4 · On your own work

Open the sign-in part of your own documents, or write it. Give it about twenty minutes.

- Copy your first example into a clean terminal. Does it work with only what the page says?
- Search the page and its pictures for anything that looks like a real key. Replace it and change that key.
- Write one line each for "not known" and "not allowed".

Do not describe how the keys are stored inside your server.

## 5 · Check yourself

1. What does 401 mean? **The program does not know who is calling: the key is missing or unknown.**
2. What does 403 mean? **The key is known, and it may not do this.**
3. What goes on a page instead of a key? **A placeholder or an environment variable.**
4. What do you do after changing a key in Heronbill? **Restart the API.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write which placeholder your pages use for keys. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 9110, HTTP Semantics, defines the `Authorization` header and the status codes 401 and 403. It also says that the name of the scheme, here `Bearer`, is not case sensitive.
- RFC 6750 describes the use of bearer tokens.

The placeholder names are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Your hotel card opens your room and not the staff door. A card that was never set up opens nothing at all. Two different problems, two different fixes.

An API key is the card of a program. It is a secret piece of text sent with each request. Heronbill has two. One may only read bills. The other may also add, pay and remind.

The old page says that authentication is required. That is all. A developer wrote to support that every call came back refused.

So say exactly where the key goes. In a header called Authorization, after the word Bearer and one space. Leave that word out, and even the right key is refused. Heronbill does not look for a key in the address.

Then the two refusals. Four hundred and one means, I do not know you. The key is missing or wrong. Four hundred and three means, I know this key, and it may not do that. Here, the read key tried to change something. Put them on separate lines, each with its fix, or your reader will keep checking a key that is perfectly good.

It is so handy to paste your own key into the example, because then it works when you test it. Do not. Write a placeholder, or a variable that the reader fills in once in their terminal. The page can then be copied, pictured and shared. Even a practice key teaches the wrong habit.

And tell them how to replace a key that was seen. Change it in the settings file and restart the running program, because it read the settings only when it started.

Now somebody who has never seen Heronbill can make a call that is let in, and when it is refused, they know which of two things went wrong.

Which key should a program hold? The smallest one that does the job. A report that only reads bills has no reason to carry the key that can mark them as paid. If that report leaks its key, somebody can read, and cannot change anything.

Your turn. Copy your first example into a clean terminal and see whether your page alone gets you in.

</details>
