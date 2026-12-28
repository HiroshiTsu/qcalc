// QCalc (2.3.2, item 47): what is typed and tapped after the first screen is there and before the engine, the rest of the page (app-2.js) and KaTeX are: nothing is lost, all of it in its order, and the
// answers come. Each row is done twice: when all is ready, one step after the other's answer, and at once at the start, with the three let go in some order, also in the middle of it; the field and the new
// lines of the history are to be the same. Until then 2 + 3 = × 4 was 14, sin on the page of functions and a tap on a line of the history were lost.
//   node tests/ui/test-early232.js [address] [--only name,name] [--random 12] [--set plain,textbook,rpn,big]      TEST_SEED=n: other random rows
const { chromium } = require('playwright'), ARGS = require('../lib/testrun.cjs'), { seedOf, rng } = require('../lib/seeded.js');
const BASE = ARGS.base(8787), ONLY = ARGS.opt('only', ''), RANDOM = Number(ARGS.opt('random', '12')), SETS = String(ARGS.opt('set', 'plain,comma,updated,big')).split(','), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const LINES = [{ expr: '1/3', result: '1/3 ≈ 0.333333333333333', n: 1, approx: true, base: 10, angle: 'rad', msgs: [] }, { expr: '6*7', result: '42', n: 2, base: 10, angle: 'rad', msgs: [] }];
const MANY = Array.from({ length: 998 }, (_, i) => ({ expr: '√(' + (i + 2) + ')', result: String(Math.sqrt(i + 2)).slice(0, 14), n: i + 1, approx: true, base: 10, angle: 'rad', msgs: [] })).concat(LINES.map((l, i) => Object.assign({}, l, { n: 999 + i })));
const NOTES = { v: 1, list: Array.from({ length: 40 }, (_, k) => ({ id: 'm' + k, title: 'Notes ' + k, text: Array.from({ length: 200 }, (_, i) => 'x' + i + ' = ' + i + ' * 1.08 + ' + k).join('\n'), t: 1 })) };
const SET = {
  plain: {}, comma: { 'qalc.settings': { auto_rates: false, numfmt: 'comma' }, 'qalc.lang': 'de' }, textbook: { 'qalc.settings': { auto_rates: false, textbook: true } }, rpn: { 'qalc.settings': { auto_rates: false, rpn: true } },
  updated: { 'qalc.news': '2.3.1', 'qalc.seen': '2.3.1' }, // (the first start after an update: the card of what is new)
  big: { 'qalc.history': MANY, 'qalc.notes': NOTES } // (a thousand lines, and 40 sheets of notes of 200 lines)
};
const ROWS = {
  sum: ['2', '+', '3'], goes_on: ['2', '+', '3', '=', '×', '4', '='], three: ['2', '+', '3', '=', '×', '4', '=', '7', '+', '1', '='], anew: ['2', '+', '3', '=', '9'], root: ['√', '9', '=', '+', '1', '='], undone: ['1', '2', '⌫', '3', '='],
  cleared: ['1', '2', 'AC', '3', '+', '4', '='], cleared_after: ['1', '+', '2', '=', 'AC', '3', '+', '4', '='], functions: ['page:1', 'sin', '3', '0', '='], ans: ['5', '=', '6', '=', 'ans', '×', '2', '='],
  keyboard: ['kb:12+30', 'kb:Enter', 'kb:*2', 'kb:Enter'], both: ['√', 'kb:9', '=', 'kb:+1', 'kb:Enter'], line: ['line:0', '×', '3', '='], line_in: ['5', '+', 'line:1', '='], held: ['1', 'long:÷', '2'],
  held_after: ['2', '=', '3', 'long:÷', '4'], paste: ['3', '+', 'paste:4*5', '='], caret: ['1', '2', '◀', '5', '='], percent: ['2', '0', '0', '×', '1', '5', '%', '='], angle: ['3', 'tap:#chip-angle'], history: ['7', 'tap:#btn-hist'], error: ['1', '÷', '0', '=']
};
const RPN = { rpn_add: ['3', 'ENTER', '4', '+'], rpn_more: ['3', 'ENTER', '4', '×', '5', '+', '√'], rpn_line: ['6', 'ENTER', 'ENTER', '×'] };
(async () => {
  const SEED = seedOf('early232'), R = rng(SEED), pick = (a) => a[Math.floor(R() * a.length)], b = await chromium.launch(); let pass = 0, bad = 0;
  const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '−', '×', '÷', '=', '=', '⌫', 'AC', '√', 'ans', 'line:0', 'line:1', 'kb:7', 'kb:+', 'kb:Enter', '◀'];
  const run = async (steps, early, st) => { // early: null, or the step after which each of engine, page, katex is let go
    const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, hasTouch: true, isMobile: true }), p = await ctx.newPage(), errors = [];
    p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load/.test(m.text())) errors.push(m.text()); });
    await p.addInitScript((s) => { if (localStorage.getItem('qalc.lang')) return; for (const k in s) localStorage.setItem(k, JSON.stringify(s[k])); }, Object.assign({ 'qalc.lang': 'en', 'qalc.news': '9.9.9', 'qalc.history': LINES, 'qalc.settings': { auto_rates: false } }, SET[st]));
    const let2 = {}, gate = {}; for (const g of ['engine', 'page', 'katex']) gate[g] = new Promise((r) => { let2[g] = r; });
    if (early) await p.route('**/*', async (r) => { const q = r.request(), u = q.url(); if (q.method() === 'POST' && /"init"/.test(q.postData() || '')) await gate.engine; else if (/app-2\.js$/.test(u)) await gate.page; else if (/katex\.min\.js$/.test(u)) await gate.katex; await r.continue().catch(() => { }); });
    await p.goto(BASE + '?pro=all', { waitUntil: 'commit' }); await p.waitForSelector('#grid .key'); await p.waitForFunction(() => document.querySelectorAll('#history .h-item').length > 1); await sleep(200);
    const there = () => p.waitForFunction(() => /\d\.\d/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
    const rest = async (ms) => { for (let i = 0; i < 200; i++) { await sleep(60); if (await p.evaluate(() => !(window.QalcBusy && QalcBusy()))) break; } await sleep(ms); };
    if (!early) { await there(); await sleep(1300); }
    const at = (sel, i, text) => p.evaluate(([sel, i, t]) => { const l = [...document.querySelectorAll(sel)], k = t ? l.find((x) => x.textContent.trim() === t || x.dataset.kname === t) : l[i < 0 ? l.length + i : i]; if (!k) return null; const r = k.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, [sel, i, text]);
    const missing = []; let n = 0;
    for (const s of steps) {
      const m = /^(page|kb|line|long|tap|paste):(.*)$/.exec(s), k = m ? m[1] : 'key', v = m ? m[2] : s; let c = null;
      if (k === 'kb') { if (v === 'Enter') await p.keyboard.press('Enter'); else await p.keyboard.type(v); }
      else if (k === 'paste') await p.evaluate((t) => { const d = new DataTransfer(); d.setData('text', t); const x = document.getElementById('expr'); if (x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }))) { x.setRangeText(t, x.selectionStart, x.selectionEnd, 'end'); x.dispatchEvent(new Event('input', { bubbles: true })); } }, v);
      else {
        c = k === 'page' ? await at('#pages .ptab', +v) : k === 'line' ? await at('#history .h-item .h-res', LAST[+v]) : k === 'tap' ? await at(v, 0) : await at('#toolbar .key, #grid .key', 0, v);
        if (!c) missing.push(s);
        else if (k === 'long') { await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y), o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 5, pointerType: 'touch' }; window.__held = [e, o]; e.dispatchEvent(new PointerEvent('pointerdown', o)); }, c); await sleep(520); await p.evaluate(() => { const [e, o] = window.__held; e.dispatchEvent(new PointerEvent('pointerup', o)); e.dispatchEvent(new MouseEvent('click', o)); }); }
        else await p.touchscreen.tap(...c);
      }
      if (early) { for (const g in early) if (early[g] === n) let2[g](); await sleep(20 + Math.floor(R() * 90)); } else await rest(420);
      n++;
    }
    if (early) { for (const g of Object.keys(early).sort((x, y) => early[x] - early[y])) { let2[g](); await sleep(250); } await there(); await sleep(500); await rest(300); }
    await rest(700);
    const end = await p.evaluate((n0) => { const h = JSON.parse(localStorage.getItem('qalc.history').replace(/^\u0001[^\u0001]*\u0001/, '')); let st = []; try { st = JSON.parse(localStorage.getItem('qalc.rpn').replace(/^\u0001[^\u0001]*\u0001/, '')).stack.map((x) => x.v); } catch (e) { }
      return { field: document.getElementById('expr').value, // (uses: a note of the names in the line, made when it is first asked for)
        lines: h.filter((x) => x.n > n0).map((x) => x.expr + ' = ' + x.result), whole: h.filter((x) => x.n > n0).map((x) => JSON.stringify(Object.entries(Object.assign({}, x, { t: 0, ms: 0, uses: 0 })).sort())), kept: h.filter((x) => x.n <= n0).length, stack: st, sheet: document.getElementById('sheet').classList.contains('open'), angle: document.getElementById('chip-angle').textContent }; }, st === 'big' ? 1000 : 2);
    await ctx.close(); return { end, missing, errors };
  };
  const LAST = [-2, -1]; // (line 0 and 1: the last two of the start)
  const check = async (name, steps, st, early) => {
    const ready = await run(steps, null, st), now = await run(steps, early, st), same = JSON.stringify(ready.end) === JSON.stringify(now.end) && !now.errors.length && JSON.stringify(ready.missing) === JSON.stringify(now.missing);
    console.log((same ? 'PASS' : 'FAIL') + ' EY ' + st + ' ' + name + ' [' + steps.join(' ') + '] let go after ' + JSON.stringify(early) + '  | ' + (same ? JSON.stringify(now.end.lines) + ' ' + now.end.field : '\n   ready ' + JSON.stringify(ready) + '\n   early ' + JSON.stringify(now)));
    if (same) pass++; else bad++;
  };
  for (const st of SETS) {
    const rows = Object.entries(st === 'rpn' ? RPN : ROWS).filter(([k]) => (ONLY ? ONLY.split(',').includes(k) : st === 'plain' || st === 'rpn' || st === 'textbook' || ['goes_on', 'functions', 'line', 'both', 'cleared_after'].includes(k)));
    for (const [k, steps] of rows) {
      const n = steps.length; await check(k, steps, st, { page: n, engine: n + 1, katex: n + 2 });
      if (st !== 'big') await check(k, steps, st, { engine: 0, katex: n + 1, page: n + 8 });
      if (st === 'plain') await check(k, steps, st, { engine: Math.floor(R() * n), katex: Math.floor(R() * n), page: n });
    }
    if (!ONLY && st !== 'rpn') for (let i = 0; i < (st === 'plain' ? RANDOM : Math.ceil(RANDOM / 4)); i++) {
      // (a line of the history stands elsewhere once = has made a new one: only before the first =)
      let eq = false, before = ''; const steps = Array.from({ length: 4 + Math.floor(R() * 9) }, () => { let s; do s = pick(KEYS); while ((eq && s.startsWith('line')) || ((s === '=' || s === 'kb:Enter') && !/^(kb:)?[1-9]$/.test(before))); before = s; if (s === '=' || s === 'kb:Enter') eq = true; return s; }), n = steps.length;
      await check('random ' + i, steps, st, { engine: Math.floor(R() * (n + 2)), page: Math.floor(R() * (n + 2)), katex: Math.floor(R() * (n + 2)) });
    }
  }
  if (!ONLY) { // what the phone hands over (a text shared to QCalc, the widget's place), the menu's rows, and an engine that does not come at first
    const say = (name, ok, d) => { console.log((ok ? 'PASS' : 'FAIL') + ' EY ' + name + '  | ' + JSON.stringify(d)); if (ok) pass++; else bad++; };
    const open = async (route) => { const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, hasTouch: true, isMobile: true }), p = await ctx.newPage(); let go = () => { }; const gate = new Promise((r) => { go = r; });
      await p.addInitScript((s) => { for (const k in s) localStorage.setItem(k, JSON.stringify(s[k])); }, { 'qalc.lang': 'en', 'qalc.news': '9.9.9', 'qalc.history': LINES, 'qalc.settings': { auto_rates: false } });
      await route(p, gate); await p.goto(BASE + '?pro=all', { waitUntil: 'commit' }); await p.waitForSelector('#grid .key'); await sleep(250); return { ctx, p, go }; };
    const key = (p, k) => p.evaluate((k) => { const x = [...document.querySelectorAll('#toolbar .key, #grid .key')].find((y) => y.textContent.trim() === k).getBoundingClientRect(); return [x.x + x.width / 2, x.y + x.height / 2]; }, k).then((c) => p.touchscreen.tap(...c));
    const later = (p, gate) => p.route('**/app-2.js', async (r) => { await gate; await r.continue(); }), field = (p) => p.evaluate(() => document.getElementById('expr').value), panel = (p) => p.evaluate(() => (document.querySelector('.panel.open') || { textContent: '' }).textContent);
    { const H = await open(later); await H.p.evaluate(() => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'import', text: 'rent 500\nfood 200', subject: 'May', from: 'share' }))); await key(H.p, '7'); await sleep(200); const typed = await field(H.p); H.go(); await sleep(3500);
      say('a text shared at the start opens in the notes', typed === '7' && /rent/.test(await panel(H.p) + await H.p.evaluate(() => [...document.querySelectorAll('.panel.open textarea, .panel.open input')].map((x) => x.value).join())), [typed]); await H.ctx.close(); }
    { // a line tapped within 0.4 s of the opening of the page (the watch over two fingers began at 0 ms: every tap was taken for the end of a pinch and let go)
      const lost = []; for (let i = 0; i < 12; i++) { const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, hasTouch: true, isMobile: true }), p = await ctx.newPage(); await p.addInitScript((h) => { localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.news', '"9.9.9"'); localStorage.setItem('qalc.history', h);
          const now = performance.now.bind(performance), t0 = now(); performance.now = () => (now() - t0) / 8; }, JSON.stringify(LINES)); // (a clock 8 times slower: the first 3 s are the first 0.4)
        await p.goto(BASE + '?pro=all', { waitUntil: 'commit' }); await p.waitForFunction(() => document.querySelectorAll('#history .h-item').length > 1); const c = await p.evaluate(() => { const r = document.querySelector('#history .h-item .h-res').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await p.touchscreen.tap(...c); await sleep(150); const v = await field(p); if (!/1\/3/.test(v)) lost.push(v); await ctx.close(); }
      say('a line tapped as soon as it is there goes into the field, 12 times', !lost.length, lost); }
    { const H = await open(later); await key(H.p, '7'); await H.p.evaluate(() => window.qalcOpen('calc')); await key(H.p, '8'); say('the widget at Calculate: nothing waits', (await field(H.p)) === '78', await field(H.p)); await H.p.evaluate(() => window.qalcOpen('tools')); await key(H.p, '9'); H.go(); await sleep(2500);
      say('the widget at Tools: opens, what was typed is there', /./.test(await panel(H.p)) && (await field(H.p)) === '789', await field(H.p)); await H.ctx.close(); }
    { const H = await open(later); await key(H.p, '7'); const c = await H.p.evaluate(() => { document.getElementById('btn-menu').click(); return null; }); await sleep(400); const at = await H.p.evaluate(() => { const x = [...document.querySelectorAll('#drawer button')].find((y) => /Settings/.test(y.textContent)).getBoundingClientRect(); return [x.x + 40, x.y + x.height / 2]; });
      await H.p.touchscreen.tap(...at); await sleep(200); const before = await panel(H.p); H.go(); await sleep(1200); say('a row of the menu waits for its parts and opens', !before && /Precision|Angle/.test(await panel(H.p)) && c === null, before.slice(0, 40)); await H.ctx.close(); }
    { let n = 0; const H = await open((p) => p.route('**/*', async (r) => { if (r.request().method() === 'POST' && /"init"/.test(r.request().postData() || '') && !n++) { const q = JSON.parse(r.request().postData()); await sleep(900); await r.continue({ postData: JSON.stringify({ id: 987654, cmd: 'rates_info' }) }); await p.evaluate((id) => window.QalcBridge.receive({ id, ok: false, error: 'no engine' }), q.id); } else await r.continue(); }));
      for (const k of ['2', '+', '3', '=']) await key(H.p, k); await sleep(1800); const msg = await H.p.evaluate(() => document.getElementById('msg').textContent), was = await field(H.p); await H.p.evaluate(() => document.getElementById('msg').click()); await sleep(6000);
      const l = await H.p.evaluate(() => [...document.querySelectorAll('#history .h-item, .entry')].map((x) => x.textContent).join(' ')); say('an engine that did not start: said, the expression stays, and = is worked out when it has been tried again', /tap here/.test(msg) && was === '2+3' && /5/.test(await H.p.evaluate(() => document.getElementById('preview').textContent)) && n >= 2, [msg, was, n, l.slice(-60)]); await H.ctx.close(); }
  }
  console.log(pass + ' passed, ' + bad + ' failed'); await b.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
