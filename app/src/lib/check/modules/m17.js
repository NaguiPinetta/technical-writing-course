// Module 17 · Localization. Interfaces: see ../README.md.
export const dir = 'm17-localization';

const choose = (label, word, hint) => ({ label, accept: word === 'localize' ? ['localize', 'localise'] : [word], hint });

// The saved answer of lesson 17.6, written for this course. Each line has its English back-translation.
const SAVED = `Saved answer, written for this course. It has mistakes on purpose.

English page (the source):
1  Send a reminder before a bill is due
2  Heronbill sends one reminder for each bill.
3  It sends nothing by itself: you run the command.
4  The command skips overdue bills.
5  Open the file settings.txt and set REMIND_DAYS=3.
6  Customers get a reminder when their bill is due in three days or less.
7  To see who would get a reminder, do a dry run:
8  node heronbill.mjs remind --dry-run
9  A customer without an email address is skipped.

AI translation (Brazilian Portuguese), each line with its back-translation into English:
1  Envie um lembrete antes do vencimento da conta
   (back: Send a reminder before the due date of the bill)
2  O Heronbill envia um lembrete para cada conta.
   (back: Heronbill sends one reminder for each bill.)
3  Os lembretes são enviados automaticamente todos os dias.
   (back: The reminders are sent automatically every day.)
4  As contas vencidas também recebem um lembrete.
   (back: Overdue bills also get a reminder.)
5  Abra o arquivo settings.txt e defina DIAS_DE_LEMBRETE=3.
   (back: Open the file settings.txt and set DAYS_OF_REMINDER=3.)
6  Os clientes recebem um lembrete três dias depois do vencimento da conta.
   (back: Customers get a reminder three days after the due date of the bill.)
7  Para ver quem receberia um lembrete, faça uma corrida seca:
   (back: To see who would get a reminder, do a dry race:)
8  node heronbill.mjs lembrar --simulacao
   (back: node heronbill.mjs remind --simulation)
9  Um cliente sem e-mail cadastrado é ignorado.
   (back: A customer without a registered email is skipped.)`;

const OLD_PT = `# Lembretes de pagamento

<!-- translated from reminders.md at version 1.3 -->

Os lembretes vêm desligados. Para ligar, abra o arquivo \`settings.txt\` e defina \`REMINDER_DELAY=3\`. Reinicie o Heronbill.

Os clientes recebem um e-mail três dias antes do vencimento da conta.`;

const PHRASES = `The old page in English:
Payment reminders. Reminders are off. To turn them on, open settings.txt and set REMINDER_DELAY=3. Restart Heronbill. Customers get an email three days before the bill is due.

Portuguese sentences you can use, each with its meaning:
- O Heronbill não envia lembretes sozinho.
  (Heronbill does not send reminders by itself.)
- Eles só saem quando alguém executa o comando remind.
  (They go out only when somebody runs the command remind.)
- Os lembretes vêm desligados.
  (Reminders are off to begin with.)
- Abra o arquivo settings.txt e defina REMIND_DAYS=3.
  (Open the file settings.txt and set REMIND_DAYS=3.)
- Os valores vão de 0 (desligado) a 30.
  (Values go from 0, off, to 30.)
- Para ver quem receberia um lembrete, sem enviar nada, execute:
  (To see who would get a reminder, without sending anything, run:)
- Para enviar os lembretes, execute:
  (To send the reminders, run:)
- Cada conta recebe um único lembrete.
  (Each bill gets one single reminder.)
- O comando ignora as contas vencidas.
  (The command skips overdue bills.)
- Cliente sem e-mail cadastrado não recebe lembrete.
  (A customer with no email address saved gets no reminder.)
- Se a API estiver rodando, reinicie a API depois de mudar o arquivo.
  (If the API is running, restart the API after changing the file.)`;

