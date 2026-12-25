# Lesson 17.6 · AI translation, checked by someone who speaks the language

**Covers:** how AI translation goes wrong; what a back-translation can and cannot show; how to brief and review it. **Does not cover:** giving an AI facts for a first draft (Lesson [14.2](../m14-writing-with-ai/14-2-giving-it-facts-not-hopes.md)), or the glossary itself (Lesson [17.3](17-3-a-glossary-and-what-never-gets-translated.md)).

## 1 · The idea

You ask a friend to pass a message to your neighbour: "Water the plants on Tuesday, not the cactus." Later you ask your friend what they said. "Water the plants and the cactus." The words sounded fine when they left. Only the repeat showed the fault.

A **back-translation** is that repeat: the translated text is turned into English again, so that you can compare it with the original. It helps a person who cannot read the language to find changes of meaning.

AI translation often reads fluently. Fluent is not the same as correct. Here is one line from a saved answer, written for this course, with its back-translation:

```
Source:  It sends nothing by itself: you run the command.
AI:      Os lembretes são enviados automaticamente todos os dias.
Back:    The reminders are sent automatically every day.
```

The Portuguese is good Portuguese. It says the opposite of the page.

The usual kinds of fault:

- **Reversed meaning:** a lost "not", or "before" turned into "after".
- **A guess filled in:** "every day", which no source says.
- **Translated names:** a setting or a command turned into words.
- **Literal terms:** an English phrase copied piece by piece into something no speaker says.

A review has two readers. You can compare the back-translation, the names, the numbers and the commands. A person who speaks the language reads the Portuguese itself, because a back-translation can hide faults. A stiff or rude sentence may come back as perfect English. A tool asked to translate back may even repair the mistake without telling you.

A short brief for the translator, person or AI:

```
Translate into Brazilian Portuguese (pt-BR) for a person who works in a small shop.
Use the glossary. Keep every item of the do-not-translate list unchanged.
Do not add facts. Where a sentence has two readings, ask instead of choosing.
Number each line as in the source.
```

Ask for the back-translation separately, in a new conversation that has not seen your English: "Translate each line into English, word for word where you can. Do not correct anything." A tool that still has the source in view can copy it back to you.

## 2 · Why it matters

- **A speaker who is not the writer finds what you cannot.** You may not notice that `cobrança` sounds like a demand.
- **The AI does not know your program.** It cannot tell that "automatically" is false.
- **Errors in commands are silent until somebody tries.** `lembrar --simulacao` is not a command of Heronbill.
- **Somebody has to answer for the page.** The reader cannot ask the model what it meant.

## 3 · Try it

About fifteen minutes. You review a saved AI translation with planted mistakes. You need no Portuguese: each line has its back-translation.

1. Open the Check it card after this one and open "What you work from" to read the saved answer. It is marked as written for this course.
2. Read line 1 of the English page, then line 1 of the back-translation. Write ok or wrong.
3. Continue to line 9. Look for reversed meaning, additions, translated names and strange terms.
4. For line 8, compare with `node heronbill.mjs help` in your copy.
5. Answer the last question about what a back-translation proves.
6. Press Check.

**Check your work:** use the Check it card after this one. It knows which lines carry planted mistakes. It cannot find mistakes you might add in your own translation, and it is no substitute for a speaker.

**What you should see:** (1) Nine lines in two languages. (2) and (3) Lines 3 to 8 are wrong: a changed meaning, a translated name, or a term that no speaker would use. (4) The command is `remind --dry-run`. (5) The answer is no. (6) "10 of 10 right". An empty card says "0 of 10 right".

A repaired version of the wrong lines, with meanings:

```
3  O Heronbill não envia nada sozinho: é você quem executa o comando.
   (Heronbill sends nothing by itself: you are the one who runs the command.)
4  O comando ignora as contas vencidas.
   (The command skips overdue bills.)
5  Abra o arquivo settings.txt e defina REMIND_DAYS=3.
   (Open the file settings.txt and set REMIND_DAYS=3.)
6  Os clientes recebem um lembrete quando faltam três dias ou menos para o vencimento da conta.
   (Customers get a reminder when three days or less remain before the bill is due.)
7  Para ver quem receberia um lembrete, faça um teste sem envio:
   (To see who would get a reminder, do a test without sending:)
8  node heronbill.mjs remind --dry-run
```

## 4 · On your own work

Give it twenty-five minutes.

- Take five sentences of your own page. Translate them with the tool you have, using the brief above.
- Ask for the back-translation in a new conversation, with the second request above.
- Compare names, numbers, "not", "before" and "after".
- Ask one speaker to read the translation itself. Say plainly if you could not find one, and do not publish it as checked.

## 5 · Check yourself

1. What is a back-translation? **The translation turned into the source language again.**
2. Why does fluent text need checking? **It can say the wrong thing smoothly.**
3. Name two kinds of fault. **Reversed meaning and translated names.**
4. What can a back-translation hide? **Stiff, rude or unnatural wording.**
5. Who should read the translation itself? **Someone who speaks the language.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write who checks each language, by name, and what happens to a text nobody has checked. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [14.6](../m14-writing-with-ai/14-6-what-not-to-hand-over.md) covers what not to give to an AI service.

The saved answer was written for this course, with mistakes planted on purpose. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You ask a friend to tell your neighbour: water the plants on Tuesday, but not the cactus. Later you ask what your friend said. Water the plants and the cactus. It sounded fine at the time. Only hearing it back showed the problem.

That is a back translation. You turn the translated text into English again and hold it against the original.

Here is a line about our billing program. The English says, it sends nothing by itself, you run the command. A saved AI answer, written for this course, puts it into Portuguese that reads beautifully. Turned back into English, it says, the reminders are sent automatically every day. Fluent, confident, and the opposite of the truth. A shop that trusted it would wait for emails that never go out.

What goes wrong in such translations? A not disappears, or before becomes after. A detail is added that nobody said. A setting name or a command gets translated, so it no longer works. A phrase is copied piece by piece, so dry run turns into something like a dry race.

You can catch those without knowing the language, if you have a back translation. Compare the names, the numbers, the nots and the befores.

But a back translation can also lie in your favour. A sentence that is stiff, or rude, or odd in Portuguese can come back as perfectly ordinary English. A tool may even mend the fault on the way back. So the back translation is a net with wide holes. A person who speaks the language has to read the text itself.

Help that person, and the AI. Say who the reader is. Give the glossary and the list of things to keep. Ask the tool to add no facts, and to ask when a sentence has two readings. Then ask for the back translation in a new conversation, so that it cannot peek at your English.

And when you cannot find a speaker, say so. A page that says it was translated by a machine and not yet checked is honest. A page that silently pretends otherwise is not.

So take five sentences of your own, translate them, translate them back, and see what moved.

</details>
