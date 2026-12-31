// QCalc 2.6.0 (the owner's phone, 2026-12-31 13:21): the diagram of a regular expression went past the right edge, was cut there
// (overflow hidden) and could not be moved: the end of the expression was never seen. The Gantt chart of PERT had the same fault.
//   DC01 the diagram of nine expressions at 360, 320 and 640 px: every box inside the screen, all of them drawn, in the order of the
//        expression (rows from the top, in a row from the left), the boxes not under one another
//   DC02 the phone turned (360 to 740 and back): drawn again for the new width, fewer rows on the wide screen
//   DC03 the Gantt chart of a long project: inside the screen, + makes it larger
//   DC04 every tool of IT with its own example, at 360 px: no picture goes past the box that cuts it, unless it can be moved there
//   DC05 the meaning of [A-Za-z0-9._%+-] names every one of its characters (a–z was left out as “…”)
//   DC--  no page errors
// Usage: node test-diacut260.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1600) : '')); }
const RX = ['0\\d{1,4}-\\d{1,4}-\\d{4}', '\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])', '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$', '(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})\\.(\\d{1,3})',
  '(cat|dog|bird)s? (and|or) (cat|dog|bird)s?', 'https?://[\\w.-]+(:\\d+)?(/[^\\s?#]*)?(\\?[^\\s#]*)?(#\\S*)?', 'The quick brown fox jumps over the lazy dog and runs away from it', '(a|b)*abb', '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}'];
const TOOLS = ['sets', 'logic', 'simplify', 'automata', 'regex', 'machines', 'pcm', 'graph', 'pert', 'pda', 'turing', 'numrep', 'circuits', 'info', 'syntax', 'algo', 'prob', 'linalg', 'systems', 'mgmt', 'crypto', 'ml', 'practice', 'testdesign', 'embedded', 'graphics', 'ruler'];
// what goes past the box that cuts it: a picture or a part of one, unless a box between scrolls
const CUT = () => { const out = [], r = (e) => e.getBoundingClientRect(), vw = document.documentElement.clientWidth;
  for (const s of document.querySelectorAll('.tool-panel svg, .panel svg, .it-dia svg')) { if (!s.getClientRects().length) continue; const b = r(s); let lim = vw, moves = false;
    for (let e = s.parentElement; e && e !== document.body; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === 'auto' || o === 'scroll') { if (e.scrollWidth > e.clientWidth + 1) moves = true; break; } if (o === 'hidden' || o === 'clip') lim = Math.min(lim, r(e).right); }
    if (!moves && b.right > lim + 1.5) out.push([s.getAttribute('class'), Math.round(b.right - lim)]); }
  return out; };
