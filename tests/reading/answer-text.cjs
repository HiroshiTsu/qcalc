// An answer that is written, read again and has the same value (2.2.1, refactor/answer-text-221): what the engine gives for the next calculation ("input" of a
// line: #n, ans, the memory, an answer put into the field) names nothing that is read as something else. Every unit and every constant of the engine, alone, as
// a power, with a minus, times and over x, and every function with some values and unknowns; the complex numbers in each form and each unit of the angle.
// Two ways: the text as the engine takes it, and through the page (#1). The table of names in core/src/lex.ts (fromAnswer) is for the lines of 2.2.0 and
// before: it is asked to change nothing in what is written now.
//   node tests/reading/answer-text.cjs [--jobs 2] [--all]      Exit code 1: another value, or a text that the page refuses
'use strict';
const path = require('node:path');
const os = require('node:os');
const { engineOf, Engine, OPTS, valueOf } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), JOBS = argv.includes('--jobs') ? Number(argv[argv.indexOf('--jobs') + 1]) : Math.min(4, os.cpus().length);
const WHERE = ' where x = 1.7 and y = 0.3 and z = 2.1';
// (another value each time, or a value that is a text or a list of letters)
const NOT = /rand|^now|today|tomorrow|yesterday|^time$|timestamp|uptime|lunar|weekday|yearday|daysInMonth|bootstrap|^(?:string|characters|concatenate|char|code|title|command|plot|save|register|stack|export|load|csv|message|warning|error|colon|bijective|stamptodate|isNumber|represents\w*|for|foreach|replace|function|solve|multisolve|dsolve|lambda|parameters)$/i;
// what is no fault of the text: the reason
const KNOWN = [
  [/pouce/, 'the word is the inch of 25.4 mm, and said; the old French one is not in the list of units (page/app/0170), so that no answer is in it'],
  [/^(?:−2)?(?:integrate|fibonacci|linearfit|intersect|base)\(/, 'x is the variable of the function, or its values are put in before it is worked out'],
  [/^(?:−2)?isReal\(/, 'an unknown is no real number, 1.7 is'],
  [/^(?:−2)?(?:abs|vector)\(/, 'a list: [|x|  2] is asked through the page only, 1 − 2(1/3)² is left as it is by the engine'],
  [/^(?:−2)?ramlatency\(/, 'the unit is given when both are numbers'],
];
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const make = async () => { const E = new Engine(at), P = pages(ROOT).dot; await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q)); return { E, P }; };
  const W = await Promise.all(Array.from({ length: JOBS }, make)), T = [];
  const names = async (kind) => (await W[0].E.send({ cmd: 'catalog', kind })).items.map((i) => i.name);
  for (const n of (await names('units')).concat(await names('variables'))) if (!NOT.test(n)) for (const f of ['%', '−%', '%^2 × x', '%^−1 × x', '% × x', 'x/%', 'ln(% × x)', '(x + 1)/%^2', 'x × % × π']) T.push({ t: f.replace('%', n) });
  for (const n of await names('functions')) if (!NOT.test(n)) for (const a of ['x', 'x, 2', '2, x', 'x, y', 'x, 2, y', '1/3', '2, 3', '[x 2]', 'x + i']) for (const f of ['%', '−2%^2 + 1']) T.push({ t: f.replace('%', n + '(' + a + ')') });
  const C = ['e^(−i × π/5)', 'e^(i × π/5)', '−e^i', 'e^(−i)', '3 + 4i', '3 − 4i', '−3 − 4i', '2i', '−i', '1/(2 − i)', '√(−5)', '(1 + i)^3/7', 'i^i', 'ln(−2)', 'gamma(1 + i)', 'digamma(1) + i', 'im(e^(i × π/5)) + i'];
  for (const complex of ['rect', 'exp', 'polar', 'cis', 'angle']) for (const angle of ['rad', 'deg', 'gra']) for (const c of C) for (const f of ['%', '−(%)', '(%)^2', '2(%)^3', '1/(%)', '(%) m', '(%) × 3 kg/s', '5 + (%)', '(%) × (2 − i)', '(%) × π', '(%) × x']) T.push({ t: f.replace('%', c), o: { complex, angle } });
  // (a list: its elements are parted by spaces, [1  ¥500] was read 1 × ¥500, ['a'  'b'] was a × b, NG-213)
  for (const n of await names('variables')) if (!NOT.test(n) && !/^(?:e|i|per\w+|pp[mbtq]|pcm|\w*(?:illion|illiard)|googol\w*|thousand|hundred|lakh|crore|\w*dozen|score|(?:long|great)_\w+|gross)$/.test(n)) T.push({ t: '[2, ' + n + ', 3]', page: true });
  const L = ['1', '−2.5', '1/3', '√(2)', 'π', '5 m', '−5 m', '$3', '−¥500', '€2.5', '30°', '20 °C', 'x', '−x', 'x + 1', 'x²', '\\a', '−\\b', '2\\a', '3 + 4i', '2i', 'ln(x)', '1/x', '1e50', '2e−30', '5\'', 'm', '1/s', 'c', 'euler', '5%', '12:30', '[1, x]'];
  for (const a of L) for (const b of L) T.push({ t: '[' + a + ', ' + b + ']', page: true }, { t: '−3[' + a + ', 2; ' + b + ', ' + a + ']', page: true }); // (page: asked through the page, as every line is; the engine alone reads [30°  'a'] as a × °)
  let k = 0, n = 0; const bad = [], seen = new Set(), known = {}, changed = new Set();
  await Promise.all(W.map(async ({ E, P }) => {
    const ask = (expr, o) => E.ask({ cmd: 'calc', expr, opts: Object.assign({}, OPTS, o), store: false, input: true, timeout: 3000, max_chars: 3000 });
    // the same value? the quotient is 1 or the difference 0, in the engine; else the same text
    const same = async (a, b, o) => {
      if (String(a.result) === String(b.result)) return true;
      const x = valueOf(a), y = valueOf(b); if (x && y) return Math.hypot(x[0] - y[0], x[1] - y[1]) <= 1e-9 * Math.hypot(...x);
      return o;
    };
    while (k < T.length) {
      const q = T[k++], o = Object.assign({ approx: 'auto', fraction: 'auto' }, q.o), r = await ask(q.t, o);
      if (!r || !r.ok || !r.result || !r.input || r.timeout || (r.messages || []).some((m) => m.type === 'error') || /undefined|(?<!_)∞|\/ 0(?!\.)|"/.test(r.result + r.input) || /±/.test(r.input) || r.input.length > 600) continue;
      const key = JSON.stringify([r.input, q.o && q.o.angle]); if (seen.has(key)) continue; seen.add(key);
      if (P.core.lex.fromAnswer(r.input) !== r.input) changed.add(r.input);
      P.histStore.set([{ n: 1, expr: q.t, result: r.result, input: r.input, approx: false }]);
      const rx = P.expandHistRefs('#1', 2), how = { complex: 'rect', angle: o.angle || 'rad' };
      n++;
      const say = (way, sent, got) => { const w = KNOWN.find(([re]) => re.test(q.t)); if (w && !argv.includes('--all')) { known[w[1]] = (known[w[1]] || 0) + 1; return; } bad.push(way + '  ' + q.t + (q.o ? '  [' + Object.values(q.o) + ']' : '') + '   written ' + r.input + (sent === r.input ? '' : '   sent ' + sent) + '   ' + got); };
      if (rx.error) { say('REFUSED', '', rx.error); continue; }
      const right = await ask('(' + q.t + ')' + WHERE, how);
      if (!right || !right.ok || (/\(/.test(q.t) && /^[^\d(−[]|\p{L}\w*\s?\(|\^/u.test(String(right.result).replace(/[²³⁴⁻¹]/g, '')) && !/^−?1\.7/.test(right.result))) continue; // (a function that is left as it is, or that takes x as its own variable)
      for (const [way, e] of [['ENGINE ', r.input], ['PAGE   ', rx.expr]]) {
        if (q.page && way === 'ENGINE ') continue;
        const got = await ask('(' + e + ')' + WHERE, how);
        if (await same(right, got)) continue;
        const d = await ask('(' + e + ')/(' + q.t + ')' + WHERE, Object.assign({ approx: 'approximate' }, how)), v = valueOf(d);
        if (v ? Math.hypot(v[0] - 1, v[1]) < 1e-3 && (Math.hypot(v[0] - 1, v[1]) < 1e-8 || /\d(?:\.\d+)?E?/.test(r.input)) : false) continue; // (1e-3: a constant that is measured, written with the digits it has)
        const m = await ask('(' + e + ')−(' + q.t + ')' + WHERE, Object.assign({ approx: 'approximate' }, how)), z = valueOf(m);
        if ((z && Math.hypot(...z) < 1e-12) || /^\[[0 ;]*\]$/.test(String(m.result)) || /^0(?:\s\p{L}|$)/u.test(String(m.result))) continue;
        say(way, e, 'right ' + String(right.result).slice(0, 70) + '   got ' + String(got && got.result).slice(0, 70));
      }
    }
  }));
  for (const { E } of W) E.p.kill();
  for (const b of bad.slice(0, argv.includes('--all') ? 1e6 : 60)) console.log(b.slice(0, 400));
  for (const c of Array.from(changed).slice(0, 20)) console.log('CHANGED by fromAnswer: ' + c.slice(0, 120));
  console.log(JSON.stringify({ asked: T.length, answers: n, wrong: bad.length, changed: changed.size, known }));
  process.exit(bad.length || changed.size || n < 5000 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
