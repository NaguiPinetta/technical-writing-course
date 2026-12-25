// OpenAPI structure checks (3.0, 3.1 and 3.2): the mistakes that break tools, in plain words.
// Not a full validator: it covers what a learner's contract usually gets wrong.
const ok = (msg) => ({ ok: true, msg });
const fail = (msg, line) => (line ? { ok: false, msg, line } : { ok: false, msg });
export const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
/** 1-based line of the first line containing `needle`, or undefined. */
export function lineOf(text, needle) {
	if (!text || !needle) return undefined;
	const i = String(text).split('\n').findIndex((l) => l.includes(needle));
	return i >= 0 ? i + 1 : undefined;
}

export const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace', 'query'];

/** Resolve a local "#/a/b" reference; returns undefined when it does not resolve. */
export function deref(doc, v, seen = new Set()) {
	while (isObj(v) && typeof v.$ref === 'string') {
		if (seen.has(v.$ref) || !v.$ref.startsWith('#/')) return undefined;
		seen.add(v.$ref);
		let cur = doc;
		for (const raw of v.$ref.slice(2).split('/')) {
			const k = raw.replace(/~1/g, '/').replace(/~0/g, '~');
			cur = isObj(cur) || Array.isArray(cur) ? cur[k] : undefined;
		}
		v = cur;
	}
	return v;
}

/** Every operation as { path, method, op, params } with path-level parameters merged in. */
export function operations(doc) {
	const out = [];
	for (const [path, item0] of Object.entries(isObj(doc?.paths) ? doc.paths : {})) {
		const item = deref(doc, item0);
		if (!isObj(item)) continue;
		const shared = Array.isArray(item.parameters) ? item.parameters : [];
		for (const method of METHODS) {
			const op = item[method];
			if (!isObj(op)) continue;
			const own = Array.isArray(op.parameters) ? op.parameters : [];
			const params = [...shared, ...own].map((p) => deref(doc, p)).filter(isObj);
			out.push({ path, method, op, params });
		}
	}
	return out;
}

function walkRefs(v, at, out) {
	if (Array.isArray(v)) v.forEach((x, i) => walkRefs(x, `${at}/${i}`, out));
	else if (isObj(v)) for (const [k, x] of Object.entries(v)) {
		if (k === '$ref' && typeof x === 'string') out.push({ ref: x, at });
		else walkRefs(x, `${at}/${k}`, out);
	}
}

/**
 * @param {any} doc parsed document
 * @param {string} text the source, for line numbers
 * @returns {{ok:boolean,msg:string,line?:number}[]}
 */
