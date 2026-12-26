// (2.3.1, D-189) "whole_words" in the opts of a request: a word of the text is one name, or the text is refused. Checked wherever the engine reads a text of the user's: calc (the expression, after
// "to", in where, in a cell of a matrix, in the argument of a function, on the right of a definition), plot, plot3d and their ranges, uses, set_ans, define_var, define_func, and the texts of the
// definitions that a text uses. After a refusal nothing is another: ans, the definitions. Without whole_words every answer is as it was.
//   node tests/engine/whole-words.cjs [engine]      (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64). Exit code 0: all as they should be
'use strict';
const path = require('node:path'), { Engine, engineOf } = require('../reading/engine.cjs');
if (process.argv[2]) process.env.READ_ENGINE = path.resolve(process.argv[2]);
const OPTS = { angle: 'rad', approx: 'auto', precision: 15, base: 10 }, WHOLE = { ...OPTS, whole_words: true };
const calc = (expr, more = {}) => ({ cmd: 'calc', expr, store: true, preview: false, timeout: 5000, ...more });
const plot = (exprs, more = {}) => ({ cmd: 'plot', exprs, min: '0', max: '2', steps: 10, var: 'x', ...more }), plot3d = (exprs, more = {}) => ({ cmd: 'plot3d', exprs, nx: 2, ny: 2, ...more });
// a text that is refused: the request, the word ("unread"), and the answer without whole_words where it says why
const REFUSED = [
  [calc('sine(1)'), 'sine'], [calc('nint(2.5)'), 'nint'], [calc('xy'), 'xy'], [calc('2xy'), 'xy'], [calc('5*kWh'), 'kWh', '18 MJ'], [calc('kgm'), 'kgm'], [calc('sinx'), 'sinx'],
  [calc('5 km to kgm'), 'kgm'], [calc('5 J to kWh'), 'kWh'], [calc('5 km/h to m/sx'), '?'], [calc('2 to sine'), 'sine'], [calc('15 to fraktion'), 'fraktion'],
  [calc('2*xy where xz=2'), 'xy'], [calc('3a where a=xy'), 'xy'], [calc('a*2 where a=kk'), 'kk'], [calc('a*2 where a=2 and b=kk'), 'kk'],
  [calc('[1 xy; 3 4]'), 'xy'], [calc('[1, 2, sine(3)]'), 'sine'], [calc('sum(xy, 1, 3, x)'), 'xy'], [calc('integrate(xsin(x), x)'), 'xsin'], [calc('diff(xy, x)'), 'xy'],
  [calc('t1 := 3sine'), 'sine'], [calc('t2 = 3xy'), 'xy'], [calc('t3(x) := 2x*sine'), 'sine'], [calc('t4(x;y) := xy'), 'xy'], [calc('t5 := a*2 where a=kk'), 'kk'],
  [calc('expand (sine(1))'), 'sine'], [calc('ansx'), 'ansx'],
  [plot(['x*sin(x)', 'xsin(x)']), 'xsin'], [plot(['x'], { max: '2pie' }), 'pie'], [plot3d(['xy']), 'xy'], [plot3d(['x*y'], { xmax: '2pie' }), 'pie'],
  [{ cmd: 'uses', expr: 'xy+1' }, 'xy'], [{ cmd: 'set_ans', expr: '2xy' }, 'xy'],
  [{ cmd: 'define_var', name: 't6', value: '3xy' }, 'xy'], [{ cmd: 'define_func', name: 't7', expr: '2xy' }, 'xy'], [{ cmd: 'define_func', name: 't8', expr: '2x*sine(y)' }, 'sine'],
];
// a text that is read: the same answer as without whole_words
const READ = ['5 km', '5km', '2pi', '2 x*y', '5 m2', '3 kg m/s^2', '5 km to mi', '5 km to miles', '5 N to kg*m/s^2', '5 N to kg m/s²', '1 to hex', '1/3 to fraction', '1010 to base 2', '10 to roman', '30 °C to °F', '30°C', '5′3″', 'ln2',
  'log10(5)', 'sin30', 'sin x', '2x+3 where x=5', 'speed*2 where speed=5 km/h', '[1 2; 3 4]', '[2m 3m]', 'diff(x*y, x)', '"abc def"', "'abcd' + 3", 'len("sine")', '3 # a note', '2e3', '2e', '3+4i', 'atom(H; weight)', 'cm3 to L',
  '100USD', '5!', '3C2', '2×3π', '5 µm', '5 kΩ', '5 kohm', '3坪', '¥100', '50%', '3∠45°', '3e^(i*π)', '3 microseconds', '3 MiB to B', '3 GB/s', '5 kW*h', 'expand (x+1)^2', 'factor x^2-1', 'solve(x^2=4, x)',
  'multisolve([x+y=3, x-y=1], [x, y])', '0x1F', '5 fl_oz to mL', '3 lightyear to km', '3 m to ft2'].map((t) => calc(t));