(async () => {
  const br = await chromium.launch(), open = async (w, h) => { const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, locale: 'ja-JP' }), p = await c.newPage(); p.on('pageerror', (e) => errors.push(String(e).slice(0, 200))); await p.addInitScript(() => { try { localStorage.setItem('qalc-lang', 'ja'); } catch (e) { /* none */ } }); await p.goto(BASE); await sleep(2500); return p; };
  const show = async (p, a) => { await p.evaluate((x) => window.QalcLearn.it('regex', { state: { a: x, t: '', r: '', b: '', mode: 'nfa' } }), a); await sleep(900); };
  const rr = (p) => p.evaluate(() => { const d = Array.from(document.querySelectorAll('.it-rrbox')).pop(); if (!d) return null; const D = d.getBoundingClientRect(), s = d.querySelector('svg'); const B = Array.from(s.querySelectorAll('.rr-box')).map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); });
    return { room: Math.round(D.width), D: [D.left, D.right].map(Math.round), vw: document.documentElement.clientWidth, B, ends: s.querySelectorAll('.rr-end').length, text: Array.from(s.querySelectorAll('.rr-t')).map((e) => e.textContent).join(' '), scale: Math.round(s.getBoundingClientRect().width / (s.viewBox.baseVal.width || 1) * 100) }; });
  const texts = {};
  for (const [w, h] of [[360, 780], [320, 640], [640, 900]]) {
    const p = await open(w, h), bad = [];
    for (const a of RX) {
      await show(p, a);
      const q = await rr(p);
      if (!q) { bad.push([a, 'no diagram']); continue; }
      const out = q.B.filter((b) => b[2] > Math.min(q.D[1], q.vw) + 1 || b[0] < q.D[0] - 1).length;
      const over = q.B.some((b, i) => q.B.some((c, j) => j > i && b[0] < c[2] - 1 && c[0] < b[2] - 1 && b[1] < c[3] - 1 && c[1] < b[3] - 1));
      if (out || over || q.ends !== 2 || q.scale < 60) bad.push([a, { out, over, ends: q.ends, scale: q.scale }]);
      const whole = q.text.replace(/ /g, ''); if (texts[a] === undefined) texts[a] = whole; else if (texts[a] !== whole) bad.push([a, 'other parts', whole, texts[a]]);
    }
    check('DC01', `${w} px: the whole diagram of ${RX.length} expressions is on the screen`, !bad.length, bad);
    if (w === 360) {
      await show(p, RX[2]); const tall = async () => p.evaluate(() => Math.round(Array.from(document.querySelectorAll('.it-rrbox svg')).pop().viewBox.baseVal.height));
      const a0 = await tall(); await p.setViewportSize({ width: 740, height: 360 }); await sleep(900); const a1 = await tall(), q = await rr(p); await p.setViewportSize({ width: 360, height: 780 }); await sleep(900); const a2 = await tall();
      check('DC02', 'the phone turned and back: drawn again for its width', a1 < a0 && a2 === a0 && q.B.every((b) => b[2] <= q.vw), { a0, a1, a2 });
      await p.evaluate(() => window.QalcLearn.it('pert', { state: { text: 'Anforderungen 15\nEntwurf 25 Anforderungen\nImplementierung 40 Entwurf\nTestplanung 10 Entwurf\nIntegrationstest 20 Implementierung Testplanung\nAuslieferung 5 Integrationstest', start: '' } })); await sleep(1500);
      const gt = () => p.evaluate(() => { const s = Array.from(document.querySelectorAll('.it-gantt')).pop(), b = s.getBoundingClientRect(), z = s.parentNode.querySelector('.it-zoom'); return { right: Math.round(b.right), vw: document.documentElement.clientWidth, zoom: !!z && !z.hidden, vb: Math.round(s.viewBox.baseVal.width) }; });
      const g0 = await gt(); await p.evaluate(() => { const z = Array.from(document.querySelectorAll('.it-gantt')).pop().parentNode.querySelectorAll('.it-zoom .chip'); if (z[1]) z[1].click(); }); await sleep(300); const g1 = await gt();
      check('DC03', 'the Gantt chart of 105 days is inside the screen, and + makes it larger', g0.right <= g0.vw && g0.zoom && g1.vb < g0.vb, { g0, g1 });
      await show(p, '[A-Za-z0-9._%+-]+'); const mean = await p.evaluate(() => { const c = Array.from(document.querySelectorAll('.it-mean')).pop(); return c ? c.textContent : ''; });
      check('DC05', 'the meaning names all the characters', ['a–z', 'A–Z', '0–9', '%', '+', '_', '.'].every((x) => mean.includes(x)) && !mean.includes('…'), mean);
      const cuts = [], none = [];
      for (const t of TOOLS) { let ok = true; try { await p.evaluate((x) => window.QalcLearn.it(x), t); } catch (e) { ok = false; } await sleep(900); if (!ok) { none.push(t); continue; } const c = await p.evaluate(CUT); if (c.length) cuts.push([t, c]); }
      check('DC04', `no picture of the ${TOOLS.length - none.length} tools is cut where it cannot be moved`, !cuts.length, { cuts, none });
    }
    await p.context().close();
  }
  check('DC--', 'no page errors', !errors.length, errors);
  await br.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
