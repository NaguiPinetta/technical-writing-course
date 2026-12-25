# Practice

```bash
node ~/technical-writing-course/practice/start.mjs heronbill            # your own copy of the practice tool
node ~/technical-writing-course/practice/start.mjs 7.2                  # the text that lesson 7.2 starts from
node ~/technical-writing-course/practice/check.mjs 7.2 ~/writing-practice/7-2.md
node ~/technical-writing-course/practice/check.mjs links my-docs/       # do the links between the pages lead somewhere?
node ~/technical-writing-course/practice/check-links.mjs my-docs/       # the same link check as one file: copy it into your own project
node ~/technical-writing-course/practice/check.mjs run my-guide.md      # do the heronbill commands in the guide work?
node ~/technical-writing-course/practice/pipeline.mjs ~/writing-practice/heronbill   # Module 18: which pages does a release touch?
```

Files go to `~/writing-practice/`. Nothing is overwritten, nothing is installed and nothing is sent. `run` works on a temporary copy of
[Heronbill](heronbill/README.md) and runs only its commands; everything else in your guide is listed as skipped.

`pipeline.mjs` lists pages that mention an old name or value, and groups support requests by page. With `--out pipeline/proposals.md` it
writes one new file of empty proposals inside your copy. It changes no page, prints ids and no text of a request, and starts no program.
