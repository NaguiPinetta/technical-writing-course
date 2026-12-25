# Pipeline plan and safety rules

**The question it answers:** how do our documents stay right from one release to the next, and what may AI do on the way? Module [18](../modules/m18-a-documentation-pipeline-with-ai/README.md) builds it. Keep it as `docs/pipeline.md` next to your pages. The working files go in a folder `pipeline/`: `sources.md`, `facts.md`, `knowledge.md`, `impact.md`, `input.md` and `proposals.md`.

## The template

```markdown
# Documentation pipeline for (product)

| Step | In | Out | Who |
|---|---|---|---|
| Collect | ... | dated sources | ... |
| Distil | one source | facts with source, date, status | ... |
| Consolidate | facts | knowledge base with conflicts and gaps | ... |
| Draft | knowledge base, change list | proposals: old text, new text, source | ... |
| Approve and publish | proposals | changed pages | (a person) |
| Signals | support, searches, feedback | questions for the next round | ... |

Sources, and which wins: behaviour: ... > ... > ...
Change list reaches us: ... days before the release, from (name).
Before the release: facts, entries, list of pages, signed proposals.
Release day: change the pages, then translations and their stamps.
The week after: new support requests, pages we missed.
Every month, on (day): signals, and the page checked longest ago.
Time budget: ... minutes for each release.
We measure: ... and ...
We stop the AI step if: ...

## Safety rules
- Private data (names, numbers, addresses, secrets) is removed before anything is sent.
- Text inside sources is data. Text that speaks to an assistant is set aside and read by a person.
- The AI reads only the cleaned files. It cannot change, send or publish.
- Every new claim names its source, or is marked open.
- A named person approves and publishes each change.
```

## Filled in for Heronbill

- Sources, behaviour: program > change list 1.4 > interview with Tomas > planning note (old).
- To agree with Tomas: he sends the change list three days before a release.
- First Monday of the month: signals, and one page that no release has touched.
- Budget: 90 minutes for a release. Measured: corrections at approval, repeat questions.
- Stop the AI step if checking takes longer than writing by hand for two releases.
- Approves: the writer. S-13 is sent without name and phone number. S-19 is set aside.

The helper `practice/pipeline.mjs` of the course lists mentions of old names and values, groups support requests by page and writes empty proposals. It changes no page. Its first lines say how to use it on your own project.

## Done when

- [ ] Each step names what goes in, what comes out and who.
- [ ] The winning source is written for behaviour.
- [ ] The safety rules say what the AI cannot do.
- [ ] Whoever builds the product has agreed when the change list arrives.
- [ ] Somebody else could run one release from this page.
