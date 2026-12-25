# Lesson 2.4 · Plain words for readers with another first language

**Covers:** which words and turns of speech are hard for readers who learned English later; what to write instead; names that must stay as they are. **Does not cover:** translating your pages (Lesson [17.1](../m17-localization/17-1-translate-localize-or-leave-it-deciding-what-is-worth-it.md) and [17.2](../m17-localization/17-2-writing-text-that-translates-well.md)), or keeping one name per thing (Lesson [2.5](2-5-one-name-for-one-thing.md)).

## 1 · The idea

You order food in a language you learned at school. "What would you like?" is fine. Then the waiter says something fast about the kitchen being "out of" the fish, and you nod, and wait for fish.

Many of your readers are at that table. They read English well enough to work, and many of them learned it from lessons and documentation more than from talk.

A **plain word** is the common word that means one thing here. It is the word such a reader met early.

Here is the Heronbill reminders page again:

> The reminder functionality is disabled by default. Simply set the delay variable to the desired value and restart.

In plain words:

```
Reminders are off when you get Heronbill. To turn them on, open
settings.txt. Set REMIND_DAYS to a number from 1 to 30.
```

Five habits help:

| Habit | Instead of | Write |
|---|---|---|
| The common word | utilise, prior to, desired | use, before, the value you want |
| No idioms | out of the box, a ballpark figure | at the start, a rough number |
| One meaning at a time | since the update (after it? because of it?) | after the update |
| Full small words | Check settings file exists | Check that the settings file exists |
| Watch two-part verbs | figure out, rule out | find, exclude |

Two-part verbs such as "turn on" and "set up" are common in software and fine when you use them the same way each time. Rarer ones are harder, because the two parts do not add up to the meaning.

Some words look familiar and mislead. In Portuguese, "eventualmente" means possibly or now and then. In English, "eventually" means in the end. A Brazilian reader may read "the reminder is eventually sent" as "it might be sent".

Names are not words to simplify. `REMIND_DAYS`, `settings.txt` and `--dry-run` stay exactly as the program spells them, in code type, so that a reader can tell a name from a sentence. Technical terms your reader works with, such as API, stay too.

Numbers and dates need the same care. "12/02/2027" is a day in February to one reader and in December to another. Heronbill takes `2027-02-12`, year first, and a page should write dates the same way. An amount takes a point, `1250.00`, which the shop asked about after an error message.

## 2 · Why it matters

- **A misread word gives a wrong action.** The reader does not stop to ask. They act on what they think it says.
- **Nobody loses by it.** A reader who grew up with English will not miss "prior to" when the page says "before".
- **It prepares translation.** A sentence with one meaning is easier to put into another language.
- **You cannot see the difficulty yourself.** An idiom you grew up with does not feel like one.

## 3 · Try it

About fifteen minutes. You rewrite a note for a reader who learned English at school.

1. Open the Check it card after this one. Underline each word you would not use when speaking slowly to a visitor.
2. Replace the first sentence. For the code, run `node heronbill.mjs bill B-101` in your copy of Heronbill and look at the line "customer".
3. "Devoid of thousands separators" is hard to picture. Show an amount in the right form.
4. Run `node heronbill.mjs add --customer C-01 --amount 85.50 --due 12/04/2027`. The date is wrong on purpose, so nothing is added. Say what happens in a sentence that starts with "If", and show a date in the right form.
5. Leave `add` and E14 as they are. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 2.4`. It writes the same text to `~/writing-practice/2-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 2.4 ~/writing-practice/2-4.md`. It looks for some hard words, the exact name of the error, examples to copy and sentence length. It has a short list, so a passing text can still hold an idiom. Ask a reader with another first language.

**What you should see:** (1) Before you change anything, three of the eight points pass: the title, the name of the error and sentence length. Short sentences can still be hard. (2) The code `C-01`. (3) The point about the amount passes when a number such as 1250.00 is on the page. (4) "Error E14: Invalid date". (5) The other points pass once the hard words are gone.

## 4 · On your own work

Pick one page that readers in other countries use. Give it fifteen minutes.

- Read it aloud as to a visitor, and mark where you would rephrase.
- Replace idioms and rare words.
- Put every name from your product in code type, unchanged.
- Ask one reader with another first language which word stopped them.

## 5 · Check yourself

1. What is a plain word? **The common word that means one thing in this place.**
2. Are all two-part verbs a problem? **No, common ones used the same way each time are fine.**
3. Should you translate or soften the name of a setting? **No, names stay exactly as the program has them.**
4. Why can you miss an idiom of your own? **It does not feel like one to you.**

## 6 · Writing note

In section 2 of your [writing record](../../kit/writing-record.md), write two words or sayings you will replace, and with what. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- ASD-STE100, Simplified Technical English, is a standard from the aerospace industry that limits words and sentence forms.

The five habits are a selection made by this course and are not that standard. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are ordering dinner in a language you learned at school. The waiter asks what you would like, and you are doing well. Then comes something quick about the kitchen being out of the fish. You nod politely, and you wait for your fish.

Many of your readers sit at that table. Their English is good enough for work. They learned much of it from lessons and documentation, not from chat.

So use plain words. A plain word is the common one that means one thing where you put it.

Our billing program, Heronbill, says that the reminder functionality is disabled by default, and that you set the delay variable to the desired value. We can say the same in words a learner met early. Reminders are off when you get the program. To turn them on, open the settings file. Set remind days to a number from one to thirty.

A few habits help. Say use and not utilise. Leave out sayings such as out of the box. Keep the little words like that and the, which show how a sentence fits together. And beware of words that look familiar. In Portuguese, eventualmente means possibly. In English, eventually means in the end. The same shape, a different message.

Plain does not mean that you rename things. The name of a setting stays letter for letter as the program spells it, or the reader types something that does not exist. Simplify the sentence around the name.

You will not spot all your own sayings, because they do not feel like sayings to you.

Nobody loses by this. A reader who grew up with English will not miss prior to when the page says before. A reader who did not may stop at the longer form, or worse, guess and carry on. The wrong guess is the costly one, because nobody hears about it until something has gone wrong.

So take a page that people abroad read. Say it aloud as to a visitor, change the words where you would rephrase, and ask one reader which word stopped them. Note your replacements in your writing record.

</details>
