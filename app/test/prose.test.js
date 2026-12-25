// The page rules, the YAML reader and the local tools on small examples.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { judgePage, readPage } from '../src/lib/check/prose.js';
import { parseYaml } from '../src/lib/check/yaml.js';
import { runGuide } from '../../practice/run.mjs';

const hb = (f) => readFileSync(new URL('../../practice/heronbill/' + f, import.meta.url), 'utf8');
const one = (text, rule) => judgePage(text, [{ name: 'x', hint: 'y', ...rule }])[0];
const yes = (t, r) => assert.equal(one(t, r).detail, '');
const no = (t, r, re) => assert.match(one(t, r).detail, re);

test('headings', () => { yes('# A\n## B\n### C\n## D', { rule: 'headings' }); no('# A\n### B', { rule: 'headings' }, /jumps/); no('## A', { rule: 'headings' }, /no title/); no('# A\n# B', { rule: 'headings' }, /2 titles/); yes('# A\n```\n# comment\n```', { rule: 'headings' }); });
test('sentences', () => { yes('# A\n\nOne two three. Four five.', { rule: 'sentence', max: 3 }); no('One two three four.', { rule: 'sentence', max: 3 }, /4 words/); yes('- one two\n- three four', { rule: 'sentence', max: 2 }); });
test('steps', () => { const g = '1. Open the file.\n2. In the shop, run:\n\n   ```bash\n   node heronbill.mjs bills\n   ```\n3. If it fails, read the log.'; yes(g, { rule: 'steps', min: 3, max: 3 }); yes(g, { rule: 'stepVerbs' }); no('1. The file is opened.', { rule: 'stepVerbs' }, /does not start/); yes(g, { rule: 'codeBlock', lang: 'bash', re: 'bills' }); });
test('links and pictures', () => { yes('See [the errors](errors.md).', { rule: 'linkText' }); no('Click [here](errors.md).', { rule: 'linkText' }, /here/); yes('![The list of bills, with B-104 marked open](a.png)', { rule: 'altText', min: 4 }); no('![Image of the list of bills](a.png)', { rule: 'altText', min: 4 }, /Image/); });
test('words', () => { no('It should be noted that', { rule: 'ban', list: ['it should be noted'] }, /Found/); yes('A simplified one', { rule: 'ban', list: ['simpl[ey]'] }); yes('# T\n\nTurn it on today', { rule: 'early', words: 3, re: 'turn' }); });
test('parts of a page', () => { const p = '# T\n\n## Before\n\nnode 18\n\n## After\n\nx'; yes(p, { rule: 'has', re: 'node 18', under: '^before' }); no(p, { rule: 'has', re: 'node', under: '^after' }, /Not found/); });
test('tables', () => { const t = '| Code | Meaning |\n|---|---|\n| E12 | amount |'; yes(t, { rule: 'table', min: 1, cols: ['code', 'mean'] }); no(t, { rule: 'table', min: 2 }, /1 row/); no('| A | B |\n|---|---|\n| x | |', { rule: 'table' }, /empty/); });
test('requirements', () => { yes('R1: Heronbill must undo a payment.\nCheck: pay a bill and undo it, then list it.', { rule: 'requirements', min: 1 }); no('R1: It must be fast.\nCheck: a b c d e', { rule: 'requirements' }, /fast/); no('R1: It must work.', { rule: 'requirements' }, /Check/); no('R1: It works.', { rule: 'requirements' }, /must, should or may/); });
test('OpenAPI', () => { yes(hb('openapi.yaml'), { rule: 'openapi' }); no(hb('openapi.yaml'), { rule: 'openapi', ops: ['getBill'] }, /description/); no('openapi: 3.1.0\n  info: x', { rule: 'openapi' }, /Line 2/); });
test('YAML', () => {
	assert.deepEqual(parseYaml('a: 1\nb: [x, "y, z"]\nc:\n  - d: 2\n    e: |\n      one\n      two\n  - f\ng: > # note\n  long\n  text\nh: {i: true}').doc, { a: 1, b: ['x', 'y, z'], c: [{ d: 2, e: 'one\ntwo' }, 'f'], g: 'long text', h: { i: true } });
	for (const bad of ['a: "x', 'a: 1\na: 2', 'a:\n\tb: 1', '__proto__: 1', '']) assert.ok(parseYaml(bad).error, bad);
});
test('a page keeps its text apart from code and comments', () => { const p = readPage('<!-- hidden words here -->\n# T\n\nOne *two*.\n\n```\nthree\n```'); assert.equal(p.count, 2); assert.equal(p.code[0].body, 'three\n'); });
test('commands of a guide run on a copy, and nothing else does', async () => {
	const out = await runGuide('Set `REMIND_DAYS=3`.\n\n```bash\nnode heronbill.mjs remind --dry-run\nrm -r data\nnode heronbill.mjs bills; echo x\n```');
	assert.deepEqual(out.map((m) => m.level), ['ok', 'ok', 'warn', 'warn']);
	assert.match(out[1].text, /B-105 would remind/);
	assert.equal((await runGuide('`node heronbill.mjs bill B-999`'))[0].level, 'error');
	assert.equal((await runGuide('Set `REMINDER_DELAY=3`, then `node heronbill.mjs remind`'))[1].level, 'error');
});
