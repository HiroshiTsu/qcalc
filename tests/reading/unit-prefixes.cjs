// Every name of a unit with every prefix, typed after a number, read by the engine alone and as the page sends it (2.2.1, NG-124, NG-403 to NG-406, D-146): it is worth
// 10^n (or 2^n) of the unit's own name. "3 aC" was 30 C, "2 picoseconds" 2π/sin(…), "2 micronewton" micron × e × …. The names are those of core/src/units.ts (made from the
// engine's data) and the one-letter ones; a short prefix goes with a short name, a long one with a long one.
//   node tests/reading/unit-prefixes.cjs [--every n]     n: each name with every n-th prefix, another one for each name (all: some 24,000 words)
// Exit code 1: a word read as anything else that is not in WHOLE, or an entry of WHOLE that is read as the prefix and the unit now.
'use strict';
const { eachOf } = require('../lib/part.cjs');
const path = require('node:path');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), at0 = process.argv.indexOf('--every'), EVERY = at0 > 0 ? Number(process.argv[at0 + 1]) : 1;
// the rule: a whole word that is a name goes before a prefix and a unit. Words that are both, and what they are; a name has its usual meaning, a short one of a currency too (100 php)
// (2.3.1, D-184: not taken for a unit with its prefix, as they are words, pin, fin, kin, Gift, Kid; and Mb, which is asked: 5 MB or 5 Mbit?)
const WORDS = (p, n) => (n === 'in' && /^[a-tv-z]$/.test(p)) || (/^.i$/.test(p) && !/^[A-Zb]$/.test(n)) || (/^[A-Z]$/.test(p) && n === 'iwg') || /^(?:EL|TL|db|rb|qm|hs|Mb|Gb|kb|Cm|mb|ct|mtr|Rs|[Mm]rd)$/.test(p + n); // (EL: tablespoons, TL: asked, db: dB, rb: thousands, qm: m², hs: hours, Rs: rupees, each said; mb: mbar or MB, ct: carat or cent, asked; mtr is the metre, Mrd a milliard)
const WHOLE = new Set(('Pa PS Rd cd ch cmil cmils dB da dd ft ha kmph kph min mph nmi ph pt rd yd au RU kcmil ' // (units: the pascal is no peta-are)
  + 'qt ' // (a quart, as people write it, not 10^-30 tonnes, NG-542)
  + 'doz ppt no ' // (dozen, 10^-12, false)
  + 'Min MiN add ramp Ramp foR coR doF Tau ' // (functions and τ, whatever their case; the page says that add and ramp want brackets)
  + 'Mph Gph MiL Mil fOe KiBi GiBi aU mRU MRU MiB GiB ' // (a name that has no case: mph, mil, foe, KiB)
  + 'kyd Gyd Grd GRd khr myr GiP TRy php Php Ppt').split(/\s+/)); // (currencies: KYD, KHR, MYR, PHP …)
