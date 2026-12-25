# Lesson 11.1 · The set: overview, first call, guides, reference

**Covers:** the pages that API documentation is made of, the question each one answers and the order in which a developer meets them. **Does not cover:** keys (Lesson [11.2](11-2-keys-and-sign-in-the-page-everyone-needs-first.md)), writing the reference itself (Lessons [11.3](11-3-from-api-definition-to-reference-page.md) to [11.6](11-6-errors-and-how-to-recover.md)) or designing the API ([API Design course](https://naguipinetta.github.io/api-design-course/)).

## 1 · The idea

A large railway station has a plan at the entrance, a sign that says how to buy a ticket, a notice on how to change trains for the airport, and timetables on the platforms. Nobody prints the timetables on the entrance plan.

An **API** is a way for one program to ask another to do something. Heronbill has one: a program can list bills, add one, mark one as paid or send a reminder. The pages about it are a **set**, and each page answers a different question.

Heronbill has one page about it today, `docs/api.md`. This is most of it:

> The API is REST. Authentication is required. [...] GET bills - gets bills. Parameters: status, limit (max 100), after [...] Standard HTTP codes are used.

A developer cannot make one call from it. Where does it run? Where does the key go? In February, two readers said this page helped and fourteen said it did not. One wrote: "No example. Where does the key go?"

A set has these pages, in this order:

1. **Overview.** What the API can do, what it cannot, where it runs. For Heronbill: five kinds of call, only on your own computer, at `http://localhost:4180/v1`. A reader decides here whether to go on.
2. **First call.** From nothing to one answer: start the server, send one request, see the reply.
3. **Keys.** How to be let in. It is short, and almost everybody needs it first.
4. **Guides.** A job that takes several calls, such as collecting all overdue bills page by page.
5. **Reference.** Each call, parameter, field and limit, in the same shape every time. **Reference** is the page you look things up in.
6. **Errors.** What each code means and what to do.
7. **Changes.** What is different from the version before.

A first call for Heronbill fits in a few lines. In one terminal, `node heronbill.mjs serve`. In another:

```bash
curl -H "Authorization: Bearer $HERONBILL_KEY" "http://localhost:4180/v1/bills?limit=1"
```

```
{
  "bills": [
    { "id": "B-101", "customer": "C-01", "amount": 84, "currency": "EUR",
      "due": "2027-02-12", "status": "paid", "reminded": null }
  ],
  "next": "B-101"
}
```

(The program prints each field on its own line.)

A small API may put several of these on one page with clear headings. What matters is that each question has one place, and that a reader in a hurry does not scroll past the reference to find the key.

## 2 · Why it matters

- **Readers arrive in different states.** One is deciding, one is stuck on a 401, one needs a single number. One long page serves them all badly.
- **The rest depends on the first call.** Until one request works, nothing else they read can be tried.
- **Reference and guides age differently.** A limit changes in the reference. A guide that links to it instead of repeating it stays right.
- **The set shows what is missing.** A limit of the API changed in version 1.4, and all that Heronbill tells developers is two words in the release notes: "limit cap".

## 3 · Try it

About fifteen minutes. You sort content into pages.

1. Read `docs/api.md` in your copy of Heronbill and note what it does not say.
2. Start the server with `node heronbill.mjs serve`. In a second terminal, run `export HERONBILL_KEY=` followed by the value of `READ_KEY` in `settings.txt`.
3. Run the call of section 1. Stop the server with Ctrl+C.
4. Open the Check it card after this one. For A to E, write overview, first call, guide or reference.
5. For each one, ask what the reader is doing: deciding, trying, working on a job or looking up. Press Check.

**Check your work:** use the Check it card after this one. It compares your five words. It cannot judge a set that splits the pages differently for good reasons.

**What you should see:** (1) No address, no header, no example, and a limit of 100 that the program refuses. (2) "listening on http://localhost:4180". (3) The answer with B-101. (4) and (5) "5 of 5 right" when each content has its page. With all five set to reference, you get 2 of 5.

## 4 · On your own work

Take an API or a command-line tool of yours. Give it about twenty minutes.

- Write the seven page names in a list. Next to each, the address of your page, or "missing".
- Find one sentence that sits on the wrong page and move it.
- Try your first call on a machine or folder where it was never set up.

Do not write seven new pages. Note which missing one a new developer would need first.

## 5 · Check yourself

1. Which page helps somebody decide whether to use the API? **The overview.**
2. What does a first call page take the reader to? **One request that works, with its answer.**
3. What is a guide for? **A job that takes several steps or calls.**
4. Where is each parameter and limit listed? **In the reference.**

## 6 · Writing note

In section 11 of your [writing record](../../kit/writing-record.md), list the pages of your API or command set that exist and the one that is most needed. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Diátaxis, a public framework for documentation, names tutorials, how-to guides, reference and explanation.

The seven pages and their order are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

Think of a big railway station. At the entrance there is a plan. By the machines, a sign on how to buy a ticket. On the wall, how to change for the airport. On each platform, a timetable. Nobody prints every timetable on the entrance plan.

An interface for programs, an A P I, needs the same. It is a way for one program to ask another to do something. Heronbill has one, so that other programs can list bills, add them, mark them paid and send reminders.

And it has one page about it. It says the interface is REST, authentication is required, and standard codes are used. A developer cannot make a single call from that. When readers rated the page, fourteen said it did not help. One asked, where does the key go?

Split the questions.

An overview for the person who is still deciding. What can it do, and where does it run? Heronbill's answers only on your own computer.

A first call for the person who wants to see it work. Start the server, send one request, read the reply. If it is wrong, nothing after it can be tried.

A short page about keys, because almost everybody needs it first.

Guides for jobs with several steps, such as walking through all the overdue bills.

A reference to look things up, the same shape for every call.

A page of errors, and a page of changes.

Seven pages may sound like a lot of text. A small interface can keep several on one page with clear headings. What matters is that each question has one place, and that nobody scrolls past every parameter to find the header for the key.

And look at what the list shows you. A limit changed in the last version, and Heronbill tells developers in two words, limit cap.

Keep the reference and the guides apart for one more reason. A limit can change. If only the reference states it, and the guides link there, you have one place to correct. If five guides repeat the number, some of them will keep the old one.

Your turn. Write the seven names, put your own page next to each, and write missing where there is none.

</details>
