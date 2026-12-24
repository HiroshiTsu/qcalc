// (2.3.0, D-172) The expression worked on with a keyboard, against a plain editor: the same keys pressed in the page and in a small model of a text field.
//   KB01 the field holds just what the model holds: nothing more is deleted, nothing is lost   KB02 the answer is that of the model's text put in whole
//   KB03 the same in the box of a line of the history being edited (the line replaced, its number kept)   KB04 a word composed (Japanese) at any place, cancelled or taken
//   KB05 pasted at any place, over a selection, cut and pasted   KB-- no page errors
// On one line, in the natural display and in the textbook input (there the answer only).
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-kbinput230.js [--seeds 1-6] [--say]
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), SAY = process.argv.includes('--say');
const k = process.argv.indexOf('--seeds'), [S0, S1] = (k > 0 ? process.argv[k + 1] : '1-6').split('-').map(Number), ROUNDS = Number(process.env.ROUNDS || 12);
const C = counter('KB'), bad = { 1: [], 2: [], 3: [], 4: [], 5: [] }, n = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const flat = (t) => String(t).normalize('NFKC').replace(/[−‐–]/g, '-').replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/[\s\u200b]/g, '');
(async () => {
  const b = await chromium.launch();
  for (let seed = S0; seed <= S1; seed++) {
    const R = rng(seed * 7919), pick = (a) => a[Math.floor(R() * a.length)];
    const mode = ['line', 'natural', 'book'][seed % 3], H = await open(b, BASE, C, { lang: seed % 2 ? 'en' : 'ja', w: 411, h: 926, settings: { natural: mode !== 'line', textbook: mode === 'book', auto_ans: false } }), p = H.page, cdp = await H.ctx.newCDPSession(p);
    if (mode === 'book') await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
    await sleep(500);
    H.clear = () => p.evaluate(() => { const k = [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === 'AC'); for (const e of ['pointerdown', 'pointerup']) k.dispatchEvent(new PointerEvent(e, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch' })); k.click(); }); // text-ok: AC in every language
    const num = () => pick(['7', '12', '3.5', '0.25', '45', '128', '9']), atom = (d) => (R() < 0.45 || d > 2 ? num() : pick([() => '(' + ex(d + 1) + ')', () => 'sqrt(' + ex(d + 1) + ')', () => 'ln(' + num() + ')', () => 'abs(' + ex(d + 1) + ')', () => num() + '^2', () => '2pi', () => 'max(' + num() + ', ' + num() + ')', () => num() + '%', () => '5!'])());
    const ex = (d) => { let t = atom(d); for (let i = Math.floor(R() * 3); i > 0; i--) t += pick(['+', '-', '*', '/', ' + ', ' * ']) + atom(d); return t; };
    const answer = async (t) => { await H.clear(); const L = await H.lines(); await H.calc(t); await sleep(150); const M = await H.lines(); return M.length > L.length ? (M[M.length - 1] || {}).result : ''; };
    const field = () => p.evaluate(() => { const c = document.activeElement && document.activeElement.classList.contains('h-cell') ? document.activeElement : document.getElementById('expr'); return [c.value, c.selectionStart, c.selectionEnd]; });
    for (let r = 0; r < ROUNDS; r++) {
      const kind = r % 4 === 3 ? 3 : r % 4 === 1 ? 4 : r % 4 === 2 ? 5 : 1; // 3: a line edited, 4: composed, 5: pasted
      await H.back(); await H.clear();
      let v = '', a = 0, z = 0, dir = 1; const trail = [], cell = kind === 3 && mode !== 'x';
      const ins = (t) => { v = v.slice(0, a) + t + v.slice(z); a = z = a + t.length; };
      if (cell) {
        v = ex(0); await H.calc(v); await sleep(200);
        const got = await p.evaluate(() => { const l = [...document.querySelectorAll('#history .h-item')].filter((x) => x.offsetParent && !x.classList.contains('h-kept')), it = l[l.length - 1]; if (!it) return false; const e = it.querySelector('.h-expr'), q = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: q.x + 5, clientY: q.y + 5 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); return true; }); await sleep(500);
        await p.evaluate(() => { const c = document.querySelector('.h-cell'); if (c) { c.focus(); c.setSelectionRange(c.value.length, c.value.length); } }); await sleep(100);
        const f = await field(); v = f[0]; a = z = v.length; trail.push('edit ' + v);
      } else await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus());
      const steps = mode === 'book' ? 3 : 9;
      for (let i = 0; i < steps; i++) {
        const act = mode === 'book' ? (i < 2 ? 'type' : pick(['type', 'back'])) : !v ? 'type' : pick(['type', 'type', 'back', 'del', 'left', 'right', 'home', 'end', 'shift', 'shome', 'all', 'word', 'undo']);
        if (act === 'type') {
          const t = (v && a === v.length && mode === 'book' ? pick(['+', '*']) : v && R() < 0.5 ? pick(['+', '-', '*']) : '') + ex(1);
          if (kind === 4) { await cdp.send('Input.imeSetComposition', { text: t.slice(0, 1), selectionStart: 1, selectionEnd: 1 }); await sleep(20); await cdp.send('Input.imeSetComposition', { text: t, selectionStart: t.length, selectionEnd: t.length }); await sleep(20);
            if (R() < 0.2 && a === z) { await cdp.send('Input.imeSetComposition', { text: '', selectionStart: 0, selectionEnd: 0 }); await sleep(60); trail.push('cancel ' + t); continue; }
            const w = R() < 0.5 ? t.replace(/[0-9+*/().^-]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xFEE0)) : t; await cdp.send('Input.insertText', { text: w }); ins(t); trail.push('compose ' + w);
          } else if (kind === 5) { await p.evaluate((t) => { const d = new DataTransfer(); d.setData('text/plain', t); const el = document.activeElement; const e = new ClipboardEvent('paste', { bubbles: true, cancelable: true, composed: true, clipboardData: d }); if (el.dispatchEvent(e)) document.execCommand('insertText', false, t); }, t); ins(t); trail.push('paste ' + t); await sleep(60); if (await p.evaluate(() => !!document.querySelector('#sheet.open'))) { trail.push('a sheet'); await p.evaluate(() => window.qalcBack()); break; } }
          else { await p.keyboard.type(t, { delay: 8 }); ins(t); trail.push('type ' + t); }
        } else if (act === 'back') { await p.keyboard.press('Backspace'); if (a !== z) ins(''); else if (a) { a--; ins(''); } trail.push('⌫'); if (mode === 'book') { v = null; break; } } else if (act === 'del') { await p.keyboard.press('Delete'); if (a !== z) ins(''); else if (z < v.length) { z++; ins(''); } trail.push('Del'); } else if (act === 'left') { const m = 1 + Math.floor(R() * 5); for (let j = 0; j < m; j++) { await p.keyboard.press('ArrowLeft'); if (a !== z) z = a; else a = z = Math.max(0, a - 1); } trail.push('←' + m); } else if (act === 'right') { const m = 1 + Math.floor(R() * 3); for (let j = 0; j < m; j++) { await p.keyboard.press('ArrowRight'); if (a !== z) a = z; else a = z = Math.min(v.length, z + 1); } trail.push('→' + m); } else if (act === 'home') { await p.keyboard.press('Control+Home'); a = z = 0; trail.push('Home'); } else if (act === 'end') { await p.keyboard.press('Control+End'); a = z = v.length; trail.push('End'); } else if (act === 'shift' && a === z) { const m = 1 + Math.floor(R() * 4); for (let j = 0; j < m; j++) await p.keyboard.press('Shift+ArrowLeft'); a = Math.max(0, a - m); trail.push('Shift←' + m); await sleep(30); } else if (act === 'shome' && a === z && R() < 0.3) { await p.keyboard.press('Shift+Control+Home'); a = 0; trail.push('ShiftHome'); } else if (act === 'all' && R() < 0.3) { await p.keyboard.press('Control+a'); a = 0; z = v.length; trail.push('all'); }
        else if (act === 'word' && a !== z) { await p.keyboard.press('Control+x'); await sleep(30); const cut = v.slice(a, z); ins(''); await p.keyboard.press('Control+End'); a = z = v.length; await p.keyboard.press('Control+v'); await sleep(80); ins(cut); trail.push('cut, End, paste ' + cut); } else if (act === 'undo') { const was = await field(); await p.keyboard.press('Control+z'); await sleep(60); await p.keyboard.press('Control+y'); await sleep(60); const now = await field(); if (now[0] !== was[0]) bad[1].push([seed, mode, 'undo, redo', was[0], now[0], trail.join(' > ')]); a = Math.min(now[1], v.length); z = Math.min(now[2], v.length); trail.push('undo redo'); if (flat(now[0]) !== flat(v)) break; await p.evaluate(([a, z]) => { const c = document.activeElement; if (c.setSelectionRange) c.setSelectionRange(a, z); }, [a, z]); }
        await sleep(40);
        if (mode !== 'book') { const f = await field(); n[kind]++; if (flat(f[0]) !== flat(v) || (f[0].length === v.length && (f[1] !== a || f[2] !== z))) { bad[kind].push([seed, mode, 'field', f, [v, a, z], trail.join(' > ')]); if (SAY) console.log('NG', JSON.stringify(bad[kind][bad[kind].length - 1])); v = f[0]; a = f[1]; z = f[2]; if (/a sheet/.test(trail[trail.length - 1])) break; } if (f[0] !== v) { v = f[0]; a = f[1]; z = f[2]; } }
      }
      if (v === null || !v.trim()) { await p.evaluate(() => { for (let i = 0; i < 3 && document.querySelector('.h-cell'); i++) window.qalcBack(); }); continue; }
      // = : the answer of what the model holds
      const before = await H.lines(); await sleep(120); await p.keyboard.press('Enter'); await sleep(700);
      for (let i = 0; i < 20; i++) { const L = await H.lines(); if (JSON.stringify(L) !== JSON.stringify(before)) break; await sleep(150); }
      // (a new line: the exact form that comes late to the line before, 7 × ln(2) ≈ 4.852, is none)
      const L = await H.lines(), got = JSON.stringify(L) !== JSON.stringify(before) ? cell ? (L.find((x, i) => JSON.stringify(x) !== JSON.stringify(before[i])) || {}).result : L.length > before.length ? L[L.length - 1].result : '' : '', same = L.length === before.length;
      const m = await p.evaluate(() => (document.getElementById('msg') || {}).textContent); await p.evaluate(() => { for (let i = 0; i < 3 && document.querySelector('.h-cell'); i++) window.qalcBack(); });
      if (/^\s*[*/^×÷%!]/.test(v)) continue; // (nothing before the sign: it goes on from ans in an empty field only)
      const want = await answer(v), changed = cell ? !before.some((x) => flat(x.expr) === flat(v)) : true;
      n[2]++; if (cell && got && !same) bad[3].push([seed, mode, 'a new line instead of the old one', v]);
      if ((got || changed) && String(got) !== String(want)) { bad[2].push([seed, mode, kind, 'answer', got, 'for', want, v, m, trail.join(' > ')]); if (SAY) console.log('NG', JSON.stringify(bad[2][bad[2].length - 1])); }
    }
    await H.ctx.close();
  }
  for (const [i, w] of [[1, 'typed with a keyboard: the field is the model'], [2, 'the answer of what was typed'], [3, 'a line of the history edited'], [4, 'words composed'], [5, 'pasted']]) C.check('KB0' + i, w + ' (' + n[i] + ')', n[i] > (i === 2 ? 5 : 0) && !bad[i].length, bad[i].slice(0, 12));
  C.check('KB--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
