// Module 14 · Writing with AI. Interfaces: see ../README.md.
export const dir = 'm14-writing-with-ai';

// ´ stands for a backtick, so that the texts below stay readable
const t = (s) => s.replace(/´/g, '`');

// a row of the claim table whose claim holds the words and whose verdict is one of these
const row = (claim, verdict) => `\\|[^|\\n]*(${claim})[^|\\n]*\\|[^|\\n]*\\|\\s*\\**(${verdict})`;
const WRONG = 'wrong|false|not true';
const RIGHT = 'true|right|correct';

export const lessons = {
	'14.1': {
		kind: 'sections', slug: 'a-brief-for-a-first-draft', title: 'A brief with six parts',
		prompt: 'Write the brief for a help page about reminders in Heronbill. Take the facts from the program.',
		start: 'Reader: \nGoal: \nFacts: \nLimits: \nForm: \nMissing facts: ',
		fields: [
			{ label: 'Reader', minWords: 5, hint: 'Who uses the page, and what can they already do?' },
			{ label: 'Goal', minWords: 5, hint: 'What can the reader do after reading?' },
			{ label: 'Facts', minWords: 10, re: 'REMIND_DAYS', hint: 'Give the exact setting name from settings.txt and what you checked.' },
			{ label: 'Limits', minWords: 6, re: 'one reminder|once|overdue|late|by hand|by itself|only when|somebody runs|no address|without', hint: 'What does Heronbill not do with reminders?' },
			{ label: 'Form', minWords: 5, re: 'step|heading|word|list|page|guide|sentence|markdown', hint: 'What kind of page, how long, with which parts?' },
			{ label: 'Missing facts', minWords: 5, re: 'gap|ask|mark|leave|flag|question|say (so|that)', hint: 'What does the tool write when a fact is not there?' }
		],
		why: 'The draft has something true to work from, and a way to say that something is missing.',
		sample: 'Reader: shop staff who can edit a file and run a command.\nGoal: they can turn reminders on and see that it worked.\nFacts: REMIND_DAYS in settings.txt goes from 0 (off) to 30. The remind command sends the reminders, and remind --dry-run sends nothing.\nLimits: one reminder for each bill, none for overdue bills, and nothing runs by itself.\nForm: a how-to guide with numbered steps, under 200 words.\nMissing facts: write [GAP: the question] and do not guess.',
		wrongs: [
			'Reader: everyone\nGoal: explain reminders\nFacts: Heronbill has reminders\nLimits: none\nForm: good\nMissing facts: fill in',
			'Reader: shop staff who run the program\nGoal: they can turn reminders on for the shop\nFacts: the delay variable sets how early the reminders are sent out every night\nLimits: at most up to sixty days before\nForm: a short page with steps\nMissing facts: use your best judgement'
		]
	},
	'14.2': {
		kind: 'page', slug: 'giving-it-facts-not-hopes', title: 'Facts with sources, and a rule for gaps',
		prompt: 'Write the input for a page about marking a bill as paid: a table of at least five facts with sources, and what the tool must do when a fact is missing.',
		start: '# Facts about paying\n\nMarking a bill as paid is quick and works well. Please write a good page about it.',
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'table', min: 5, cols: ['fact', 'source'], name: 'Five facts, each with a source', hint: 'A table with the columns Fact and Source, no empty cell.' },
			{ rule: 'has', re: 'heronbill\\.mjs pay', name: 'The command', hint: 'One row: the whole command, as it is typed.' },
			{ rule: 'has', re: '\\b(no|not|cannot|can\'t|never)\\b[^|\\n]*\\b(undo|undone|undoes|reversed?|way back)\\b', name: 'Whether it can be undone', hint: 'One row: read the help and request S-17.' },
			{ rule: 'has', re: 'E30|already paid', name: 'What happens the second time', hint: 'One row: run the command twice on the same bill.' },
			{ rule: 'not', re: '\\|\\s*(\\?|me|myself|memory|(i think|i know|everybody knows|everyone knows)[^|\\n]*)\\s*\\|\\s*(\\n|$)', name: 'Sources that somebody can open', hint: 'Name what you ran or read, in place of "me" or "I think".' },
			{ rule: 'has', under: 'missing', re: '\\bGAP\\b', name: 'A visible mark for a gap', hint: 'Under "If a fact is missing", say: write [GAP: your question].' },
			{ rule: 'has', under: 'missing', re: '(do not|don\'t|never) (guess|invent|add|fill|make)|only (these|the) facts', name: 'No guessing', hint: 'Say that the tool must not guess or add facts.' }
		],
		why: 'Each sentence of the draft can be traced to a row, and a missing row shows up as a question.',
		sample: t(`# Facts about marking a bill as paid

| Fact | Source |
|---|---|
| ´node heronbill.mjs pay B-104´ marks bill B-104 as paid | ran it on a copy |
| No command can undo it | the help text and support request S-17 |
| A second time gives "Error E30: Already paid" | ran it twice on a copy |
| A number that does not exist gives "Error E21: No such bill" | tried it with B-999 |
| An overdue bill can be marked as paid too | tried it with B-107 |

## If a fact is missing

Use only these facts. Write [GAP: your question] and do not guess.`),
		wrongs: [
			'# Facts\n\n| Fact | Source |\n|---|---|\n| Paying is quick | me |\n| node heronbill.mjs pay marks a bill as paid | me |\n| You can undo it | I think so |\n| The customer gets a receipt | me |\n| It is safe | me |\n\n## If a fact is missing\n\nUse your judgement.',
			'# Facts\n\nThe command is node heronbill.mjs pay. It cannot be undone. The second time you get E30.'
		]
	},
	'14.3': {
		kind: 'page', slug: 'checking-every-claim', title: 'Claim, source, verdict',
		prompt: 'Check the saved answer of this lesson, which was written for this course with mistakes in it. For each claim, write the source you opened or ran, and true, wrong or not found.',
		start: t(`# Claims in the saved answer

| Claim | Source | Verdict |
|---|---|---|
| Reminders are sent every night | ? | ? |
| REMIND_DAYS goes from 0 to 30 | ? | ? |
| Each bill gets one reminder | ? | ? |
| Overdue bills get a second reminder | ? | ? |
| The dry run sends nothing | ? | ? |
| The API limit can be up to 100 | ? | ? |
| pay B-109 --undo reverses a payment | ? | ? |`),
		rules: [
			{ rule: 'table', min: 6, cols: ['claim', 'source', 'verdict'], name: 'A table with claim, source and verdict', hint: 'Keep the three columns, in this order.' },
			{ rule: 'not', re: '\\|\\s*\\?\\s*\\|', name: 'No row left open', hint: 'Replace every question mark with a source and a verdict.' },
			{ rule: 'has', re: row('night', WRONG), name: 'Sending every night', hint: 'Who starts the remind command? Ask the interview, then give the verdict.' },
			{ rule: 'has', re: row('REMIND_DAYS|0 to 30', RIGHT), name: 'The range of the setting', hint: 'Search heronbill.mjs for REMIND_DAYS. Which numbers does it refuse?' },
			{ rule: 'has', re: row('one reminder', RIGHT), name: 'One reminder for each bill', hint: 'Read request S-11 or the interview.' },
			{ rule: 'has', re: row('overdue|late|second', WRONG), name: 'Overdue bills', hint: 'What happens to a bill after its date?' },
			{ rule: 'has', re: row('100', WRONG), name: 'The API limit', hint: 'Search openapi.yaml for maximum.' },
			{ rule: 'has', re: row('undo', WRONG), name: 'The undo option', hint: 'Run it on a copy, then look at the bill.' },
			{ rule: 'has', re: row('dry|sends nothing', RIGHT), name: 'The trial run', hint: 'Run remind --dry-run and look in outbox/.' }
		],
		why: 'Every claim has a place a reviewer can open, and the invented ones are out.',
		sample: t(`# Claims in the saved answer

| Claim | Source | Verdict |
|---|---|---|
| Reminders are sent every night | interview with Tomas | wrong |
| REMIND_DAYS goes from 0 to 30 | the code of the program | true |
| Each bill gets one reminder | support request S-11 | true |
| Overdue bills get a second reminder | interview with Tomas | wrong |
| The dry run sends nothing | ran ´node heronbill.mjs remind --dry-run´ | true |
| The API limit can be up to 100 | openapi.yaml, maximum 50 | wrong |
| pay B-109 --undo reverses a payment | ran it on a copy: the bill was paid | wrong |`),
		wrongs: [
			'# Claims\n\n| Claim | Source | Verdict |\n|---|---|---|\n| Reminders are sent every night | it sounds right | true |\n| REMIND_DAYS goes from 0 to 30 | read | true |\n| Each bill gets one reminder | read | true |\n| Overdue bills get a second reminder | read | true |\n| The dry run sends nothing | read | true |\n| The API limit can be up to 100 | docs/api.md | true |\n| pay B-109 --undo reverses a payment | it ran | true |',
			'# Claims\n\nMost of it looks fine. The undo is wrong.'
		]
	},
	'14.4': {
		kind: 'page', slug: 'removing-the-machine-voice', title: 'Cut the card, keep the facts',
		prompt: 'This saved answer was written for this course. Cut the opener, triplets, stacked hedges and praise. Then add the two facts it leaves out: how to write the date and the amount.',
		start: t(`# Adding bills

In today's busy world, staying organised matters more than ever. What a smart question! Heronbill gives you a robust, seamless and effortless way to add bills. It could possibly help you avoid mistakes, work faster and impress your customers. It is worth noting that you may perhaps want to run ´node heronbill.mjs add --customer C-03 --amount 120 --due 2027-03-19´. Happy billing!`),
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'ban', list: ['busy world', 'more than ever', 'smart question', 'great question', 'powerful', 'intuitive', 'seamless(ly)?', 'robust', 'effortless(ly)?', 'worth noting', 'possibly', 'perhaps', 'might want to', 'may want to', 'work faster', 'impress', 'happy billing', 'simply'], name: 'No opener, praise, triplet or stacked hedge', hint: 'Delete the sentence or the words. Say only what the reader does and gets.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs add(?=[^\\n]*--customer)(?=[^\\n]*--amount)(?=[^\\n]*--due)', name: 'The command can be copied', hint: 'Put the whole command, with its three options, in a fenced block.' },
			{ rule: 'has', in: 'prose', re: '\\bdates?\\b[^\\n]*(yyyy|year|\\d{4}-\\d\\d-\\d\\d)|year\\b[^\\n]*month|yyyy-mm-dd|\\d{4}-\\d\\d-\\d\\d,? not', name: 'How to write the date', hint: 'Read request S-02. Say it in a sentence: year, month, day.' },
			{ rule: 'has', in: 'prose', re: '\\bamounts?\\b[^\\n]*(\\bpoint\\b|\\bdot\\b|\\bperiod\\b|full stop|decimal|\\d\\.\\d\\d\\b)|\\bcommas?\\b', name: 'How to write the amount', hint: 'Read request S-09. Say it in a sentence: a point, no comma.' },
			{ rule: 'length', min: 15, max: 80, name: 'Between 15 and 80 words', hint: 'Cut until each sentence carries something.' },
			{ rule: 'sentence', max: 20, name: 'No sentence over 20 words', hint: 'Split it.' }
		],
		why: 'Every sentence left is something the reader does or needs to know.',
		sample: t(`# Add a bill

Run this command with the customer's number, the amount and the due date:

´´´bash
node heronbill.mjs add --customer C-03 --amount 1250.00 --due 2027-03-19
´´´

Write the date as year, month and day, with hyphens. Write the amount with a point before the cents and no comma. Heronbill answers with the number of the new bill, for example "B-113 added".`),
		wrongs: [
			t('# Adding bills\n\nHeronbill gives you a robust way to add bills. Write the date as 2027-03-19 and the amount with a point.\n\n´´´\nnode heronbill.mjs add --customer C-03 --amount 120 --due 2027-03-19\n´´´'),
			t('# Add a bill\n\nRun this command to add a bill for a customer. You can change the values to your own.\n\n´´´\nnode heronbill.mjs add --customer C-03 --amount 120 --due 2027-03-19\n´´´')
		]
	},
	'14.5': {
		kind: 'page', slug: 'pages-that-ai-tools-can-read', title: 'A section that stands alone',
		prompt: 'Rewrite the section so that somebody who sees nothing else can start the Heronbill API when its port is taken.',
		start: '# When it does not start\n\nAs mentioned above, something else is using it. Start it with the other number and change the address as before.',
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'has', in: 'title', re: 'E31|\\bport\\b', name: 'The heading names the problem', hint: 'Use the words of the error: E31, port in use.' },
			{ rule: 'not', re: 'as (mentioned|described|said|shown) (above|before|earlier)|see above|\\babove\\b|the other (one|number)|as before', name: 'Nothing points elsewhere in the page', hint: 'Name the thing instead.' },
			{ rule: 'has', re: '1\\.4', name: 'The version', hint: 'Say which version of Heronbill this is for.' },
			{ rule: 'has', re: 'E31[\\s\\S]*(already|another|other program|something else|in use|taken|busy)', name: 'What the error means', hint: 'Give the code E31 and say what it means: another program uses the port.' },
			{ rule: 'has', re: 'node heronbill\\.mjs serve --port +(?!4180\\b)\\d{4,5}', name: 'The whole command', hint: 'Write the command as it is typed, with a port other than 4180.' },
			{ rule: 'has', re: 'localhost:(?!4180\\b)\\d{4,5}', name: 'The new address', hint: 'Callers must use the new port too. Write the address, for example http://localhost:4181.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it.' }
		],
		why: 'A search, a tool or a person who lands here has the names they need.',
		sample: t(`# Error E31: the Heronbill API cannot start because its port is in use

In Heronbill 1.4 the API uses port 4180. Error E31 means that another program already uses that port. Start the API on another one:

´´´bash
node heronbill.mjs serve --port 4181
´´´

Programs that call the API must now use ´http://localhost:4181/v1´.`),
		wrongs: [
			'# Error E31\n\nAs described above, the port is in use. Start it with the other number.',
			t('# Port in use\n\nIn Heronbill 1.4, stop the other program, or run ´serve´ with a different port.')
		]
	},
	'14.6': {
		kind: 'answers', slug: 'what-not-to-hand-over', title: 'Give, clean, keep or person',
		prompt: 'A writer is about to use an AI tool on the Heronbill pages. For each item answer give, clean, keep or person.',
		source: 'give: public, or harmless if it were. clean: hand it over after removing names, numbers and keys. keep: do not hand it over. person: a decision or an approval, not a piece of text.',
		fields: [
			{ label: 'The list of changes in version 1.4', accept: ['give'], hint: 'Does it name a customer or hold a key?' },
			{ label: 'The file of support requests', accept: ['clean'], hint: 'It is useful, and it names people.' },
			{ label: 'The settings file with its two keys', accept: ['keep'], hint: 'What could somebody do with a key?' },
			{ label: 'The emails in the outbox folder', accept: ['keep'], hint: 'Each one holds a customer, an address and an amount, and the page does not need them.' },
			{ label: 'Whether Heronbill gets an undo command', accept: ['person'], hint: 'This is a choice about the product.' },
			{ label: 'The yes before the page is published', accept: ['person'], hint: 'Who answers for the page?' }
		],
		why: 'What identifies people or opens doors stays with you, and so do the choices.',
		sample: 'The list of changes in version 1.4: give\nThe file of support requests: clean\nThe settings file with its two keys: keep\nThe emails in the outbox folder: keep\nWhether Heronbill gets an undo command: person\nThe yes before the page is published: person',
		wrongs: [
			'The list of changes in version 1.4: give\nThe file of support requests: give\nThe settings file with its two keys: give\nThe emails in the outbox folder: clean\nWhether Heronbill gets an undo command: give\nThe yes before the page is published: give'
		]
	}
};
