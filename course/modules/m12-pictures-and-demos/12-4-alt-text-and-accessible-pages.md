# Lesson 12.4 · Alt text and accessible pages

**Covers:** writing alt text for pictures; headings that carry structure and meaning; link texts; four WCAG 2.2 success criteria. **Does not cover:** headings for scanning (Lesson [3.3](../m03-structure/3-3-headings-people-can-scan.md)), links in general (Lesson [3.5](../m03-structure/3-5-links-and-references.md)) or right-to-left pages (Lesson [17.5](../m17-localization/17-5-screens-and-pictures-longer-words-right-to-left.md)).

## 1 · The idea

You are reading a page to a friend over the phone. You reach a picture. You do not say "picture". You say what matters in it: "it shows the list, and the second button is the one". You do not read "click here" either; you say where the link goes.

Some readers use a **screen reader**, software that reads a page aloud or shows it in braille. A page is **accessible** when such a reader, and others with different needs, can get the same facts and do the same things.

**Alt text** is the text that stands in for a picture. In Markdown it sits between the square brackets:

```markdown
![screenshot](images/run.png)
```

Heard aloud, this says that there is a screenshot. Compare:

```markdown
![Trial run with 3 days: B-105 and B-106 would be reminded,
B-104 is skipped, no address](images/run.png)
```

(Terminal output is better as text, as in Lesson [12.2](12-2-screenshots-that-stay-useful.md). Here it stays a picture, so that you can practise on it.)

Ask what the reader would miss without the picture, and write that. Do not start with "Image of"; the software already says it is an image. A picture that is only decoration gets empty brackets, so that it is passed over.

The Web Content Accessibility Guidelines, WCAG, are a standard from the W3C. Four criteria of version 2.2 touch this page:

| Criterion | What it asks, in short |
|---|---|
| 1.1.1 Non-text Content (level A) | pictures and other non-text content have a text that serves the same purpose |
| 1.3.1 Info and Relationships (level A) | structure that is seen, such as a heading or a table, is also there in the markup |
| 2.4.4 Link Purpose (In Context) (level A) | the reader can tell where a link goes, from its text or what is around it |
| 2.4.6 Headings and Labels (level AA) | headings and labels describe the topic or purpose |

For Markdown this means: real headings with `#`, not bold lines that look like headings; levels without gaps (a good habit that helps meet 1.3.1); headings such as "Who the trial run would remind" rather than "Details"; and link texts that name the page. A link that says "here" can pass 2.4.4 if its sentence explains it, but a named link is clearer in a list of links.

A diagram with many parts needs more than a line. Give a short alt text and put the same facts in the text of the page.

## 2 · Why it matters

- **A reader who cannot see the picture loses the fact in it.**
- **Headings are how some people move through a page.** A screen reader can list them; "Details" three times is no list.
- **The same repairs help others**: a picture that fails to load, a reader on a slow connection, a search.
- **Some organisations are required to meet WCAG.** Which level applies to you is a question for someone who knows your case.

## 3 · Try it

About fifteen minutes. You repair a small page.

1. Open the Check it card after this one. Read the descriptions of the two pictures above the box.
2. Add one title with `#` and set the other headings one level below it. Rename "Reminders" and "Trial run" so that each says what follows.
3. Write alt text for each picture: what the reader needs from it.
4. Change the link "here" to the name of what it leads to.
5. Read the page aloud, saying the alt texts where the pictures are. Press Check.

If you prefer your own editor, run `node ~/technical-writing-course/practice/start.mjs 12.4`. It writes the same text to `~/writing-practice/12-4.md`.

**Check your work:** use the Check it card after this one, or run `node ~/technical-writing-course/practice/check.mjs 12.4 ~/writing-practice/12-4.md`. It checks form and a few facts. A passing page is not proof that it meets WCAG, and it cannot say whether your alt text serves the same purpose as the picture.

**What you should see:** (1) Two descriptions. (2) to (4) Before you start, none of the six points passes. (5) "6 of 6 points pass".

## 4 · On your own work

Take your README or one page with a picture. Allow twenty minutes.

- Replace each picture with its alt text in your head and read the page. Note what is lost.
- Fix one heading that could stand on any page.
- List the link texts alone and fix the ones that say nothing.

For a full accessibility review, ask somebody who does that work, and people who use a screen reader.

## 5 · Check yourself

1. What does alt text do? **It stands in for the picture and serves the same purpose.**
2. What is criterion 1.1.1 called? **Non-text Content.**
3. What does 1.3.1 ask of a heading? **That it is a heading in the markup, not only in looks.**
4. What gets empty alt text? **A picture that is only decoration.**

## 6 · Writing note

In section 12 of your [writing record](../../kit/writing-record.md), write who on your project checks alt text, headings and links, and when. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- Web Content Accessibility Guidelines (WCAG) 2.2, a W3C Recommendation: success criteria 1.1.1 Non-text Content, 1.3.1 Info and Relationships, 2.4.4 Link Purpose (In Context) and 2.4.6 Headings and Labels.

All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

You are reading a page to a friend on the phone, because they are driving. You come to a picture. You would never just say picture. You say, it shows the list of bills, and the button you want is at the end of the row. You come to a link that says click here. You do not read that out either. You tell them where it goes.

Some readers use a screen reader, software that speaks the page or shows it in braille. A page that works for them gives the same facts without the looks.

The words that stand in for a picture are called alt text. On a Heronbill page, one picture has the alt text screenshot. Heard aloud, that tells you a screenshot exists and nothing more. Write instead what the reader needs. In the trial run, two bills would be reminded and one is skipped because there is no address.

Do not begin with image of. The software already says that it is an image. And if a picture is decoration and nothing else, leave its text empty so that it is passed over.

There is a standard for this, the Web Content Accessibility Guidelines. Four of its points matter here. Non text content needs a text alternative. Structure that you can see, such as a heading, must also be real structure in the file. The purpose of a link should be clear. And headings and labels should describe what they are about.

So use real headings, not bold lines. Give them names that say what follows, because some people jump from heading to heading to find their place. Name the page a link leads to.

A checker can pass and the page can still be hard to use. A program can see that a text exists. It cannot see whether it says what the picture said. Read the page aloud, and if you can, ask somebody who uses a screen reader.

Now repair the small page with its two pictures and one link. Then read your own project's front page as if over the phone, and notice where you would have to explain something that is only visible.

</details>
