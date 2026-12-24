// (2.3.0, D-172) RPN against a stack worked out here: keys tapped one after another without waiting for the answers, as on a calculator.
//   RW01 the stack is what the keys give (numbers, + − × ÷, %, √, x↔y, Drop, ENTER again, ↶)   RW02 a key is never lost while the one before is worked out   RW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-rpnwalk230.js [--seeds 1-9] [--say]
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), SAY = process.argv.includes('--say');
const k = process.argv.indexOf('--seeds'), [S0, S1] = (k > 0 ? process.argv[k + 1] : '1-6').split('-').map(Number);
const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const LAG = Number(process.env.LAG || 120);
const C = counter('RW'), bad = [], lost = [];
(async () => {
  const b = await chromium.launch(); let n = 0, m = 0;
  for (let seed = S0; seed <= S1; seed++) {
    const R = rng(seed * 104729), pick = (a) => a[Math.floor(R() * a.length)], mode = ['line', 'natural', 'book'][seed % 3];
    const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, pro: true, settings: { natural: mode !== 'line', textbook: mode === 'book', rpn: true, auto_rates: false, numfmt: 'dot' } }), p = H.page;
    if (mode === 'book') await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
    await sleep(1500);
    // (every reply of the engine a little later, in their order, as on a slow phone: LAG=ms)
    await p.evaluate((lag) => { const B = window.QalcBridge, q = []; let on = false; const next = () => { const m = q.shift(); if (!m) { on = false; return; } on = true; setTimeout(() => { m[1](m[2]); next(); }, lag); }; for (const k of ['receiveText', 'receiveEvent']) { const f = B[k].bind(B); B[k] = (t) => { q.push([k, f, t]); if (!on) next(); }; } }, LAG);
    const tap = (t) => p.evaluate((t) => { const x = [...document.querySelectorAll('#grid .key, #toolbar .key, #rpnbar button, .rpn-bar button, #rpnstack button')].filter((x) => x.offsetParent), k = x.find((y) => y.textContent.trim() === t) || x.find((y) => y.textContent.trim().startsWith(t) && t.length > 2); if (!k) return x.map((y) => y.textContent.trim()).join(' '); for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch' })); if (k.tagName === 'BUTTON' && !k.classList.contains('key')) k.click(); return ''; }, t); // text-ok: the signs of the keys, the page in English
    for (let round = 0; round < 6; round++) {
      let st = [], typed = ''; const keys = [], fast = round % 2 === 1;
      await tap('AC'); await sleep(150); for (let i = 0; i < 12; i++) { const c = await p.evaluate(() => document.querySelectorAll('#rpnstack .rpn-row:not(.empty)').length); if (!c) break; const e = await tap('Drop'); if (e) throw new Error('no Drop: ' + e); await sleep(120); }
      const press = async (t) => { keys.push(t); const e = await tap(t); if (e) throw new Error('no key ' + t + ': ' + e); await sleep(fast ? 25 : 60); if (!fast && !/^[0-9.]$/.test(t)) for (let i = 0; i < 40; i++) { await sleep(60); if (!(await p.evaluate(() => !!(window.QalcBusy && window.QalcBusy())))) break; } if (!fast && !/^[0-9.]$/.test(t)) await sleep(450); };
      const push = () => { if (typed) { st.push(Number(typed)); typed = ''; } };
      for (let i = 0; i < 14; i++) {
        const have = st.length + (typed ? 1 : 0), op = have >= 2 && R() < 0.5 ? pick(['+', '−', '×', '÷']) : have >= 1 && R() < 0.25 ? pick(['%', '√', 'x↔y', 'ENTER']) : 'num';
        if (op === 'num') { if (typed) { push(); await press('ENTER'); } typed = pick(['7', '12', '3.5', '0.25', '45', '9', '2']); for (const c of typed) await press(c); continue; }
        if (op === 'x↔y' && have < 2) continue;
        if (op === 'ENTER') { if (typed) push(); else st.push(st[st.length - 1]); await press('ENTER'); continue; }
        push(); const x = st[st.length - 1], y = st[st.length - 2]; if ((op === '÷' && !x) || (op === '√' && x < 0) ) continue;
        if (op === '%' || op === '√') st.splice(-1, 1, op === '√' ? Math.sqrt(x) : x / 100); else if (op === 'x↔y') st.splice(-2, 2, x, y); else st.splice(-2, 2, op === '+' ? y + x : op === '−' ? y - x : op === '×' ? y * x : y / x);
        await press(op);
      }
      if (typed) { push(); await press('ENTER'); }
      await sleep(fast ? 2500 + 25 * LAG : 700 + 5 * LAG);
      const got = await p.evaluate(() => JSON.parse(localStorage.getItem('qalc.rpn').replace(/^\u0001g\d+\u0001/, '')).stack.map((x) => { const h = JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^\u0001g\d+\u0001/, '')).find((q) => q.n === x.n); return String((h && h.result) || x.v); }));
      const val = (t) => { t = t.replace(/−/g, '-').split(/ [=≈] /).pop().replace(/E/, 'e'); const f = /^(-?[\d.e+-]+)\/(\d+)$/.exec(t); return f ? f[1] / f[2] : Number(t); };
      fast ? m++ : n++; const ok = got.length === st.length && got.every((g, i) => Number.isNaN(val(g)) || Math.abs(val(g) - st[i]) <= 1e-9 * Math.max(1, Math.abs(st[i])));
      if (!ok) { (fast ? lost : bad).push([seed, mode, keys.join(' '), 'is', got, 'for', st]); if (SAY) console.log('NG', JSON.stringify([seed, mode, fast, keys.join(' '), got, st])); }
    }
    await H.ctx.close();
  }
  C.check('RW01', n + ' rows of keys, each after the answer of the one before', n > 2 && !bad.length, bad.slice(0, 8));
  C.check('RW02', m + ' rows tapped quickly', m > 2 && !lost.length, lost.slice(0, 8));
  C.check('RW--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
