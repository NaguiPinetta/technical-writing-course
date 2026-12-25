// Module 8 · Help and troubleshooting. Interfaces: see ../README.md.
export const dir = 'm08-help-and-troubleshooting';
export const lessons = {
	'8.1': {
		kind: 'page', slug: 'a-help-page-that-ends-the-search', title: 'Where does the key go?',
		prompt: 'Turn this part of the API page into one help page for a developer who searched for "api key". The answer comes first.',
		start: `# API

### Overview

The API is REST. Authentication is required.

## Errors

Standard HTTP codes are used. In case of an error, check your request.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: '\\bkeys?\\b', name: 'The title has the searched word', hint: 'The reader typed "api key". Put "key" in the title.' },
			{ rule: 'early', words: 30, re: 'settings\\.txt', name: 'The answer comes first', hint: 'Say in the first sentences that the keys are in settings.txt.' },
			{ rule: 'has', re: 'READ_KEY[\\s\\S]*WRITE_KEY|WRITE_KEY[\\s\\S]*READ_KEY', name: 'Both keys by their names', hint: 'Open settings.txt and name both lines.' },
			{ rule: 'codeBlock', re: 'Authorization: Bearer practice-read', name: 'Where the key goes, ready to copy', hint: 'Show one curl command with the header, in a code block.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs serve', name: 'The server is started first', hint: 'The API answers only while "node heronbill.mjs serve" is running.' },
			{ rule: 'has', re: '401|E02', name: 'The failure the reader saw', hint: 'Say what a missing or wrong key gives: the number and the code.' },
			{ rule: 'not', re: 'Standard HTTP|authentication is required|check your request', name: 'No answer that sends the reader away', hint: 'Cut sentences that name no file, no header and no code.' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader has the key, the header, a command that works and the reason it may fail.',
		sample: `# Where your API key is and where it goes

The API keys are in the file \`settings.txt\`, in the Heronbill folder. Send one with every call, in the Authorization header.

- \`READ_KEY\` can look at bills. In the practice copy it is \`practice-read\`.
- \`WRITE_KEY\` can also add a bill, mark it paid and send a reminder.

## Make a call

1. Start the API and leave that terminal open.

   \`\`\`bash
   node heronbill.mjs serve
   \`\`\`

2. In a second terminal, ask for the bills.

   \`\`\`bash
   curl -H "Authorization: Bearer practice-read" "http://localhost:4180/v1/bills"
   \`\`\`

You get a list of five bills and a field \`next\`.

## If it fails

- **401 with E02:** the key is missing or wrong. Check the word Bearer and the space after it.
- **403 with E05:** you used the read key to change something.
- **You changed a key:** stop the API and start it again.`,
		wrongs: [
			'# API\n\nAuthentication is required. You need a key. Standard HTTP codes are used.',
			'# Your API key\n\nAsk Tomas for a key and put it in your request. If it fails, check your request.'
		]
	},
	'8.2': {
		kind: 'page', slug: 'from-symptom-to-fix', title: 'No reminder was sent',
		prompt: 'Write the troubleshooting page for "no reminder was sent": one check to run first, then a table from what the reader sees to the cause and the fix.',
		start: `# FAQ

**Why was no reminder sent?** There can be several reasons.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: 'no reminder|(not|n[\'’]t) (sent|send|get|go|going|arriv|receiv)|did not|got no|missing|nothing happen', name: 'The title is the symptom', hint: 'Use the words of the reader, for example "No reminder was sent".' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs remind --dry-run', name: 'One check to run first', hint: 'Start with the trial run. It changes nothing.' },
			{ rule: 'table', min: 7, cols: ['see|symptom|sign', 'cause|why|reason', 'do|fix'], name: 'From what you see to what you do', hint: 'A table with the columns "What you see", "Cause" and "What to do", one row for each of the seven reasons.' },
			{ rule: 'has', re: 'run(ning)? `?remind`?|not run|by itself|nobody ran', name: 'Nobody ran the command', hint: 'Heronbill sends only when somebody runs remind.' },
			{ rule: 'has', re: 'reminders off', name: 'Reminders are off', hint: 'Quote the first line that the program prints when they are off.' },
			{ rule: 'has', re: 'already paid|is paid|\\bpaid\\b', name: 'The bill is paid', hint: 'A paid bill gets no reminder.' },
			{ rule: 'has', re: 'overdue', name: 'The bill is late', hint: 'An overdue bill gets no reminder from the command.' },
			{ rule: 'has', re: 'already (had|has|been|got|reminded)|remind(ed|er)[^|\\n]*(already|before)|already[^|\\n]*remind|(one|second) reminder', name: 'It had its reminder', hint: 'One reminder for each bill.' },
			{ rule: 'has', re: 'not due yet|not yet due|due (later|after|in more)|too (far|early)|far (away|ahead|off)|more than [^.|]*days|outside [^|\\n]*days|not (due )?within', name: 'It is not due soon', hint: 'A bill due later than REMIND_DAYS days waits.' },
			{ rule: 'has', re: 'skipped: no address', name: 'No address', hint: 'Quote the line that the program prints.' }
		],
		why: 'The reader starts from what they see and ends with one thing to do.',
		sample: `# No reminder was sent

Start with the trial run. It sends nothing and changes no bill.

\`\`\`bash
node heronbill.mjs remind --dry-run
\`\`\`

If your bill is listed with "would remind", run \`remind\` without \`--dry-run\`. If not, find your case.

| What you see | Cause | What to do |
|---|---|---|
| "would remind", but no file in \`outbox\` | Nobody ran \`remind\`. It does not run by itself. | Run \`node heronbill.mjs remind\` |
| "reminders off" | \`REMIND_DAYS\` is 0, missing or under its old name | Set \`REMIND_DAYS=3\` in \`settings.txt\` |
| "skipped: no address" | The customer has no email address | Add it in \`data/bills.json\` |
| Not listed, status "paid" | The bill is paid | Nothing |
| Not listed, status "overdue" | The date has passed | Write to the customer yourself |
| Not listed, "reminded" has a date | It already had its one reminder | Look in \`outbox\` |
| Not listed, open and not reminded | It is due later than your number of days | Wait, or raise \`REMIND_DAYS\` |

If the command stops with \`Error E15\`, write a whole number from 0 to 30 as \`REMIND_DAYS\`.

## Look at one bill

For a bill that is not listed, ask for its status and its reminder date:

\`\`\`bash
node heronbill.mjs bill B-107
\`\`\``,
		wrongs: [
			'# Reminders\n\nCheck your settings and try again. If it does not work, contact support.',
			'# No reminder was sent\n\n```bash\nnode heronbill.mjs remind --dry-run\n```\n\n| What you see | Cause | What to do |\n|---|---|---|\n| reminders off | off | turn on |\n| skipped: no address | no address | add it |'
		]
	},
	'8.3': {
		kind: 'page', slug: 'the-page-behind-an-error-message', title: 'The page behind E12',
		prompt: 'Write the help entry for Error E12. Somebody copies the message into the search box: say what it means, what a valid value looks like and what to do.',
		start: `# Errors

| Code | Text |
|---|---|
| E12 | Invalid amount |`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: 'E12\\b.*invalid amount', name: 'The title is the message', hint: 'Copy it as the program prints it: the code and the words.' },
			{ rule: 'has', re: 'greater than (zero|0)|more than (zero|0)|above (zero|0)|larger than (zero|0)|bigger than (zero|0)|positive', name: 'The amount is above zero', hint: 'Try --amount 0 and say what is allowed.' },
			{ rule: 'has', re: 'two (decimals|decimal places|digits)|2 decimal', name: 'How many decimals', hint: 'Try --amount 12.345.' },
			{ rule: 'has', re: 'comma', name: 'Point, not comma', hint: 'Say what to do with a comma, and with a thousands separator.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs add --customer C-\\d\\d --amount \\d+(\\.\\d\\d?)? --due \\d{4}-\\d\\d-\\d\\d', name: 'One valid command', hint: 'Show a whole add command with a valid amount.' },
			{ rule: 'has', re: 'nothing (was|is|has been) (saved|added|changed)|no bill (was|is) (saved|added|made|created)|(not|n[\'’]t) (been )?(save|add|create|store|record)', name: 'What happened to the data', hint: 'Did the program save a bill? Run bills and look.' },
			{ rule: 'sentence', max: 20, name: 'No sentence over 20 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader learns what the program accepts, and that nothing was saved.',
		sample: `# Error E12: Invalid amount

Heronbill did not accept the amount of a new bill. Nothing was saved.

## A valid amount

- It is a number greater than zero.
- It has at most two decimal places.
- It uses a point, not a comma, and no separator for thousands.

So \`1250\` and \`1250.00\` work. \`1.250,00\`, \`12,50\`, \`0\` and \`12.345\` do not.

## What to do

Run the command again with the amount written this way:

\`\`\`bash
node heronbill.mjs add --customer C-05 --amount 1250.00 --due 2027-04-02
\`\`\`

Through the API, the same code comes with status 422.`,
		wrongs: [
			'# Errors\n\n| Code | Text |\n|---|---|\n| E12 | Invalid amount |\n\nEnter a valid amount.',
			'# Error E12: Invalid amount\n\nThe amount you entered is invalid. Please check it and try again.'
		]
	},
	'8.4': {
		kind: 'answers', slug: 'an-honest-list-of-common-questions', title: 'What belongs in the FAQ',
		prompt: 'For each question, answer add (people ask it, the page lacks it), change (it is there and the answer is wrong or empty) or drop (nobody asked). Then count.',
		source: `The FAQ today:
  Why Heronbill? Because billing should be easy!
  Is Heronbill secure? Security is very important to us.
  How do I turn on reminders? See the documentation.
  Can I send reminders again? Yes.
  Why was no reminder sent? There can be several reasons. (Lesson 8.2 gave this one a page.)

Also open: sources/support-requests.csv and sources/search-terms.csv in your practice copy.`,
		fields: [
			{ label: 'Why Heronbill', accept: ['drop', 'remove', 'cut', 'delete'], hint: 'Look for anybody who asked it.' },
			{ label: 'Is Heronbill secure', accept: ['drop', 'remove', 'cut', 'delete'], hint: 'Look for it in the requests and the searches. What does the answer tell a reader?' },
			{ label: 'How do I turn on reminders', accept: ['change', 'fix', 'rewrite'], hint: 'People ask it often. Read the answer it gets.' },
			{ label: 'Can I send reminders again', accept: ['change', 'fix', 'rewrite'], hint: 'Try it, or read what Tomas said.' },
			{ label: 'How do I undo a payment', accept: ['add', 'new'], hint: 'Search for "undo" in both files.' },
			{ label: 'Where does the API key go', accept: ['add', 'new'], hint: 'Search for "api key" and "401".' },
			{ label: 'Searches that found no page', value: 109, hint: 'Add up the column "searches" for the rows with "no".' }
		],
		why: 'Questions come from people, answers come from the program, and "no" is an answer.',
		sample: `Why Heronbill: drop
Is Heronbill secure: drop
How do I turn on reminders: change
Can I send reminders again: change
How do I undo a payment: add
Where does the API key go: add
Searches that found no page: 109`,
		wrongs: [
			'Why Heronbill: change\nIs Heronbill secure: change\nHow do I turn on reminders: change\nCan I send reminders again: drop\nHow do I undo a payment: drop\nWhere does the API key go: add\nSearches that found no page: 183'
		]
	},
	'8.5': {
		kind: 'page', slug: 'turning-support-replies-into-pages', title: 'From one reply to a page',
		prompt: 'A developer asked why the API gives only five bills, and got a one-line reply. Write the page that answers the next developer.',
		start: `S-07,2027-02-02,developer,"I only get five bills from the API. Where are the others?","Use limit, and after for the next page."`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'has', in: 'title', re: '\\ball\\b|\\bevery\\b|more than (five|5)|more bills|only (five|5)', name: 'The title says what the reader wants', hint: 'They want all the bills, or more than five.' },
			{ rule: 'has', re: '(five|\\b5\\b)[^.\\n]*(default|unless|without|if you)|default[^.\\n]*(five|\\b5\\b)|(without|if you)[^.\\n]*(five|\\b5\\b)', name: 'Why there are five', hint: 'Say that five is the default.' },
			{ rule: 'codeBlock', re: 'Authorization: Bearer practice-read[^\\n]*limit=50', name: 'A call that asks for more', hint: 'A curl command with the key and limit=50 in the address.' },
			{ rule: 'codeBlock', re: 'after=B-\\d+', name: 'A call for the next page', hint: 'Show the second call, with after and a bill number.' },
			{ rule: 'has', re: 'next[^.\\n]*null|null[^.\\n]*next', name: 'How to know it is the end', hint: 'Say what the field next holds on the last page.' },
			{ rule: 'has', re: '(limit|highest|most|maximum|at most|up to)[^.\\n]{0,30}\\b50\\b|\\b50\\b[^.\\n]{0,30}(highest|most|maximum)|(1|one) to 50\\b', name: 'The highest value is said', hint: 'Say what the highest limit is.' },
			{ rule: 'not', re: 'S-07|as you (asked|wrote)|you asked|\\bdear\\b|^hi\\b|thanks for', name: 'Nothing that belongs to one person', hint: 'Cut the greeting and the ticket number. The page is for the next reader.' },
			{ rule: 'sentence', max: 22, name: 'No sentence over 22 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The next developer finds it by searching and does not need to write.',
		sample: `# Get all your bills from the API, not only five

A call to \`/v1/bills\` returns five bills unless you ask for more. Five is the default.

## Ask for more

The highest value of \`limit\` is 50. The API must be running.

\`\`\`bash
curl -H "Authorization: Bearer practice-read" "http://localhost:4180/v1/bills?limit=50"
\`\`\`

## Get the next page

Each answer has a field \`next\`. If it holds a bill number, send that number as \`after\`:

\`\`\`bash
curl -H "Authorization: Bearer practice-read" "http://localhost:4180/v1/bills?after=B-105"
\`\`\`

Repeat until \`next\` is \`null\`. A limit above 50 gives 400 with E13.`,
		wrongs: [
			'Hi, thanks for writing. Use limit, and after for the next page.',
			'# The limit parameter\n\nThe API supports pagination. Use `limit` (max 100) and `after`.'
		]
	}
};
