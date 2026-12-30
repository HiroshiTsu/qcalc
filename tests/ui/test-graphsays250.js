// QCalc 2.5.0 (feature/tools-250, T-2, D-244 no. 10): what is wrong with a graph is said over the picture, on the screen, and a picture of before is pale.
//   GS01 nothing drawn (x^, a wrong range, no function): the message over the picture, inside it, not under the round buttons; the picture of before pale; the message once
//   GS02 put right: the message gone, the picture as strong as before
//   GS03 a parametric, polar or implicit line wrong beside others: said, the others drawn anew and not pale; points of a table the same
//   GS04 3D: the same                       GS05 a graph with nothing wrong, and one just opened: no message over it; a slider moved after a mistake too
//   GS-- no page errors
// Run: node tests/ui/test-graphsays250.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-invariants.js');
const BASE = ARGS.base(8787), C = counter('GS');
(async () => {
  const browser = await chromium.launch(), bad = { GS01: [], GS02: [], GS03: [], GS04: [], GS05: [] };
  for (const [w, h] of [[360, 780], [320, 600]]) {
    const H = await open(browser, BASE, C, { settings: {}, w, h }), p = H.page;
    const look = () => p.evaluate(() => {
      const m = Array.from(document.querySelectorAll('.panel.open .plot-wrap')).find((x) => x.offsetParent), s = m.querySelector('.plot-says'), on = !!s && !!s.offsetParent, r = on ? s.getBoundingClientRect() : null, b = m.getBoundingClientRect(), hit = (x) => { const q = x.getBoundingClientRect(); return q.width && q.left < r.right && r.left < q.right && q.top < r.bottom && r.top < q.bottom; };
      const t = on ? s.textContent : '';
      return { t, inside: !on || (r.left >= b.left && r.right <= b.right && r.top >= b.top && r.bottom <= b.bottom && s.scrollHeight <= s.clientHeight + 1), over: on ? Array.from(m.querySelectorAll('.plot-ctl button, .tech-badge > span')).filter((x) => x.offsetParent && hit(x)).length : 0,
        pale: getComputedStyle(m.querySelector('canvas')).opacity !== '1', again: t ? Array.from(document.querySelectorAll('.panel.open .form-hint')).filter((x) => x.offsetParent && x.textContent.includes(t)).length : 0, top: on ? Math.round(r.top) : null }; // text-ok: the message of the page itself, not words of a language
    });
    const put = async (t, wrong) => {
      await p.evaluate((t) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), ta = Array.from(P.querySelectorAll('textarea')).find((x) => x.offsetParent); ta.value = t; ta.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(P.querySelectorAll('button.btn.primary')).find((x) => x.offsetParent).click(); }, t);
      let q = null; for (let i = 0; i < 40; i++) { await sleep(250); q = await look(); if (!!q.t === !!wrong) break; } await sleep(200); return look();
    };
    const good = (q) => !q.t && !q.pale, says = (q, pale) => q.t && q.inside && !q.over && q.pale === pale && !q.again;
    const range = (v) => p.evaluate((v) => { const x = Array.from(document.querySelectorAll('.panel.open .plot-range input')).find((x) => x.offsetParent); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, v);
    for (const [mode, right, wrong, id] of [['2D', 'x^2', ['x^', 'x^2\nsin(', ''], 'GS01'], ['3D', 'x*y', ['x*y^', 'x*y\nsin(', ''], 'GS04']]) {
      await H.graph(mode); await sleep(1200); const first = await look(); if (first.pale) bad.GS05.push([w, mode, 'opened', first]);
      let q = await put(right, false); if (!good(q)) bad.GS05.push([w, mode, right, q]);
      for (const t of wrong) {
        q = await put(t, true); if (!says(q, true) || q.top > h) bad[id].push([w, t, q]);
        q = await put(right, false); if (!good(q)) bad.GS02.push([w, mode, t, q]);
      }
      await range('2^'); q = await put(right, true); if (!says(q, true)) bad[id].push([w, 'range', q]);
      await range('-5'); q = await put(right, false); if (!good(q)) bad.GS02.push([w, mode, 'range', q]);
      if (mode === '3D') { q = await put('x*y\nsqrt(-1-x^2)', true); if (!says(q, false)) bad.GS04.push([w, 'one without values', q]); continue; }
      for (const [ok, no] of [['x\n(cos(t), sin(t))', 'x\n(cos(t), sin()'], ['x\nr = 1 + cos(θ)', 'x\nr = 1 + cos('], ['x\nx^2 + y^2 = 4', 'x\nx^2 + y^ = 4']]) {
        q = await put(ok, false); if (!good(q)) bad.GS03.push([w, ok, q]);
        q = await put(no, true); if (!says(q, false)) bad.GS03.push([w, no, q]);
      }
      q = await put('a x^2', false); if (!good(q)) bad.GS05.push([w, 'a slider', q]);
      q = await put('a x^', true); if (!says(q, true)) bad.GS05.push([w, 'a x^ with a slider', q]);
      q = await put('a sin(', true);
      await p.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open input[type=range]')).find((x) => x.offsetParent); if (s) { s.value = String(Number(s.max) / 2); s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); } }); await sleep(1500);
      q = await look(); if (!says(q, true)) bad.GS05.push([w, 'a slider moved on what is wrong', q]);
      q = await put('a x^2', false); if (!good(q)) bad.GS05.push([w, 'a slider, put right', q]);
    }
    // the points of the statistics with their line
    await p.evaluate(() => localStorage.setItem('qalc.stats', JSON.stringify({ mode: 'data', cols: 2, rows: [['1', '2'], ['2', '3'], ['3', '5']] })));
    await p.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); } window.qalcOpen('tools'); await wait(600); document.querySelector('.panel.open .tool-row[data-tool="stats"]').click(); await wait(1500); document.querySelector('.panel.open .geo-graph').click(); });
    await sleep(3000); let q = await look(); const pts = await p.evaluate(() => !!document.querySelector('.panel.open .legend-points'));
    if (!pts || !good(q)) bad.GS03.push([w, 'points', pts, q]);
    q = await put('x^', true); if (!says(q, true)) bad.GS03.push([w, 'after points', q]);
    await H.ctx.close();
  }
  for (const [id, what] of [['GS01', 'nothing drawn: said over the picture of before, pale'], ['GS02', 'put right: as before'], ['GS03', 'one line wrong beside others, points'], ['GS04', '3D'], ['GS05', 'nothing wrong: nothing said']]) C.check(id, what, !bad[id].length, bad[id].slice(0, 5));
  C.check('GS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
