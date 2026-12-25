// Module 0 · Start here. Interfaces: see ../README.md.
export const dir = 'm00-start-here';
export const lessons = {
	'0.1': {
		kind: 'page', slug: 'what-technical-writing-is-and-who-does-it', title: 'A first line somebody can act on',
		prompt: 'Rewrite the opening of the Heronbill README so that a stranger knows what the tool does, who it is for and what to try first.',
		start: `# Heronbill

Heronbill is a robust, flexible and easy to use solution for billing functionality.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and the name of the tool.' },
			{ rule: 'has', in: 'prose', re: 'bills?[\\s\\S]*remind|remind[\\s\\S]*\\bbills?', name: 'Says what it does', hint: 'Name the two things the program handles: bills and reminders.' },
			{ rule: 'has', in: 'prose', re: 'shop|framing|business|compan(y|ies)|studio|trader|self-employed|freelance', name: 'Says who it is for', hint: 'Who uses it? Think of Alder Frame Shop.' },
			{ rule: 'codeBlock', re: 'node heronbill\\.mjs (bills|help)', name: 'Gives one thing to try', hint: 'Add a code block with the command that lists the bills.' },
			{ rule: 'ban', list: ['robust', 'flexible', 'easy', 'solution', 'functionality', 'powerful', 'modern', 'seamless', 'intuitive', 'user-friendly', 'smart'], name: 'No praise in place of facts', hint: 'A reader cannot check these words. Say what the program does.' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'A stranger can now tell whether this page is for them and what to do next.',
		sample: `# Heronbill

Heronbill keeps track of the bills of a small shop. It shows which ones are open, paid or overdue, and it can remind customers before a bill is due.

To see the bills, run this in the folder that holds the program:

\`\`\`bash
node heronbill.mjs bills
\`\`\``,
		wrongs: [
			'# Heronbill\n\nHeronbill is a powerful, modern tool for bills and reminders in your shop.\n\n```bash\nnode heronbill.mjs bills\n```',
			'# Heronbill\n\nHeronbill is a tool for billing. It is very good.'
		]
	},
	'0.2': {
		kind: 'answers', slug: 'meet-the-case-a-good-tool-with-bad-documents', title: 'What the program told you',
		prompt: 'Run the program in your copy and answer with what you saw.',
		source: `In your copy of Heronbill:

\`\`\`bash
node heronbill.mjs bills
node heronbill.mjs remind
\`\`\`

Then open settings.txt and sources/README.md.`,
		fields: [
			{ label: 'Bills listed', value: 12, hint: 'Count the lines that bills prints.' },
			{ label: 'Overdue bills', value: 2, hint: 'Count the lines marked overdue.' },
			{ label: 'Open bills', value: 8, hint: 'Count the lines marked open.' },
			{ label: 'Remind says reminders are', accept: ['off'], hint: 'Run remind and copy what it prints.' },
			{ label: 'Setting that controls reminders', accept: ['remind_days', 'remind_days=0'], hint: 'Open settings.txt and copy the name.' },
			{ label: 'Who built Heronbill', accept: ['tomas'], hint: 'Look in the sources folder.' },
			{ label: 'Who answers support', accept: ['rui'], hint: 'The lesson names them in section 1.' }
		],
		why: 'These answers come from the program and the sources, which is where this course takes its facts.',
		sample: `Bills listed: 12
Overdue bills: 2
Open bills: 8
Remind says reminders are: off
Setting that controls reminders: REMIND_DAYS
Who built Heronbill: Tomas
Who answers support: Rui`,
		wrongs: [
			'Bills listed: 12\nOverdue bills: 2\nOpen bills: 10\nRemind says reminders are: on\nSetting that controls reminders: REMINDER_DELAY\nWho built Heronbill: Ines\nWho answers support: Rui'
		]
	},
	'0.3': {
		kind: 'answers', slug: 'the-four-kinds-of-page-tutorial-guide-reference-explanation', title: 'Sort what Heronbill says',
		prompt: 'For each piece, write tutorial, how-to, reference or explanation. Then name the kind that none of them is.',
		source: `A. "Simply set the delay variable to the desired value and restart." (docs/reminders.md)

B. "| E12 | Invalid amount |" (docs/errors.md)

C. "The philosophy behind the tool is that billing should be simple, and it was therefore decided to utilise plain files." (docs/README.md)

D. "GET bills - gets bills. Parameters: status, limit (max 100), after" (docs/api.md)

E. "Rename it to REMIND_DAYS." (an answer in the support inbox)

F. "Ines backs up one folder and she is done. A database would need somebody to look after it." (Tomas, in an interview)`,
		fields: [
			{ label: 'Piece A', accept: ['how-to', 'how to', 'howto', 'guide'], hint: 'Is the reader doing something or looking something up?' },
			{ label: 'Piece B', accept: ['reference'], hint: 'Nobody reads this from top to bottom.' },
			{ label: 'Piece C', accept: ['explanation'], hint: 'It answers a "why".' },
			{ label: 'Piece D', accept: ['reference'], hint: 'It lists what there is, for looking up.' },
			{ label: 'Piece E', accept: ['how-to', 'how to', 'howto', 'guide'], hint: 'It tells somebody with a problem what to do.' },
			{ label: 'Piece F', accept: ['explanation'], hint: 'It gives the reason behind a choice.' },
			{ label: 'Missing kind', accept: ['tutorial'], hint: 'Which of the four has no piece here?' }
		],
		why: 'You sorted by what the reader is doing, which is the question this way of sorting asks.',
		sample: `Piece A: how-to
Piece B: reference
Piece C: explanation
Piece D: reference
Piece E: how-to
Piece F: explanation
Missing kind: tutorial`,
		wrongs: [
			'Piece A: tutorial\nPiece B: reference\nPiece C: explanation\nPiece D: reference\nPiece E: tutorial\nPiece F: explanation\nMissing kind: how-to',
			'Piece A: reference\nPiece B: reference\nPiece C: reference\nPiece D: reference\nPiece E: reference\nPiece F: reference\nMissing kind: reference'
		]
	},
	'0.4': {
		kind: 'page', slug: 'reading-a-page-like-a-stranger', title: 'A reading sheet for the FAQ',
		prompt: 'Read the Heronbill FAQ as somebody who has never seen the program. Write down at least three places where you stop.',
		source: `# FAQ

**Why Heronbill?** Because billing should be easy!

**Is Heronbill secure?** Security is very important to us.

**How do I turn on reminders?** See the documentation.

**Can I send reminders again?** Yes.

**Why was no reminder sent?** There can be several reasons.`,
		start: `# Reading sheet: faq.md

Reading as:

| Where I stopped (words on the page) | What I wanted to know | What would help |
|---|---|---|
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Keep the title "# Reading sheet: faq.md".' },
			{ rule: 'has', in: 'prose', re: 'Reading as:[ \\t]*\\S+[ \\t]+\\S+', name: 'Says who you are reading as', hint: 'After "Reading as:", write in a few words who the stranger is and what they want.' },
			{ rule: 'table', min: 3, cols: ['where|stopped|words', 'wanted|question|know', 'help|need'], name: 'Three places where you stopped', hint: 'Fill in at least three rows, with no empty cell.' },
			{ rule: 'has', re: '(should be easy|very important|See the documentation|send reminders again|several reasons|Why Heronbill|Heronbill secure|turn on reminders|no reminder sent)[\\s\\S]*(should be easy|very important|See the documentation|send reminders again|several reasons|Why Heronbill|Heronbill secure|turn on reminders|no reminder sent)', name: 'Uses the words on the page', hint: 'In the first column, copy the words from the FAQ where you stopped.' },
			{ rule: 'not', re: '\\b(bad|awful|terrible|useless|ugly|lazy|stupid)\\b', name: 'Describes, does not judge', hint: 'Write what you could not do, not what you think of the page.' }
		],
		why: 'Each row gives a writer one place to repair and the question the repair must answer.',
		sample: `# Reading sheet: faq.md

Reading as: a new helper at the shop who wants reminders to go out today.

| Where I stopped (words on the page) | What I wanted to know | What would help |
|---|---|---|
| "See the documentation." | Which page, and which setting? | The name of the file and the setting |
| "Can I send reminders again? Yes." | Which command sends it a second time? | The command, or a clear no |
| "There can be several reasons." | What are the reasons, and how do I see mine? | A list of reasons and a way to check |`,
		wrongs: [
			'# Reading sheet: faq.md\n\nReading as: a new helper.\n\nThe FAQ is bad and needs work.',
			'# Reading sheet: faq.md\n\nReading as: a new helper.\n\n| Where I stopped | What I wanted to know | What would help |\n|---|---|---|\n| everything | what is this | a better page |'
		]
	}
};
