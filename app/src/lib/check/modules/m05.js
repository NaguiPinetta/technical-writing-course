// Module 5 · Requirements. Interfaces: see ../README.md.
export const dir = 'm05-requirements';
export const lessons = {
	'5.1': {
		kind: 'answers', slug: 'what-a-requirement-is-and-what-it-is-not', title: 'Sort five sentences',
		prompt: 'Say what each sentence is: a wish, a requirement, a design, a task or a fact.',
		source: `A. The remind command leaves out a bill that is overdue.
B. "Late bills. Somebody has to tell people."
C. Tomas writes the new email before the end of March.
D. Save the date in a new field in data/bills.json.
E. A customer with an overdue bill must be told the amount and the date it was due.`,
		fields: [
			{ label: 'A', accept: ['fact'], hint: 'You can check it today: is B-107 in the list that the remind command shows?' },
			{ label: 'B', accept: ['wish'], hint: 'Somebody says what they hope for. Can two people test it the same way?' },
			{ label: 'C', accept: ['task'], hint: 'It names a person and a time.' },
			{ label: 'D', accept: ['design', 'solution'], hint: 'Look at the words "field" and "file". Do they say what is needed, or how to build it?' },
			{ label: 'E', accept: ['requirement'], hint: 'It says what must be true for the customer, and leaves open how.' }
		],
		why: 'A requirement says what has to be true of the product, so that the others have something to be measured against.',
		sample: 'A: fact\nB: wish\nC: task\nD: design\nE: requirement',
		wrongs: ['A: requirement\nB: requirement\nC: task\nD: requirement\nE: requirement', 'A: wish\nB: requirement\nC: task\nD: design\nE: wish']
	},
	'5.2': {
		kind: 'page', slug: 'from-a-wish-to-a-requirement', title: 'Turn the wish into requirements',
		prompt: 'Replace R1 with at least two requirements about late bills. Say who is told or can do something, which bills it is about, and what is known afterwards. Keep each requirement on one line. More than one solution is right.',
		source: `From the wish list, 9 March: "Late bills. Somebody has to tell people."
From the support requests, 10 March: "Reminders are on but it sent nothing for B-107." Rui's answer: "B-107 is overdue. Reminders only go out before the due date."
Tomas, 4 March: "It is a reminder before the date, not a warning after it. I think we should have both, but we do not."`,
		start: `# Tell people about late bills

R1: Late bills should be handled in an easy way.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'requirements', min: 2, check: false, name: 'Two numbered requirements that two people read the same way', hint: 'Write "R1: " and "R2: ", one line each, with one of must, should or may. Replace words such as "easy".' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\b(Ines|Rui|shop|customers?|person|people|somebody|someone|anyone|whoever|owner|user|staff)\\b', name: 'Says who', hint: 'Name the person who is told, or who can do something: the customer, or Ines.' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\b(overdue|late|due date|past due)\\b', name: 'Says which bills', hint: 'Heronbill calls a late bill "overdue".' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\b(amounts?|how much|how many|numbers?|names?|dates?|days?|list|which|when|once|twice)\\b', name: 'Says what is known afterwards', hint: 'What does the person then know: the amount, the date, which bills? How would Ines see that it has happened?' },
			{ rule: 'not', in: 'prose', re: '\\b(bills\\.json|JSON|database|button|field|column)\\b', name: 'Says what, not how', hint: 'Leave files, fields and buttons to the spec.' }
		],
		why: 'Somebody can now build it in more than one way, and each way can be measured against the same lines.',
		sample: `# Tell people about late bills

R1: A customer with an overdue bill must be told the bill number, the amount and the date it was due.

R2: After a customer has been told, Ines must be able to see on which day it happened.

R3: A customer who has paid must not be told that the bill is late.

Question for Ines: is a customer told once, or again after some time?
`,
		wrongs: [
			'# Late bills\n\nR1: Late bills must be handled.\n\nR2: The system should be user friendly.',
			'# Late bills\n\nR1: Customers must be told about late bills.\n\nR2: Ines must be told as well.',
			'# Late bills\n\nR1: Heronbill must have a button for overdue bills.\n\nR2: The date must go into a new field in bills.json for each customer.'
		]
	},
	'5.3': {
		kind: 'page', slug: 'what-it-does-and-how-well-speed-limits-safety', title: 'Faster and nicer, in numbers',
		prompt: 'Turn the wish about reminders into three requirements: at least one says what the command does, and at least one gives a number and the condition it holds under.',
		source: `From the wish list: "The reminders should be faster and nicer."
The email today says: who it is from, the bill number, the amount, the currency and the due date. It does not say how to reach the shop.
The shop runs "node heronbill.mjs remind" every morning. The practice data has 12 bills.`,
		start: `# Better reminders

R1: The reminders should be faster and nicer.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'requirements', min: 3, check: false, name: 'Three requirements without vague words', hint: 'Write "R1: ", "R2: " and "R3: ", one line each, with one of must, should or may.' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\b(send|write|skip|say|name|show|include|contain|give|list|carry|carries|tell|state|print)s?\\b', name: 'One says what it does', hint: 'For example: what does the email say, or what does the command send?' },
			{ rule: 'has', re: '(^|\\n)(?=\\W*R\\d)(?=[^\\n]*\\b(?:\\d[\\d,.]*|one|two|three|four|five|ten)\\s*(milliseconds?|ms\\b|seconds?|minutes?|words?|lines?|characters?))', name: 'One has a number with a unit', hint: 'Seconds for the command, or words for the email.' },
			{ rule: 'has', re: '(^|\\n)(?=\\W*R\\d)(?=[^\\n]*\\b(?:\\d[\\d,.]*|one|two|three|four|five|ten)\\s*(milliseconds?|ms\\b|seconds?|minutes?|words?|lines?|characters?))(?=[^\\n]*(\\b(with|when|on|for|under|while|if|at)\\b|\\d (bills|reminders|emails|customers)))', name: 'The number has its condition', hint: 'On the same line, say when it holds, for example "With 1,000 bills, ...".' }
		],
		why: 'Somebody can now measure it and get a yes or a no.',
		sample: `# Better reminders

R1: Each reminder must say the bill number, the amount, the due date and how to reach the shop.

R2: With 1,000 bills in the data, the remind command must finish within 5 seconds on the shop computer.

R3: The text of a reminder should have 60 words or fewer for every customer.
`,
		wrongs: [
			'# Better reminders\n\nR1: The reminders must be fast.\n\nR2: The email should look modern.\n\nR3: It may be flexible.',
			'# Better reminders\n\nR1: The command must send reminders.\n\nR2: The command must run within 5 seconds.\n\nR3: The email should be short.'
		]
	},
	'5.4': {
		kind: 'page', slug: 'words-that-bind-must-should-may', title: 'Say what binds',
		prompt: 'Rewrite the four lines so that each uses exactly one of must, should or may, and all three words appear. Say that the late notice is planned.',
		start: `# The late notice: requirements

R1: The late notice will say the bill number, the amount and the date the bill was due.

R2: It needs to go only to customers with an overdue bill.

R3: Ideally Ines sees the list of customers before anything is sent.

R4: It could name the day the reminder was sent.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'requirements', min: 4, check: false, name: 'Four lines with one binding word each', hint: 'Each "R" line needs exactly one of must, should or may.' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\bmust\\b', name: 'At least one "must"', hint: 'Which line would make you reject the release if it were missing?' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\bshould\\b', name: 'At least one "should"', hint: 'Which line do you expect, but could drop with a written reason? If there is none, add an R5.' },
			{ rule: 'has', re: '(^|\\n)\\W*R\\d+[^\\n]*\\bmay\\b', name: 'At least one "may"', hint: 'Which line is allowed, and nobody waits for it? If there is none, add an R5.' },
			{ rule: 'not', in: 'prose', re: '\\b(will|could|shall|ideally|needs? to|has to)\\b', name: 'No other words of force', hint: 'Replace "will", "needs to", "ideally" and "could".' },
			{ rule: 'has', re: '\\b(planned|proposed|not built|not yet|no version|does not (have|exist|send))\\b', name: 'Says it is not built', hint: 'Add one sentence: the late notice is planned.' }
		],
		why: 'A builder can now see what has to be there, what is expected and what is free.',
		sample: `# The late notice: requirements

The late notice is planned. Heronbill does not have it today.

R1: The late notice must say the bill number, the amount and the date the bill was due.

R2: The late notice must go only to customers with an overdue bill.

R3: Ines should see the list of customers before anything is sent.

R4: The late notice may name the day the reminder was sent.
`,
		wrongs: [
			'# The late notice\n\nThe late notice is planned.\n\nR1: It must say the amount.\n\nR2: It must go to customers with an overdue bill.\n\nR3: It must show the list first.\n\nR4: It must name the day of the reminder.',
			'# The late notice\n\nR1: It must and should say the amount.\n\nR2: It will go to late customers.\n\nR3: It may show a list.\n\nR4: It could name the day.'
		]
	},
	'5.5': {
		kind: 'page', slug: 'edge-cases-and-what-is-out-of-scope', title: 'Walk the edges',
		prompt: 'Add a table of at least four edge cases for the planned late notice, and a part that says what is out of scope and why. What happens in each case is your decision.',
		source: `The late notice is planned: an email to a customer whose bill is overdue.
Heronbill saves an id, a name and an email address for each customer. Dora Novak has no address saved.
A bill that is due today counts as open. It is overdue from the next day.`,
		start: `# The late notice: edges

The planned late notice goes to customers with an overdue bill. It handles all cases.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'table', min: 4, cols: ['case|situation', 'happens|answer|result|does'], name: 'A table of four cases', hint: 'Use two columns, "Case" and "What happens", with four rows or more.' },
			{ rule: 'has', re: '\\|[^\\n]*(\\b(no|without)\\b[^|\\n]*(e-?mail|address)|(e-?mail|address)[^|\\n]*(missing|empty|not saved|not there)|Dora)', name: 'A customer without an address', hint: 'Dora Novak has no address saved. What happens when her bill is late?' },
			{ rule: 'has', re: '\\|[^\\n]*\\b(paid|pays|payment)\\b', name: 'A bill that has been paid', hint: 'What if the money arrives shortly before the notice goes out?' },
			{ rule: 'has', re: '\\|[^\\n]*(remind|second|twice|\\bagain\\b|(already|before|earlier)[^|\\n]*(notice|told|sent)|(notice|told|sent)[^|\\n]*(already|before|earlier|yesterday))', name: 'A message that went out before', hint: 'What if the customer had a reminder, or a late notice, for this bill already?' },
			{ rule: 'has', in: 'headings', re: 'out of scope|not (in|part of) this|will not', name: 'A part for what is out', hint: 'Add "## Out of scope".' },
			{ rule: 'has', under: 'out of scope|not (in|part of) this|will not', re: '\\b(because|since)\\b', name: 'With a reason', hint: 'After an item you leave out, write "because" and the reason.' }
		],
		why: 'The builder does not have to guess at the edges, and nobody waits for things that were never planned.',
		sample: `# The late notice: edges

The late notice is planned: an email to a customer whose bill is overdue.

## Edge cases

| Case | What happens |
|---|---|
| The customer has no email address | No notice; the command names the bill as skipped |
| The bill was paid before the command runs | No notice |
| The customer had a reminder for this bill before the due date | The notice still goes out |
| A late notice for this bill has gone out already | No second notice |
| The bill is due today | No notice; it is overdue from tomorrow |

## Out of scope

- Adding a fee to a late bill, because Ines has not asked for one.
- Telling customers by phone, because Heronbill saves no phone numbers.
`,
		wrongs: [
			'# The late notice\n\nThe notice handles all edge cases correctly.\n\n## Out of scope\n\nEverything else.',
			'# The late notice\n\n| Case | What happens |\n|---|---|\n| Normal | It works |\n| Error | An error |\n| Strange | It is handled |\n| Other | It depends |\n\n## Out of scope\n\n- Fees.'
		]
	},
	'5.6': {
		kind: 'page', slug: 'acceptance-checks-anyone-can-run', title: 'Checks somebody else can run',
		prompt: 'Give both requirements a line "Check: …" that names where to start, the commands, the bill and what the screen should show. The command unpay is planned, so these checks fail today.',
		norun: true,
		start: `# Undo a payment: acceptance checks

R1: After the planned command unpay, a bill that is past its due date must be overdue.
Check: it works.

R2: The command must keep the date of a reminder that was sent.
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'requirements', min: 2, name: 'Each requirement has its check', hint: 'Under each "R" line, write "Check: " and at least a few words.' },
			{ rule: 'has', re: '(^|\\n)\\W*Check:[^\\n]*(fresh|new|clean|unused) copy', times: 2, name: 'Each check says where to start', hint: 'Start with "Check: on a fresh copy, ...".' },
			{ rule: 'has', re: '(^|\\n)\\W*Check:[^\\n]*node heronbill\\.mjs unpay B-\\d{3}', times: 2, name: 'Each check names the command and the bill', hint: 'Write the whole command, for example node heronbill.mjs unpay B-105.' },
			{ rule: 'has', re: '(^|\\n)\\W*Check:[^\\n]*\\b(expect|shows?|prints?|says?|answers?|see|displays?)\\b[^\\w\\n]+\\w+', times: 2, name: 'Each check says what to expect', hint: 'End with what the screen shows: a line, a status or a date.' },
			{ rule: 'has', re: '(^|\\n)\\W*Check:[^\\n]*(\\bpay B-10([27])\\b[^\\n]*unpay B-10\\3|unpay B-10[13])\\b[^\\n]*overdue', name: 'The first check uses a paid bill that is past its date', hint: 'B-107 was due on 8 March: pay it first, then remove the payment, and expect "overdue". B-101 and B-103 are past their dates and paid from the start.' },
			{ rule: 'has', re: '(^|\\n)\\W*Check:[^\\n]*remind[^\\n]*unpay[^\\n]*remind', name: 'The second check starts with a reminder', hint: 'Set REMIND_DAYS=3, run remind, pay B-105, remove the payment, look at the bill, and expect the date in "reminded".' }
		],
		why: 'Somebody who never heard the conversation can run them and say yes or no.',
		sample: `# Undo a payment: acceptance checks

R1: After the planned command unpay, a bill that is past its due date must be overdue.
Check: on a fresh copy, run \`node heronbill.mjs pay B-107\`, then \`node heronbill.mjs unpay B-107\`, then \`node heronbill.mjs bill B-107\`, and expect the status "overdue".

R2: The command must keep the date of a reminder that was sent.
Check: on a fresh copy, set \`REMIND_DAYS=3\` in \`settings.txt\`, run \`node heronbill.mjs remind\`, then \`node heronbill.mjs pay B-105\`, then \`node heronbill.mjs unpay B-105\`, then \`node heronbill.mjs bill B-105\`, and expect the date 2027-03-10 in "reminded".
`,
		wrongs: [
			'# Checks\n\nR1: After unpay, a late bill must be overdue.\nCheck: test that undo works correctly.\n\nR2: The command must keep the reminder date.\nCheck: test the reminder case too.',
			'# Checks\n\nR1: After unpay, a late bill must be overdue.\nCheck: on a fresh copy, run node heronbill.mjs unpay B-107 and expect the status overdue.\n\nR2: The command must keep the reminder date.\nCheck: on a fresh copy, run node heronbill.mjs unpay B-105 and see.'
		]
	},
	'5.7': {
		kind: 'answers', slug: 'keeping-requirements-in-step-with-the-product', title: 'Compare the old plan with the program',
		prompt: 'Read the old plan, then say what version 1.4 does. Use your copy of Heronbill.',
		source: `# Plan for reminders (1.3), 2 November 2026
- Reminders run by themselves every night at 02:00.
- The setting is REMINDER_DELAY, from 0 to 60 days.
- A customer can get up to three reminders for a bill.
- Late bills get a reminder with a different text.
Status: partly built. Never updated after the release.`,
		fields: [
			{ label: 'Name of the setting', accept: ['REMIND_DAYS'], hint: 'Open settings.txt.' },
			{ label: 'Highest number of days', value: 30, hint: 'Set 31 and run the remind command with --dry-run.' },
			{ label: 'Reminders for one bill from the command', value: 1, hint: 'Run remind twice and compare the lines.' },
			{ label: 'The remind command includes late bills', accept: ['no'], hint: 'Look for B-107, which was due on 8 March.' }
		],
		why: 'No line of the old plan matches the program. A status on each line would have shown it.',
		sample: 'Name of the setting: REMIND_DAYS\nHighest number of days: 30\nReminders for one bill from the command: 1\nThe remind command includes late bills: no',
		wrongs: ['Name of the setting: REMINDER_DELAY\nHighest number of days: 60\nReminders for one bill from the command: 3\nThe remind command includes late bills: yes']
	}
};
