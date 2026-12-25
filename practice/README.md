# Practice

```bash
node ~/technical-writing-course/practice/start.mjs heronbill            # your own copy of the practice tool
node ~/technical-writing-course/practice/start.mjs 7.2                  # the text that lesson 7.2 starts from
node ~/technical-writing-course/practice/check.mjs 7.2 ~/writing-practice/7-2.md
node ~/technical-writing-course/practice/check.mjs links my-docs/       # do the links between the pages lead somewhere?
node ~/technical-writing-course/practice/check.mjs run my-guide.md      # do the heronbill commands in the guide work?
```

Files go to `~/writing-practice/`. Nothing is overwritten, nothing is installed and nothing is sent. `run` works on a temporary copy of
[Heronbill](heronbill/README.md) and runs only its commands; everything else in your guide is listed as skipped.
