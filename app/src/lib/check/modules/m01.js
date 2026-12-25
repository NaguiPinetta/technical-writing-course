// Module 1 · Readers first. Interfaces: see ../README.md.
export const dir = 'm01-readers-first';
export const lessons = {
	'1.1': {
		kind: 'answers', slug: 'who-is-reading-and-what-they-came-to-do', title: 'Who asked this',
		prompt: 'Name the reader behind each question: shop, developer or customer. Then answer the last two.',
		source: `Questions that reached Rui, without the column that says who asked.

A. "How do I switch the reminders on?"

B. "The API returns 401 for every call."

C. "The reminder says 145.50 EUR. Is that with tax?"

D. "I marked the wrong bill as paid. How do I undo that?"

E. "What does 409 mean when I send a reminder?"

For F, open sources/support-requests.csv in your copy of Heronbill. For G, run node heronbill.mjs help.`,
		fields: [
			{ label: 'Reader of A', accept: ['shop'], hint: 'Who has the settings file?' },
			{ label: 'Reader of B', accept: ['developer'], hint: 'Who writes calls to an API?' },
			{ label: 'Reader of C', accept: ['customer'], hint: 'Who receives a reminder?' },
			{ label: 'Reader of D', accept: ['shop'], hint: 'Who marks bills as paid?' },
			{ label: 'Reader of E', accept: ['developer'], hint: 'A status number is part of the API.' },
			{ label: 'F requests from the shop', value: 13, hint: 'Count the lines whose third column says shop.' },
			{ label: 'G a command undoes D', accept: ['no'], hint: 'Read the list of commands.' }
		],
		why: 'Three kinds of reader, each with their own words and their own goal, and one goal the program cannot meet.',
		sample: `Reader of A: shop
Reader of B: developer
Reader of C: customer
Reader of D: shop
Reader of E: developer
F requests from the shop: 13
G a command undoes D: no`,
		wrongs: [
			'Reader of A: developer\nReader of B: developer\nReader of C: shop\nReader of D: shop\nReader of E: customer\nF requests from the shop: 20\nG a command undoes D: yes'
		]
	},
	'1.2': {
		kind: 'page', slug: 'what-the-reader-already-knows', title: 'Explain the trial run to Ines',
		prompt: 'Rewrite the note about the trial run for Ines, who knows her shop and runs remind every morning but does not know programming words.',
		start: `# Dry run

Use \`remind --dry-run\` to validate your configuration before execution. The flag suppresses all side effects.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'has', in: 'title', re: 'who|see|check|look|before|preview|test|try|without', name: 'The title says what Ines gets', hint: 'What can she do with this? For example, see who would get a reminder.' },
			{ rule: 'codeBlock', re: 'node heronbill\\.mjs remind --dry-run', name: 'The full command can be copied', hint: 'Put the whole command, starting with node, in a code block.' },
			{ rule: 'ban', list: ['validate', 'configuration', 'execution', 'flag', 'side effects', 'suppresses'], name: 'No programming words she does not need', hint: 'Say what happens in the words of the shop: bill, customer, email, send.' },
			{ rule: 'has', re: 'would remind', name: 'Shows what she will read', hint: 'Quote the words the program prints for a customer who would get a reminder.' },
			{ rule: 'has', re: 'sends nothing|nothing (is|gets|will be) sent|nothing (goes|will go|is going|leaves)|not sent|without sending|no e-?mails?\\b|(does not|doesn[\'’]t|will not|won[\'’]t) (send|get|receive)|(nobody|no one|no customer) (gets|will get|receives)|sends no\\b', name: 'Says that nothing goes out', hint: 'This is what she most needs to hear. Write it plainly.' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The note says what she can do, what she will see and what will not happen, in words she already uses.',
		sample: `# See who would get a reminder

You can look at the list before anything goes out. Run this in the Heronbill folder:

\`\`\`bash
node heronbill.mjs remind --dry-run
\`\`\`

This sends nothing. A line with \`would remind\` names a customer who would get an email from \`remind\`.

A line with \`skipped: no address\` means that no email address is saved for that customer.`,
		wrongs: [
			'# Dry run\n\nA dry run is a simulation mode. Execute the command with the flag to validate the configuration.\n\n```bash\nnode heronbill.mjs remind --dry-run\n```',
			'# Check the reminders\n\n```bash\nnode heronbill.mjs remind\n```\n\nThen read who got an email.'
		]
	},
	'1.3': {
		kind: 'page', slug: 'a-persona-in-one-paragraph', title: 'The customer in one paragraph',
		prompt: 'Describe the customer who receives a reminder, in one paragraph: what they came to do, what they know, what they do not know.',
		source: `The email that remind writes for bill B-105:

\`\`\`
To: elif@example.com
From: Alder Frame Shop
Subject: Bill B-105

Hello Elif Kaya,

Your bill B-105 over 95.25 EUR is due on 2027-03-11.

Alder Frame Shop
\`\`\`

Two questions from customers in the support inbox: "I paid B-101 but got a reminder. Do I have to pay again?" and "The reminder says 145.50 EUR. Is that with tax?"`,
		start: `# Persona: the customer

A typical tech-savvy user who wants an easy billing solution.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and say who the paragraph is about.' },
			{ rule: 'length', min: 40, max: 120, name: 'One paragraph, 40 to 120 words', hint: 'Keep what changes how you write. Cut the rest.' },
			{ rule: 'has', in: 'prose', re: '\\b(came|wants?|needs?) to\\b', name: 'What they came to do', hint: 'Write "They came to ..." or "They want to ...".' },
			{ rule: 'has', in: 'prose', re: '(?<!not )(?<!n[\'’]t )(?<!to )\\bknows?\\b|familiar with', name: 'What they know', hint: 'What does this person already know? Use the word "know".' },
			{ rule: 'has', in: 'prose', re: 'not (know|see)|n[\'’]t know|(never|not) heard|unaware|cannot see|can[\'’]t see|have no|has no', name: 'What they do not know', hint: 'For example, something they cannot see or have never heard of.' },
			{ rule: 'has', in: 'prose', re: 'amount|due date|bill number|how much|by when', name: 'Tied to the email they read', hint: 'Look at the email. What can they learn from it?' },
			{ rule: 'ban', list: ['tech-savvy', 'typical user', 'average user', 'everyone', 'solution'], name: 'No label that could mean anybody', hint: 'Say what this person does and knows instead.' }
		],
		why: 'A writer can now decide what the email must say and what it can leave out.',
		sample: `# Persona: a customer who gets a reminder

A person who ordered something from Alder Frame Shop and now reads an email about the bill, perhaps on a phone. They came to find out what to pay and by when. They know the shop and what they ordered. They have probably never heard of Heronbill, and they cannot see the shop's list of bills. The email gives them the bill number, the amount and the due date. They may wonder whether a payment they made is already counted.`,
		wrongs: [
			'# Persona: the customer\n\nSara is 34 years old, likes coffee and cycling, and has two children. She is a typical user who likes easy tools and clear design in everything she does, at home and at work, every day of the week.',
			'# Persona: the customer\n\nThe customer pays bills.'
		]
	},
	'1.4': {
		kind: 'sections', slug: 'the-readers-path-through-your-pages', title: 'The path of a developer with a 409',
		prompt: 'Follow a developer through the Heronbill pages. Say which pages they open, where they cannot go on, and which link would help.',
		source: `The question, from the support inbox: "What does 409 mean when I send a reminder?" It comes from a developer whose program calls the Heronbill API.

In your copy, start at docs/README.md and follow only the links that are on the pages. When you cannot go on, look through the other files in docs/ for the missing fact.`,
		fields: [
			{ label: 'Reader', minWords: 2, hint: 'Who is it, and what do they work with? The source says who asked.' },
			{ label: 'Came to', minWords: 4, hint: 'What do they want to be true at the end?' },
			{ label: 'Path', minWords: 4, re: '\\.md[\\s\\S]*\\.md', hint: 'Name at least two pages in the order the reader opens them, with their file names.' },
			{ label: 'Dead end', minWords: 6, re: 'link|nothing|409|codes?\\b|check your request|meaning|reasons?\\b|\\blist', hint: 'On which page do they stop, and what is missing there?' },
			{ label: 'Link to add', minWords: 4, re: '(?=[\\s\\S]*api\\.md)(?=[\\s\\S]*errors\\.md)', hint: 'Say from which page to which page, with both file names. Which file in docs/ has "Already paid" and "No address"?' }
		],
		why: 'You found the place where the path breaks and the one link that would carry the reader over it.',
		sample: `Reader: a developer whose program sends reminders through the API
Came to: find out why a reminder was refused with 409
Path: docs/README.md, then the link to api.md
Dead end: api.md says that standard HTTP codes are used. It lists none of them and has no link onward.
Link to add: from api.md to errors.md, which has "Already paid" and "No address".`,
		wrongs: [
			'Reader: user\nCame to: use the tool\nPath: README\nDead end: none\nLink to add: more links',
			'Reader: a developer\nCame to: find out what 409 means\nPath: docs/README.md, then api.md\nDead end: the page is not very good at all\nLink to add: a link on api.md to a page with more information'
		]
	},
	'1.5': {
		kind: 'page', slug: 'one-page-one-goal', title: 'Keep one goal on the page',
		prompt: 'The draft tries to do several jobs. Keep one, adding a bill, and send the rest elsewhere with a link.',
		start: `# Bills and reminders

Heronbill uses plain files, so that a backup is one folder. You can add a bill with the add command, mark it as paid with pay, and send reminders with remind once REMIND_DAYS is set. The API returns at most 50 bills at a time.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'has', in: 'title', re: 'add.*\\bbill', name: 'The title names the one goal', hint: 'Start the title with what the reader does: Add ...' },
			{ rule: 'steps', min: 2, max: 6, name: 'Steps for that goal', hint: 'Write two to six numbered steps.' },
			{ rule: 'codeBlock', re: 'node heronbill\\.mjs add(?=[^\\n]* --customer C-0[1-6]\\b)(?=[^\\n]* --amount \\d+(\\.\\d\\d?)?(?![\\d.,]))(?=[^\\n]* --due \\d{4}-\\d\\d-\\d\\d)', name: 'A command that works', hint: 'Run node heronbill.mjs help in your copy. Use a customer from C-01 to C-06 and a date as year-month-day.' },
			{ rule: 'has', re: '\\badded\\b', name: 'How to tell that it worked', hint: 'Run the command and write what it prints.' },
			{ rule: 'not', re: 'REMIND_DAYS|plain files|backup|\\bAPI\\b', name: 'Nothing from other goals', hint: 'Settings, files and the API belong on other pages.' },
			{ rule: 'has', re: '\\]\\([^)\\s]+\\.md\\)', name: 'A link for the next goal', hint: 'Add a link to another page, for example reminders.md.' },
			{ rule: 'linkText', name: 'The link says where it leads', hint: 'Use the name of the page or the goal as the link text.' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'One reader with one goal can follow this from top to bottom, and the other goals are one link away.',
		sample: `# Add a bill

1. Open a terminal in the Heronbill folder.
2. Add the bill. Use your customer's code, the amount and the due date:

   \`\`\`bash
   node heronbill.mjs add --customer C-01 --amount 85.50 --due 2027-04-12
   \`\`\`

3. Read the answer. A line such as \`B-113 added\` gives the number of the new bill.

Next: [send a reminder before a bill is due](reminders.md).`,
		wrongs: [
			'# Add a bill\n\n1. Open a terminal.\n2. Run the command.\n\n```bash\nnode heronbill.mjs add --customer C-01 --amount 85,50 --due 12/04/2027\n```\n\nHeronbill uses plain files. Click [here](reminders.md).',
			'# Bills\n\nUse add to add a bill and remind to send reminders. See [reminders](reminders.md).'
		]
	}
};
