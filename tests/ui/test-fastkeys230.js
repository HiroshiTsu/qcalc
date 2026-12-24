// (2.3.0, D-172, NG-660) Keys tapped quickly, = among them, with the engine's answers a little late, as on a slow phone: 12 + 3 = × 2 = 5 + 1 =.
//   FK02 a line of the history edited, = and the next expression at once: the line in its place, the next expression a new line
//   FK01 each line of the history is what the keys say: a sign after = goes on from that answer, a digit begins a new expression, ⌫ takes one thing away   FK-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fastkeys230.js [--seeds 1-6] [--say]   (LAG=ms, GAP=ms between two keys)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), SAY = process.argv.includes('--say');
const k = process.argv.indexOf('--seeds'), [S0, S1] = (k > 0 ? process.argv[k + 1] : '1-6').split('-').map(Number), LAG = Number(process.env.LAG || 120), GAP = Number(process.env.GAP || 25);
const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const C = counter('FK'), bad = [], bad2 = []; let n = 0, edits = 0;
(async () => {
  const b = await chromium.launch();
  for (let seed = S0; seed <= S1; seed++) {
    const R = rng(seed * 15485863), pick = (a) => a[Math.floor(R() * a.length)], mode = ['line', 'natural', 'book'][seed % 3];
    const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { natural: mode !== 'line', textbook: mode === 'book', auto_rates: false, numfmt: 'dot', auto_ans: true } }), p = H.page, cdp = await H.ctx.newCDPSession(p);
    if (mode === 'book') await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
    await sleep(1500);
    await p.evaluate((lag) => { const B = window.QalcBridge, q = []; let on = false; const next = () => { const m = q.shift(); if (!m) { on = false; return; } on = true; setTimeout(() => { m[1](m[2]); next(); }, lag); }; for (const k of ['receiveText', 'receiveEvent']) { const f = B[k].bind(B); B[k] = (t) => { q.push([k, f, t]); if (!on) next(); }; } }, LAG);
    let way = 0; const KEY = { '−': '-', '×': '*', '÷': '/', '=': 'Enter', '⌫': 'Backspace' };
    const tap = async (t) => { if (way && t !== 'AC') { const k = KEY[t] || t; if (way === 2 && k.length === 1) await cdp.send('Input.insertText', { text: k }); else await p.keyboard.press(k); await sleep(GAP); return; } const e = await p.evaluate((t) => { const k = [...document.querySelectorAll('#grid .key')].find((x) => x.offsetParent && x.textContent.trim() === t); if (!k) return 'no key'; for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch' })); return ''; }, t); if (e) throw new Error(e + ' ' + t); await sleep(GAP); }; // text-ok: the signs of the keys
    for (let round = 0; round < 6; round++) {
      way = round % 3; if (way) await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus());
      const was = (await H.lines()).length, keys = [], want = []; let ans = null;
      await tap('AC');
      for (let i = 0; i < 4; i++) {
        const on = ans !== null && R() < 0.5, e = []; let x = on ? ans : null;
        const num = async () => { const t = pick(['7', '12', '3.5', '45', '9', '2']); for (const c of t) { await tap(c); keys.push(c); } if (R() < 0.2) { const w = pick(['8', '6']); await tap(w); await tap('⌫'); keys.push(w, '⌫'); } return Number(t); };
        if (!on) x = await num();
        let sum = 0, term = x; const m = 1 + Math.floor(R() * 2);
        for (let j = 0; j < m; j++) { const op = pick(['+', '−', '×', '÷']); await tap(op); keys.push(op); const y = await num(); if (op === '+' || op === '−') { sum += term; term = op === '+' ? y : -y; } else term = op === '×' ? term * y : term / y; }
        await tap('='); keys.push('='); ans = sum + term; want.push(ans); n++;
      }
      await sleep(2500 + LAG * 30);
      const got = (await H.lines()).slice(was).map((h) => String(h.result)), val = (t) => { t = t.replace(/−/g, '-').split(/ [=≈] /).pop().replace(/E/, 'e'); const f = /^(-?\d+)\/(\d+)$/.exec(t); return f ? f[1] / f[2] : Number(t); };
      if (got.length !== want.length || !got.every((g, i) => Math.abs(val(g) - want[i]) <= 1e-9 * Math.max(1, Math.abs(want[i])))) { bad.push([seed, mode, ['tapped', 'keyboard', 'phone keyboard'][way], keys.join(' '), 'is', got, 'for', want, (await H.lines()).slice(was).map((h) => h.expr)]); if (SAY) console.log('NG', JSON.stringify(bad[bad.length - 1])); }
    }
    // FK02
    for (const box of [true, false]) {
      await H.back(); way = 0; await tap('AC'); await H.calc('12+3'); await H.calc('7'); await sleep(1200); const was = await H.lines();
      await p.evaluate(() => { const l = [...document.querySelectorAll('#history .h-item:not(.h-kept)')].filter((x) => x.offsetParent), it = l[l.length - 1], e = it.querySelector('.h-expr'), q = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: q.x + 5, clientY: q.y + 5 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); }); await sleep(900);
      if (box) { await p.evaluate(() => { const c = document.querySelector('.h-cell'); c.focus(); c.setSelectionRange(c.value.length, c.value.length); }); way = 1; }
      for (const t of ['0', '=', '5', '+', '1', '=']) await tap(t);
      await sleep(1500 + LAG * 20); if (await H.sheetKey('all')) await sleep(1500 + LAG * 40);
      const now = await H.lines(), got = now.slice(-3).map((h) => h.expr + '=' + h.result); edits++;
      if (now.length !== was.length + 1 || got.join(' ') !== '12+30=42 7=7 5+1=6') { bad2.push([seed, mode, box ? 'in the box' : 'with the keys', got]); if (SAY) console.log('NG', JSON.stringify(bad2[bad2.length - 1])); }
    }
    await H.ctx.close();
  }
  C.check('FK01', n + ' expressions tapped quickly', n > 20 && !bad.length, bad.slice(0, 8));
  C.check('FK02', edits + ' lines edited, and the next expression at once', edits >= 2 && !bad2.length, bad2.slice(0, 6));
  C.check('FK--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
