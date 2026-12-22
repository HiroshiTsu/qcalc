// QCalc 2.2.1 (refactor/settings-sweep-221; F-2 of appendix F of handoff/plan/refactor-prevention-221.md, type S): the values of the graphs, the
// solids, the shapes, the tanks and the sections do not depend on how the calculator shows its answers. Each value is worked out with each setting
// changed alone and compared, as a number, with that of the plain settings; some are compared with mathematics too (want).
//   settings  deg, gra (the angle unit), dec2 (2 decimal places), frac (as a fraction), hex (base 16), sci (scientific), polar (complex numbers),
//             comma (the decimal comma). Where the angle has a meaning (sin(x) of a graph) the value expected is that of the unit: k(h), h half a turn
//   SW-<case>  one line for each case and setting; SW-want the plain values are those of mathematics; SW-- no page errors
// Two forms: the full one (every setting alone, every case: about 25 minutes under qemu, for the full test), and SWEEP=short for CI: two mixes of
// the settings (deg + dec2 + frac + sci, gra + hex + polar + comma) and the cases marked short.
// SETS=deg,hex and CASES=area,tanks run only those.
// Found by it: HX-1 (0x1E6 shown as 0x1 × 10⁶).
// Run: BASE=http://127.0.0.1:PORT/ [SWEEP=short] node tests/ui/test-sweep221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const SHORT = process.env.SWEEP === 'short';
const C = counter('SW');
const PLAIN = { angle: 'rad' };
const ALONE = {
  deg: { angle: 'deg' }, gra: { angle: 'gra' }, dec2: { max_decimals: 2 }, frac: { fraction: 'fraction' }, hex: { base: 16 }, sci: { notation: 'sci' }, polar: { complex: 'polar' }, comma: { numfmt: 'comma' }
};
const MIXES = { 'deg+dec2+frac+sci': Object.assign({}, ALONE.deg, ALONE.dec2, ALONE.frac, ALONE.sci), 'gra+hex+polar+comma': Object.assign({}, ALONE.gra, ALONE.hex, ALONE.polar, ALONE.comma) };
const HALF = { rad: Math.PI, deg: 180, gra: 200 };
const pi = Math.PI;
// ∫ of f over a … b (Simpson, 20,000 steps), for the values expected
const int = (f, a, b, n = 20000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };

// ---- a value shown → a number. The text is in the settings S: groups and decimals of its format, base 16, fractions, π and √
function number(text, S) {
  let t = String(text).replace(/[\u202f\u2009\u00a0]/g, ' ').replace(/−/g, '-').trim();
  if (t.includes('≈')) t = t.split('≈').pop(); else if (/(^|\s)=\s/.test(t)) t = t.split(/(?:^|\s)=\s/).pop();
  t = t.trim().replace(/\s*(?:m³|cm³|mm³|m²|cm²|mm²|kg|g|mL|L|mm|cm|m|%)$/, '').trim();
  t = t.replace(/(\d) (?=\d)/g, '$1');
  if (S.numfmt === 'comma') t = t.replace(/\.(?=\d{3}(?!\d))/g, '').replace(/,/g, '.'); else t = t.replace(/,(?=\d{3}(?!\d))/g, '');
  t = t.replace(/0x([\dA-F]+)(?:\.([\dA-F]*))?/g, (m, a, b) => '(' + (parseInt(a, 16) + (b ? parseInt(b, 16) / Math.pow(16, b.length) : 0)) + ')');
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  t = t.replace(/ ?× ?10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, p) => 'e' + p.replace(/⁻/g, '-').replace(/[⁰-⁹¹²³]/g, (c) => SUP.indexOf(c))).replace(/E(-?\d)/g, 'e$1');
  if (!/\d|π/.test(t) || !/^[\dπ√()+\-*/×·.e ]+$/.test(t)) return NaN;
  t = t.replace(/√\(/g, ' R(').replace(/√(\d+)/g, ' R($1)').replace(/π/g, ' P ').replace(/[×·]/g, '*').replace(/([\d)P]) *(?=[PR(])/g, '$1*').replace(/P *(?=\d)/g, 'P*');
  try { return Function('P', 'R', 'return (' + t + ')')(pi, Math.sqrt); } catch (e) { return NaN; }
}

