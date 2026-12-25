#!/usr/bin/env node
// Heronbill 1.4: keeps the bills of a small workshop and sends payment reminders. The practice tool of the course
// "Technical writing for builders". Invented for the course. It works offline and never sends a real email:
// every email becomes a text file in outbox/. Needs Node 18 or later, no installs.
import { fileURLToPath } from 'node:url';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';

const VERSION = '1.4.0';
const HERE = fileURLToPath(new URL('.', import.meta.url));
const at = (...p) => join(HERE, ...p);
const DATA = at('data', 'bills.json');

class Fail extends Error { constructor(code, message, status = 422, head = {}) { super(message); this.code = code; this.status = status; this.head = head; } }

function settings() {
	const out = { CURRENCY: 'EUR', REMIND_DAYS: '0', SENDER: 'Heronbill', TODAY: '', READ_KEY: '', WRITE_KEY: '' };
	for (const line of existsSync(at('settings.txt')) ? readFileSync(at('settings.txt'), 'utf8').split('\n') : []) {
		const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
		if (m) out[m[1]] = m[2];
	}
	return out;
}
const S = settings();
const today = () => (/^\d{4}-\d\d-\d\d$/.test(S.TODAY) ? S.TODAY : new Date().toISOString().slice(0, 10));
const days = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
const remindDays = () => {
	const n = Number(S.REMIND_DAYS);
	if (!Number.isInteger(n) || n < 0 || n > 30) throw new Fail('E15', 'Bad REMIND_DAYS');
	return n;
};

function load() {
	if (!existsSync(DATA)) { mkdirSync(at('data'), { recursive: true }); writeFileSync(DATA, readFileSync(at('start.json'), 'utf8')); }
	return JSON.parse(readFileSync(DATA, 'utf8'));
}
const save = (db) => writeFileSync(DATA, JSON.stringify(db, null, '\t') + '\n');
const log = (text) => { appendFileSync(at('heronbill.log'), `${today()} ${text}\n`); return text; };

const statusOf = (b) => (b.paid ? 'paid' : days(today(), b.due) < 0 ? 'overdue' : 'open');
const view = (b) => ({ id: b.id, customer: b.customer, amount: b.amount, currency: S.CURRENCY, due: b.due, status: statusOf(b), reminded: b.reminded || null });
const find = (db, id) => { const b = db.bills.find((x) => x.id === id); if (!b) throw new Fail('E21', 'No such bill', 404); return b; };

function add(db, { customer, amount, due }) {
	if (!db.customers.some((c) => c.id === customer)) throw new Fail('E20', 'No such customer');
	const n = Number(amount);
	if (amount === undefined || amount === '' || !Number.isFinite(n) || n <= 0 || Math.round(n * 100) !== +(n * 100).toFixed(6)) throw new Fail('E12', 'Invalid amount');
	if (!/^\d{4}-\d\d-\d\d$/.test(due || '') || Number.isNaN(Date.parse(due)) || new Date(due).toISOString().slice(0, 10) !== due) throw new Fail('E14', 'Invalid date');
	const id = 'B-' + (1 + Math.max(...db.bills.map((b) => +b.id.slice(2))));
	const b = { id, customer, amount: n, due };
	db.bills.push(b);
	return b;
}
function pay(db, id) {
	const b = find(db, id);
	if (b.paid) throw new Fail('E30', 'Already paid', 409);
	b.paid = today();
	return b;
}
/** sends one reminder; returns what happened */
function remindOne(db, b, dry) {
	const c = db.customers.find((x) => x.id === b.customer);
	if (b.paid) throw new Fail('E30', 'Already paid', 409);
	if (b.reminded) throw new Fail('E32', 'Already reminded', 409);
	if (!c.email) throw new Fail('E33', 'No address', 409);
	if (dry) return `${b.id} would remind ${c.name}`;
	mkdirSync(at('outbox'), { recursive: true });
	writeFileSync(at('outbox', `${b.id}.txt`), `To: ${c.email}\nFrom: ${S.SENDER}\nSubject: Bill ${b.id}\n\nHello ${c.name},\n\nYour bill ${b.id} over ${b.amount.toFixed(2)} ${S.CURRENCY} is due on ${b.due}.\n\n${S.SENDER}\n`);
	b.reminded = today();
	return `${b.id} reminded ${c.name}`;
}
function remindAll(db, dry) {
	const n = remindDays();
	const out = [n ? `reminders on, ${n} day${n > 1 ? 's' : ''}` : 'reminders off'];
	if (n) for (const b of db.bills) {
		const left = days(today(), b.due);
		if (b.paid || b.reminded || left < 0 || left > n) continue;
		try { out.push(remindOne(db, b, dry)); } catch (e) { out.push(`${b.id} skipped: ${e.message.toLowerCase()}`); }
	}
	return out;
}

const HELP = `Heronbill ${VERSION}

  bills [--status open|overdue|paid]   list bills
  bill <id>                            show one bill
  add --customer <id> --amount <n> --due <yyyy-mm-dd>
  pay <id>                             mark a bill as paid
  remind [--dry-run]                   send reminders for bills that are due soon
  log                                  show the log
  serve [--port 4180]                  start the API on this computer
  help, version`;

const row = (db, b) => { const v = view(b); return `${v.id}  ${v.status.padEnd(8)} due ${v.due}  ${v.amount.toFixed(2).padStart(8)} ${v.currency}  ${db.customers.find((c) => c.id === b.customer).name}`; };

