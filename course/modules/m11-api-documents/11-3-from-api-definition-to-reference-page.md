# Lesson 11.3 · From API definition to reference page

**Covers:** what an API definition file holds; what a tool can make from it; what only a person can add. **Does not cover:** designing the API or learning OpenAPI in full ([API Design course](https://naguipinetta.github.io/api-design-course/)), or choosing a tool (Lesson [11.9](11-9-tools-that-generate-reference-pages.md)).

## 1 · The idea

A machine can print a label for a jar: the weight, the date, the list of contents. It cannot write "goes well with cheese, too sharp for children". Somebody has to have tasted it.

An **API definition** is a file that describes an API in a fixed form that programs can read. Heronbill's is `openapi.yaml`, in the **OpenAPI** format. A tool can turn such a file into a reference page. This is part of what it holds about one call:

```yaml
  /bills/{id}:
    get:
      operationId: getBill
      summary: Get
      responses:
        "200":
          description: OK
        "404":
          description: Not found
```

A tool will print the address, the method, "Get", "OK" and "Not found". It will be tidy, and the reader will learn little. Here is the line between the two.

**A tool can take from the file** what is written there: paths and methods, names of parameters, their types, allowed values, smallest, largest and default, which are required, and the status codes listed.

**A person has to add** what is not there:

- what the call is for, in a sentence
- what a value means and where to get it
- what can come back and is missing from the file
- what happens besides the answer, such as a file written
- an example that was run

The second group is the work. The file above lists 200 and 404. Call it without a key and you get 401. Call it 61 times in a minute and you get 429. Neither is listed, and a generator cannot list what nobody wrote. The status 403 is nowhere in the whole file, although each call that changes something can return it. The path `id` is a string. Only a person can say that it looks like `B-104`.

```yaml
      description: Returns one bill with its amount, due date and status.
      parameters:
        - name: id
          in: path
          required: true
          description: The number of the bill, for example B-104.
```

Put these words in the definition, not only on the generated page. When the page is made again, text typed into the page is lost. Text in the file comes back each time.

And do not trust the file because a machine can read it. The README of Heronbill admits that some error responses are missing from `openapi.yaml`; most projects will not tell you. Check each claim against the running program, as you would for any source.

## 2 · Why it matters

- **A generated page looks finished.** Headings and boxes hide that nothing is explained.
- **One place to edit.** Words in the definition reach each page and tool that reads it.
- **A missing answer costs time.** A developer who was never told about 429 will look for a bug in their own code.
- **The file can be checked.** A program can tell you that a description is absent. It cannot tell you that it is wrong.

## 3 · Try it

About twenty-five minutes. You complete the call that shows one bill.

1. Open the Check it card after this one. It holds the part of the definition for `GET /bills/{id}`.
2. Start the server (`node heronbill.mjs serve`). Call one bill with your read key, then `B-999`, then without a key. Note each status and code.
3. Change `summary` and add a `description` to the call.
4. Add a `description` to the parameter, with an example of a number.
5. Give each response a description that says when it happens. Add the ones you found in step 2, and the one for too many calls. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 11.3`. It writes the same text to `~/writing-practice/11-3.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 11.3 ~/writing-practice/11-3.md`. It checks that the YAML is valid and that the descriptions and codes are there. It cannot tell whether a description is true.

**What you should see:** (1) The definition with "Get", "OK" and "Not found". Before you change anything, 0 of 5 points pass. (2) 200 with the bill, 404 with E21 and 401 with E02. (3) to (5) The points pass. Keep the two spaces of each level, or the first point reports a line number.

## 4 · On your own work

Open one definition or one set of code comments that feeds your reference. Give it about twenty-five minutes.

- Pick one call. Write what it is for and what its values mean, in the source file.
- Call it wrongly on purpose and add each status you get.
- Generate the page again, if you have a tool, and read it as a stranger.

Leave the other calls. One complete call is a model for the rest.

## 5 · Check yourself

1. What can a generator put on a page? **What the file or the code holds, and nothing more.**
2. Name two things a person adds. **What the call is for, and answers that are not listed, with when they happen.**
3. Why write in the definition and not on the generated page? **Text on the page is lost when it is generated again.**
4. Is a valid definition a true one? **No. Validity says the form is right, not the facts.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), write the file or code your reference is made from, or "by hand". Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- OpenAPI Specification 3.1, published by the OpenAPI Initiative.

The split between what a tool knows and what a person adds is this course's way of looking at it. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A machine prints the label on a jar. Weight, date, what is inside. It will never print, goes well with cheese, too sharp for children. Somebody has to have tasted it.

An API definition is a file that describes an interface in a form that programs can read. Heronbill has one, in the OpenAPI format. A tool can turn it into a reference page.

Look at what it says about showing one bill. The address, the method, the word get, and two answers, OK and not found. A tool will make a tidy page from that. Tidy, and nearly useless.

So sort it. The tool knows what is written: paths, names, types, allowed values, limits, the codes listed. A person knows the rest: what the call is for, what a number looks like, what else can come back, what happens besides the answer.

Try the call yourself and you find the holes. Leave out the key and you are refused with four hundred and one. Call too often and you get four hundred and twenty-nine. Neither is in the file. No tool can list an answer that nobody wrote down, and a developer who was never told will hunt for a bug in their own code.

Write your words into the definition, not onto the finished page. The next time the page is made, anything typed onto it is gone.

Be careful with one feeling. The file is readable by a machine and passes a check, so it feels true. A check can tell you that the form is right and that a description is missing. It cannot tell you that a description is wrong. Only calling the program can.

The page now says what the call gives, what to put in, and everything that can come back.

Some additions are small and still save somebody a search. That the number of a bill looks like a letter B and three digits. That a bill which does not exist answers with its own code. A person who has used the program knows these things without thinking, which is why they get left out.

Your turn. Take one call of your own, break it on purpose, and write down every answer in the file that feeds your page.

</details>
