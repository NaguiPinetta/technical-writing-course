# Lesson 16.4 · Measuring whether a page helps

**Covers:** two signals you may already have, page feedback and searches without a result; computing shares; what small numbers cannot tell. **Does not cover:** changing the feedback question (Lesson [16.5](16-5-feedback-on-the-page.md)), testing words with people (Lesson [9.9](../m09-ux-writing/9-9-testing-words-with-real-users.md)), or watching someone follow a guide (Lesson [7.6](../m07-guides-and-tutorials/7-6-watching-someone-follow-your-guide.md)).

## 1 · The idea

A café has a box for comment cards. Three cards this month say the soup was cold. That is worth a look at the soup. It does not say how many people liked it and wrote nothing.

A **signal** is a number or remark that hints at how a page works for readers. It is not a measurement of the whole truth.

Heronbill has two. The first is `sources/page-feedback.csv`, the answers to "Did this page help?" in February. Compute the share of yes answers with a command, from the folder of your copy:

```
$ awk -F, 'NR>1 && $2+$3 {printf "%s: %d of %d = %.1f%%\n", $1, $2, $2+$3, 100*$2/($2+$3)}' sources/page-feedback.csv
README.md: 6 of 15 = 40.0%
reminders.md: 3 of 31 = 9.7%
api.md: 2 of 16 = 12.5%
faq.md: 1 of 12 = 8.3%
errors.md: 4 of 21 = 19.0%
release-notes.md: 1 of 9 = 11.1%
```

The second is searches that found no page:

```
$ awk -F, 'NR>1 {t+=$2; if ($3=="no") n+=$2} END {printf "%d of %d = %.1f%%\n", n, t, 100*n/t}' sources/search-terms.csv
109 of 183 = 59.6%
```

Now read them with care.

- **Write the two numbers, not only the percentage.** "1 of 9" shows how thin it is; "11.1%" hides it.
- **One answer moves a small share a lot.** If one reader of the release notes had said yes instead of no, the share would be 2 of 9, or 22.2%. So 11.1% against 12.5% for the API page is no difference you can act on.
- **The people who answer are not all readers.** Those who are stuck or annoyed may answer more often. You do not know.
- **A number names no cause.** The comment does more. For the reminders page it is "Which variable?".

So use the numbers to choose where to look, and the comments to decide what to change. 3 of 31 is low enough, with that comment, to open the page today.

A change can be followed by a better share for other reasons: a new release, fewer readers, one unusual week. Say "the share went from here to there", not "my rewrite caused it".

## 2 · Why it matters

- **It sets the order of work.** You cannot repair every page first.
- **It stops false wins.** A share that doubled from 1 of 9 to 2 of 9 is one person.
- **It finds missing pages.** A search with no result points at a page that is not there.
- **It keeps reports honest.** Counts can be checked by the next person with the same command.

## 3 · Try it

About fifteen minutes. You compute and judge the numbers.

1. Open the Check it card after this one. Copy the practice tool and go into its folder.
2. Run both commands from section 1. Compare them with the file.
3. Find how many answers the reminders page has, and its share of yes.
4. Find how many searches there were, how many found no page, and their share.
5. Work out the share for the release notes if one of its no answers had been a yes.
6. Decide whether the API page is clearly better than the release notes. Write each answer on its line. Press Check.

**Check your work:** use the Check it card after this one. It compares your numbers with the files. It cannot tell whether you read them well.

**What you should see:** (1) and (2) The same lines as in section 1. The row with 0 and 0 is left out, because a share of nothing has no meaning; its comment still counts. (3) 31 answers, 9.7 percent. (4) 183, 109 and 59.6 percent. (5) 22.2 percent. (6) No.

## 4 · On your own work

Find one signal you already collect: feedback, searches, support questions. Give it twenty minutes.

- Write each number as "n of m".
- Say what one more answer would do to it.
- Pick one page to open, and give the reason in one sentence.
- Do not add tracking to get more numbers. If you collect anything about people, find out first what you may collect.

If you have no signal at all, ask two people to use one page and watch.

## 5 · Check yourself

1. What is a signal? **A number or remark that hints at how a page works.**
2. Why write "1 of 9"? **It shows how few answers there are.**
3. What does a low share tell you about the cause? **Nothing by itself.**
4. Why leave out the row with no votes in the shares? **There is nothing to divide.**
5. May you say your rewrite caused a better share? **Not from two numbers alone.**

## 6 · Writing note

In section 16 of your [writing record](../../kit/writing-record.md), write one signal you will look at, and how often. Mark it decided, guess (?) or open.

<details>

<summary>Sources and further reading</summary>

- The two files are invented data in `practice/heronbill/sources/`. The commands use `awk`, a standard Unix tool.

The advice on reading small numbers is a choice of this course. All text and examples in this lesson are original.

</details>

<details>

<summary>Video script</summary>

A café has a box for comment cards. Three cards this month say the soup was cold. That is worth a taste of the soup. It does not tell you how many people liked it and wrote nothing.

A signal is a number or a remark that hints at how a page works for readers.

Our billing program, Heronbill, has two. One is the answers to the question, did this page help. The other is searches that found no page. Count both with a command, so that the next person can count them again.

The reminders page got three yes answers out of thirty-one. That is about ten percent. The release notes got one out of nine, the API page two out of sixteen. And of a hundred and eighty-three searches, a hundred and nine found nothing.

Now be careful. Say one of nine, not only eleven percent, so that people see how thin it is. If one reader of the release notes had said yes, it would be two of nine, twice as much. So the difference between that page and the API page is nothing you can act on.

You also do not know who answers. People who are stuck may answer more often than people who are fine.

And a number names no cause. The comment helps more. Under the reminders page somebody wrote, which variable. That tells you what to fix.

So use numbers to choose where to look, and comments to choose what to change.

The trap is claiming a win. You rewrite a page, the share goes up, and you say the rewrite did it. A release, a quiet week or two readers could do that too. Say what the numbers were and are.

Why count at all? Because you cannot repair every page first. The numbers set an order. A search that found nothing points at a page that is missing, and a written count lets the next person check you with the same command.

Now you try. Count the answers for the reminders page, count the searches that failed, and decide whether one page is really better than another. Then take a signal of your own, write it as so many of so many, and pick one page to open.

</details>