export function checkOpenAPI(doc, text = '') {
	const r = [];
	if (!isObj(doc)) return [fail('The top level must be a mapping (keys and values), starting with "openapi:".')];
	if (doc.swagger) return [fail('This is a Swagger 2.0 document. Write OpenAPI 3.1: start with "openapi: 3.1.0".', lineOf(text, 'swagger'))];
	const v = String(doc.openapi ?? '');
	if (!doc.openapi) r.push(fail('Missing "openapi" at the top, for example "openapi: 3.1.0".'));
	else if (typeof doc.openapi !== 'string') r.push(fail('"openapi" must be a string. In YAML, quote it or write it in full, for example "openapi: 3.1.0".', lineOf(text, 'openapi')));
	else if (!/^3\.[0-2]\.\d+$/.test(v)) r.push(fail(`"openapi: ${v}" is not a version this course uses. Write 3.1.0.`, lineOf(text, 'openapi')));

	if (!isObj(doc.info)) r.push(fail('Missing "info" with a title and a version.'));
	else {
		if (typeof doc.info.title !== 'string' || !doc.info.title.trim()) r.push(fail('"info.title" is missing.', lineOf(text, 'info:')));
		if (doc.info.version == null || doc.info.version === '') r.push(fail('"info.version" is missing. It is the version of your contract, for example "1.0.0".', lineOf(text, 'info:')));
		else if (typeof doc.info.version !== 'string') r.push(fail('"info.version" must be a string: quote it, for example "1.0".', lineOf(text, 'version:')));
	}

	if (!isObj(doc.paths)) r.push(fail('Missing "paths". Each key is a path such as /v1/documents.'));

	// $refs
	const refs = [];
	walkRefs(doc, '#', refs);
	for (const { ref } of refs) {
		if (!ref.startsWith('#/')) r.push(fail(`"$ref: ${ref}" points outside this document. This checker only follows refs that start with "#/".`, lineOf(text, ref)));
		else if (deref(doc, { $ref: ref }) === undefined) r.push(fail(`"$ref: ${ref}" points to nothing. Check the spelling and that the target exists under components.`, lineOf(text, ref)));
	}

	const schemes = isObj(doc.components?.securitySchemes) ? doc.components.securitySchemes : {};
	const checkSecurity = (sec, where) => {
		if (sec == null) return;
		if (!Array.isArray(sec)) return r.push(fail(`"security" in ${where} must be a list, for example "- bearerAuth: []".`));
		for (const req of sec) for (const name of Object.keys(isObj(req) ? req : {}))
			if (!schemes[name]) r.push(fail(`${where} uses security scheme "${name}", which is not defined under components.securitySchemes.`, lineOf(text, name)));
	};
	checkSecurity(doc.security, 'the top level');

	const ids = new Map();
	for (const [path] of Object.entries(isObj(doc.paths) ? doc.paths : {}))
		if (!path.startsWith('/')) r.push(fail(`Path "${path}" must start with "/".`, lineOf(text, path)));

	for (const { path, method, op, params } of operations(doc)) {
		const where = `${method.toUpperCase()} ${path}`;
		const line = lineOf(text, path + ':');
		if (op.operationId) {
			if (ids.has(op.operationId)) r.push(fail(`operationId "${op.operationId}" is used twice (${ids.get(op.operationId)} and ${where}). Each must be unique.`, lineOf(text, op.operationId)));
			ids.set(op.operationId, where);
		}
		for (const p of params) {
			if (!p.name || !p.in) r.push(fail(`${where}: every parameter needs "name" and "in".`, line));
			else if (!['query', 'header', 'path', 'cookie'].includes(p.in)) r.push(fail(`${where}: parameter "${p.name}" has in: ${p.in}. Use query, header, path or cookie. A body goes in requestBody.`, lineOf(text, `in: ${p.in}`)));
			else if (p.in === 'path' && p.required !== true) r.push(fail(`${where}: path parameter "${p.name}" needs "required: true".`, lineOf(text, `name: ${p.name}`)));
		}
		for (const name of [...path.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]))
			if (!params.some((p) => p.in === 'path' && p.name === name)) r.push(fail(`${where}: the path has {${name}} but no parameter with "name: ${name}" and "in: path".`, line));
		for (const p of params.filter((p) => p.in === 'path'))
			if (!path.includes(`{${p.name}}`)) r.push(fail(`${where}: path parameter "${p.name}" is declared but {${p.name}} is not in the path.`, line));
		if (op.requestBody) {
			const rb = deref(doc, op.requestBody);
			if (!isObj(rb?.content) || !Object.keys(rb.content).length) r.push(fail(`${where}: requestBody needs "content" with at least one media type, such as application/json.`, line));
			if (['get', 'head', 'delete'].includes(method)) r.push(fail(`${where}: a ${method.toUpperCase()} request should not have a body. Use query parameters instead.`, line));
		}
		if (!isObj(op.responses) || !Object.keys(op.responses).length) {
			r.push(fail(`${where}: missing "responses". Every operation lists at least one response.`, line));
			continue;
		}
		for (const [code, res0] of Object.entries(op.responses)) {
			if (!/^([1-5]\d\d|[1-5]XX|default)$/.test(code)) r.push(fail(`${where}: "${code}" is not a status code. Use three digits such as 200, a range such as 4XX, or default.`, lineOf(text, code)));
			const res = deref(doc, res0);
			if (isObj(res) && !res.description && !String(v).startsWith('3.2')) r.push(fail(`${where}: response ${code} needs a "description".`, line));
		}
		checkSecurity(op.security, where);
	}

	if (!r.length) {
		const n = operations(doc).length;
		r.push(ok(`Valid OpenAPI ${v || ''} document: ${Object.keys(doc.paths || {}).length} paths, ${n} operations.`.replace('  ', ' ')));
	}
	return r;
}
