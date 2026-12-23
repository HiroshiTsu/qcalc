// Words that are no name (NG-104, D-145): after = it is said how each was read, "sixteen" as s × i × x × t × e × e × n; nothing is said of what is typed as it is meant
// (kWh, sinx, xy). What is said is worked out again: it has the value of the word, so the reading said is the reading made. The engine and core/src/words.ts, no page
// (tests/ui/test-wordssaid221.js has the page).
//   node tests/reading/words-said.cjs [--all]     --all: what is said of every word of the English manual, too, is worked out (a minute)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..');
// the words of handoff/integration/words-as-units-221.md, 4, that were answered without a word: those of 4 letters read as 3 parts or a function …
const SAID = ('eight fourteen sixteen seventeen eighteen nineteen zero light earth moon mass heat length height diameter distance acceleration voltage resistance momentum angle cost income loss deposit payment cash '
  + 'students books pieces children dogs eggs bottles glass glasses bags steps equals than many result calculate amount size').split(' ');
// … and the others: under 4 letters, or two parts (nin·e, cARS), of which nothing is said (D-145)
const NOT = 'one six ten sun tax age men bag by is nine share cars cats kilos plus minus much data'.split(' ');
const QUIET = ('kWh mAh mmHg kgfm xy xyz abc xyxy exyz pixy sinx cosx tanx lnxy xsinx sinxy logx sqrtx sinpi 2kWh 3mAh hundred dozen million days hours minutes miles meters inches grams liters pounds dollars euros yen '
  + 'percent today kelvin celsius arcsec horsepower atmosphere calorie joule newton watt volt ampere ohm pascal hertz tesla farad coulomb lumen parsec angstrom gigabyte kilometer megawatt nanosecond golden catalan euler '
  + 'speed_of_light x_max Total ans pi inf infinity undefined true false atan arctan sinh').split(' ');
const TYPED = [['2cost + 1', 'cost: cos(t)'], ['5 sixteen', 'sixteen: s × i × x × t × e × e × n'], ['3 light + 2 light', 'light: li × g × ht'], ['sixteen²', 'sixteen: s × i × x × t × e × e × n'], ['sint where t = 2', ''], ['cost where cost = 3', ''], ['integrate(width^2, width)', ''], ['sum(cost, cost, 1, 3)', ''],
  ['diff(cost, t)', ''], ['"sixteen" + 1', ''], ['width := 3', ''], ['2x + sinx', ''], ['costs', 'costs: cos(ts)'], ['sint', 'sint: sin(t)']];
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(at), P = pages(ROOT).dot, W = P.core.words; await E.send({ cmd: 'init' });
  const calc = (e) => E.ask({ cmd: 'calc', expr: e, opts: Object.assign({}, OPTS, { precision: 12 }), store: false, timeout: 3000, max_chars: 400 }), bad = [], count = { said: 0, quiet: 0, typed: 0, value: 0, named: 0 };
  const read = async (t) => {
    const n = P.normalizeExpr(t), out = [];
    for (const w of W.wordsOf(P.core.tree.parse(n), n)) {
      let s = w.read, r = null;
      if (!s) { r = await calc(w.word); if (r && r.ok && !(r.messages || []).some((m) => m.type === 'error')) s = W.readingOf(w.word, String(r.parsed || '')); }
      if (s) out.push({ word: w.word, said: s, r: r || await calc(P.engineForm(w.word).expr) });
    }
    return out;
  };
  const letters = (o) => o.said.replace(/[ ×()]/g, '') === o.word;
  // what is said, worked out by the engine: li*g*ht is the word
  const check = async (o) => {
    if (!letters(o)) { count.named++; return; } // (its own names: that is the engine's own reading, as it is)
    const r = await calc(o.said.replace(/ × /g, '*'));
    if (r && String(r.result) === String(o.r.result)) count.value++; else bad.push(o.word + ' said as ' + o.said + ' is ' + (r && r.result) + ', not ' + o.r.result);
  };
  for (const w of SAID) { const o = await read(w); if (o.length !== 1) bad.push('nothing is said of ' + w); else { count.said++; await check(o[0]); } }
  for (const w of NOT.concat(QUIET)) { const o = await read(w); if (o.length) bad.push('said of ' + w + ': ' + o[0].said); else count.quiet++; }
  for (const [t, want] of TYPED) { const o = (await read(t)).map((x) => x.word + ': ' + x.said).join('; '); if (o !== want) bad.push(t + ' → ' + (o || 'nothing') + ', not ' + (want || 'nothing')); else count.typed++; }
  if (process.argv.includes('--all')) for (const w of new Set(fs.readFileSync(path.join(ROOT, 'manual/src/en.txt'), 'utf8').match(/(?<![\p{L}_])[a-z]{4,}(?![\p{L}_])/gu))) for (const o of await read(w)) await check(o);
  E.p.kill(); for (const b of bad) console.log('WRONG  ' + b); console.log(JSON.stringify(Object.assign(count, { wrong: bad.length })));
  process.exit(bad.length || count.said !== SAID.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
