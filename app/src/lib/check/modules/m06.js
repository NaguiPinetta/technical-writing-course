// Module 6 · Specs and design documents. Interfaces: see ../README.md.
export const dir = 'm06-specs-and-design-documents';
export const lessons = {
	'6.1': {
		kind: 'answers', slug: 'when-a-spec-is-worth-writing', title: 'Spec or no spec',
		prompt: 'You would make each of these changes yourself. Answer yes if one of the four signs asks for a spec, and no if none does.',
		source: `A. Add a missing full stop to an answer in docs/faq.md.
B. Send reminders in Portuguese to some customers.
C. Lower the highest limit in the API from 50 to 20.
D. Give a clearer name to a variable that is used inside one function of heronbill.mjs.`,
		fields: [
			{ label: 'A', accept: ['no'], hint: 'How many ways are there to do it, and what breaks if it is wrong?' },
			{ label: 'B', accept: ['yes'], hint: 'Where is the language of a customer kept today? Is there more than one way to add it?' },
			{ label: 'C', accept: ['yes'], hint: 'Other programs call the API. What happens to one that asks for 50?' },
			{ label: 'D', accept: ['no'], hint: 'Does anybody outside that function see the name?' }
		],
		why: 'A spec pays off where a change has more than one way, or is hard to take back, or other people depend on what it touches.',
		sample: 'A: no\nB: yes\nC: yes\nD: no',
		wrongs: ['A: yes\nB: yes\nC: yes\nD: yes', 'A: no\nB: yes\nC: no\nD: no']
	},
	'6.2': {
		kind: 'page', slug: 'the-technical-spec-problem-approach-limits', title: 'Problem, approach, limits',
		prompt: 'Write a short spec for the late notice, a message about an overdue bill, which is planned and not built. Use the parts Problem, Approach and Limits.',
		source: `From the wish list: "Late bills. Somebody has to tell people."
On the practice date, 2027-03-10, B-102 (due 20 February) and B-107 (due 8 March) are overdue.
The command remind leaves overdue bills out. A program that calls the API for one bill can send the normal reminder for an overdue bill too.
Each bill has at most one date in "reminded".`,
		start: `# Late notice

The reminder system will be enhanced to handle late bills in a user friendly way.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'headings', re: '(^|\\n)problem', name: 'A part for the problem', hint: 'Add "## Problem".' },
			{ rule: 'has', in: 'headings', re: '(^|\\n)approach', name: 'A part for the approach', hint: 'Add "## Approach".' },
			{ rule: 'has', in: 'headings', re: '(^|\\n)(limits|out of scope|non-goals|what it will not do)', name: 'A part for the limits', hint: 'Add "## Limits".' },
			{ rule: 'has', under: '^problem', re: 'overdue|B-10[27]', name: 'The problem shows real bills', hint: 'Say which bills are late today and what the program does about them.' },
			{ rule: 'has', under: '^approach', re: '\\b(command|remind|e-?mail|message|notice|list)', name: 'The approach says what changes', hint: 'Which command sends it, and what does the customer get?' },
			{ rule: 'has', under: '^(limits|out of scope|non-goals|what it will not do)', re: '\\b(not|no)\\b', name: 'The limits say what stays out', hint: 'Name at least one thing this change does not do.' },
			{ rule: 'has', re: '\\b(planned|proposed|not built|does not have|does not exist)\\b', name: 'Says it is not built', hint: 'Say near the top that this is planned.' },
			{ rule: 'ban', list: ['enhanced', 'user friendly', 'seamless', 'robust'], name: 'No empty words', hint: 'Say what changes instead.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'A reader can now disagree with something definite.',
		sample: `# Late notice

This is planned. Heronbill does not have it.

## Problem

B-102 and B-107 are overdue. The command \`remind\` leaves them out, so it tells their customers nothing. The API can send a reminder for one overdue bill, but the text does not say that it is late.

## Approach

A new command sends one email for each overdue bill that has an address. The email says the amount and the date it was due.

## Limits

- It does not run by itself.
- It sends no second notice for the same bill.
- It does not add a fee to the bill.
`,
		wrongs: [
			'# Late bills\n\n## Problem\n\nLate bills are a problem.\n\n## Approach\n\nWe will make the system robust.\n\n## Limits\n\nNone.',
			'# Late bills\n\nHeronbill will send a message when a bill is late, and it will also handle all the special cases that can happen with late bills in a flexible way so that everyone is happy.'
		]
	},
	'6.3': {
		kind: 'page', slug: 'options-and-trade-offs-written-fairly', title: 'Three options, fairly',
		prompt: 'Compare at least three ways to send reminders in Portuguese, one of them "do nothing". Give each what it gives and what it costs, then say your choice and why.',
		source: `From the wish list: "Customers in Brazil should get it in Portuguese."
Today the email text is written inside heronbill.mjs, in English. A customer has an id, a name and an email address. No language is saved.`,
		start: `# Reminders in Portuguese

The best way is a language for each customer. Other ways are too complicated.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'table', min: 3, cols: ['option', 'gives|get|gain|benefit', 'cost'], name: 'A table of three options', hint: 'Use the columns "Option", "What it gives" and "What it costs".' },
			{ rule: 'has', re: '\\|[^\\n]*(do(ing)? nothing|leave (it|things|everything)|by hand|as (it is )?today|as (it is|they are)|no change|keep English)', name: 'Doing nothing is an option', hint: 'Add a row for leaving things as they are.' },
			{ rule: 'has', in: 'headings', re: 'choice|recommend|proposal|decision', name: 'A part for your choice', hint: 'Add "## Proposed choice".' },
			{ rule: 'has', under: 'choice|recommend|proposal|decision', re: '\\bbecause\\b', name: 'The choice has a reason', hint: 'Write "because" and what weighed most.' },
			{ rule: 'ban', list: ['too complicated', 'obviously', 'the best way', 'only sensible', 'of course'], name: 'No verdict in place of a cost', hint: 'Replace the verdict with what the option costs.' }
		],
		why: 'A reader who prefers another option can see what you weighed and answer it.',
		sample: `# Reminders in Portuguese

This is planned and not built.

| Option | What it gives | What it costs |
|---|---|---|
| Do nothing, Ines writes by hand | No code to change | Ines writes each Portuguese email herself |
| One language setting for the shop | Portuguese with a small change | Every customer gets the same language |
| A language saved for each customer | Each customer gets their language | A new field, and a way to set it |

## Proposed choice

A language for each customer, because the shop has customers in more than one language. The open question is who sets it.
`,
		wrongs: [
			'# Portuguese\n\n| Option | What it gives | What it costs |\n|---|---|---|\n| Language per customer | Everything | Nothing |\n\nThis is obviously right.',
			'# Portuguese\n\n| Option | What it gives | What it costs |\n|---|---|---|\n| A setting | Portuguese | A change |\n| A field | Portuguese | A change |\n| Two programs | Portuguese | Work |'
		]
	},
	'6.4': {
		kind: 'page', slug: 'describing-behaviour-rules-states-and-tables', title: 'One row for each state',
		prompt: 'Write a table that says what the planned unpay command does with a bill in each of four states: open, overdue, reminded and paid.',
		start: `# The planned unpay command

Unpay removes a payment.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'table', min: 4, cols: ['state', 'unpay|command|happens'], name: 'A table with four states', hint: 'Use the columns "State of the bill" and "What unpay does", with a row for each state.' },
			{ rule: 'has', re: '(^|\\n)\\|[^|\\n]*\\bopen\\b', name: 'A row for open', hint: 'What is there to remove from an open bill?' },
			{ rule: 'has', re: '(^|\\n)\\|[^|\\n]*\\boverdue\\b', name: 'A row for overdue', hint: 'Overdue means not paid and past its date.' },
			{ rule: 'has', re: '(^|\\n)\\|(?![^|\\n]*\\bnot remind)[^|\\n]*remind', name: 'A row for reminded', hint: 'A bill that has a reminder date and is not paid.' },
			{ rule: 'has', re: '(^|\\n)\\|(?![^|\\n]*\\bnot (yet )?paid)[^|\\n]*\\bpaid\\b[^|\\n]*\\|[^\\n]*(open|overdue)', name: 'The paid row says where the bill goes', hint: 'After unpay, the state depends on the due date.' },
			{ rule: 'has', re: '\\b(E34|refus\\w*|error|nothing|unchanged|no change|not change\\w*|as it (is|was))\\b', name: 'Says what happens to a bill that is not paid', hint: 'Does the command refuse, or do nothing? The plan refuses with E34.' },
			{ rule: 'has', re: '\\b(planned|not built|does not have|does not exist)\\b', name: 'Says it is not built', hint: 'The command is planned.' }
		],
		why: 'Each state has an answer, so the builder does not choose one by accident.',
		sample: `# The planned unpay command

Heronbill does not have this command.

| State of the bill | What unpay does |
|---|---|
| Open, not reminded | Refuses with E34, changes nothing |
| Overdue, not reminded | Refuses with E34, changes nothing |
| Reminded, not paid | Refuses with E34, keeps the reminder date |
| Paid | Removes the paid date; the bill is open or overdue again |
`,
		wrongs: [
			'# Unpay\n\nUnpay is planned. It removes the payment from a bill and shows an error when that is not possible.',
			'# Unpay\n\nPlanned.\n\n| State of the bill | What unpay does |\n|---|---|\n| Paid | Removes it |\n| Not paid | Error |'
		]
	},
	'6.5': {
		kind: 'page', slug: 'interfaces-and-data-in-a-spec', title: 'Fields, before and after',
		prompt: 'Describe the data of the planned late notice: a table of fields, B-107 before and after as JSON, what a missing field means, what happens to reminded, and the log line. You choose the name of the new field.',
		source: `B-107 in data/bills.json: { "id": "B-107", "customer": "C-06", "amount": 48, "due": "2027-03-08" }
Customer C-06 is Farid Rahimi. The practice date is 2027-03-10.
"reminded" holds the date of the reminder that goes out before a bill is due. A bill that had none has no such field.`,
		start: `# Data for the late notice

The late notice is planned. The program saves that it was sent.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'table', min: 3, cols: ['field', 'form|type|value', 'notice|change|after|does|happens'], name: 'A table of the fields', hint: 'Columns "Field", "Form" and "What the late notice does". Three rows or more.' },
			{ rule: 'codeBlock', re: '"id"\\s*:', min: 2, name: 'The bill before and after', hint: 'Show the same bill in two JSON blocks, each with its "id".' },
			{ rule: 'codeBlock', re: '"(?!(?:id|customer|amount|due|paid|reminded)")[^"\\n]+"\\s*:', name: 'The new field in the example', hint: 'In the block for "after", show the field you add, with a real value.' },
			{ rule: 'has', re: '\\b(without|absent|missing|not there|no (such )?(field|date|value|notice)|until|never|does not have (the|this|a))\\b', name: 'Says what a missing field means', hint: 'The bills stored today do not have your field. What does that say about them?' },
			{ rule: 'has', re: 'reminded[^\\n]*(stay|kept|keep|unchanged|not change|not touch|nothing|same)|(keep|leave|not (change|touch))\\w*[^\\n]*reminded', name: 'Says what happens to reminded', hint: 'The earlier reminder was sent. Does its date stay?' },
			{ rule: 'has', re: '\\d{4}-\\d\\d-\\d\\d B-\\d{3} \\w+', name: 'The log line', hint: 'Write one example line in the form of the others: date, bill, what happened.' },
			{ rule: 'has', re: '\\b(planned|proposed|not built|does not have|does not exist)\\b', name: 'Says it is not built', hint: 'The late notice is planned.' }
		],
		why: 'Two builders would now write the same data.',
		sample: `# Data for the late notice

The late notice is planned. Heronbill does not have it.

| Field | Form | What the late notice does |
|---|---|---|
| id | text, such as B-107 | Reads it |
| due | date | Reads it: the bill is late when this date has passed |
| reminded | date, absent until a reminder is sent | Nothing; it stays as it is |
| late_notice | date, absent until a late notice is sent | Adds the date on which the notice was sent |

A bill without late_notice has had no late notice. That is true of all bills stored today, so the old data needs no change.

## Before

\`\`\`json
{ "id": "B-107", "customer": "C-06", "amount": 48, "due": "2027-03-08" }
\`\`\`

## After

\`\`\`json
{ "id": "B-107", "customer": "C-06", "amount": 48, "due": "2027-03-08", "late_notice": "2027-03-10" }
\`\`\`

## Log

\`\`\`
2027-03-10 B-107 late notice sent to Farid Rahimi
\`\`\`
`,
		wrongs: [
			'# Data\n\nPlanned. A new field is added when the notice is sent, and the log is updated.',
			'# Data\n\nPlanned.\n\n| Field | Form | What the late notice does |\n|---|---|---|\n| id | text | reads |\n| reminded | date | sets it to today |\n| due | date | reads |\n\n```json\n{ "id": "B-107", "reminded": "2027-03-10" }\n```'
		]
	},
	'6.6': {
		kind: 'sections', slug: 'specs-an-ai-agent-can-build-from', title: 'A spec for an agent',
		prompt: 'Write the five parts of a build spec for the planned late notice: Goal, Limits, Files, Checks and Ask first. You choose the name of the command.',
		source: `The project folder has heronbill.mjs, settings.txt, start.json, data/bills.json, docs/ and openapi.yaml.
Planned: a command that writes one email for each overdue bill whose customer has an address, once for each bill, and one line in the log for each.
On the practice date B-102 and B-107 are overdue, and both customers have an address.
Emails are files in outbox/, named after the bill, for example outbox/B-107.txt. A reminder for the same bill uses the same name.`,
		fields: [
			{ label: 'Goal', minWords: 10, re: '\\b(late|overdue)\\b', hint: 'Name the command and what it does for the shop about overdue bills.' },
			{ label: 'Limits', minWords: 8, re: '\\b(not|no|only|never)\\b', hint: 'Say what must stay as it is, for example the remind command.' },
			{ label: 'Files', minWords: 5, re: 'heronbill\\.mjs', hint: 'Name the files it may change and at least one it may not.' },
			{ label: 'Checks', minWords: 12, re: 'node heronbill\\.mjs.*B-\\d{3}', hint: 'Write commands with the bills and what each should show.' },
			{ label: 'Ask first', minWords: 8, re: '\\b(ask|before|whether|if)\\b', hint: 'Name what the agent must not decide alone.' }
		],
		why: 'The agent has a target, a fence, a test and a place to stop.',
		sample: `Goal: Add the planned command late-notice, so that each customer with an overdue bill gets one email with the amount and the date it was due.
Limits: Do not change the remind command, its email or the API. Add no packages. Send no second notice for the same bill.
Files: You may change heronbill.mjs. Do not change settings.txt, start.json or anything in data/.
Checks: On a fresh copy, node heronbill.mjs late-notice names B-102 and B-107 and writes one email for each. The same command a second time writes nothing. After node heronbill.mjs pay B-107 on another fresh copy, it names only B-102.
Ask first: Ask before you add a setting, change more of the stored data than one new date for each bill, replace a file that is already in outbox/, or touch a file not listed.`,
		wrongs: ['Goal: Add late notices.\nLimits: Be careful.\nFiles: Whatever is needed.\nChecks: Make sure it works.\nAsk first: If unsure.', 'Goal: Add a command so that the shop can tell customers about an overdue bill.']
	},
	'6.7': {
		kind: 'answers', slug: 'reviewing-a-spec-and-closing-open-questions', title: 'Four lines of a draft',
		prompt: 'Read four lines from a draft spec for the planned late notice. For each, write one word: wrong, vague, open or fine.',
		source: `A. Today the remind command also sends an email for an overdue bill.
B. The late notice should reach customers reasonably soon.
C. Whether a bill gets one late notice or one every week will be settled later.
D. The planned late notice must leave out a bill that is paid.`,
		fields: [
			{ label: 'A', accept: ['wrong', 'false'], hint: 'B-107 is overdue. Is it in the list that remind --dry-run prints?' },
			{ label: 'B', accept: ['vague'], hint: 'Which number of days would make this true?' },
			{ label: 'C', accept: ['open'], hint: 'Something is undecided. Who decides, and by when?' },
			{ label: 'D', accept: ['fine', 'ok'], hint: 'Can you test it, and does it say that the notice is planned?' }
		],
		why: 'Each kind of line needs its own repair: correct it, put a number on it, give it an owner and a date, or leave it.',
		sample: 'A: wrong\nB: vague\nC: open\nD: fine',
		wrongs: ['A: fine\nB: fine\nC: fine\nD: fine', 'A: vague\nB: open\nC: wrong\nD: fine']
	}
};
