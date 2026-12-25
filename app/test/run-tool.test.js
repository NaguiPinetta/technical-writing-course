// practice/run.mjs: which settings of a guide are applied to the fresh copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { runGuide } from '../../practice/run.mjs';

const cmd = '\n\n```bash\nnode heronbill.mjs remind --dry-run\n```\n';
const said = async (md) => (await runGuide(md + cmd)).map((m) => m.text).join('\n');

test('a setting in a step is applied, with or without spaces', async () => {
	assert.match(await said('1. Set `REMIND_DAYS=3`.'), /reminders on, 3 days/);
	assert.match(await said('1. Set `REMIND_DAYS = 3`.'), /reminders on, 3 days/);
	assert.match(await said('1. Set `REMIND_DAYS=0`.'), /reminders off/);
});
test('a value that is only explained is not applied', async () => {
	assert.match(await said('1. Set `REMIND_DAYS=3`.\n\n`REMIND_DAYS=0` turns them off.'), /Mentioned, not set[\s\S]*reminders on, 3 days/);
});
