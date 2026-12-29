// Every name of a unit and of a constant that the engine has, typed after a number: it is that unit, not a function whose name it begins with nor letters (2.2.1, NG-96:
// "2 seconds" was 2 sec(onds), 2/cos(0.0000864 B·s²), with no word). The value is that of the engine asked for the name alone, without the page's reading.
//   node tests/reading/unit-names.cjs      Exit code 1: another answer than the name's, not in KNOWN
'use strict';
const path = require('node:path');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..');
const ASKED = 'asked, one of two: '; // (decided: it stops and says both)
const KNOWN = { ch: ASKED + 'PS or chain', gr: ASKED + 'g or grain', trillion: ASKED + 'the long scale or the short', billion: ASKED + 'the same', pouce: 'the inch of 25.4 mm, said; the old French one is not in the list of units (page/app/0170)',
  rem: 'the remainder: 5 rem 2 (manual)', cum: 'm³ (D-184): the engine takes the three letters apart', cuin: 'in³, the same', cucm: 'cm³, the same', rad: 'Rad, with the capital of a phone, is the radian, not Ra·d (D-184)' };
(async () => {
  const at = engineOf(ROOT), P = pages(ROOT).dot, E = new Engine(at), names = new Set(['seconds', 'minutes', 'hours', 'days', 'weeks', 'months', 'years', 'meters', 'feet', 'inches', 'grams', 'liters', 'pounds', 'arcseconds']);
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
  for (const kind of ['units', 'variables']) for (const it of (await E.send({ cmd: 'catalog', kind })).items) for (const k of ['name', 'title', 'singular', 'plural', 'abbr', 'symbol', 'names', 'aliases']) for (const v of [].concat(it[k] || [])) for (const t of String(v).split(/[,;]\s*/)) if (/^[\p{L}_]{2,}$/u.test(t)) names.add(t);
  const ask = (expr) => E.ask({ cmd: 'calc', expr, opts: OPTS, store: false, timeout: 3000, max_chars: 200 });
  let compared = 0, bad = 0, known = 0;
  for (const n of names) {
    const raw = await ask('2*' + n);
    if (!raw || !raw.ok || !raw.result || (raw.messages || []).length) continue; // (a title that is no name: "Speed Of Light" has others)
    compared++;
    const t = P.normalizeJa('2 ' + n), f = P.formatProblem(t) ? { error: 'refused' } : P.engineForm(P.normalizeExpr(t)), r = f.error ? null : await ask(f.expr);
    if (r && String(r.result) === String(raw.result)) continue;
    if (KNOWN[n.toLowerCase()] && (!KNOWN[n.toLowerCase()].startsWith(ASKED) || f.error)) { known++; continue; }
    // (2 sqin: 2*(in^2), the same area, shown in mm² or in in²)
    if (r && !f.error && String((await ask('(' + f.expr + ')/(2*' + n + ')')).result) === '1') continue;
    if (/^now|^time/.test(n)) continue;
    bad++; console.log('WRONG  2 ' + n + ' → ' + (f.error || f.expr + ' = ' + String(r && r.result).slice(0, 60)) + '   the name alone: ' + String(raw.result).slice(0, 60));
  }
  E.p.kill(); console.log(JSON.stringify({ compared, wrong: bad, known }));
  process.exit(bad || compared < 500 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
