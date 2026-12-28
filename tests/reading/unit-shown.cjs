// The unit an answer is shown in (2.3.2, US-1; core/src/answerunit.ts). The value was right and the unit was another one than was typed, or one that nobody uses: 500 kcal 500000 cal_th, 1200 W × 3 h 12.96 MJ,
// 30 cm × 20 cm × 10 cm 6000000 mm³, 25円/kWh 38.9 €/GJ. As the page asks (the engine, then once more with "to" the unit of answerUnit):
//   every unit of the engine's list, with every prefix where it has them, 5 u and 5 u × 3: the value is that of the engine's base units; 5 u × 3 is in the unit that was typed or the same with another prefix
//   (OTHER: the ones that are not, each with its reason); what is shown is typed again and is the same value (NOT_AGAIN)
//   the everyday sums of unit-shown.tsv (text, answer; read by eye): the answer is that one
//   node tests/reading/unit-shown.cjs [ROOT] [--said]
'use strict';
const fs = require('node:fs'), path = require('node:path'), args = process.argv.slice(2).filter((x) => x[0] !== '-'), ROOT = path.resolve(args[0] || path.join(__dirname, '../..')), SAID = process.argv.includes('--said');
const { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS } = require('./engine.cjs');
const PRE = ['p', 'n', 'μ', 'm', 'c', 'd', 'h', 'k', 'M', 'G', 'T'], SI = /^(?:m|g|s|A|K|mol|cd|L|J|W|V|N|Pa|Hz|C|F|Ω|ohm|S|T|Wb|H|B|bit|bps|cal|eV|Wh|Ah|VA|bar|t|Bq|Gy|Sv|Ci|lm|lx|rad|kat|dyn|erg|P|St|pc|M|b|R|rem|Rd)$/;
// (5 u × 3 in another unit, and why)
const OTHER = [[/^(?:in|in_US|pouce|oz_t|gi_UK|pt_UK|qt_UK|gal_UK)$/, 'mixed units: 1 ft + 3 in'], [/^[kMGT]s$/, 'a long time in days and hours'], [/^dBm$|^dBW$/, 'three times a level is worked out in watts'], [/^(?:J\/m³|N\/C|V\/C|eV\/c²?|eV\/k_B|ℏ\/eV|ℏ⋅c\/eV|gee\/s)$/, 'a unit of its own name, or one of physics made of constants'],
  [/^acre⋅ft/, 'not two units that stand together'], [/^(?:mrd|Mrd)$/, 'a number'], [/^G[rR]d$/, 'drachmas'], [/^L\/km$/, 'L / (100 km)']];
