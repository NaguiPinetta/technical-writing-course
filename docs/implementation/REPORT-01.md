# REPORT-01: Technical writing for builders, ready for videos

Done 25 Dec 2026. See TASK-01.

- 19 modules, 121 lessons, a final project (about 10 hours), 19 kit pages and a writing record. Every lesson has a reading page, cards
  with key points, an exercise with a check, and a reviewed video script.
- Heronbill, the practice tool, runs offline: command line and API. During the reviews it got correct Bearer handling, the
  `WWW-Authenticate` and `Allow` headers, and works in folders with spaces in the name.
- Checks: 78 exercises on a whole page, 23 with short answers, 20 with named parts. On the learner's computer: `check.mjs`,
  `check-links.mjs` (one file that works alone in any project) and `pipeline.mjs` (Module 18).
- Every module was read completely by a second reviewer, who ran the program against the text, did the exercises, and tried several
  good and weak answers. Exercises whose page printed the answer got new material.

## Checked
583 tests pass, none skipped. The site builds. 885 links between pages work. The publish guard is clean. Seen in a browser at computer
and phone width: home page, one lesson, one exercise with its check.

## Open
- The first command of Lesson 0.2 clones the public repository, so it works only once that repository exists and is public.
- Standards and books are named from knowledge and were not looked up again: WCAG 2.2, several RFCs, Unicode CLDR, OWASP, Diátaxis,
  ASD-STE100, Keep a Changelog, Nygard's decision records. The versions in the GitHub Actions example were looked up.
- `.gitleaks.toml` allows exactly two values, the practice keys `practice-read` and `practice-write`. Another key is still reported (tried).
- That workflow example in Lesson 13.5 was not run on GitHub.
- The Portuguese and Arabic were not read by a native speaker yet.
- No videos yet. Commit is local only.
