// Rules for a page of text (Markdown). Pure: (page, rule) -> { pass, detail }. No network, no model calls.
// They measure form: headings, lengths, steps, links, words that must or must not be there. They cannot tell whether a
// text is true or good, and the lessons say so.
import { parseYaml } from './yaml.js';
import { checkOpenAPI, isObj, operations } from './openapi.js';

const wordsIn = (s) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’_.-]*/gu) || [];
const quote = (s, n = 70) => `"${s.length > n ? s.slice(0, n).trimEnd() + '…' : s}"`;

/** Take a page apart once; every rule reads from this. */
export function readPage(text) {
	const src = String(text ?? '').replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '');
	const code = [];
	const bare = src.replace(/<!--[\s\S]*?-->/g, '').replace(/^([ \t]*)(```|~~~)([^\n]*)\n([\s\S]*?)^[ \t]*\2[ \t]*$/gm, (_, ind, f, lang, body) => { code.push({ lang: lang.trim(), body: body.replace(new RegExp('^' + ind, 'gm'), '') }); return '\u0000'; });
	const lines = bare.split('\n');
	const headings = lines.map((l) => l.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/)).filter(Boolean).map((m) => ({ level: m[1].length, text: m[2] }));
	const plain = (s) => s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/`([^`]*)`/g, '$1').replace(/\*\*|__|(?<!\w)[*_]|[*_](?!\w)/g, '').trim();
	// blocks of running text: paragraphs and list items, without headings, tables and code
	const blocks = [];
	const steps = [];
	let cur = null;
	const close = () => { if (cur) blocks.push(plain(cur.join(' '))); cur = null; };
	for (const l of lines) {
		if (!l.trim() || /^#{1,6}\s/.test(l) || /^\s*\|/.test(l) || l.includes('\u0000') || /^\s*(---+|\*\*\*+)\s*$/.test(l)) { close(); continue; }
		const it = l.match(/^\s*(?:([-*+])|(\d+)[.)])\s+(.*)$/);
		if (it) { close(); cur = [it[3]]; if (it[2]) steps.push(plain(it[3])); } else if (cur) cur.push(l.trim()); else cur = [l.replace(/^>\s?/, '').trim()];
	}
	close();
	const sentences = blocks.flatMap((b) => b.split(/(?<=[.!?:]["”)]?)\s+(?=["“(]?[\p{Lu}\p{N}])/u)).map((s) => s.trim()).filter((s) => wordsIn(s).length);
	const noCode = lines.join('\n').replace(/`[^`\n]*`/g, '`x`');
	const links = [...noCode.matchAll(/(!?)\[([^\]]*)\]\(([^)\s]*)[^)]*\)/g)].map((m) => ({ image: !!m[1], text: m[2].replace(/[`*_]/g, '').trim(), href: m[3] }));
	return { src, bare: lines.join('\n').replace(/\u0000/g, ''), prose: blocks.join('\n'), headings, blocks, steps, sentences, links, code, count: wordsIn(blocks.join(' ')).length };
}

