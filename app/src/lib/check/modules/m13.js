// Module 13 · Documents next to the code. Interfaces: see ../README.md.
export const dir = 'm13-documents-next-to-the-code';

// ´ stands for a backtick, so that the texts below stay readable
const t = (s) => s.replace(/´/g, '`');

export const lessons = {
	'13.1': {
		kind: 'page', slug: 'markdown-that-travels', title: 'A warning that travels',
		prompt: 'Rewrite the page with the common core of Markdown only: headings, lists, links, emphasis and fenced code. Keep every piece of information.',
		start: t(`# Marking a bill as paid

> [!WARNING]
> There is ==no undo==.<br>Check the number first.

{% hint style="info" %}
Look at the bill first: ´node heronbill.mjs bill B-104´
{% endhint %}

:::note
Then pay it.
:::

- [ ] ´node heronbill.mjs pay B-104´

The codes are in [[errors]].`),
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'not', re: '\\[!\\w+\\]', name: 'No alert mark', hint: 'Replace the alert with a paragraph that starts with the word Warning.' },
			{ rule: 'not', re: '\\{%', name: 'No hint block', hint: 'The lines with percent signs belong to one tool. Keep the sentence, drop the marks.' },
			{ rule: 'not', re: '(^|\\n)\\s*:::', name: 'No colon block', hint: 'Write the note as an ordinary sentence.' },
			{ rule: 'not', re: '==[^=\\n]+==|<br|\\[\\[|\\[[ x]\\] ', name: 'No highlight, HTML break, wiki link or task box', hint: 'Use a new paragraph, an ordinary link and an ordinary list or step.' },
			{ rule: 'has', re: 'no undo|cannot be undone|cannot undo|can\'t be undone', name: 'The warning is still said', hint: 'Say in words that paying cannot be undone.' },
			{ rule: 'has', re: 'heronbill\\.mjs bill B-104', name: 'The first step is still there', hint: 'The reader looks at the bill before paying it. Keep that command.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs pay', name: 'The command can be copied', hint: 'Put the pay command in a fenced block (three backticks).' },
			{ rule: 'has', re: '\\]\\([^)]*errors\\.md', name: 'An ordinary link to the codes', hint: 'Write [the error codes](errors.md).' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it.' }
		],
		why: 'The page says the same things and draws the same way in far more places.',
		sample: t(`# Marking a bill as paid

**Warning:** there is no undo. Check the bill number first.

1. Look at the bill:

   ´´´bash
   node heronbill.mjs bill B-104
   ´´´

2. Pay it:

   ´´´bash
   node heronbill.mjs pay B-104
   ´´´

If you see an error, look up [the error codes](errors.md).`),
		wrongs: [
			t('# Marking a bill as paid\n\n> [!CAUTION]\n> No undo.\n\n´´´\nnode heronbill.mjs pay B-104\n´´´\n\nSee [the error codes](errors.md).'),
			t('# Marking a bill as paid\n\n´´´\nnode heronbill.mjs pay B-104\n´´´\n\nSee [the error codes](errors.md).')
		]
	},
	'13.2': {
		kind: 'sections', slug: 'documents-in-pull-requests', title: 'Describe the change and its pages',
		prompt: 'Write the description of the pull request for change 64 of version 1.4: the renamed reminder setting.',
		start: 'What changes: \nWho notices: \nPages changed: \nHow checked: ',
		fields: [
			{ label: 'What changes', minWords: 6, re: '(?=[\\s\\S]*REMINDER_DELAY)(?=[\\s\\S]*REMIND_DAYS)', hint: 'Give the old name and the new one.' },
			{ label: 'Who notices', minWords: 3, re: 'remind|shop|staff|ines|setting|upgrad|updat|old name', hint: 'Whose reminders stop if they do nothing?' },
			{ label: 'Pages changed', re: '(?=[\\s\\S]*(pt-BR|portugu|transl))(?=[\\s\\S]*(?<!pt-BR/)reminders\\.md)', hint: 'Name docs/reminders.md, and the translated page with the same file name. If one has to wait, say who will do it.' },
			{ label: 'How checked', minWords: 5, re: 'warn|ignore|reminders (are )?(on|off)|dry-run', hint: 'Say what you set, what you ran and what came back, so that the reviewer can repeat it.' }
		],
		why: 'A reviewer can compare the new behaviour with the pages, and repeat your check.',
		sample: 'What changes: the setting REMINDER_DELAY is now called REMIND_DAYS. The old name is ignored, with a warning.\nWho notices: everybody who had reminders on. Their reminders stop until they rename the setting.\nPages changed: docs/reminders.md, docs/pt-BR/reminders.md and docs/release-notes.md.\nHow checked: with REMINDER_DELAY=3, remind --dry-run shows the warning and "reminders off". With REMIND_DAYS=3 it shows "reminders on, 3 days".',
		wrongs: [
			'What changes: setting renamed\nWho notices: everybody\nPages changed: none\nHow checked: it works',
			'What changes: REMINDER_DELAY is now called REMIND_DAYS in the settings\nWho notices: people who use reminders\nPages changed: docs/release-notes.md\nHow checked: I tried it and it was fine'
		]
	},
	'13.3': {
		kind: 'page', slug: 'reviewing-someones-writing', title: 'Three comments the author can use',
		prompt: 'Review the FAQ with three comments, one for each weight. Give each a place, an effect on the reader and a proposal, on three lines.',
		source: `# FAQ

**Why Heronbill?** Because billing should be easy!

**Is Heronbill secure?** Security is very important to us.

**How do I turn on reminders?** See the documentation.

**Can I send reminders again?** Yes.

**Why was no reminder sent?** There can be several reasons.`,
		start: '# Review of the FAQ\n\nThe FAQ is bad. Please rewrite it.',
		rules: [
			{ rule: 'headings', name: 'One title, then the weights', hint: 'Use "## Must", "## Should" and "## Idea".' },
			{ rule: 'has', under: '^must', re: 'Place\\b[^\\n]*(again|second reminder)', name: 'Must names the untrue answer', hint: 'Which answer promises something Heronbill never does? Quote it after "Place:".' },
			{ rule: 'has', under: '^must', re: 'Effect\\b\\W*(\\S+[^\\S\\n]+){4,}\\S+', name: 'Must says what happens to the reader', hint: 'After "Effect:", say what the reader will do or believe.' },
			{ rule: 'has', under: '^must', re: 'Proposal\\b[^\\n]*(one reminder|only once|once (for|per)|no second|cannot|can\'t|no[.,])', name: 'Must proposes the true answer', hint: 'After "Proposal:", write the answer: how many reminders does a bill get?' },
			{ rule: 'has', under: '^should', re: 'Place\\b[^\\n]*(no reminder|reminder sent|several reasons)', name: 'Should names its place', hint: 'Quote the question about the missing reminder.' },
			{ rule: 'has', under: '^should', re: 'Effect\\b\\W*(\\S+[^\\S\\n]+){4,}\\S+', name: 'Should says the effect', hint: 'What can the reader do with "several reasons"?' },
			{ rule: 'has', under: '^should', re: 'Proposal\\b[^\\n]*(address|paid|overdue|due|REMIND_DAYS|off|already)', name: 'Should proposes real reasons', hint: 'Name the reasons: no address, paid, overdue, already reminded, days set to 0.' },
			{ rule: 'has', under: '^idea', re: 'Place\\b[\\s\\S]*Effect\\b[\\s\\S]*Proposal\\b\\W*\\S+', name: 'Idea has all three parts', hint: 'Write Place, Effect and Proposal for one more comment.' },
			{ rule: 'ban', list: ['bad', 'lazy', 'terrible', 'you (forgot|failed|should have|did not|didn\'t)'], name: 'About the text, not the person', hint: 'Say what the page does to the reader, without judging the author.' }
		],
		why: 'The author knows where to look, why it matters, what to write, and what to fix first.',
		sample: `# Review of the FAQ

## Must

Place: "Can I send reminders again? Yes."

Effect: the shop will wait for a second reminder that Heronbill never sends.

Proposal: "No. Heronbill sends one reminder for each bill."

## Should

Place: "Why was no reminder sent? There can be several reasons."

Effect: the reader learns nothing and has to write to Rui.

Proposal: list them: no address, paid, overdue, already reminded, or reminders off.

## Idea

Place: "Why Heronbill? Because billing should be easy!"

Effect: a reader with a problem has to read past it.

Proposal: remove the question, or move one line about the tool to the README.`,
		wrongs: [
			'# Review\n\n## Must\n\nFix the FAQ, it is unclear.\n\n## Should\n\nAdd more detail.\n\n## Idea\n\nMake it nicer.',
			'# Review\n\n## Must\n\nPlace: "Can I send reminders again?"\nEffect: it is bad.\nProposal: rewrite it.'
		]
	},
	'13.4': {
		kind: 'page', slug: 'a-one-page-style-guide', title: 'A style guide on one page',
		prompt: 'Write the Heronbill style guide: Readers, Words (a table), Sentences and Form. Keep it under one page.',
		start: '# Style guide\n\nBe clear and consistent. Write good English and keep it professional.',
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'headingCount', min: 4, max: 8, name: 'The parts are there', hint: 'Add "## Readers", "## Words", "## Sentences" and "## Form".' },
			{ rule: 'table', min: 4, cols: ['write|use', 'not|instead|avoid'], name: 'A table of words with four rows', hint: 'Columns "We write" and "We do not write".' },
			{ rule: 'has', re: '\\|[\\s"“`*]*bills?[\\s"”`*]*\\|[^\\n]*invoice', name: 'Bill, not invoice', hint: 'Readers searched "invoice". Choose one word and list the other.' },
			{ rule: 'has', re: '\\b(1\\d|2\\d|fifteen|eighteen|twenty(-five)?)[ -]words?\\b', name: 'A sentence length you can count', hint: 'Write for example "at most 20 words".' },
			{ rule: 'has', re: 'british|american', name: 'Which spelling', hint: 'Say British or American.' },
			{ rule: 'has', under: '^form', re: 'code', name: 'How names and commands look', hint: 'Under "Form", say that settings and commands are written as code.' },
			{ rule: 'sentence', max: 20, name: 'The guide keeps its own sentences short', hint: 'No sentence over 20 words.' },
			{ rule: 'length', max: 220, name: 'It fits on one page', hint: 'Cut to 220 words of running text or fewer.' }
		],
		why: 'Every rule on the page is one a second writer can follow and a reviewer can point to.',
		sample: `# Heronbill style guide

## Readers

Ines and the shop staff, who send bills. Developers who call the API.

## Words

| We write | We do not write |
|---|---|
| bill | invoice |
| customer | client |
| reminder | notice |
| use | utilise |

## Sentences

- Use at most 20 words.
- Call the reader "you".
- Use British spelling.

## Form

- Write settings, file names and commands as code.
- Titles say what the reader gets.
- Write dates as 2027-03-10 and amounts as 95.25 EUR.

For everything else, we follow the Microsoft Writing Style Guide.`,
		wrongs: [
			'# Style guide\n\n## Readers\n\nEveryone.\n\n## Words\n\nUse simple words.\n\n## Sentences\n\nKeep them short.\n\n## Form\n\nBe consistent.',
			'# Style guide\n\n## Words\n\n| We write | We do not write |\n|---|---|\n| bill | invoice |\n\nUse British spelling and at most 20 words.'
		]
	},
	'13.5': {
		kind: 'answers', slug: 'automatic-checks-for-links-and-style', title: 'What catches what',
		prompt: 'Who finds each fault? Answer with one word: links, run, style, form or person.',
		source: 'links: the link check of this course. run: the check that runs the commands of a guide. style: a style linter with your word list. form: a Markdown linter. person: a reader who knows or tries the program.',
		fields: [
			{ label: 'A page was renamed and an old link still points to it', accept: ['links', 'link'], hint: 'Which check follows links?' },
			{ label: 'A guide tells the reader to set the old setting name and run remind', accept: ['run'], hint: 'The program itself can say that the name is ignored.' },
			{ label: 'The API page says the limit goes up to 100', accept: ['person'], hint: 'It is a sentence, not a command or a link.' },
			{ label: 'A page says invoice where the guide says bill', accept: ['style', 'vale'], hint: 'Which tool knows your word list?' },
			{ label: 'A heading jumps from level 1 to level 3', accept: ['form', 'markdownlint'], hint: 'This is about the shape of the Markdown.' }
		],
		why: 'Programs take the faults of form and the commands. Meaning stays with a person.',
		sample: 'A page was renamed and an old link still points to it: links\nA guide tells the reader to set the old setting name and run remind: run\nThe API page says the limit goes up to 100: person\nA page says invoice where the guide says bill: style\nA heading jumps from level 1 to level 3: form',
		wrongs: [
			'A page was renamed and an old link still points to it: links\nA guide tells the reader to set the old setting name and run remind: links\nThe API page says the limit goes up to 100: style\nA page says invoice where the guide says bill: style\nA heading jumps from level 1 to level 3: form'
		]
	},
	'13.6': {
		kind: 'sections', slug: 'publishing-a-documentation-site', title: 'A plan before anything goes out',
		prompt: 'Write the publishing plan for the Heronbill pages. Publish nothing.',
		start: 'Source folder: \nLeft out: \nWho publishes: \nCheck after: \nHow to go back: ',
		fields: [
			{ label: 'Source folder', re: 'docs', hint: 'Which folder holds the pages for readers?' },
			{ label: 'Left out', minWords: 5, re: '(sources|support|interview|settings|keys?\\b|outbox|data\\b|phone|email)[\\s\\S]*(sources|support|interview|settings|keys?\\b|outbox|data\\b|phone|email)', hint: 'Name at least two private things: which files hold names, numbers or keys?' },
			{ label: 'Who publishes', minWords: 5, hint: 'A person or a step, and when.' },
			{ label: 'Check after', minWords: 6, re: 'open|link|search|read|look|phone|version', hint: 'Say what you do with the real page.' },
			{ label: 'How to go back', minWords: 5, re: 'previous|earlier|last|revert|roll|again|\\bold', hint: 'Which version do you publish again, and how?' }
		],
		why: 'Only the pages go out, somebody looks at them, and there is a way back.',
		sample: 'Source folder: docs, and nothing above it.\nLeft out: sources, because support requests hold a name and a phone number, and settings.txt with its keys.\nWho publishes: each merge to the main branch, after the link check passes.\nCheck after: open the address, follow one link, search for reminder and read the version.\nHow to go back: publish the previous commit again, tried once before the first release.',
		wrongs: [
			'Source folder: the project\nLeft out: nothing\nWho publishes: me\nCheck after: build passed\nHow to go back: fix it',
			'Source folder: docs\nLeft out: old drafts that nobody reads\nWho publishes: somebody when there is time for it\nCheck after: the build finishes without errors\nHow to go back: delete the site'
		]
	},
	'13.7': {
		kind: 'page', slug: 'versions-of-the-product-versions-of-the-page', title: 'A page that knows its version',
		prompt: 'Give the old reminders page a version: say which one it is for, how to find yours, and what changed for people coming from an earlier one.',
		start: t(`# Turn reminders on

Reminders are off at first.

1. Open ´settings.txt´.
2. Set ´REMINDER_DELAY=3´.
3. Save the file and run ´node heronbill.mjs remind´.`),
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'early', words: 30, re: '1\\.4', name: 'The version is near the top', hint: 'Say "This page is for Heronbill 1.4" before the steps.' },
			{ rule: 'has', re: 'heronbill\\.mjs version', name: 'How to find your version', hint: 'Give the command that prints the version.' },
			{ rule: 'has', re: 'REMIND_DAYS\\s*=\\s*([1-9]|[12]\\d|30)\\b', name: 'The steps use the new name', hint: 'Set REMIND_DAYS to a number from 1 to 30.' },
			{ rule: 'not', re: '(set|define|add)\\s+´?REMINDER_DELAY'.replace('´', '`'), name: 'No step uses the old name', hint: 'The old name is only mentioned, never set.' },
			{ rule: 'has', re: '(before|earlier|older|1\\.3|upgrad|updat|renamed|was called)[\\s\\S]*REMINDER_DELAY|REMINDER_DELAY[\\s\\S]*(before 1\\.4|earlier|older|1\\.3|renamed|old name)', name: 'The old name is there for people who have it', hint: 'Add a sentence: before 1.4 the setting was called REMINDER_DELAY.' },
			{ rule: 'has', re: 'ignore|no longer|does nothing|stays? off|has no effect', name: 'What happens with the old name', hint: 'Say what version 1.4 does with the old name.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it.' }
		],
		why: 'A reader on any version can tell whether the page is for them and what to change.',
		sample: t(`# Turn reminders on

This page is for Heronbill 1.4. To see your version, run:

´´´bash
node heronbill.mjs version
´´´

## Steps

1. Open ´settings.txt´.
2. Set ´REMIND_DAYS=3´.
3. Save the file.
4. Run ´node heronbill.mjs remind´.

## If you come from an earlier version

Before 1.4 the setting was called ´REMINDER_DELAY´. Version 1.4 ignores that name and shows a warning. Rename it to ´REMIND_DAYS´.`),
		wrongs: [
			t('# Turn reminders on\n\nVersion 1.4.\n\n1. Open ´settings.txt´.\n2. Set ´REMINDER_DELAY=3´.'),
			t('# Turn reminders on\n\n1. Open ´settings.txt´.\n2. Set ´REMIND_DAYS=3´.\n3. Run ´node heronbill.mjs remind´.')
		]
	}
};
