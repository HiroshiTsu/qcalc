// QCalc 2.3.0 (NG-659, NG-660, seen again by another): the keys pressed while an answer is awaited, with something else done meanwhile. Each row is done twice, quickly with the engine
// late (LAG) and slowly, each step waited for: the history, the field, the box in sight are the same.   TU01 the rows   TU-- no page errors
// Run: node tests/ui/test-turn230.js http://127.0.0.1:PORT/ [--only RE] [--say]
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { keyMode } = require('./lib-review210.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/', arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] || '' : ''; };
const ONLY = new RegExp(arg('--only') || '.'), SAY = process.argv.includes('--say'), LAG = Number(process.env.LAG || 700), C = counter('TU');
// a row: its name, the steps (a key by its label; {do} something else), what it is set with
const act = (name, arg) => ({ name, arg });
const ROWS = [
  ['plain', ['=', '×', '2', '=', '5', '+', '1', '=']],
  ['rotated', ['=', '×', act('rotate'), '2', '=', act('rotate back')]],
  ['another app and back', ['=', '×', act('away'), '2', act('back again'), '=']],
  ['the back key', ['=', '×', act('back'), '2', '=']],
  ['an answer of the history tapped', ['=', '+', act('answer', 1), '=']],
  ['an answer of the history tapped, a new line', ['=', act('answer', 1), '+', '1', '=']],
  ['an expression of the history tapped', ['=', act('expr', 1), '+', '1', '=']],
  ['# of a line', ['=', '+', act('no', 1), '=']],
  ['pasted', ['=', '×', act('paste', '4'), '=']],
  ['pasted, a new line', ['=', act('paste', '4+4'), '=']],
  ['a word in one piece', ['=', act('typed', 'mod 4'), '=']],
  ['Settings opened and closed', ['=', '×', act('menu', 'Settings'), act('back'), '2', '=']],
  ['the menu opened, the keys before it', ['=', '×', '2', act('menu', 'Settings'), act('back')]],
  ['Conversion opened, the keys before it', ['=', '×', '2', act('mode', 'conv')]],
  ['Conversion and a value there', ['=', '×', '2', act('mode', 'conv'), '3', act('mode', 'func'), '=']],
  ['Simple, after the answer', ['=', act('settle'), act('mode', 'easy'), '×', '2', '='], { want: { field: 'ans×2', lines: ['7×8 = 56', '12+3 = 15', 'ans×2 = 30'] } }], // (NG-378: the textbook input kept 12+3: 12+3×2 = 18)
  ['pasted after the answer', ['=', act('settle'), act('paste', '4+4'), '='], { want: { field: '4+4', lines: ['7×8 = 56', '12+3 = 15', '4+4 = 8'] } }],
  ['Simple', ['=', act('mode', 'easy'), '×', '2', '=']],
  ['the form of the integral', ['=', act('form', 'int'), '3', '=']],
  ['the form filled while the keys wait', ['=', '×', '2', act('form'), '3']],
  ['÷ held', ['=', act('hold', '÷'), '2']],
  ['a letter of x held', ['=', '×', act('letter', 'y'), '+', '1']],
  ['a graph opened, the keys before it', ['=', '×', '2', act('menu', 'Graph'), act('box', 'x+1'), act('settle'), act('back')]],
  ['a keyboard', [act('focus'), act('press', '\n*2\n5+1\n')]],
  ['a keyboard, the caret', [act('focus'), act('press', '\n71'), act('key', 'Home'), act('press', '3'), act('key', 'End'), act('press', '4'), act('key', 'ArrowLeft'), act('key', 'Backspace'), act('key', 'Delete'), act('press', '5\n')]],
  ['AC', ['=', '×', '2', 'AC', '7', '=']],
  ['⌫', ['=', '×', '2', '⌫', '3', '=']],
  ['the caret', ['=', '7', '1', act('key', 'ArrowLeft'), '5', '=']],
  ['the angle', ['=', act('tap', '#chips button'), '×', '2', '=']],
  // (a calculation that takes its time, by its own; stopped: what waited goes with it, by the choice of NG-660, and the next keys are new ones)
  ['the time is up', ['=', '×', '2'], { slow: true, limit: 3 }],
  ['the time is up, then another', ['=', 'AC', '8', '+', '1', '='], { slow: true, limit: 3 }],
  ['the engine ends', ['=', act('wait'), act('ends'), '+', '2'], { slow: true, limit: 9 }],
  ['the engine ends, then another', ['=', act('wait'), act('ends'), 'AC', '8', '+', '1', '='], { slow: true, limit: 9 }],
  ['another app while it is slow', ['=', '×', act('away'), act('wait'), act('back again'), '2'], { slow: true, limit: 3 }],
  ['stopped', ['=', '×', '2', act('wait'), act('stop'), act('settle'), 'AC', '8', '+', '1', '='], { slow: true, limit: 9, want: { field: '8+1', lines: ['7×8 = 56', '8+1 = 9'] } }],
  ['stopped, then keys at once', ['=', act('wait'), act('stop'), 'AC', '8', '+', '1', '='], { slow: true, limit: 9, want: { field: '8+1', lines: ['7×8 = 56', '8+1 = 9'] } }],
  ['RPN', ['4', 'ENTER', '5', '+', act('rotate'), '6', '×', act('back'), '2', '−', act('rotate back')], { rpn: true }],
  ['RPN, an answer tapped', ['4', 'ENTER', '5', '+', act('answer', 1), 'ENTER', '6', '×'], { rpn: true }],
  // (an = without an answer: its reason is said, an operator goes on from the expression, a number begins the next one: NG-377)
  ['an error', ['=', '×', '2'], { first: '1/0', want: { field: '1÷0×2', lines: ['7×8 = 56'], toast: true } }],
  ['an error, then another', ['=', '5', '+', '1', '='], { first: '1/0', want: { field: '5+1', lines: ['7×8 = 56', '5+1 = 6'], toast: true } }],
  ['a line edited', [act('edit', 1), '1', '=', '5', '+', '1', '=']]
];
(async () => {
  const b = await chromium.launch(), bad = []; let n = 0;
  const run = async (row, quick, look) => {
    const [name, steps, o = {}] = row;
    const H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: Object.assign({ natural: look !== 'line', textbook: look === 'book', auto_rates: false, numfmt: 'dot', auto_ans: true }, o.rpn ? { rpn: true } : {}, o.limit ? { time_limit: o.limit } : {}) }), p = H.page;
    if (look === 'book') await p.waitForFunction(() => document.getElementById('mlfield'), null, { timeout: 30000 });
    await sleep(1200);
    const settle = async () => { await sleep(150); await p.waitForFunction(() => !window.QalcBusy || !window.QalcBusy(), null, { timeout: 60000 }); await sleep(450); await p.waitForFunction(() => !window.QalcBusy || !window.QalcBusy(), null, { timeout: 60000 }); };
    const key = (t) => p.evaluate((t) => {
      const all = Array.from(document.querySelectorAll('#keypad .key, #toolbar .key, #convpane .key')).filter((k) => k.offsetParent), e = all.find((k) => k.textContent.trim() === t) || all.find((k) => (k.getAttribute('aria-label') || '') === t) || (t === '=' || t === 'ENTER' ? all.find((k) => /^(?:=|ENTER)$/.test(k.textContent.trim())) : null); // text-ok: the labels of the keys and the numbers of the lines
      if (!e) return 'no key ' + t;
      const r = e.getBoundingClientRect(), at = { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 };
      e.dispatchEvent(new PointerEvent('pointerdown', at)); e.dispatchEvent(new PointerEvent('pointerup', at)); return '';
    }, t);
    const say = []; const line = async (s) => { for (const c of s) { const w = await key({ '*': '×', '/': '÷', '-': '−' }[c] || c); if (w) await p.evaluate((c) => { const f = document.getElementById('mlfield') || document.getElementById('expr'); f.focus(); }, c).then(() => p.keyboard.insertText(c)); await sleep(30); } };
    if (o.rpn) { await line('7'); await key('ENTER'); await settle(); await line('8'); await key('×'); await settle(); } else { await line('7*8'); await key('='); await settle(); await key('AC'); if (o.slow) { await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus()); await p.keyboard.insertText('sum(sin(x), 1, 10^8)'); await sleep(700); } else await line(o.first || '12+3'); }
    if (quick && !o.slow) await p.evaluate((lag) => { const B = window.QalcBridge, q = []; let on = false; const next = () => { const m = q.shift(); if (!m) { on = false; return; } on = true; setTimeout(() => { m[1](m[2]); next(); }, lag); }; for (const k of ['receiveText', 'receive']) if (typeof B[k] === 'function') { const f = B[k].bind(B); B[k] = (x) => { q.push([k, f, x]); if (!on) next(); }; } }, LAG);
    await p.evaluate(() => { window.__tap = (e) => { const r = e.getBoundingClientRect(), at = { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }; e.dispatchEvent(new PointerEvent('pointerdown', at)); e.dispatchEvent(new PointerEvent('pointerup', at)); }; });
    const DO = {
      rotate: () => p.setViewportSize({ width: 926, height: 411 }), 'rotate back': () => p.setViewportSize({ width: 411, height: 926 }),
      away: () => p.evaluate(() => { if (window.qalcPause) window.qalcPause(); Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }),
      'back again': () => p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); if (window.qalcResume) window.qalcResume(); }),
      back: () => p.evaluate(() => { window.qalcBack(); }), settle,
      answer: (i) => p.evaluate((i) => { const x = Array.from(document.querySelectorAll('#history .h-item')).find((l) => (l.querySelector('.h-no') || {}).textContent === '#' + i); window.__tap(x.querySelector('.h-res') || x); }, i), // text-ok: the labels of the keys and the numbers of the lines
      expr: (i) => p.evaluate((i) => { const x = Array.from(document.querySelectorAll('#history .h-item')).find((l) => (l.querySelector('.h-no') || {}).textContent === '#' + i); window.__tap(x.querySelector('.h-expr') || x); }, i), // text-ok: the labels of the keys and the numbers of the lines
      no: (i) => p.evaluate((i) => { const x = Array.from(document.querySelectorAll('#history .h-no')).find((l) => l.textContent === '#' + i); window.__tap(x); }, i), // text-ok: the labels of the keys and the numbers of the lines
      paste: (t) => p.evaluate((t) => { const f = document.getElementById('mlfield') || document.getElementById('expr'); f.focus(); const d = new DataTransfer(); d.setData('text/plain', t); const e = new ClipboardEvent('paste', { bubbles: true, cancelable: true, composed: true, clipboardData: d }); if (f.dispatchEvent(e) && f.id === 'expr') document.execCommand('insertText', false, t); }, t),
      typed: async (t) => { await p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus()); await p.keyboard.insertText(t); },
      menu: async (t) => { await p.evaluate(() => document.getElementById('btn-menu').click()); await sleep(350); await p.evaluate((t) => { const x = Array.from(document.querySelectorAll('#drawer button')).find((e) => e.textContent.includes(t)); x.click(); }, t); await sleep(350); }, // text-ok: the labels of the keys and the numbers of the lines
      mode: (m) => keyMode(p, m), wait: () => sleep(quick ? 1200 : 0), ends: () => p.evaluate(() => fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' })),
      focus: () => p.evaluate(() => (document.getElementById('mlfield') || document.getElementById('expr')).focus()),
      form: async () => { await p.evaluate(() => document.getElementById('tab-calc').click()); await sleep(80); const w = await key('∫'); await p.evaluate(() => document.getElementById('tab-num').click()); await sleep(80); if (w) say.push(w); },
      box: async (t) => { await p.focus('#panels .panel [data-fk], .panel [data-fk]'); await sleep(200); await p.keyboard.insertText(t); }, press: async (t) => { await p.keyboard.type(t, { delay: 25 }); },
      hold: async (t) => { const q = await p.evaluateHandle((t) => Array.from(document.querySelectorAll('#keypad .key, #toolbar .key')).find((k) => k.offsetParent && k.textContent.trim().startsWith(t)), t); await q.evaluate((e) => { const r = e.getBoundingClientRect(); window.__at = { bubbles: true, cancelable: true, pointerId: 1, clientX: r.x + 5, clientY: r.y + 5 }; e.dispatchEvent(new PointerEvent('pointerdown', window.__at)); }); await sleep(520); await q.evaluate((e) => e.dispatchEvent(new PointerEvent('pointerup', window.__at))); }, // text-ok: the labels of the keys and the numbers of the lines
      letter: async (t) => { await DO.hold('x'); await p.evaluate((t) => { const k = Array.from(document.querySelectorAll('#varpop .key')).find((x) => x.textContent === t); k.click(); }, t); }, // text-ok: a letter
      key: (k) => p.keyboard.press(k), tap: (s) => p.evaluate((s) => document.querySelector(s).click(), s), stop: () => p.evaluate(() => document.getElementById('preview').click()),
      edit: (i) => p.evaluate(async (i) => { const x = Array.from(document.querySelectorAll('#history .h-item')).find((l) => (l.querySelector('.h-no') || {}).textContent === '#' + i); const m = x.querySelector('.h-menu, .h-more') || x; x.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); }, i) // text-ok: the labels of the keys and the numbers of the lines
    };
    await p.evaluate(() => { window.__said = []; new MutationObserver(() => { const t = document.querySelector('#toast'); if (t && t.textContent && !/^…/.test(t.textContent) && window.__said.indexOf(t.textContent) < 0) window.__said.push(t.textContent); }).observe(document.body, { childList: true, subtree: true, characterData: true }); });
    for (const s of steps) {
      if (typeof s === 'string') { const w = await key(s); if (w) say.push(w); } else { try { await DO[s.name](s.arg); } catch (e) { say.push(s.name + ': ' + String(e.message).split('\n')[0]); } }
      if (quick) await sleep(40); else await settle();
    }
    await settle(); if (quick) { await sleep(LAG * 2); await settle(); }
    const out = await p.evaluate(() => ({ field: (window.__qalcField ? '' : '') + document.getElementById('expr').value, kept: !!document.querySelector('.entry.kept'), boxes: Array.from(document.querySelectorAll('#cform input, #cform textarea')).map((x) => x.value), conv: Array.from(document.querySelectorAll('#convpane .cp-row input')).filter((x) => x.offsetParent).map((x) => x.value), stack: Array.from(document.querySelectorAll('#rpn .rpn-v, .rpn-stack .v')).map((x) => x.textContent), msg: document.getElementById('msg').textContent })); // text-ok: the labels of the keys and the numbers of the lines
    out.lines = (await H.lines()).map((h) => h.expr + ' = ' + h.result); out.say = say; out.stored = await p.evaluate(() => { try { return (JSON.parse(localStorage.getItem('qalc.rpn')) || {}).stack.map((x) => x.v); } catch (e) { return []; } });
    out.toasts = await p.evaluate(() => window.__said);
    await H.ctx.close(); return out;
  };
  for (const look of (arg('--looks') || 'line,book').split(',')) for (const row of ROWS.filter((r) => ONLY.test(r[0]))) {
    const want = row[2] && row[2].want; let q, s; try { s = want || await run(row, false, look); q = await run(row, true, look); } catch (e) { bad.push([look, row[0], String(e.message).slice(0, 200)]); console.log('ERR', look, row[0], String(e.message).slice(0, 200)); continue; } n++; if (want) q = Object.assign({ field: q.field.replace('/', '÷'), lines: q.lines }, want.toast ? { toast: q.toasts.length > 0 } : {}); if (q.toasts) { delete q.toasts; delete s.toasts; if (/time is up|engine ends/.test(row[0])) { delete q.msg; delete s.msg; } }
    const same = JSON.stringify(q) === JSON.stringify(s); if (!same) bad.push([look, row[0], { quick: q, slow: s }]);
    if (SAY || !same) console.log((same ? 'same ' : 'DIFF ') + look + ' ' + row[0] + '\n   slow  ' + JSON.stringify(s) + (same ? '' : '\n   quick ' + JSON.stringify(q)));
  }
  C.check('TU01', n + ' rows, quickly and slowly the same', n > 0 && !bad.length, bad.map((x) => x.slice(0, 2)));
  C.check('TU--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