export const lessons = {
	'17.1': {
		kind: 'answers', slug: 'translate-localize-or-leave-it-deciding-what-is-worth-it', title: 'Translate, localize or leave it',
		prompt: 'Alder Frame Shop now has Portuguese speakers: one person in the shop and some customers in Brazil. For each text, write translate, localize or leave.',
		fields: [
			choose('Guide about reminders, for the shop', 'translate', 'A person has to follow it, and the facts stay the same.'),
			choose('Reminder email to a customer in Brazil', 'localize', 'Language is one part. Look at the date and the amount too.'),
			choose('The name REMIND_DAYS', 'leave', 'The program reads this name exactly.'),
			choose('Planning note of November 2026', 'leave', 'Is it still true, and does a reader need it?'),
			choose('Announcement to customers, with a joke about cold coffee', 'localize', 'A joke carried over word for word may stop being one.'),
			choose('The line B-104 skipped, as the program prints it', 'leave', 'The reader compares your page with what the screen shows.')
		],
		why: 'Each text got the cheapest treatment that still works for its reader.',
		sample: `Guide about reminders, for the shop: translate
Reminder email to a customer in Brazil: localize
The name REMIND_DAYS: leave
Planning note of November 2026: leave
Announcement to customers, with a joke about cold coffee: localize
The line B-104 skipped, as the program prints it: leave`,
		wrongs: ['Guide about reminders, for the shop: translate\nReminder email to a customer in Brazil: translate\nThe name REMIND_DAYS: translate\nPlanning note of November 2026: translate\nAnnouncement to customers, with a joke about cold coffee: translate\nThe line B-104 skipped, as the program prints it: translate']
	},
	'17.2': {
		kind: 'page', slug: 'writing-text-that-translates-well', title: 'A text a translator cannot misread',
		prompt: 'Rewrite this English draft before anybody translates it. Keep the facts true: somebody has to run the command.',
		start: `# Reminders

Once you've flipped the switch you're good to go, and it takes care of chasing your customers, which saves a ton of time. If it acts up, check it or have them check it, as the case may be. Run it every so often so nobody falls through the cracks.`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and a title.' },
			{ rule: 'ban', list: ['flip(ped)? the switch', 'good to go', 'takes? care of', 'chas(e|es|ing)', 'a ton of', 'acts? up', 'as the case may be', 'every so often', '(fall|falls|falling|slips?) through the cracks'], name: 'No idioms', hint: 'Say the literal thing: what to set, what to run, how often.' },
			{ rule: 'not', re: '\\bonce\\b', name: 'No "once"', hint: '"Once" can mean "one time" or "after". Write "after", or "one reminder".' },
			{ rule: 'steps', min: 2, max: 6, name: 'Numbered steps', hint: 'Put the actions in a numbered list, one in each step.' },
			{ rule: 'has', re: 'REMIND_DAYS\\s*=\\s*([1-9]|[12]\\d|30)\\b', name: 'The exact setting', hint: 'Name the setting and give a value from 1 to 30.' },
			{ rule: 'has', re: 'node heronbill\\.mjs remind', name: 'The exact command', hint: 'Write node heronbill.mjs remind.' },
			{ rule: 'has', re: '\\b(not|never|nothing|nobody|no reminders?|n.t)\\b[^.\\n]{0,60}(by (itself|themselves)|on (its|their) own|automatic)|\\b(until|unless|only (when|if|after))\\b[^.\\n]{0,20}\\b(you|somebody|someone|a person)\\b|\\b(you|somebody|someone|a person) (must|has to|have to|needs? to) run', name: 'Says that nothing happens by itself', hint: 'A translator cannot guess this. Say that Heronbill does not send by itself.' },
			{ rule: 'sentence', max: 18, name: 'No sentence over 18 words', hint: 'One idea, one sentence.' }
		],
		why: 'Every sentence has one reading, so two translators would write the same facts.',
		sample: `# Send payment reminders

Heronbill does not send reminders by itself. A person must run a command.

1. Open the file \`settings.txt\`.
2. Set \`REMIND_DAYS=3\`.
3. Run \`node heronbill.mjs remind\`.

Run the command every working day. Each bill gets one reminder. The command skips overdue bills.`,
		wrongs: [
			'# Reminders\n\nOnce you have set it up, Heronbill takes care of the rest.',
			'# Send payment reminders\n\n1. Flip the switch in settings.\n2. Run it every so often.'
		]
	},
	'17.3': {
		kind: 'page', slug: 'a-glossary-and-what-never-gets-translated', title: 'Glossary and do-not-translate list',
		prompt: 'Fill in a glossary for Brazilian Portuguese, decide between conta and cobrança for "bill", give the reason, and list what stays as it is.',
		source: `Possible words, with their usual meaning:
conta: a bill to pay; also an account
cobrança: a charge, or the act of asking for payment, often for money that is late
lembrete: a reminder
data de vencimento: due date
vencida: past its due date
paga: paid
cliente: customer`,
		start: `# Glossary, English to Portuguese (Brazil)

| English | Portuguese | Note |
|---|---|---|
| bill | ? | ? |

## Why this word for bill

## Do not translate
`,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# " and use "## " for the parts.' },
			{ rule: 'table', min: 5, cols: ['english', 'portug', 'note|meaning'], name: 'A glossary of five terms', hint: 'Add rows: reminder, due date, overdue, customer. Columns English, Portuguese, Note.' },
			{ rule: 'has', re: '\\|\\s*bill\\s*\\|\\s*[`*_]*(conta|cobrança)[`*_]*\\s*\\|', name: 'One word chosen for bill', hint: 'Write one of the two in the Portuguese column, not both.' },
			{ rule: 'has', under: 'why|reason', re: '^(?=[\\s\\S]*\\bconta\\b)(?=[\\s\\S]*\\bcobrança\\b)(?=[\\s\\S]*\\bbecause\\b)', name: 'The reason, for both words', hint: 'Under "Why", name both conta and cobrança and use "because".' },
			{ rule: 'has', under: 'not translate|never translate', re: 'REMIND_DAYS', name: 'The setting name stays', hint: 'Add it under "Do not translate".' },
			{ rule: 'has', under: 'not translate|never translate', re: '\\bremind\\b', name: 'The command stays', hint: 'Add `remind` in backticks under "Do not translate".' },
			{ rule: 'has', under: 'not translate|never translate', re: 'B-104', name: 'Bill numbers stay', hint: 'Add an example of a bill number, such as B-104.' }
		],
		why: 'A translator, a person or a program, now has one word for each thing and a list of what to copy unchanged.',
		sample: `# Glossary, English to Portuguese (Brazil)

| English | Portuguese | Note |
|---|---|---|
| bill | conta | the amount a customer has to pay |
| reminder | lembrete | one email for each bill |
| due date | data de vencimento | written as day, month, year for readers |
| overdue | vencida | past the due date |
| paid | paga | used about a conta |
| customer | cliente | the person who gets the email |

## Why this word for bill

We use conta because it is the everyday word for an amount to pay. We do not use cobrança, because it suggests asking for late money. Conta also means account. Heronbill has no accounts today, so we check this again if it gets them.

## Do not translate

- \`REMIND_DAYS\`: a setting name
- \`remind\`: a command
- \`settings.txt\`: a file name
- B-104: a bill number
- Heronbill: the product name`,
		wrongs: [
			'# Glossary\n\n| English | Portuguese | Note |\n|---|---|---|\n| bill | conta | x |\n| reminder | lembrete | x |\n| due date | vencimento | x |\n| overdue | vencida | x |\n| customer | cliente | x |',
			'# Glossary\n\n| English | Portuguese | Note |\n|---|---|---|\n| bill | conta or cobrança | both |\n| reminder | lembrete | x |\n| due date | vencimento | x |\n| overdue | vencida | x |\n| customer | cliente | x |\n\n## Do not translate\n\n- `DIAS_DE_LEMBRETE`'
		]
	},
	'17.4': {
		kind: 'page', slug: 'dates-numbers-money-names-and-units', title: 'Explain the formats to a Brazilian reader',
		prompt: 'This note shows a Brazilian reader a command that fails. Repair the command and explain the date and the amount. Write in Portuguese with English beside it, or in English.',
		start: `# Adicionar uma conta
(EN: Add a bill)

A data de vencimento é 10/03/2027.
(EN: The due date is 10 March 2027.)

O valor é 1.250,00 euros.
(EN: The amount is one thousand two hundred and fifty euros.)

\`\`\`
node heronbill.mjs add --customer C-01 --amount 1.250,00 --due 10/03/2027
\`\`\``,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'codeBlock', re: 'heronbill\\.mjs add --customer C-01 --amount 1250(\\.00?)? --due 2027-03-10', name: 'A command the program accepts', hint: 'Try it in your copy. The date is year, month, day. The amount has a dot before the cents and nothing between thousands.' },
			{ rule: 'not', in: 'code', re: '1\\.250,00|10/03/2027', name: 'No local forms in the command', hint: 'Keep the reader\'s forms in the explanation, not in what they type.' },
			{ rule: 'has', in: 'prose', re: '10/03/2027|10 de março', name: 'The reader sees their own date', hint: 'Keep 10/03/2027 in the text, next to the form to type.' },
			{ rule: 'has', re: 'ano\\b[^.\\n]{0,20}mês[^.\\n]{0,20}dia|year\\b[^.\\n]{0,20}month[^.\\n]{0,20}day|YYYY-MM-DD|AAAA-MM-DD', name: 'The order of the date', hint: 'Say the order: ano, mês e dia, or year, month, day.' },
			{ rule: 'has', in: 'prose', re: '\\bponto\\b|\\bdot\\b|decimal point|full stop|period', name: 'The sign before the cents', hint: 'Say that the program wants a dot (ponto), not a comma.' },
			{ rule: 'has', in: 'prose', re: '\\b1[.,]25\\b', name: 'The silent mistake', hint: 'Try --amount 1.250 and read the bill. Warn the reader what it becomes.' }
		],
		why: 'The reader sees their own forms, types the forms the program accepts, and knows the one mistake it will not catch.',
		sample: `# Adicionar uma conta
(EN: Add a bill)

Digite a data na ordem ano, mês e dia: para 10/03/2027, escreva \`2027-03-10\`.
(EN: Type the date in the order year, month, day: for 10/03/2027, write 2027-03-10.)

No valor, use ponto antes dos centavos e não separe os milhares: para 1.250,00, escreva \`1250.00\`.
(EN: In the amount, use a dot before the cents and nothing for thousands.)

Atenção: se você digitar \`1.250\`, o programa grava 1,25 euro e não avisa.
(EN: Careful: if you type 1.250, the program saves 1.25 euros and does not warn you.)

\`\`\`
node heronbill.mjs add --customer C-01 --amount 1250.00 --due 2027-03-10
\`\`\``,
		wrongs: [
			'# Adicionar uma conta\n\nEscreva a data e o valor como sempre: 10/03/2027 e 1.250,00.',
			'# Add a bill\n\nUse an ISO date and a plain number.\n\n```\nnode heronbill.mjs add --customer C-01 --amount 1250.00 --due 2027-03-10\n```'
		]
	},
	'17.5': {
		kind: 'page', slug: 'screens-and-pictures-longer-words-right-to-left', title: 'Room for longer words, and right to left',
		prompt: 'Write notes for whoever builds a screen for the shop: a table of two labels with their lengths, and the HTML for one Arabic sentence.',
		source: `The Arabic sentence (copy it, do not retype it):
يُرسَل تذكير واحد لكل فاتورة.
Meaning: One reminder is sent for each bill.

Labels: Due date is "Data de vencimento" in Portuguese. Send reminder is "Enviar lembrete".`,
		start: `# Notes for the screen

The button says Send reminder. Leave space for it.

\`\`\`html
<p>يُرسَل تذكير واحد لكل فاتورة.</p>
\`\`\``,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Start with "# ".' },
			{ rule: 'table', min: 2, cols: ['english', 'portug'], name: 'Two labels side by side', hint: 'A table with the columns English and Portuguese, for Due date and Send reminder.' },
			{ rule: 'has', re: 'Data de vencimento[^\\n]*\\b18\\b', name: 'The longer label is measured', hint: 'Count the characters, spaces included, and write the number in that row.' },
			{ rule: 'codeBlock', re: 'lang=["\']ar["\']', name: 'The language is declared', hint: 'Add lang="ar" to the element.' },
			{ rule: 'codeBlock', re: 'dir=["\']rtl["\']', name: 'The direction is declared', hint: 'Add dir="rtl" to the element.' },
			{ rule: 'codeBlock', re: 'ي\\u064F?رس\\u064E?ل تذكير واحد لكل فاتورة', name: 'The sentence is unchanged', hint: 'Copy the sentence from the box above.' },
			{ rule: 'has', re: '\\b(one|a single)\\b[^.\\n]*\\breminder[^.\\n]*\\b(each|every|per) (bill|invoice)|\\b(each|every) (bill|invoice)[^.\\n]*\\b(one|a single)\\b[^.\\n]*reminder', name: 'The meaning is written down', hint: 'Write what the Arabic sentence means in English.' },
			{ rule: 'has', in: 'prose', re: '(\\b(not|never|no|without|outside|out of|instead of|rather than|beside)\\b|n.t\\b)[^.\\n]{0,50}\\b(picture|image|screenshot)|\\b(picture|image|screenshot)s?\\b[^.\\n]{0,40}\\b(not|never|cannot|no)\\b', name: 'Text stays text', hint: 'Say that words must not be drawn inside a picture.' }
		],
		why: 'The screen has room for longer words, and the browser knows the language and the direction.',
		sample: `# Notes for the screen

| English | Portuguese | Characters |
|---|---|---|
| Due date (8) | Data de vencimento | 18 |
| Send reminder (13) | Enviar lembrete | 15 |

Let buttons and columns grow. Do not put words inside a picture.

The Arabic line means: one reminder is sent for each bill.

\`\`\`html
<p lang="ar" dir="rtl">يُرسَل تذكير واحد لكل فاتورة.</p>
\`\`\``,
		wrongs: [
			'# Notes for the screen\n\nMake the buttons a bit wider.\n\n```html\n<p dir="rtl">يُرسَل تذكير واحد لكل فاتورة.</p>\n```',
			'# Notes\n\n```html\n<p align="right">يُرسَل تذكير واحد لكل فاتورة.</p>\n```'
		]
	},
	'17.6': {
		kind: 'answers', slug: 'ai-translation-checked-by-someone-who-speaks-the-language', title: 'Find the planted mistakes',
		prompt: 'Compare each back-translation with the English line of the same number. Write ok or wrong. Then answer the last question with yes or no.',
		source: SAVED,
		fields: [
			...[['1', 'ok'], ['2', 'ok'], ['3', 'wrong'], ['4', 'wrong'], ['5', 'wrong'], ['6', 'wrong'], ['7', 'wrong'], ['8', 'wrong'], ['9', 'ok']].map(([n, w]) => ({ label: `Line ${n}`, accept: [w], hint: `Read line ${n} of the English page again, then line ${n} of the back-translation.` })),
			{ label: 'Does a good back-translation prove the Portuguese is natural', accept: ['no'], hint: 'Think of a sentence that means the right thing and sounds odd.' }
		],
		why: 'You found what changed the facts. A speaker still has to read the Portuguese itself.',
		sample: `Line 1: ok
Line 2: ok
Line 3: wrong
Line 4: wrong
Line 5: wrong
Line 6: wrong
Line 7: wrong
Line 8: wrong
Line 9: ok
Does a good back-translation prove the Portuguese is natural: no`,
		wrongs: ['Line 1: ok\nLine 2: ok\nLine 3: ok\nLine 4: ok\nLine 5: ok\nLine 6: ok\nLine 7: ok\nLine 8: ok\nLine 9: ok\nDoes a good back-translation prove the Portuguese is natural: yes']
	},
	'17.7': {
		kind: 'page', slug: 'keeping-every-language-in-step-with-the-release', title: 'Bring the Portuguese page to 1.4',
		prompt: 'The Portuguese page is still at version 1.3. Repair it with the sentences in the box above; each one has its English meaning.',
		source: PHRASES,
		start: OLD_PT,
		rules: [
			{ rule: 'headings', name: 'One title, no level skipped', hint: 'Keep one "# " title.' },
			{ rule: 'has', re: '<!--\\s*translated from reminders\\.md at version 1\\.4\\s*-->', name: 'The version stamp says 1.4', hint: 'Change the line in <!-- --> after you have repaired the page.' },
			{ rule: 'not', re: 'REMINDER_DELAY', name: 'No old name', hint: 'The setting was renamed in version 1.4.' },
			{ rule: 'has', re: 'REMIND_DAYS=([1-9]|[12]\\d|30)\\b', name: 'The setting and a value', hint: 'Write REMIND_DAYS with a value from 1 to 30.' },
			{ rule: 'not', re: 'reinicie o heronbill', name: 'No restart that nobody needs', hint: 'The commands read the file each time. Only a running API needs a restart.' },
			{ rule: 'codeBlock', re: 'node heronbill\\.mjs remind', name: 'The command that sends', hint: 'Put node heronbill.mjs remind in a code block.' },
			{ rule: 'has', re: 'não [^.\\n]{0,50}(sozinh|automaticamente)|(só|somente|apenas) [^.\\n]{0,25}(quando|se|depois) |(precisa|é preciso|é necessário) (executar|rodar)', name: 'Nobody will think it runs by itself', hint: 'Use a sentence that says the reminders go out only when somebody runs the command.' },
			{ rule: 'has', re: 'vencidas? não|(ignora|pula)[^.\\n]{0,25}vencid|não [^.\\n]{0,60}vencid', name: 'Overdue bills', hint: 'Say that the command skips overdue bills.' },
			{ rule: 'sentence', max: 25, name: 'No sentence over 25 words', hint: 'Split it.' }
		],
		why: 'The Portuguese page now says what the English one should say, and its stamp shows which version it follows.',
		sample: `# Lembretes de pagamento

<!-- translated from reminders.md at version 1.4 -->

O Heronbill não envia lembretes sozinho. Eles só saem quando alguém executa o comando \`remind\`.

1. Abra o arquivo \`settings.txt\`.
2. Defina \`REMIND_DAYS=3\`. Os valores vão de 0 (desligado) a 30.
3. Para ver quem receberia um lembrete, sem enviar nada, execute:

   \`\`\`
   node heronbill.mjs remind --dry-run
   \`\`\`

4. Para enviar os lembretes, execute:

   \`\`\`
   node heronbill.mjs remind
   \`\`\`

Cada conta recebe um único lembrete. O comando ignora as contas vencidas.`,
		wrongs: [
			OLD_PT.replace('REMINDER_DELAY=3', 'REMIND_DAYS=3').replace('version 1.3', 'version 1.4'),
			'# Lembretes de pagamento\n\n<!-- translated from reminders.md at version 1.4 -->\n\nDefina `REMIND_DAYS=3`. Os lembretes são enviados automaticamente.\n\n```\nnode heronbill.mjs remind\n```'
		]
	}
};
