// (2.6.0, D-274) The kinds of boxes (app/assets/qc-kinds.js) and the boxes that name them.
//   BT01 every kind named in the page and the tools (data-bk, keys: '…', bk: '…') is in the table, and every kind of the table is named by a box
//   BT02 each kind for 10 languages and the three number formats: no key twice, two places beside 0, no digit among the signs, its keyboard of the phone known
//   BT03 what a key types: the decimal sign and the thousands of the number format; a word after a number goes behind it
//   BT04 no key that the boxes of a kind do not read: each sign after a figure, with the policy of those boxes
// Run: node tests/refactor/box-kinds.cjs
'use strict';
const fs = require('fs'), path = require('path');
const { treeOf } = require('../lib/tree.cjs'), root = treeOf().root, A = path.join(root, 'app/assets'), P = path.join(root, 'page/app');
let bad = 0; const check = (id, name, ok, d) => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok && d === undefined ? '' : '  | ' + JSON.stringify(d).slice(0, 600))); };
const window = {}; new Function('window', fs.readFileSync(path.join(A, 'qc-kinds.js'), 'utf8'))(window);
const K = window.QC.kinds, files = fs.readdirSync(P).filter((f) => f.endsWith('.js')).map((f) => path.join(P, f)).concat(fs.readdirSync(A).filter((f) => f.endsWith('.js') && !/^(?:app(?:-\d)?|qalc-.*|i18n-.*|qc-kinds|qc-keys|qc-fold|licenses)\.js$/.test(f)).map((f) => path.join(A, f)));
const used = new Map(), lost = [];
for (const f of files) fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => { for (const m of (/^\s*\/\* kinds \*\//.test(line) ? line.replace(/[?:] '/g, " bk: '") : line).matchAll(/(?:\bkeys: |\bbk: |'data-bk': |dataset\.bk = (?:f\.bk \|\| )?)'([a-z0-9]+)'/g)) { used.set(m[1], (used.get(m[1]) || 0) + 1); if (!K.is(m[1])) lost.push(path.basename(f) + ':' + (i + 1) + ' ' + m[1]); } });
const idle = Object.keys(K.KINDS).filter((k) => !used.has(k));
check('BT01', 'the kinds named are in the table, and those of the table are used', !lost.length && !idle.length && used.size > 2, { lost, idle, used: Object.fromEntries(used) });
const wrong = [], F = [['.', ','], [',', '.'], [',', '\u202f']];
for (const name of Object.keys(K.KINDS)) for (const lang of ['ja', 'en', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW']) for (const [dec, group] of F) for (const tag of ['INPUT', 'TEXTAREA']) {
  const k = K.of({ dataset: { bk: name }, tagName: tag }, { lang, ja: lang === 'ja', cur: lang === 'ja' ? 'JPY' : 'EUR', dec, group }), all = k.signs.concat(k.low);
  if (new Set(all).size !== all.length || (k.low.length !== 2 && all.length > 1 && !K.KINDS[name].calc && !K.KINDS[name].whole) || all.some((t) => /^\d$/.test(t)) || !/^(?:decimal|numeric|email|url|text)$/.test(K.KINDS[name].im)) wrong.push([name, lang, tag, all]);
}
check('BT02', 'each kind, in 10 languages', !wrong.length, wrong.length ? wrong.slice(0, 5) : undefined);
const box = { dataset: { bk: 'money' } }, de = { dec: ',', group: '.' };
const got = [K.types('.', box, de), K.types(',', box, de), K.types(',', { dataset: { bk: 'sets' } }, de), K.types('−', box, de), K.after('万'), K.after('kg'), K.after('−')];
check('BT03', 'what a key types', JSON.stringify(got) === JSON.stringify([',', '.', ', ', '-', true, true, false]), got);
// (D-274, rule 2: no key that the box does not take)
const core = (() => { const w = {}; new Function('window', 'self', 'globalThis', fs.readFileSync(path.join(A, 'qalc-core.js'), 'utf8') + ';window.QalcCore = window.QalcCore || (typeof QalcCore !== "undefined" ? QalcCore : null);')(w, w, w); return w.QalcCore; })();
const no = [];
for (const [name, policy] of [['money', 'money'], ['fee', 'fee'], ['shares', 'shares'], ['count', 'count'], ['percent', 'rate']]) for (const lang of ['ja', 'en', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW']) for (const [dec, group] of F) {
  const f = { lang, ja: lang === 'ja', cur: lang === 'ja' ? 'JPY' : 'EUR', dec, group }, b = { dataset: { bk: name }, tagName: 'INPUT' }, k = K.of(b, f);
  for (const t of k.signs.concat(k.low)) { const x = K.types(t, b, f), v = t === ',' ? '1' + x + '000' : '12' + x + (t === '.' ? '5' : ''); if (core.numbers.readAmount(v, { dec, group }, core.numbers.POLICY[policy]).kind !== 'num') no.push([name, lang, v]); }
}
check('BT04', 'each sign of a number is read by the boxes of its kind', !no.length, no.length ? no.slice(0, 8) : undefined);
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
