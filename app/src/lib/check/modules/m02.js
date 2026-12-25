// Module 2 · Clear sentences. Interfaces: see ../README.md.
export const dir = 'm02-clear-sentences';
export const lessons = {
	'2.1': {
		kind: 'page', slug: 'one-idea-in-a-sentence', title: 'Take one long sentence apart',
		prompt: 'Split the sentence from the reminders page into short ones, and replace "the prerequisites" with the conditions themselves.',
		start: `# Reminders

Notices are then sent to the relevant clients when an invoice is about to become due, provided that the prerequisites are met, and it is also possible for a test to be performed beforehand.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'Give each idea its own sentence.' },
			{ rule: 'ban', list: ['prerequisites', 'performed', 'relevant'], name: 'The conditions are named', hint: 'Say what must be true, not that something must be true.' },
			{ rule: 'has', re: '\\brun', name: 'Says what starts it', hint: 'Reminders do not go out by themselves. Which command does somebody run?' },
			{ rule: 'has', re: '\\b(paid|unpaid|open bills?)\\b', name: 'The condition about payment', hint: 'Does a paid bill get a reminder?' },
			{ rule: 'has', re: '(\\b|_)days?\\b', name: 'The condition about time', hint: 'How close to the due date must the bill be?' },
			{ rule: 'has', re: '\\b(one|a single) reminder|only one|\\bonce\\b|\\bagain\\b|\\balready\\b|\\btwice\\b|\\bsecond\\b|no reminder yet|not been reminded|reminded before', name: 'The condition about earlier reminders', hint: 'Can a bill get two reminders? The list in section 1 has the answer.' },
			{ rule: 'has', re: 'address', name: 'The condition about the address', hint: 'What must be saved for the customer?' },
			{ rule: 'has', re: 'dry.run', name: 'The test has its name', hint: 'What is the option that shows who would get a reminder?' }
		],
		why: 'Each sentence holds one thing, so the reader can check the conditions one at a time.',
		sample: `# Who gets a reminder

Reminders go out when you run \`remind\`. An open bill gets one if it is due soon. The setting \`REMIND_DAYS\` says how soon: with 3, today or in the next three days.

A paid bill gets no reminder. A bill that already had one does not get a second. The customer needs a saved email address.

To see the list first, run \`remind --dry-run\`. It sends nothing.`,
		wrongs: [
			'# Reminders\n\nNotices are sent to the relevant clients. The invoice is about to become due. The prerequisites are met. A test can be performed beforehand.',
			'# Reminders\n\nYou run remind and then every customer gets an email about their bill, unless it is paid or there is no address or the date is more than some days away, and you can use dry-run.'
		]
	},
	'2.2': {
		kind: 'page', slug: 'name-who-does-what', title: 'Give each sentence somebody',
		prompt: 'Rewrite the five sentences so that each one says who does what. Use the real names of the files and the folder.',
		start: `# What happens when remind runs

The settings are read each time. For each reminder, a text file is written to a folder. Customers without an email address are skipped. The result is recorded in a log. After a change of the settings, a running API must be restarted.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'ban', list: ['is read', 'are read', 'is written', 'are written', 'is skipped', 'are skipped', 'is recorded', 'are recorded', 'must be restarted', 'has to be restarted', 'needs to be restarted', 'should be restarted'], name: 'Somebody does each thing', hint: 'Put the program or "you" at the start of the sentence.' },
			{ rule: 'has', in: 'prose', re: '\\b(Heronbill|it|the program|remind|the command)\\s+(also |then |only )?(keeps|stores|saves|writes|reads|puts|skips|records|leaves|adds|creates|makes|notes|logs)\\b', name: 'The program is named as the one who acts', hint: 'Start with "Heronbill reads ..." or "Heronbill writes ...".' },
			{ rule: 'has', re: 'settings\\.txt', name: 'The file with the settings', hint: 'Name the file that holds REMIND_DAYS.' },
			{ rule: 'has', re: 'outbox', name: 'The folder for the reminders', hint: 'README.md in your copy says where emails go.' },
			{ rule: 'has', re: 'heronbill\\.log', name: 'The file with the log', hint: 'It is called heronbill.log and lies next to the program.' },
			{ rule: 'has', in: 'prose', re: 'address', name: 'Still says who gets nothing', hint: 'Keep the sentence about customers without an email address.' },
			{ rule: 'has', in: 'prose', re: '\\byou\\b[^.]*\\brestart\\b|(^|[.,:?\\n]\\s*)(then |so )?restart\\b', name: 'The restart is the reader\'s job', hint: 'The program does not restart its API. Write "restart the API" or "you restart", and say when.' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'A reader can now tell which part is the program\'s work and which part is theirs.',
		sample: `# What happens when you run remind

Heronbill reads \`settings.txt\` each time. For each reminder, it writes a text file to the \`outbox/\` folder. It skips customers who have no email address. It records the result in \`heronbill.log\`.

If you change a setting while the API is running, restart the API.`,
		wrongs: [
			'# What happens when remind runs\n\nThe settings are read from settings.txt. A text file is written to outbox/. Customers without an address are skipped. The result is recorded in heronbill.log. The API must be restarted.',
			'# What happens when remind runs\n\nThere is settings.txt and there is outbox/. There is also heronbill.log. No address means no reminder. A restart may be necessary.'
		]
	},
	'2.3': {
		kind: 'page', slug: 'cutting-words-that-do-nothing', title: 'Say it in half the words',
		prompt: 'Cut the two sentences to what the reader can use. Keep the facts.',
		start: `# What the log records

It should be noted that each and every reminder that is sent by Heronbill is recorded in the log. In the event that a customer does not have an email address, no reminder is sent, and this is also recorded, so that the shop is in a position to call the customer.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Keep the title.' },
			{ rule: 'length', min: 18, max: 36, name: '18 to 36 words', hint: 'The draft has 52. Keep the facts and drop the packing.' },
			{ rule: 'ban', list: ['it should be noted', 'note that', 'each and every', 'in the event', 'in a position to', 'is sent by', 'in order to'], name: 'The empty phrases are gone', hint: 'Remove the phrase, or use the one word that does its work.' },
			{ rule: 'has', in: 'prose', re: '\\blogs?\\b', name: 'Still says where it is recorded', hint: 'Keep the fact about the log.' },
			{ rule: 'has', in: 'prose', re: 'remind', name: 'Still says what is recorded', hint: 'Keep the fact that each reminder is in the log.' },
			{ rule: 'has', in: 'prose', re: '\\b(no|not|without|missing)\\b[^.]*\\baddress', name: 'Still names the condition', hint: 'Which customers get no reminder?' },
			{ rule: 'has', in: 'prose', re: '\\b(call|phone|ring|contact|reach)', name: 'Still gives the reason', hint: 'What can the shop do with the entry in the log?' }
		],
		why: 'Fewer words, the same facts, and the reader reaches them sooner.',
		sample: `# What the log records

Heronbill records each reminder in the log. A customer without an email address gets none, and the log shows that too, so that the shop can call.`,
		wrongs: [
			'# What the log records\n\nIt should be noted that Heronbill records reminders in the log. In the event of a missing address, this is recorded so that the shop can call.',
			'# What the log records\n\nHeronbill has a log. It records each reminder that goes out to a customer, on every day of the week.'
		]
	},
	'2.4': {
		kind: 'page', slug: 'plain-words-for-readers-with-another-first-language', title: 'Plain words for adding a bill',
		prompt: 'Rewrite the note for a reader who learned English at school: common words, one meaning each, and examples to copy.',
		start: `# Add a bill

Prior to utilising \`add\`, figure out the customer code. Ensure amount is devoid of thousands separators. Should the date be off, Heronbill bails out with E14.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Keep the title.' },
			{ rule: 'ban', list: ['prior to', 'utilise', 'utilising', 'utilize', 'utilizing', 'figure out', 'ensure', 'devoid', 'bails', 'bail out', 'be off', 'is off'], name: 'Common words', hint: 'Say what you would say to a person across the table: before, use, find, wrong.' },
			{ rule: 'has', re: '\\bC-\\d\\d\\b', name: 'A customer code to look at', hint: 'Run node heronbill.mjs bill B-101 in your copy. The line "customer" shows a code.' },
			{ rule: 'has', re: '(?<![\\d.,])\\d+\\.\\d\\d\\b', name: 'An amount to copy', hint: 'Show the form, for example 1250.00, and say what must not be in it.' },
			{ rule: 'has', re: '\\b\\d{4}-\\d\\d-\\d\\d\\b', name: 'A date to copy', hint: 'Show the form that Heronbill takes: year, month, day.' },
			{ rule: 'has', in: 'prose', re: '\\b(if|when)\\b', name: 'The condition starts with a common word', hint: '"Should the date be ..." is hard to read. Start with "If".' },
			{ rule: 'has', re: '\\bE14\\b', name: 'The exact name of the error', hint: 'Names in the program stay exactly as they are.' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'Every word has one common meaning here, the examples show the form, and the names from the program are untouched.',
		sample: `# Add a bill

Before you use \`add\`, find the code of the customer, for example \`C-01\`.

Write the amount with a point before the cents, for example \`1250.00\`. Put nothing between the thousands. Write the date with the year first, for example \`2027-04-12\`.

If the date is wrong, Heronbill shows the error E14 and does not add the bill.`,
		wrongs: [
			'# Add a bill\n\nBefore utilising add, find the customer code. Ensure the amount has no thousands separators. If the date is off, you get E14.',
			'# Add a bill\n\nFind the customer. Write the amount and the date in the right form. If something is wrong, you get an error.'
		]
	},
	'2.5': {
		kind: 'page', slug: 'one-name-for-one-thing', title: 'One name for each thing',
		prompt: 'Rewrite the paragraph with one name for each thing, the name the program uses. Keep the word invoice once, for readers who search for it.',
		start: `# Before the due date

Notices are sent to clients about an invoice before it is due. A client without an address gets no notice. An invoice that is paid gets no notice.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'has', in: 'prose', re: '\\bbills?\\b', name: 'The thing to pay is a bill', hint: 'Run node heronbill.mjs help. Which word does the program use?' },
			{ rule: 'has', in: 'prose', re: '\\bcustomers?\\b', name: 'The person is a customer', hint: 'The command add asks for a --customer.' },
			{ rule: 'has', in: 'prose', re: '\\breminders?\\b', name: 'The message is a reminder', hint: 'The command is called remind.' },
			{ rule: 'ban', list: ['client', 'clients', 'notice', 'notices'], name: 'No second names', hint: 'Replace client and notice everywhere, the title too.' },
			{ rule: 'has', re: '\\binvoices?\\b', name: 'The search word is there', hint: 'Readers type "invoice". Say once that a bill is what some call an invoice.' },
			{ rule: 'not', re: 'invoice[\\s\\S]*invoice', name: 'Only once', hint: 'Use bill everywhere else.' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader meets one word for each thing, and the reader who searches with another word still arrives.',
		sample: `# Reminders for bills

Heronbill can send a customer a reminder about a bill before it is due. Some people call a bill an invoice.

A customer without an email address gets no reminder. A paid bill gets no reminder.`,
		wrongs: [
			'# Reminders\n\nA reminder is sent to the client about a bill or invoice. A customer without an address gets no notice.',
			'# Reminders for bills\n\nHeronbill sends a customer a reminder about a bill. A paid bill gets no reminder.'
		]
	},
	'2.6': {
		kind: 'page', slug: 'tone-calm-direct-never-simply', title: 'Calm and direct',
		prompt: 'Rewrite the note so that it is calm and direct: the risk first, then the command, and no word about how easy it is.',
		start: `# Mark a bill as paid

Simply run the pay command, it is super easy! Obviously there is no undo, so please kindly double-check. Wrong bill? Don't worry, just contact support! For more information click [here](reminders.md).`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'ban', list: ['simply', 'just', 'super', 'easy', 'easily', 'obviously', 'of course', 'don\'t worry', 'don’t worry', 'kindly', 'please'], name: 'No words that judge, cheer or plead', hint: 'Delete each one and read the sentence again. It still says what to do.' },
			{ rule: 'not', in: 'prose', re: '!(?=\\s|$)', name: 'No exclamation mark', hint: 'End the sentence with a full stop.' },
			{ rule: 'codeBlock', re: 'node heronbill\\.mjs pay B-1\\d\\d', name: 'A command the reader can run', hint: 'Put the whole command with the number of a bill in a code block, for example B-102.' },
			{ rule: 'has', re: '(undo|undone|revers|no way back|take (it|this|that) back)[\\s\\S]*node heronbill\\.mjs pay', name: 'The risk stands before the step', hint: 'Say plainly that there is no command to undo this, above the command.' },
			{ rule: 'has', re: '\\]\\([^)\\s]*reminders\\.md\\)', name: 'The link to the reminders page stays', hint: 'Keep a link to reminders.md.' },
			{ rule: 'linkText', name: 'The link says where it leads', hint: 'Replace "here" with what the reader finds there.' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader meets the risk before the step, knows what to do, and is not told how to feel about it.',
		sample: `# Mark a bill as paid

There is no command to undo this. Check the number of the bill first:

\`\`\`bash
node heronbill.mjs bill B-102
\`\`\`

Then mark it as paid:

\`\`\`bash
node heronbill.mjs pay B-102
\`\`\`

Heronbill answers \`B-102 paid\`. If you marked the wrong bill, write to support.

A paid bill gets no reminder. Read [who gets a reminder](reminders.md).`,
		wrongs: [
			'# Mark a bill as paid\n\nJust run this. It is easy.\n\n```bash\nnode heronbill.mjs pay B-102\n```\n\nThere is no undo. See [here](reminders.md).',
			'# Mark a bill as paid\n\n```bash\nnode heronbill.mjs pay B-102\n```\n\nCareful, there is no command to undo this. Read [who gets a reminder](reminders.md).'
		]
	}
};
