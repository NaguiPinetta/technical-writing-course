// Module 9 · UX writing. Interfaces: see ../README.md.
export const dir = 'm09-ux-writing';
export const lessons = {
	'9.1': {
		kind: 'answers', slug: 'words-are-part-of-the-design', title: 'Words that carry the screen',
		prompt: 'Look at the first draft of the planned screen Heronbill desk. Write what each of the five weak places should say or show, one line each.',
		source: `Heronbill desk (planned), first draft

Bills                                              [ Submit ]
ID      Cust.   Amt      Due          St.
B-104   C-04    210      2027-03-12   0        [ OK ]

[ Submit ] opens the form for a new bill. [ OK ] marks that bill as paid.
C-04 is Dora Novak. St. 0 means that the bill is not paid and not yet late.`,
		fields: [
			{ label: 'Submit button', accept: ['add a bill', 'add bill', 'add a new bill', 'add new bill', 'new bill', 'create a bill', 'create bill'], hint: 'What opens when you press it? Start with the verb.' },
			{ label: 'OK button', accept: ['mark as paid', 'mark paid', 'mark bill as paid', 'mark the bill as paid', 'mark this bill as paid'], hint: 'What happens to the bill? Say it in three words.' },
			{ label: 'St. column heading', accept: ['status'], hint: 'Write the whole word.' },
			{ label: 'C-04 in the row', accept: ['dora novak', 'name'], hint: 'What does a person at the shop call this customer?' },
			{ label: '0 in the last column', accept: ['open'], hint: 'Use the word the program itself prints for such a bill: run bills.' }
		],
		why: 'Each word now says what a person at the shop can see or do, in the words the program already uses.',
		sample: 'Submit button: Add a bill\nOK button: Mark as paid\nSt. column heading: Status\nC-04 in the row: Dora Novak\n0 in the last column: open',
		wrongs: ['Submit button: Submit\nOK button: OK\nSt. column heading: St.\nC-04 in the row: C-04\n0 in the last column: 0', 'Submit button: New\nOK button: Done\nSt. column heading: State\nC-04 in the row: Customer ID\n0 in the last column: false']
	},
	'9.2': {
		kind: 'page', slug: 'buttons-and-labels-that-say-what-happens', title: 'Labels that say what happens',
		prompt: 'Fill in the column "New label" for the planned screen. A button says what happens when it is pressed; a field label names what goes in the field.',
		start: `# Labels on Heronbill desk (planned)

| Where it is, and what it does | Now | New label |
|---|---|---|
| Above the list: opens the form for a new bill | Submit | |
| In the form: saves the new bill | OK | |
| In the form: closes it and saves nothing | No | |
| On an open or overdue bill: marks it as paid | Yes | |
| The field for the money | Amt | |`,
		rules: [
			{ rule: 'headings', name: 'One title', hint: 'Keep the line that starts with "# ".' },
			{ rule: 'table', min: 5, cols: ['where', 'now', 'new'], name: 'Every row has a new label', hint: 'Fill every empty cell and keep the three columns.' },
			{ rule: 'has', re: '\\|\\s*(add|new|create)( a| the)? (new )?bill\\s*\\|', name: 'The first button names the form it opens', hint: 'Above the list, say what the person is going to add.' },
			{ rule: 'has', re: '\\|\\s*(save|add|create|record)( the| this| a)?( new)? bill\\s*\\|[\\s\\S]*\\|\\s*(cancel|discard|(close|leave) without saving|(do not|don.t) save)\\b', name: 'Save and leave are different words', hint: 'In the form, one button says that the bill is saved or added, the other that nothing is.' },
			{ rule: 'has', re: '\\|\\s*mark ((the |this )?bill )?(as )?paid\\s*\\|', name: 'The paid button says what changes', hint: 'What will be true about the bill after the press?' },
			{ rule: 'has', re: '\\|\\s*amount\\b[^|\\n]*\\|', name: 'The field is a whole word', hint: 'Write the word out. You may add the currency, which is EUR in the settings.' },
			{ rule: 'not', re: '\\|[^|\\n]*\\|[^|\\n]*\\|\\s*(submit|ok|yes|no|amt)\\s*\\|', name: 'No label from the first draft', hint: 'Replace Submit, OK, Yes, No and Amt in the last column.' }
		],
		why: 'Each button can be read alone and still tells what the press will do.',
		sample: `# Labels on Heronbill desk (planned)

| Where it is, and what it does | Now | New label |
|---|---|---|
| Above the list: opens the form for a new bill | Submit | Add a bill |
| In the form: saves the new bill | OK | Save bill |
| In the form: closes it and saves nothing | No | Cancel |
| On an open or overdue bill: marks it as paid | Yes | Mark as paid |
| The field for the money | Amt | Amount (EUR) |`,
		wrongs: [
			'# Labels\n\n| Where | Now | New label |\n|---|---|---|\n| Above the list | Submit | Submit bill |\n| Form save | OK | OK |\n| Form close | No | No |\n| Paid | Yes | Done |\n| Money | Amt | Value |',
			'# Labels\n\n| Where | Now | New label |\n|---|---|---|\n| Above the list | Submit | New |\n| Form save | OK | Confirm |\n| Form close | No | Back |\n| Paid | Yes | Paid |\n| Money | Amt | Amount |'
		]
	},
	'9.3': {
		kind: 'page', slug: 'forms-hints-examples-and-required-fields', title: 'A form that says what it needs',
		prompt: 'Write the words for the planned form "Add a bill": a label and a hint for each of the three fields, and one sentence about which fields are required.',
		start: `# Add a bill (planned form)

| Field | Label | Hint | Required |
|---|---|---|---|
| customer | Cust_ID | | |
| amount | Amt | | |
| due | Due | | |`,
		rules: [
			{ rule: 'headings', name: 'One title', hint: 'Keep the line that starts with "# ".' },
			{ rule: 'table', min: 3, cols: ['field', 'label', 'hint', 'required'], name: 'Three fields, no empty cell', hint: 'Fill the label, the hint and the required column for each field.' },
			{ rule: 'not', re: '\\|\\s*(cust_?id|amt)\\s*\\|[^|\\n]*\\|[^|\\n]*\\|\\s*$|Cust_?ID|\\bAmt\\b', name: 'Labels in the words of the shop', hint: 'The person knows names and amounts, not Cust_ID and Amt.' },
			{ rule: 'has', re: '\\|[^\\n]*\\bname\\b', name: 'The customer is chosen by name', hint: 'The program wants an ID such as C-01. The form can show names and send the ID itself.' },
			{ rule: 'has', re: '(?<![\\d.])\\d+\\.\\d{2}(?!\\d|\\.\\d)', name: 'The amount hint shows an example', hint: 'Give a number with a dot and two decimals, such as 95.25.' },
			{ rule: 'has', re: 'thousand|\\b(no|not|without|never|instead of|leave out|remove)\\b[^.|]*(comma|separator|space)|don.t[^.|]*(comma|separator)', name: 'The hint warns about separators', hint: 'Try add with 1.250 and with 1,5 in your copy, then say what to leave out.' },
			{ rule: 'has', re: '20\\d\\d-\\d\\d-\\d\\d|yyyy-mm-dd|year-month-day', name: 'The date format is shown', hint: 'The program takes year-month-day, for example 2027-04-12.' },
			{ rule: 'has', in: 'prose', re: '\\b(all|every|everything|each|these|three)\\b[^.]*(required|needed|filled)|(required|needed|fill in)[^.]*\\b(all|every|each|three)\\b|customer[^.]*amount[^.]*date[^.]*(required|needed)|\\bno(ne| field)\\b[^.]*optional', name: 'One sentence says what is required', hint: 'Under the table, write one sentence such as "All three fields are required."' }
		],
		why: 'A person can fill in the form the first time, because each rule of the program is on the screen before they press the button.',
		sample: `# Add a bill (planned form)

All three fields are required.

| Field | Label | Hint | Required |
|---|---|---|---|
| customer | Customer | Choose the customer by name. | yes |
| amount | Amount (EUR) | For example 95.25. Use a dot for cents and nothing between thousands: 1250.00. | yes |
| due | Due date | Year-month-day, for example 2027-04-12. | yes |`,
		wrongs: [
			'# Add a bill\n\n| Field | Label | Hint | Required |\n|---|---|---|---|\n| customer | Cust_ID | Enter the ID | yes |\n| amount | Amt | Enter amount | yes |\n| due | Due | Enter date | yes |',
			'# Add a bill\n\nSome fields are needed.\n\n| Field | Label | Hint | Required |\n|---|---|---|---|\n| customer | Customer | Type the name | yes |\n| amount | Amount | A number like 95,25 | yes |\n| due | Due date | DD/MM/YYYY | yes |'
		]
	},
	'9.4': {
		kind: 'page', slug: 'error-messages-that-help-people-recover', title: 'An error message with a way out',
		prompt: 'Rewrite three messages of the program for the planned screen. Say what happened, what to do, and give an example. Keep each code.',
		start: `# Messages of the Add a bill form (planned)

## Amount

Error E12: Invalid amount

## Due date

Error E14: Invalid date

## Customer

Error E20: No such customer`,
		rules: [
			{ rule: 'headings', name: 'One title, one heading for each field', hint: 'Keep "# " for the title and "## " for the three fields.' },
			{ rule: 'has', under: 'amount', re: '\\b(write|enter|type|use)\\b', name: 'Amount: what to do', hint: 'Tell the person what to write.' },
			{ rule: 'has', under: 'amount', re: '(?<![\\d.])\\d+\\.\\d{2}(?!\\d|\\.\\d)', name: 'Amount: an example', hint: 'Show a number the program accepts, such as 1250.00.' },
			{ rule: 'has', under: 'date', re: '\\b(write|enter|type|use|choose|pick)\\b', name: 'Due date: what to do', hint: 'Tell the person how to write the date.' },
			{ rule: 'has', under: 'date', re: '20\\d\\d-\\d\\d-\\d\\d', name: 'Due date: an example', hint: 'Show a real date in the form the program takes.' },
			{ rule: 'has', under: 'customer', re: '\\b(choose|pick|select|check)\\b', name: 'Customer: what to do', hint: 'On a screen the person picks from a list. Say so.' },
			{ rule: 'has', re: 'E12[\\s\\S]*E14[\\s\\S]*E20', name: 'The codes stay', hint: 'Keep E12, E14 and E20, for support and for the help page.' },
			{ rule: 'not', re: 'invalid|illegal|you (entered|typed|made|failed)|your (mistake|fault|error)|oops|sorry', name: 'No blame and no filler', hint: 'Describe what the field needs, not what the person did wrong.' },
			{ rule: 'sentence', max: 20, name: 'No sentence over 20 words', hint: 'A message is read in the middle of a task. Split long sentences.' }
		],
		why: 'Each message says what the field needs and shows a value that works.',
		sample: `# Messages of the Add a bill form (planned)

## Amount

This amount was not saved. Write it with a dot for cents and nothing between thousands, for example 1250.00. (E12)

## Due date

This date was not understood. Write year, month and day, for example 2027-04-12. (E14)

## Customer

No customer is chosen, or this one is not on file. Choose a name from the list. (E20)`,
		wrongs: [
			'# Messages\n\n## Amount\n\nOops, you entered an invalid amount. Please try again. (E12)\n\n## Due date\n\nSorry, invalid date. (E14)\n\n## Customer\n\nYou made a mistake. (E20)',
			'# Messages\n\n## Amount\n\nThe amount is wrong. (E12)\n\n## Due date\n\nThe date is wrong. (E14)\n\n## Customer\n\nThe customer does not exist. (E20)'
		]
	},
	'9.5': {
		kind: 'sections', slug: 'empty-loading-and-success-messages', title: 'Words for the quiet moments',
		prompt: 'Write the words of the planned screen for four states: no bills yet, the list loading, a bill just added (B-113, Ana Lima, 40.00 EUR) and no overdue bills.',
		fields: [
			{ label: 'No bills yet', minWords: 7, re: '\\b(add|create|enter)\\b', hint: 'Say what will appear here and how to add the first one.' },
			{ label: 'Loading', minWords: 2, re: 'bill', hint: 'Name what is loading.' },
			{ label: 'Bill added', minWords: 4, re: '(?=.*B-113)(?=.*\\bAna\\b)(?=.*\\b40\\b)', hint: 'Give the number, the customer and the amount, so that a wrong choice is seen at once.' },
			{ label: 'No overdue bills', minWords: 4, re: 'overdue|late|due date', not: '^nothing\\.?$', hint: 'Say what was looked for and that none was found.' }
		],
		why: 'The person can tell an empty list from a list that is still coming, and a saved bill from a lost one.',
		sample: 'No bills yet: No bills yet. Choose "Add a bill" to create the first one.\nLoading: Loading bills\nBill added: Bill B-113 added for Ana Lima, 40.00 EUR.\nNo overdue bills: No bill is overdue today.',
		wrongs: ['No bills yet: nothing\nLoading: Please wait\nBill added: Success\nNo overdue bills: nothing', 'No bills yet: There is no data to display here.\nLoading: Loading\nBill added: Your request was processed.\nNo overdue bills: nothing']
	},
	'9.6': {
		kind: 'page', slug: 'asking-before-something-risky', title: 'Ask before what cannot be undone',
		prompt: 'Write the question that the planned screen shows after somebody presses "Mark as paid" on bill B-108 (Bruno Costa, 320.00 EUR). Put each button in square brackets.',
		start: `# Are you sure?

[ OK ]   [ Cancel ]`,
		rules: [
			{ rule: 'headings', name: 'One title', hint: 'Start with "# " and the question itself.' },
			{ rule: 'has', in: 'title', re: 'paid', name: 'The title names the action', hint: 'Ask about the action: what will happen to which bill?' },
			{ rule: 'has', re: 'B-108', name: 'Which bill', hint: 'Give the bill number.' },
			{ rule: 'has', re: 'Bruno Costa', name: 'Whose bill', hint: 'Give the customer name, which is what people recognise.' },
			{ rule: 'has', re: '320(\\.00)?\\s*EUR|EUR\\s*320', name: 'How much', hint: 'Give the amount and the currency.' },
			{ rule: 'has', re: 'can(not|\\s?not|.t) (be )?(undone|undo|reverse[d]?|change[d]? back|take[n]? back)|no (way to )?undo|cannot take this back|\\bpermanent\\b', name: 'What cannot be taken back', hint: 'Heronbill has no command that undoes pay. Say so.' },
			{ rule: 'has', re: '\\[\\s*(yes, )?mark( B-108| (the |this )?bill)?( B-108)?( as)? paid\\s*\\]', name: 'The action button repeats the action', hint: 'Write it as [ Mark as paid ].' },
			{ rule: 'has', re: '\\[\\s*(cancel|keep( it| the bill)?( as)? (open|unpaid)|keep unpaid|leave( it)?( as)? (open|unpaid)|not yet|go back|(do not|don.t) mark( it)?)\\s*\\]', name: 'A clear way out', hint: 'Add a second button that leaves the bill as it is, such as [ Keep it open ].' },
			{ rule: 'not', re: '\\[\\s*(ok|yes|no)\\s*\\]|are you sure', name: 'No "Are you sure" with OK or Yes', hint: 'Ask a question that can be answered from the button labels.' },
			{ rule: 'sentence', max: 20, name: 'Short sentences', hint: 'Keep each sentence to 20 words or fewer.' }
		],
		why: 'The person can see which bill, how much, what cannot be undone, and which button does what.',
		sample: `# Mark bill B-108 as paid?

Bruno Costa, 320.00 EUR, due 2027-03-15.

This cannot be undone. Check that the money has arrived.

[ Mark as paid ]   [ Keep it open ]`,
		wrongs: [
			'# Are you sure?\n\nThis action is permanent.\n\n[ Yes ]   [ No ]',
			'# Mark as paid?\n\nDo you want to mark bill B-108 as paid?\n\n[ OK ]   [ Cancel ]'
		]
	},
	'9.7': {
		kind: 'page', slug: 'emails-and-notifications', title: 'A reminder that answers the questions',
		prompt: 'Improve the reminder email that Heronbill writes. The customer should know from the subject what it is, and from the text what to do, also if they paid already.',
		start: `To: elif@example.com
From: Alder Frame Shop
Subject: Bill B-105

Hello Elif Kaya,

Your bill B-105 over 95.25 EUR is due on 2027-03-11.

Alder Frame Shop`,
		rules: [
			{ rule: 'has', re: 'Subject:[^\\n]*(remind|\\bdue\\b|to pay)', name: 'The subject says why it was sent', hint: 'A bill number alone does not say what the email wants.' },
			{ rule: 'has', re: 'Subject:[^\\n]*(2027-03-11|\\b11(th)? (of )?Mar|Mar(ch)? 11)', name: 'The subject has the date', hint: 'Put the due date in the subject line.' },
			{ rule: 'has', re: 'Subject:[^\\n]*\\n[\\s\\S]*B-105', name: 'The bill number is in the text', hint: 'Keep B-105 in the body, for when the customer asks about it.' },
			{ rule: 'has', re: 'Subject:[^\\n]*\\n[\\s\\S]*(95\\.25 EUR|EUR 95\\.25)', name: 'The amount and currency', hint: 'Keep 95.25 EUR in the body.' },
			{ rule: 'has', re: 'already (been )?paid|(have|.ve) paid|\\bif you paid|paid[^.?]{0,20} already|\\bpaid\\?', name: 'A line for those who paid', hint: 'A customer in the support requests paid and still got a reminder. Say what that person should do.' },
			{ rule: 'has', re: '\\b(contact|write to|call|ask us|tell us|email us|talk to us|let us know|reply|answer|come (in|by)|visit)\\b', name: 'A way to ask', hint: 'Say what to do with a question, without inventing a phone number.' },
			{ rule: 'not', re: 'immediately|as soon as possible|failure to|penalt|late fee|legal|\\boverdue\\b', name: 'No pressure the shop did not decide', hint: 'The bill is not late yet, and the program knows no fees.' },
			{ rule: 'length', min: 20, max: 90, name: 'Short enough to read on a phone', hint: 'Keep the whole email between 20 and 90 words.' },
			{ rule: 'sentence', max: 20, name: 'Short sentences', hint: 'Keep each sentence to 20 words or fewer.' }
		],
		why: 'The subject says what and when, and the text says what to do in both cases.',
		sample: `To: elif@example.com
From: Alder Frame Shop
Subject: Reminder: 95.25 EUR due on 11 March

Hello Elif Kaya,

Your bill B-105 for 95.25 EUR is due on 11 March 2027.

If you have already paid, you do not need to pay again.

If you have a question, contact us at the shop.

Alder Frame Shop`,
		wrongs: [
			'To: elif@example.com\nFrom: Alder Frame Shop\nSubject: Important!\n\nHello Elif Kaya,\n\nPay bill B-105 (95.25 EUR) immediately to avoid a late fee.\n\nAlder Frame Shop',
			'To: elif@example.com\nFrom: Alder Frame Shop\nSubject: Bill B-105 due\n\nHello Elif Kaya,\n\nWe hope you are well. We would like to remind you that your bill B-105 over 95.25 EUR is due on 2027-03-11.\n\nAlder Frame Shop'
		]
	},
	'9.8': {
		kind: 'sections', slug: 'one-voice-and-a-tone-for-each-moment', title: 'One voice, three tones',
		prompt: 'Describe the voice of the planned screen Heronbill desk in a sentence or two, then write the words for three moments: a reminder was written for Elif Kaya, Dora Novak has no address, and the question before B-108 is marked as paid.',
		fields: [
			{ label: 'Voice', minWords: 8, not: 'friendly|professional', hint: 'Write rules that somebody can check against a sentence, for example about its length, its names or its punctuation.' },
			{ label: 'Reminder written', minWords: 4, re: 'Elif|B-105', not: '!|oops|yay|awesome', hint: 'Short and factual: what was done, for whom.' },
			{ label: 'No address', minWords: 8, re: '(?=.*(Dora|B-104))(?=.*address)(?=.*\\b(add|ask|save|enter|write|get|call|phone)\\b)', not: '!|oops|invalid|fail', hint: 'Say whose address is missing and what to do about it. Calm, no blame.' },
			{ label: 'Before marking as paid', minWords: 7, re: '(?=.*B-108)(?=.*(undone|undo|take.*back|reverse|permanent))', not: '!|don.t worry', hint: 'Serious and exact: name the bill and say what cannot be undone.' }
		],
		why: 'The same plain voice is in all four, and the tone follows what is at stake.',
		sample: 'Voice: Short sentences, plain words, the same names as the program. No jokes and no exclamation marks.\nReminder written: Reminder for bill B-105 written for Elif Kaya.\nNo address: Dora Novak has no email address, so no reminder was written. Ask for it at the next visit.\nBefore marking as paid: Mark B-108 as paid? This cannot be undone. Bruno Costa, 320.00 EUR.',
		wrongs: ['Voice: Friendly!\nReminder written: Yay, sent!\nNo address: Oops, failed!\nBefore marking as paid: Are you sure?', 'Voice: Professional.\nReminder written: Done.\nNo address: Invalid address.\nBefore marking as paid: Please confirm your action.']
	},
	'9.9': {
		kind: 'sections', slug: 'testing-words-with-real-users', title: 'A small test of your words',
		prompt: 'Plan a test of the words of the planned screen Heronbill desk that fits in twenty minutes with one person. Write what you will show and ask. Do not write results.',
		fields: [
			{ label: 'Person', minWords: 6, re: '\\b(Ines|Rui|shop|did not|didn.t|not|never|runs|works|sells)\\b', not: 'myself', hint: 'Name somebody who uses such a screen and did not write its words.' },
			{ label: 'Five second test', minWords: 12, re: '(five|5)[ -]?seconds?[\\s\\S]*\\?|\\?[\\s\\S]*(five|5)[ -]?seconds?', hint: 'Say which screen they see for five seconds, and write the question you ask after it.' },
			{ label: 'Cloze test', minWords: 4, re: '_{3,}|\\[\\s*(blank|\\.\\.\\.|…)?\\s*\\]|…', hint: 'Copy a message and put ___ where a word was.' },
			{ label: 'Expect question', minWords: 9, re: 'what (do|would) you (expect|think)[^?]*\\?|what (will|would) happen[^?]*\\?', hint: 'Point at one button and write the question, "What do you expect to happen?"' },
			{ label: 'What would change the words', minWords: 10, re: '\\bif\\b', hint: 'Before the test, write which answer would make you change which word.' }
		],
		why: 'The plan can be run by somebody else, and you decided before the test what you will do with the answers.',
		sample: 'Person: Ines, who runs the shop and did not write any word of this screen.\nFive second test: Show the list of bills for five seconds, hide it, and ask: what can you do on this screen?\nCloze test: This cannot be ___. Check that the money has ___.\nExpect question: I point at the button and ask: what do you expect to happen when you press "Mark as paid"?\nWhat would change the words: If they expect money to be sent or a receipt to go out, I will change the button or add one line to the question.',
		wrongs: ['Person: a user\nFive second test: show the screen\nCloze test: ask about the text\nExpect question: do you like it\nWhat would change the words: we see', 'Person: I will test it myself on Monday morning.\nFive second test: I look at it and judge if it is clear enough for people.\nCloze test: I read all the messages aloud once and fix what sounds odd.\nExpect question: Do you understand this button and do you like its colour?\nWhat would change the words: Everything that people say they do not like about it.']
	}
};