// ---- the page: what is shown at sel (each a text; the formula of a fraction from its TeX), once it stays the same
const texts = (H, sel) => H.page.evaluate((sel) => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop();
  const tex = (t) => { for (let i = 0; i < 9; i++) t = t.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g, '√($1)'); return t.replace(/\\displaystyle|\\left|\\right|\\,|[{}]/g, '').replace(/\\(?:times|cdot)/g, '×').replace(/\\pi/g, 'π').replace(/\\approx/g, '≈').replace(/\s+/g, ' '); };
  const plain = (x) => { const c = x.cloneNode(true); c.querySelectorAll('.sr-only, .form-hint').forEach((n) => n.remove()); return c.textContent; };
  const one = (x) => {
    const row = x.closest('.geo-row'); if (row && row.dataset.value) return row.dataset.value;
    const lines = Array.from(x.querySelectorAll('.r-line')).filter((l) => !l.closest('.form-hint') && (l.closest('.area-out') || x) === (x.closest('.area-out') || x));
    if (!lines.length) return plain(x);
    return lines.map((l) => { const k = l.querySelector('.katex[data-tex]'); return k ? tex(k.dataset.tex) : plain(l); }).join(' ');
  };
  return Array.from(p.querySelectorAll(sel)).filter((x) => x.offsetParent).map(one);
}, sel);
const quiet = async (H, sel, ms) => {
  let t = '', n = 0;
  for (let i = 0; i < (ms || 60000) / 400 && n < 4; i++) { await sleep(400); const u = JSON.stringify(await texts(H, sel)); n = u === t && u !== '[]' && !/…/.test(u) && /\d/.test(u) ? n + 1 : 0; t = u; }
  return JSON.parse(t || '[]');
};
const click = (H, sel, i) => H.page.evaluate(([sel, i]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll(sel)).filter((x) => x.offsetParent)[i || 0]; if (!b) throw new Error('nothing at ' + sel); b.click(); }, [sel, i]);
const fill = (H, sel, vals) => H.page.evaluate(([sel, vals]) => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop(), x = Array.from(p.querySelectorAll(sel)).filter((q) => q.offsetParent);
  vals.forEach((v, i) => { if (!x[i]) throw new Error('no field ' + i + ' at ' + sel); x[i].value = v; x[i].dispatchEvent(new InputEvent('input', { bubbles: true })); x[i].dispatchEvent(new Event('change', { bubbles: true })); });
}, [sel, vals]);

