#!/usr/bin/env node
// Do the links between your Markdown pages lead somewhere? This one file works alone: copy it into any project.
//
//   node check-links.mjs docs            a folder with all its subfolders
//   node check-links.mjs docs/faq.md     one page
//
// Offline: it only reads files, and it counts web addresses without visiting them.
// Exit code: 0 all links work, 1 something to fix. Needs Node 18 or later, nothing to install.
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const noCode = (md) => md.replace(/```[\s\S]*?```/g, '');
const pages = (dir) =>
	readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		if (e.name.startsWith('.') || e.name === 'node_modules') return [];
		if (e.isDirectory()) return pages(join(dir, e.name));
		return e.name.endsWith('.md') ? [join(dir, e.name)] : [];
	});
const anchors = (file) =>
	noCode(readFileSync(file, 'utf8')).split('\n').filter((l) => /^#{1,6}\s/.test(l))
		.map((l) => l.replace(/^#+\s*/, '').replace(/[`*]/g, '').toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/ /g, '-'));
const decode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };

/** Returns [messages, the sentence for a clean result]; a message is { level: 'error' | 'warn', text }. */
export function checkLinks(target) {
	const path = resolve(target);
	const folder = statSync(path).isDirectory();
	const root = folder ? path : dirname(path);
	const out = [];
	let n = 0, web = 0;
	for (const file of folder ? pages(path) : [path]) {
		const md = noCode(readFileSync(file, 'utf8')).replace(/`[^`\n]*`/g, '');
		for (const [, href] of md.matchAll(/\]\(([^)\s]+)[^)]*\)/g)) {
			if (/^([a-z]+:|\/\/)/i.test(href)) { web++; continue; }
			n++;
			const [name, hash] = href.split('#');
			const to = name ? resolve(dirname(file), decode(name)) : file;
			const where = relative(root, file);
			if (!existsSync(to)) out.push({ level: 'error', text: `${where}: "${href}" leads nowhere.` });
			else if (hash && to.endsWith('.md') && !anchors(to).includes(decode(hash).toLowerCase())) out.push({ level: 'error', text: `${where}: "${href}": ${basename(to)} has no such heading.` });
		}
	}
	if (web) out.push({ level: 'warn', text: `${web} link${web > 1 ? 's' : ''} to websites ${web > 1 ? 'were' : 'was'} not checked: this tool stays offline.` });
	if (!n && !web) out.push({ level: 'error', text: 'No links found.' });
	return [out, `${n} links between pages work.`];
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
	const target = process.argv[2];
	if (!target || !existsSync(target)) {
		console.error(target ? `${target} does not exist.` : 'Usage: node check-links.mjs <folder or page>');
		process.exit(1);
	}
	const [messages, done] = checkLinks(target);
	for (const m of messages) console.log(`${m.level === 'error' ? '✗' : '!'} ${m.text}`);
	const bad = messages.filter((m) => m.level === 'error').length;
	console.log(`\n${bad ? `${bad} to fix.` : done}`);
	process.exit(bad ? 1 : 0);
}