(async () => {
  const at = engineOf(path.join(__dirname, '../..')); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(at), F = new Engine(at), fails = []; let n = 0;
  for (const e of [E, F]) await e.send({ cmd: 'init' });
  const ok = (what, yes, more) => { n++; if (!yes) fails.push(what + '   ' + JSON.stringify(more).slice(0, 300)); };
  const state = async (e) => JSON.stringify([(await e.send(calc('ans', { store: false }))).result, await e.send({ cmd: 'user_defs' }).then((r) => [r.variables, r.functions]), await e.send({ cmd: 'state' }).then((r) => [r.variables, r.functions, r.units])]);
  await E.send(calc('7')); const before = await state(E);
  for (const [q, word, old] of REFUSED) {
    const what = q.cmd + ' ' + (q.expr || q.exprs || q.value) + (q.max || q.xmax || ''), r = await E.send({ ...q, opts: WHOLE });
    ok(what + ': refused, the word named', r && r.ok === false && r.unread === word && !('result' in r) && !('series' in r), r);
    if (old) { const o = await F.send({ ...q, opts: OPTS }); ok(what + ': without whole_words as before', o && o.ok && o.result === old, o); }
  }
  const after = await state(E); ok('nothing kept, nothing defined by what was refused', before === after, [before, after].map((s) => s.slice(0, 140)));
  const same = (r) => JSON.stringify(Object.assign({}, r, { id: 0, messages: (r.messages || []).filter((m) => !/exchange rates/.test(m.text)) }));
  for (const q of READ) { const a = await F.send({ ...q, opts: OPTS }), b = await E.send({ ...q, opts: WHOLE }); ok(q.expr + ': the same answer', a && b && a.ok && same(a) === same(b), [a, b]); }
  // a definition whose text lost a name: said, with the name of the definition; without whole_words the letters are unknowns (2'q''w'z)
  for (const q of [{ cmd: 'define_var', name: 'zqw', value: '5' }, { cmd: 'define_func', name: 'h1', expr: 'zqw*x' }, { cmd: 'define_var', name: 'h2', value: 'zqw*3 kg' }]) { const r = await E.send({ ...q, opts: WHOLE }); ok('defined ' + q.name, r.ok, r); }
  let r = await E.send({ ...calc('h1(2) + h2/kg'), opts: WHOLE }); ok('used', r.ok && r.result === '25', r);
  await E.send({ cmd: 'delete_def', kind: 'variable', name: 'zqw' });
  for (const q of [calc('h1(2)'), calc('3*h2 to g'), plot(['h1(x)']), { cmd: 'uses', expr: 'h1(x)' }]) {
    r = await E.send({ ...q, opts: WHOLE }); ok(q.cmd + ' ' + (q.expr || q.exprs) + ': the definition named', r.ok === false && r.unread === 'zqw' && /^h[12]$/.test(r.definition || ''), r);
  }
  for (const f of fails) console.log('FAIL  ' + f);
  console.log(JSON.stringify({ checks: n, failed: fails.length }));
  for (const e of [E, F]) e.p.kill();
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
