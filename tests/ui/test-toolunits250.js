// QCalc 2.5.0 (feature/tools-250, T-1, D-244 no. 9): the buttons 円 万 億, % 割 of a tool are shown for the box being typed in only.
//   TU01 the tool opened: no buttons; a box tapped: its own, and no other box's; the number of years and of people have none
//   TU02 from box to box, in every order: the box tapped does not move on the screen (2 px at most), 320 to 411 px wide, letters of 200 % too;
//        whole at either edge of the panel (the keys that come up moved it 4 or 8 px), and tapped again after the keys went away (27 px)
//   TU03 a button tapped adds its word, the box stays the one typed in, and its buttons stay
//   TU04 the answer is seen without scrolling where it was under the screen (the stock's profit: the top of the answer, before and after)
//   TU-- no page errors
// Run: node tests/ui/test-toolunits250.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787), C = counter();
const P = "Array.from(document.querySelectorAll('.panel.open')).pop()";
(async () => {
  const browser = await chromium.launch(), bad = { TU01: [], TU02: [], TU03: [], TU04: [] };
  let moves = 0, edges = 0;
  const shown = (H) => H.page.evaluate((P) => Object.fromEntries(Array.from(eval(P).querySelectorAll('[data-k]')).map((r) => [r.dataset.k, Array.from(r.querySelectorAll('.tool-unit')).filter((b) => getComputedStyle(b).visibility === 'visible' && b.offsetParent).map((b) => b.textContent).join(' ')]).filter((x) => x[1])), P);
  const tap = async (H, k) => {
    const box = await H.page.$('.panel.open [data-k="' + k + '"] input');
    if (!box || !(await box.isVisible())) return null;
    await box.scrollIntoViewIfNeeded(); const a = await box.boundingBox();
    await H.page.touchscreen.tap(a.x + a.width / 2, a.y + a.height / 2); await sleep(120);
    const b = await box.boundingBox(); moves++;
    return Math.round((b.y - a.y) * 10) / 10;
  };
  for (const [w, h, big] of [[320, 640], [360, 780], [411, 891], [360, 780, true]]) {
    const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', w, h, big });
    for (const tool of ['price', 'split', 'loan', 'savings', 'pnl', 'avgcost', 'margin']) {
      try { await H.tool(tool); } catch (e) { bad.TU01.push([tool, String(e.message).slice(0, 60)]); continue; }
      const first = await shown(H); if (Object.keys(first).length) bad.TU01.push([w, tool, 'opened', first]);
      const ks = await H.page.evaluate((P) => Array.from(eval(P).querySelectorAll('.tool-fields [data-k] input')).filter((x) => x.offsetParent).map((x) => x.closest('[data-k]').dataset.k), P);
      for (const k of ks.concat(ks.slice().reverse(), ks.length > 2 ? [ks[ks.length - 1], ks[0], ks[2]] : [])) {
        const d = await tap(H, k), s = await shown(H);
        if (d === null || Math.abs(d) > 2) bad.TU02.push([w, big ? '200%' : '', tool, k, d]);
        if (Object.keys(s).some((x) => x !== k) || ((k === 'years' || tool === 'split' && k === 'n') && s[k])) bad.TU01.push([w, tool, k, s]);
      }
    }
    // the box at the edge of the panel, whole; and the same box again after the keys went away at the end of the panel
    await H.tool('pnl');
    const tops = (k) => H.page.evaluate(([P, k]) => { const b = eval(P).querySelector('.panel-body').getBoundingClientRect(), r = eval(P).querySelector('[data-k="' + k + '"] input').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top, h: r.height, above: r.top - b.top, below: b.bottom - r.bottom }; }, [P, k]);
    for (const [k, other] of [['sell', 'n'], ['feeSell', 'n'], ['n', 'n']]) for (const at of ['top', 'bottom', 'away']) {
      await tap(H, other);
      await H.page.evaluate(([P, k, at]) => { const B = eval(P).querySelector('.panel-body'), b = B.getBoundingClientRect(), r = eval(P).querySelector('[data-k="' + k + '"] input').getBoundingClientRect(); B.scrollTop += at === 'bottom' ? Math.ceil(r.bottom - b.bottom) : at === 'top' ? Math.floor(r.top - b.top) : 9999; }, [P, k, at]);
      if (at === 'away') { await H.page.evaluate(() => document.activeElement.blur()); await sleep(400); }
      const a = await tops(k); if (a.above < 0 || a.below < 0) continue; // (cut by the edge: brought in sight, as it should be)
      await H.page.touchscreen.tap(a.x, a.y + a.h / 2); await sleep(300); moves++;
      const z = await tops(k), cut = z.above < 0 || z.below < -0.5; edges++;
      if (Math.abs(z.y - a.y) > 2 && !(at === 'away' && z.below < 12)) bad.TU02.push([w, big ? '200%' : '', 'edge', k, at, Math.round(z.y - a.y), a, z]);
      if (cut) bad.TU02.push([w, 'cut', k, at, z]);
    }
    await H.tool('price'); await H.fill({ dir: 'add', price: '12', off: '', tax: '10' }); await tap(H, 'price');
    const b = await H.page.$('.panel.open [data-k="price"] .tool-unit:text-is("万")'), r = b && await b.boundingBox();
    if (r) await H.page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await sleep(500);
    const q = await H.read(), s = await shown(H), f = await H.page.evaluate(() => (document.activeElement.closest('[data-k]') || { dataset: {} }).dataset.k);
    if (!(q.boxes.price === '12万' && /^132,000/.test((q.rows[0] || {}).value) && s.price === '円 万 億' && f === 'price')) bad.TU03.push([w, q.boxes, q.rows[0], s, f]);
    if (w === 360 && !big) {
      await H.tool('pnl'); await H.fill({ buy: '1000', sell: '1200', n: '100' });
      const at = await H.page.evaluate((P) => { const p = eval(P), o = p.querySelector('.tool-out .geo-row'); return o ? Math.round(o.getBoundingClientRect().bottom) : null; }, P);
      console.log('the first answer ends at', at, 'of', h);
      if (!at || at > h) bad.TU04.push([at, h]);
      // (through every box from the top, then the keyboard closed: no room is left empty)
      for (const k of ['buy', 'sell', 'n']) await tap(H, k);
      await H.page.evaluate(() => document.activeElement.blur()); await sleep(500);
      const left = await H.page.evaluate((P) => [eval(P).querySelectorAll('.units-room').length, Math.round(eval(P).querySelector('.tool-out .geo-row').getBoundingClientRect().bottom)], P);
      if (left[0] || left[1] > h) bad.TU04.push(left);
    }
    await H.ctx.close();
  }
  C.check('TU01', 'the buttons of the box being typed in only', !bad.TU01.length, bad.TU01.slice(0, 6));
  C.check('TU02', 'the box tapped stays where it is (' + moves + ' taps, ' + edges + ' at an edge)', moves > 150 && edges > 12 && !bad.TU02.length, bad.TU02.slice(0, 12));
  C.check('TU03', 'a button adds its word, the box and its buttons stay', !bad.TU03.length, bad.TU03);
  C.check('TU04', 'the answer of the stock’s profit on the screen', !bad.TU04.length, bad.TU04);
  C.check('TU--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
