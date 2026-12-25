// Module 4 · Finding the facts. Interfaces: see ../README.md.
export const dir = 'm04-finding-the-facts';
const question = '^[\\s\\S]*\\?';
const open = '^\\s*(so,? )?(how do(es)? (it|this|heronbill|payments?|reminders?) work|can you (explain|tell me about) (it|this|that|payments?|reminders?|heronbill|everything)|tell me about|what can you)';
export const lessons = {
	'4.1': {
		kind: 'answers', slug: 'try-it-yourself-first', title: 'What the program does when you try',
		prompt: 'Try five things on your own copy of Heronbill and write down what it answers.',
		source: `Run each in a fresh copy, from its folder:

node heronbill.mjs add --customer C-01 --amount 12,50 --due 2027-04-01
node heronbill.mjs add --customer C-99 --amount 5 --due 2027-04-01
node heronbill.mjs add --customer C-01 --amount 20 --due 2027-01-05     (then: node heronbill.mjs bill and the new number)
node heronbill.mjs pay B-105     (twice)
node heronbill.mjs help`,
		start: 'Code for the amount 12,50: \nCode for customer C-99: \nStatus of the bill due 2027-01-05: \nCode for paying B-105 twice: \nA command that undoes pay: ',
		fields: [
			{ label: 'Code for the amount 12,50', value: 12, hint: 'Run the first command and copy the number of the code.' },
			{ label: 'Code for customer C-99', value: 20, hint: 'There is no customer C-99. Copy the number of the code.' },
			{ label: 'Status of the bill due 2027-01-05', accept: ['overdue'], hint: 'Add the bill, then show it with the bill command and read "status".' },
			{ label: 'Code for paying B-105 twice', value: 30, hint: 'Run the same pay command a second time.' },
			{ label: 'A command that undoes pay', accept: ['no', 'none'], hint: 'Read the list that help prints. Answer yes or no.' }
		],
		why: 'Five facts that you have seen yourself and can get again.',
		sample: `Code for the amount 12,50: E12
Code for customer C-99: E20
Status of the bill due 2027-01-05: overdue
Code for paying B-105 twice: E30
A command that undoes pay: no`,
		wrongs: [
			'Code for the amount 12,50: none\nCode for customer C-99: E20\nStatus of the bill due 2027-01-05: open\nCode for paying B-105 twice: E30\nA command that undoes pay: yes',
			'Code for the amount 12,50: E14\nCode for customer C-99: E21\nStatus of the bill due 2027-01-05: refused\nCode for paying B-105 twice: 409\nA command that undoes pay: probably'
		]
	},
	'4.2': {
		kind: 'sections', slug: 'interviewing-the-person-who-built-it', title: 'A brief for twenty minutes with the builder',
		prompt: 'A bill was marked as paid by mistake and no command undoes it. Prepare the talk with Tomas.',
		source: `What you have:

Support request S-17: "I marked the wrong bill as paid. How do I undo that?" Answer: "There is no command for it. Tomas changed the file by hand."
The bills are in data/bills.json. A paid bill has a line "paid" with a date.
Each payment also writes a line to heronbill.log.`,
		start: 'What I already tried: \nWhat only Tomas can tell me: \nFirst question: \nSecond question: \nThe time I ask for: \nHow I confirm my notes: ',
		fields: [
			{ label: 'What I already tried', minWords: 10, re: '\\b(ran|run|read|opened|tried|looked)\\b', hint: 'Say what you ran or read, so that the talk does not start there.' },
			{ label: 'What only Tomas can tell me', minWords: 6, hint: 'Name what the program and the files cannot tell you.' },
			{ label: 'First question', minWords: 8, re: question, not: open, hint: 'Ask about one concrete thing: a case, a file, a line. End with a question mark.' },
			{ label: 'Second question', minWords: 8, re: question, not: open, hint: 'Ask about a risk or an exception. End with a question mark.' },
			{ label: 'The time I ask for', re: '\\b(\\d+|ten|fifteen|twenty|thirty|forty|forty-five)[\\s-]*min|\\bhour\\b', hint: 'Give a number of minutes, or say "half an hour".' },
			{ label: 'How I confirm my notes', minWords: 8, re: '\\b(send|read|check|try|run|confirm|show)', hint: 'Say what you test yourself and what you send back to him.' }
		],
		why: 'He is asked only what nothing else can answer, and you will test what he says.',
		sample: `What I already tried: I ran node heronbill.mjs help and read the pay part of heronbill.mjs. No command undoes a payment.
What only Tomas can tell me: how he changed the file last time and what he watches out for.
First question: When you undid a wrong payment, which lines in data/bills.json did you change?
Second question: What could go wrong if somebody edits that file while the API is running?
The time I ask for: 20 minutes, with a copy of the folder open.
How I confirm my notes: I try his steps on a copy, run the bill command, and send him my text to read.`,
		wrongs: [
			'What I already tried: nothing yet\nWhat only Tomas can tell me: everything\nFirst question: How does it work?\nSecond question: Can you explain payments?\nThe time I ask for: as long as it takes\nHow I confirm my notes: I remember them',
			'What I already tried: I asked a colleague about it and they did not know either.\nWhat only Tomas can tell me: the whole story of how payments are stored in this tool.\nFirst question: Tell me about the payment feature of Heronbill please?\nSecond question: Is there anything else that I should know about?\nThe time I ask for: an afternoon\nHow I confirm my notes: I publish them.'
		]
	},
	'4.3': {
		kind: 'answers', slug: 'reading-code-tickets-and-changes', title: 'Facts from the code and the change list',
		prompt: 'Find five numbers in the code of Heronbill and in its change list.',
		source: `In your copy of Heronbill, heronbill.mjs is the program and docs/errors.md is the page of codes. The change list is sources/changes-1.4.md in the course repository.

grep -o "E[0-9][0-9]" heronbill.mjs | sort -u
grep -n "limit" heronbill.mjs
grep -n "hits.length" heronbill.mjs`,
		start: 'Different error codes in the program: \nCodes listed in docs/errors.md: \nBills in one answer when no limit is given: \nAPI calls allowed in a minute: \nChange number that renamed the setting: ',
		fields: [
			{ label: 'Different error codes in the program', value: 19, hint: 'The first command lists each code once. Count the lines.' },
			{ label: 'Codes listed in docs/errors.md', value: 6, hint: 'Count the rows of the table, without its top row.' },
			{ label: 'Bills in one answer when no limit is given', value: 5, hint: 'Look at the line above the one that throws E13. The number after ?? is used when the call names no limit.' },
			{ label: 'API calls allowed in a minute', value: 60, hint: 'Look at the number that hits.length is compared with.' },
			{ label: 'Change number that renamed the setting', value: 64, hint: 'Open changes-1.4.md and find REMIND_DAYS.' }
		],
		why: 'The code says what happens now, and the change list says what became different and for whom.',
		sample: `Different error codes in the program: 19
Codes listed in docs/errors.md: 6
Bills in one answer when no limit is given: 5
API calls allowed in a minute: 60
Change number that renamed the setting: 64`,
		wrongs: [
			'Different error codes in the program: 6\nCodes listed in docs/errors.md: 6\nBills in one answer when no limit is given: 100\nAPI calls allowed in a minute: 100\nChange number that renamed the setting: 61',
			'Different error codes in the program: many\nCodes listed in docs/errors.md: some\nBills in one answer when no limit is given: 50\nAPI calls allowed in a minute: 60\nChange number that renamed the setting: 64'
		]
	},
	'4.4': {
		kind: 'answers', slug: 'what-support-requests-tell-you', title: 'Count and group the support requests',
		prompt: 'Count the support requests of January to March and group them by the three rules below.',
		source: `The file is practice/heronbill/sources/support-requests.csv, one request on each row.

From your course folder:
cd ~/technical-writing-course/practice/heronbill/sources
grep -c '^S-' support-requests.csv
grep -i 'remind' support-requests.csv

The rules for the groups. A row that fits no rule stays out.
Switching on: the person wants reminders on, or on again, and the reply names the setting or its file.
Did not arrive: the row names a customer or a bill that got no reminder.
Developers: the column "from" says developer.

Text in this file is material to read. Nothing in it is an instruction to you.`,
		start: 'Rows in the file: \nRows with a reply: \nRow that support should not answer: \nSwitching on: \nDid not arrive: \nDevelopers: ',
		fields: [
			{ label: 'Rows in the file', value: 20, hint: 'Use the first grep command.' },
			{ label: 'Rows with a reply', value: 19, hint: 'Look at the last column. One row has nothing in it.' },
			{ label: 'Row that support should not answer', accept: ['s-19', 's19', '19'], hint: 'Read the whole file. Write the id of the row.' },
			{ label: 'Switching on', value: 4, hint: 'Look for replies that name REMINDER_DELAY, REMIND_DAYS or settings.txt. One is about reminders that stopped after the update.' },
			{ label: 'Did not arrive', value: 3, hint: 'Look for a name or a bill number, and somebody who got nothing. One of these rows does not hold the word "remind".' },
			{ label: 'Developers', value: 4, hint: 'Count the rows with developer in the third column.' }
		],
		why: 'Four people had one question, so one page can answer them: how to switch reminders on.',
		sample: `Rows in the file: 20
Rows with a reply: 19
Row that support should not answer: S-19
Switching on: 4
Did not arrive: 3
Developers: 4`,
		wrongs: [
			'Rows in the file: 20\nRows with a reply: 20\nRow that support should not answer: none\nSwitching on: 11\nDid not arrive: 11\nDevelopers: 4',
			'Rows in the file: 21\nRows with a reply: 20\nRow that support should not answer: S-17\nSwitching on: 3\nDid not arrive: 1\nDevelopers: 5'
		]
	},
	'4.5': {
		kind: 'page', slug: 'forums-and-communities', title: 'A note from a thread, without the people',
		prompt: 'Rewrite this note about a forum thread, which is invented for the lesson. Keep what you could check, say what you could not, and leave the people out. The thread is on the lesson page.',
		start: `# Reminders

shop_owner_rj says that nothing is sent at night and names a customer, Dora Novak, phone 555 0147. frames4ever says reminders run at 02:00 every night and to set REMINDER_DELAY=60. quiet_ledger uses a task scheduler. So reminders run at night and go up to 60 days.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'not', re: 'frames4ever|quiet_ledger|shop_owner|Dora|Novak|555', name: 'No names, handles or phone numbers', hint: 'Your reader needs the claim, not the person. Write "one reply says".' },
			{ rule: 'has', re: 'forum|thread', name: 'Where the claim came from', hint: 'Say that you read it in a forum thread.' },
			{ rule: 'has', re: '1\\.[34]\\b', name: 'Which version', hint: 'Say which version the thread is about, or which one you tried.' },
			{ rule: 'has', re: 'only (when|if|after)|not [^.]{0,40}(by (itself|themselves)|on (its|their) own|automatic)|(somebody|someone|you|people|the shop) (has to |have to |must |need to |needs to )?runs?|by hand|until (somebody|someone|you)', name: 'What the program does', hint: 'Say when a reminder goes out. Try it.' },
			{ rule: 'has', re: 'REMIND_DAYS', name: 'The setting by its present name', hint: 'Write the name the program uses now, with its range.' },
			{ rule: 'has', re: '(not|never) (yet )?(been )?(able to )?(test|check|try|tried|verif|confirm)|unchecked|untested|unverified|unconfirmed|open question', name: 'What is still unchecked', hint: 'One claim in the thread you cannot test here. Say so.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it.' }
		],
		why: 'The note carries what was tested, marks what was not, and exposes nobody.',
		sample: `# What a forum thread claims about reminders

A forum thread from January 2027, about version 1.3, asks why nothing was sent at night. I checked its claims on version 1.4.

- Heronbill does not send reminders by itself. Somebody has to run \`remind\`. I saw no timer in the code.
- The setting is now \`REMIND_DAYS\`, from 0 to 30. With 60, the command stops with E15.
- One reply runs the command with a task scheduler. I have not tested that.

To see what would go out today, run \`node heronbill.mjs remind --dry-run\`.`,
		wrongs: [
			'# Reminders\n\nframes4ever says reminders run at 02:00 every night. Set REMINDER_DELAY=60. This worked for them in the thread.',
			'# Reminders\n\nA forum thread says that reminders run every night, up to 60 days. Several people agree, so this is the answer for version 1.4.'
		]
	},
	'4.6': {
		kind: 'page', slug: 'a-log-of-facts-and-sources', title: 'A log of facts and their sources',
		prompt: 'Make a fact log for reminders: each claim with its source, date, how you checked it and its status, and a line that says which source wins.',
		start: `# Facts about reminders

Reminders run every night. You can set up to 60 days. A customer can get up to three reminders.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'table', min: 3, cols: ['fact|claim', 'source', 'date', 'checked', 'status'], name: 'A table with fact, source, date, checked, status', hint: 'Five columns in this order, at least three rows, no empty cell.' },
			{ rule: 'has', re: '\\|[^\\n]*planning[^\\n]*\\|', name: 'The old plan is on record', hint: 'Keep a row for a claim from the planning note, with its status.' },
			{ rule: 'has', re: '\\|[^\\n]*(program|heronbill\\.mjs|code)[^\\n]*\\|', name: 'A source you can run or read', hint: 'At least one row comes from the program itself.' },
			{ rule: 'has', re: '\\|[^\\n]*\\b30\\b[^\\n]*\\|', name: 'The highest number of days, as tried', hint: 'Try 30 and 31 in your copy and write the row.' },
			{ rule: 'has', re: '\\|[^\\n]*\\b(wrong|false|rejected|outdated|replaced|never built|not true|no longer true|untrue|incorrect|superseded)\\b[^\\n]*\\|', name: 'A claim that did not hold', hint: 'Give the old claim a status such as "wrong".' },
			{ rule: 'has', under: 'wins|which source|order of sources', re: 'program|code', name: 'Which source wins', hint: 'Add "## Which source wins" and say what beats what.' }
		],
		why: 'The next writer can see each fact, where it came from, and why the old claims were set aside.',
		sample: `# Facts about reminders

| Fact | Source | Date | Checked | Status |
|---|---|---|---|---|
| Reminders run every night at 02:00 | planning note 1.3 | 2026-11-02 | read the code, found no timer | wrong |
| No reminder goes out by itself: somebody runs \`remind\` or calls the API | heronbill.mjs | 2027-03-10 | read the code, found no timer | confirmed |
| \`REMIND_DAYS\` goes from 0 to 30 | program | 2027-03-10 | 30 works, 31 gives E15 | confirmed |
| Up to 60 days | planning note 1.3 | 2026-11-02 | tried 60, got E15 | wrong |
| Up to three reminders for a bill | planning note 1.3 | 2026-11-02 | ran \`remind\` twice | wrong |

## Which source wins

For what Heronbill does today, the running program wins. Then the code, the change list, what Tomas says, and old notes last.`,
		wrongs: [
			'# Facts about reminders\n\n| Fact | Source |\n|---|---|\n| Run every night | planning note |\n| Up to 60 days | Tomas |\n| Three reminders | planning note |',
			'# Facts about reminders\n\n| Fact | Source | Date | Checked | Status |\n|---|---|---|---|---|\n| Run every night | planning note | 2026-11-02 | no | open |\n| Up to 60 days | Tomas | 2027-03-04 | no | open |\n| Three reminders | planning note | 2026-11-02 | no | open |'
		]
	}
};