// ---- the cases: go(H, w) gives the texts; w writes a decimal as the format has it; want: the first values by mathematics; k: how the value
// follows the angle unit (h: half a turn), none: it does not
const g2 = async (H, w, box, r, a, b) => { await H.graph('2D'); await H.draw(w(box), r.map(w), 4500); await H.act('area'); await quiet(H, '.area-out'); if (a !== undefined) { await fill(H, '[data-range]', [w(a), w(b)]); await sleep(700); } return quiet(H, '.area-out'); };
const g3 = async (H, w, box, r) => { await H.graph('3D'); await H.draw(w(box), r.map(w), 9000); await click(H, '.vol-toggle'); };
const chip = (H, name) => H.page.evaluate((name) => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop(), find = () => Array.from(p.querySelectorAll('.geo-chip')).filter((x) => x.offsetParent && !x.classList.contains('geo-more'));
  if (!find()[name]) { const m = p.querySelector('.geo-more'); if (m) m.click(); }
  const c = find()[name]; if (!c) return false; c.click(); return c.textContent.trim();
}, name);
const shapes = (tool, sizes) => async (H, w) => {
  await H.tool(tool); await sleep(1500);
  const out = [];
  for (let i = 0; i < 40; i++) {
    if (sizes && !(i in sizes)) { if (i > Math.max(...Object.keys(sizes).map(Number))) break; continue; }
    const name = await chip(H, i); if (!name) break;
    await sleep(400);
    if (sizes) await fill(H, '.geo-sizes input', sizes[i].map(w));
    for (const t of await quiet(H, '.geo-out .geo-val')) if (/\d|π/.test(t)) out.push(name + ' ' + t);
  }
  return out;
};
const cubic = (x) => 100 * (x - 1 / 3) * (x - 1.23456);
const CASES = [
  // the pieces between the crossing points 0 and 5/3, the crossing points, the perimeter, the solid
  { id: 'area2', go: async (H, w) => { const a = await g2(H, w, 'x^2 - 2x/3\nx', ['-3', '3']); const c = (await texts(H, '.area-cross .area-lbl')).map((t) => t.split(/[;:] |, /).pop()); await click(H, '.area-mode', 1); const l = await quiet(H, '.area-out'); await click(H, '.rev-toggle'); return [].concat(a, c, l, await quiet(H, '.rev-out .geo-val')); },
    want: [125 / 162, 1.6667, int((x) => Math.hypot(1, 2 * x - 2 / 3), 0, 5 / 3) + 5 / 3 * Math.SQRT2, 349 / 405 * pi] },
  { id: 'area', short: true, go: (H, w) => g2(H, w, '100(x - 1/3)(x - 1.23456)', ['-1', '2'], '0', '2'), want: [int((x) => Math.abs(cubic(x)), 0, 2, 200000)] },
  { id: 'sin', short: true, half: true, go: async (H, w, h) => { const a = await g2(H, w, 'sin(x)', ['0', h], '0', '2*' + h); await click(H, '.rev-toggle'); return a.concat((await quiet(H, '.rev-out .geo-val')).slice(0, 1)); }, want: [4, pi * pi], k: (h) => h / pi },
  { id: 'root', go: async (H, w) => { const a = await g2(H, w, '√(x)', ['0', '4'], '0', '4'); await click(H, '.rev-toggle'); return a.concat(await quiet(H, '.rev-out .geo-val')); }, want: [16 / 3, 8 * pi] },
  { id: 'polar', short: true, go: async (H) => { await H.graph('2D'); await H.draw('r = 1 + cos(θ)', ['0', '2π'], 5000); await click(H, '.ct-btn', 0); await quiet(H, '.ct-out'); await click(H, '.ct-btn', 1); return quiet(H, '.ct-out'); }, want: [8, 3 * pi / 2] },
  { id: 'vol', go: async (H, w) => { await g3(H, w, 'x^2/3 + y^2', ['0', '1', '0', '1']); return quiet(H, '.area-out', 120000); }, want: [4 / 9, 1 + int((x) => int((y) => Math.hypot(1, 2 * x / 3, 2 * y), 0, 1, 200), 0, 1, 200)] },
  { id: 'disk', short: true, go: async (H, w) => { await g3(H, w, '4 - x^2 - y^2', ['-2', '2', '-2', '2']); await quiet(H, '.area-out', 120000); await click(H, '.plot-range .seg.mini button', await H.page.evaluate(() => { const b = document.querySelector('.disk-row').parentElement.querySelectorAll('.seg button'), all = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.plot-range .seg.mini button')).filter((x) => x.offsetParent); return all.indexOf(b[1]); })); await sleep(500); await fill(H, '.disk-row input', [w('1.5')]); await sleep(1500); return quiet(H, '.area-out', 120000); }, want: [pi * (9 - 1.5 ** 4 / 2)] },
  { id: 'vsin', half: true, go: async (H, w, h) => { await g3(H, w, 'sin(x) + 2y', ['0', h, '0', '1']); return (await quiet(H, '.area-out', 120000)).slice(0, 1); }, want: [2 + pi], k: (h) => h / pi },
  { id: 'flat', go: shapes('flat'), want: [4 * pi] },
  { id: 'solids', go: shapes('solids'), want: [32 / 3 * pi, 16 * pi] },
  { id: 'solids3', short: true, go: shapes('solids', { 0: ['1.5'], 1: ['0.75', '1/3'] }), want: [4.5 * pi, 9 * pi, 0.1875 * pi] },
  { id: 'tanks', short: true, go: shapes('tanks', { 0: ['1.5', '2.25', '1/3'], 1: ['1.5', '3', '4/3'], 2: ['1.5', '0.8'], 3: ['1.5', '3', '1.7'] }), want: null },
  { id: 'sections', short: true, go: async (H, w) => { await H.tool('sections'); await sleep(1500); await fill(H, '.sec-table input', ['0', '1.1', '1', '2.3', '2', '4.2'].map(w)); return quiet(H, '.geo-val'); }, want: null },
  { id: 'profile', go: async (H) => { await H.tool('profile'); await sleep(2500); return quiet(H, '.geo-out .geo-val'); }, want: [4440 * pi] }
];

(async () => {
  const browser = await chromium.launch();
  const only = process.env.CASES && process.env.CASES.split(','), sets = SHORT ? MIXES : ALONE, names = process.env.SETS ? process.env.SETS.split(',') : Object.keys(sets);
  const cases = CASES.filter((c) => (only ? only.includes(c.id) : !SHORT || c.short));
  const run = async (c, set) => {
    const S = Object.assign({}, PLAIN, set), o = Object.assign({}, S); delete o.numfmt;
    const H = await open(browser, BASE, C, { settings: o, numfmt: S.numfmt || 'dot' });
    const w = (t) => (S.numfmt === 'comma' ? String(t).replace(/(\d)\.(?=\d)/g, '$1,') : String(t));
    try { const t = await c.go(H, w, S.angle === 'rad' ? 'π' : String(HALF[S.angle])); return { t, v: t.map((x) => number(x.replace(/^[^≈=\d]*(?=[≈=\d(])/, ''), S)), S }; } catch (e) { return { t: [String(e && e.message || e).slice(0, 200)], v: [], S }; } finally { await H.ctx.close(); }
  };
  // the difference that the writing alone can make: half a unit of the last place shown, of either ("≈ 6.1 %": 0.05)
  const place = (t, S) => {
    const m = /[≈=]([^≈=]*)$/.exec(String(t)); let n = (m ? m[1] : String(t)).replace(/[\s\u202f\u2009\u00a0]/g, '');
    if (/0x|\/|√/.test(n)) return 0;
    n = S.numfmt === 'comma' ? n.replace(/\./g, '').replace(',', '.') : n.replace(/,/g, '');
    const d = /\d+(?:\.(\d+))?/.exec(n); return d ? (d[1] ? Math.pow(10, -d[1].length) : /≈/.test(t) ? 1 : 0) : 0;
  };
  const same = (a, b, near) => Math.abs(a - b) <= 1e-9 * Math.abs(b) + 0.501 * near;
  try {
    for (const c of cases) {
      const A = await run(c, {});
      const okA = A.v.length > 0 && A.v.every(isFinite) && (!c.want || c.want.every((x, i) => same(A.v[i], x, place(A.t[i], A.S))));
      C.check('SW-want', c.id + ': the plain values', okA, okA ? A.t : { shown: A.t, read: A.v, want: c.want });
      for (const n of names) {
        const B = await run(c, sets[n]), k = c.k ? c.k(HALF[B.S.angle]) : 1;
        const bad = B.v.length !== A.v.length ? ['another number of values'] : B.v.map((x, i) => (same(x, A.v[i] * k, place(A.t[i], A.S) * k + place(B.t[i], B.S)) ? '' : { shown: B.t[i], read: x, plain: A.t[i], want: A.v[i] * k })).filter(Boolean);
        C.check('SW-' + c.id, c.id + ' with ' + n, !bad.length, bad.length ? { bad: bad.slice(0, 4), shown: B.t.slice(0, 6) } : B.t.slice(0, 4));
      }
    }
  } catch (e) { C.check('SW..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('SW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
