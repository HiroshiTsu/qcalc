// (2.3.1, full test 51974272863, BA05) Every function that takes values after a comma without brackets, gcd 12, 18, in the textbook input: \gcd 12,18 is what the field makes of the same line, or neither
// is read. Until then the gate of the textbook input (core/src/evidence.ts) stopped all of them, and \gcd 12+6,18 was the list of gcd(12) + 6 and 18, 18 in the field.
//   node tests/reading/bare-tex.cjs        Exit code 0: the same in both.
'use strict';
const path = require('node:path'), { pages } = require('./tree-doors.cjs');
const P = pages(path.join(__dirname, '../..')).dot, F = P.core.functions, T = P.core.tree, W = P.core.write, E = P.core.evidence;
// (their values are digits, dates or things, or none: the field reads 12 in another way)
const OTHERS = /^(?:base|bin|oct|dec|hex|bcd|bijective|float|latex|atom|planet|rand|randnorm|raid|weekday|add|times)$/;
const FORMS = [['@ 12, 18', '@ 12,18'], ['@ 12 + 6, 18', '@ 12+6,18'], ['@ 12, 18 + 1', '@ 12,18+1'], ['2 @ 12, 18', '2@ 12,18'], ['(@ 12, 18) × 3', '\\left(@ 12,18\\right)\\cdot 3'], ['[@ 12, 18]', '\\left[@ 12,18\\right]'], ['@ 12, 18, 6', '@ 12,18,6'], ['@ 12, 18 + 1, 6', '@ 12,18+1,6'],
  ['sin @ 12, 18', '\\sin @ 12,18'], ['@ -12, 18', '@ -12,18'], ['@ 12, -18', '@ 12,-18'], ['@(12, 18)', '@\\left(12,18\\right)'], ['1 + @ 12 / 2, 18', '1+@ 12/2,18']];
const text = (t) => { const n = T.parse(t); if (n.k === 'refused' || n.k === 'other') return ''; const e = W.forEngine(n); return typeof e === 'string' ? e.replace(/\s/g, '') : ''; };
let n = 0, read = 0, asked = 0; const bad = [];
for (const f of Array.from(new Set(F.BARE_NAMES.concat(F.CALL_NAMES, F.OTHER_NAMES))).sort()) {
  if (!F.takingOf(f) || F.TEXT_NAMES.includes(f) || F.isOfExpression(f) || F.INFIX_NAMES.includes(f) || OTHERS.test(f)) continue; // (texts, expressions with their variable, signs that are functions too: other tests)
  for (const [field, tex] of FORMS) {
    if (f === 'min' && /^(?:2|\[)/.test(field)) continue; // (2 min and [min 12]: minutes in the field, \min is none)
    const a = text(field.replace('@', f)), l = tex.replace('@', '\\operatorname{' + f + '}'); let b = '', why = '';
    try { const m = P.core.typed.typedText(P.core.texread.readTeX(l)), g = E.ofTeX(l, m, false); if (P.core.gate.isStop(g)) why = 'stopped: ' + g.what; else b = text(m); } catch (e) { why = e.message; }
    n++;
    // (what the field asks about, gcd 12, 18 + 1, 6, is read here as it is drawn: the values with their brackets come into the field)
    if (a && a === b) read++; else if (!a) asked++; else bad.push([l, a || 'not read in the field', b || why].join('   '));
  }
}
for (const b of bad.slice(0, 60)) console.log('DIFFERENT  ' + b);
console.log(JSON.stringify({ asked: n, same: read, fieldAsks: asked, different: bad.length }));
process.exit(bad.length || read < 500 ? 1 : 0);
