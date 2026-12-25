// Module 10 · Developer documents. Interfaces: see ../README.md.
export const dir = 'm10-developer-documents';
export const lessons = {
	"10.1": {
		kind: "page", slug: "the-readme-as-a-front-door", title: "A README that lets a stranger in",
		prompt: "Rewrite the README so that a stranger learns what Heronbill does, what they need, how to try it and where to go next.",
		start: `# Heronbill

Heronbill is a robust, flexible and easy to use solution for billing functionality.

## Introduction

It should be noted that Heronbill has been developed in order to facilitate the billing process of small workshops. A variety of features is provided. The philosophy behind the tool is that billing should be simple, and it was therefore decided to utilise plain files.

## Usage

Simply run the script with the desired command. For more information click [here](reminders.md).`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "early", name: "The first lines say what it does", hint: "Within the first 40 words, say that Heronbill handles bills and reminders.", words: 40, re: "remind" },
			{ rule: "ban", name: "No praise words", hint: "Say what the program does instead.", list: ["robust", "flexible", "easy to use", "solution", "in order to", "simply"] },
			{ rule: "has", name: "What you need first", hint: "Name what must be installed, with its version: Node 18 or later.", re: "Node(\\.js)?\\W*(version )?v?18" },
			{ rule: "codeBlock", name: "A first command to copy", hint: "Put one command that only reads, such as node heronbill.mjs bills, in a code block.", re: "node heronbill\\.mjs (bills?|help|version)\\b" },
			{ rule: "has", name: "The surprise about email", hint: "Say that reminders are not sent by email: they become files in outbox.", re: "outbox|(no|never|not)\\b[^.\\n]{0,30}\\b(send|sends|sent)\\b[^.\\n]{0,20}e-?mail" },
			{ rule: "has", name: "Doors to the next pages", hint: "Link at least two other pages, for example reminders.md and api.md.", re: "\\]\\([^)]+\\.md[^)]*\\)", times: 2 },
			{ rule: "linkText", name: "Link texts say where they lead", hint: "Name the page in the link text." },
			{ rule: "sentence", name: "No sentence over 25 words", hint: "Split it where a second idea begins.", max: 25 },
			{ rule: "length", name: "Short enough to read at the door", hint: "Keep the running text under 200 words and move the rest to other pages.", min: 25, max: 200 }
		],
		why: "A stranger can tell what it is, try it without risk and find the right next page.",
		sample: `# Heronbill

Heronbill keeps the bills of a small workshop and writes reminders before they are due. You run it from a terminal.

It does not send email. Each reminder becomes a text file in the folder \`outbox/\`.

## What you need

Node 18 or later. There is nothing else to install.

## Try it

This lists the bills:

\`\`\`bash
node heronbill.mjs bills
\`\`\`

## Where to go next

- [Send a reminder before a bill is due](reminders.md)
- [Use the API](api.md)
- [Look up an error code](errors.md)`,
		wrongs: [
			`# Heronbill

Heronbill is a powerful solution for billing and reminders.

## Usage

Run the script. For more information click [here](reminders.md).`,
			`# Heronbill

Heronbill sends reminders to your customers.

## Try it

\`\`\`bash
node heronbill.mjs remind
\`\`\``
		]
	},
	"10.2": {
		kind: "page", slug: "explaining-how-it-works", title: "Explain one folder of files",
		prompt: "Write the page \"How Heronbill works\" for somebody who looks after it. Say which file holds what, what happens during a reminder run, and what follows from keeping everything in files.",
		source: `From the talk with Tomas, 4 March 2027
Why files and not a database? "Ines backs up one folder and she is done. A database would need somebody to look after it. The price is that two people cannot write at the same moment."
Does the program have to be restarted after a change in the settings? "The API, yes, because it keeps running. The commands read the file each time."`,
		start: `# How Heronbill works

## Architecture

The data is stored in a file. The settings are stored in another file. There is an API.`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "has", name: "Where the bills are", hint: "Name the file that holds bills and customers: data/bills.json.", re: "data/bills\\.json" },
			{ rule: "has", name: "Where the settings are", hint: "Name the settings file.", re: "settings\\.txt" },
			{ rule: "has", name: "Where reminders go", hint: "Name the folder where reminders are written.", re: "outbox" },
			{ rule: "has", name: "Where the record is", hint: "Name the log file.", re: "heronbill\\.log" },
			{ rule: "has", name: "What to back up", hint: "Say what the reader copies to keep everything safe.", re: "back(s|ed|ing)?[ -]?up|\\bcop(y|ies|ying)\\b[^.\\n]{0,25}folder" },
			{ rule: "has", name: "What it costs", hint: "Say what happens when two things write at the same moment.", re: "same (moment|time)|at once|overwrit" },
			{ rule: "has", name: "When a change is noticed", hint: "Say that the running API must be restarted after a settings change.", re: "restart" },
			{ rule: "sentence", name: "No sentence over 25 words", hint: "Split it where a second idea begins.", max: 25 },
			{ rule: "length", name: "An explanation, not a list of names", hint: "Write between 80 and 300 words of running text.", min: 80, max: 300 }
		],
		why: "The reader knows where everything is and what follows from that.",
		sample: `# How Heronbill works

Heronbill is one program and a few files in one folder. There is no database to look after.

## Where things are

- \`heronbill.mjs\` is the program.
- \`settings.txt\` holds your choices, such as \`REMIND_DAYS\`.
- \`data/bills.json\` holds the customers and the bills. It is made from \`start.json\` on the first run.
- \`outbox/\` receives one text file for each reminder.
- \`heronbill.log\` records what was added, paid and reminded.

## One reminder run

The command reads the settings, then the bills. For each bill that is due soon, it writes a file in \`outbox/\`. It then saves the date on the bill and adds a line to the log. No email leaves the computer.

## What follows from this

To back up Heronbill, copy the folder. Nothing else holds your data.

The price is that two people should not write at the same moment. Each one saves the whole file, so one change can overwrite the other.

A command reads the settings every time. The API reads them when it starts, so restart it after a change.`,
		wrongs: [
			`# How Heronbill works

## Architecture

Heronbill uses a modern file-based architecture. Data is persisted in JSON and configuration is read from a text file. An API is also provided for integration.`,
			`# How Heronbill works

The bills are in \`data/bills.json\`. The settings are in \`settings.txt\`. Reminders go to \`outbox/\`.`
		]
	},
	"10.3": {
		kind: "sections", slug: "decision-records", title: "Record why Heronbill uses files",
		prompt: "Write a decision record for \"Keep the data in files, not in a database\". Use the notes from the talk with Tomas.",
		source: `From the talk with Tomas, 4 March 2027
"Ines backs up one folder and she is done. A database would need somebody to look after it. The price is that two people cannot write at the same moment."`,
		start: `Status: 
Context: 
Decision: We use files because it is better.
Consequences: Everything is simpler.`,
		fields: [
			{ label: "Status", re: "accepted|proposed|decided|replaced|superseded", hint: "One word that says where it stands, such as accepted." },
			{ label: "Context", minWords: 15, re: "back(s|ed)?[ -]?up|folder|look(s|ed)? after|maintain", hint: "What was true before anybody chose? Who makes the backup and how, and what would a database need?" },
			{ label: "Decision", minWords: 6, re: "files?", hint: "One sentence that starts with \"We\" and says what is done." },
			{ label: "Consequences", minWords: 20, re: "same (moment|time)|at once|concurren|overwrit|two (people|writers)", hint: "Write what gets better and what it costs. Tomas named the cost." }
		],
		why: "Somebody who wants a database later can see what it would have to replace.",
		sample: `Status: accepted, noted on 4 March 2027 from a talk with Tomas
Context: Heronbill runs in a small shop. Ines makes the backup herself, by copying one folder. A database would need somebody to look after it.
Decision: We keep customers, bills, settings and the log as plain files in one folder.
Consequences: A backup is a copy of one folder, and a person can open the files. The cost is that two people cannot safely write at the same moment. If two people need to enter bills together, we look at this decision again.`,
		wrongs: [
			`Status: accepted
Context: We needed to store data.
Decision: We chose files.
Consequences: It is simple and fast and works well for everybody in the shop without any problems at all.`,
			`Status: done
Context: Databases are too complicated for a project like this one and files are clearly the best choice.
Decision: Files are used.
Consequences: Backups are easy.`
		]
	},
	"10.4": {
		kind: "page", slug: "contributing-guides", title: "A contributing guide for a first change",
		prompt: "Write CONTRIBUTING.md for Heronbill: what somebody needs, how to try a change without harm, what to send and who looks at it.",
		start: `# Contributing

Pull requests are welcome! Please make sure your code is clean and follows best practices.`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "has", name: "What you need", hint: "Name what must be installed: Node 18 or later.", re: "Node(\\.js)?\\W*(version )?v?18" },
			{ rule: "has", name: "A safe place to try", hint: "Say to work on a copy, so that real bills are not touched.", re: "\\bcopy\\b" },
			{ rule: "codeBlock", name: "A command that sends nothing", hint: "Put a check that changes nothing in a code block, such as node heronbill.mjs remind --dry-run.", re: "node heronbill\\.mjs (remind --dry-run|bills)" },
			{ rule: "steps", name: "Numbered steps to the first change", hint: "Write three to eight numbered steps.", min: 3, max: 8 },
			{ rule: "has", name: "The documents change too", hint: "Say which pages to update with the change.", re: "docs|README|release notes" },
			{ rule: "has", name: "What to send with it", hint: "Ask for what changed and why.", re: "\\b(why|reasons?)\\b" },
			{ rule: "has", name: "Who looks at it", hint: "Name the person who reads the change. Tomas built the program; if that is your guess, say so.", re: "Tomas" },
			{ rule: "not", name: "No empty demands", hint: "Replace \"best practices\" and \"clean code\" with something a person can check.", re: "best practi[cs]es|clean code|code is clean" },
			{ rule: "sentence", name: "No sentence over 25 words", hint: "Split it where a second idea begins.", max: 25 }
		],
		why: "A newcomer can make a change, try it and hand it over without asking how.",
		sample: `# Change something in Heronbill

This page is for somebody who wants to fix or add something. You need Node 18 or later.

## Try it safely

Work on a copy of the folder, never on the one with the shop's bills.

1. Copy the whole folder to a new place.
2. In the copy, run the trial reminder run. It sends nothing:

   \`\`\`bash
   node heronbill.mjs remind --dry-run
   \`\`\`

3. Make your change in \`heronbill.mjs\`.
4. Run the same command again and compare the two results.
5. Update the pages in \`docs/\` that your change makes wrong.

## Send it

Say what changed, why, and what you ran to try it. Send it to Tomas, who built Heronbill. Open question: he has not confirmed yet that he looks at every change.`,
		wrongs: [
			`# Contributing

Contributions are welcome. Follow best practices, write clean code and open a pull request. Tomas will review it.`,
			`# Contributing

1. Fork the repository.
2. Make your change.
3. Open a pull request.`
		]
	},
	"10.5": {
		kind: "sections", slug: "notes-for-the-next-person-on-call", title: "Notes for whoever looks after Heronbill next",
		prompt: "Write the note for the person who looks after Heronbill when Tomas is away: how to see that it works, three things that go wrong, and who to ask.",
		source: `Support requests
S-16 "The program says Error E31. What do I do?" "Something else uses the port. Start it with --port 4181."
S-17 "I marked the wrong bill as paid. How do I undo that?" "There is no command for it. Tomas changed the file by hand."
S-18 "Reminders stopped after the update to 1.4. The log says REMINDER_DELAY is ignored." "Rename it to REMIND_DAYS."`,
		start: `Check that it works: Look if it runs.
Reminders stopped: Check the settings.
Port in use: Restart.
Wrong bill marked paid: Contact support.
Who to ask: The team.`,
		fields: [
			{ label: "Check that it works", re: "heronbill\\.mjs (bills|version|remind --dry-run|log)", hint: "Give one command that changes nothing, starting with node heronbill.mjs." },
			{ label: "Reminders stopped", minWords: 8, re: "REMIND_DAYS", hint: "Which setting do you look at first? Name it, and say what value is right." },
			{ label: "Port in use", minWords: 5, re: "--port\\s*\\d+", hint: "The code is E31. Say how to start on another port." },
			{ label: "Wrong bill marked paid", minWords: 10, re: "(no|not an?|n.t (an?|any))\\s+(command|undo|way)|cannot\\s+(be\\s+)?undo|can.t\\s+(be\\s+)?undo|no undo", hint: "Say first that there is no command for it, then what to do." },
			{ label: "Who to ask", re: "Tomas|Rui|Ines", hint: "A name, and what that person knows." }
		],
		why: "At a bad moment, the reader has a first move for each problem and a name.",
		sample: `Check that it works: Run node heronbill.mjs remind --dry-run. It sends nothing and shows whether reminders are on.
Reminders stopped: Open settings.txt and see that REMIND_DAYS is from 1 to 30. The old name REMINDER_DELAY is ignored. Somebody also has to run remind.
Port in use: Something else uses the port. Start the API with node heronbill.mjs serve --port 4181.
Wrong bill marked paid: There is no command to undo it. Do not change data/bills.json without a copy of the folder. Ask Tomas.
Who to ask: Tomas built the program. Rui answers support half a day each week. Ines runs the reminders.`,
		wrongs: [
			`Check that it works: Open the program and see.
Reminders stopped: Look at the settings file.
Port in use: Restart the computer.
Wrong bill marked paid: Fix it in the file.
Who to ask: Tomas`,
			`Check that it works: node heronbill.mjs remind
Reminders stopped: Set REMINDER_DELAY to 3 and restart the program again.
Port in use: Use another port for it.
Wrong bill marked paid: Run pay again to undo.
Who to ask: Support`
		]
	},
	"10.6": {
		kind: "page", slug: "a-map-for-the-whole-set", title: "One table for every page",
		prompt: "Draw the map of the Heronbill documents as a table: each page, its reader, the question it answers and who keeps it right.",
		start: `# Heronbill documents

## Misc

See also [API](api.md), [FAQ](faq.md), [errors](errors.md).`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "table", name: "A table with the four columns", hint: "Make columns named Page, Reader, Question and Owner, with at least seven rows and no empty cell. Write \"open\" where you do not know.", min: 7, cols: ["page", "reader", "question", "owner"] },
			{ rule: "has", name: "The front door is on it", hint: "Add the README.", re: "README" },
			{ rule: "has", name: "The API has a place", hint: "Add the API page.", re: "api\\.md|\\bAPI\\b" },
			{ rule: "has", name: "The translation is not forgotten", hint: "The set has a Portuguese page too.", re: "pt-BR|Portuguese" },
			{ rule: "has", name: "Named people keep pages", hint: "Write who you would ask to keep a page right, with \"to confirm\" until they agree.", re: "Tomas|Rui|Ines" },
			{ rule: "has", name: "A gap is on the map", hint: "Name at least one page that does not exist yet and mark it \"missing\".", re: "missing" }
		],
		why: "A reader can find a page from a question, and a writer can see what is missing and who to ask.",
		sample: `# Heronbill documents

Start at the README. Each page answers one question.

| Page | Reader | Question it answers | Owner |
|---|---|---|---|
| README.md | a stranger | Is this for me? | the writer |
| reminders.md | the shop | How do I send reminders? | the writer |
| pt-BR/reminders.md | the shop, in Portuguese | How do I send reminders? | open |
| api.md | a developer | How do I call it? | Tomas (to confirm) |
| errors.md | anyone with a code | What does this code mean? | Rui (to confirm) |
| faq.md | the shop | What do people often ask? | Rui (to confirm) |
| release-notes.md | the shop and developers | What changed for me? | open |
| on-call note (missing) | the stand-in | What do I do when it fails? | open |`,
		wrongs: [
			`# Heronbill documents

- [README](README.md)
- [API](api.md)
- [FAQ](faq.md)
- [errors](errors.md)`,
			`# Heronbill documents

| Page | Reader | Question | Owner |
|---|---|---|---|
| README.md | all | what is it | |
| api.md | devs | api | |`
		]
	},
};
