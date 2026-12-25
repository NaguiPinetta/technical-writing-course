// Browser checks. Pure functions: (text, args) -> { ok, messages: [{ level: 'ok'|'warn'|'error', text }] }.
// No network, no model calls.
import { judgePage } from './prose.js';
const res = (messages) => ({ ok: !messages.some((m) => m.level === 'error'), messages });
const err = (text) => ({ level: 'error', text });
const empty = (t) => !t || !t.trim();
const wordCount = (s) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;
const norm = (s) => s.toLowerCase().replace(/[`*_"“”'’.,;!?()]/g, ' ').replace(/\s+/g, ' ').trim();
/** First number in the text: "$1,250.50" -> 1250.5, "62%" -> 62. NaN if there is none. */
export const number = (s) => { const m = s.replace(/(\d),(?=\d{3}\b)/g, '$1').match(/-?\d*\.?\d+/); return m ? Number(m[0]) : NaN; };

/** Lines "Label: answer". args: { fields: [{ label, accept?: [words], value?, tol?, minWords?, hint? }], why? }
 *  accept: the answer contains one of these and none of the other fields' options.
 *  value: the first number in the answer is within tol (default 0) of value. */
export function answers(text, args = {}) {
	const fields = args.fields || [];
	if (empty(text)) return res([err(`Write one line per item, for example "${fields[0]?.label || '1'}: …".`)]);
	const got = {};
	for (const line of text.split('\n')) {
		const m = line.match(/^\s*(?:[-*+]\s+)?([^:=]+?)\s*[:=]\s*(.*)$/);
		if (m) got[norm(m[1])] = m[2].trim();
	}
	const out = [];
	let right = 0;
	const options = [...new Set(fields.flatMap((f) => f.accept || []).map(norm))];
	for (const f of fields) {
		const a = got[norm(f.label)];
		const no = (t) => out.push(err(`"${f.label}": ${t}${f.hint ? ' ' + f.hint : ''}`));
		if (empty(a)) { out.push(err(`No answer for "${f.label}".`)); continue; }
		if (f.accept) {
			const w = ` ${norm(a)} `;
			const mine = f.accept.map(norm);
			// an option inside a longer accepted one ("cache" in "semantic cache") does not count against the answer
			const both = { yes: 'no', no: 'yes' }[mine[0]]; // "yes and no" is not an answer
			const other = options.filter((x) => !mine.includes(x) && w.includes(` ${x} `) && !mine.some((y) => y.includes(x)));
			if (!mine.some((x) => w.includes(` ${x} `)) || other.length || (both && w.includes(` ${both} `))) { no('not quite.'); continue; }
		}
		if (f.value !== undefined) {
			const n = number(a);
			if (Number.isNaN(n)) { no('write a number.'); continue; }
			if (Math.abs(n - f.value) > (f.tol ?? 0) + 1e-9) { no('that number is not right yet.'); continue; }
		}
		if (f.minWords && wordCount(a) < f.minWords) { no(`say a little more (at least ${f.minWords} words).`); continue; }
		right++;
	}
	const all = right === fields.length;
	out.unshift({ level: all ? 'ok' : 'warn', text: `${right} of ${fields.length} right.${all && args.why ? ' ' + args.why : ''}` });
	return res(out);
}

/**
 * A short document with named parts. args: { parts: [{ label, minWords?, re?, not?, hint? }], why? }
 * A part starts with "## Label" or "Label:" on a line of its own (or with its text after the colon).
 */
export function sections(text, args = {}) {
	const parts = args.parts || [];
	if (empty(text)) return res([err(`Fill in the parts: ${parts.map((p) => p.label).join(', ')}.`)]);
	const known = parts.map((p) => norm(p.label));
	const got = {};
	let cur = null;
	for (const line of text.split('\n')) {
		const m = line.match(/^\s*(?:#{1,4}\s*)?([^:]{2,60}?)\s*(?::\s*(.*))?$/);
		const k = m && known.indexOf(norm(m[1]));
		if (m && k >= 0 && (m[2] !== undefined || /^\s*#/.test(line) || norm(line) === known[k])) { cur = known[k]; got[cur] = (got[cur] || '') + ' ' + (m[2] || ''); }
		else if (cur) got[cur] += ' ' + line;
	}
	const out = [];
	let right = 0;
	for (const p of parts) {
		const t = (got[norm(p.label)] || '').replace(/\s+/g, ' ').trim();
		const no = (m) => out.push(err(`"${p.label}": ${m}${p.hint ? ' ' + p.hint : ''}`));
		if (!t) { no('nothing here yet.'); continue; }
		if (p.minWords && wordCount(t) < p.minWords) { no(`say a little more (at least ${p.minWords} words).`); continue; }
		if (p.re && !new RegExp(p.re, 'iu').test(t)) { no('something is missing.'); continue; }
		const bad = p.not && t.match(new RegExp(p.not, 'iu'));
		if (bad) { no(`"${bad[0]}" is too vague to check.`); continue; }
		right++;
	}
	const all = right === parts.length;
	out.unshift({ level: all ? 'ok' : 'warn', text: `${right} of ${parts.length} parts are ready.${all && args.why ? ' ' + args.why : ''}` });
	return res(out);
}

/** A whole page. args: { rules: [...], why? }; the rules are in prose.js. */
export function page(text, args = {}) {
	if (empty(text)) return res([err('The box is empty.')]);
	const got = judgePage(text, args.rules || []);
	const right = got.filter((r) => r.pass).length;
	const all = right === got.length;
	return res([{ level: all ? 'ok' : 'warn', text: `${right} of ${got.length} points pass.${all && args.why ? ' ' + args.why : ''}` }, ...got.map((r) => (r.pass ? { level: 'ok', text: r.name } : err(`${r.name}: ${r.detail} ${r.hint}`)))]);
}

export const VALIDATORS = { answers, sections, page };
