// Module 7 · Guides and tutorials. Interfaces: see ../README.md.
export const dir = 'm07-guides-and-tutorials';
export const lessons = {
	'7.2': {
		kind: 'page', slug: 'the-how-to-guide', title: 'A guide that reaches the goal',
		prompt: 'Rewrite the page about reminders so that somebody at the shop can switch them on without asking. Find the exact names in the program.',
		start: `# Reminder functionality

It should be noted that reminders can be configured by the user in order to facilitate timely payment. The reminder functionality is disabled by default. Simply set the delay variable to the desired value and restart. Notices are then sent to the relevant clients when an invoice is about to become due, provided that the prerequisites are met, and it is also possible for a test to be performed beforehand.

If it does not work, contact support.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: 'send|remind (?!er func)|turn on|switch on|set up|email', name: 'The title names the goal', hint: 'What does the reader want to do? Begin with the verb.' },
			{ rule: 'has', re: 'before you (start|begin)|you need|what you need|requirements', in: 'headings', name: 'What must be true comes first', hint: 'Add a part "Before you start" and say who gets no reminder.' },
			{ rule: 'steps', min: 3, max: 8, name: 'Numbered steps', hint: 'Write three to eight steps, one action each.' },
			{ rule: 'has', re: '`?settings\\.txt`?[\\s\\S]*REMIND_DAYS\\s*=\\s*([1-9]|[12]\\d|30)\\b', name: 'The exact file, name and value', hint: 'Open settings.txt in your copy of Heronbill. Write the name and a value from 1 to 30.' },
			{ rule: 'not', re: 'REMINDER_DELAY|delay variable', name: 'No old name', hint: 'The setting was renamed in version 1.4. The program knows the new name.' },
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
	}
};