const cut = (z) => [z, z.replace(/s$/, ''), z.replace(/^(?:kilo|mega|giga|tera|peta|milli|micro|nano|pico|centi|deci|hecto|[pnμmcdhkMGTP])/, ''), z.replace(/^(?:[pnμmcdhkMGTP])/, '').replace(/s$/, '')].filter(Boolean);
const NAMES = new Map(Object.entries({ micron: 'μm', angstrom: 'Å', deg: '°', '°²': 'deg²', solar_radius: 'R_☉', solar_mass: 'M_☉', solar_luminosity: 'L_☉', m_eunit: 'm_e', e_unit: 'e', oC: '°C', oF: '°F', oR: '°R', ma: 'mA', db: 'dB', hbar: 'ℏ', planck_unit: 'ℏ', k_Bunit: 'k_B', c_unit: 'c', mWC: 'mH₂O', inWC: 'inH₂O', l_N: 'ƛ_unit', abohm: 'abΩ', nautical_mile: 'nmi', day: 'd', kWh: 'kW·h', statohm: 'statΩ' }));
const same = (x, v) => { const n = (z) => z.replace(/µ/g, 'μ').replace(/ohm/, 'Ω').replace(/⋅/g, '·').replace(/s(?=\/)/, '').replace(/\^(\d)/g, (_, d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]), letters = (z) => Array.from(z.replace(/[()\s]/g, '')).sort().join(''), a = cut(n(NAMES.get(x) || x)), b = cut(n(v)); return a.some((p) => b.includes(p)) || letters(n(x)) === letters(n(v)); };
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.log('no engine here: skipped'); process.exit(process.env.CI ? 1 : 0); }
  const P = pageVm(path.join(ROOT, 'app/assets'), 'ja-JP', 'dot', 'en', [], 'window.qa = { normalizeExpr, engineForm, formatProblem, core: QalcCore };'), E = new Engine(at), bad = [], sum = { units: 0, asked: 0, sums: 0 };
  await E.send({ cmd: 'init' });
  const calc = async (e, o) => { const r = await E.ask({ cmd: 'calc', expr: e, opts: Object.assign({}, OPTS, { approx: 'auto', precision: 15 }, o), store: false, timeout: 5000, max_chars: 300 }); return r && r.ok ? String(r.result) : null; };
  const tree = (t) => P.core.tree.parse(t), last = (r) => r.split(/ [=≈] /).pop();
  // as quantityGate of the page: the answer, and once more in the unit that is wanted
  const shown = async (t) => {
    if (P.formatProblem(t)) return null;
    const f = P.engineForm(P.normalizeExpr(t)); if (f.error) return null;
    let r = await calc(f.expr); if (r === null) return null;
    const u = / to /.test(f.expr) ? '' : P.core.answerunit.answerUnit(tree(P.normalizeExpr(t)), tree(last(r)), () => null, 'JPY');
    if (u) { const w = await calc(f.expr + ' to ' + u); if (w === null) bad.push(t + '  cannot be shown in ' + u); else r = w; }
    return last(P.core.answerunit.unitNames(r, P.normalizeExpr(t)));
  };
  const base = async (t) => { const f = P.formatProblem(t) ? { error: 1 } : P.engineForm(P.normalizeExpr(t)), r = f.error ? null : await calc(f.expr, { units: 'base', mixed_units: false, approx: 'approximate' }), m = r && /^([−-]?[\d.]+(?:E[−+-]?\d+)?) ?(.*)$/.exec(last(r)); return m ? [Number(m[1].replace(/−/g, '-')), m[2]] : [r, '']; };
  const near = (a, b) => (typeof a[0] === 'number' && typeof b[0] === 'number' ? a[1] === b[1] && Math.abs(a[0] - b[0]) <= 1e-9 * Math.abs(b[0]) : a[0] === b[0]);
  const list = [], cat = await E.ask({ cmd: 'catalog', kind: 'units' });
  for (const u of cat.items || cat.result || []) { const n = u.abbr || u.name; if (u.currency || u.category === 'Currency' || !n) continue; for (const x of [n].concat(SI.test(n) ? PRE.map((p) => p + n) : [])) if (!list.includes(x) && !P.formatProblem('5 ' + x)) list.push(x); }
  // (the units that the words of the ten languages stand for: Quadratmeter, km por hora, 坪, 時間)
  for (const f of fs.readdirSync(path.join(ROOT, 'app/assets')).filter((x) => /^words-.*\.js$/.test(x))) {
    const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'))(w); const L = Object.values(w.QCALC_WORDS || {})[0];
    for (const p of ((L && L.units) || '').split('|')) { const x = p.slice(p.lastIndexOf('=') + 1).trim(); if (x && !list.includes(x) && !P.formatProblem('5 ' + x) && !/^[A-Z]{3}$|^dozen$|^%|^ans$/.test(x)) { list.push(x); sum.words = (sum.words || 0) + 1; } }
  }
  if (list.length < 700) bad.push('only ' + list.length + ' units');
  for (const x of list) {
    sum.units++;
    for (const t of ['5 ' + x, '5 ' + x + ' × 3']) {
      const s = await shown(t); sum.asked++; if (s === null) { bad.push(t + '  no answer'); continue; }
      const v = await base(t), w = await base(s);
      if (!near(v, w) && !/^G[rR]d$/.test(x)) bad.push(t + '  ' + s + '  is typed again as ' + w.join(' ') + ', not ' + v.join(' '));
      const un = s.replace(/^[\d.,E−×-]+ ?/, '');
      if (t.endsWith('× 3') && un && !same(x, un) && !OTHER.some(([re]) => re.test(x))) bad.push(t + '  ' + s + '  is another unit');
      if (SAID) console.log(t + '\t' + s);
    }
  }
  for (const l of fs.readFileSync(path.join(__dirname, 'unit-shown.tsv'), 'utf8').split('\n').filter(Boolean)) { const [t, want] = l.split('\t'), s = await shown(t); sum.sums++; if (s !== last(want)) bad.push(t + '  ' + s + '  is not ' + want); }
  for (const b of bad.slice(0, 80)) console.log('WRONG  ' + b);
  console.log(JSON.stringify(Object.assign(sum, { wrong: bad.length }))); E.p.kill(); process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran ' + String(e && e.stack).slice(0, 400)); process.exit(1); });
