# Module 6 · Specs and design documents

A spec says, before the work, what will be built and how it will behave. This module writes the spec for removing a wrong payment from a Heronbill bill. That command is planned: no version of Heronbill has it. In the exercises you also write parts of a spec for late notices and for reminders in Portuguese.

| | Page | Time |
|---|---|---|
| 6.1 | [When a spec is worth writing](6-1-when-a-spec-is-worth-writing.md) | 20 min |
| 6.2 | [The technical spec: problem, approach, limits](6-2-the-technical-spec-problem-approach-limits.md) | 30 min |
| 6.3 | [Options and trade-offs, written fairly](6-3-options-and-trade-offs-written-fairly.md) | 30 min |
| 6.4 | [Describing behaviour: rules, states and tables](6-4-describing-behaviour-rules-states-and-tables.md) | 30 min |
| 6.5 | [Interfaces and data in a spec](6-5-interfaces-and-data-in-a-spec.md) | 30 min |
| 6.6 | [Specs an AI agent can build from](6-6-specs-an-ai-agent-can-build-from.md) | 30 min |
| 6.7 | [Reviewing a spec and closing open questions](6-7-reviewing-a-spec-and-closing-open-questions.md) | 20 min |

**By the end of this module** you can decide whether a change needs a spec, write one that a person or an AI agent can build from, and get its open questions answered.

**Adds to the writing kit:** the [spec template](../../kit/spec-template.md).

## Milestone: use it on your own work

- **You can now:** write a spec for your next change that somebody else can build and check.
- **Tool:** [spec template](../../kit/spec-template.md), one file for each change, for example in `docs/specs/`.
- **Record section:** 6, the spec for your next change and its open questions.
- **Done when:**
  - [ ] The top says whether the thing is planned or built.
  - [ ] The problem is stated without the solution, and at least one limit is named.
  - [ ] Every state has a row, or the thing has no states.
  - [ ] Changed data is shown before and after.
  - [ ] Every open question has a person and a date.
