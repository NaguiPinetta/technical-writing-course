// Module 7 · Guides and tutorials. Interfaces: see ../README.md.
export const dir = 'm07-guides-and-tutorials';
export const lessons = {
	'7.1': {
		kind: 'page', slug: 'the-quick-start', title: 'First result in a few minutes',
		prompt: 'Turn this part of the README into a quick start that ends with the list of overdue bills. Run every command yourself first.',
		start: `# Heronbill

Heronbill is a robust, flexible and easy to use solution for billing functionality.

## Usage

Simply run the script with the desired command. For more information click [here](reminders.md).`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: 'overdue|\\bowes?\\b|\\blate\\b|paid|\\bbills?\\b', name: 'The title says what you get', hint: 'Name the result, for example who is late with a payment.' },
			{ rule: 'has', re: 'Node(\\.js)?\\b[^\\n]{0,30}\\b18\\b', name: 'What you need is said', hint: 'Say that Heronbill needs Node 18 or later.' },
			{ rule: 'steps', min: 2, max: 5, name: 'Two to five steps', hint: 'Number the actions. A quick start has few.' },
			{ rule: 'codeBlock', re: 'node heronbill\\.mjs bills --status overdue', name: 'The command can be copied', hint: 'Put the command for overdue bills in a code block.' },
			{ rule: 'has', in: 'code', re: 'B-102\\s+overdue', name: 'The reader sees what to expect', hint: 'Run the command and paste what it printed into a second block.' },
			{ rule: 'has', re: '\\]\\([^)\\s]+\\.md\\)', name: 'One next step', hint: 'End with a link to the page to read next, for example reminders.md.' },
			{ rule: 'linkText', name: 'The link says where it leads', hint: 'Use the name of the page as the link text.' },
			{ rule: 'ban', list: ['simply', 'robust', 'flexible', 'easy to use'], name: 'No praise of the tool', hint: 'Cut the words that describe and keep the ones that act.' },
			{ rule: 'length', max: 120, name: 'Short enough to finish', hint: 'Keep the running text under 120 words. Move the rest to other pages.' }
		],
		why: 'One path, one result, and the reader knows that the tool works on their computer.',
		sample: `# Heronbill quick start: see who is late

In a few minutes you have the list of bills that should have been paid by now.

## You need

Node 18 or later, and a terminal opened in the \`heronbill\` folder.

## Steps

1. Check your version of Node. The number must start with 18 or more.

   \`\`\`bash
   node --version
   \`\`\`

2. List the overdue bills.

   \`\`\`bash
   node heronbill.mjs bills --status overdue
   \`\`\`

In the practice copy you see:

\`\`\`text
B-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa
B-107  overdue  due 2027-03-08     48.00 EUR  Farid Rahimi
\`\`\`

## Next

[Send a reminder before a bill is due](reminders.md).`,
		wrongs: [
			'# Heronbill\n\nRun the script with a command. See [the FAQ](faq.md).',
			'# Quick start\n\nYou need Node 18.\n\n1. Read about the architecture.\n2. Edit the settings.\n3. Turn on reminders.\n4. Start the API.\n5. Add a key.\n6. List bills with `bills`.\n\nSee [reminders](reminders.md).'
		]
	},
	'7.2': {
		kind: 'page', slug: 'the-how-to-guide', title: 'A guide that reaches the goal',
		prompt: 'Rewrite the page about reminders so that somebody at the shop can switch them on without asking. Find the exact names in the program.',
		start: `# Reminder functionality

It should be noted that reminders can be configured by the user in order to facilitate timely payment. The reminder functionality is disabled by default. Simply set the delay variable to the desired value and restart. Notices are then sent to the relevant clients when an invoice is about to become due, provided that the prerequisites are met, and it is also possible for a test to be performed beforehand.

If it does not work, contact support.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: 'send|remind (?!er func)|(turn|switch)(ing)?\\b.*\\bon\\b|set up|email', name: 'The title names the goal', hint: 'What does the reader want to do? Begin with the verb.' },
			{ rule: 'has', re: 'before you (start|begin)|you need|requirements|prerequisites|must be true', in: 'headings', name: 'What must be true comes first', hint: 'Add a part "Before you start" and say who gets no reminder.' },
			{ rule: 'steps', min: 3, max: 8, name: 'Numbered steps', hint: 'Write three to eight steps, one action each.' },
			{ rule: 'has', re: 'settings\\.txt[\\s\\S]*REMIND_DAYS\\s*=\\s*([1-9]|[12]\\d|30)\\b|REMIND_DAYS\\s*=\\s*([1-9]|[12]\\d|30)\\b[\\s\\S]*settings\\.txt', name: 'The exact file, name and value', hint: 'Open settings.txt in your copy of Heronbill. Write the name and a value from 1 to 30.' },
			{ rule: 'not', re: 'REMINDER_DELAY\\s*=|delay variable', name: 'No old name', hint: 'The setting was renamed in version 1.4. The program knows the new name.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs remind', name: 'The command can be copied', hint: 'Put the remind command on its own line in a code block.' },
			{ rule: 'has', re: 'reminders on|dry-run|outbox', name: 'A way to check that it worked', hint: 'Say what the reader sees. The trial run, remind --dry-run, shows it without sending anything.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader can do it, see that it worked, and find the usual reason when it did not.',
		sample: `# Send a reminder before a bill is due

Heronbill can email your customers a few days before a bill is due. Each bill gets one reminder, and only when you run the \`remind\` command.

## Before you start

Every customer who should get a reminder needs a saved email address.

## Turn reminders on

1. Open the file \`settings.txt\`.
2. Set \`REMIND_DAYS=3\` to remind customers whose bill is due in three days or less. You can use 1 to 30. 0 means off.
3. Save the file.
4. See who would get a reminder. This sends nothing:

   \`\`\`bash
   node heronbill.mjs remind --dry-run
   \`\`\`

5. Send the reminders:

   \`\`\`bash
   node heronbill.mjs remind
   \`\`\`

Run step 5 every working day, because Heronbill does not do it by itself.

## Check that it worked

The first line says "reminders on, 3 days". Below it, each reminded customer has a line, for example "B-105 reminded Elif Kaya".

## If a customer got no reminder

- **"skipped: no address":** the customer has no saved email address.
- **The bill is not in the list:** it is paid, overdue, already reminded, or due later than the days you set.
- **"reminders off":** \`REMIND_DAYS\` is 0 or missing.`,
		wrongs: [
			'# Reminder functionality\n\n1. Open the settings.\n2. Change the delay variable.\n3. Restart.\n\nThe reminders are now active.',
			'# Send a reminder before a bill is due\n\n## Before you start\n\nYou need Heronbill.\n\n1. Open `settings.txt`.\n2. Set `REMINDER_DELAY=3`.\n3. Restart Heronbill.\n\nYour customers now get a reminder three days before.'
		]
	},
	'7.3': {
		kind: 'page', slug: 'the-tutorial', title: 'A lesson that cannot go wrong',
		prompt: 'Rewrite this draft as a tutorial: a learner adds a bill, sends the reminders and reads the email in the outbox. One path, no choices.',
		start: `# Heronbill tutorial

Heronbill keeps its data as JSON, because a small shop does not need a database. You can add bills with the command line or the API, whichever you prefer.

1. Add a bill for any customer with any amount.
2. Optionally, configure reminders.
3. Run remind. You could also use the trial run.

Now you know Heronbill.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', re: 'you will|you[\'’]ll|by the end|at the end|in this (lesson|tutorial)', name: 'The learner knows what they will make', hint: 'Start with "In this lesson you will ..." and name the thing at the end.' },
			{ rule: 'steps', min: 3, max: 8, name: 'Numbered steps', hint: 'Three to eight steps, one action each.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs add --customer C-05 --amount \\d+(\\.\\d\\d)? --due 2027-03-1[0-3]', name: 'One exact bill to add', hint: 'Give the whole command: customer C-05, one amount, a due date from 2027-03-10 to 2027-03-13.' },
			{ rule: 'has', re: 'REMIND_DAYS=3\\b', name: 'One exact setting', hint: 'Say to set REMIND_DAYS=3 in settings.txt.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs remind[ \\t]*(\\n|$)', name: 'The reminders are sent', hint: 'Put the remind command, without --dry-run, in a code block.' },
			{ rule: 'has', re: 'B-113 added[\\s\\S]*B-113 reminded', name: 'Each result is shown', hint: 'After a command, paste what it prints: "B-113 added", later "B-113 reminded Elif Kaya".' },
			{ rule: 'has', re: 'outbox[\\s\\S]*B-113\\.txt|B-113\\.txt[\\s\\S]*outbox', name: 'The learner reads the email', hint: 'End by opening the file outbox/B-113.txt.' },
			{ rule: 'not', in: 'prose', re: 'whichever|optionally|you (can|could|may) also|if you (prefer|like|want)|any (customer|amount)', name: 'No choices', hint: 'Choose for the learner. Cut "optionally" and "you can also".' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The learner cannot take a wrong turn, and sees each result before the next step.',
		sample: `# Your first reminder

In this lesson you will add a bill, send its reminder and read the email that Heronbill wrote. It takes about ten minutes. No email leaves your computer.

Use a fresh practice copy, so that your numbers match. Open a terminal in its \`heronbill\` folder.

## Add a bill

1. Add a bill of 40 EUR for Elif Kaya, whose customer number is C-05.

   \`\`\`bash
   node heronbill.mjs add --customer C-05 --amount 40 --due 2027-03-12
   \`\`\`

   You see \`B-113 added\`.

## Send the reminder

2. Open \`settings.txt\`, change the line to \`REMIND_DAYS=3\` and save.
3. Send the reminders.

   \`\`\`bash
   node heronbill.mjs remind
   \`\`\`

   You see:

   \`\`\`text
   reminders on, 3 days
   B-104 skipped: no address
   B-105 reminded Elif Kaya
   B-106 reminded Ana Lima
   B-113 reminded Elif Kaya
   \`\`\`

## Read the email

4. Open the file \`outbox/B-113.txt\`. You see your amount, your date and the name of the shop.

You have added a bill and reminded a customer. To do this at work, read [the guide about reminders](reminders.md).`,
		wrongs: [
			'# Tutorial\n\nIn this lesson you will learn Heronbill.\n\n1. Add a bill for any customer.\n2. Set `REMIND_DAYS=3`.\n3. Run remind.',
			'# Your first reminder\n\nBy the end you will have a reminder.\n\n1. Add a bill.\n\n```bash\nnode heronbill.mjs add --customer C-05 --amount 40 --due 2027-03-12\n```\n\n2. Set `REMIND_DAYS=3`.\n3. Try it.\n\n```bash\nnode heronbill.mjs remind --dry-run\n```'
		]
	},
	'7.4': {
		kind: 'page', slug: 'steps-that-work', title: 'Steps for a payment',
		prompt: 'Rewrite these notes as steps for marking bill B-102 as paid. Put the warning where it can still help.',
		start: `# Recording a payment

1. The bill should be verified, and then it can be marked with the pay command after its number has been found in the list of bills, and it should be noted that this cannot be undone.
2. A verification can be performed afterwards.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'steps', min: 3, max: 6, name: 'Three to six steps', hint: 'Find the bill, mark it, check it: one step for each action.' },
			{ rule: 'stepVerbs', also: 'confirm|verify|see|pay', name: 'Every step starts with the action', hint: 'Begin with a verb, or with "If ..., " and then a verb.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs bills', name: 'How to find the bill', hint: 'Give the command that lists the bills.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs pay B-102', name: 'The exact command', hint: 'Write the pay command with the number B-102.' },
			{ rule: 'has', re: '(can(not|[\'’]t| not) (be )?(undo|undone|reversed?|take|taken)\\b|no undo|no way (back|to undo)|no command (to|that|for)[^\\n]*(undo|take|revers)|irreversible|permanent)[\\s\\S]*heronbill\\.mjs pay', name: 'The warning comes before the command', hint: 'Say above the pay command that there is no undo.' },
			{ rule: 'has', re: 'B-102 paid|"status": "paid"|B-102\\s+paid', name: 'The result is shown', hint: 'Say what the reader sees after the command, for example "B-102 paid".' },
			{ rule: 'not', in: 'steps', re: '\\b(should|can|must|may) be\\b', name: 'No step in the passive', hint: 'Say who does it: the reader. "Find the number", not "the number should be found".' },
			{ rule: 'sentence', max: 20, name: 'No sentence over 20 words', hint: 'One action, one sentence.' }
		],
		why: 'The reader meets the warning while they can still stop.',
		sample: `# Mark a bill as paid

Do this when the money for a bill has arrived.

1. List the bills and find the number of the one that was paid.

   \`\`\`bash
   node heronbill.mjs bills
   \`\`\`

2. Compare the name and the amount with the payment. For B-102 they are Bruno Costa and 145.50 EUR.

3. Mark the bill. There is no undo, so check the number once more.

   \`\`\`bash
   node heronbill.mjs pay B-102
   \`\`\`

   You see \`B-102 paid\`.

4. If you see \`Error E30\`, stop. Somebody has recorded this payment before.`,
		wrongs: [
			'# Recording a payment\n\n1. Run the pay command.\n\n```bash\nnode heronbill.mjs pay B-102\n```\n\n2. Note that this cannot be undone.\n3. Check the list.',
			'# Mark a bill as paid\n\n1. The list of bills can be opened with `bills`.\n2. The payment should be entered with `pay B-102`.\n3. Check that it says paid.'
		]
	},
	'7.5': {
		kind: 'page', slug: 'code-samples-people-can-copy', title: 'Blocks that survive copying',
		prompt: 'Repair this page so that every command block can be copied and run as it is. Show what comes back in a block of its own.',
		start: `# Look up a bill

\`\`\`
$ node heronbill.mjs bills --status <status>
B-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa
$ node heronbill.mjs bill <id>
\`\`\``,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'codeBlock', lang: 'bash', re: 'heronbill\\.mjs bills --status overdue', name: 'A list command that runs', hint: 'Mark the block "bash" and write a real status: overdue.' },
			{ rule: 'codeBlock', lang: 'bash', re: 'heronbill\\.mjs bill B-\\d+', name: 'A detail command that runs', hint: 'In a bash block, write a real bill number, for example B-102.' },
			{ rule: 'not', in: 'code', re: '(^|\\n)[ \\t]*\\$ ', name: 'No prompt sign', hint: 'Remove "$ ". The reader would copy it with the command.' },
			{ rule: 'not', in: 'code', re: '<[a-z _-]+>', name: 'No angle brackets to fill in', hint: 'Use a real value and say under the block which part to change.' },
			{ rule: 'codeBlock', lang: 'text', re: 'B-102\\s+overdue', name: 'Output in its own block', hint: 'Put what the program prints in a second block, marked "text".' },
			{ rule: 'not', in: 'code', re: 'heronbill\\.mjs[^\\n]*\\n[ \\t]*(B-1|\\{)', name: 'Commands and output are apart', hint: 'Close the command block before the output starts.' },
			{ rule: 'has', in: 'prose', re: '(replace|change|swap|put)\\b[^\\n]{0,60}(B-1\\d\\d|number|overdue|status)|your (own )?(bill|number)', name: 'The reader knows what to change', hint: 'Say which value is theirs, for example: replace B-102 with your bill number.' }
		],
		why: 'Every command runs as it is copied, and the reader can tell theirs from the example.',
		sample: `# Look up a bill

List the bills that are overdue:

\`\`\`bash
node heronbill.mjs bills --status overdue
\`\`\`

\`\`\`text
B-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa
B-107  overdue  due 2027-03-08     48.00 EUR  Farid Rahimi
\`\`\`

Show everything about one of them:

\`\`\`bash
node heronbill.mjs bill B-102
\`\`\`

Replace B-102 with the number of your bill. The status can be open, overdue or paid.`,
		wrongs: [
			'# Look up a bill\n\n```bash\nnode heronbill.mjs bills --status <status>\nnode heronbill.mjs bill <id>\n```\n\nReplace the words in brackets.',
			'# Look up a bill\n\n```bash\n$ node heronbill.mjs bills --status overdue\nB-102  overdue  due 2027-02-20    145.50 EUR  Bruno Costa\n$ node heronbill.mjs bill B-102\n```'
		]
	},
	'7.6': {
		kind: 'sections', slug: 'watching-someone-follow-your-guide', title: 'An observation sheet',
		prompt: 'Read the notes of one watched session and fill the sheet. Write what happened before you write what to change.',
		source: `Invented notes. Ines follows the guide about reminders from Lesson 7.2. The writer watches.

Task, read aloud: "Make Heronbill remind customers three days before a bill is due."
09:02 Ines reads "Before you start". "Do all my customers have an address? How would I know?"
09:03 Opens settings.txt, types REMIND_DAYS=3. Does not save.
09:04 Runs the trial command in the home folder. It says "Cannot find module". "Did I break it?"
09:06 The writer says nothing. Ines finds the heronbill folder and runs it there: "reminders off".
09:07 "But I typed three." Goes back to the editor, sees that the file is not saved, saves it.
09:08 Runs the trial command: "reminders on, 3 days".
09:09 Runs remind. "Done."`,
		fields: [
			{ label: 'Task as I gave it', minWords: 6, re: 'remind', hint: 'The goal in the words of the reader, without the steps.' },
			{ label: 'Where they stopped', minWords: 4, re: 'folder|cannot find|module|reminders off|sav|address', hint: 'Name the moment and what was on the screen.' },
			{ label: 'Their words', minWords: 3, re: 'break|broke|typed|how would|address', hint: 'Copy one thing Ines said.' },
			{ label: 'What I did', minWords: 2, re: 'nothing|silent|quiet|wait|did not|no help|wrote', hint: 'What did the writer do while Ines was stuck?' },
			{ label: 'Cause in the page', minWords: 6, re: 'folder|sav|address|does not|no |never|missing', hint: 'What does the page leave out or put too late?' },
			{ label: 'One change', minWords: 6, re: '\\b(add|move|say|tell|put|write|show|explain|name|give|start|insert|join|link|mention|replace)\\b', hint: 'Say what you will add or move, and where.' },
			{ label: 'Next test with', minWords: 2, re: 'new|another|someone|somebody|who has not|tomas|rui', hint: 'Who reads the changed page? Somebody who has not seen it.' }
		],
		why: 'What you saw is on the page before what you think, and the change follows from it.',
		sample: `Task as I gave it: Make Heronbill remind customers three days before a bill is due.
Where they stopped: At 09:04, in the home folder, the screen said Cannot find module.
Their words: "Did I break it?"
What I did: Nothing. I stayed silent and wrote down what Ines did.
Cause in the page: The guide never says to go into the heronbill folder before the command.
One change: Add a line under Before you start that says to open the terminal in the heronbill folder.
Next test with: Somebody who has not read the guide before.`,
		wrongs: [
			'Task as I gave it: Test the guide.\nWhere they stopped: nowhere\nTheir words: Done.\nWhat I did: I explained the folder.\nCause in the page: user error\nOne change: none\nNext test with: Ines',
			'Task as I gave it: Make Heronbill remind customers three days early.\nWhere they stopped: It was fine in the end.\nOne change: Better wording.'
		]
	}
};
