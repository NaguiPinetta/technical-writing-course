# Lesson 2.2 · Name who does what

**Covers:** active and passive sentences; how to find the missing actor; when the passive is fine. **Does not cover:** sentence length (Lesson [2.1](2-1-one-idea-in-a-sentence.md)), writing numbered steps (Lesson [7.4](../m07-guides-and-tutorials/7-4-steps-that-work.md)), or the whole page behind an error (Lesson [8.3](../m08-help-and-troubleshooting/8-3-the-page-behind-an-error-message.md)).

## 1 · The idea

A note on the office fridge says: "The milk was left out." True, and nobody knows whether to feel accused, to throw the milk away or to buy more.

The note has an action and no actor. In grammar this is the **passive voice**: the thing the action happens to comes first, and the one who does it may vanish. In the **active voice** the actor comes first: "I left the milk out, so I will buy more."

In software the missing actor matters, because there are always several: the program, the person at the keyboard, another program that calls the API, the person who set it up.

Two pages of Heronbill say:

> The data is stored in a file. The settings are stored in another file. There is an API.

> Authentication is required. [...] In case of an error, check your request.

Ask each sentence "who does this?". Who stores? Heronbill. Who authenticates? Whoever calls the API. How? By sending a key. Which file, then? The program answers that: run it and look in its folder.

```
Heronbill keeps your bills and customers in data/bills.json.
It reads your settings from settings.txt.
Send a key with every request to the API.
```

The reader now knows which part is the program's work and which part is theirs. "You" or the verb alone ("Send a key") speaks to the reader. The name of the program speaks about the tool.

The passive is not a mistake. It fits when the actor is unknown, or does not matter, and the thing matters most: "The bill was paid on 10 March" is fine on a list of bills. The README also says "it was therefore decided to utilise plain files". There the actor does matter, because somebody may want to ask why. Tomas decided, and his reason is that Ines backs up one folder.

A test for any sentence: could the reader ask "by whom?" and need the answer? If yes, name them.

Watch the words that hide an actor without using the passive. "An error occurs" and "there is an API" have no passive verb, and still nobody does anything. Turn them round in the same way: "Heronbill answers with an error code", "your program can call Heronbill". The second says what the reader may do with the fact.

## 2 · Why it matters

- **The reader learns what their part is.** "The key is checked" and "Send a key" ask very different things of them.
- **Missing facts come out.** To name the actor you must know it, and "stored in a file" gets a file name.
- **It shows what happens by itself.** "Reminders are sent every morning" sounds automatic. At the shop, Ines runs the command.
- **It often makes sentences shorter.** "You can set reminders" replaces "reminders can be configured by the user".

## 3 · Try it

About fifteen minutes. You give five sentences their actors.

1. Open the Check it card after this one. Ask "who does this?" of each sentence in the draft. Four times it is the program, and once it is the reader.
2. The draft says "a folder" and "a log". In your copy of Heronbill, open `README.md` and find the folder where emails go. The log is a file next to the program, and its name ends in `.log`. It is there if you have run `remind` once, as in Lesson 0.2.
3. Rewrite the first four sentences, starting with the program. Use the real names of the settings file, the folder and the log.
4. Rewrite the last sentence as something the reader does, and say when. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 2.2`. It writes the same text to `~/writing-practice/2-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 2.2 ~/writing-practice/2-2.md`. It looks for the passive phrases of the draft, the real names and the reader's one job. It cannot find every passive sentence in English, or tell whether your actor is the right one.

**What you should see:** (1) Before you change anything, three of the nine points pass: the title, the customers without an address and sentence length. (2) `outbox/` and `heronbill.log`. (3) The points for the program and the three names pass. (4) The last two pass when nothing in your text "is written" or "must be restarted" any more.

## 4 · On your own work

Open one page of yours about how something is set up or run. Give it fifteen minutes.

- Find the sentences with "is", "are", "was" or "be" followed by a past form, such as "is created".
- Ask "by whom?" about each.
- Rewrite those where the reader needs the answer.
- Where you do not know the actor, that is an open question. Write it down.

## 5 · Check yourself

1. What is missing in "The milk was left out"? **Who left it out.**
2. When is the passive fine? **When the actor is unknown or does not matter.**
3. What does "Send a key with every request" tell the reader? **That sending the key is their job.**
4. What do you do when you cannot name the actor? **Find out, and until then record an open question.**

## 6 · Writing note

In section 2 of your [writing record](../../kit/writing-record.md), write one sentence of yours with a hidden actor, and the actor. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- `practice/heronbill/docs/README.md` and `api.md`, where the quoted sentences come from.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

There is a note on the office fridge. The milk was left out. Fine, but by whom? Should you throw it away? Did somebody already buy more? The sentence has an action and nobody doing it.

Grammar calls that the passive voice. The thing the action happens to comes first, and the doer may disappear. Turn it round and you have the active voice. I left the milk out, so I will buy more.

Software pages are full of notes like the fridge one, and there are always several possible doers. The program. The person typing. Another program that calls yours.

Our billing tool, Heronbill, has pages that say the data is stored in a file. Authentication is required. In case of an error, check your request.

Ask each one, who does this? Heronbill stores. The reader, or their program, must send a key. And which file? Ask the program. Run it once and look in its folder.

So we write it like this. Heronbill keeps your bills and customers in a file called bills. It reads your settings from the settings file. Send a key with every request. If you get an error, read the error code.

Now the reader can see which part is the tool's work and which part is theirs.

Do not hunt every passive sentence as if it were a fault. It is not one. A bill was paid on the tenth of March is perfectly good, because the date and the bill matter, and nobody asks by whom. Change the sentence only when the reader needs the doer.

And sometimes you will find that you do not know the doer yourself. That is a useful discovery. Do not guess it into the text. Write it down as an open question and go and ask.

Naming the doer often shortens the sentence too. Reminders can be configured by the user becomes you can set up reminders. It is the same fact in fewer words, and the reader sees at once that the job is theirs.

So open one of your own pages about setup, find the sentences without a doer, and ask by whom. Keep one before and after in your writing record.

</details>
