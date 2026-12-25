#!/usr/bin/env node
// Checks your text on your own computer. Offline, nothing to install, nothing is sent.
//
//   node ~/technical-writing-course/practice/check.mjs 7.2 my-guide.md     the points of a lesson's "Check it" card
//   node ~/technical-writing-course/practice/check.mjs links my-docs/      do the links between the pages lead somewhere?
//   node ~/technical-writing-course/practice/check.mjs run my-guide.md     do the heronbill commands in the guide work?
//   node ~/technical-writing-course/practice/check.mjs --list
//
// Exit code: 0 all pass, 1 something fails. Needs Node 18 or later.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { LESSONS } from '../app/src/lib/check/index.js';
import { VALIDATORS } from '../app/src/lib/check/text.js';
import { runGuide } from './run.mjs';

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (c, s) => (color ? `\x1b[${c}m${s}\x1b[0m` : s);
const MARK = { ok: paint('32', '✓'), error: paint('31', '✗'), warn: paint('33', '!') };
const [id, file] = process.argv.slice(2);
const stop = (m) => { console.error(m); process.exit(1); };
const finish = (list, done) => {
	for (const m of list) console.log(`${MARK[m.level]} ${m.text}`);
	const bad = list.filter((m) => m.level === 'error').length;
	console.log(`\n${bad ? `${bad} to fix.` : done}`);
	process.exit(bad ? 1 : 0);
};

if (!id || /^(--list|-h|--help)$/.test(id)) {
	console.log('Usage: node check.mjs <lesson> <file>\n       node check.mjs links <folder>\n       node check.mjs run <guide.md>\n\nLessons:');
	for (const [n, l] of Object.entries(LESSONS)) console.log(`  ${n.padEnd(5)} ${l.title}`);
	process.exit(id ? 0 : 1);
}
if (!['links', 'run'].includes(id) && !LESSONS[id]) stop(`No lesson called "${id}". Run with --list to see them.`);
if (!file) stop('Which file or folder? Put its name at the end of the command.');
const path = resolve(file);
if (!existsSync(path)) stop(`${path} does not exist.`);

if (id === 'links') {
	const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name.startsWith('.') || e.name === 'node_modules' ? [] : e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.md') ? [join(d, e.name)] : []));
	const root = statSync(path).isDirectory() ? path : dirname(path);
	const anchors = (f) => readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '').split('\n').filter((l) => /^#{1,6}\s/.test(l)).map((l) => l.replace(/^#+\s*/, '').replace(/[`*]/g, '').toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/ /g, '-'));
	const out = [];
	let n = 0, web = 0;
	for (const f of root === path ? walk(path) : [path]) {
		const md = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
		for (const [, href] of md.matchAll(/\]\(([^)\s]+)[^)]*\)/g)) {
			if (/^[a-z]+:/i.test(href)) { web++; continue; }
			n++;
			const [p, hash] = href.split('#');
			const to = p ? resolve(dirname(f), decodeURIComponent(p)) : f;
			if (!existsSync(to)) out.push({ level: 'error', text: `${relative(root, f)}: "${href}" leads nowhere.` });
			else if (hash && to.endsWith('.md') && !anchors(to).includes(hash.toLowerCase())) out.push({ level: 'error', text: `${relative(root, f)}: "${href}": ${basename(to)} has no such heading.` });
		}
	}
	if (web) out.push({ level: 'warn', text: `${web} link${web > 1 ? 's' : ''} to websites ${web > 1 ? 'were' : 'was'} not checked: this tool stays offline.` });
	if (!n && !web) out.push({ level: 'error', text: 'No links found.' });
	finish(out, `${n} links between pages work.`);
} else if (id === 'run') {
	finish(await runGuide(readFileSync(path, 'utf8')), 'Every heronbill command in the guide works on a fresh copy.');
} else {
	const l = LESSONS[id];
	console.log(paint('1', `${id} · ${l.title}`) + '\n');
	const args = l.kind === 'page' ? { rules: l.rules, why: l.why } : l.kind === 'answers' ? { fields: l.fields, why: l.why } : { parts: l.fields, why: l.why };
	finish(VALIDATORS[l.kind](readFileSync(path, 'utf8'), args).messages, 'Done.');
}
