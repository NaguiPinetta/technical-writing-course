# Lesson 8.1 · A help page that ends the search

**Covers:** how a reader arrives at a help page; putting the answer first; what the page needs so that nobody has to search again; naming the failure. **Does not cover:** finding a fault from its symptom (Lesson [8.2](8-2-from-symptom-to-fix.md)), pages for error codes (Lesson [8.3](8-3-the-page-behind-an-error-message.md)), or the page about keys in an API set (Lesson [11.2](../m11-api-documents/11-2-keys-and-sign-in-the-page-everyone-needs-first.md)).

## 1 · The idea

A road is closed. A good sign says so and shows the way round. A poor one says "Traffic regulations apply", and you stop, get out your phone and start again.

A **help page** is read by somebody who was doing something else and got stuck. They searched, landed, and will leave at once if the page is not about their words. It has done its work when they can close it and go on.

In the Heronbill search terms for February, "api key" was typed 17 times and "401" 11 times. Neither found a page. The page about the API says:

> The API is REST. Authentication is required.

In the page feedback somebody wrote: "No example. Where does the key go?"

The page that ends that search starts with the answer:

> The API keys are in the file `settings.txt`, in the Heronbill folder. Send one with every call, in the Authorization header.

Then it gives what the reader needs to act without opening anything else:

- the two names, `READ_KEY` and `WRITE_KEY`, and what each may do
- the command that starts the API, because it answers only while it runs
- one call that works as copied:

```bash
curl -H "Authorization: Bearer practice-read" "http://localhost:4180/v1/bills"
```

- what failure looks like: status 401 with `E02` for a missing or wrong key

A test for the page: after reading it, is there any question left that sends the reader back to the search box? If the next one is predictable ("I changed the key and nothing happened"), answer it in one line: stop the API and start it again.

The page does not explain what an API is. The reader who searched for a key knows.

## 2 · Why it matters

- **The reader is comparing results.** If the first lines are about something else, they go back and try the next one.
- **A search lands in the middle.** They did not read the page before this one, so this one must name the file and the command.
- **The failure is how they got here.** Naming 401 tells them they are in the right place.
- **One page can end many messages.** A developer had already written to support about this.

## 3 · Try it

About twenty minutes. You write the page about the key.

1. Open the Check it card after this one. Read the two source files in your practice copy: `sources/search-terms.csv` and `sources/page-feedback.csv`.
2. Open `settings.txt` and find the two keys. Run `node heronbill.mjs serve`, and in a second terminal send the call above, once with the key and once without.
3. Write a title with the word "key" in it, and answer in the first two sentences.
4. Add the two keys by name, the start command and the call, each in a code block.
5. Add a part for failure: what the reader sees and what to check.
6. Delete every sentence that does not help the reader to make the call or to repair it. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 8.1`. It writes the same text to `~/writing-practice/8-1.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 8.1 ~/writing-practice/8-1.md`. It looks for the title, the early answer, both names, the commands and the error code. It cannot tell whether your call works. Copy it into a terminal while the API runs.

**What you should see:** (1) "api key" and "401" with "no" in the last column. (2) A list of five bills with the key, and `E02`, "Bad key", without it. Stop the API with Control and C. Before you edit, one of the nine points passes, the sentence length. (3) to (6) The others pass.

## 4 · On your own work

Find the question somebody asked you twice. Give it about thirty minutes.

- Use their words in the title, including the error they quoted.
- Put the answer in the first two sentences.
- Ask what they will ask next, and add that one line.
- Test the page on a person who does not know the answer.

## 5 · Check yourself

1. How does a reader reach a help page? **Stuck, usually by a search.**
2. What comes first? **The answer to the words they searched.**
3. Why name the error code? **It tells the reader that this is their case.**
4. What makes the search end? **Nothing is left to look up before they can act.**

## 6 · Writing note

In section 8 of your [writing record](../../kit/writing-record.md), write one thing people search for in your project that has no page. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The status codes 401 and 403 are defined in RFC 9110, HTTP Semantics.

The numbers come from the invented files of the practice tool. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A road is closed. A good sign says the road is closed, and shows you the way round. A poor sign says that traffic regulations apply, and you stop the car, take out your phone, and start searching all over again.

A help page has the same job. Somebody was doing something else and got stuck. They searched for a few words, and they landed on your page.

At our framing shop, readers typed api key into the search box of the documentation seventeen times in one month. They typed four oh one eleven times. Neither found a page. The page about the programming interface says that authentication is required. And somebody wrote in the feedback, where does the key go?

So we write the page that ends that search. The title has the word key. The first sentence is the answer. The keys are in the settings file, in the Heronbill folder. Send one with every call, in the authorization header.

Then everything needed to act. The names of the two keys, one for reading and one for changes. The command that starts the interface, because it only answers while it runs. One call that works as it is copied. And what failure looks like, which is status four oh one, with the code E oh two.

One more line for the next question you can predict. If you changed a key, stop the program and start it again.

It is tempting to begin with what a key is and why the program needs one. The person who searched for a key knows that. They want to know where it is.

The old page was true, and it sent the reader back to the search. The new one lets them close it and go on.

Your turn. Take a question you have been asked twice. Put their words in the title, put the answer first, and add the one thing they will ask next.

Then test it on somebody who does not know the answer. Give them the question, not the page's words, and see whether they close the page and get on with their work.

</details>
