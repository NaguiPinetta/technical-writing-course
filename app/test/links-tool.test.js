// practice/check-links.mjs must work when it is copied alone into another project.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('the link check works as one copied file', (t) => {
	const dir = mkdtempSync(join(tmpdir(), 'tw-links-'));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	mkdirSync(join(dir, 'docs'));
	copyFileSync(new URL('../../practice/check-links.mjs', import.meta.url), join(dir, 'check-links.mjs'));
	const run = (a) => spawnSync(process.execPath, ['check-links.mjs', a], { cwd: dir, encoding: 'utf8' });
	writeFileSync(join(dir, 'docs/b.md'), '# Página nova\n');
	writeFileSync(join(dir, 'docs/a.md'), '# A\n\n[b](b.md) [h](b.md#p%C3%A1gina-nova) [w](https://example.com) `[x](code.md)`\n');
	const good = run('docs');
	assert.equal(good.status, 0, good.stdout + good.stderr);
	assert.match(good.stdout, /2 links between pages work/);
	writeFileSync(join(dir, 'docs/a.md'), '[b](gone.md) [h](b.md#old)\n');
	const bad = run('docs');
	assert.equal(bad.status, 1);
	assert.match(bad.stdout, /leads nowhere[\s\S]*no such heading[\s\S]*2 to fix/);
	assert.equal(run('nothing-here').status, 1);
});
