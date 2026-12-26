// (2.3.1, D-189; SOUDAN-231.md, what was agreed, 1, and ChatGPT 1) A calculation of = whose answer has an error (the page shows none then, and keeps no line) changes nothing: ans … ans5, the
// variables and functions, what a definition hid (x, a unit). "kept": false says so to the page; "unstore" after it takes back nothing. With whole_words and without it.
//   node tests/engine/error-keeps-nothing.cjs [engine]     exit code 0: all as they should be. (half of its checks fail with the engine before: q9 was 2 "speed")
'use strict';
const path = require('node:path'); if (process.argv[2]) process.env.READ_ENGINE = path.resolve(process.argv[2]);
const { Engine, engineOf, OPTS } = require('../reading/engine.cjs');
const SET = ['1', '2', '3', 'v1 := 5', 'f1(x) := x*3', 'm1 := [1 2; 3 4]', 'w1 = 7', 'x + v1'];
// (what is typed, and what must still be so after it)
const WRONG = ['q9 := ("speed"*2) where "speed" = kk', 'q9 := speed*2 where speed=kk', 'v1 := (a*2) where a = kk', 'v1 := kk*3', 'v1 = kk+1', 'w1 = 2*kk', 'f1(x) := x*kk', 'f1(\\n) := \\n*(kk*(\\n-1))', 'f2(\\n) := \\n*(f*(\\n-1))', 'x := kk', 'x := factorial2(2.5)', 'v1 := factorial2(2.5)',
  'q9 := factorial2(2.5)', 'h := kk*2', 'm1[1; 1] := kk', '3*kk', 'kk', '2*(kk+1) + v1', 'save(kk, "q9")', '3 + save(kk; q9)', 'factorial2(2.5)', '(3*km) to kk', 'q9 := 5*km to kk'];
(async () => {
  const at = engineOf(path.join(__dirname, '../..')); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const fails = []; let n = 0; const ok = (what, yes, more) => { n++; if (!yes) fails.push(what + '   ' + JSON.stringify(more).slice(0, 260)); };
  for (const whole of [false, true]) {
    const E = new Engine(at), opts = { ...OPTS, whole_words: whole }, eq = (expr) => E.ask({ cmd: 'calc', expr, opts, store: true, preview: false, timeout: 5000 }), see = (expr) => E.ask({ cmd: 'calc', expr, opts: OPTS, store: false, preview: true, timeout: 5000 });
    await E.send({ cmd: 'init' }); for (const t of SET) await eq(t);
    const state = async () => { const o = {}; for (const t of ['ans', 'ans2', 'ans3', 'ans4', 'ans5', 'v1', 'f1(2)', 'm1', 'w1', '2x', 'h', '3*h']) o[t] = (await see(t)).result; o.defs = await E.ask({ cmd: 'user_defs' }).then((r) => [r.variables, r.functions]); o.state = await E.ask({ cmd: 'state' }).then((r) => [r.variables, r.functions, r.units]); return o; };
    let before = await state(); const same = (a) => Object.keys(before).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(before[k]));
    for (const t of WRONG) {
      const r = await eq(t), err = !r.ok || (r.messages || []).some((m) => m.type === 'error'), what = (whole ? 'whole_words, ' : '') + t;
      ok(what + ': is said to be an error', err, r);
      if (r.ok) ok(what + ': "kept" is false', r.kept === false, r);
      const d = same(await state()); ok(what + ': nothing is another', !d.length, d.map((k) => [k, k.length < 6 ? before[k] : 0]));
      await E.ask({ cmd: 'unstore' }); const u = same(await state()); ok(what + ': nor after unstore', !u.length, u);
      before = await state(); // (each by itself)
    }
    let r = await eq('4 + v1'); ok('an answer is kept, ' + whole, r.result === '9' && !('kept' in r) && (await see('ans')).result === '9' && (await see('ans2')).result === before.ans, r);
    // (the review before 2.3.1) an answer that is right with a note that libqalculate gives the type of an error: ans stayed 7, and ans*2 was 14
    for (const [t, v, twice] of [['5 dB', '5 dB', '10 dB'], ['10 dB + 3 dB', '13 dB', '26 dB'], ['1 bel to dB', '10 dB', '20 dB'], ['q8 := 6 dB', '6 dB', '12 dB']]) {
      r = await eq(t); ok('dB is an answer, ' + whole + ': ' + t, r.result === v && !('kept' in r) && !(r.messages || []).some((m) => m.type === 'error') && (await see('2 ans')).result === twice, r);
    }
    r = await eq('v1 := 6'); ok('a definition is made, ' + whole, r.ok && (await see('v1')).result === '6', r);
    E.p.kill();
  }
  for (const f of fails) console.log('FAIL  ' + f);
  console.log(JSON.stringify({ checks: n, failed: fails.length })); process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
