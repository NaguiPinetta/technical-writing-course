# Agent notes

- Read `docs/implementation/TASK-01.md` and `docs/style-guide.md` before writing any page. Copy the shape of the model, Lesson 7.2.
- Every change: `docs/implementation/TASK-NN.md` before, `REPORT-NN.md` after. Take the next free number.
- English for all content, except the Portuguese and Arabic examples.
- The outline lives in `tools/curriculum.py`. Change it there and run it; never edit `course/SUMMARY.md` or `docs/outline.md` by hand.
- Every fact about Heronbill is true for the program in `practice/heronbill/`. Its poor documents and its conflicting sources are poor on purpose.
- Checks read text. They never run it, load nothing and send nothing. `practice/run.mjs` runs only `node heronbill.mjs …`, on a temporary copy, without a shell.
- The app engine (`app/`) is shared with the other courses; course settings live in `app/course.config.js`.
- Before any push the publish guard must pass. Never write local machine paths or private project names here.
- Videos are made later, only after the owner approves. The owner decides about pushing and publishing.
- Check: `cd app && npm test && npm run build`.
