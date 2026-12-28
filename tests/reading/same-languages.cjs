// (2.3.2, SL-1) The same sentence in the ten languages has the same value, or is refused: a root or a sine, a value, a unit, a power, a percent, half, twice and an operation, put together from the tables of
// the words (app/assets/words-*.js; English: a table here), read by the page of each language. ルート9の2倍 was √18 in Japanese and 6 in Korean and Chinese.
// The values are worked out here, in plain numbers (each unit is a number of its own): the reading is compared, not the engine.
//   node tests/reading/same-languages.cjs [ROOT]
'use strict';
const fs = require('node:fs'), path = require('node:path'), R = path.resolve(process.argv.slice(2).find((x) => x[0] !== '-') || path.join(__dirname, '../..')), { pages } = require(path.join(R, 'tests/reading/tree-doors.cjs')), P = pages(R).dot, W = {};
const EN = { ops: 'plus=+|minus=−|times=×|divided by=÷', lead: 'square root of=√(|cube root of=cbrt(|half of=(1/2)×|sine of=sin(|cosine of=cos(', post: 'squared=^2|cubed=^3|percent=%|factorial=!', units: 'degrees=deg|minutes=min|hours=h|meters=m|euros=EUR' };
for (const l of ['es', 'pt-BR', 'fr', 'de', 'it', 'id', 'ja', 'ko', 'zh-TW']) { const g = {}; new Function('window', fs.readFileSync(path.join(R, 'app/assets/words-' + l + '.js'), 'utf8'))(g); W[l] = g.QCALC_WORDS[l]; }
const T = (s) => (s || '').split('|').flatMap((p) => { const i = p.lastIndexOf('='); return p.slice(0, i).split(',').map((x) => [x.trim(), p.slice(i + 1)]); });
const D = {}; for (const l of ['en', ...Object.keys(W)]) { D[l] = {}; for (const k of ['ops', 'lead', 'post', 'units']) for (const [t, c] of T((l === 'en' ? EN : W[l])[k])) (D[l][k + c] = D[l][k + c] || []).push(t); }
const read = (l, t) => { P.core.localwords.useWords(W[l] || null); const j = P.normalizeJa(t).trim(); if (P.formatProblem(j)) return ''; const f = P.engineForm(P.normalizeExpr(j)); return f.error ? '' : f.expr; };
const say = (l, A) => { const s = /^(?:ja|ko|zh-TW)$/.test(l) ? '' : ' ', o = A.map(([k, c]) => (k === 'v' ? c : (D[l][k + c] || [])[0])); return o.includes(undefined) ? '' : o.join(s); };
const gamma = (z) => { if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z)); z -= 1; const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7], t = z + 7.5; return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * c.reduce((a, x, i) => a + (i ? x / (z + i) : x), 0); };
const deg = Math.PI / 180, U = { deg, degrees: deg, m: 3.1, meters: 3.1, min: 60.7, minutes: 60.7, h: 3642.3, hours: 3642.3, EUR: 1.37, euros: 1.37, percent: 0.01, pi: Math.PI, sqrt: Math.sqrt, cbrt: Math.cbrt, sin: Math.sin, cos: Math.cos, fact: (x) => gamma(x + 1) };
/** The value of an expression of the engine; the text itself when it is none of these (a remainder, rem). */
function valueOf(e) {
  let s = e.replace(/€/g, 'EUR').replace(/\^/g, '**').replace(/−/g, '-').replace(/([\w.]+)!/g, 'fact($1)');
  for (let i; (i = s.indexOf(')!')) >= 0;) { let q = 0, j = i; for (; j >= 0; j--) { if (s[j] === ')') q++; if (s[j] === '(' && !--q) break; } while (j > 0 && /\w/.test(s[j - 1])) j--; s = s.slice(0, j) + 'fact(' + s.slice(j, i + 1) + ')' + s.slice(i + 2); }
  try { return new Function(...Object.keys(U), 'return ' + s)(...Object.values(U)).toPrecision(9); } catch (x) { return e; }
}
const bad = [], count = { sentences: 0, read: 0, compared: 0 };
for (const f of ['', '√(', 'cbrt(', '(1/2)×', '2×', 'sin(', 'cos(']) for (const v of ['16', '30', '2.5', '3/4', '2π']) for (const u of ['', 'deg', 'm', 'min', 'h', 'EUR']) for (const p of ['', '^2', '^3', '%', '!', '×(1/2)', '×2']) for (const o of ['', '+', '−', '×', '÷']) for (const tail of o ? [[['v', '3']], [['v', '3'], ['post', '^2']], [['lead', '√('], ['v', '9']]] : [[]]) {
  if (!f && !p && !o) continue;
  if (u === 'm' && /^\^/.test(p)) continue; // (16 meter kuadrat is 16 m², the name of the unit; 16メートルの2乗 is (16 m)²: whole-value.cjs)
  const A = [...(f ? [['lead', f]] : []), ['v', v], ...(u ? [['units', u]] : []), ...(p ? [['post', p]] : []), ...(o ? [['ops', o]] : []), ...tail], by = new Map(); count.sentences++; let n = 0;
  for (const l of Object.keys(D)) { if (l === 'en' && /^(?:sin|cos)/.test(f) && /^\^/.test(p)) continue; /* (sine of 30 squared is sin(30²) in English since 2.3.0; seno de 30 al cuadrado sin²: either is said) */ const t = say(l, A), e = t && read(l, t); if (!e) continue; n++; const x = valueOf(e); if (!by.has(x)) by.set(x, `${l} ${t} → ${e} = ${x}`); }
  count.read += n; if (n > 1) count.compared++; if (by.size > 1) bad.push([...by.values()].join('  ||  '));
}
for (const b of (process.argv.includes('--all') ? bad : bad.slice(0, 30))) console.log('DIFFERENT  ' + b);
console.log(JSON.stringify({ ...count, wrong: bad.length })); process.exit(bad.length || count.compared < 5000 ? 1 : 0);
