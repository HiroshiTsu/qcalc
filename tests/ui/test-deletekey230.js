// QCalc 2.3.0 (fix/delete-key-230, NG-155 to NG-158): ⌫ takes back what a key put in, and nothing typed before it. Every key of every page (and the row above them) that types something, after 5, 2π, x, ans, 5+, ( and
// in an empty field, on one line, in the natural display and in the textbook input:
//   DK01 ⌫ pressed until the field is what it was before the key: it gets there, and never to less on its way
//   DK02 and in one press
//   DK03 the keys n and a (x held) and a function: a product, not a unit or another function
//   DK04 the keys of the page of symbols in the textbook input, filled in: the same expression as on one line (NG-161, NG-162); and mod after a name keeps its space
//   DK-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-deletekey230.js [url] [--only line,natural,book]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), ONLY = ARGS.opt('only', 'line,natural,book').split(',');
const SETS = { line: { natural: false }, natural: { natural: true }, book: { natural: true, textbook: true } };
const BEFORE = [['5'], ['2', 'π'], ['x'], ['ans'], ['5', '+'], ['('], []]; // ([]: an empty field, where a sign goes on from ans)
(async () => {
  const C = counter(), b = await chromium.launch();
  for (const dis of ONLY) {
    const H = await open(b, BASE, C, { lang: 'en', pro: true, h: 915, store: { keymode: 'func', tbopen: true, settings: Object.assign({ auto_rates: false }, SETS[dis]) } }), P = H.page;
    if (dis === 'book') await P.waitForFunction(() => { const m = document.getElementById('mlfield'); return m && m.offsetParent; }, null, { timeout: 30000 });
    const st = () => P.evaluate(() => { const x = document.getElementById('expr'); const m = document.getElementById('mlfield'); return { v: x.value, tex: m && m.offsetParent ? m.getValue('latex') : null, off: !!document.querySelector('.panel.open, #sheet.open') || !!document.getElementById('cform').offsetParent }; });
    const page = async (t) => { await P.evaluate((t) => { const x = document.getElementById('tab-' + t); if (x) x.click(); }, t); await sleep(50); };
    const keys = () => P.evaluate(() => Array.from(document.querySelectorAll('#grid .key, #toolbar .key')).filter((k) => k.offsetParent).map((k) => { const r = k.getBoundingClientRect(); return { t: k.id || k.textContent.trim(), n: k.getAttribute('aria-label') || '', x: r.left + r.width / 2, y: r.top + r.height / 2 }; }));
    const tap = async (q) => { await P.touchscreen.tap(q.x, q.y); await sleep(24); };
    const label = async (t) => { for (const pg of [null, 'num', 'fn']) { if (pg) await page(pg); const q = (await keys()).find((k) => k.t === t); if (q) return tap(q); } throw new Error('no key ' + t); };
    const clear = async () => { await page('num'); await P.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === 'AC'); if (k) k.click(); }); await sleep(20); };
    const bare = (t) => t.replace(/\\placeholder\{\}|\s/g, '').replace(/\\left(?=\()|\\right(?=[.)])\.?/g, '').replace(/\)+$/, ''); // (a bracket MathLive closes by itself, drawn pale: the same, as the field says ())
    // (an empty box in the brackets, or none: the same)
    const lost = [], slow = [], seen = new Set(); let tried = 0;
    const FIELDS = await P.evaluate(() => QalcCore.symbols.KEY_FIELDS.length);
    for (const pg of ['num', 'fn', 'calc', 'mat'].concat(Array.from({ length: FIELDS }, (x, i) => 'sym' + i))) {
      await page(pg.slice(0, 3) === 'sym' ? 'sym' : pg); if (pg.slice(0, 3) === 'sym' && pg !== 'sym0') { const q = (await keys()).find((k) => k.t === '▶' && k.n !== 'Cursor right'); if (q) { await tap(q); await sleep(450); } }
      const K = (await keys()).filter((k) => !/^(?:AC|⌫|=|◀|▶|k-kbd|MC|MR|M\+|M−|⋯|more…|ENTER|)$/.test(k.t) && !/▾$/.test(k.t));
      for (const k of K) {
        if (seen.has(k.t + k.n)) continue; seen.add(k.t + k.n);
        const pre = BEFORE[tried % BEFORE.length]; await clear(); for (const t of pre) await label(t); await page(pg.slice(0, 3) === 'sym' ? 'sym' : pg);
        const old = await st(), was = old.v, back = (z) => (old.tex !== null && z.tex !== null ? bare(z.tex) === bare(old.tex) : z.v.trim() === was.trim()); await tap(k); const now = await st();
        if (now.off) { await P.evaluate(() => window.qalcBack()); await sleep(320); continue; }
        if (now.v === was && now.tex === old.tex) continue;
        tried++;
        const del = (await keys()).find((q) => q.t === '⌫'); let z = now, n = 0; const way = [now.v];
        if (!del) { await page('num'); }
        const d = del || (await keys()).find((q) => q.t === '⌫');
        while (!back(z) && n < 14 && (z.v.length || z.tex)) { await tap(d); n++; z = await st(); way.push((z.v || '') + (dis === 'book' ? ' ‹' + z.tex + '›' : '')); }
        const what = k.t + ' after ' + pre.join('') + ': ' + way.map((x) => JSON.stringify(x)).join(' → ');
        if (!back(z)) lost.push(what); else if (n > 1) slow.push(n + ' ' + what);
      }
    }
    C.check('DK01', dis + ': ' + tried + ' keys, each taken back by ⌫ with nothing before it lost', tried > 60 && !lost.length, lost.slice(0, 12));
    C.check('DK02', dis + ': in one press', !slow.length, slow.slice(0, 20));
    if (dis !== 'book') {
      const got = [];
      for (const [l, f] of [['n', 'sin'], ['a', 'cos'], ['t', 'ln']]) {
        await clear(); await page('fn'); const x = (await keys()).find((q) => q.t === 'x');
        await P.evaluate(() => 0); await P.mouse.move(x.x, x.y); await P.mouse.down(); await sleep(650); await P.mouse.up(); await sleep(80);
        const q = await P.evaluate((l) => { const k = Array.from(document.querySelectorAll('#varpop .key, .varpop .key, .var-pop .key')).find((e) => e.textContent.trim() === l); if (!k) return null; const r = k.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, l);
        if (q) await tap(q); await label(f); got.push((await st()).v);
      }
      C.check('DK03', dis + ': n and a (x held), then a function: apart', got.length === 3 && got.every((v) => /^\\?\p{L} ?(?:sin|cos|ln)\(/u.test(v)) && / cos/.test(got[1]), got);
    }
    // DK04: the same key in the textbook input and on one line, its boxes filled in with 2, 3 …: the same expression
    if (dis === 'book') {
      const odd = await P.evaluate(async () => {
        const S = QalcCore.symbols, wait = (ms) => new Promise((r) => setTimeout(r, ms)), mf = document.getElementById('mlfield'), ex = document.getElementById('expr'), out = [], seen = new Set(), LEAVE = /^(?:sum|product|integrate|diff|limit|identity|transpose|det|trace|dot|cross|dsolve)\(|^[{\[(‖]|^[∈∉⊂⊆⊃⊇∪∩∖∁¬∧∨⊻⇒⇔→∠⁄∜]$|:=|^arc(?:min|sec)$|^exp\(/; // (of sets, forms of their own, or written in another way: e² for exp(2))
        const key = (t) => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === t), press = (k) => { for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true, cancelable: true, pointerId: 1 })); };
        for (const f of S.KEY_FIELDS.filter((x) => x !== 'mine')) {
          localStorage.setItem('qalc.symfield', JSON.stringify(f));
          for (const k of S.keysOf(f, { pins: [], recent: [] }, 'en')) {
            if (seen.has(k.ins) || LEAVE.test(k.ins) || k.form) continue; seen.add(k.ins);
            document.getElementById('tab-num').click(); press(key('AC')); await wait(10); press(key('5'));
            document.getElementById('tab-sym').click(); await wait(20);
            const b = Array.from(document.querySelectorAll('#grid .sym-key')).find((x) => x.textContent.trim() === k.label); if (!b) { out.push('no key ' + k.label); continue; }
            press(b); await wait(12);
            document.getElementById('tab-num').click(); await wait(8);
            let line = '5' + k.ins, n = 1; const nCr = QalcCore.typed.chosenFrom('5', k.ins), inside = k.back > 0 && !nCr; if (nCr) line = 'n' + (nCr.includes('C') ? 'comb' : 'perm'); // ((2.6.0, NG-1402) 5 ₙCᵣ 2, in the order it is said: of 5, 2)
            if (inside) line = '5' + k.ins.slice(0, k.ins.length - k.back) + '2' + k.ins.slice(k.ins.length - k.back).replace(/, (?=\))/, () => ', ' + (++n + 1));
            press(key('2')); await wait(12); for (let i = 1; i < n; i++) { mf.executeCommand('moveToNextPlaceholder'); press(key(String(i + 2))); await wait(12); }
            if (nCr) line = line.slice(1) + '(5, 2)'; else if (!inside) line += '2';
            const got = ex.value, P = QalcCore.tree.parse(got);
            if (P.k === 'refused' || (P.k === 'other' && QalcCore.tree.parse(line).k !== 'other') || !(QalcCore.typed.sameText(got, line) || got.replace(/[\s·×\\]/g, '') === line.replace(/[\s·×\\]/g, ''))) out.push(k.label + ': ' + got + ' for ' + line);
          }
        }
        return out;
      });
      C.check('DK04', 'book: a key of the symbols, filled in: what it is on one line', !odd.length, odd);
    }
    await H.ctx.close();
  }
  C.check('DK--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
