// D-054 S3 (QCalc実装2, 12-20): every example of the dictionary of symbols (manual/symbols/dict.json) worked out by the engine of the app
// as the page sends it (core tree.ts and write.ts; the options of the cards of Learn: 20 digits, the angle of the example, no mixed units), and compared with its
// expected answer (checked with mpmath on plan/symbols-d054: 123/123): a number to 14 significant digits, a fraction, true or false.
// Usage: node tests/symbols/dict-examples.mjs <url of the dev server>      exit 1 when an example differs or fails
import { readFileSync } from 'node:fs';
import { parse } from '../../core/src/tree.ts';
import { forEngine } from '../../core/src/write.ts';
const asSent = (t) => { const e = forEngine(parse(t)); return typeof e === 'string' ? e : e.other; };
const BASE = (process.argv[2] || 'http://127.0.0.1:8787/').replace(/\/?$/, '/');
const d = JSON.parse(readFileSync(new URL('../../manual/symbols/dict.json', import.meta.url), 'utf8'));
const ask = (expr, angle) => fetch(BASE + 'engine', { method: 'POST', body: JSON.stringify({ id: 1, cmd: 'calc', expr, opts: { approx: 'approx', precision: 20, angle: angle || 'rad', mixed_units: false } }) }).then((r) => r.json());
const clean = (s) => String(s).replace(/[\s\u2009\u202f\u00a0]/g, '').replace(/−/g, '-');
// the value shown last (after "≈" or "="), as a number when it is one
const value = (res) => { const parts = clean(res).split(/[≈=]/); return parts[parts.length - 1]; };
const same = (got, want) => {
  const w = clean(want), g = value(got), all = clean(got);
  if (w === 'true' || w === 'false') return g === w || g === (w === 'true' ? '1' : '0');
  if (all.split(/[≈=]/).includes(w)) return true; // the exact form (1/12, 385) shown before ≈
  const num = (g.match(/^-?[\d.]+(?:e-?\d+)?/) || [''])[0]; // (the number before a unit: 62.137… mi)
  const a = Number(num), b = Number(eval(w.replace(/\^/g, '**')));
  return isFinite(a) && isFinite(b) && (a === b || Math.abs(a - b) <= 1e-13 * Math.max(1, Math.abs(b)));
};
let n = 0; const bad = [];
for (const [id, s] of Object.entries(d.symbols)) for (const x of s.examples) {
  n++;
  const r = await ask(asSent(x.input), x.angle);
  const err = (r.messages || []).find((m) => m.type === 'error');
  if (!r.ok || err || !same(r.result, x.expect)) bad.push({ id, input: x.input, sent: asSent(x.input), expect: x.expect, got: r.result, err: err && err.text });
}
console.log(JSON.stringify({ examples: n, differ: bad.length }));
for (const b of bad) console.log(JSON.stringify(b));
process.exit(bad.length ? 1 : 0);
