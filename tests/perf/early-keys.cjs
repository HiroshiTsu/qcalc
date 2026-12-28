// How long a key pressed as soon as the keys are there takes to stand in the field (2.3.2, item 47), and when the answer of the first = comes: digits every 90 ms from the first screen on, then + 1 =.
//   node tests/perf/early-keys.cjs K N address…      K: the processor slowed K times; N: starts of each, by turns; BIG=1: 1,000 lines of history and 40 sheets of notes
const { chromium } = require('playwright'), [K, N, ...U] = process.argv.slice(2), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const LINES = Array.from({ length: process.env.BIG ? 1000 : 20 }, (_, i) => ({ expr: '√(' + (i + 2) + ')', result: String(Math.sqrt(i + 2)).slice(0, 14), n: i + 1, approx: true, base: 10, angle: 'rad', msgs: [] }));
const NOTES = { v: 1, list: Array.from({ length: process.env.BIG ? 40 : 1 }, (_, k) => ({ id: 'm' + k, title: 'Notes ' + k, text: Array.from({ length: 200 }, (_, i) => 'x' + i + ' = ' + i + ' * 1.08 + ' + k).join('\n'), t: 1 })) };
const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
(async () => {
  const b = await chromium.launch(), out = U.map(() => ({ first: [], worst: [], ready: [], answer: [], lost: 0 }));
  for (let i = 0; i < Number(N); i++) for (let k = 0; k < U.length; k++) {
    const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, hasTouch: true, isMobile: true, locale: 'ja-JP' }), p = await ctx.newPage(), o = out[k];
    await p.addInitScript(([h, n]) => { if (!localStorage.getItem('qalc.lang')) { localStorage.setItem('qalc.lang', '"ja"'); localStorage.setItem('qalc.news', '"9.9.9"'); localStorage.setItem('qalc.settings', '{"auto_rates":false}'); localStorage.setItem('qalc.history', h); localStorage.setItem('qalc.notes', n); localStorage.setItem('qstart.files', 'words-ja.js'); }
      window.__late = []; window.__t = {};
      const see = () => { if (!window.__t.keys && document.querySelector('#grid .key')) window.__t.keys = performance.now(); if (!window.__t.ready && window.QC && QC.start && QC.start.times && QC.start.times().engine) window.__t.ready = performance.now(); const e = document.querySelector('.entry.kept'); if (!window.__t.answer && e) window.__t.answer = performance.now(); setTimeout(see, 4); }; see();
      window.addEventListener('pointerup', (e) => { if (e.target.closest && e.target.closest('.key')) setTimeout(() => window.__late.push(performance.now() - e.timeStamp), 0); }, true); }, [JSON.stringify(LINES), JSON.stringify(NOTES)]);
    const s = await ctx.newCDPSession(p); await s.send('Emulation.setCPUThrottlingRate', { rate: Number(K) });
    await p.goto(U[k], { waitUntil: 'commit' }); await p.waitForSelector('#grid .key');
    const at = await p.evaluate(() => { const o = {}; for (const x of document.querySelectorAll('#grid .key')) { const r = x.getBoundingClientRect(); o[x.textContent.trim()] = [r.x + r.width / 2, r.y + r.height / 2]; } return o; });
    const KEYS = [...'12345678', '+', '1', '=']; const t0 = await p.evaluate(() => performance.now()), jobs = [];
    for (const key of KEYS) { jobs.push(p.touchscreen.tap(...at[key]).catch(() => { })); await sleep(90); } await Promise.all(jobs);
    await p.waitForFunction(() => window.__t.answer, null, { timeout: 30000 }).catch(() => { });
    const r = await p.evaluate(() => ({ late: window.__late, t: window.__t, v: document.getElementById('expr').value }));
    if (r.v.replace(/\D/g, '') !== '123456781') o.lost++;
    o.first.push(r.late[0]); o.worst.push(Math.max(...r.late)); o.ready.push(r.t.ready - r.t.keys); o.answer.push((r.t.answer || NaN) - r.t.keys); if (t0 < 0) break; await ctx.close();
  }
  U.forEach((u, k) => { const o = out[k]; console.log(u, 'ms from the key to the field: the first', med(o.first).toFixed(0), ' the slowest', med(o.worst).toFixed(0), '(at most ' + Math.max(...o.worst).toFixed(0) + ')  after the keys are there: the engine', med(o.ready).toFixed(0), ' the first answer', med(o.answer).toFixed(0), ' not all there:', o.lost + '/' + N); });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
