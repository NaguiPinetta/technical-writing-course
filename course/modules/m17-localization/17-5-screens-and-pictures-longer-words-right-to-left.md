# Lesson 17.5 · Screens and pictures: longer words, right to left

**Covers:** room for text that grows; why words do not belong inside pictures; how to declare the language and direction of right-to-left text. **Does not cover:** designing screens in general (see the [design course](https://naguipinetta.github.io/design-course/)), or alt text (Lesson [12.4](../m12-pictures-and-demos/12-4-alt-text-and-accessible-pages.md)).

## 1 · The idea

You pack a suitcase for winter with the list you used in summer. Same number of items, and the lid no longer closes. A thick jumper is still one jumper.

Translated text is like that: the same meaning takes a different amount of room. Heronbill has no screen, but suppose somebody builds one for Ines. Count the characters:

| English | Portuguese | Characters |
|---|---|---|
| Paid | Paga | 4 and 4 |
| Save | Salvar | 4 and 6 |
| Settings | Configurações | 8 and 13 |
| Due date | Data de vencimento | 8 and 18 |

A column drawn for "Due date" cuts "Data de vencimento" in the middle. Short labels tend to grow the most in proportion, and other languages grow or shrink differently. So do not reserve a fixed number of pixels for a word. Let buttons and columns grow, or wrap onto a second line.

A picture with words drawn into it is worse: the words cannot grow, cannot be searched and cannot be translated without redrawing. Keep words as **live text**, text the browser can select, and place it over or beside the picture.

Some languages, Arabic among them, are written from right to left. One short sentence:

> يُرسَل تذكير واحد لكل فاتورة.
>
> Meaning: One reminder is sent for each bill.

In a web page, you tell the browser both things:

```html
<p lang="ar" dir="rtl">يُرسَل تذكير واحد لكل فاتورة.</p>
```

`lang` names the language, so that a screen reader can choose the right voice and the browser a suitable font. `dir="rtl"` sets the direction: the line starts on the right, and punctuation lands at the correct end. The two answer different questions, and one does not set the other. A Portuguese part of an English page needs `lang="pt-BR"` and no `dir`: a page runs left to right unless you say otherwise.

Right-to-left pages often contain left-to-right pieces: a command, a bill number, `REMIND_DAYS`. Mark such a piece with `dir="ltr"`, so that its characters keep their order. Layout mirrors too: a "next" arrow points the other way, and a menu on the left usually moves to the right. A logo does not mirror.

## 2 · Why it matters

- **Cut words change the meaning.** A button for "Marcar como paga" (Mark as paid) that shows only "Marcar como p" does not say what it does.
- **Screen readers rely on `lang`.** WCAG 2.2 asks for it in criterion 3.1.1 (Language of Page) and, for parts in another language, 3.1.2 (Language of Parts).
- **Words in pictures stay English.** They also cannot be resized. WCAG 2.2 criterion 1.4.5 (Images of Text) asks for real text where it can do the job.
- **Direction errors are hard to see if you do not read the script.** The sentence may look plausible to you with its full stop at the wrong end.

## 3 · Try it

About fifteen minutes. You write notes for whoever builds a screen for the shop.

1. Open the Check it card after this one. The Arabic sentence is in the starting text and under "What you work from".
2. Make a table with the columns English, Portuguese and Characters for "Due date" and "Send reminder". Count with spaces.
3. Write one sentence about words in pictures.
4. Write what the Arabic sentence means in English.
5. In the code block, add the two attributes to the paragraph.
6. Press Check. Then save the block as `arabic.html` in a folder of your own, add `<meta charset="utf-8">` above it, and open it in a browser. Remove `dir` and open it again.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 17.5`. It writes the same text to `~/writing-practice/17-5.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 17.5 ~/writing-practice/17-5.md`. It checks the attributes, the count and that the sentence is unchanged. It does not draw the page, so look at it in a browser.

**What you should see:** (1) The sentence. (2) 18 characters for "Data de vencimento", 15 for "Enviar lembrete". (3) to (5) "8 of 8 points pass". The starting text passes two: the title and the unchanged sentence. (6) With `dir`, the line sits at the right and ends on the left with its full stop. Without it, the line sits at the left and the full stop jumps to the right.

## 4 · On your own work

Give it twenty minutes.

- Double the length of three labels in your screen, for a test. See what breaks.
- Find one picture that contains words. Plan how to put the words outside it.
- Check that your page declares `lang` at the top.
- Do not publish text in a language nobody on your team can check.

## 5 · Check yourself

1. Why do you not fix the width of a button for one word? **The same word in another language may be longer.**
2. What does `dir="rtl"` set? **The direction of the text.**
3. What does `lang` set, and who uses it? **The language; screen readers and browsers.**
4. How do you keep a command readable inside Arabic text? **Mark it with `dir="ltr"`.**
5. Why keep words out of pictures? **They cannot grow, be searched or be translated without redrawing.**

## 6 · Writing note

In section 17 of your [writing record](../../kit/writing-record.md), write one place in your screens where a longer word would break. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- WCAG 2.2: 1.4.5 Images of Text, 3.1.1 Language of Page, 3.1.2 Language of Parts.
- The `lang` and `dir` attributes are part of HTML.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You pack your suitcase for a winter trip with the list from last summer. Same number of things. The lid will not close. A warm jumper is still one jumper, but it takes more room.

Translated words are like that. The English label due date has eight characters. In Brazilian Portuguese it is data de vencimento, with eighteen. Settings grows from eight to thirteen. If somebody draws a column for the English word, the Portuguese one is cut in the middle, and a half word tells the reader nothing.

So let buttons and columns grow, or let text wrap. And keep words out of pictures. Words drawn into an image cannot grow, cannot be searched, and stay English until somebody redraws the whole thing.

Now right to left. Arabic is written from the right. Our one Arabic sentence means, one reminder is sent for each bill. In a web page you say two things about it. You say what language it is, with the lang attribute set to a, r. And you say which way it runs, with the dir attribute set to r, t, l.

Those are two different questions. The language tells a screen reader which voice to use. The direction tells the browser where the line starts and at which end the full stop belongs. Setting one does not set the other.

If you cannot read the script, a broken line looks fine to you. Try it. Open the sentence in a browser with the direction, and then without it. Without, the line hugs the left and the full stop lands at the wrong end. You only know because you compared.

Inside a right to left page there are often left to right pieces, such as a command or the name of a setting. Mark those as left to right, so their characters do not get reordered. The layout mirrors as well. A next arrow points the other way. A logo does not turn around.

For your own screens, try this today. Make three labels twice as long and look at what breaks. Find one picture with words in it. And check that your pages say what language they are in. And if nobody on your team reads a language, do not publish it without somebody who does.

</details>
