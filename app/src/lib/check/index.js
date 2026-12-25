// The checks component: the exercises of every module (modules/mNN.js) and the cards the app shows. Nothing needs a DOM.
import * as m00 from './modules/m00.js';
import * as m01 from './modules/m01.js';
import * as m02 from './modules/m02.js';
import * as m03 from './modules/m03.js';
import * as m04 from './modules/m04.js';
import * as m05 from './modules/m05.js';
import * as m06 from './modules/m06.js';
import * as m07 from './modules/m07.js';
import * as m08 from './modules/m08.js';
import * as m09 from './modules/m09.js';
import * as m10 from './modules/m10.js';
import * as m11 from './modules/m11.js';
import * as m12 from './modules/m12.js';
import * as m13 from './modules/m13.js';
import * as m14 from './modules/m14.js';
import * as m15 from './modules/m15.js';
import * as m16 from './modules/m16.js';
import * as m17 from './modules/m17.js';
import * as m18 from './modules/m18.js';

const MODULES = [m00, m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14, m15, m16, m17, m18];

/** lesson id ("1.1") -> exercise: kind 'answers' or 'sections' (fields) or 'page' (rules, start, sample) */
export const LESSONS = Object.assign({}, ...MODULES.map((m) => m.lessons));

function card(id, l) {
	const args = l.kind === 'page' ? { rules: l.rules, why: l.why } : l.kind === 'answers' ? { fields: l.fields, why: l.why } : { parts: l.fields, why: l.why };
	return { k: 'input', id, title: 'Check: ' + l.title, prompt: l.prompt, validator: l.kind, args, start: l.start || '', source: l.source, sample: l.sample };
}

/** lesson page (course path without .md) -> its check cards; the app places them after "Try it" */
export const CARDS = Object.fromEntries(MODULES.flatMap((m) => Object.entries(m.lessons).map(([id, l]) => [`modules/${m.dir}/${id.replace('.', '-')}-${l.slug}`, [card(id, l)]])));
