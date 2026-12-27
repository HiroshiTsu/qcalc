// QCalc 2.2.1, fix/walk-last-221: what the random walk found with the seeds 4600 to 4778.
//   WL01 (NG-611) the tabs of the lists (Functions, Units, Constants, My own): no word broken, 10 languages, 320 to 393 px, the letters of the phone 1 and 1.3 times
//   WL02 (NG-610) area: the same function chosen twice is so after a start too (it was the x axis or the next function)
//   WL03 (NG-609) graphs: "," alone is not understood (two vertices named undefined)
//   WL04 (NG-613, fix/walk-b2-221) the natural display: after = the expression and its #n stand over the answer (x + 1: the answer stood alone); (NG-615) and no "…" of the notation over #n (a long one)
//   WL05 (NG-612) an answer of two lines with room for one (320 × 640): the "…" does not stand over its end (= Si(1) …)
//   WL06 (NG-614) π.8, 1/π.5 and 0x7B.C typed, then the decimal comma: the lines typed again as they are shown are the same, and the file of the history keeps them
//   WL07 (NG-616) the bar with the answer at the bottom of a tool: a name of one long word is whole (German, 320 px, the letters 1.3 times)
//   WL08 (NG-617) the answers of a circle kept in the history: the file of the history is written with no word, and read back in its place #n is the same
//   WL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-walklast221.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877), C = counter('WL');
(async () => {
  const browser = await chromium.launch(), BASIC = { natural: false, auto_rates: false, numfmt: 'dot' };
  const tool = async (p, id) => { await p.evaluate(() => window.qalcOpen('tools')); await p.waitForFunction((id) => { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) r.click(); return !!r; }, id, { timeout: 20000 }); await sleep(4000); };
  try {
    const bad = []; let n = 0;
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'ko', 'zh-TW', 'pt-BR', 'id', 'it']) for (const w of [320, 360, 393]) for (const scale of [1, 1.3]) {
      const H = await open(browser, BASE, C, { w, h: 740, lang, store: Object.assign({ settings: BASIC }, scale > 1 ? { 'dev.fontscale': scale } : {}) });
      await H.page.evaluate(() => { document.getElementById('btn-menu').click(); document.querySelector('#drawer [data-menu="lists"]').click(); }); await H.page.waitForSelector('.list-tabs button', { timeout: 20000 }); await sleep(300);
      // (each word on one line: its boxes are at one height)
      const l = await H.page.evaluate(() => Array.from(document.querySelectorAll('.list-tabs button'), (b) => { const t = document.createTreeWalker(b, 4).nextNode(), out = []; if (!t) return []; for (const m of t.data.matchAll(/[^\s\u2010-]+/g)) { if (/[\u3040-\u9fff\uac00-\ud7af]/.test(m[0])) continue; const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); if (new Set(Array.from(r.getClientRects(), (q) => Math.round(q.top))).size > 1) out.push(m[0]); } if (b.scrollWidth > b.clientWidth + 1) out.push(t.data + ' >'); return out; }).flat());
      n++; if (l.length) bad.push([lang, w, scale, l]); await H.ctx.close();
    }
    C.check('WL01', 'the tabs of the lists, ' + n + ' screens', !bad.length, bad);
    let H = await open(browser, BASE, C, { store: { settings: BASIC } }), p = H.page; const two = () => p.evaluate(() => Array.from(document.querySelectorAll('.area-common select'), (s) => s.value).join());
    await tool(p, 'area2d'); const f0 = await two();
    await p.evaluate(() => { const s = document.querySelectorAll('.area-common select')[1]; s.value = '0'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(2500); const f1 = await two();
    await p.evaluate(() => window.qalcPause()); await sleep(400); await p.reload(); await sleep(3000); await tool(p, 'area2d'); const f2 = await two(); await H.ctx.close();
    C.check('WL02', 'the same function twice', f0 === '0,1' && f1 === '0,0' && f2 === '0,0', { f0, f1, f2 });
    H = await open(browser, BASE, C, { store: { settings: BASIC } }); p = H.page; await tool(p, 'graph');
    await p.evaluate(() => { const t = document.querySelector('.panel.open textarea.it-in'); t.value = ','; t.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(900);
    const t = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().textContent); await H.ctx.close();
    C.check('WL03', 'a comma alone', /Not understood: ,/.test(t) && !/undefined/.test(t), (/.{0,60}(?:undefined|Not understood).{0,40}/.exec(t) || [t.slice(0, 200)])[0]);
    const sizes = []; for (const [w, h] of [[360, 740], [900, 1000], [740, 360]]) {
      H = await open(browser, BASE, C, { w, h, store: { settings: { natural: true, auto_rates: false, numfmt: 'dot' } } }); await H.calc('x+1'); await sleep(900);
      sizes.push(await H.page.evaluate(() => [document.getElementById('expr'), document.getElementById('keptno')].map((e) => { const r = e.getBoundingClientRect(), b = e.closest('.wscroll').getBoundingClientRect(); return Math.round(Math.min(r.width, b.width)) + '×' + Math.round(Math.min(r.height, b.height)); }))); await H.ctx.close();
    }
    H = await open(browser, BASE, C, { w: 360, h: 740, store: { settings: { natural: true, auto_rates: false, numfmt: 'dot' } } }); await H.calc('1/3+123456789+123456789+123456789+987654321'); await sleep(900); const dots = await H.page.evaluate(() => Array.from(document.querySelectorAll('.mv-more')).filter((e) => e.offsetParent).length); await H.ctx.close();
    C.check('WL04', 'natural display, after =', sizes.every((q) => q.every((x) => x.split('×').every((n) => Number(n) >= 12))) && !dots, { sizes, dots });
    H = await open(browser, BASE, C, { w: 320, h: 640, store: { settings: BASIC } }); await H.calc('integrate(sin(x)/x,0,1)'); await sleep(1500);
    const e = await H.page.evaluate(() => { const v = document.getElementById('preview'), l = v.querySelector('.r-line'), g = document.createRange(); if (!l) return null; g.selectNodeContents(l); const end = Math.max(...Array.from(g.getClientRects(), (r) => r.right)), dots = parseFloat(getComputedStyle(v, '::after').width) || 0; return { cls: v.className, text: l.textContent, room: Math.round(v.getBoundingClientRect().right - end), dots: Math.round(dots + parseFloat(getComputedStyle(v, '::after').paddingLeft || 0)) }; }); await H.ctx.close();
    C.check('WL05', 'the end of the line and the "…"', !!e && (!/kept-more/.test(e.cls) || e.room >= e.dots - 9), e || 'no answer: Si(1) is worked out by Giac; is the server started with DEV_GIAC (tests/server/dev_server.py)?');
    H = await open(browser, BASE, C, { store: { settings: BASIC } }); p = H.page; const L = ['3π.8', '1/π.5', '(2).5^2', '0x7B.C'], one = [], again = []; for (const x of L) one.push((await H.calc(x)).result); await H.numfmt('comma'); await sleep(800);
    await p.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(500);
    const lines = await p.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item .h-expr'), (x) => x.textContent)); for (const x of lines) again.push((await H.calc(x)).result);
    const csv = await H.exportCsv().catch((x) => String(x.message).slice(0, 80)); await H.ctx.close();
    C.check('WL06', 'the decimal comma', one.join('|') === again.join('|') && one.length === 4 && /π0,8/.test(csv), { lines, one, again, csv: csv.slice(0, 80) });
    H = await open(browser, BASE, C, { w: 320, h: 640, lang: 'de', numfmt: 'comma', store: { settings: { natural: false, auto_rates: false, numfmt: 'comma' }, 'dev.fontscale': 1.3 } }); p = H.page; await tool(p, 'yield');
    await p.evaluate(() => document.querySelector('.panel.open .rev-ex .area-chip').click()); await sleep(2500);
    const pin = await p.evaluate(() => { const n = document.querySelector('.panel.open .pin-ans:not([hidden]) .pin-name'), v = document.querySelector('.panel.open .pin-ans:not([hidden]) .pin-val'); return n ? { name: n.textContent, cut: n.scrollWidth - n.clientWidth, value: v.textContent, vcut: v.scrollWidth - v.clientWidth } : null; }); await H.ctx.close();
    C.check('WL07', 'the bar of the answer', !!pin && pin.cut <= 1 && pin.vcut <= 1, pin);
    H = await open(browser, BASE, C, { store: { settings: BASIC } }); p = H.page; await tool(p, 'flat');
    for (const i of [0, 1]) { await p.evaluate((i) => Array.from(document.querySelectorAll('.panel.open .geo-row')).filter((x) => x.offsetParent && x.querySelector('.geo-val'))[i].click(), i); await sleep(700); await p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.dataset.key === 'keep' || x.dataset.k === 'keep' || x.dataset.act === 'keep').click()); await sleep(1500); }
    const file = await H.exportCsv().catch((x) => String(x.message).slice(0, 80)), kept = (await H.lines()).map((x) => [x.result, x.input]), v1 = (await H.calc('#1+0')).result; await H.ctx.close();
    C.check('WL08', 'a shape kept, and the file', kept.length === 2 && /12\.5664/.test(file) && /12\.5663706143592/.test(v1), { kept, v1, file: file.slice(0, 60) });
    // (NG-618) "Make a solid" left open is open at each start, not at the first alone
    H = await open(browser, BASE, C, { store: { settings: BASIC } }); p = H.page; await tool(p, 'revolution'); await sleep(2500); const opens = [];
    for (let i = 0; i < 3; i++) { await p.evaluate(() => window.qalcPause && window.qalcPause()); await p.reload(); await sleep(3500); await tool(p, 'area2d'); await sleep(3000); opens.push(await p.evaluate(() => { const b = document.querySelector('.rev-box'); return b ? !b.hidden : null; })); }
    await H.ctx.close(); C.check('WL09', 'the solid left open', opens.join() === 'true,true,true', opens);
  } catch (e) { C.check('WL..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('WL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
