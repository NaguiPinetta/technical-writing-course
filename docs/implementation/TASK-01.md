# TASK-01: Technical writing for builders, whole course up to "ready for videos"

Outline approved by the owner on 2026-12-25: 19 modules, 121 lessons and a final project (`docs/outline.md`). Audience: people who
build software and have to explain it. No writing background assumed; they can use a terminal and read a little code.

## Thread
Heronbill, a small billing program for an invented picture framing shop (`practice/heronbill/`). It really runs, offline. Its
documents are poor on purpose, and its sources disagree with each other. The learner repairs the documents lesson by lesson and
makes the same move on something of their own. Every lesson carries its own starting text, so a learner can join anywhere.

## Checks
1. **In the browser**: `answers` (short labelled answers), `sections` (a text with named parts), `page` (a whole page, by rules
   in `prose.js`: headings, lengths, steps, words, links, tables, requirements, OpenAPI). No network, no model.
2. **On their computer**: `practice/check.mjs`: the same points on a file, `links` for a folder, `run` for the heronbill commands
   in a guide, on a fresh copy, never through a shell.
3. **Not checked by machine**: whether a text is true and good. Lessons say so and use a review list, a model answer and a reader test.
4. **Tests**: every check has a good answer and typical wrong ones; every model answer that has commands is run for real.

## Decided
- Brazilian Portuguese is the example second language in Module 17, with a short Arabic sample for right-to-left text.
- The AI modules use saved AI answers and work offline. Connecting a real AI service is an optional last step.
- Topics other courses teach are linked, not repeated. Sales funnels, gated e-books and backlink buying are left out.
- The owner's earlier text-only course on the subject is a source of ideas; every page here is written new.

## Limits
- No installs or downloads. No videos. Commit locally only; nothing is pushed and no repository is created until the owner says so.
