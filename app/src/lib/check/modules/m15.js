// Module 15 · Announce and explain. Interfaces: see ../README.md.
export const dir = 'm15-announce-and-explain';
export const lessons = {
	'15.1': {
		kind: 'page', slug: 'release-notes-people-read', title: 'Notes that say what to do',
		prompt: 'Rewrite the release notes for Heronbill 1.4.0. Say first what a reader must do, then what else they notice. Use sources/changes-1.4.md.',
		start: `# Release notes

## 1.4.0

- Refactored settings loader (#61)
- REMINDER_DELAY -> REMIND_DAYS
- dry run
- limit cap
- Fixed bug with E32
- Various improvements`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: '1\\.4', name: 'The title says which version', hint: 'Put the version number in the title.' },
			{ rule: 'early', words: 45, re: 'REMIND_DAYS', name: 'The renamed setting comes first', hint: 'Within the first lines of text, name the new setting.' },
			{ rule: 'has', re: 'REMINDER_DELAY', name: 'The old name is there too', hint: 'The reader searches for the name in their own file.' },
			{ rule: 'has', in: 'prose', re: 'rename|replace|(change|use|write|set|put|enter)\\b.{0,60}REMIND_DAYS', name: 'It says what to do', hint: 'Write the action, for example "rename ... to ...".' },
			{ rule: 'has', in: 'prose', re: 'ignor|no (more )?(reminders?|emails?)\\b|reminders? (are |is |stay |will )?(off|not (be )?sent)|(not|n\'t) send|sends? nothing|nothing is sent|reminders? (will )?stop', name: 'It says what happens otherwise', hint: 'What does the program do with the old name?' },
			{ rule: 'has', re: 'dry-run', name: 'The trial run by its name', hint: 'Name the command: remind --dry-run.' },
			{ rule: 'has', re: 'limit[\\s\\S]{0,100}\\b50\\b|\\b50\\b[\\s\\S]{0,100}limit', name: 'The new API limit', hint: 'Developers need the highest limit, as a number.' },
			{ rule: 'has', re: 'E13', name: 'What a higher limit gets', hint: 'The table of changes gives an error code.' },
			{ rule: 'has', re: 'E32', name: 'The second reminder', hint: 'Say which code a second reminder gives now.' },
			{ rule: 'not', re: 'refactor|#\\d+|various improvements|loader', name: 'Nothing only the team can use', hint: 'Take out tidying of code, change numbers and "various improvements".' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'A reader finds what breaks first, then what else concerns them.',
		sample: `# Heronbill 1.4.0, released 8 March 2027

## Before you update

If you had reminders on, rename \`REMINDER_DELAY\` to \`REMIND_DAYS\` in \`settings.txt\`. Heronbill ignores the old name, so no reminder is sent.

## Added

- \`remind --dry-run\` shows who would get a reminder and sends nothing.

## Changed

- For developers: the highest \`limit\` in the API is 50, it was 100. A higher value gives 400 with E13.

## Fixed

- For developers: a second reminder for the same bill now gives E32. It gave E99.`,
		wrongs: [
			'# Heronbill 1.4.0\n\n- Settings loader refactored (#61)\n- REMINDER_DELAY renamed to REMIND_DAYS\n- Added dry-run\n- API limit is now 50 (E13)\n- E32 fixed',
			'# Heronbill 1.4.0\n\n## Added\n\n- A trial run, `remind --dry-run`, shows who would get a reminder.\n\n## Changed\n\n- The highest limit is 50, otherwise E13.\n- A second reminder gives E32.\n- The reminder setting has a new name.'
		]
	},
	'15.2': {
		kind: 'page', slug: 'the-announcement', title: 'One message for each reader',
		prompt: 'Replace the draft with two messages about Heronbill 1.4, one under "## To Ines" and one under "## To developers". Each gets only what that reader needs.',
		start: `# Announcement

Hi all, we are thrilled to announce Heronbill 1.4, packed with exciting improvements. We have refactored internals, added a dry run, capped limits and fixed bugs. Check out the release notes for details.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and give each message a "## " heading.' },
			{ rule: 'has', under: '^(?:(?:to|for|message|the message)\\b.*?)?(?:ines|shop)\\b', re: 'REMINDER_DELAY[\\s\\S]*REMIND_DAYS|REMIND_DAYS[\\s\\S]*REMINDER_DELAY', name: 'Ines gets both names of the setting', hint: 'Under "## To Ines", say which name to change into which.' },
			{ rule: 'has', under: '^(?:(?:to|for|message|the message)\\b.*?)?(?:ines|shop)\\b', re: 'ignor|no (more )?(reminders?|emails?)\\b|nothing (is|will be) sent|sends? nothing|(not|n\'t) (be )?(sent|send)|reminders? (will )?stop', name: 'Ines learns what happens without it', hint: 'Say what the old name does now.' },
			{ rule: 'has', under: '^(?:(?:to|for|message|the message)\\b.*?)?(?:ines|shop)\\b', re: 'dry-run', name: 'Ines hears about the trial run', hint: 'Name remind --dry-run in her message.' },
			{ rule: 'not', under: '^(?:(?:to|for|message|the message)\\b.*?)?(?:ines|shop)\\b', re: '\\bE13\\b|\\bE32\\b|\\bAPI\\b', name: 'No developer news for Ines', hint: 'Move API changes and their codes to the other message.' },
			{ rule: 'has', under: '^(?:(?:to|for|message|the message)\\b.*?)?developers?\\b', re: '\\b50\\b[\\s\\S]*E13|E13[\\s\\S]*\\b50\\b', name: 'Developers get the limit and the code', hint: 'Under "## To developers", write the highest limit and the error code.' },
			{ rule: 'has', under: '^(?:(?:to|for|message|the message)\\b.*?)?developers?\\b', re: 'E32', name: 'Developers hear about the second reminder', hint: 'Say which code it gives now.' },
			{ rule: 'has', re: '\\]\\([^)]*release[^)]*\\)', times: 2, name: 'Each message links to the notes', hint: 'End each message with [release notes for 1.4](release-notes.md).' },
			{ rule: 'linkText', name: 'The link says where it leads', hint: 'Name the page in the link text.' },
			{ rule: 'ban', list: ['thrilled', 'excited', 'exciting', 'packed', 'delighted', 'amazing', 'internals', 'refactored'], name: 'No excitement, no internal work', hint: 'Cut words about how you feel or what you tidied.' },
			{ rule: 'length', max: 170, name: 'Both messages together are short', hint: 'Keep 170 words or fewer. The notes hold the rest.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'Each reader gets the change that concerns them and one thing to do.',
		sample: `# Two messages about Heronbill 1.4

## To Ines

Subject: Rename one setting before your next reminders

Please rename \`REMINDER_DELAY\` to \`REMIND_DAYS\` in \`settings.txt\`. Heronbill 1.4 ignores the old name, so nothing is sent until you do.

You can now try first: \`remind --dry-run\` shows who would get a reminder.

More: [release notes for 1.4](release-notes.md)

## To developers

Subject: The highest limit is now 50

A higher value gets status 400 with code E13. A second reminder for the same bill now gives E32.

More: [release notes for 1.4](release-notes.md)`,
		wrongs: [
			'# Heronbill 1.4\n\nWe are excited to share version 1.4. REMINDER_DELAY is now REMIND_DAYS, there is a dry run, the limit is 50 (E13) and E32 is fixed. See [release notes](release-notes.md).',
			'# Heronbill 1.4\n\n## To Ines\n\nVersion 1.4 is out. The API limit is 50 now, with E13, and there is a dry-run. See the [release notes](release-notes.md).\n\n## To developers\n\nVersion 1.4 is out. See the [release notes](release-notes.md).'
		]
	},
	'15.3': {
		kind: 'sections', slug: 'a-technical-blog-post', title: 'One question, one answer',
		prompt: 'Plan a post about why Heronbill keeps its bills in files. Fill in each part with your own words.',
		start: `Question: 
Answer: 
Try it: 
Price: 
Left out: 
Title: `,
		fields: [
			{ label: 'Question', minWords: 6, re: '\\?', hint: 'One sentence that ends with a question mark.' },
			{ label: 'Answer', minWords: 6, re: 'back(s|ed)?[ -]?(it )?up|backup|folder|cop(y|ies|ied)', hint: 'Read what Tomas said. What can the shop do with files?' },
			{ label: 'Try it', minWords: 4, re: 'bills\\.json|data|folder|file|node heronbill', hint: 'What can the reader open or run to see it?' },
			{ label: 'Price', minWords: 5, re: 'same (moment|time)|at once|at a time|simultaneous|concurrent|(one|two) (people|person|persons|writes|writers?|users?|commands?)|overwrit|lose|lost', hint: 'What can files not do well here?' },
			{ label: 'Left out', minWords: 4, hint: 'Name two true things for another post.' },
			{ label: 'Title', minWords: 4, re: 'file|database|folder', hint: 'The title holds the subject of the question.' }
		],
		why: 'The post has one question, its answer, something to check and what it costs.',
		sample: `Question: Why does a billing tool keep its bills in files and not in a database?
Answer: So that the shop can back up one folder and be done. A database would need somebody to look after it.
Try it: Mark a bill as paid, then open data/bills.json and find the new line.
Price: Two writes at the same moment can lose one, so two people cannot enter bills at once.
Left out: How the API pages its results, and why the settings have their own file.
Title: Why Heronbill keeps its bills in a file`,
		wrongs: [
			'Question: What is Heronbill?\nAnswer: A billing tool with a CLI and an API.\nTry it: Read the docs.\nPrice: None.\nLeft out: Nothing.\nTitle: Our journey',
			'Question: Why files and not a database?\nAnswer: Files are simple and modern and fast.\nTry it: Open the data folder and look.\nPrice: There is no price, files are great.\nLeft out: The API and settings pages.\nTitle: Why we chose files'
		]
	},
	'15.4': {
		kind: 'page', slug: 'a-customer-story-that-is-true', title: 'Only what you can show',
		prompt: 'Remove every claim without a source from this story, keep what the sources do say, and say where each fact came from.',
		start: `# Alder Frame Shop transforms its billing

Alder Frame Shop transformed its billing with Heronbill and cut late payments by 40%. "It changed our lives and our customers love it," says Ines. The team now saves hours every week.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'not', re: '\\d+\\s*(%|percent)|\\bhours?\\b|doubled|halved', name: 'No number that nobody counted', hint: 'Cut percentages and saved time. No source holds them.' },
			{ rule: 'not', in: 'prose', re: '["“][^"”\\n]{15,}["”]', name: 'No quote that nobody said', hint: 'Remove the quotation. You have no words from Ines that she agreed to publish.' },
			{ rule: 'ban', list: ['transform(s|ed)?', 'changed our lives', 'loves?', 'revolutionary', 'effortless(ly)?', 'seamless(ly)?', 'game[- ]changer'], name: 'No praise words', hint: 'Say what happens, not how great it is.' },
			{ rule: 'has', re: 'invented|fictional|made[- ]up', name: 'The reader learns that the shop is invented', hint: 'Add one line that says so.' },
			{ rule: 'has', in: 'prose', re: '(every|each) (working )?(morning|day)|daily', name: 'What the shop does', hint: 'The interview says when the command is run.' },
			{ rule: 'has', in: 'prose', re: '(late|overdue)[^.]*\\b(no|none|not|nothing|never)\\b|\\b(no|none|not)\\b[^.]*(late|overdue)|without (a |an )?(saved )?(email |e-mail )?address|no (saved )?(email |e-mail )?address', name: 'A limit stays in', hint: 'Say which bills or customers get no reminder.' },
			{ rule: 'has', in: 'prose', re: 'approv|permission|agreed|consent', name: 'It says whether the customer agreed', hint: 'Write whether Ines has approved the text.' },
			{ rule: 'has', in: 'headings', re: 'sources?', name: 'A part for the sources', hint: 'Add "## Sources".' },
			{ rule: 'has', under: 'sources?', re: 'tomas|interview|program|heronbill\\.mjs|changes', name: 'Each source can be found', hint: 'Name the interview or the program under Sources.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' },
			{ rule: 'length', max: 180, name: 'Short, because the facts are few', hint: 'Keep 180 words or fewer.' }
		],
		why: 'Every line can be traced, and nobody is quoted who did not speak.',
		sample: `# How Alder Frame Shop sends payment reminders

Alder Frame Shop is an invented business, used for practice. This is a draft: Ines has not approved it yet.

## Each morning

The shop frames pictures and uses Heronbill for its bills. Ines runs the \`remind\` command every morning. Each open bill that is due soon gets one email.

## What gets no reminder

Late bills get none. A customer without a saved address gets none either.

## Sources

- Talk with Tomas, 4 March 2027: Ines runs the command every morning. To be confirmed with Ines.
- The program, version 1.4: which bills get a reminder.`,
		wrongs: [
			'# How Alder Frame Shop uses Heronbill\n\nThe shop is invented. Ines runs `remind` every morning and late payments are down by 40%. Late bills get no reminder. Ines approved this.\n\n## Sources\n\n- Talk with Tomas',
			'# How Alder Frame Shop uses Heronbill\n\nThe shop is invented. "Reminders save me so much trouble," says Ines, who runs them every morning. Overdue bills get none. She approved it.\n\n## Sources\n\n- The program'
		]
	},
	'15.5': {
		kind: 'sections', slug: 'turning-a-page-into-a-talk', title: 'A talk with one message',
		prompt: 'Plan a ten-minute talk from the guide about payment reminders.',
		start: `Listeners: 
Message: 
Demo: 
If the demo fails: 
Cut: 
Last slide: `,
		fields: [
			{ label: 'Listeners', minWords: 3, hint: 'Say who sits in front of you and what they do.' },
			{ label: 'Message', minWords: 6, re: 'before|first|without sending|sends? nothing|try|check|see\\b', hint: 'One sentence about seeing who gets a reminder before sending.' },
			{ label: 'Demo', re: 'remind\\s+--dry-run', hint: 'Write the command of the trial run.' },
			{ label: 'If the demo fails', minWords: 4, re: 'slide|screenshot|saved|recording|video|copy|print|paste', hint: 'What will you show that you prepared earlier?' },
			{ label: 'Cut', minWords: 4, hint: 'List at least three true things that the message does not need.' },
			{ label: 'Last slide', minWords: 4, re: 'guide|page|docs|address|link|try|run', hint: 'What should a listener do next, and where?' }
		],
		why: 'One message, shown for real, with a backup and a next step.',
		sample: `Listeners: People who run small workshops and send their own bills.
Message: You can see who gets a reminder before you send a single one.
Demo: Set REMIND_DAYS=3, then run node heronbill.mjs remind --dry-run.
If the demo fails: Show a slide with the saved output of the trial run.
Cut: The API keys, the reason for using files, and the list of error codes.
Last slide: Try the trial run yourself, with the address of the reminders guide.`,
		wrongs: [
			'Listeners: Everyone.\nMessage: Heronbill has many features.\nDemo: I will show the whole tool.\nIf the demo fails: I will fix it.\nCut: Nothing.\nLast slide: Thank you.',
			'Listeners: Shop owners who send bills.\nMessage: Reminders are a great feature of this tool.\nDemo: node heronbill.mjs remind\nIf the demo fails: Show a saved slide of it.\nCut: The API, the files and the errors.\nLast slide: Read the guide page.'
		]
	}
};