const re = (s) => new RegExp(s, 'iu');
const where = { all: (p) => p.src, prose: (p) => p.prose, title: (p) => p.headings.find((h) => h.level === 1)?.text || '', headings: (p) => p.headings.map((h) => h.text).join('\n'), code: (p) => p.code.map((c) => c.body).join('\n'), steps: (p) => p.steps.join('\n') };
/** the text under a heading that matches, up to the next heading of the same or a higher level */
function under(p, name) {
	const ls = p.src.split('\n');
	let fence = false;
	const h = ls.map((l, i) => { if (/^\s*(```|~~~)/.test(l)) fence = !fence; return !fence && /^#{1,6}\s/.test(l) ? { i, level: l.match(/^#+/)[0].length, text: l.replace(/^#+\s*/, '') } : null; }).filter(Boolean);
	const k = h.findIndex((x) => re(name).test(x.text));
	if (k < 0) return null;
	const end = h.slice(k + 1).find((x) => x.level <= h[k].level);
	return ls.slice(h[k].i + 1, end ? end.i : undefined).join('\n');
}
const pick = (p, r) => (r.under ? under(p, r.under) : where[r.in || 'all'](p));

export const RULES = {
	/** one title, and no heading level skipped */
	headings(p) {
		const ones = p.headings.filter((h) => h.level === 1).length;
		if (ones !== 1) return `There ${ones ? `are ${ones} titles` : 'is no title'} ("# …"). A page has one.`;
		if (p.headings[0].level !== 1) return `The first heading is ${quote(p.headings[0].text)}. The title comes first.`;
		for (let i = 1; i < p.headings.length; i++) if (p.headings[i].level > p.headings[i - 1].level + 1) return `${quote(p.headings[i].text)} jumps from level ${p.headings[i - 1].level} to level ${p.headings[i].level}.`;
	},
	/** { min?, max? } headings below the title */
	headingCount(p, r) { const n = p.headings.filter((h) => h.level > 1).length; if (n < (r.min ?? 0) || n > (r.max ?? 99)) return `The page has ${n} heading${n === 1 ? '' : 's'} below the title.`; },
	/** { max } words in any sentence of the running text */
	sentence(p, r) { const s = p.sentences.map((t) => [wordsIn(t).length, t]).sort((a, b) => b[0] - a[0])[0]; if (!s) return 'There are no sentences yet.'; if (s[0] > r.max) return `One sentence has ${s[0]} words: ${quote(s[1])}`; },
	/** { min?, max? } words of running text */
	length(p, r) { if (p.count < (r.min ?? 0) || p.count > (r.max ?? 1e9)) return `The text has ${p.count} words.`; },
	/** { re, in?, under?, times? } the pattern is there. in: all, prose, title, headings, code, steps. under: a heading */
	has(p, r) { const t = pick(p, r); if (t === null) return `There is no heading for this part yet.`; const n = (t.match(new RegExp(r.re, 'giu')) || []).length; if (n < (r.times ?? 1)) return r.times > 1 && n ? `Found ${n} of ${r.times}.` : r.missing || 'Not found yet.'; },
	/** { re, in?, under? } the pattern is not there */
	not(p, r) { const t = pick(p, r); const m = t && t.match(re(r.re)); if (m) return `Found ${quote(m[0].trim())}.`; },
	/** { list: [words] } none of these words or phrases in the running text or the headings */
	ban(p, r) { const t = where.headings(p) + '\n' + p.prose; const f = r.list.filter((w) => re(`(?<![\\p{L}])${w}(?![\\p{L}])`).test(t)); if (f.length) return `Found: ${f.join(', ')}.`; },
	/** { min?, max? } numbered steps */
	steps(p, r) { const n = p.steps.length; if (n < (r.min ?? 1) || n > (r.max ?? 99)) return n ? `There are ${n} numbered steps.` : 'There are no numbered steps ("1. …") yet.'; },
	/** every numbered step starts with one of the usual instruction words, or with "If/When/To …, <verb>" */
	stepVerbs(p, r) { if (!p.steps.length) return 'There are no numbered steps yet.'; const v = re(`^(?:(?:if|when|to|in|on|for|under|at|from|optional)\\b[^,:]*[,:]\\s*)?(?:${VERBS}${r.also ? '|' + r.also : ''})\\b`); const bad = p.steps.find((s) => !v.test(s)); if (bad) return `This step does not start with what to do: ${quote(bad)}`; },
	/** link texts say where they lead; images have a text */
	linkText(p) { const l = p.links.find((x) => !x.image && (/^(here|click here|this|this page|link|more|read more|see here|details|page)$/i.test(x.text) || /^https?:/.test(x.text) || !x.text)); if (l) return `The link text ${quote(l.text || '(empty)')} does not say where it leads.`; },
	altText(p, r) { const im = p.links.filter((x) => x.image); if (!im.length) return 'There is no picture ("![…](…)") yet.'; const bad = im.find((x) => wordsIn(x.text).length < (r.min ?? 4) || /^(image|picture|screenshot|photo|diagram)( of)?\b/i.test(x.text) || /\.(png|jpe?g|svg|gif)$/i.test(x.text)); if (bad) return `The text for a picture is ${quote(bad.text || '(empty)')}.`; },
	/** { words, re } the pattern is within the first words of running text */
	early(p, r) { if (!re(r.re).test(wordsIn(p.prose).slice(0, r.words).join(' '))) return `Not in the first ${r.words} words.`; },
	/** { re?, lang?, min? } code blocks */
	codeBlock(p, r) { const c = p.code.filter((x) => (!r.re || re(r.re).test(x.body)) && (!r.lang || x.lang === r.lang)); if (c.length < (r.min ?? 1)) return p.code.length ? 'No code block has it yet.' : 'There is no code block (three backticks) yet.'; },
	/** { min?, cols?: [heading patterns] } a table with at least min rows */
	table(p, r) { const rows = p.bare.split('\n').filter((l) => /^\s*\|.*\|\s*$/.test(l)); if (rows.length < 3 || !rows.some((l) => /^\s*\|[\s:|-]+\|\s*$/.test(l))) return 'There is no table yet.'; const n = rows.length - 2; if (n < (r.min ?? 1)) return `The table has ${n} row${n === 1 ? '' : 's'}.`; for (const c of r.cols || []) if (!re(c).test(rows[0])) return `The top row of the table is ${quote(rows[0].trim())}.`; if (rows.slice(2).some((l) => /\|\s*\|/.test(l)) && !r.gaps) return 'One cell of the table is empty.'; },
	/** { min } requirement lines "R1: …" with must, should or may; each has a check line "Check: …" after it */
	requirements(p, r) {
		const ls = p.src.split('\n').map((l) => l.replace(/^[\s>*-]+/, '').replace(/\*\*/g, '').trim());
		const at = ls.map((l, i) => (/^R\d+\s*[:.]/.test(l) ? i : -1)).filter((i) => i >= 0);
		if (at.length < (r.min ?? 1)) return `Found ${at.length} requirement${at.length === 1 ? '' : 's'}. Start each one with a number, for example "R1: ".`;
		for (let k = 0; k < at.length; k++) {
			const own = ls.slice(at[k], at[k + 1] ?? ls.length); const id = own[0].match(/^R\d+/)[0];
			if ((own[0].match(/\b(must|should|may)\b/gi) || []).length !== 1) return `${id} needs exactly one of the words must, should or may.`;
			const vague = own[0].match(/\b(fast|quick(ly)?|easy|easily|user[- ]friendly|nice|modern|robust|flexible|as needed|if possible|etc|appropriate|soon)\b/i);
			if (vague) return `${id} says ${quote(vague[0])}. Two people can read that in two ways.`;
			if (r.check !== false && !own.some((l) => /^Check\s*:\s*\S+(\s+\S+){3,}/i.test(l))) return `${id} has no line "Check: …" that says how to test it.`;
		}
	},
	/** { ops?: [operationId], describe?: words } a valid OpenAPI document; the named operations are described */
	openapi(p, r) {
		const { doc, error } = parseYaml(p.src);
		if (error) return `Line ${error.line ?? 1}: ${error.msg}.`;
		const bad = checkOpenAPI(doc, p.src).find((x) => !x.ok);
		if (bad) return (bad.line ? `Line ${bad.line}: ` : '') + bad.msg;
		for (const id of r.ops || []) {
			const o = operations(doc).find((x) => x.op.operationId === id);
			if (!o) return `The operation ${id} is missing.`;
			const min = r.describe ?? 6;
			if (wordsIn(String(o.op.description ?? '')).length < min) return `${id} needs a description of at least ${min} words.`;
			for (const x of o.params) if (wordsIn(String(x.description ?? '')).length < 4) return `The parameter "${x.name}" of ${id} needs a description that says what it does.`;
			for (const [c, res] of Object.entries(o.op.responses || {})) if (isObj(res) && wordsIn(String(res.description ?? '')).length < 4) return `The response ${c} of ${id} needs a description that says when it happens.`;
		}
	}
};
const VERBS = 'add|allow|answer|ask|build|call|change|check|choose|clear|click|close|compare|copy|correct|count|create|cut|decide|delete|do|download|draw|edit|enter|export|find|fix|follow|give|go|install|keep|leave|link|list|look|make|mark|move|name|note|open|paste|pick|press|print|put|read|record|remove|rename|repeat|replace|restart|restore|review|run|save|say|scroll|search|select|send|set|show|sign|sort|start|stop|switch|take|tell|test|try|turn|type|update|upload|use|wait|write';

/** args: { rules: [{ rule, name, hint, … }], why? } */
export function judgePage(text, rules) {
	const page = readPage(text);
	return rules.map((r) => { const detail = RULES[r.rule](page, r); return { name: r.name, hint: r.hint, pass: !detail, detail: detail || '' }; });
}