function cli([cmd = 'help', ...rest]) {
	const flag = (n) => { const i = rest.indexOf('--' + n); return i < 0 ? undefined : rest[i + 1] ?? ''; };
	const db = cmd === 'help' || cmd === 'version' ? null : load();
	if (S.REMINDER_DELAY !== undefined) console.log(log('warning: REMINDER_DELAY is ignored since 1.4, use REMIND_DAYS'));
	switch (cmd) {
		case 'help': case '--help': return HELP;
		case 'version': case '--version': return VERSION;
		case 'bills': {
			const s = flag('status');
			if (s !== undefined && !['open', 'overdue', 'paid'].includes(s)) throw new Fail('E11', 'Bad status');
			return db.bills.filter((b) => !s || statusOf(b) === s).map((b) => row(db, b)).join('\n') || 'nothing';
		}
		case 'bill': return JSON.stringify(view(find(db, rest[0])), null, 2);
		case 'add': { const b = add(db, { customer: flag('customer'), amount: flag('amount'), due: flag('due') }); save(db); return log(`${b.id} added`); }
		case 'pay': { const b = pay(db, rest[0]); save(db); return log(`${b.id} paid`); }
		case 'remind': { const dry = rest.includes('--dry-run'); const out = remindAll(db, dry); if (!dry) { save(db); out.forEach(log); } return out.join('\n'); }
		case 'log': return existsSync(at('heronbill.log')) ? readFileSync(at('heronbill.log'), 'utf8').trim() : 'nothing';
		case 'serve': return serve(Number(flag('port') ?? 4180));
		default: throw new Fail('E01', 'Unknown command');
	}
}

export function serve(port) {
	const hits = [];
	const srv = createServer(async (req, res) => {
		const send = (status, body, head = {}) => { res.writeHead(status, { 'content-type': 'application/json', ...head }); res.end(JSON.stringify(body, null, 2) + '\n'); };
		try {
			const now = Date.now();
			while (hits.length && now - hits[0] > 60000) hits.shift();
			if (hits.length >= 60) return send(429, { error: { code: 'E40', message: 'Slow down' } }, { 'retry-after': String(Math.ceil((60000 - (now - hits[0])) / 1000)) });
			hits.push(now);
			const key = (req.headers.authorization || '').match(/^Bearer +(\S+)$/i)?.[1];
			if (!key || ![S.READ_KEY, S.WRITE_KEY].includes(key)) throw new Fail('E02', 'Bad key', 401, { 'www-authenticate': 'Bearer' });
			const url = new URL(req.url, 'http://localhost');
			const [, v, kind, id, action] = url.pathname.split('/');
			if (v !== 'v1' || kind !== 'bills') throw new Fail('E03', 'Not found', 404);
			const db = load();
			if (req.method === 'GET' && !id) {
				const s = url.searchParams.get('status');
				if (s && !['open', 'overdue', 'paid'].includes(s)) throw new Fail('E11', 'Bad status', 400);
				const limit = Number(url.searchParams.get('limit') ?? 5);
				if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new Fail('E13', 'Bad limit', 400);
				let list = db.bills.filter((b) => !s || statusOf(b) === s);
				const after = url.searchParams.get('after');
				if (after) { const i = list.findIndex((b) => b.id === after); if (i < 0) throw new Fail('E21', 'No such bill', 404); list = list.slice(i + 1); }
				const page = list.slice(0, limit);
				return send(200, { bills: page.map(view), next: list.length > limit ? page.at(-1).id : null });
			}
			if (req.method === 'GET' && id && !action) return send(200, view(find(db, id)));
			if (req.method !== 'POST') throw new Fail('E04', 'Not allowed', 405, { allow: action ? 'POST' : id ? 'GET' : 'GET, POST' });
			if (key !== S.WRITE_KEY) throw new Fail('E05', 'Read only key', 403);
			if (!id) {
				let raw = '';
				for await (const part of req) { raw += part; if (raw.length > 10000) throw new Fail('E10', 'Bad body', 400); }
				let body;
				try { body = JSON.parse(raw); } catch { throw new Fail('E10', 'Bad body', 400); }
				const b = add(db, body || {});
				save(db); log(`${b.id} added`);
				return send(201, view(b), { location: `/v1/bills/${b.id}` });
			}
			if (action === 'payment') { const b = pay(db, id); save(db); log(`${b.id} paid`); return send(200, view(b)); }
			if (action === 'reminder') { const b = find(db, id); log(remindOne(db, b)); save(db); return send(200, view(b)); }
			throw new Fail('E03', 'Not found', 404);
		} catch (e) {
			if (!(e instanceof Fail)) return send(500, { error: { code: 'E99', message: 'Error' } });
			send(e.status, { error: { code: e.code, message: e.message } }, e.head);
		}
	});
	srv.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? 'Error E31: Port in use' : e.message); process.exit(1); });
	// only this computer can reach the API
	srv.listen(port, '127.0.0.1', () => console.log(`listening on http://localhost:${srv.address().port}`));
	return srv;
}

if (process.argv[1] && /heronbill\.mjs$/.test(process.argv[1])) {
	try { const out = cli(process.argv.slice(2)); if (typeof out === 'string') console.log(out); }
	catch (e) { console.error(e instanceof Fail ? `Error ${e.code}: ${e.message}` : e.message); process.exit(1); }
}
