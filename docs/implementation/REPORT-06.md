# REPORT-06: Check the cited standards at their official sources

2026-12-29. Nothing is on GitHub.

- Compared with the official pages by a helper: the WCAG 2.2 criteria, the RFCs, OpenAPI 3.1, Semantic Versioning, CommonMark, GitHub
  Flavored Markdown, llms.txt, Open Graph and Diátaxis. No error found. Long pages were read in the relevant parts only, and the OpenAPI
  operation fields and the CLDR plural rules were confirmed from summaries of the pages.
- One correction: CLDR now stands for "Common Locale Data & Rules" (confirmed on cldr.unicode.org and in UTS #35). Changed in lessons 17.1 and
  17.4, and in the script, drawing and recording of video 17.4. The new small copy and its SHA-256 are in `app/media-pages.json`.
- OpenAPI 3.2 exists. The course names 3.1, which its practice file uses, so nothing changes.
- Lesson 13.5: the link check, laid out as the example expects, passes on good links and ends with code 1 on a broken one. The tags
  `actions/checkout@v7` and `actions/setup-node@v7` exist. The workflow itself has not run on GitHub.
- Tests: 706 pass, 0 fail. Publish guard: ok. gitleaks: no leaks.

- Checked afterwards: Keep a Changelog and its six headings, the names of the Google and Microsoft style guides, Vale, markdownlint, OWASP
  LLM01 "Prompt Injection", and the author of the book named in 1.3. All right.

Not checked: ISO 8601 and ISO/IEC 25010, because iso.org refuses automated reading. A person can open the two pages.

Still to do before publishing: those two, a native reader for the Portuguese and Arabic examples, and the workflow run on GitHub.
