# Final project · The documents of something you own

In the lessons you repaired documents that were poor on purpose, for a tool that is not yours. Now write the set for something of your own: a product, a script, a spreadsheet others use, a club's sign-up page. You finish with pages that a stranger has used, and with a small pipeline that carries one change to an approved page.

**Time:** nine to eleven hours for the eleven parts, in several sittings, and a review at the end.

## Choose the thing

Pick something you own or have permission to write about, that somebody else will use, and that you can change. It needs one screen or one command, and one change you want to make or have made. Small is better: a tool with three commands is enough.

Put all the pages in one folder, for example `docs/`. Leave out real keys, passwords and personal data. If the thing belongs to a club or an employer, ask before you publish anything.

## The parts

| Part | What you write | Time | Tool | Lessons |
|---|---|---|---|---|
| 1 | Facts and sources: what you tried, asked and read | 30 min | [Log of facts and sources](../kit/fact-log.md) | [4.1](../modules/m04-finding-the-facts/4-1-try-it-yourself-first.md), [4.6](../modules/m04-finding-the-facts/4-6-a-log-of-facts-and-sources.md) |
| 2 | Requirements and a spec for one change | 1 h 45 min | [Requirement list](../kit/requirement-list.md), [Spec template](../kit/spec-template.md) | [5.2](../modules/m05-requirements/5-2-from-a-wish-to-a-requirement.md), [5.6](../modules/m05-requirements/5-6-acceptance-checks-anyone-can-run.md), [6.2](../modules/m06-specs-and-design-documents/6-2-the-technical-spec-problem-approach-limits.md) |
| 3 | README and quick start | 1 h | [README and decision templates](../kit/developer-templates.md), [Guide templates](../kit/guide-templates.md) | [7.1](../modules/m07-guides-and-tutorials/7-1-the-quick-start.md), [10.1](../modules/m10-developer-documents/10-1-the-readme-as-a-front-door.md) |
| 4 | One how-to guide | 45 min | [Guide templates](../kit/guide-templates.md) | [7.2](../modules/m07-guides-and-tutorials/7-2-the-how-to-guide.md), [7.4](../modules/m07-guides-and-tutorials/7-4-steps-that-work.md) |
| 5 | API or command reference | 1 h 15 min | [API page set](../kit/api-page-set.md) | [11.4](../modules/m11-api-documents/11-4-describing-one-endpoint.md), [11.5](../modules/m11-api-documents/11-5-parameters-limits-and-defaults.md) |
| 6 | Troubleshooting page | 45 min | [Troubleshooting template](../kit/troubleshooting-template.md) | [8.2](../modules/m08-help-and-troubleshooting/8-2-from-symptom-to-fix.md), [8.3](../modules/m08-help-and-troubleshooting/8-3-the-page-behind-an-error-message.md) |
| 7 | The words of one screen or one command | 45 min | [Interface word list](../kit/word-list.md) | [9.2](../modules/m09-ux-writing/9-2-buttons-and-labels-that-say-what-happens.md), [9.4](../modules/m09-ux-writing/9-4-error-messages-that-help-people-recover.md) |
| 8 | A release note for the change | 30 min | [Release note template](../kit/release-note-template.md) | [15.1](../modules/m15-announce-and-explain/15-1-release-notes-people-read.md) |
| 9 | One page in a second language, or a glossary | 45 min | [Translation glossary](../kit/translation-glossary.md) | [17.3](../modules/m17-localization/17-3-a-glossary-and-what-never-gets-translated.md), [17.6](../modules/m17-localization/17-6-ai-translation-checked-by-someone-who-speaks-the-language.md) |
| 10 | A reader test, and the fixes | 1 h | [Guide templates](../kit/guide-templates.md), the observation sheet | [7.6](../modules/m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md) |
| 11 | A small pipeline, run once | 1 h | [Pipeline plan and safety rules](../kit/pipeline-plan.md) | [18.1](../modules/m18-a-documentation-pipeline-with-ai/18-1-the-whole-pipeline-on-one-page.md), [18.5](../modules/m18-a-documentation-pipeline-with-ai/18-5-from-a-release-to-a-list-of-pages-to-change.md), [18.7](../modules/m18-a-documentation-pipeline-with-ai/18-7-ai-drafts-a-person-approves.md) |

For part 5, a thing without an API or commands still has a reference: list its fields or columns, the values each one accepts, and what happens with a wrong one.

For part 9, translate a page only if you can judge the result yourself, or have somebody who speaks the language to check it. Otherwise write a glossary of ten terms: each term, what it means, and whether a translator should translate it.

You may let an AI tool draft any part. Write the [AI writing brief](../kit/ai-writing-brief.md) first, and check every claim against the product. You are responsible for the page.

## The reader test

Choose a person who has not used the thing. Give them the README and one task, and stay silent, as in Lesson [7.6](../modules/m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md). Fill the observation sheet. Change what stopped them, and keep the sheet with your pages.

## The pipeline

Use what you planned in [Module 18](../modules/m18-a-documentation-pipeline-with-ai/README.md). Take the change from part 2 through these stages:

1. The release note or the change list is the source.
2. A list says which pages have to change.
3. A draft is made for each, by you or by an AI tool.
4. A person reads each draft against the product and approves or returns it.
5. The approved page is saved in your folder, with the date and the name of the approver.

A plan that you follow by hand counts. Automate only what you have done by hand once.

## Review

Ask another person, or yourself a day later.

| Part | The reviewer looks for | How they check |
|---|---|---|
| Facts | a source for each claim | pick three claims and follow them |
| Requirements and spec | one of must, should, may, a test for each, what is out of scope | try one test as written |
| README and quick start | what it is, for whom, a first result | follow the quick start on a clean copy |
| How-to guide | goal in the title, steps, a way to see that it worked | follow it |
| Reference | every command, endpoint or field, its values, defaults, errors | compare with the program's own help or definition, or with the screen |
| Troubleshooting | symptom as the title, causes, fixes | cause one of the problems and follow the page |
| Screen or command words | buttons and messages that say what happens and what to do | compare the words with the screen |
| Release note | what changed, who notices, what to do | ask what they would have to do |
| Second language or glossary | terms used the same way everywhere | a speaker reads it, or compare the terms with the pages |

`node ~/technical-writing-course/practice/check.mjs links <your folder>` looks for links between your pages that lead nowhere. It cannot tell whether a page is true.

## Done when

- [ ] The folder holds a page or list for each of parts 1 to 9, and a short list says which file belongs to which part.
- [ ] Another person has followed the quick start on a clean copy and reached the result it names. The date is noted.
- [ ] Each command or action in the pages works as written, tried on a clean copy.
- [ ] The filled observation sheet is in the folder, and a line under it names one change that was made because of it.
- [ ] One change has a release note, a list of pages it touched, and an approval with a name and a date.
- [ ] No real key, password or personal detail is in any page.
- [ ] Every section of the [writing record](../kit/writing-record.md) has at least one line marked decided, guess (?) or open.

## What no check can tell you

The pages can pass each row and still miss the question your readers have. Look again after a month: what did people ask you that the pages should have answered?
