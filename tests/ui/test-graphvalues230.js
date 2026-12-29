// QCalc 2.3.0 (fix/graph-values-230, NG-247 to NG-274; the owner's words of 2026-12-24 16:21, D-172): the values of the graph's tools, with the app's engine,
// where a wrong one was shown without a word until then. Every value wanted here is worked out another way (by hand, or numpy to 10 digits).
//   GV01 areas: over a pole (infinite), with a jump, only where the function is real
//   GV02 lengths: over a pole (infinite), a line of slope 1/2, a line that bends (max)
//   GV03 solids and their surfaces: curves that touch in the middle of a piece, a crossing beside an end, an axis x = k, a mirrored side out of its range
//   GV04 zeros: none at a pole, one where the line touches the axis, and where a root begins; none where a part of the function has no value (1/ln(x) at 0; NG-182, 2.3.1)
//   GV05 parametric and polar lines: the area inside an astroid, a line with jumps, a line with a corner, a lemniscate turned
//   GV06 3D: a surface that bends over a disk, the floor under a disk with a decimal radius, a surface with jumps (no digit that is not right)
//   GV-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-graphvalues230.js [2D|zeros|curves|3D]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877), ONLY = ARGS.words()[0] || '', C = counter('GV'), PI = Math.PI;
const sup = { '⁻': '-', '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
// the last number of a text, and how many digits it has; 'inf'; or null
const read = (t) => {
  if (/infinite|goes to infinity/.test(t)) return { v: 'inf' };
  const m = [...String(t).replace(/times 10 to.*$/, '').matchAll(/([≈=]|^)\s*([−-]?\d[\d,\s\u202f]*(?:\.[\d\s\u202f]+)?)(?:\s*× 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/g)].pop();
  if (!m) return { v: null };
  const s = m[2].replace(/[,\s\u202f]/g, '').replace('−', '-'), e = m[3] ? Number([...m[3]].map((c) => sup[c]).join('')) : 0;
  return { v: Number(s) * 10 ** e, n: s.replace(/^-?0*\.?0*/, '').replace('.', '').length, exact: m[1] === '=' };
};
// right in every digit it shows (one more or less in the last one)
const right = (t, want) => { const r = read(t); return want === 'inf' ? r.v === 'inf' : typeof r.v === 'number' && Math.abs(r.v - want) <= Math.max(1e-9, 1.01 * 10 ** (Math.floor(Math.log10(Math.abs(want))) + 1 - Math.min(r.n, 9))); };
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { settings: { angle: 'rad' }, h: 900 }), p = H.page, bad = {}, all = {};
  const put = (id, what, got, want) => { (all[id] = all[id] || []).push([what, got]); if (!(typeof want === 'function' ? want(got) : right(got, want))) (bad[id] = bad[id] || []).push([what, String(got).slice(0, 160), typeof want === 'function' ? '' : want]); };
  const text = (sel) => p.evaluate((sel) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(P.querySelectorAll(sel)).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ').trim()); }, sel);
  // the texts of sel when they have stayed the same for a while
  const still = async (sel, max) => { let a = '', n = 0, v = []; for (const t0 = Date.now(); Date.now() - t0 < (max || 150000) && n < 4;) { await sleep(300); v = await text(sel); const s = JSON.stringify(v); n = v.some(Boolean) && s === a && !/…|Calculating|hecking/.test(s) ? n + 1 : 0; a = s; } return v; };
  const press = (sel, i) => p.evaluate(([sel, i]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(P.querySelectorAll(sel)).filter((x) => x.offsetParent)[i || 0]; if (b) b.click(); return !!b; }, [sel, i]);
  const named = (label) => p.evaluate((l) => { const b = Array.from(document.querySelectorAll('.panel.open button')).find((x) => x.offsetParent && (x.getAttribute('aria-label') === l || x.textContent.trim() === l)); if (b) b.click(); return !!b; }, label); // text-ok: names of the English page
  const set = (sel, v) => p.evaluate(([sel, v]) => { const x = Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((x) => x.offsetParent)[0]; if (!x) return false; x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); x.blur(); return true; }, [sel, v]);
  const box = (i, on) => p.evaluate(([i, on]) => { const b = Array.from(document.querySelectorAll('.panel.open .area-toggle')).filter((x) => x.offsetParent)[i]; if ((b.getAttribute('aria-expanded') === 'true') !== on) b.click(); }, [i, on]);
  const range = async (a, b) => { await set('[data-range=a]', a); await set('[data-range=b]', b); };
  if (!ONLY || ONLY === '2D') {
    await H.graph('2D');
    for (const [f, a, b, area, len] of [['tan(x)', '0', '2', 'inf', 'inf'], ['sgn(x-1)', '0', '3', 3, null], ['sin(3x)+3\nsgn(0.5x+1)', '-2', '0', 3.98672343, null], ['tan(3x+0.5)', '-1', '0', 'inf', 'inf'], ['sqrt((3x)^2-1)-1', '-1.5', '1.5', 3.71673345, 9.1055278],
      ['x/2', '0', '2', 1, Math.sqrt(5)], ['max(x,1)', '0', '2', 2.5, 1 + Math.SQRT2]]) {
      await H.draw(f, ['-4', '4'], 1500);
      await box(1, true); await press('.area-mode', 0); await range(a, b);
      put('GV01', f + ' ' + a + '…' + b, (await still('.area-out')).join(' ').replace(/Only where.*$/, ''), area);
      if (len !== null) { await press('.area-mode', 1); put('GV02', f + ' ' + a + '…' + b, (await still('.area-out')).join(' ').replace(/^Only where.*$/, ''), len); await press('.area-mode', 0); }
      await box(1, false);
    }
    const AX = { x: 'Axis: x axis', y: 'Axis: y axis', h: 'Axis: y = k', v: 'Axis: x = k' };
    for (const [f, a, b, ax, k, vol, surf] of [['x^2', '-1', '1', 'h', '-3', 22 * PI / 5, null], ['x^2', '-1', '1', 'v', '-3', 4 * PI, null], ['(x-1)^2', '-1.5', '2.5', 'h', '0.5', 49.6207382, null], ['ln(x)', '0', '2', 'h', '-3', 20.8145833, null],
      ['1/x', '-1', '2', 'x', '', 'inf', null], ['x^2', '-1', '2', 'v', '-1', 27 * PI / 2, 97.6098991], ['sqrt(x+1)-1', '0', '4', 'v', '0.5', 36.3808167, null]]) {
      await H.draw(f, ['-4', '4'], 1500);
      await box(2, true); await range(a, b); await named(AX[ax]); if (k) await set('[aria-label="k of the axis"]', k);
      const rows = await still('.geo-row', 90000);
      put('GV03', [f, a, b, ax, k].join(' '), rows[0] || '', vol);
      if (surf) { await p.evaluate(() => { document.querySelectorAll('.panel.open .rev-more').forEach((d) => { d.open = true; }); }); await sleep(1500); put('GV03', 'surface ' + [f, a, b, ax, k].join(' '), (await still('.geo-row', 90000))[1] || '', surf); }
      await box(2, false);
    }
  }
  if (!ONLY || ONLY === '2D' || ONLY === 'zeros') {
    if (ONLY === 'zeros') await H.graph('2D');
    for (const [f, want] of [['1/x', (t) => /^No zeros/.test(t) || !/(zero|min|max) /.test(t)], ['x^2-2x+1', (t) => /zero x = 1(?!\d)/.test(t)], ['floor(x)+0.5', (t) => /^No zeros/.test(t) || !/zero x/.test(t)],
      ['1/ln(x)', (t) => /^No zeros/.test(t)], ['sqrt(x-1)', (t) => /zero x = 1(?!\d)/.test(t)], ['sqrt(x) ln(x+1)', (t) => /zero x = 0(?![.\d])/.test(t)], ['ln(x)', (t) => /zero x = 1(?!\d)/.test(t) && !/zero x = 0/.test(t)]]) {
      await H.draw(f, ['-3', '3'], 1500);
      await box(0, true); await press('[data-act="zeros"]'); await sleep(1000); await still('.area-cross'); // (until it is worked out: 4 s was not enough on a slow computer)
      put('GV04', f, (await text('.area-cross')).join(' '), want);
      await box(0, false);
    }
  }
  if (!ONLY || ONLY === 'curves') {
    await H.graph('2D');
    for (const [line, a, b, len, area] of [['x = cos(t)^3, y = sin(t)^3', '0', '2π', 6, 3 * PI / 8], ['r = 2 + sgn(sin(θ))', '0', '2π', 4 * PI, 5 * PI], ['x = t, y = abs(t)', '-1', '2', 3 * Math.SQRT2, null], ['r = 1 - abs(sin(3θ))', '0', '2π', 12.253436, null]]) {
      await H.draw(line, [a, b], 2500);
      await press('.ct-btn', 0); put('GV05', 'length ' + line, (await still('.ct-out')).join(' '), len);
      if (area) { await press('.ct-btn', 1); await sleep(500); put('GV05', 'area ' + line, (await still('.ct-out')).pop(), area); }
    }
  }
  if (!ONLY || ONLY === '3D') {
    await H.graph('3D');
    for (const [f, r, kind, R, vol, surf] of [['x*y', ['-2', '2', '-2', '2'], 'Disk', '1', 0.5, null], ['x^2-y^2', ['-2', '2', '-2', '2'], 'Disk', '1', 1, null], ['exp(-x^2-y^2)', ['-2', '2', '-2', '2'], 'Disk', '1.5', 2.81047122, 15.4590704], ['floor(x)+3', ['-1', '2', '-1', '1'], 'Rectangle', '', 18, null]]) {
      await H.draw(f, r, 3000);
      if (!(await text('.area-box')).some((t) => /Rectangle/.test(t))) await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .area-toggle')).find((x) => x.offsetParent && /Volume/.test(x.textContent)); if (b) b.click(); }); // text-ok: the English page
      await sleep(1500); await named(kind); if (R) await set('[aria-label="Radius R"]', R);
      await sleep(1500);
      const t = (await still('.area-out', 90000)).join(' '), m = /^(.*?)(Surface area.*?)(?= \S+: |$)/.exec(t);
      put('GV06', f + ' ' + kind + ' ' + R, m ? m[1] : t, vol); if (surf) put('GV06', 'surface ' + f, m ? m[2] : t, surf);
    }
  }
  for (const [id, what] of [['GV01', 'areas'], ['GV02', 'lengths'], ['GV03', 'solids'], ['GV04', 'zeros'], ['GV05', 'parametric and polar lines'], ['GV06', 'volumes and surfaces in 3D']]) if (all[id]) C.check(id, what + ' (' + all[id].length + ')', !bad[id], bad[id]);
  C.check('GV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
