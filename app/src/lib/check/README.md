# Checks component

Nothing here imports the rest of the app, needs a DOM, or loads or sends anything.

| File | What it does |
|---|---|
| `text.js` | the three kinds: `answers`, `sections`, `page` |
| `prose.js` | the rules for `page`: a page of Markdown in, one result per rule out |
| `yaml.js`, `openapi.js` | a small YAML reader and the OpenAPI structure check |
| `modules/mNN.js` | the exercises, one per lesson |

`practice/check.mjs` runs the same code on a file.

## An exercise
```js
export const lessons = {
	'3.1': {
		kind: 'page', slug: 'titles-that-say-what-you-get', title: 'Say what the reader gets',   // slug: file name without "3-1-" and ".md"
		prompt: 'What to do, in one to three sentences.',
		source: 'optional: text the learner works from, shown folded',
		start: 'the text in the box at the beginning',
		rules: [ { rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ", then "## ".' } ],
		why: 'One sentence, shown when all points pass.',
		sample: 'a model answer; shown after the first check', wrongs: ['a typical wrong answer', '...']
	}
};
```
**`answers`**: `fields: [{ label, accept?: ['word', 'other word'], value?: 3, tol?: 0, minWords?, hint }]`. One line per field, "label: answer". `accept`: the answer
contains one of these and none of the other fields' options, so options must not be ordinary words of other answers. For yes and no: `['yes']`, `['no']`.
**`sections`**: `fields: [{ label, minWords?, re?, not?, hint }]`: named parts, each with a minimum of words, a pattern that must or must not be there.
Labels have 2 to 60 characters and no colon. `sample` holds "Label: text" lines.

**`page` rules** (every rule also has `name` and `hint`; patterns are JavaScript, case-insensitive, Unicode):
| rule | arguments | passes when |
|---|---|---|
| `headings` | | one title, first, no level skipped |
| `headingCount` | `min, max` | that many headings below the title |
| `sentence` | `max` | no sentence of running text is longer (words) |
| `length` | `min, max` | words of running text, without headings, tables and code |
| `has` | `re`, `in?`, `under?`, `times?`, `missing?` | the pattern is there. `in`: all, prose, title, headings, code, steps. `under`: pattern of a heading, looks at the text below it |
| `not` | `re`, `in?`, `under?` | the pattern is not there |
| `ban` | `list: [...]` | none of these words or phrases is in text or headings (each is a pattern) |
| `steps` | `min, max` | that many numbered steps |
| `stepVerbs` | `also?: 'verb|verb'` | every step starts with what to do, or with a condition, a comma and what to do |
| `linkText` | | no "here", bare address or empty link |
| `altText` | `min` | every picture has a text of that many words that does not start with "Image of" |
| `early` | `words, re` | the pattern is within the first words |
| `codeBlock` | `re?, lang?, min?` | a fenced block with it |
| `table` | `min, cols: ['pattern', ...]`, `gaps?` | a table with that many rows, these columns, no empty cell |
| `requirements` | `min`, `check?: false` | lines "R1: …" with exactly one of must, should, may, no vague word, each followed by "Check: …" |
| `openapi` | `ops?: ['listBills'], describe?` | the whole text is valid OpenAPI in YAML; these operations, their parameters and responses are described |

Need another rule? Tell the coordinator; do not change `prose.js` in a module task.
