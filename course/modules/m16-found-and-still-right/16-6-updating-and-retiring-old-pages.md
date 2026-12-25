# Lesson 16.6 · Updating and retiring old pages

**Covers:** an owner and a date of the last check; updating, redirecting or archiving a page; a note on a page that is out of date, shown on a translation. **Does not cover:** page versions for each release (Lesson [13.7](../m13-documents-next-to-the-code/13-7-versions-of-the-product-versions-of-the-page.md)), or keeping languages in step (Lesson [17.7](../m17-localization/17-7-keeping-every-language-in-step-with-the-release.md)).

## 1 · The idea

An old paper map in a car still shows the road. It does not show that the bridge is closed. The map looks as sure as ever.

A page looks sure too. Nothing on it says that it stopped being true.

Heronbill has a Portuguese page about reminders, translated at version 1.3. It says to set `REMINDER_DELAY=3` and restart. Since 1.4 that name is ignored, so a Portuguese reader who follows the page gets no reminders.

Every page needs two facts written on it, or in your list of pages:

- **An owner:** one person who answers for it.
- **A date of the last check:** the day somebody tried it against the product. It is not the date of the last typo fix.

When a page fails its check, choose one of three:

1. **Update it.** The topic is wanted and the page can be made right.
2. **Redirect it.** Another page now answers the same question. A **redirect** sends people from the old address to the new one. A permanent one is HTTP status 301 or 308. Old bookmarks keep working.
3. **Archive it.** The page is about something that is gone or past. Keep it, with a note at the top that says so and names the current page. Deleting it breaks links and removes history, so ask its owner first.

While you work on it, **warn now**. A note takes a few minutes, and a new translation takes longer:

```markdown
**Atenção:** esta página está desatualizada. Foi traduzida da versão 1.3.
Desde a versão 1.4, o nome `REMINDER_DELAY` é ignorado; use `REMIND_DAYS`.

Página atual, em inglês: [lembretes de pagamento](../reminders.md).
Responsável: Marta. Última verificação: 2027-03-10.
```

(The owner name is an example, not a person in the case.) The note is in the reader's language. It says what is wrong, what to use instead and where the right page is.

One catch: the note links to `docs/reminders.md`, the English page as you found it. That page speaks of "the delay variable" and never gives its name. So the note itself must say `REMIND_DAYS`; the link alone would only move the problem. Publish the note now, and repair the English page next (Lesson [7.2](../m07-guides-and-tutorials/7-2-the-how-to-guide.md)). Its address stays the same, so the link in the note stays right.

## 2 · Why it matters

- **A wrong page is worse than none.** A reader trusts it and acts on it.
- **Without an owner, everybody assumes.** Each person thinks another one checked.
- **A date lets the reader judge.** "Checked before version 1.4" is a warning in itself.
- **Redirects keep old links alive.** Posts and emails you sent still point there.

## 3 · Try it

About fifteen minutes. You put a note on the Portuguese page.

1. Open the Check it card after this one. Copy the practice tool and read `docs/pt-BR/reminders.md` in your copy.
2. Prove the fault: set `REMINDER_DELAY=3` in `settings.txt` instead of the `REMIND_DAYS` line and run `node heronbill.mjs remind --dry-run`.
3. At the top, under the title, write in Portuguese that the page is out of date, and from which version.
4. Say which name is ignored and which to use. In the old text below, change the instruction to the new name. Correct the last line too: emails go out only when somebody runs `remind`.
5. Link to the current English page as `../reminders.md`, with a link text that says where it leads. The page is poor today, but this is the address where the repaired one will be.
6. Add the owner and the date of the last check, using 2027-03-10. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 16.6`. It writes the same text to `~/writing-practice/16-6.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 16.6 ~/writing-practice/16-6.md`. It looks for the warning, both names, the link, the owner and the date. It cannot judge your Portuguese. Ask a person who speaks it.

**What you should see:** (1) The page names the old setting. Before you start, three of the eleven points pass: the title, the link rule and short sentences. (2) A warning and "reminders off". (3) to (6) The points pass as you add the lines.

## 4 · On your own work

List five pages you wrote. Give it twenty-five minutes.

- Next to each, write the owner and the date it was last tried. Write "never" where that is true.
- Pick one that is wrong. Choose update, redirect or archive, and say why.
- Add a note today, even if the repair comes later.
- Delete nothing without the owner's agreement.

Put the next check in a calendar, or tie it to each release.

## 5 · Check yourself

1. What does the date of the last check mean? **The day somebody tried the page against the product.**
2. When do you redirect? **When another page answers the same question.**
3. What does an archive note say? **That the page is out of date, and where the current one is.**
4. Why warn before the full update? **Readers act on the page today.**
5. What happens with the old setting name since 1.4? **It is ignored.**

## 6 · Writing note

In section 16 of your [writing record](../../kit/writing-record.md), write the owner of your pages and when they are checked. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- RFC 9110, HTTP Semantics, defines status codes 301 and 308. How you set up a redirect depends on your web host.

The three choices and the two facts on each page are a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

An old paper map in the car still shows the road. It does not show that the bridge is closed, and it looks as sure as it did on the first day.

Pages look sure too. Nothing on a page tells you that it has stopped being true.

Our billing program, Heronbill, has a Portuguese page about reminders, translated for version one point three. It says to set the old setting and restart. Since version one point four that name is ignored. A reader who follows the page gets no reminders.

Each page needs an owner, one person who answers for it, and a date of the last check, which is the day somebody tried it against the product.

When a page fails the check, you have three choices. Update it, if the topic is wanted. Redirect it, if another page now answers the same question, so that old bookmarks still arrive. Or archive it, keeping it with a note at the top that says it is old and names the current page. Do not delete it without asking.

And while you work, warn now. A note takes a few minutes. A new translation takes longer. Write it in the language of the reader who will see it. Say that the page is out of date, which name is ignored and which one to use, and where the current page is.

There is a trap. Our note points to the English page, and that page is unclear too. It never gives the name of the setting. A link alone would only move the problem. So put the name in the note itself, publish it today, and repair the English page next.

Why not fix it quietly later? Because a wrong page is worse than none. A reader trusts it and acts on it today. And a redirect or a kept page matters too, since the posts and emails you sent still point at the old address.

Now write the note yourself. Prove the fault by trying the old name, then put the warning, the link, the owner and the date at the top. After that, list five pages of your own, write beside each when it was last tried, and be honest where the answer is never.

</details>
