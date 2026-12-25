#!/usr/bin/env node
// Puts practice files into ~/writing-practice/. Never overwrites anything.
//
//   node ~/technical-writing-course/practice/start.mjs heronbill   a copy of the practice tool, to use and to edit
//   node ~/technical-writing-course/practice/start.mjs 7.2         the text that lesson 7.2 starts from
//
// Set PRACTICE_ROOT to use another folder. Needs Node 18 or later. Works offline.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { LESSONS } from '../app/src/lib/check/index.js';

const HERE = new URL('.', import.meta.url);
const id = process.argv[2];
const root = process.env.PRACTICE_ROOT || join(homedir(), 'writing-practice');
const stop = (m) => { console.error(m); process.exit(1); };
const l = LESSONS[id];
if (id !== 'heronbill' && !l) stop('Usage: node start.mjs heronbill, or node start.mjs <lesson>, for example: node start.mjs 7.2');
const target = join(root, id === 'heronbill' ? 'heronbill' : `${id.replace('.', '-')}.md`);
if (existsSync(target)) stop(`${target} exists already, so it was left alone. Rename it if you want to start again.`);
mkdirSync(root, { recursive: true });
if (id === 'heronbill') {
	const own = /[\\/](data|outbox|heronbill\.log)$/;
	cpSync(new URL('heronbill', HERE), target, { recursive: true, filter: (s) => !own.test(s) });
	console.log(`Wrote ${target}\nTry it:\n  cd ${target}\n  node heronbill.mjs bills`);
} else {
	writeFileSync(target, l.start || l.fields?.map((f) => f.label + ': ').join('\n') + '\n', { flag: 'wx' });
	console.log(`Wrote ${target}\nWhen you have edited it:\n  node ${process.argv[1]?.replace(/start\.mjs$/, 'check.mjs')} ${id} ${target}`);
}
