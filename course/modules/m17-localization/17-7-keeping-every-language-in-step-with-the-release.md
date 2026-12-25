# Lesson 17.7 · Keeping every language in step with the release

**Covers:** how a translation shows which version it follows; what to do at each release; what to do when a translation cannot be updated in time. **Does not cover:** release notes (Lesson [15.1](../m15-announce-and-explain/15-1-release-notes-people-read.md)), or finding old pages in general (Lesson [16.6](../m16-found-and-still-right/16-6-updating-and-retiring-old-pages.md)).

## 1 · The idea

At a railway station, two boards show the same trains, one in the local language and one in English. A platform changes. Only the first board is updated. The visitor who trusts the second one runs to the wrong train.

A translated page is the second board. This is the Portuguese page about reminders, `docs/pt-BR/reminders.md`, below its title:

```
<!-- translated from reminders.md at version 1.3 -->

Os lembretes vêm desligados. Para ligar, abra o arquivo `settings.txt` e defina
`REMINDER_DELAY=3`. Reinicie o Heronbill.

Os clientes recebem um e-mail três dias antes do vencimento da conta.
```

In English: reminders are off; to turn them on, open `settings.txt`, set `REMINDER_DELAY=3` and restart Heronbill; customers get an email three days before the bill is due.

Three things are wrong at version 1.4. The setting is now `REMIND_DAYS`, and the old name is ignored. The restart is not needed, because the commands read the file each time. And the last sentence suggests that emails go out by themselves. They do not. Somebody has to run `remind`.

The line at the top is what saves you: a **source version stamp**, a note that records which version of the original the translation follows. Anybody can compare it with the current version and see that 1.3 is behind 1.4.

A routine for each release:

1. Read the change list, `sources/changes-1.4.md`, and mark each change that a reader can notice.
2. Change the English page first. It is the source.
3. For each language, find the stamp. Update the sentences that correspond to the changed ones.
4. Ask a speaker to read the changed sentences.
5. Move the stamp to the new version. Only now.

When there is no time for step 4, do not leave a wrong page. Put a short notice at the top, in both languages, or take the page down and link the English one:

```
Esta página descreve a versão 1.3. Veja a página em inglês para a versão 1.4.
(This page describes version 1.3. See the English page for version 1.4.)
```

## 2 · Why it matters

- **An old translation is trusted like a new page.** Nothing on it looks old.
- **The reader who needs the translation is the one least able to check the English.**
- **Version 1.4 already broke somebody.** S-18 says reminders stopped after the update, because the old name was ignored.
- **The stamp makes the gap countable.** You can list every page whose stamp is behind.

## 3 · Try it

About twenty minutes. You repair the Portuguese page. You need no Portuguese: the card holds each sentence with its meaning, under "What you work from".

1. Open the Check it card after this one. Read the old page and the English meaning of it.
2. In your copy, set `REMIND_DAYS=3` and run `node heronbill.mjs remind --dry-run` to see what is true.
3. Remove the restart and the sentence that suggests sending by itself.
4. Build the new page from the sentences: what starts it, the setting, the command, the limits.
5. Put the two commands in code blocks.
6. Change the stamp to 1.4, last of all. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 17.7`. It writes the same text to `~/writing-practice/17-7.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 17.7 ~/writing-practice/17-7.md`. To try the commands on a fresh copy, run `node ~/technical-writing-course/practice/check.mjs run ~/writing-practice/17-7.md`. It cannot tell whether your Portuguese is natural, so a speaker still reads it.

**What you should see:** (1) Three problems: old name, restart, sending by itself. (2) "reminders on, 3 days", one bill skipped and two that would be reminded. (3) to (6) "9 of 9 points pass". The old page passes two: the title and short sentences.

## 4 · On your own work

Give it fifteen minutes.

- List your translated pages. For each, write the version it follows. Write "unknown" where there is no stamp.
- Add a stamp to one page, after reading it against the source.
- Add one line to your release steps: "check the stamps".
- Do not move a stamp on a page you have not read.

## 5 · Check yourself

1. What is a source version stamp? **A note saying which version of the original a translation follows.**
2. Which page changes first at a release? **The source, here the English one.**
3. When do you move the stamp? **After the changed sentences are updated and read.**
4. What if there is no time for a translation? **Add a notice, or remove the page and link the English one.**
5. Why was the old Portuguese page harmful beyond its old name? **It suggested that reminders go out by themselves.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write what happens at a release when a translation is late. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Lesson [5.7](../m05-requirements/5-7-keeping-requirements-in-step-with-the-product.md) does the same for requirements.

The stamp and the routine are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

At a station there are two boards with the same trains, one in the local language and one in English. A platform changes. Somebody updates the first board. The visitor who reads the second one runs to the wrong train, and nothing on it told them it was old.

A translated page is that second board.

At our framing shop there is a Portuguese page about reminders. In English it says, open the settings file, set reminder delay to three, restart Heronbill, and customers get an email three days before the bill is due.

Three things are wrong. In version one point four the setting is called remind days, and the old name is ignored. No restart is needed for the commands. And the last sentence sounds as if emails go out on their own. They do not. A person has to run the remind command. A shop that believes this page waits, and customers never hear anything.

What saves you is one line at the top. Translated from the reminders page at version one point three. We call it a source version stamp. Anybody can see it is behind, without reading a word of Portuguese.

So make it a routine. At each release, read the list of changes and mark the ones a reader can notice. Change the English page first. Then, for each language, update the matching sentences, have a speaker read them, and only then move the stamp.

Do not move the stamp first, and do not move it because you changed one word. Then the stamp lies, and it is worse than having none.

And if the speaker is away and the release is today? Do not leave a wrong page up. Put a notice at the top, in both languages, saying which version it describes and where the current one is. Or take it down and link the English page. A reader can work with an honest gap. They cannot work with a confident wrong answer.

Now your own project. List your translated pages and the version each one follows. Write unknown where there is no stamp. Add one line to your release steps that says, check the stamps. That line is small, and it is the one that stops a second board from drifting away from the first.

</details>
