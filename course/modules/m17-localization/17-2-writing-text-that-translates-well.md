# Lesson 17.2 · Writing text that translates well

**Covers:** how to write English that has one reading: no idioms, clear pronouns, whole sentences and facts that are stated. **Does not cover:** which terms get which word (Lesson [17.3](17-3-a-glossary-and-what-never-gets-translated.md)), or plain words for English readers (Lesson [2.4](../m02-clear-sentences/2-4-plain-words-for-readers-with-another-first-language.md)).

## 1 · The idea

You read a recipe aloud to a friend over a crackly phone. "Do it like last time, until it looks right." Your friend cannot see your kitchen. So you say it again: "Stir the sauce for five minutes, until it covers the back of a spoon."

A translator, a person or a program, is that friend. They have your words and nothing else. **Translatable text** is text that has one reading even without the writer next to it.

Here is a draft about reminders:

```
Once you've flipped the switch you're good to go, and it takes care of chasing
your customers, which saves a ton of time. If it acts up, check it or have them
check it, as the case may be.
```

And the same facts, repaired:

```
Heronbill does not send reminders by itself. A person must run a command.
Set REMIND_DAYS=3 in settings.txt. Then run node heronbill.mjs remind.
```

Five moves do most of the work.

1. **Say the literal thing.** "Flipped the switch" is an **idiom**, a phrase whose meaning is not the sum of its words. Portuguese has its own idioms, and they do not match.
2. **Repeat the noun.** "Check it or have them check it" leaves "it" and "them" open. In Portuguese, a word for "it" also has to agree with the gender of the noun. A translator who cannot find the noun must guess.
3. **Avoid words with two jobs.** "Once" can mean "after" or "one time". Write the one you mean.
4. **State what the reader cannot guess.** The draft never says that somebody has to run the command. "Takes care of" sounds automatic, and a faithful translation would carry that mistake across.
5. **Keep sentences whole.** The program prints `reminders on, 3 days` by gluing pieces together, and it adds an "s" when the number is above 1. Other languages change more than one letter. For text you control, write complete sentences with a gap for the number, and let the translator see them all.

## 2 · Why it matters

- **One unclear sentence becomes several.** Every language inherits the doubt, and each translator may resolve it differently.
- **A translator cannot look it up.** They often see a sentence without the program. A note beside it, such as "button, means send now", costs you a minute.
- **The English page improves too.** A reader with a different first language reads the repaired draft faster than the old one.
- **Short sentences are easier to update.** When one fact changes, one sentence changes in each language.

## 3 · Try it

About fifteen minutes. You repair the draft above so that a translator has nothing to guess.

1. Open the Check it card after this one. Underline every phrase that means something other than its words.
2. Ask what the program does: does anything happen by itself? Try `node heronbill.mjs remind` in your copy with `REMIND_DAYS=0`.
3. Write a title that names the goal.
4. Put the actions in numbered steps, one in each, with the exact file, setting and command.
5. Add one sentence that says nothing is sent without a person.
6. Read each sentence alone. Can you tell what "it" means? Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 17.2`. It writes the same text to `~/writing-practice/17-2.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 17.2 ~/writing-practice/17-2.md`. It looks for some idioms, "once", steps, the exact names and short sentences. It cannot find every idiom or an unclear "it". For that, read the text to somebody who has not seen the program.

**What you should see:** (1) At least four phrases, such as "good to go" and "a ton of". (2) "reminders off", and nothing is sent. (3) to (5) The points pass as you add them. (6) "8 of 8 points pass". The draft as you find it passes one point, the title.

## 4 · On your own work

Pick one page you might translate one day. Give it twenty minutes.

- Search for phrases you would explain to a new colleague. Replace each with the plain thing.
- Look at every "it", "this" and "they". Where two nouns could fit, repeat the noun.
- Find text built from pieces in your code, such as a count plus a word. Write it down as a request to change.
- Leave the meaning alone. If a sentence turns out to be untrue, that is a separate repair.

## 5 · Check yourself

1. What is an idiom? **A phrase whose meaning is not the sum of its words.**
2. Why repeat a noun instead of "it"? **A translator may not know which noun "it" means.**
3. What are the two readings of "once"? **After, or one time.**
4. Why are sentences glued from pieces a problem? **Other languages change more than the pieces allow.**
5. What can the check not see? **Whether each pronoun is clear, and every idiom.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write two phrases you will stop using in text that may be translated. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Unicode CLDR describes plural rules: languages differ in how many forms a counted word has.

The five moves are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are reading a recipe to a friend on a bad phone line. You say, do it like last time, until it looks right. Silence. Your friend was not there last time and cannot see your pan. So you try again. Stir the sauce for five minutes, until it covers the back of a spoon.

A translator is that friend. They have your words and nothing else.

Here is a draft about payment reminders in Heronbill. Once you've flipped the switch you're good to go, and it takes care of chasing your customers, which saves a ton of time.

Try to put that into Portuguese. What switch? There is no switch, there is a line in a settings file. What is it that takes care of chasing? And chasing sounds like late bills, but the remind command skips those.

So we repair it. Heronbill does not send reminders by itself. A person must run a command. Set remind days to three in the settings file. Then run the remind command. Four short sentences, and none of them can be read two ways.

There are five habits behind this. Say the literal thing, not the idiom. Repeat the noun when the word it could point at two things. Watch words with two jobs, like once, which can mean after or one time. State what nobody could guess, such as who has to press enter. And keep sentences whole.

That last one needs a moment. The program writes reminders on, three days, by gluing pieces together, and it adds a letter s when the number is more than one. That works in English. Other languages change more than one letter. So give translators complete sentences with a gap for the number.

The hard part is that you cannot hear your own idioms. They feel like plain speech to you, because you have said them all your life. A checker can catch the usual ones. It cannot catch yours, and it cannot tell which noun your it means. So read the text to somebody who has never seen the program, and ask them what each sentence tells them to do.

What you gain is bigger than translation. The repaired English is faster to read, and when a fact changes, you change one sentence in each language, not a paragraph.

Now take a page of your own that might be translated. Hunt for the phrases you would have to explain to a new colleague. Replace them with the plain thing, and leave the meaning as it was.

</details>
