// QCalc 2.2.1 (fix/field-221, NG-150): the place of the expression walked at random: the screen made low, high, wide and narrow, texts of every
// height, the keys, =, AC, the keys folded away, the phone's keyboard, the top row, the tabs, a line of the history taken, the history scrolled, back.
// After each step (seeded, so that a walk can be done again):
//   WE01 the field (or the notation that stands for it) is in sight: 18 px of it at least, inside its area and the screen
//   WE02 its area is cut only while the keys would else go off the screen (a cut that stays is what the owner saw: a strip of 13 px)
//   WE03 the keys are on the screen, or the area is already as low as it gets (a line of the expression)
//   WE-- no page errors
// The seed also takes the input (natural, one line, textbook), the size of the letters, the language and 200,000 digits.
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-entrywalk221.js [url] [--seeds 1-6] [--steps 60]
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const BASE = process.env.BASE || (argv[0] && !argv[0].startsWith('--') ? argv[0] : 'http://127.0.0.1:8877/');
const [FROM, TO] = opt('seeds', '1-6').split('-').map(Number), STEPS = Number(opt('steps', 60));
let s = 1;
const rnd = (n) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return (s >> 8) % n; }, pick = (a) => a[rnd(a.length)];
const SIZES = [[411, 926], [411, 609], [411, 520], [411, 470], [411, 430], [360, 740], [360, 420], [320, 640], [320, 400], [926, 411], [740, 360], [640, 320], [800, 1100], [411, 926]];
const TEXTS = ['', '85', '(85)/(56)', 'x+1/sqrt(2)', '1/(1/(1/(1/(2+3))))', '[1, 2; 3, 4]*[5, 6; 7, 8]', '123456789+987654321*sqrt(2)-sin(45)+log(100)/ln(5)+integrate(x^2;0;5)+2^10^2', '5+', '1/0', 'E', 'si', '3 km to mi', '2^100000', 'integrate(sin(x)/x;0;1)', '#1+#2', '10!'];
const C = counter('WE'), bad = { sight: [], cut: [], keys: [] };
let steps = 0;
async function walk(browser, SEED) {
  s = SEED * 7919 + 13;
  const st = [{ natural: true }, { natural: false }, { natural: true, textbook: true }][SEED % 3], big = [{}, { text_size: 'xlarge' }, { text_size: 'small' }][(SEED >> 1) % 3];
  const H = await open(browser, BASE, C, { w: 411, h: 926, lang: SEED % 2 ? 'ja' : 'de', pro: true, settings: Object.assign({ prog_keys: true, precision: SEED % 5 === 0 ? 200000 : 15, approx: SEED % 5 === 0 ? 'exact' : 'auto' }, st, big), store: { tbopen: SEED % 4 > 0 } });
  const page = H.page; let trail = [];
  const look = () => page.evaluate(() => {
    const e = document.querySelector('.entry'), k = document.getElementById('keypad'), a = e.getBoundingClientRect(), kb = k.getBoundingClientRect();
    const ex = document.getElementById('expr'), mv = document.getElementById('mathview'), ml = document.getElementById('mlfield');
    if (!e.offsetParent && getComputedStyle(e).display === 'none' || document.querySelector('.panel.open, #sheet.open')) return { off: true };
    const one = (x) => { if (!x || !x.offsetParent) return 0; const b = x.getBoundingClientRect(); if (b.height <= 2) return 0; return Math.min(b.bottom, a.bottom, innerHeight) - Math.max(b.top, a.top, 0); };
    const sight = Math.round(Math.max(one(ml), one(ex), one(mv)));
    const capped = e.classList.contains('capped'), max = e.style.maxHeight; let need = null;
    if (capped) { const t = e.scrollTop; e.style.maxHeight = ''; need = Math.round(k.getBoundingClientRect().bottom - innerHeight); e.style.maxHeight = max; e.scrollTop = t; }
    const under = kb.top >= a.bottom - 1;
    return { sight, capped, max, need, entry: [Math.round(a.top), Math.round(a.height)], keys: [Math.round(kb.top), Math.round(kb.bottom)], under, win: [innerWidth, innerHeight], cls: e.className, body: document.body.className, v: ex.value, editing: !!document.querySelector('.h-item.editing, .h-cell') };
  });
  try {
    for (let i = 0; i < STEPS; i++) {
      const act = pick(['size', 'size', 'size', 'text', 'text', 'key', 'key', '=', '=', 'AC', 'fold', 'kbd', 'tb', 'tab', 'line', 'scroll', 'back']);
      let what = act;
      if (act === 'size') { const [w, h] = pick(SIZES); what += ' ' + w + 'x' + h; await page.setViewportSize({ width: w, height: h }); }
      else if (act === 'text') { const t = pick(TEXTS); what += ' ' + t; await page.evaluate((t) => { const x = document.getElementById('expr'); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); }
      else if (act === 'key' || act === '=' || act === 'AC') { const k = act === 'key' ? pick(['7', '8', '(', ')', '+', '÷', '×', '√', 'π', '⌫', '.', '%']) : act; what = 'key ' + k; await page.evaluate((k) => { const b = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === k); if (b && b.offsetParent) b.click(); }, k); } // text-ok: a key
      else if (act === 'fold') await page.evaluate(() => { const f = document.getElementById('kb-fold'), b = document.querySelector('#kb-bar button'); const x = f && f.offsetParent ? f : b; if (x) { const r = x.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 }; x.dispatchEvent(new PointerEvent('pointerdown', o)); x.dispatchEvent(new PointerEvent('pointerup', o)); x.click(); } });
      else if (act === 'kbd') await page.evaluate(() => { const b = document.getElementById('k-kbd'); if (b && b.offsetParent) b.click(); });
      else if (act === 'tb') await page.evaluate(() => { const x = document.getElementById('tb-toggle'); if (x && x.offsetParent) { const r = x.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 }; x.dispatchEvent(new PointerEvent('pointerdown', o)); x.dispatchEvent(new PointerEvent('pointerup', o)); x.click(); } });
      else if (act === 'tab') { const t = pick(['num', 'fn', 'calc', 'mat', 'prog', 'num']); what += ' ' + t; await page.evaluate((t) => { const b = document.getElementById('tab-' + t); if (b && b.offsetParent) b.click(); }, t); }
      else if (act === 'line') await page.evaluate((n) => { const r = document.querySelectorAll('#history .h-expr'); if (r.length) r[n % r.length].click(); }, rnd(50));
      else if (act === 'scroll') await page.evaluate((f) => { const h = document.getElementById('history'); h.scrollTop = f * h.scrollHeight / 4; }, rnd(5));
      else if (act === 'back') await page.evaluate(() => { try { window.qalcBack(); } catch (e) { } });
      trail.push(what); trail = trail.slice(-6);
      await sleep(act === '=' || act === 'text' ? 700 : 450);
      const m = await look(); if (m.off) { await page.evaluate(() => { for (let i = 0; i < 4 && document.querySelector('.panel.open, #sheet.open'); i++) window.qalcBack(); }); await sleep(300); continue; }
      steps++;
      const at = () => [SEED, i, m, trail.join(' > ')];
      if (m.sight < 18) bad.sight.push(at());
      if (m.capped && m.need <= 0) bad.cut.push(at());
      if (m.under && m.keys[1] > m.win[1] + 1 && m.entry[1] > 65) bad.keys.push(at());
    }
  } catch (e) { C.check('WE..', 'seed ' + SEED + ': ' + String(e && e.stack || e).slice(0, 400), false); }
  await H.ctx.close();
}
// ---- ((2.2.2, fix/entry-222) the second walk: the expression typed, erased, selected, composed, pasted, undone, sent and left as a person does it, with
// real touches, keys, a composition (CDP) and the clipboard; --use 1-6: its seeds, --moves 60: its steps, --only use|size
const E = require('./lib-entry222.js');
const [UFROM, UTO] = opt('use', '1-3').split('-').map(Number), MOVES = Number(opt('moves', 60)), ONLY = opt('only', ''), VERBOSE = argv.includes('--say');
const faults = { sight: [], caret: [], text: [], sent: [] }, sentAll = [], conv = [];
let moves = 0;
const SNIPS = ['12+3', '2.5', 'sqrt(', '(1+2)*3', 'x', '<=', '^2', '/7', '-8', 'sin(30)', ' to cm', '3 m', '1/2', ')', '12345678901234567890', '5!', '=4', '%', 'ln 5', ', 2'];
const PASTE = ['1/2+1/3', '１２＋３', '2×3÷4', '1 km + 5 m', '#1+2', 'x^2-1', '3.14159', '(2+3', 'sqrt(2)*sqrt(3)+sqrt(5)*sqrt(7)+sqrt(11)*sqrt(13)+sqrt(17)', '5 = x'];
const WHOLE = ['12+34', '2^10', '1/3+1/4', '(1+2)*3-4/5', 'sqrt(2)+1', 'sin(30)', '3 km + 5 m', '5 m to cm', '2.5*1.5', '1/(2+3)', '-2^2', '6/2(1+2)', '50+10%', 'x^2=4', '5!', 'ln(5)', '2pi', 'abs(-3)', '2^3^2', '1e3', '10 mod 3', 'log(100)', '3x+2x', '100-25%', '1 hour + 30 min', '[1, 2; 3, 4]*2', 'max(1, 2)', '2 sqrt(3)', '1/2 pi', 'integrate(x^2, 0, 1)'];
const IME = [['1', '１２', '１２３'], ['さ', 'さい', 'sin('], ['た', 'たす', '+'], ['か', 'かける', '×'], ['え', 'えん', '円'], ['る', 'るーと', '√']];
async function use(browser, SEED) {
  s = SEED * 104729 + 7;
  const mode = SEED % 3, set = [{ natural: true }, { natural: false }, { natural: true, textbook: true }][mode];
  const big = [{}, { text_size: 'xlarge' }, {}, { text_size: 'small' }][(SEED >> 2) % 4], wrap = [{}, {}, { wrap: 'chars', wrap_chars: 40 }, { wrap: 'none' }][(SEED >> 1) % 4];
  const H = await open(browser, BASE, C, { w: 411, h: 926, lang: SEED % 2 ? 'ja' : 'en', pro: true, settings: Object.assign({}, set, big, wrap) });
  const page = H.page, cdp = await H.ctx.newCDPSession(page);
  await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  if (mode === 2) await page.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
  await sleep(900);
  await H.calc('8*5'); await H.calc('sqrt(2)');
  const tap = async (sel, n, dx) => { // a real touch on the n-th of the elements in sight; false: none can be touched
    const at = await page.evaluate(([sel, n, dx]) => {
      const l = [...document.querySelectorAll(sel)].map((x) => [x, x.getBoundingClientRect()]).filter(([x, r]) => r.width > 4 && r.height > 4 && r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth + 1);
      const free = l.map(([x, r]) => { const px = r.left + r.width * (dx === undefined || dx === null ? 0.5 : dx), py = r.top + r.height / 2, t = document.elementFromPoint(px, py); return t && (x.contains(t) || t.contains(x)) ? [px, py, x.textContent.trim().slice(0, 12)] : null; }).filter(Boolean);
      return free.length ? free[n % free.length] : null;
    }, [sel, n, dx === undefined ? null : dx]);
    if (!at) return false;
    await page.touchscreen.tap(at[0], at[1]);
    return at[2] || true;
  };
  // ((D-168) the list at the top left and a choice in it, by real touches; sometimes closed first without a choice)
  const toMode = async (id) => { for (const last of rnd(4) ? [true] : [false, true]) { if (!await tap('#mode-btn', 0)) return false; await sleep(500); if (last) return tap('#sheet.open [data-key="mode-' + id + '"]', 0); await tap('#sheet.open [data-key="cancel"]', 0); await sleep(500); } };
  const KEY = '#grid .key:not(.sym-blank):not(.sym-nav):not(.sym-field):not([data-act=more]), #toolbar .key:not(#k-kbd)';
  let whole = '', trail = [], m = await page.evaluate(E.look), cleared = null;
  const settle = (ms) => sleep(ms || 330), modes = await page.evaluate(() => !!document.getElementById('mode-btn'));
  for (let i = 0; i < MOVES; i++) {
    const act = pick(['key', 'key', 'key', 'key', 'digit', 'digit', 'type', 'type', 'del', 'del', 'left', 'right', 'hw', 'hw', 'select', 'paste', 'ime', 'undo', 'kbd', 'turn', 'away', 'eq', 'eq', 'whole', 'whole', 'line', 'answer', 'number', 'point', 'AC', 'UNDO', 'tab', 'reload', 'scroll'].concat(modes ? ['mode', 'mode', 'mode', 'mode'] : []));
    let what = act, exp = { kind: '' }, wait = 330;
    try {
      const isBook = m.how === 'book';
      if (act === 'key') { const t = await tap(KEY, rnd(60)); what += ' ' + t; exp = { kind: /^(⌫|AC|=|ENTER|◀|▶|⌨|…|more|もっと)/.test(t) || !t ? '' : 'put' }; if (/^=/.test(t)) wait = 1500; }
      else if (act === 'digit') { const d = pick(['7', '8', '1', '+', '×', '−', '÷', '(', ')']); await page.evaluate(() => { const b = document.getElementById('tab-num'); if (b && b.getAttribute('aria-selected') !== 'true') b.click(); }); await sleep(120); const t = await page.evaluate((d) => { const b = [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === d); if (!b || !b.offsetParent) return null; const r = b.getBoundingClientRect(); return r.bottom <= innerHeight ? [r.left + r.width / 2, r.top + r.height / 2] : null; }, d); if (t) { await page.touchscreen.tap(t[0], t[1]); exp = { kind: 'put' }; } what += ' ' + (t ? d : '-'); } // text-ok: a key
      else if (act === 'type') { const t = pick(SNIPS); what += ' ' + t; await page.keyboard.type(t, { delay: 15 }); exp = { kind: 'put', typed: true }; }
      else if (act === 'del' || act === 'left' || act === 'right') { const k = { del: '⌫', left: '◀', right: '▶' }[act], sel = await page.evaluate((k) => { const b = [...document.querySelectorAll('#grid .key, #toolbar .key')].find((x) => x.textContent.trim() === k && x.offsetParent && x.getBoundingClientRect().bottom <= innerHeight); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, k); if (sel) await page.touchscreen.tap(sel[0], sel[1]); exp = { kind: act === 'del' ? 'less' : 'same' }; } // text-ok: a key
      else if (act === 'hw') { const k = pick(['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Backspace', 'Delete', 'Shift+ArrowLeft', 'Shift+Home', 'Control+a', 'ArrowUp', 'ArrowDown']); what += ' ' + k; await page.keyboard.press(k); exp = { kind: /Backspace|Delete/.test(k) ? 'less' : 'same' }; }
      else if (act === 'select') { await page.evaluate(([x, y]) => { const e = document.getElementById('expr'); if (document.activeElement !== e || !e.value) return; const n = e.value.length, a = x % (n + 1), b = y % (n + 1); e.setSelectionRange(Math.min(a, b), Math.max(a, b)); }, [rnd(200), rnd(200)]); exp = { kind: 'same' }; }
      else if (act === 'paste') { const t = pick(PASTE); what += ' ' + t; await page.evaluate((t) => navigator.clipboard.writeText(t), t); await page.keyboard.press('Control+v'); exp = { kind: 'put', typed: true }; }
      else if (act === 'ime') { // composed letter by letter; then taken, given up, or cut short by a key, a turn or ⌨
        const l = pick(IME), end = pick(['take', 'take', 'take', 'give up', 'key', 'turn']); what += ' ' + l[l.length - 1] + ' ' + end;
        for (const t of l) { await cdp.send('Input.imeSetComposition', { text: t, selectionStart: t.length, selectionEnd: t.length }); await sleep(110); }
        const mid = await page.evaluate(E.look); for (const b of E.judge(m, mid, { kind: 'put', typed: true, over: true })) if (!(mid.how === 'book' && b[0] === 'caret')) faults[b[0]].push([SEED, i, 'in the middle of ' + what, b[1], trail.join(' > ')]);
        if (end === 'take') await cdp.send('Input.insertText', { text: l[l.length - 1] });
        else if (end === 'give up') await cdp.send('Input.imeSetComposition', { text: '', selectionStart: 0, selectionEnd: 0 });
        else if (end === 'key') { await tap('#grid .key.dig, #grid .key', 5); } else { const v = page.viewportSize(); await page.setViewportSize({ width: v.height, height: v.width }); }
        exp = { kind: 'put', typed: true };
      }
      else if (act === 'undo') { await page.keyboard.press(pick(['Control+z', 'Control+z', 'Control+y'])); }
      else if (act === 'kbd') { // ⌨: the phone's keyboard takes the lower part of the screen, then is closed
        const t = await tap('#k-kbd', 0); if (t) { await sleep(150); await page.setViewportSize({ width: 411, height: 560 }); await settle(500); if (rnd(2)) { await page.keyboard.type('4'); exp = { kind: 'put', typed: true }; } else exp = { kind: 'same' }; const z = await page.evaluate(E.look); for (const b of E.judge(m, z, exp)) faults[b[0]].push([SEED, i, 'the keyboard open', b[1], trail.join(' > ')]); await page.setViewportSize({ width: 411, height: 926 }); wait = 600; }
      }
      else if (act === 'turn') { const [w, h] = pick([[926, 411], [411, 926], [360, 640], [800, 1100], [740, 360]]); what += ' ' + w + 'x' + h; await page.setViewportSize({ width: w, height: h }); exp = { kind: 'same' }; wait = 500; }
      else if (act === 'away') { await page.evaluate(async () => { const set = (v) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => v === 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); }; window.dispatchEvent(new Event('blur')); set('hidden'); await new Promise((r) => setTimeout(r, 300)); set('visible'); window.dispatchEvent(new Event('focus')); }); exp = { kind: 'same' }; }
      else if (act === 'reload') { if (m.how === 'kept' || m.editing) continue; await sleep(700); await page.reload(); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); if (mode === 2) await page.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 }); exp = { kind: 'same' }; wait = 900; }
      else if (act === 'eq' || act === 'whole') {
        if (act === 'whole') { // a whole expression from the start, typed on the keyboard or pasted
          if (m.editing) continue;
          const t = pick(WHOLE); what += ' ' + t; await page.evaluate(() => { const k = document.getElementById('k-kbd'); if (document.body.classList.contains('kbd') && k) k.click(); document.getElementById('tab-num').click(); const b = [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === 'AC'); if (b) b.click(); }); await sleep(300); // text-ok: a key
          if (rnd(3)) await page.keyboard.type(t, { delay: 12 }); else { await page.evaluate((t) => navigator.clipboard.writeText(t), t); await page.keyboard.press('Control+v'); }
          await settle(400); const z = await page.evaluate(E.look); if (z.off) continue;
          if (z.how !== 'kept') for (const b of E.judge(m, z, { kind: z.how === 'book' ? '' : 'text', want: t, why: 'typed from the start' })) faults[b[0]].push([SEED, i, what, b[1], trail.slice(-5).join(' > '), z.win]);
          if (E.lost(t, z.v) && z.how !== 'kept') faults.text.push([SEED, i, what, 'typed ' + JSON.stringify(t) + ', is ' + JSON.stringify(z.v)]);
          m = z; whole = isBook ? z.v : t; // (1/2 pi typed in the textbook field goes on in the denominator, as it is drawn there)
        }
        const had = (await H.kept(['history'])).history || [], top = had.reduce((x, h) => Math.max(x, h.n || 0), 0), raw = m.v.trim();
        await page.keyboard.press('Enter'); await page.waitForFunction((k) => { try { const l = localStorage.getItem('qalc.history') || '[]', h = JSON.parse(l.charCodeAt(0) === 1 ? l.slice(l.indexOf('\u0001', 2) + 1) : l); return h.some((x) => x.n > k); } catch (e) { return false; } }, top, { timeout: 2500 }).catch(() => {});
        await sleep(500);
        const now = ((await H.kept(['history'])).history || []).filter((h) => h.n > top);
        if (now.length && raw && m.how !== 'kept' && !m.editing && now[0].expr !== undefined) { const h = now[0]; sentAll.push([SEED, i, act === 'whole' ? whole : raw, h.expr, h.result, JSON.stringify(Object.assign({}, h.approx ? { approx: 1 } : {}))]); if (E.lost(raw, h.expr)) faults.sent.push([SEED, i, 'typed ' + JSON.stringify(raw) + ', in the history ' + JSON.stringify(h.expr), trail.join(' > ')]); }
        exp = { kind: '' };
      }
      else if (act === 'line') { const t = await tap('#history .h-item .h-expr', rnd(20)); what += ' ' + t; wait = 600; }
      else if (act === 'answer') { const t = await tap('#history .h-item .h-res', rnd(20), 0.9); what += ' ' + t; exp = { kind: t && !m.editing && !trail.slice(-8).some((x) => /^(number|answer)/.test(x)) ? 'put' : '', over: true }; }
      else if (act === 'number') { const t = await tap('#history .h-item .h-no', rnd(20)); what += ' ' + t; exp = { kind: t && !m.editing && !trail.slice(-8).some((x) => /^(number|answer)/.test(x)) ? 'put' : '' }; } // (one tapped after another takes its place)
      else if (act === 'point') { const t = await tap(rnd(2) ? '#expr' : '#mathview, #mlfield', 0, rnd(10) / 10); what += ' ' + !!t; exp = { kind: 'same' }; }
      else if (act === 'AC') { const v = m.v; await page.evaluate(() => { const b = [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === 'AC'); if (b && b.offsetParent) b.click(); }); if (m.how !== 'kept' && !m.editing && v.trim()) cleared = v; exp = { kind: '' }; } // text-ok: a key
      else if (act === 'UNDO') { if (!m.undo) continue; await tap('#undo', 0); if (cleared !== null && trail.length && /^AC/.test(trail[trail.length - 1])) exp = { kind: 'text', want: cleared, why: 'Undo after AC' }; }
      else if (act === 'tab') { const t = pick(['num', 'fn', 'calc', 'mat', 'sym']); what += ' ' + t; await page.evaluate((t) => { const b = document.getElementById('tab-' + t); if (b && b.offsetParent) b.click(); }, t); exp = { kind: 'same' }; }
      else if (act === 'mode') { // ((2.3.0) Simple, Functions, Conversion, by a real touch: the expression stays (NG-650), and so do the values of Conversion
        const to = pick(['easy', 'func', 'conv']); what += ' ' + to; if (m.how === 'kept' || m.editing) continue;
        if (!await toMode(to)) continue; await settle(700);
        if (to === 'conv') {
          const box = () => page.evaluate(() => { const q = [...document.querySelectorAll('#convpane input')], s = [...document.querySelectorAll('#convpane select')].map((x) => x.value); return { v: q.map((x) => x.value), on: q.indexOf(document.activeElement), s, kind: (document.querySelector('#convpane .geo-chip.on') || {}).dataset?.kind, seen: q.every((x) => { const r = x.getBoundingClientRect(); return r.height > 18 && r.top >= 0 && r.bottom <= innerHeight; }) }; });
          if (rnd(2)) { await tap('#convpane .geo-chip', rnd(8)); await settle(900); }
          const had = await box(), n = pick(['25', '3.5', '1200', '0.5', '7+8', '100']); let bad = '';
          if (had.on < 0) bad = 'no box has the focus';
          if (rnd(2)) await page.keyboard.type(n, { delay: 20 }); else for (const c of n) { await page.evaluate((c) => { const b = [...document.querySelectorAll('#grid .key')].find((x) => x.textContent.trim() === c); b && b.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, c); await sleep(60); } // text-ok: a key
          await settle(900); const now = await box();
          if (!bad && now.v[now.on] !== n && !now.v[now.on].endsWith(n)) bad = 'typed ' + n + ', the box has ' + JSON.stringify(now.v);
          if (!now.seen) bad = bad || 'a box is not in sight';
          await toMode(pick(['easy', 'func'])); await settle(700); await toMode('conv'); await settle(700); const again = await box();
          if (JSON.stringify(again.v) !== JSON.stringify(now.v) || String(again.s) !== String(now.s)) bad = bad || 'Conversion had ' + JSON.stringify([now.v, now.s]) + ', after another page ' + JSON.stringify([again.v, again.s]);
          if (bad) faults.text.push([SEED, i, what, bad, trail.slice(-5).join(' > '), m.win]);
          if (now.kind === 'Length' || now.kind === 'Mass' || now.kind === 'Area' || now.kind === 'Volume') conv.push([SEED, i, now.v[now.on], now.s[1 + now.on], now.s[2 - now.on], now.v[1 - now.on]]);
          await toMode(pick(['easy', 'func'])); await settle(700);
        }
        exp = { kind: 'same' }; what = 'mode ' + to;
      }
      else if (act === 'scroll') { await page.evaluate((f) => { const h = document.getElementById('history'); h.scrollTop = f * h.scrollHeight / 4; }, rnd(5)); exp = { kind: 'same' }; }
      await settle(wait);
      let z = await page.evaluate(E.look);
      if (z.off) { await page.evaluate(async () => { for (let i = 0; i < 6 && document.querySelector('.panel.open, #sheet.open, #drawer.open, #cform:not([hidden])'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } }); await settle(500); m = await page.evaluate(E.look); trail.push(what + ' (a sheet)'); if (m.off) m = { v: '', how: 'line' }; continue; }
      moves++;
      if (VERBOSE) console.log(SEED, i, what, JSON.stringify([z.how, z.v, z.a, z.b, z.caret, z.tex]));
      for (const b of E.judge(m, z, exp)) faults[b[0]].push([SEED, i, what, b[1], trail.slice(-5).join(' > '), z.win]);
      m = z; trail.push(what);
      if (isBook && m.how !== 'book' && VERBOSE) console.log('  (out of the textbook field)');
    } catch (e) { C.check('WE..', 'use seed ' + SEED + ' step ' + i + ' ' + what + ': ' + String(e && e.stack || e).slice(0, 400), false); break; }
  }
  await H.ctx.close();
}
// every expression sent from the walk, put into a fresh page at once and worked out: the same answer (not those with ans, # or a name)
async function again(browser) {
  const H = await open(browser, BASE, C, { w: 411, h: 926, lang: 'en', pro: true, settings: { natural: false } });
  const done = new Map(); let n = 0;
  for (const [SEED, i, raw, expr, result] of sentAll) {
    if (/ans|#|:=|\?|rand|now|today/.test(raw) || raw.length > 300) continue;
    if (!done.has(raw)) { const r = await H.calc(raw).catch(() => null); done.set(raw, r && r.result === undefined ? null : r && String(r.result)); }
    const w = done.get(raw); if (w === null) continue; n++;
    if (w !== String(result)) faults.sent.push([SEED, i, 'typed ' + JSON.stringify(raw) + ' (in the history ' + JSON.stringify(expr) + '): ' + String(result).slice(0, 60) + ', in a fresh page ' + w.slice(0, 60)]);
  }
  // (Conversion: the value shown is that of "n unit to unit" worked out in the field)
  for (const [SEED, i, v, a, b, shown] of conv) { const r = await H.calc('(' + v + ') ' + a.replace(/_c$/, '') + ' to ' + b.replace(/_c$/, '')).catch(() => null), num = (x) => Number(String(x).replace(/[^\d.eE−-]/g, (c) => (c === '−' ? '-' : '')).replace('−', '-').match(/^-?[\d.]+/) || NaN), x = num(shown), y = num(r && r.result); if (!Number.isFinite(y) || /[*×]|×/.test(String(r.result))) continue; n++; if (Math.abs(x - y) > 1e-5 * Math.abs(y)) faults.sent.push([SEED, i, 'Conversion: ' + v + ' ' + a + ' to ' + b + ' shown ' + shown + ', in the field ' + r.result]); } // num-ok: a test
  await H.ctx.close();
  return n;
}
(async () => {
  const browser = await chromium.launch();
  if (ONLY !== 'use') for (let i = FROM; i <= (TO || FROM); i++) await walk(browser, i);
  const said = (l) => l.slice(0, 3).concat([l.length]), many = steps >= STEPS * ((TO || FROM) - FROM + 1) / 2;
  if (ONLY !== 'use') {
  C.check('WE01', 'the expression in sight after every step (' + steps + ' looked at)', many && !bad.sight.length, said(bad.sight));
  C.check('WE02', 'its area cut only while the keys would go off the screen', many && !bad.cut.length, said(bad.cut));
  C.check('WE03', 'the keys on the screen, or the area as low as it gets', many && !bad.keys.length, said(bad.keys));
  }
  if (ONLY !== 'size') {
    for (let i = UFROM; i <= (UTO || UFROM); i++) await use(browser, i);
    const n = await again(browser), all = VERBOSE ? (l) => l : said, much = moves >= MOVES * ((UTO || UFROM) - UFROM + 1) / 3;
    C.check('WE04', 'used as a person does, the expression is in sight after every step (' + moves + ')', much && !faults.sight.length, all(faults.sight));
    C.check('WE05', 'the caret is in sight, and the keys go to it', much && !faults.caret.length, all(faults.caret));
    C.check('WE06', 'what was typed is still there: nothing around the caret is lost, a turn or leaving the app changes nothing', much && !faults.text.length, all(faults.text));
    C.check('WE07', 'what is worked out is what the field said (' + sentAll.length + ' sent, ' + n + ' worked out again in a fresh page)', sentAll.length > 0 && !faults.sent.length, all(faults.sent));
  }
  C.check('WE--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
