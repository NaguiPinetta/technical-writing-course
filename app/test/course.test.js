// The shape of the course: lesson sections, lengths, video scripts, links, commands.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { LESSONS } from '../src/lib/check/index.js';

const root = join(import.meta.dirname, '../..');
const course = join(root, 'course');
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.md') ? [join(d, e.name)] : []));
const files = walk(course);
const lessons = files.filter((f) => /\/\d+-\d+-[^/]+\.md$/.test(f));
const count = (s) => s.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const SECTIONS = ['1 · The idea', '2 · Why it matters', '3 · Try it', '4 · On your own work', '5 · Check yourself', '6 · Writing note'];

const WIP = existsSync(join(root, 'docs/WIP'));
test('every page of the summary exists, with key points for every lesson', { skip: WIP && 'modules are being written' }, () => {
	const pages = [...readFileSync(join(course, 'SUMMARY.md'), 'utf8').matchAll(/\]\(([^)]+\.md)\)/g)].map((m) => m[1]);
	assert.deepEqual(pages.filter((p) => !existsSync(join(course, p))), []);
	assert.deepEqual(lessons.map((f) => relative(course, f)).filter((f) => !existsSync(join(root, 'app/keys', f))), []);
});

// while modules are being written, a link may lead to a page that is planned
const PLANNED = new Set([...readFileSync(join(course, 'SUMMARY.md'), 'utf8').matchAll(/\]\(([^)]+\.md)\)/g)].map((m) => join(course, m[1])).concat(files.filter((f) => f.endsWith('README.md')).map((f) => f)));
const TITLES = Object.fromEntries([...readFileSync(join(course, 'SUMMARY.md'), 'utf8').matchAll(/\[(Lesson [^\]]+)\]\(([^)]+)\)/g)].map((m) => [m[2], m[1]]));

for (const f of lessons) {
	const rel = relative(course, f);
	test(`shape: ${rel}`, () => {
		const md = readFileSync(f, 'utf8');
		const id = rel.match(/\/(\d+)-(\d+)-/).slice(1).join('.');
		assert.equal(md.split('\n')[0], `# ${TITLES[rel]}`);
		assert.match(md, /\*\*Covers:\*\*.*\*\*Does not cover:\*\*/);
		assert.deepEqual([...md.replace(/^```[\s\S]*?^```/gm, '').matchAll(/^## (.*)$/gm)].map((m) => m[1]), SECTIONS);
		const [body, script] = md.split('<summary>Video script</summary>');
		assert.ok(script, 'no video script');
		const words = count(body.split('<details>')[0]);
		assert.ok(words >= 750 && words <= 1450, `the page has ${words} words`);
		const spoken = count(script.replace('</details>', ''));
		assert.ok(spoken >= 350 && spoken <= 550, `the script has ${spoken} words`);
		assert.doesNotMatch(script, /^\s*([-*#]|\d+\.)\s|```|`/m, 'a script has no lists, headings or code');
		assert.ok(md.includes('\n**Check your work:**') && md.includes('\n**What you should see:**'));
		const qs = md.split('## 5 · Check yourself')[1].split('## 6')[0].match(/^\d+\. .*\*\*.+\*\*\s*$/gm) || [];
		assert.ok(qs.length >= 4 && qs.length <= 5, `${qs.length} questions`);
		assert.ok(LESSONS[id], 'no exercise in the checks');
		if (LESSONS[id].kind === 'page') for (const c of [`practice/start.mjs ${id}`, `practice/check.mjs ${id} ~/writing-practice/${id.replace('.', '-')}.md`]) assert.ok(md.includes(c), `the page does not say: ${c}`);
		assert.match(md.split('## 3 · Try it')[1].trim(), /^About /, 'Try it starts with the time');
		assert.match(md, /\]\(\.\.\/\.\.\/kit\/writing-record\.md\)/);
		// words may be quoted as examples: "simply", `simply`, or in a code block
		const own = md.replace(/\]\([^)\s]*\)/g, ']').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`|"[^"\n]*"|“[^”\n]*”|^>.*$/gm, '').replace(/^# .*$/m, '');
		assert.doesNotMatch(own, /—|\bsimply\b|\bobviously\b/i, 'see the style guide: no em dashes, "simply" or "obviously"');
		assert.doesNotMatch(own, /!(?=\s|$)/m, 'no exclamation marks');
	});
}

test('links between pages lead somewhere', () => {
	const bad = [];
	for (const f of [...files, ...walk(join(root, 'practice')), join(root, 'README.md')]) {
		const md = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
		for (const m of md.matchAll(/\]\(([^)\s]+)\)/g)) if (!/^(https?:|mailto:|#)/.test(m[1]) && !existsSync(resolve(dirname(f), m[1].split('#')[0])) && !(WIP && PLANNED.has(resolve(dirname(f), m[1].split('#')[0])))) bad.push(`${relative(root, f)}: ${m[1]}`);
	}
	assert.deepEqual(bad, []);
});
