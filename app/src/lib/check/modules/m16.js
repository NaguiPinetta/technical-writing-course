// Module 16 · Found and still right. Interfaces: see ../README.md.
export const dir = 'm16-found-and-still-right';
export const lessons = {
	'16.1': {
		kind: 'page', slug: 'the-words-readers-search-for', title: 'A page for "undo paid"',
		prompt: 'Write the page for a reader who typed "undo paid". Say the truth about undo, use their words and tell them what to do.',
		start: `# Payment state management

The payment status of a billing record is updated by means of the pay operation. This operation is not reversible.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'has', in: 'title', re: '(undo|wrong|mistake|by mistake|revers|take back)', name: 'The title has the reader\'s problem', hint: 'They typed "undo paid". Use words like undo or wrong.' },
			{ rule: 'has', in: 'title', re: 'paid|payment', name: 'The title says it is about payment', hint: 'Put "paid" or "payment" in the title.' },
			{ rule: 'early', words: 30, re: 'no (command|way|undo)|cannot|can\'t|there is no|does not (have|offer)|not possible', name: 'The answer comes first', hint: 'In the first two sentences, say that there is no command for it.' },
			{ rule: 'has', in: 'prose', re: 'invoices?\\b', name: 'The reader\'s word "invoice" is there', hint: 'Say once that a bill is an invoice.' },
			{ rule: 'has', in: 'prose', re: '\\bbills?\\b', name: 'The name the program uses is there', hint: 'Heronbill says "bill".' },
			{ rule: 'has', in: 'prose', re: '\\bRui\\b|support', name: 'Whom to ask', hint: 'Who answers support?' },
			{ rule: 'has', in: 'prose', re: '(number|id)\\b|B-\\d+', name: 'What to send', hint: 'Ask the reader to give the bill number.' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs (bill|bills)\\b', name: 'A way to see the status', hint: 'Put "node heronbill.mjs bill B-102" in a code block.' },
			{ rule: 'not', re: 'heronbill\\.mjs (undo|unpay)', name: 'No command that does not exist', hint: 'Run help: there is no undo.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader finds the page by their own words and learns at once what is and is not possible.',
		sample: `# I marked the wrong bill as paid: can I undo it?

There is no command to undo a payment in Heronbill. Do not run \`pay\` again.

Heronbill calls an invoice a bill.

## Check the bill

\`\`\`bash
node heronbill.mjs bill B-102
\`\`\`

The status line says \`paid\` or not.

## Ask for help

Write to Rui, who answers support, and give the bill number. A bill marked as paid gets no reminder, so write soon.`,
		wrongs: [
			'# Undo a payment\n\nRun `node heronbill.mjs undo B-102` to undo the paid invoice bill. Ask support with the number if it fails.',
			'# Payments\n\nThe pay command marks a bill as paid. It cannot be reversed. Invoices are called bills. Contact support with the number.'
		]
	},
	'16.2': {
		kind: 'page', slug: 'titles-descriptions-and-one-true-address', title: 'The labels of one page',
		prompt: 'Repair the head of the reminders page: title, description, canonical link and the basic OpenGraph tags.',
		start: `# Head of the reminders page

\`\`\`html
<head>
  <meta charset="utf-8">
  <title>Docs</title>
  <meta name="description" content="Documentation.">
</head>
\`\`\``,
		rules: [
			{ rule: 'headings', name: 'One heading for the page you hand in', hint: 'Keep the line that starts with "# ".' },
			{ rule: 'has', in: 'code', re: '<title>[^<]*remind[^<]*</title>', name: 'The title names what the reader can do', hint: 'Put reminders in the title element.' },
			{ rule: 'has', in: 'code', re: '<meta(?=[^>]*name=["\']description["\'])[^>]*content="(?=[^"]*remind)([^"\\s]+\\s+){7,}[^"]*"', name: 'A description of at least eight words', hint: 'Say what the reader gets, and mention reminders.' },
			{ rule: 'has', in: 'code', re: '<link(?=[^>]*rel=["\']canonical["\'])[^>]*href=["\']https://docs\\.example\\.com/[^"\']+["\']', name: 'A canonical link with the full address', hint: 'rel="canonical" and an href that starts with https://docs.example.com/.' },
			{ rule: 'has', in: 'code', re: '<meta(?=[^>]*property=["\']og:title["\'])[^>]*content=("[^"]{8,}"|\'[^\']{8,}\')', name: 'og:title', hint: 'Use property="og:title".' },
			{ rule: 'has', in: 'code', re: '<meta(?=[^>]*property=["\']og:type["\'])[^>]*content=["\'](article|website)["\']', name: 'og:type', hint: 'For a guide, article will do.' },
			{ rule: 'has', in: 'code', re: '<meta(?=[^>]*property=["\']og:image["\'])[^>]*content=["\']https://[^"\']+["\']', name: 'og:image', hint: 'Give a full address of a picture.' },
			{ rule: 'has', in: 'code', re: '^(?=[\\s\\S]*?<link(?=[^>]*rel=["\']canonical["\'])[^>]*?href=["\']([^"\']+)["\'])[\\s\\S]*?<meta(?=[^>]*property=["\']og:url["\'])[^>]*?content=["\']\\1["\']', name: 'og:url is the same as the canonical address', hint: 'Copy the canonical address into og:url.' }
		],
		why: 'The page says what it is, and there is one address for it.',
		sample: `# Head of the reminders page

\`\`\`html
<head>
  <meta charset="utf-8">
  <title>Send a reminder before a bill is due · Heronbill</title>
  <meta name="description" content="Switch on payment reminders in Heronbill and check who gets one before you send.">
  <link rel="canonical" href="https://docs.example.com/heronbill/reminders">
  <meta property="og:title" content="Send a reminder before a bill is due">
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://docs.example.com/heronbill/reminders">
  <meta property="og:image" content="https://docs.example.com/heronbill/reminders.png">
  <meta property="og:image:alt" content="Trial run: two customers would get a reminder, one has no address.">
</head>
\`\`\``,
		wrongs: [
			'# Head\n\n```html\n<title>Reminders</title>\n<meta name="description" content="About reminders.">\n```',
			'# Head\n\n```html\n<title>Send payment reminders · Heronbill</title>\n<meta name="description" content="Switch on reminders and see who gets one before you send.">\n<link rel="canonical" href="/reminders">\n<meta name="og:title" content="Send payment reminders">\n<meta property="og:url" content="https://docs.example.com/">\n```'
		]
	},
	'16.3': {
		kind: 'sections', slug: 'sharing-it-where-readers-already-are', title: 'An answer, not an advertisement',
		prompt: 'Plan a reply to a developer whose call with limit=100 fails. Do not post it anywhere.',
		start: `Place: 
Rules: 
Who I am: 
Answer: 
Link: 
Not doing: `,
		fields: [
			{ label: 'Place', minWords: 3, hint: 'Where was the question asked?' },
			{ label: 'Rules', minWords: 6, re: 'rule|guideline|conduct|pinned|moderator', hint: 'Say what you read first and what you look for.' },
			{ label: 'Who I am', minWords: 4, re: 'I[\'’]m\\b|(I|we) (look after|maintain|write|wrote|work|built|am|help)|my (project|product|documentation|docs|tool)', hint: 'Start with "I" and your connection to the tool.' },
			{ label: 'Answer', minWords: 8, re: '(?=[\\s\\S]*\\b50\\b)(?=[\\s\\S]*(E13|400))', hint: 'Give the highest limit and the status or error code.' },
			{ label: 'Link', minWords: 3, re: 'page|parameter|limit|docs|https://', hint: 'Name one exact page.' },
			{ label: 'Not doing', minWords: 4, hint: 'For example: no copies in other groups.' }
		],
		why: 'The reader is helped even without the link, and knows who is speaking.',
		sample: `Place: The developer forum where the question about limit=100 was asked.
Rules: I read the rules page and the pinned message, and look for what they say about your own links.
Who I am: I look after the Heronbill documentation.
Answer: Since version 1.4 the highest limit is 50, so limit=100 gets 400 with E13. Use after for the next page.
Link: The API page about parameters and limits.
Not doing: No copies in other groups and no second account.`,
		wrongs: [
			'Place: Everywhere.\nRules: None needed.\nWho I am: A happy user.\nAnswer: Check our docs.\nLink: The home site.\nNot doing: Nothing.',
			'Place: A developer forum.\nRules: I will read the rules there first.\nWho I am: A fan of the tool.\nAnswer: The highest limit is 100, send it again.\nLink: The API page.\nNot doing: No copies to other places.'
		]
	},
	'16.4': {
		kind: 'answers', slug: 'measuring-whether-a-page-helps', title: 'Read the numbers with care',
		prompt: 'Compute from page-feedback.csv and search-terms.csv, then judge.',
		start: `Answers on reminders: 
Yes share on reminders: 
Searches in total: 
Searches with no page: 
Share with no page: 
Release notes with one more yes: 
Is api clearly better than release notes: `,
		fields: [
			{ label: 'Answers on reminders', value: 31, hint: 'Add yes and no for reminders.md.' },
			{ label: 'Yes share on reminders', value: 9.7, tol: 0.5, hint: 'Yes divided by all answers, as a percentage.' },
			{ label: 'Searches in total', value: 183, hint: 'Add the column of searches.' },
			{ label: 'Searches with no page', value: 109, hint: 'Add only the rows with "no".' },
			{ label: 'Share with no page', value: 59.6, tol: 0.6, hint: 'The second number divided by the total.' },
			{ label: 'Release notes with one more yes', value: 22.2, tol: 0.5, hint: 'One "no" turns into "yes": 9 answers, 2 of them yes.' },
			{ label: 'Is api clearly better than release notes', accept: ['no'], hint: 'How much does one answer change these shares?' }
		],
		why: 'You counted, and you saw how little one small share can carry.',
		sample: `Answers on reminders: 31
Yes share on reminders: 9.7%
Searches in total: 183
Searches with no page: 109
Share with no page: 59.6%
Release notes with one more yes: 22.2%
Is api clearly better than release notes: no`,
		wrongs: [
			'Answers on reminders: 28\nYes share on reminders: 10.7%\nSearches in total: 12\nSearches with no page: 8\nShare with no page: 67%\nRelease notes with one more yes: 20%\nIs api clearly better than release notes: yes'
		]
	},
	'16.5': {
		kind: 'page', slug: 'feedback-on-the-page', title: 'A box that somebody opens',
		prompt: 'Rewrite the feedback block under the reminders page: a question about the task, a prompt, a warning, and who reads it by when.',
		start: `# Feedback on the reminders page

Did this page help? Yes / No

Comments: ______`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Keep one "# " title.' },
			{ rule: 'has', in: 'prose', re: 'remind[^.?!\\n]{0,60}\\?|\\b(did|could|can|were)\\b[^.?!\\n]{0,80}remind[^?\\n]{0,40}\\?', name: 'The question names the task', hint: 'Ask whether they got their reminders set up.' },
			{ rule: 'not', re: 'did this page help', name: 'No vague question', hint: 'Replace it with a question about the task.' },
			{ rule: 'has', in: 'prose', re: 'trying to|wanted to|want to (do|achieve)|were you (trying|doing)|your (goal|aim)|came to', name: 'It asks what they tried', hint: 'Ask what they were trying to do.' },
			{ rule: 'has', in: 'prose', re: 'where (did you |were you |you )(stop|get stuck|got stuck|stuck)|(which|what) step|what happened|where it (failed|stopped)', name: 'It asks where they stopped', hint: 'Ask where they stopped.' },
			{ rule: 'has', in: 'prose', re: '(do not|don\'t|never|leave out|no)\\b[^.\\n]*(email|e-mail|names?|keys?|addresses)', name: 'A warning about private data', hint: 'Say which things not to write.' },
			{ rule: 'has', in: 'prose', re: '\\b(Rui|Tomas|Ines)\\b[^.\\n]*\\b(reads?|checks?|answers?|looks?)\\b|\\bread by (Rui|Tomas|Ines)\\b|\\bI\\b[^.\\n]*\\b(read|check|answer)\\b', name: 'A named reader', hint: 'Name one person who reads the answers.' },
			{ rule: 'has', in: 'prose', re: 'every (week|monday|tuesday|wednesday|thursday|friday|month)|once a (week|month)|weekly|on (mondays|tuesdays|wednesdays|thursdays|fridays)', name: 'How often', hint: 'Say how often the answers are read.' },
			{ rule: 'has', in: 'prose', re: 'within (\\d+|one|two|three|seven|ten) (working )?(days?|weeks?)|by (the )?(next )?(monday|tuesday|wednesday|thursday|friday)', name: 'By when something happens', hint: 'Say within how many days the page is corrected.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'The reader knows what to write and what will happen to it.',
		sample: `# Feedback on the reminders page

Did you get your reminders set up? Yes / No

If not, what were you trying to do, and where did you stop?

Please do not write email addresses, customer names or keys.

Rui reads these answers once a week. If a step is wrong or missing, he corrects this page within seven days.

We cannot reply here. If you need an answer, write to support.`,
		wrongs: [
			'# Feedback\n\nDid this page help? Yes / No\n\nTell us more. The team reads every comment.',
			'# Feedback on the reminders page\n\nDid you set up your reminders? Yes / No\n\nWhat went wrong? Write your email address so that we can reply soon.'
		]
	},
	'16.6': {
		kind: 'page', slug: 'updating-and-retiring-old-pages', title: 'A note on an old page',
		prompt: 'Put a note at the top of the Portuguese page: out of date, which name to use, where the current page is, the owner and the date of the last check.',
		start: `# Lembretes de pagamento

<!-- translated from reminders.md at version 1.3 -->

Os lembretes vêm desligados. Para ligar, abra o arquivo \`settings.txt\` e defina \`REMINDER_DELAY=3\`. Reinicie o Heronbill.

Os clientes recebem um e-mail três dias antes do vencimento da conta.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Keep the title.' },
			{ rule: 'early', words: 30, re: 'desatualizad|desatualizou|antiga|não está mais (atualizada|correta)|versão antiga|out of date', name: 'The warning comes first', hint: 'Say "esta página está desatualizada" right under the title.' },
			{ rule: 'has', in: 'prose', re: '1\\.3|1\\.4', name: 'From which version', hint: 'Name the version of the translation or of the change.' },
			{ rule: 'has', re: 'REMIND_DAYS', name: 'The name that works', hint: 'Say which setting to use.' },
			{ rule: 'has', in: 'prose', re: 'REMINDER_DELAY[^.\\n]*(ignorad|não (é|funciona|vale)|deixou de)|(ignorad|não use)[^.\\n]*REMINDER_DELAY|ignor[^.\\n]*REMINDER_DELAY', name: 'The old name is called ignored', hint: 'Say in Portuguese that REMINDER_DELAY is ignored ("é ignorado").' },
			{ rule: 'not', re: '(?<!não |nunca )(defina|use|ajuste|coloque|configure) `?REMINDER_DELAY', name: 'No instruction with the old name', hint: 'Change or remove the old instruction.' },
			{ rule: 'has', re: '\\]\\(\\.\\./reminders\\.md\\)', name: 'A link to the current page', hint: 'Link to ../reminders.md.' },
			{ rule: 'linkText', name: 'The link says where it leads', hint: 'Name the page in the link text.' },
			{ rule: 'has', in: 'prose', re: '(responsável|owner)\\s*:\\s*\\p{L}+', name: 'An owner', hint: 'Write "Responsável:" and a name.' },
			{ rule: 'has', in: 'prose', re: '(verificação|verificada|revisão|revisada|checked|check)[^\\n]{0,20}2027-03-10', name: 'The date of the last check', hint: 'Write "Última verificação: 2027-03-10".' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it where a second idea begins.' }
		],
		why: 'A reader learns at once that the page is old and what to do instead.',
		sample: `# Lembretes de pagamento

**Atenção:** esta página está desatualizada. Foi traduzida da versão 1.3.

Desde a versão 1.4, o nome \`REMINDER_DELAY\` é ignorado; use \`REMIND_DAYS\`.

A página atual, em inglês: [lembretes de pagamento](../reminders.md).

Responsável: Marta. Última verificação: 2027-03-10.

<!-- translated from reminders.md at version 1.3 -->

Os lembretes vêm desligados. Para ligar, abra o arquivo \`settings.txt\` e defina \`REMIND_DAYS=3\`.

Os e-mails saem quando alguém roda \`node heronbill.mjs remind\`.`,
		wrongs: [
			'# Lembretes de pagamento\n\nEsta página está desatualizada. Para ligar, defina `REMINDER_DELAY=3`. Veja [aqui](../reminders.md).',
			'# Lembretes de pagamento\n\nOs lembretes vêm desligados. Para ligar, defina `REMIND_DAYS=3`. Reinicie o Heronbill.'
		]
	}
};
