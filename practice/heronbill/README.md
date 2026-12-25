# Heronbill, the practice tool

A small billing program for an invented picture framing shop. It works; its documents do not. The course repairs them.

- `heronbill.mjs`, the program. Start with `node heronbill.mjs help`. It needs Node 18 or later and nothing else.
- `settings.txt`, its settings. The practice date in it keeps your results the same as in the lessons.
- `docs/`, the documents as you find them. Poor on purpose.
- `sources/`, what people wrote and said about the program.
- `openapi.yaml`, the definition of its API, correct as far as it goes: few explanations, and some error responses are missing.

No email is ever sent: every email becomes a text file in `outbox/`. The API answers only on your own computer. To start
again, delete your copy and make a new one with `node ~/technical-writing-course/practice/start.mjs heronbill`.

Alder Frame Shop, its people and its customers are invented.
