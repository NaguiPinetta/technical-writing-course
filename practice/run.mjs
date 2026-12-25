// Runs the heronbill commands of a guide on a fresh copy of the practice tool, in order, and says what happened.
// Only two kinds of lines run: `node heronbill.mjs …` (never through a shell, and not `serve`), and changes to
// settings.txt that the guide states as NAME=value in a code span or block. Everything else is listed as skipped.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const NAMES = ['REMIND_DAYS', 'REMINDER_DELAY', 'SENDER', 'CURRENCY', 'TODAY'];
export async function runGuide(md) {
	const dir = mkdtempSync(join(tmpdir(), 'heronbill-'));
	cpSync(new URL('heronbill', import.meta.url), dir, { recursive: true, filter: (s) => !/[\\/](data|outbox|heronbill\.log)$/.test(s) });
	const out = [];
	let fence = false, ran = 0;
	const set = (name, value) => {
		const f = join(dir, 'settings.txt');
		const t = readFileSync(f, 'utf8');
		writeFileSync(f, new RegExp(`^${name}=.*$`, 'm').test(t) ? t.replace(new RegExp(`^${name}=.*$`, 'm'), () => `${name}=${value}`) : t + `${name}=${value}\n`);
		out.push({ level: 'ok', text: `settings.txt: ${name}=${value}` });
	};
	for (const line of md.split('\n')) {
		if (/^\s*(```|~~~)/.test(line)) { fence = !fence; continue; }
		const parts = fence ? [line.trim()] : [...line.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
		for (const raw of parts) {
			const p = raw.replace(/^\$\s+/, '');
			const s = p.match(/^([A-Z_]+)\s*=\s*(.*)$/);
			if (s) {
				if (!NAMES.includes(s[1])) continue;
				// "`REMIND_DAYS=0` turns them off" explains a value; only a step or a code block tells the reader to set it.
				if (!fence && s[2] === '0' && !/^\s*\d+[.)]\s/.test(line)) { out.push({ level: 'warn', text: `Mentioned, not set: ${p}` }); continue; }
				set(s[1], s[2]);
				continue;
			}
			if (!/^node\s+heronbill\.mjs\b/.test(p)) { if (fence && /^(node|npm|npx|curl|cd|git|cp|mv|rm|sudo)\s/.test(p)) out.push({ level: 'warn', text: `Skipped, not run: ${p}` }); continue; }
			if (/[|;&<>`$]/.test(p)) { out.push({ level: 'warn', text: `Skipped, one plain command at a time: ${p}` }); continue; }
			const args = (p.match(/"[^"]*"|'[^']*'|\S+/g) || []).slice(2).map((a) => a.replace(/^(["'])(.*)\1$/, '$2'));
			if (args[0] === 'serve') { out.push({ level: 'warn', text: `Skipped, it would keep running: ${p}` }); continue; }
			const r = spawnSync(process.execPath, ['heronbill.mjs', ...args], { cwd: dir, encoding: 'utf8', timeout: 10000 });
			ran++;
			const said = (r.stdout + r.stderr).trim();
			const old = /REMINDER_DELAY is ignored/.test(said);
			out.push({ level: r.status === 0 && !old ? 'ok' : 'error', text: `${p}\n    ${said.split('\n').slice(0, 6).join('\n    ')}` });
		}
	}
	rmSync(dir, { recursive: true, force: true }); // the temporary copy made above
	if (!ran) out.push({ level: 'error', text: 'No command found. Write it in a code block or a code span, starting with: node heronbill.mjs' });
	return out;
}
