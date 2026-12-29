// The value of a slider is the value that is drawn (NG-147): 2kx had a slider k at 1 and was drawn with k = 1000, for the k was looked for in the text for the engine, where it is 1000 already.
// Every letter that can have a slider (the units, the constants G and c, the prefixes k and M, and the others), in the forms below, in 2D and in 3D as the graphs send them:
//   - where the graph shows a slider for it, the curve is that of the slider's value (worked out by JavaScript);
//   - where it shows none, the letter is said (read as the are, as 1000), or nothing is drawn, never drawn without a word.
//   node tests/reading/sliders-drawn.cjs [--all]
// Exit code 0: all of it holds, and enough was drawn.
'use strict';
const path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), ALL = process.argv.includes('--all'), { sin, abs } = Math;
const FORMS = [['Lx', (L, x) => L * x], ['2Lx', (L, x) => 2 * L * x], ['2L x', (L, x) => 2 * L * x], ['L x', (L, x) => L * x], ['3.5Lx', (L, x) => 3.5 * L * x], ['xL', (L, x) => x * L], ['x L', (L, x) => x * L], ['x+2L', (L, x) => x + 2 * L], ['x+L', (L, x) => x + L], ['2L+x', (L, x) => x + 2 * L],
  ['sin(2Lx)', (L, x) => sin(2 * L * x)], ['sin 2Lx', (L, x) => sin(2 * L * x)], ['sin Lx', (L, x) => sin(L * x)], ['xsin Lx', (L, x) => x * sin(L * x)], ['Lx²', (L, x) => L * x * x], ['2Lx²', (L, x) => 2 * L * x * x], ['x²L', (L, x) => x * x * L], ['x²+2L', (L, x) => x * x + 2 * L], ['2L²x', (L, x) => 2 * L * L * x],
  ['x^L', (L, x) => x ** L], ['2^Lx', (L, x) => 2 ** L * x], ['2^(Lx)', (L, x) => 2 ** (L * x)], ['1/(Lx)', (L, x) => 1 / (L * x)], ['x/L', (L, x) => x / L], ['L(x+1)', (L, x) => L * (x + 1)], ['2L(x+1)', (L, x) => 2 * L * (x + 1)], ['(x+1)L', (L, x) => (x + 1) * L], ['2πLx', (L, x) => 2 * Math.PI * L * x],
  ['5Lx+3L', (L, x) => 5 * L * x + 3 * L], ['|2Lx|', (L, x) => abs(2 * L * x)], ['sum(Lx n, n, 1, 3)', (L, x) => 6 * L * x], ['2Lx+', (L, x) => 2 * L * x], ['xL²', (L, x) => x * L * L], ['2L×x', (L, x) => 2 * L * x], ['2L·x', (L, x) => 2 * L * x]];
const LETTERS = Array.from('abcdfghjklmnopqrsuvwABCDFGHJKLMNOPQRSTUVW');
const HOOK = `QalcNative.send = (t) => { const q = JSON.parse(t); native(q).then((r) => QalcBridge.receiveText(JSON.stringify(Object.assign({}, r || { ok: false, error: 'engine' }, { id: q.id })))); };
  let native = null;
  window.qa = { connect: (f) => { native = f; }, normalizeExpr, sliderLetters, withSliders, send: (c, p) => Bridge.send(c, p), engineForm, engineOpts, core: QalcCore };`;
(async () => {
  const P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], HOOK), E = new Engine(engineOf(ROOT)), bad = [], X = 1.3, count = { slider: 0, said: 0, nothing: 0 };
  await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
  for (const l of LETTERS) for (const [F, f] of FORMS) {
    const typed = F.replace(/L/g, l), e = P.normalizeExpr(typed);
    if ((F.includes('sum(') && l === 'n') || (F === '2^Lx' && l === 'd')) continue; // (the n of the sum; 2^dx is 2^(d · x), dx being a word: tree.ts, NG-812)
    for (const three of [false, true]) {
      const shown = P.sliderLetters([e], three), own = shown.includes(l), s = own ? P.withSliders(e, { [l]: '(0.7)' }) : e, sent = P.engineForm(s);
      let v = null, told = false;
      if (!sent.error) {
        const o = P.engineOpts.shown ? P.engineOpts.shown() : {};
        const r = three ? await P.send('plot3d', { exprs: [s], xmin: '1.3', xmax: '2.3', ymin: '0', ymax: '1', nx: 3, ny: 3, opts: o, timeout: 4000 }) : await P.send('plot', { exprs: [s], min: '1.3', max: '2.3', steps: 3, var: 'x', opts: o, timeout: 4000 });
        told = ((r && r.messages) || []).some((m) => String(m.text).includes('"' + l + '"')); const q = r && r.series && r.series[0]; v = q ? (three ? q.z && q.z[0] : q.y && q.y[0]) : null;
      }
      const at = (three ? '3D' : '2D') + '   ' + typed;
      if (ALL) console.log(at + '   ' + (own ? 'slider' : '') + '   ' + v);
      if (own && typeof v !== 'number' && /[lM]x/.test(typed)) { count.nothing++; continue; } // (5lx + 3l: lx is the lux, Mx the maxwell: no line)
      if (own) { count.slider++; if (typeof v !== 'number' || abs(v - f(0.7, X)) > 1e-9 * Math.max(1, abs(v))) bad.push(at + '   slider 0.7, right ' + f(0.7, X) + '   drawn ' + v + '   sent ' + (sent.expr || sent.error)); continue; }
      if (typeof v !== 'number') { count.nothing++; continue; }
      const n = P.core.tree.parse(s), said = P.core.write.letters(n, '', false).some((q) => q.c === l);
      if (said || told || !new RegExp('(?<![\\p{L}])' + l + '(?![\\p{L}])', 'u').test(typed)) count.said++; else bad.push(at + '   no slider, drawn ' + v + ', and not a word');
    }
  }
  for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
  console.log(JSON.stringify(Object.assign({ checked: Object.values(count).reduce((s, x) => s + x, 0) }, count, { wrong: bad.length })));
  process.exit(bad.length || count.slider < 2000 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
