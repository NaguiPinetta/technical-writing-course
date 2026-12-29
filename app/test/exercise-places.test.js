// Every exercise is placed after a sentence of its lesson, or after its "Try it" card. If the place is not there, the lesson's page is not built.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { EXERCISES } from '../src/lib/exercises.js';
import { toCards } from '../src/lib/cards.js';

for (const [slug, list] of Object.entries(EXERCISES)) {
	test(`exercises have their place in the lesson: ${slug}`, () => {
		const { cards } = toCards(readFileSync(resolve(import.meta.dirname, '../../course', slug + '.md'), 'utf8'), {});
		for (const ex of list) assert.ok(cards.some((c) => (ex.after ? (c.srcMd || c.md || '').includes(ex.after) : c.k === 'try')), `"${ex.title}": no place: "${ex.after || 'Try it'}"`);
	});
}
