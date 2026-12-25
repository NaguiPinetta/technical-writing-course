// Module 3 · Structure. Interfaces: see ../README.md.
export const dir = 'm03-structure';
const vague = '\\b(overview|misc|information|introduction|various|functionality|general)\\b';
export const lessons = {
	'3.1': {
		kind: 'sections', slug: 'titles-that-say-what-you-get', title: 'Titles that say what you get',
		prompt: 'Write a new title for four Heronbill pages, so that a reader can choose the right one from a list of titles alone. A good title here has at least three to five words.',
		source: `The four pages as you find them in docs/:

errors.md, title "Errors": a table of error codes, such as E12 and E14, with their text.
api.md, title "API": how a program reads bills and adds them.
faq.md, title "FAQ": questions about reminders, and two about the tool in general.
release-notes.md, title "Release notes", section 1.4.0: says that REMINDER_DELAY is now REMIND_DAYS.`,
		start: 'Errors page: \nAPI page: \nQuestions page: \nRelease 1.4.0: ',
		fields: [
			{ label: 'Errors page', minWords: 4, re: 'error|code|refus|message', not: vague, hint: 'Say what the reader has in front of them, an error code, and what they get for it.' },
			{ label: 'API page', minWords: 4, re: 'bill', not: vague, hint: 'Say what a developer can do through it. Use the word "bills".' },
			{ label: 'Questions page', minWords: 3, re: 'remind', not: vague + '|\\bFAQ\\b', hint: 'Name the subject most of the questions share, reminders.' },
			{ label: 'Release 1.4.0', minWords: 5, re: '^(?=[\\s\\S]*1\\.4)(?=[\\s\\S]*(remind|REMIND_DAYS))', not: vague, hint: 'Name the version and the thing a reader must act on: the reminder setting.' }
		],
		why: 'Each title can be chosen from a list, without opening the page.',
		sample: `Errors page: What each error code means and how to fix it
API page: Read and add bills from your own program
Questions page: Questions about reminders that were or were not sent
Release 1.4.0: Upgrading to 1.4: rename your reminder setting`,
		wrongs: [
			'Errors page: Errors\nAPI page: API\nQuestions page: FAQ\nRelease 1.4.0: Release notes',
			'Errors page: General information about errors\nAPI page: API overview and functionality\nQuestions page: Various frequently asked questions\nRelease 1.4.0: Various improvements and fixes'
		]
	},
	'3.2': {
		kind: 'page', slug: 'put-the-answer-first', title: 'The answer, then the reasons',
		prompt: 'Ines asks why B-107 got no reminder. Rewrite the reply so that the title and the first sentences already answer.',
		start: `# About B-107

Thank you for your message. Reminders have been part of Heronbill for a while, and they work with a setting in the settings file. When the remind command is run, the program goes through all bills. It looks at whether each bill is paid, whether it was reminded before and how many days are left. In the case of B-107, the due date was 8 March 2027 and the practice date is 10 March 2027. As a result, no reminder was sent, because the command passes over bills that are overdue.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'has', in: 'title', re: 'overdue|late|past|due date|was due', name: 'The title already answers', hint: 'Put the reason in the title: what is it about B-107 that stopped the reminder?' },
			{ rule: 'early', words: 30, re: 'overdue|\\blate\\b|due date|was due|past (its )?due|only (go out )?before', name: 'The answer is in the first 30 words', hint: 'Move the last sentence of the old reply to the top.' },
			{ rule: 'has', re: '8 March|2027-03-08', name: 'The date that proves it', hint: 'Give the due date of B-107.' },
			{ rule: 'not', re: 'thank you for|for a while|it should be noted', name: 'No warm-up', hint: 'Cut what the reader can lose without losing the answer.' },
			{ rule: 'sentence', max: 24, name: 'No sentence over 24 words', hint: 'One idea in each sentence.' },
			{ rule: 'length', min: 12, max: 90, name: 'Between 12 and 90 words', hint: 'Keep the answer, the reason and one thing to do.' }
		],
		why: 'A reader who stops after the first line already has the answer.',
		sample: `# B-107 got no reminder because it is overdue

B-107 was due on 8 March 2027, two days before today. The \`remind\` command passes over bills that are already late.

## What you can do

Contact the customer yourself. Heronbill has no message for late bills.`,
		wrongs: [
			'# About B-107\n\nThank you for your message. We looked into it. Reminders only go out before the due date, and B-107 was due on 8 March 2027.',
			'# Reminders and B-107\n\nThe program checks whether a bill is paid. It checks whether it was reminded. It counts the days that are left. It then writes a file for each email. Those files are in a folder called outbox. After all of these checks, it turns out that B-107, due on 8 March 2027, is overdue.'
		]
	},
	'3.3': {
		kind: 'page', slug: 'headings-people-can-scan', title: 'Headings that can be scanned',
		prompt: 'Rewrite the headings of this front page so that a reader finds the right part by reading the headings only. Move a sentence if it sits under the wrong one.',
		start: `# Heronbill

## Introduction

Heronbill keeps bills and sends payment reminders for a small workshop. It needs Node 18 or later.

## Details

Run \`node heronbill.mjs bills\` to see every bill. Add \`--status overdue\` to see only the late ones.

## Usage

Add a bill with \`node heronbill.mjs add --customer C-01 --amount 50 --due 2027-04-01\`. When the money arrives, run \`node heronbill.mjs pay B-104\`. No command undoes this.

## Misc

\`node heronbill.mjs remind --dry-run\` shows who would get a reminder and sends nothing. To back up, copy the whole folder.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'headingCount', min: 3, max: 6, name: 'Three to six headings', hint: 'One heading for each thing a reader comes to do.' },
			{ rule: 'not', in: 'headings', re: '\\b(introduction|details|usage|misc|overview|general|information|other)\\b|(^|\\n)\\s*(commands|bills|files|features|money)\\s*(\\n|$)', name: 'No heading that could sit on any page', hint: 'Replace each with what the reader finds under it.' },
			{ rule: 'has', under: 'pa(y|id)', re: 'heronbill\\.mjs pay', name: 'Paying is under a heading that says so', hint: 'Give the part with the pay command a heading with "pay" or "paid".' },
			{ rule: 'has', under: 'remind', re: 'dry-run', name: 'Reminders have their own heading', hint: 'Put the trial run under a heading with the word "remind" or "reminder".' },
			{ rule: 'has', in: 'headings', re: 'back ?up|copy|keep .*safe', name: 'Backup can be found', hint: 'A reader looking for backup will not look under "Misc". Name it in a heading.' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'Split long sentences.' }
		],
		why: 'The headings alone now work as a list of what the page can do for you.',
		sample: `# Heronbill: bills for a small workshop

Heronbill keeps bills and sends payment reminders. It needs Node 18 or later.

## See which bills are open or late

Run \`node heronbill.mjs bills\` to see every bill. Add \`--status overdue\` to see only the late ones.

## Add a bill and mark it as paid

Add a bill with \`node heronbill.mjs add --customer C-01 --amount 50 --due 2027-04-01\`. When the money arrives, run \`node heronbill.mjs pay B-104\`. No command undoes this.

## Check who gets a reminder

\`node heronbill.mjs remind --dry-run\` shows who would get a reminder and sends nothing.

## Back up your bills

Copy the whole folder.`,
		wrongs: [
			'# Heronbill\n\n## Overview\n\nHeronbill keeps bills.\n\n## Commands\n\nRun `node heronbill.mjs pay B-104`. Run `node heronbill.mjs remind --dry-run`.\n\n## Other information\n\nCopy the folder.',
			'# Heronbill\n\n## Bills\n\nRun `node heronbill.mjs bills`, or `node heronbill.mjs pay B-104`.\n\n## Money\n\n`node heronbill.mjs remind --dry-run` shows reminders.\n\n## Files\n\nCopy the folder.'
		]
	},
	'3.4': {
		kind: 'page', slug: 'lists-tables-or-text', title: 'The right shape for the content',
		prompt: 'Turn this paragraph into a page about the settings file: a table for the settings and numbered steps for changing one.',
		start: `# Settings

The settings are in settings.txt. SENDER is the name on the email, and without it the name is Heronbill. CURRENCY is the word printed after an amount, EUR if you leave it out. REMIND_DAYS is how many days before the due date a reminder can go out, from 0 to 30, and 0, which is also what you get without it, means off. READ_KEY lets a program read bills through the API and WRITE_KEY lets it also change them, and both are empty without a line. TODAY fixes the date for practice, and without it the real date is used. To change one you open the file, change the value and save, and if the API is running you have to restart it.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'table', min: 6, cols: ['setting|name', 'does|means|meaning|use|what|purpose|for\\b|controls|description', 'without|default|missing|leave'], name: 'A table of the six settings', hint: 'Three columns: setting, what it does, without it. One row for each setting, no empty cell.' },
			{ rule: 'has', re: '\\|[^\\n]*REMIND_DAYS[^\\n]*\\b30\\b[^\\n]*\\|', name: 'The range is in its row', hint: 'Say in the row of REMIND_DAYS that it goes from 0 to 30.' },
			{ rule: 'steps', min: 3, max: 6, name: 'Numbered steps for a change', hint: 'Open, change, save, and restart the API if it runs.' },
			{ rule: 'stepVerbs', name: 'Each step starts with what to do', hint: 'Begin with a verb, or with "If ..., " and then a verb.' },
			{ rule: 'has', in: 'steps', re: 'restart|stop .*start|start .*again', name: 'The restart is a step', hint: 'A running API reads the settings only when it starts.' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'A table cell holds what a long sentence tried to hold.' }
		],
		why: 'Things to look up sit in a table, things to do in order sit in a numbered list.',
		sample: `# Settings

The settings are lines in the file \`settings.txt\`, written as \`NAME=value\`.

| Setting | What it does | Without it |
|---|---|---|
| \`SENDER\` | The name on the email | Heronbill |
| \`CURRENCY\` | The word after an amount | EUR |
| \`REMIND_DAYS\` | Days before the due date for a reminder, 0 to 30 | 0, which is off |
| \`READ_KEY\` | Lets a program read bills | empty: no read-only key |
| \`WRITE_KEY\` | Lets a program read and change bills | empty: no changes through the API |
| \`TODAY\` | Fixes the date for practice | the real date |

## Change a setting

1. Open \`settings.txt\`.
2. Change the value after the equals sign.
3. Save the file.
4. If the API is running, stop it and start it again.`,
		wrongs: [
			'# Settings\n\n- SENDER is the name on the email.\n- CURRENCY is printed after an amount.\n- REMIND_DAYS goes from 0 to 30.\n- READ_KEY reads.\n- WRITE_KEY writes.\n- TODAY is the date.\n- Open the file, change it, save it and restart.',
			'# Settings\n\n| Setting | What it does |\n|---|---|\n| SENDER | name |\n| REMIND_DAYS | days, 0 to 30 |\n\n1. Open the file.\n2. Change it.\n3. Restart.'
		]
	},
	'3.5': {
		kind: 'page', slug: 'links-and-references', title: 'Links that say where they lead',
		prompt: 'Rewrite the end of the front page so that each link says what the reader gets when they follow it.',
		start: `# Heronbill help

Simply run the script with the desired command. For more information click [here](reminders.md).

## Misc

See also [API](api.md) and [errors](errors.md).`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'linkText', name: 'No "here" and no bare address', hint: 'The link text names what is behind the link.' },
			{ rule: 'not', re: '\\[\\s*[^\\]\\s]+(\\s+[^\\]\\s]+)?\\s*\\]\\(', name: 'Each link text has three words or more', hint: '"API" names a thing. Say what the reader can do there.' },
			{ rule: 'has', re: '\\]\\(reminders\\.md\\)', name: 'The reminder page is still linked', hint: 'Keep the link to reminders.md.' },
			{ rule: 'has', re: '\\]\\(api\\.md\\)', name: 'The API page is still linked', hint: 'Keep the link to api.md.' },
			{ rule: 'has', re: '\\]\\(errors\\.md\\)', name: 'The error page is still linked', hint: 'Keep the link to errors.md.' },
			{ rule: 'not', re: 'see also|for more information|click', name: 'No link sentence without a reason', hint: 'Say when a reader needs the page, not that there is more.' }
		],
		why: 'A reader can choose a link without trying it first.',
		sample: `# Heronbill help

## Choose what you came to do

- To warn customers before a bill is due, [turn on payment reminders](reminders.md).
- To use bills from your own program, read [how the API works](api.md).
- If a command stops with a code, [look up the error code](errors.md).`,
		wrongs: [
			'# Heronbill help\n\nReminders are explained [here](reminders.md). The API is [here](api.md) and errors are [here](errors.md).',
			'# Heronbill help\n\n- [Reminders](reminders.md)\n- [API](api.md)\n- [Errors](errors.md)'
		]
	},
	'3.6': {
		kind: 'sections', slug: 'splitting-and-joining-pages', title: 'A plan to join and split',
		prompt: 'Plan where the facts about reminders will live, and which Heronbill page does two jobs and should be split.',
		source: `What is in docs/ today:

README.md: what the tool is, its parts, a list of links.
reminders.md: how to switch reminders on (with no setting name).
faq.md: "How do I turn on reminders?", "Can I send reminders again?", "Why was no reminder sent?" and two more.
release-notes.md: REMINDER_DELAY is now REMIND_DAYS; dry run.
api.md: what the API is, the calls, and at the end a part called "Errors".
errors.md: a table of codes.
pt-BR/reminders.md: the reminder page in Portuguese, from version 1.3.`,
		start: 'Pages that hold reminder facts now: \nOne home for them: \nWhat the other pages keep: \nPage to split: \nWhat to check afterwards: ',
		fields: [
			{ label: 'Pages that hold reminder facts now', re: '^(?=[\\s\\S]*reminders\\.md)(?=[\\s\\S]*faq)(?=[\\s\\S]*release)', hint: 'Name the English files that tell a shop something about reminders. There are three.' },
			{ label: 'One home for them', minWords: 6, re: 'reminders\\.md', hint: 'Name the file and say why a reader would look there.' },
			{ label: 'What the other pages keep', minWords: 8, re: 'link', hint: 'Say what stays on them, and that they link to the home page.' },
			{ label: 'Page to split', minWords: 8, re: 'api\\.md|faq', hint: 'Which page does two jobs? Name the file and the two jobs.' },
			{ label: 'What to check afterwards', minWords: 6, re: 'link|pt-BR|portuguese|translat', hint: 'What can break when text moves? Think of links and of the translation.' }
		],
		why: 'Each fact has one home, and the plan says what else has to follow it.',
		sample: `Pages that hold reminder facts now: reminders.md, faq.md and release-notes.md.
One home for them: reminders.md, because its name is what a reader looking for reminders would open.
What the other pages keep: the questions page keeps one line and a link. The release notes keep the change and link to the steps.
Page to split: api.md lists the calls and also has a part about errors. The error part moves to errors.md.
What to check afterwards: every link in the folder, and the Portuguese page, which still says the old name.`,
		wrongs: [
			'Pages that hold reminder facts now: reminders.md\nOne home for them: a new page\nWhat the other pages keep: everything\nPage to split: none\nWhat to check afterwards: nothing',
			'Pages that hold reminder facts now: reminders.md and faq.md\nOne home for them: faq.md, because questions are popular with readers.\nWhat the other pages keep: they keep a full copy of the steps.\nPage to split: README.md is too short.\nWhat to check afterwards: spelling.'
		]
	}
};