// (words the page gives the engine under another name, as people write them: NG-542, the engine alone reads qt as quectotonnes)
// (2.3.1, U-10, D-184) a prefix before a unit that nobody writes with one (kmi, hmin, µau, Qbbl): stopped, with the word; until then 2 mch was 40 mm and Pin 5 peta-inches, whatever was meant
const NO_PREFIX = /^(?:da|[a-zA-Zµμ])(?:au|bbl|bu|ch|ct|dr|ft|fur|gal|gi|in|lb|li|mi|min|oz|pt|qt|rad|rd|rev|tr|wk|yd|d|h|th|t|a|u)$/;
const NAMED = { qt: 'liq_qt' };
const E10 = { quecto: -30, ronto: -27, yocto: -24, zepto: -21, atto: -18, femto: -15, pico: -12, nano: -9, micro: -6, milli: -3, centi: -2, deci: -1, deca: 1, hecto: 2, kilo: 3, mega: 6, giga: 9, tera: 12, peta: 15, exa: 18, zetta: 21, yotta: 24, ronna: 27, quetta: 30 };
const E2 = ['kibi', 'mebi', 'gibi', 'tebi', 'pebi', 'exbi', 'zebi', 'yobi', 'robi', 'quebi'];
const OF = { q: 'quecto', r: 'ronto', y: 'yocto', z: 'zepto', a: 'atto', f: 'femto', p: 'pico', n: 'nano', 'μ': 'micro', 'µ': 'micro', u: 'micro', m: 'milli', c: 'centi', d: 'deci', da: 'deca', h: 'hecto', k: 'kilo', M: 'mega', G: 'giga', T: 'tera', P: 'peta', E: 'exa', Z: 'zetta', Y: 'yotta', R: 'ronna', Q: 'quetta' };
const factor = (p) => { const l = OF[p] || (/^[A-Z]i$/.test(p) ? E2.find((e) => e[0] === p[0].toLowerCase()) : p); return E2.includes(l) ? '2^' + 10 * (E2.indexOf(l) + 1) : '10^(' + E10[l] + ')'; };
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const P = pages(ROOT).dot, E = new Engine(at), U = await import('../../core/src/units.ts'), seen = new Map();
  await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
  const O = Object.assign({}, OPTS, { units: 'base' });
  const ask = async (expr) => { if (!seen.has(expr)) { const r = await E.ask({ cmd: 'calc', expr, opts: O, store: false, timeout: 3000, max_chars: 200 }); seen.set(expr, r && r.ok ? String(r.result) : ''); } return seen.get(expr); };
  // (dB, dBm, dBW: a level, 2 kdBm is no 1000 times 2 dBm)
  const words = [], add = (prefixes, names) => { for (const n of names) { if (/^dB/.test(n)) continue; prefixes.forEach((p) => { if (eachOf(p + n, EVERY) && !WORDS(p, n)) words.push([p + n, factor(p), n]); }); } };
  add(U.SHORT_PREFIXES, [...U.SHORT, 'A', 'B', 'C', 'F', 'H', 'J', 'K', 'L', 'N', 'S', 'T', 'V', 'W', 'b', 'g', 'm', 's', 't']);
  add(U.LONG_PREFIXES, [...U.LONG]);
  let compared = 0, bad = 0, whole = 0, stopped = 0;
  for (const [w, f, n] of words) {
    const want = await ask('2*' + f + '*(1*' + n + ')'), engine = await ask('2*' + w);
    if (!want) continue;
    const t = P.normalizeJa('2 ' + w), g = P.formatProblem(t) ? { error: 'refused' } : P.engineForm(P.normalizeExpr(t)), page = g.error ? g.error : await ask(g.expr);
    compared++;
    if (g.error && g.error === 'refused' && NO_PREFIX.test(w)) { stopped++; continue; }
    if (NAMED[w]) { whole++; if (page !== await ask('2*' + NAMED[w])) { bad++; console.log('NAMED   2 ' + w + ' → ' + (g.error || g.expr) + ' = ' + page); } continue; }
    if (WHOLE.has(w)) { whole++; if (engine === want && !/^(?:Pa|cd|da|ha|dB|MiB|GiB)$/.test(w)) { bad++; console.log('WHOLE   ' + w + ' is read as the prefix and the unit: take it out of WHOLE'); } if (page !== engine && !/^(?:add|ramp|Ramp|Min)$/.test(w)) /* (2 Min is 2 min, the engine's function min() otherwise) */ { bad++; console.log('PAGE    2 ' + w + ' → ' + (g.error || g.expr) + ' = ' + page + ', the engine: ' + engine); } continue; }
    for (const [who, v] of [['ENGINE', engine], ['PAGE', page]]) if (v !== want) { bad++; if (bad < 60) console.log(who.padEnd(7), '2 ' + w + ' = ' + v.slice(0, 70) + (who === 'PAGE' ? '  (' + (g.expr || '') + ')' : '') + '   not ' + want.slice(0, 50)); }
  }
  E.p.kill(); console.log(JSON.stringify({ compared, wrong: bad, whole, stopped }));
  process.exit(bad || compared * EVERY < 15000 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
