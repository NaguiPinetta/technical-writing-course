// A small reader for the YAML that this course uses: maps, lists, block text (| and >), quotes, [a, b], {a: b}, comments.
// Not a full YAML parser. It says so when it meets something it does not know. No dependencies.
class YamlError extends Error { constructor(line, msg) { super(msg); this.line = line; } }
const strip = (s) => { let q = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === q) q = ''; } else if ((c === '"' || c === "'") && (i === 0 || /[\s[{,:]/.test(s[i - 1]))) q = c; else if (c === '#' && (i === 0 || /\s/.test(s[i - 1]))) return s.slice(0, i).trimEnd(); } return s.trimEnd(); };
function split(s) { const out = []; let d = 0, q = '', cur = ''; for (const c of s) { if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'") q = c; else if ('[{'.includes(c)) d++; else if (']}'.includes(c)) d--; if (c === ',' && !d && !q) { out.push(cur); cur = ''; } else cur += c; } if (cur.trim()) out.push(cur); return out.map((x) => x.trim()); }
function scalar(s, n) {
	s = s.trim();
	if (/^\[.*\]$/.test(s)) return split(s.slice(1, -1)).map((x) => scalar(x, n));
	if (/^\{.*\}$/.test(s)) return Object.fromEntries(split(s.slice(1, -1)).map((x) => { const m = x.match(/^("[^"]*"|'[^']*'|[^:]+):\s*(.*)$/); if (!m) throw new YamlError(n, `cannot read "${x}"`); return [String(scalar(m[1], n)), scalar(m[2], n)]; }));
	if (/^".*"$/.test(s)) { try { return JSON.parse(s); } catch { throw new YamlError(n, 'a quoted text is not closed properly'); } }
	if (/^'.*'$/.test(s)) return s.slice(1, -1).replace(/''/g, "'");
	if (/^["']/.test(s)) throw new YamlError(n, 'a quote is opened and not closed');
	if (/^[&*!%@`]/.test(s)) throw new YamlError(n, `"${s[0]}" at the start needs quotes around the text`);
	if (/^(true|false)$/.test(s)) return s === 'true';
	if (/^(null|~|)$/.test(s)) return null;
	if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(s)) return Number(s);
	if (/:\s/.test(s)) throw new YamlError(n, 'a text with ": " in it needs quotes');
	return s;
}
/** @returns {{doc:any}|{error:{msg:string,line?:number}}} */
export function parseYaml(text) {
	const raw = String(text ?? '').replace(/\r/g, '').split('\n');
	if (!raw.some((l) => l.trim())) return { error: { msg: 'The box is empty.' } };
	const L = raw.map((t, i) => ({ t, n: i + 1, ind: t.match(/^ */)[0].length, s: strip(t).trim() }));
	let i = 0;
	const skip = () => { while (i < L.length && (!L[i].s || (L[i].s === '---' && !L[i].ind))) i++; };
	function block(ind, style) {
		const got = []; let base = null;
		while (i < L.length && (!L[i].t.trim() || L[i].ind > ind)) { if (base === null && L[i].t.trim()) base = L[i].ind; got.push(L[i].t.slice(base ?? 0)); i++; }
		while (got.length && !got.at(-1).trim()) got.pop();
		return style[0] === '|' ? got.join('\n') : got.join(' ').replace(/\s+/g, ' ').trim();
	}
	const KEY = /^("[^"]*"|'[^']*'|[^\s"'[{#][^:]*?)\s*:(?:\s+(.*))?$/;
	function value(rest, ind, n) {
		if (rest === undefined || rest === '') { skip(); if (i < L.length && (L[i].ind > ind || (L[i].ind === ind && /^-(\s|$)/.test(L[i].s)))) return node(L[i].ind); return null; }
		if (/^[|>][+-]?$/.test(rest)) return block(ind, rest);
		// a plain text may go on, indented, on the next lines
		if (!/^["'[{]/.test(rest)) while (i < L.length && L[i].s && L[i].ind > ind) { if (KEY.test(L[i].s)) throw new YamlError(L[i].n, 'this line is indented too far, or the line above is not finished'); rest += ' ' + L[i++].s; }
		return scalar(rest, n);
	}
	function node(ind) {
		skip();
		const list = /^-(\s|$)/.test(L[i].s);
		const out = list ? [] : {};
		for (skip(); i < L.length; skip()) {
			const l = L[i];
			if (/^\s*\t/.test(l.t)) throw new YamlError(l.n, 'use spaces, not tabs, at the start of a line');
			if (l.ind < ind) break;
			if (l.ind > ind) throw new YamlError(l.n, 'this line is indented differently from the ones it belongs to');
			if (list !== /^-(\s|$)/.test(l.s)) { if (list) break; throw new YamlError(l.n, 'a list item stands where a key is expected'); }
			if (list) {
				const rest = l.s.slice(1).trim();
				if (KEY.test(rest) && !/^["'[{]/.test(rest)) { const off = l.t.indexOf(rest, l.ind + 1); L[i] = { ...l, t: ' '.repeat(off) + l.t.slice(off), ind: off, s: rest }; out.push(node(off)); }
				else { i++; out.push(value(rest, ind, l.n)); }
			} else {
				const m = l.s.match(KEY);
				if (!m) throw new YamlError(l.n, `expected "name: value", found "${l.s.slice(0, 40)}"`);
				const k = String(scalar(m[1], l.n));
				if (Object.hasOwn(out, k)) throw new YamlError(l.n, `"${k}" is there twice`);
				if (k === '__proto__') throw new YamlError(l.n, 'this name cannot be used');
				i++; out[k] = value(m[2], ind, l.n);
			}
		}
		return out;
	}
	try { skip(); const doc = node(L[i].ind); skip(); if (i < L.length) throw new YamlError(L[i].n, 'this line does not belong to anything above it'); return { doc }; }
	catch (e) { if (e instanceof YamlError) return { error: { msg: e.message, line: e.line } }; throw e; }
}
