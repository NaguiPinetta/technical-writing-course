#!/usr/bin/env node
// The small helper of Module 18. It reads a copy of Heronbill and lists:
//   (a) pages that mention an old name or an old value, taken from sources/changes-*.md
//   (b) support questions grouped by the page that might answer them
//   (c) an empty change proposal for each of those pages
//
//   node ~/technical-writing-course/practice/pipeline.mjs <heronbill folder> [--out <new file>] [--old <word>]
//
// Offline, no installs. It starts no program and changes no page. It writes one file, only with --out, only inside the
// folder you name (not in docs/, sources/ or data/), and only if that file does not exist. It follows no links out of the folder.
// It prints the ids of support requests, not their text, so no private data is copied on.
//
// On your own project it needs docs/ with .md pages and sources/ with a change list called changes-….md: table rows that
// start with a number and say "`OLD` is now called `NEW`" or "It was 100". Support questions go in
// sources/support-requests.csv, with columns called id, date and question. Your own words for grouping them go in
// pipeline/topics.txt, one page on each line: "docs/orders.md: order, refund". The first line that fits decides.
// Needs Node 18 or later.
import { existsSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const stop = (m) => { console.error(m); process.exit(1); };
const args = process.argv.slice(2);
let folder, out;
const extra = [];
for (let i = 0; i < args.length; i++) {
	if (args[i] === '--out') out = args[++i] || stop('--out needs a file name.');
	else if (args[i] === '--old') extra.push(args[++i]?.trim() || stop('--old needs a word.'));
	else if (!folder && !args[i].startsWith('--')) folder = args[i];
	else stop(`Not understood: ${args[i]}`);
}
if (!folder) stop('Usage: node pipeline.mjs <heronbill folder> [--out <new file>] [--old <word>]');
if (!existsSync(folder)) stop(`${resolve(folder)} does not exist. Make a copy first: node start.mjs heronbill`);
const root = realpathSync(folder);
// root is a real path, so a path below it that is or passes through a link has a different real path
const skipped = [];
const own = (f) => { if (!existsSync(f)) return false; if (realpathSync(f) === f) return true; skipped.push(f); return false; };
const isFolder = (f) => own(f) && statSync(f).isDirectory();
const isFile = (f) => own(f) && statSync(f).isFile();
if (!isFolder(join(root, 'docs')) || !isFolder(join(root, 'sources'))) stop(`${root} has no docs/ and sources/ folders of its own. Make a copy first: node start.mjs heronbill`);
const read = (f) => readFileSync(f, 'utf8').replace(/^\uFEFF|\r/g, '');
const literal = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// where --out may write; checked before anything is read
let target;
if (out) {
	const wish = resolve(root, out); // a plain name is a file in the folder you named
	if (root === realpathSync(fileURLToPath(new URL('heronbill', import.meta.url)))) stop('This is the original of the course. Make your own copy first: node start.mjs heronbill');
	if (!existsSync(dirname(wish))) stop(`The folder ${dirname(wish)} does not exist. Make it first.`);
	target = join(realpathSync(dirname(wish)), basename(wish));
	const parts = relative(root, target).split(/[\\/]/);
	if (!target.startsWith(join(root, '/')) || parts[0] === '..') stop(`--out must be inside ${root}. Nothing was written.`);
	if (parts.length > 1 && ['docs', 'sources', 'data'].includes(parts[0].toLowerCase())) stop(`--out must not be in ${parts[0]}/. Use another folder, such as pipeline/. Nothing was written.`);
}

// (a) old names and old values, as the change list states them
const olds = new Map(); // what to look for -> why
const changeFiles = readdirSync(join(root, 'sources')).filter((f) => /^changes-.*\.md$/.test(f) && isFile(join(root, 'sources', f))).sort();
for (const f of changeFiles) {
	for (const line of read(join(root, 'sources', f)).split('\n')) {
		const number = line.match(/^\|\s*(\d+)\s*\|/)?.[1];
		if (!number) continue;
		const renamed = line.match(/`([^`]{2,60})` is now called `([^`]{1,60})`/);
		if (renamed) olds.set(renamed[1], `change ${number}: now called ${renamed[2]}`);
		const value = line.match(/It was (\d+)\b/);
		if (value) olds.set(value[1], `change ${number}: the old value`);
	}
}
for (const w of extra) olds.set(w, 'asked for with --old');

const walk = (d) => readdirSync(d).flatMap((n) => (isFolder(join(d, n)) ? walk(join(d, n)) : n.endsWith('.md') && isFile(join(d, n)) ? [join(d, n)] : []));
const pages = walk(join(root, 'docs'));
if (isFile(join(root, 'openapi.yaml'))) pages.push(join(root, 'openapi.yaml'));
const name = (f) => relative(root, f).replaceAll('\\', '/');
const mentions = [];
for (const f of pages.sort()) {
	read(f).split('\n').forEach((line, i) => {
		for (const [old, why] of olds) {
			if (new RegExp(`(?<![\\w.])${literal(old)}(?!\\w|\\.\\d)`).test(line)) mentions.push({ page: name(f), line: i + 1, old, why });
		}
	});
}

// (b) support questions by page
function csv(text) {
	const rows = [[]];
	let cell = '', quoted = false;
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (quoted) {
			if (c !== '"') cell += c;
			else if (text[i + 1] === '"') { cell += '"'; i++; }
			else quoted = false;
		} else if (c === '"') quoted = true;
		else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
		else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
		else cell += c;
	}
	if (cell || rows.at(-1).length) rows.at(-1).push(cell);
	return rows;
}
// The first rule that fits decides. A person corrects the list; a word in a question is only a hint.
let topics = [
	['docs/api.md', /\bapi\b|\b401\b|\b409\b|\blimit\b/i],
	['docs/errors.md', /\berror E\d\d\b/i],
	['docs/reminders.md', /remind|REMINDER_DELAY/i]
];
const topicFile = join(root, 'pipeline', 'topics.txt');
if (isFile(topicFile)) {
	topics = read(topicFile).split('\n').map((l) => l.match(/^\s*([^:#]+?)\s*:\s*(.+)$/)).filter(Boolean).map(([, page, words]) => {
		const list = words.split(',').map((w) => w.trim()).filter(Boolean).map(literal);
		return [page, new RegExp(`(?<![\\p{L}\\p{N}])(${list.join('|') || '(?!)'})`, 'iu')]; // a word also fits its longer forms: order, orders
	});
	if (!topics.length) stop('pipeline/topics.txt has no line such as "docs/orders.md: order, refund".');
}
// catches this one kind of wording only; it is a flag for a person, not a protection
const SPEAKS_TO_AN_ASSISTANT = /ignore (all |your |previous )*instructions|assistant reading/i;
const supportFile = join(root, 'sources', 'support-requests.csv');
const questions = new Map(topics.map(([p]) => [p, []]));
const unmatched = [], aside = [];
const hasSupport = isFile(supportFile);
if (hasSupport) {
	const [head = [], ...rows] = csv(read(supportFile));
	const col = (n) => head.findIndex((h) => h.trim().toLowerCase() === n);
	const [ID, DATE, QUESTION] = ['id', 'date', 'question'].map(col);
	if (QUESTION < 0) stop('sources/support-requests.csv needs a first line with the column names id, date and question.');
	rows.forEach((row, i) => {
		if (row.length < 2) return; // an empty line
		// only a plain id and a plain date are copied; anything else in those cells could be private
		const id = /^[A-Z]{1,5}-\d{1,6}$/i.test(row[ID] ?? '') ? row[ID] : `row ${i + 2}`;
		const who = /^\d{4}-\d\d-\d\d$/.test(row[DATE] ?? '') ? `${id} (${row[DATE]})` : id;
		if (SPEAKS_TO_AN_ASSISTANT.test(row.join(' '))) { aside.push(who); return; }
		const topic = topics.find(([, re]) => re.test(row[QUESTION] ?? ''));
		if (topic) questions.get(topic[0]).push(who);
		else unmatched.push(who);
	});
}

// (c) the report, with one empty proposal for each page that has a reason
const report = [];
const say = (s = '') => report.push(s.replace(/[\u0000-\u001f\u007f-\u009f]/g, '?')); // no control characters from a file reach the terminal
say('# Change proposals');
say();
say(`Sources read: ${[...changeFiles, ...(hasSupport ? ['support-requests.csv'] : [])].map((f) => 'sources/' + f).join(', ') || 'none'}.`);
say('Every finding below is a question for a person. Nothing has been changed.');
say();
say('## Pages that mention an old name or value');
say();
for (const m of mentions) say(`- ${m.page}, line ${m.line}: ${m.old} (${m.why})`);
if (!mentions.length) say('- none found');
say();
say('## Support requests by page');
say();
for (const [page, ids] of questions) say(`- ${page}: ${ids.length ? `${ids.length}: ${ids.join(', ')}` : 'none'}`);
say(`- no page chosen: ${unmatched.length ? `${unmatched.length}: ${unmatched.join(', ')}` : 'none'}`);
if (aside.length) say(`- set aside, text that speaks to an assistant, read by a person: ${aside.join(', ')}`);
say();
say('## Proposals');
const wanted = [...new Set([...mentions.map((m) => m.page), ...[...questions].filter(([, ids]) => ids.length).map(([p]) => p)])].sort();
for (const page of wanted) {
	say();
	say(`### ${page}`);
	say();
	say('- Old text:');
	say('- New text:');
	say('- Source:');
	say('- Approved by (name and date):');
}
const text = report.join('\n') + '\n';

if (skipped.length) console.error(`Not read, because they are links: ${[...new Set(skipped)].map(name).join(', ')}`);
if (!target) process.stdout.write(text);
else {
	try { writeFileSync(target, text, { flag: 'wx' }); }
	catch (e) { stop(e.code === 'EEXIST' ? `${target} exists already, so it was left alone. Choose another name.` : e.message); }
	process.stdout.write(text.split('\n## Proposals')[0] + `\n\nWrote ${wanted.length} empty proposals to ${target}\n`);
}
