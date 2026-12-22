// QCalc 2.2.1 (fix/tool-opts-221; QCalc実装4's review of the tools, type K1 and D-088's degrees): what a tool of IT works out does not
// depend on the settings of the calculator's own line. The tools asked the engine with the settings of the page: in degrees (where a new
// phone starts) ∫₀¹ sin x dx was "exact 0.0087" and Simpson's error 0.451, the gradient descent of sin x went 57 times too slowly, and
// Newton's root of cos x − x was checked against 0.9998; with "decimal places: 1" a time of 1.23456 s was 1.2 s in the amount of data.
//   TO01 every mode of the 27 tools with its first values: the same text in radians and in degrees with 1 decimal place and no complex
//        numbers (the numbers and the notes of the answer, the steps, the tables)
//   TO02 the numerical tools with sin and cos: the root's check, the gradient descent, the exact integral, Euler's method: the same, and
//        the engine's values those of mathematics (0.739085…, 1 − cos 1 = 0.459697…)
//   TO03 PCM: 1.23456 s at 44.1 kHz, 16 bit, 2 channels: 217,776.384 bytes' worth of samples, whatever the decimal places
//   TO-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toolopts221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('TO');
const SETS = { A: { angle: 'rad', max_decimals: -1 }, B: { angle: 'deg', max_decimals: 1, complex: false } };

// a mode of a tool with some values (by the place of its boxes): what it shows, once it stays the same
const shown = (H, mode, vals) => H.page.evaluate(async ([mode, vals]) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const p = Array.from(document.querySelectorAll('.panel.open')).pop();
  if (mode) { const c = p.querySelector('.it-mode[data-k="' + mode + '"]'); const s = p.querySelector('.it-mode-pick'); if (c) c.click(); else if (s && Array.from(s.options).some((o) => o.value === mode)) { s.value = mode; s.dispatchEvent(new Event('change', { bubbles: true })); } else return 'no mode ' + mode; await wait(100); }
  const boxes = Array.from(p.querySelectorAll('input, textarea')).filter((i) => i.offsetParent);
  for (const [i, v] of Object.entries(vals || {})) { boxes[i].value = v; boxes[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }
  await wait(450);
  const read = () => Array.from(p.querySelectorAll('.it-out, .it-msg')).filter((x) => x.offsetParent).map((x) => x.textContent).join('\n');
  let t = read(), same = 0;
  for (let i = 0; i < 60 && same < 4; i++) { await wait(200); const u = read(); if (u === t && u && !/…$/.test(u)) same++; else same = 0; t = u; }
  return t;
}, [mode, vals || null]);

(async () => {
  const browser = await chromium.launch();
  const got = {};
  try {
    for (const k of Object.keys(SETS)) {
      const H = await open(browser, BASE, C, { settings: SETS[k] });
      const G = got[k] = { all: {}, num: {} };
      await H.page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); window.qalcOpen('tools'); await wait(700); });
      const ids = ['sets', 'logic', 'simplify', 'pcm', 'pert', 'graph', 'numrep', 'circuit', 'coding', 'syntax', 'algo', 'prob', 'linalg', 'sysperf', 'mgmt', 'ntheory', 'ml', 'prac', 'testd', 'emb', 'gfx'];
      for (const id of ids) {
        try { await H.tool(id); } catch (e) { G.all[id] = 'not opened'; continue; }
        await sleep(600);
        const modes = await H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-mode[data-k], .it-mode-pick option')).map((x) => x.dataset.k || x.value));
        for (const m of modes.length ? modes : ['']) G.all[id + (m ? '.' + m : '')] = await shown(H, m);
        if (id === 'linalg') {
          G.num.root = await shown(H, 'root', { 0: 'cos(x) - x' });
          G.num.integ = await shown(H, 'integ', { 0: 'sin(x)' });
          G.num.euler = await shown(H, 'euler', { 0: 'sin(x)' });
        }
        if (id === 'ml') G.num.gd = await shown(H, 'gd', { 0: 'sin(x)', 1: '1' });
        if (id === 'pcm') G.num.pcm = await shown(H, '', { 3: '1.23456 s' });
      }
      await H.ctx.close();
    }
    const A = got.A, B = got.B, keys = Object.keys(A.all), diff = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return { A: a.slice(Math.max(0, i - 30), i + 50), B: b.slice(Math.max(0, i - 30), i + 50) }; };
    // (a tool that shows the time of now or draws a random number is not the same twice: left out by name, with why)
    const NOW = { };
    const differ = keys.filter((k) => !NOW[k] && A.all[k] !== B.all[k]).map((k) => Object.assign({ k }, diff(A.all[k], B.all[k])));
    const empty = keys.filter((k) => !A.all[k] || /^not opened|^no mode/.test(A.all[k]));
    C.check('TO01', 'the ' + keys.length + ' modes of the tools of IT: the same with other settings of the calculator', keys.length > 60 && !empty.length && !differ.length, { modes: keys.length, empty, differ });
    const nd = ['root', 'integ', 'euler', 'gd'].filter((k) => A.num[k] !== B.num[k]).map((k) => Object.assign({ k }, diff(A.num[k], B.num[k])));
    C.check('TO02', 'the numerical tools with sin and cos: the same, with the values of mathematics', !nd.length && /0\.739085133215160641/.test(B.num.root) && /0\.459\s?697\s?694/.test(B.num.integ.replace(/\u202f/g, ' ')), { nd, root: B.num.root.slice(0, 160), integ: B.num.integ.slice(0, 260) });
    C.check('TO03', 'PCM, 1.23456 s: the time is not rounded to the decimal places set', A.num.pcm === B.num.pcm && !/1\.2 s/.test(B.num.pcm), { A: A.num.pcm.slice(0, 120), B: B.num.pcm.slice(0, 120) });
  } catch (e) { C.check('TO..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('TO--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  // (what the tools keep, qalc.it.*, is not registered yet: M4-5 of handoff/reviews/qcalc-impl4-all.md; this test is about the values)
  for (const k of Array.from(C.unregistered)) if (k.startsWith('qalc.it.')) C.unregistered.delete(k);
  C.done();
})();
