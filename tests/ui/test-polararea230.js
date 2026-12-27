// QCalc 2.3.0 (feature/expr-keys-230, NG-245 and NG-246; the owner's words of 2026-12-24 16:04, D-170): the area inside a polar line, with the app's engine.
//   PA01 roses (sin 2θ, its petals touch at the origin: refused until then as "goes over itself"; cos 3θ and sin 5θ on 0 … π; cos 4θ): their known areas
//   PA02 limaçons: with no loop, with a dent, the cardioid, and with an inner loop (counted twice until then: 3π for r = 1 + 2 cos θ; the region has 2π + 3√3/2)
//   PA03 lemniscates, r real in a part of the range only (0 until then for r = √(cos 2θ)): 1, 1, and 2 for √|cos 2θ|
//   PA04 circles, a spiral of one turn and of two, a part of a turn, a range below 0
//   PA05 a line drawn twice (cos θ and cos 3θ on 0 … 2π, 1 on 0 … 4π): still said, no number
//   PA06 every number against the same region counted another way: 1,000,000 points of the plane, inside when a sector of the line has them
//   PA07 (fix/more-7e-231) the length of lines with tips, where the speed is 0: a deltoid 16 (was 16.0001), four tips 24, two arches of a cycloid 16
//   PA-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-polararea230.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('PA'), PI = Math.PI, s = Math.sin, c = Math.cos;
// [the check, the line, from, to, r(θ), the area (null: drawn twice), an exact one is shown as =]
const T = [
  ['PA01', 'r = sin(2θ)', '0', '2π', (t) => s(2 * t), PI / 2, 1], ['PA01', 'r = sin 2θ', '0', '2π', (t) => s(2 * t), PI / 2, 1], ['PA01', 'r = 3cos(2θ)', '0', '2π', (t) => 3 * c(2 * t), 9 * PI / 2, 1],
  ['PA01', 'r = cos(3θ)', '0', 'π', (t) => c(3 * t), PI / 4, 1], ['PA01', 'r = sin(5θ)', '0', 'π', (t) => s(5 * t), PI / 4, 1], ['PA01', 'r = cos(4θ)', '0', '2π', (t) => c(4 * t), PI / 2, 1], ['PA01', 'r = sin(6θ)', '0', '2π', (t) => s(6 * t), PI / 2, 1],
  ['PA02', 'r = 1 + cos(θ)', '0', '2π', (t) => 1 + c(t), 3 * PI / 2, 1], ['PA02', 'r = 2 + cos(θ)', '0', '2π', (t) => 2 + c(t), 9 * PI / 2, 1], ['PA02', 'r = 3 + 2sin(θ)', '0', '2π', (t) => 3 + 2 * s(t), 11 * PI, 1],
  ['PA02', 'r = 1 + 2cos(θ)', '0', '2π', (t) => 1 + 2 * c(t), 2 * PI + 3 * Math.sqrt(3) / 2], ['PA02', 'r = 1 − 2sin(θ)', '0', '2π', (t) => 1 - 2 * s(t), 2 * PI + 3 * Math.sqrt(3) / 2],
  ['PA03', 'r = sqrt(cos(2θ))', '0', '2π', (t) => Math.sqrt(c(2 * t)), 1], ['PA03', 'r = 2sqrt(sin(2θ))', '0', '2π', (t) => 2 * Math.sqrt(s(2 * t)), 4], ['PA03', 'r = sqrt(abs(cos(2θ)))', '0', '2π', (t) => Math.sqrt(Math.abs(c(2 * t))), 2],
  ['PA04', 'r = 2sin(θ)', '0', 'π', (t) => 2 * s(t), PI, 1], ['PA04', 'r = 3', '0', '2π', () => 3, 9 * PI, 1], ['PA04', 'r = θ', '0', '2π', (t) => t, 4 * PI ** 3 / 3, 1], ['PA04', 'r = θ', '0', '4π', (t) => t, 28 * PI ** 3 / 3],
  ['PA04', 'r = 1 + cos(θ)', '0', 'π', (t) => 1 + c(t), 3 * PI / 4, 1], ['PA04', 'r = 1 + 2cos(θ)', '−π', 'π', (t) => 1 + 2 * c(t), 2 * PI + 3 * Math.sqrt(3) / 2],
  ['PA05', 'r = cos(θ)', '0', '2π', c, null], ['PA05', 'r = cos(3θ)', '0', '2π', (t) => c(3 * t), null], ['PA05', 'r = 1', '0', '4π', () => 1, null]
];
const end = (t) => (/π/.test(t) ? Number(t.replace('−', '-').replace('π', '').replace(/^-?$/, (m) => m + '1')) * PI : Number(t));
// the share of a square whose points lie inside: no sectors added up, each point asked by itself
function counted(r, a, b) {
  const n = 1000; let big = 0; for (let i = 0; i <= 5000; i++) { const v = Math.abs(r(a + (b - a) * i / 5000)); if (v > big) big = v; }
  let inside = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = big * (2 * (i + 0.5) / n - 1), y = big * (2 * (j + 0.5) / n - 1), d = Math.hypot(x, y);
    let hit = false;
    for (let t = Math.atan2(y, x) - 20 * PI, k = 0; t <= b && !hit; t += PI, k++) if (t >= a) { const v = k % 2 ? -r(t) : r(t); hit = v >= d; }
    if (hit) inside++;
  }
  return inside / (n * n) * 4 * big * big;
}
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { settings: { angle: 'rad' }, h: 900 }), p = H.page, bad = {}, all = {}, far = [];
  await H.graph('2D');
  for (const [id, line, a, b, r, want, exact] of T) {
    await H.draw(line, [a, b], 1500);
    const out = await p.evaluate(async () => {
      const wait = (ms) => new Promise((q) => setTimeout(q, ms)); let t = '', n = 0;
      for (let i = 0; i < 40 && !document.querySelectorAll('.panel.open .ct-btn')[1]; i++) await wait(250);
      const btn = Array.from(document.querySelectorAll('.panel.open .ct-btn')).filter((x) => x.offsetParent)[1]; if (!btn) return 'no button'; btn.click();
      for (let i = 0; i < 80 && n < 4; i++) { await wait(250); const o = document.querySelector('.panel.open .ct-out'), u = o ? o.textContent : ''; n = u && u === t && !/…$/.test(u) ? n + 1 : 0; t = u; }
      return t;
    });
    const got = Number((/([\d.]+)(?=\D*$)/.exec(out.replace(/ \(a part.*$/, '')) || [])[1]);
    const ok = want === null ? /goes over itself/.test(out) && !/\d/.test(out) : got === Number(want.toPrecision(6)) && (!exact || / = /.test(out)) && /counted once/.test(out) === (/2(cos|sin)\(θ\)$/.test(line) && /1/.test(line) || b === '4π');
    (all[id] = all[id] || []).push([line, a + '…' + b, out]); if (!ok) (bad[id] = bad[id] || []).push([line, a + '…' + b, out, want]);
    if (want !== null) { const m = counted(r, end(a), end(b)); if (Math.abs(m - got) > 0.004 * want) far.push([line, b, got, m]); }
  }
  for (const [id, what] of [['PA01', 'roses'], ['PA02', 'limaçons'], ['PA03', 'lemniscates'], ['PA04', 'circles, spirals, parts of a turn'], ['PA05', 'drawn twice']]) C.check(id, what, !bad[id] && all[id].length > 2, bad[id] || all[id]);
  C.check('PA06', 'against points of the plane', !far.length, far);
  const tips = [];
  for (const [line, b, want] of [['x = 2cos(t) + cos(2t) + 4, y = 2sin(t) − sin(2t) + 1', '2π', '16'], ['x = 3cos(t) + cos(3t), y = 3sin(t) − sin(3t)', '2π', '24'], ['x = t − sin(t), y = 1 − cos(t)', '4π', '16']]) {
    await H.draw(line, ['0', b], 1500);
    const out = await p.evaluate(async () => {
      const wait = (ms) => new Promise((q) => setTimeout(q, ms)); let t = '';
      for (let i = 0; i < 40 && !document.querySelector('.panel.open .ct-btn'); i++) await wait(250);
      Array.from(document.querySelectorAll('.panel.open .ct-btn')).find((x) => x.offsetParent).click();
      for (let i = 0; i < 400; i++) { await wait(250); const o = document.querySelector('.panel.open .ct-out'); t = o ? o.textContent : ''; if (/\d$/.test(t)) break; }
      return t;
    });
    if (!out.replace(/\s/g, '').endsWith('≈' + want) && !out.replace(/\s/g, '').endsWith('=' + want)) tips.push([line, out, want]);
  }
  C.check('PA07', 'the length of lines with tips', !tips.length, tips);
  C.check('PA--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
