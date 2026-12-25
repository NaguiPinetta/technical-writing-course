// Every exercise: the model answer passes; the starting text, the typical wrong answers and an empty answer fail.
// Model answers with heronbill commands are run for real on a temporary copy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { VALIDATORS } from '../src/lib/check/text.js';
import { LESSONS } from '../src/lib/check/index.js';
import { RULES } from '../src/lib/check/prose.js';
import { runGuide } from '../../practice/run.mjs';
import config from '../course.config.js';

const WIP = existsSync(new URL('../../docs/WIP', import.meta.url));
const argsOf = (l) => (l.kind === 'page' ? { rules: l.rules } : l.kind === 'answers' ? { fields: l.fields } : { parts: l.fields });

test('every lesson has a check', { skip: WIP && 'modules are being written' }, () => assert.equal(Object.keys(LESSONS).length, config.lessons));

for (const [id, l] of Object.entries(LESSONS)) {
	test(`check ${id}: ${l.title}`, () => {
		assert.ok(VALIDATORS[l.kind], `no kind ${l.kind}`);
		assert.ok(l.title && l.prompt && l.why && l.sample && l.wrongs?.length, 'title, prompt, why, sample and wrongs are needed');
		for (const r of l.rules || []) { assert.ok(RULES[r.rule], `no rule ${r.rule}`); assert.ok(r.name && r.hint, `${r.rule} needs a name and a hint`); }
		for (const f of l.fields || []) assert.ok(f.label && f.hint && !f.label.includes(':'), `"${f.label}" needs a hint, and a label without a colon`);
		if (l.kind === 'page') assert.ok(l.start, 'a page exercise needs a start');
		const v = VALIDATORS[l.kind];
		assert.deepEqual(v(l.sample, argsOf(l)).messages.filter((m) => m.level === 'error'), [], 'the model answer must pass');
		const blank = l.start || l.fields.map((f) => f.label + ': ').join('\n');
		for (const w of [...l.wrongs, '', blank]) assert.equal(v(w, argsOf(l)).ok, false, `should fail: ${w.slice(0, 200)}`);
	});
	if (l.kind === 'page' && /node heronbill\.mjs (?!serve)/.test(l.sample) && !l.norun) test(`the commands in the model answer of ${id} work`, async () => {
		assert.deepEqual((await runGuide(l.sample)).filter((m) => m.level === 'error'), []);
	});
}
