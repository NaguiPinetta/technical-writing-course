// Module 12 · Pictures and demos. Interfaces: see ../README.md.
export const dir = 'm12-pictures-and-demos';
export const lessons = {
	'12.1': {
		kind: 'answers', slug: 'when-a-picture-beats-a-paragraph', title: 'Text, table or picture',
		prompt: 'For each of five things about Heronbill, write one word: text, table, diagram or screenshot.',
		fields: [
			{ label: 'The command that sends reminders', accept: ['text'], hint: 'Will the reader want to copy it?' },
			{ label: 'Twelve bills with number, status, date, amount and customer', accept: ['table'], hint: 'The same facts repeat for every item.' },
			{ label: 'The path of a bill through the reminder rule', accept: ['diagram'], hint: 'There are several questions in a row, each with two ways out.' },
			{ label: 'Where the paid button sits on the planned screen', accept: ['screenshot', 'picture'], hint: 'The reader needs to find a place with their eyes.' },
			{ label: 'Why a bill gets only one reminder', accept: ['text'], hint: 'The reader wants to understand a reason. Reasons are written in sentences.' }
		],
		why: 'Each form matches what the reader does with it: copy, compare, follow, find or understand.',
		sample: 'The command that sends reminders: text\nTwelve bills with number, status, date, amount and customer: table\nThe path of a bill through the reminder rule: diagram\nWhere the paid button sits on the planned screen: screenshot\nWhy a bill gets only one reminder: text',
		wrongs: ['The command that sends reminders: screenshot\nTwelve bills with number, status, date, amount and customer: text\nThe path of a bill through the reminder rule: text\nWhere the paid button sits on the planned screen: text\nWhy a bill gets only one reminder: diagram', 'The command that sends reminders: diagram\nTwelve bills with number, status, date, amount and customer: screenshot\nThe path of a bill through the reminder rule: table\nWhere the paid button sits on the planned screen: table\nWhy a bill gets only one reminder: table']
	},
	'12.2': {
		kind: 'page', slug: 'screenshots-that-stay-useful', title: 'Replace a picture of a terminal',
		prompt: 'The page shows a picture of a terminal. Replace it with text blocks that can be copied, and say under which settings and version the output appears.',
		source: `The picture images/terminal1.png shows a terminal with this:

$ node heronbill.mjs remind --dry-run
reminders on, 3 days
B-104 skipped: no address
B-105 would remind Elif Kaya
B-106 would remind Ana Lima

It was taken with Heronbill 1.4, REMIND_DAYS=3 and the practice date 2027-03-10.`,
		start: `# See who would get a reminder

Run the trial command.

![screenshot](images/terminal1.png)

The picture shows what you should see.`,
		rules: [
			{ rule: 'headings', name: 'One title', hint: 'Keep the line that starts with "# ".' },
			{ rule: 'codeBlock', re: '^\\s*node heronbill\\.mjs remind --dry-run\\s*$', name: 'The command can be copied', hint: 'Put the command alone in a block of three backticks.' },
			{ rule: 'codeBlock', re: 'B-104 skipped: no address[\\s\\S]*B-105 would remind Elif Kaya', name: 'The output is text', hint: 'Copy the four lines of output into a second block.' },
			{ rule: 'has', re: 'REMIND_DAYS\\s*=\\s*3', name: 'The setting behind the output', hint: 'Without REMIND_DAYS=3 the reader sees "reminders off".' },
			{ rule: 'has', re: '2027-03-10|10 March 2027|March 10, 2027', name: 'The date behind the output', hint: 'The result depends on the date. Name the practice date.' },
			{ rule: 'has', re: '(Heronbill|version|\\bv) ?1\\.4', name: 'The version', hint: 'Say which version printed this.' },
			{ rule: 'not', re: '!\\[|the picture|screenshot', name: 'No picture and no words about it', hint: 'Remove the picture link and the sentence that points at it.' }
		],
		why: 'The reader can copy the command, compare the lines and see when the page is out of date.',
		sample: `# See who would get a reminder

This output is from Heronbill 1.4 with \`REMIND_DAYS=3\` in \`settings.txt\` and the practice date 2027-03-10.

Run the trial command. It sends nothing:

\`\`\`bash
node heronbill.mjs remind --dry-run
\`\`\`

You see:

\`\`\`text
reminders on, 3 days
B-104 skipped: no address
B-105 would remind Elif Kaya
B-106 would remind Ana Lima
\`\`\``,
		wrongs: [
			'# See who would get a reminder\n\nRun the trial command.\n\n![Terminal after the trial run lists two reminders](images/terminal2.png)',
			'# See who would get a reminder\n\nRun remind with dry-run and you will see two customers who would get a reminder and one who is skipped.'
		]
	},
	'12.3': {
		kind: 'page', slug: 'diagrams-with-one-message', title: 'One diagram, one rule',
		prompt: 'Replace the diagram of the parts with a diagram of one rule: which bill gets a reminder when somebody runs "remind". Draw it as plain text in a code block, with --> arrows.',
		source: `The rule, from the program. It runs when somebody runs "remind".
REMIND_DAYS 0: reminders are off.
A bill gets none if it is paid, already reminded, overdue, or due in more than REMIND_DAYS days.
Of the others, a customer with no email address is skipped. The rest are reminded.`,
		start: `# How reminders work

\`\`\`text
Heronbill --> bills.json --> settings --> remind --> outbox --> log --> API
\`\`\``,
		rules: [
			{ rule: 'headings', name: 'One title', hint: 'Keep one line that starts with "# ".' },
			{ rule: 'has', in: 'title', re: 'which|who|when|gets? (a )?reminder', name: 'The title is the message', hint: 'Say what the diagram answers, for example "Which bill gets a reminder".' },
			{ rule: 'codeBlock', re: '-->', name: 'A diagram with arrows', hint: 'Draw it in a block of three backticks and join its parts with -->.' },
			{ rule: 'has', in: 'code', re: '\\bpaid\\b', name: 'Paid bills', hint: 'Show the question whether the bill is paid.' },
			{ rule: 'has', in: 'code', re: '(already|before|earlier|previous)[^\\n]*remind|remind(ed|er)\\b[^\\n]*(\\?|before|already|yes|\\bno\\b)', name: 'Already reminded', hint: 'Each bill gets one reminder. Show that question.' },
			{ rule: 'has', in: 'code', re: 'overdue|past|late|days|due', name: 'The date', hint: 'Show that the bill must be due soon and not yet overdue.' },
			{ rule: 'has', in: 'code', re: 'address', name: 'The missing address', hint: 'Show what happens to a customer without an email address.' },
			{ rule: 'has', in: 'code', re: 'no reminder|nothing|skip|\\bnone\\b|\\bstop|not reminded', times: 2, name: 'Bills that get none have an end too', hint: 'Give each question its ways out. Show where a paid, an overdue and an addressless bill end, for example --> no reminder.' },
			{ rule: 'not', in: 'code', re: '\\bAPI\\b|\\blog\\b|bills\\.json', name: 'Nothing from another message', hint: 'Files, the log and the API belong on other pages.' },
			{ rule: 'has', in: 'prose', re: 'runs? (the )?(.?remind|command)|(when|until|unless|if) (somebody|someone|you) runs?|by hand|not (run )?by itself', name: 'A sentence says when the rule runs', hint: 'Under the diagram, say that it happens only when somebody runs remind.' }
		],
		why: 'The diagram answers one question, and a reader can follow any bill to its end.',
		sample: `# Which bill gets a reminder

\`\`\`text
each bill
  |
  paid or already reminded? -------- yes --> no reminder
  | no
  overdue? ------------------------- yes --> no reminder
  | no
  due within REMIND_DAYS days? ----- no ---> no reminder yet
  | yes
  email address saved? ------------- no ---> skipped: no address
  | yes
  reminder written
\`\`\`

Heronbill does this only when somebody runs \`remind\`. With \`REMIND_DAYS\` at 0, reminders are off and no bill is checked.`,
		wrongs: [
			'# How reminders work\n\n```\nsettings --> remind --> outbox --> log\n```\n\nIt runs when you run remind.',
			'# Which bill gets a reminder\n\n```\nbill --> paid? --> reminded? --> overdue? --> address? --> API --> log\n```',
			'# Which bill gets a reminder\n\n```\nbill --> paid? --> already reminded? --> overdue? --> address? --> reminder\n```\n\nIt runs when you run remind.'
		]
	},
	'12.4': {
		kind: 'page', slug: 'alt-text-and-accessible-pages', title: 'A page that works without sight of it',
		prompt: 'Repair the page: headings, the texts of the two pictures and the link. What the pictures show is written below.',
		source: `images/list.png: the planned screen Heronbill desk. A list of bills. The row for B-104, Dora Novak, shows the status open and the button "Mark as paid".

images/run.png: a terminal after "remind --dry-run". It says reminders are on for 3 days, B-104 is skipped for lack of an address, and B-105 and B-106 would be reminded.`,
		start: `## Reminders

![screenshot](images/list.png)

Details are [here](reminders.md).

#### Trial run

![](images/run.png)`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and go down one level at a time.' },
			{ rule: 'not', in: 'headings', re: '(^|\\n)(reminders|trial run|details|overview)(\\n|$)', name: 'Headings say what is below (2.4.6)', hint: 'Turn each heading into a few words about what the reader finds there.' },
			{ rule: 'altText', min: 6, name: 'Each picture has a text (1.1.1)', hint: 'Say what the reader needs from the picture, in at least six words.' },
			{ rule: 'has', re: '!\\[[^\\]]*(B-104|Dora)[^\\]]*\\]\\(images/list\\.png\\)', name: 'The first text gives the row that matters', hint: 'Name the bill or the customer and what can be done with it.' },
			{ rule: 'has', re: '!\\[[^\\]]*(address|skip)[^\\]]*\\]\\(images/run\\.png\\)', name: 'The second text gives the result', hint: 'Say who would be reminded and who is skipped, and why.' },
			{ rule: 'linkText', name: 'The link says where it leads (2.4.4)', hint: 'Replace "here" with the name of the page.' }
		],
		why: 'A reader who hears the page or sees it without pictures gets the same facts.',
		sample: `# Check reminders before you send them

![Heronbill desk, planned: bill B-104 of Dora Novak is open, with the button Mark as paid](images/list.png)

Read [how reminders are set up](reminders.md).

## Who the trial run would remind

![Trial run with 3 days: B-105 and B-106 would be reminded, B-104 is skipped, no address](images/run.png)`,
		wrongs: [
			'# Reminders\n\n![Image of the list of the bills](images/list.png)\n\nClick [here](reminders.md).\n\n## Trial run\n\n![A terminal window with some text in it](images/run.png)',
			'# Send reminders\n\n![list](images/list.png)\n\nSee [this page](reminders.md).\n\n## See who is reminded\n\n![run](images/run.png)'
		]
	},
	'12.5': {
		kind: 'sections', slug: 'a-two-minute-demo', title: 'A demo with a plan',
		prompt: 'Plan a demo of the reminders that takes two minutes. Write it so that somebody else could give it on a fresh copy.',
		fields: [
			{ label: 'Goal', minWords: 8, hint: 'Say what the watcher can do or decide afterwards.' },
			{ label: 'Start state', minWords: 6, re: 'fresh|(new|clean) copy|REMIND_DAYS', hint: 'Say what is ready before you begin, such as a fresh copy and the value of REMIND_DAYS.' },
			{ label: 'Steps', minWords: 15, re: 'remind --dry-run', hint: 'List what you type or show, in order, with the trial command.' },
			{ label: 'Proof', minWords: 6, re: 'B-105|B-106|B-104|outbox', hint: 'Which line or file shows that it worked?' },
			{ label: 'If it fails', minWords: 8, hint: 'Say what you will do if the screen shows something else, for example "reminders off".' },
			{ label: 'Time', minWords: 1, re: '\\b(1|one|2|two)[ -]minutes?\\b|\\b([1-9]\\d|1[01]\\d|120) seconds|\\b(0?1:[0-5]\\d|0?2:00)\\b', hint: 'Give the length, two minutes or less, and time it once.' }
		],
		why: 'The demo starts from a known state, shows one result and has a way on when something differs.',
		sample: 'Goal: Ines can see who would get a reminder before any is written.\nStart state: A fresh copy, terminal text large, REMIND_DAYS still 0 in settings.txt.\nSteps: Run remind --dry-run and show "reminders off". Set REMIND_DAYS=3 in settings.txt, save, run remind --dry-run again, then read the four lines aloud.\nProof: B-105 and B-106 would be reminded, B-104 is skipped for no address.\nIf it fails: If it still says reminders off, I open the settings file, check that it is saved and run it again.\nTime: 2 minutes, timed once.',
		wrongs: ['Goal: show Heronbill\nStart state: my laptop\nSteps: show everything\nProof: it works\nIf it fails: improvise\nTime: a while', 'Goal: Show all the features of Heronbill to the whole team in one go.\nStart state: My own working folder as it is today with real data.\nSteps: I talk about the history of the tool, then the API, then the settings and then whatever people ask about.\nProof: People say that it looks good.\nIf it fails: I will say that it worked yesterday when I tried it.\nTime: 10 minutes']
	}
};
