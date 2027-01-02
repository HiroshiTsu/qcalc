// QCalc 2.0.1 (the review of 12-08 14:54): the in-app review counts the results of the tools of 2.0 as moments that worked
// (reviewMoment('tool')), as the results of the other tools: the tools of IT (it.js, it-*.js), CAD (cad.js) and AR measuring (ar.js).
// Until then the copyText and keepLine given to these tools did not go through reviewMoment. On the test page the app's
// QalcNative.requestReview is stood in for by QalcDev.requestReview (recorded) and installTime by QalcDev.installTime; the clock of the
// page is Playwright's (moved on past the first minute after the start). The conditions are those of 1.17.0: installed 3 days
// or more, opened 5 times, no error, not in the first minute, not asked in the last 30 days (3 a year), not after a Pro sheet …
// ((feature/retention-2612, 12-16) the first two changed: installed 2 days or more, used on 2 days with 3 successes or more (qalc.review:
// useDays, good). The records of the tests have them (2 days, 5 successes), and RW08 is installed 1 day ago (2 days now may ask))
// ((2.2.1, D-088) 1 day since the install is enough now (G1 of feature/growth-221): RW08 is installed 12 hours ago. Installed "1 day ago"
// (Date.now() − 1 day in the stand-in) was exactly the limit: the page reads its clock, then installTime() reads Date.now() again, so the
// time since the install was 1 day less the milliseconds between the two reads, under the limit when they differed and not when they were
// the same millisecond; RW08 asked (failed) in 2 of 3 runs (QCalc実装, stage 2; the reviewer 12-21 20:19). Not a wait of the app: the
// test's own time, put 12 hours from the limit)
//   RW01 IT (Logic and truth tables): Copy asks for the sheet once ('tool'), and a second copy does not ask again (the month)
//   RW02 IT: Keep in the history asks (and the line is kept)
//   RW03 IT: To the notes asks once the lines went into a memo (As a new memo on the sheet of the notes), not when the sheet was
//        cancelled; Into the notes as a table asks
//   RW04 IT: Copy as a table asks; Save as CSV asks (the file saved: fileSaved, as before)
//   RW05 CAD (the sample plate): a distance measured (two taps) asks; in the first minute it does not, and Copy as a table after it does
//   RW06 AR: the values of the AR screen read (a distance) ask; a tap on a value and Copy the result asks too
//   RW07 the ruler and the protractor (the review of 12-08 15:26): a point let go does not ask (still being set), nor arrow keys; the
//        tool closed after a measurement asks, Copy asks, Add to the total asks; opened and closed only does not (three arrows move
//        the point three steps: the point keeps the focus, 2.0.1)
//   RW08 the conditions unchanged: installed 12 hours ago (D-088: 1 day is enough now), a copy in IT does not ask; asked 10 days ago, an AR result does not ask; without
//        Pro, Save as CSV shows the Pro sheet and does not ask (nothing saved)
//   RW09 not every use is a moment: a tool only opened, a set worked out in the input field ({1,2,3} ∪ {3,4}, a line of the tool), a
//        mode of CAD chosen without measuring: not asked
//   RW--  no page errors
// Usage: node tests/ui/test-review201.js [base url] [ja|en]
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const LANG = ARGS.lang('ja');
const J = LANG === 'ja';
const T = (en, ja) => (J ? ja : en);
let passed = 0, failed = 0;
function check(id, name, ok, detail) {
  if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined && !ok ? '  | ' + JSON.stringify(detail).slice(0, 1200) : ''));
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DAY = 86400000, NOW = Date.now();
const TOP = 'Array.from(document.querySelectorAll(".panel.open")).pop()';
const errors = [];
// o: pro (a Pro build bought: true), inst (days since the installation), rec (qalc.review before the start), ruler (the kept ruler)
async function open(browser, o) {
  o = Object.assign({ pro: true, inst: 4 }, o);
  const use = { useDays: [new Date(NOW - DAY).toDateString(), new Date(NOW).toDateString()], good: 5 };
  const rec = Object.assign({}, use, o.rec || { first: NOW - 4 * DAY, opens: 4, last: NOW - 2 * 3600000 });
  const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, deviceScaleFactor: 1, hasTouch: true });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE.replace(/\/$/, '') });
  await ctx.addInitScript(([l, o, rec]) => {
    try {
      if (sessionStorage.getItem('rw')) return;
      sessionStorage.setItem('rw', '1');
      localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l));
      localStorage.setItem('qalc.settings', JSON.stringify({ appearance: 'light', auto_rates: false, natural: false }));
      localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', JSON.stringify('9.99')); localStorage.setItem('qalc.defaults115', 'true');
      localStorage.setItem('qalc.try3d', JSON.stringify('2026-11-01'));
      localStorage.setItem('qalc.review', JSON.stringify(rec));
      localStorage.setItem('qalc.dev.pro', o.pro ? 'true' : 'false');
      if (o.ruler) localStorage.setItem('qalc.it.ruler', JSON.stringify(o.ruler));
    } catch (e) { }
  }, [LANG, o, rec]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.clock.install({ time: NOW });
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  await page.evaluate((inst) => {
    window.__rev = [];
    const D = window.QalcDev;
    const add = {
      installTime: () => Date.now() - inst * 86400000,
      requestReview: (k) => window.__rev.push({ k, sheet: document.getElementById('sheet').classList.contains('open') })
    };
    Object.defineProperty(window, 'QalcDev', { configurable: true, value: Object.assign(Object.create(D || {}), add) });
  }, o.inst);
  const H = { ctx, page };
  H.ev = (f, a) => page.evaluate(f, a);
  H.ff = (ms) => page.clock.fastForward(ms);
  H.home = async () => { await H.ev(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; }); await sleep(300); };
  H.rev = () => H.ev(() => window.__rev.slice());
  H.wait = () => sleep(2300); // (the sheet is asked for 1.5 s after the moment)
  // a button of the panel on top, by its text (the ⭐ Pro mark of a free phone left out)
  H.button = async (label) => {
    const ok = await H.ev(([t, label]) => {
      const p = eval(t), b = Array.from(p.querySelectorAll('button')).find((x) => x.textContent.replace(/\s*⭐ Pro$/, '').trim() === label);
      if (b) b.click();
      return !!b;
    }, [TOP, label]);
    await sleep(700);
    return ok;
  };
  H.it = async (id) => { await H.ev((id) => window.QalcLearn.it(id), id); await sleep(2200); };
  H.cad = async () => {
    await H.ev(() => window.QalcCad.open({ sample: 'plate' }));
    await page.waitForFunction(() => !!(window.QCAD && window.QCAD._.state.doc), null, { timeout: 30000 });
    await sleep(800);
    await H.ev(() => window.QCAD._.state.view.cv.scrollIntoView({ block: 'center' }));
    await sleep(300);
  };
  H.mode = async (k) => { await H.ev(([k, t]) => { const b = eval(t).querySelector('.cad-mode[data-m="' + k + '"]'); if (b && !b.classList.contains('on')) b.click(); }, [k, TOP]); await sleep(250); };
  H.tap2 = async (p, off) => {
    const s = await H.ev((p) => { const V = window.QCAD._.state.view, r = V.cv.getBoundingClientRect(), q = V.toScreen(p); return [r.left + q[0], r.top + q[1]]; }, p);
    await page.mouse.click(s[0] + (off ? off[0] : 0), s[1] + (off ? off[1] : 0)); await sleep(300);
  };
  H.cadRes = () => H.ev((t) => Array.from(eval(t).querySelectorAll('.cad-mres .geo-row')).map((r) => r.querySelector('.geo-val').textContent), TOP);
  // a point of the ruler or the protractor (k) moved by dx px with a finger, and let go
  H.move = async (k, dx) => {
    await H.ev(([k, dx]) => {
      const s = document.querySelector('.panel.open .it-ruler-m'), g = s.querySelectorAll('.it-ruler-h')[k], r = g.querySelector('.it-ruler-hit').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      g.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
      s.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x + dx / 2, clientY: y, pointerId: 1 }));
      s.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x + dx, clientY: y, pointerId: 1 }));
      s.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: x + dx, clientY: y, pointerId: 1 }));
    }, [k, dx]);
    await sleep(300);
  };
  // a button of the sheet of the app (#sheet), by its text
  H.sheetButton = async (label) => {
    const ok = await H.ev((label) => {
      const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.textContent.replace(/\s*⭐ Pro$/, '').trim() === label);
      if (b) b.click();
      return !!b;
    }, label);
    await sleep(700);
    return ok;
  };
  H.rulerText = () => H.ev(() => (document.querySelector('.panel.open .it-ruler-v') || {}).textContent || '');
  return H;
}
const L = {
  copy: T('Copy', 'コピー'), keep: T('Keep in the history', '履歴に残す'), notes: T('To the notes', '計算メモへ'),
  ctable: T('Copy as a table', '表としてコピー'), ntable: T('Into the notes as a table', '計算メモの表へ'), csv: T('Save as CSV', 'CSV で保存'),
  asNew: T('As a new memo', '新しいメモにする'), cancel: T('Cancel', 'キャンセル'), addTotal: T('Add to the total and go on', '合計に足して続ける')
};
const RULER = { ppm: 6.3, mode: 'ruler', unit: 'mm', ref: 'yen1', refName: '1-yen coin', at: NOW - DAY };

(async () => {
  const browser = await chromium.launch();
  // one fresh phone a case: the sheet is asked for once in 30 days
  const one = async (o, run) => { const H = await open(browser, o); try { return await run(H); } finally { await H.ctx.close(); } };
  const itAction = (label, o) => one(o || {}, async (H) => { await H.ff(61000); await H.it('logic'); const r0 = await H.rev(); const ok = await H.button(label); await H.wait(); return { before: r0, ok, rev: await H.rev(), H }; });

  // RW01
  {
    const r = await one({}, async (H) => {
      await H.ff(61000); await H.it('logic');
      const opened = await H.rev();
      const ok = await H.button(L.copy); await H.wait();
      const a = await H.rev();
      await H.button(L.copy); await H.wait();
      const b = await H.rev();
      const rec = await H.ev(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.review')) || '{}'));
      return { opened, ok, a, b, asked: rec.asked };
    });
    check('RW01', 'IT, Logic: Copy asks for the sheet once (\'tool\', no sheet of the app open); a second copy does not ask again',
      r.ok && r.opened.length === 0 && r.a.length === 1 && r.a[0].k === 'tool' && !r.a[0].sheet && r.b.length === 1 && (r.asked || []).length === 1, r);
  }
  // RW02
  {
    const r = await one({}, async (H) => {
      await H.ff(61000); await H.it('logic');
      const n0 = await H.ev(() => document.querySelectorAll('.h-item').length);
      const ok = await H.button(L.keep); await H.wait();
      const n1 = await H.ev(() => document.querySelectorAll('.h-item').length);
      return { ok, n0, n1, rev: await H.rev() };
    });
    check('RW02', 'IT: Keep in the history asks (a line kept: ' + r.n0 + ' → ' + r.n1 + ')', r.ok && r.n1 === r.n0 + 1 && r.rev.length === 1 && r.rev[0].k === 'tool', r);
  }
  // RW03
  {
    // (the notes ask on a sheet: a new memo, or at the end of this memo; the sheet cancelled puts nothing into the notes)
    const a = await one({}, async (H) => {
      await H.ff(61000); await H.it('logic');
      const ok = await H.button(L.notes); await H.wait();
      const asked0 = await H.ev(() => document.getElementById('sheet').classList.contains('open'));
      const r0 = await H.rev();
      const pick = await H.sheetButton(L.asNew); await H.wait();
      return { ok, asked0, r0, pick, rev: await H.rev() };
    });
    const c = await one({}, async (H) => {
      await H.ff(61000); await H.it('logic');
      const ok = await H.button(L.notes); await sleep(400);
      const cancel = await H.sheetButton(L.cancel); await H.wait();
      return { ok, cancel, rev: await H.rev() };
    });
    const b = await one({}, async (H) => { await H.ff(61000); await H.it('logic'); const ok = await H.button(L.ntable); await H.wait(); return { ok, rev: await H.rev() }; });
    check('RW03', 'IT: To the notes asks once the lines went into a new memo (not while the notes ask where, nor when cancelled); Into the notes as a table asks',
      a.ok && a.asked0 && a.r0.length === 0 && a.pick && a.rev.length === 1 && a.rev[0].k === 'tool' && c.ok && c.cancel && c.rev.length === 0 && b.ok && b.rev.length === 1 && b.rev[0].k === 'tool', { a, b, c });
  }
  // RW04
  {
    const a = await itAction(L.ctable);
    const b = await one({}, async (H) => {
      await H.ff(61000); await H.it('logic');
      const dl = H.page.waitForEvent('download', { timeout: 8000 }).then((d) => d.suggestedFilename()).catch(() => '');
      const ok = await H.button(L.csv);
      const name = await dl; await H.wait();
      return { ok, name, rev: await H.rev() };
    });
    check('RW04', 'IT: Copy as a table asks; Save as CSV asks (' + b.name + ' saved)',
      a.ok && a.rev.length === 1 && a.rev[0].k === 'tool' && b.ok && /^QCalc-.+\.csv$/.test(b.name) && b.rev.length === 1 && b.rev[0].k === 'tool', { a: { ok: a.ok, rev: a.rev }, b });
  }
  // RW05
  {
    const a = await one({}, async (H) => {
      await H.ff(61000); await H.cad();
      const r0 = await H.rev();
      await H.mode('dist'); await H.tap2([15, 15], [4, -3]); await H.tap2([105, 65], [-3, 4]);
      const vals = await H.cadRes(); await H.wait();
      return { r0, vals, rev: await H.rev() };
    });
    const b = await one({}, async (H) => {
      await H.cad();
      await H.mode('dist'); await H.tap2([15, 15], [4, -3]); await H.tap2([105, 65], [-3, 4]);
      const vals = await H.cadRes(); await H.wait();
      const inMinute = await H.rev();
      await H.ff(61000);
      const ok = await H.button(L.ctable); await H.wait();
      return { vals, inMinute, ok, rev: await H.rev() };
    });
    check('RW05', 'CAD: a distance measured asks (' + (a.vals[0] || '') + '); in the first minute it does not, and Copy as a table after it does',
      a.r0.length === 0 && a.vals.length === 3 && a.rev.length === 1 && a.rev[0].k === 'tool' && b.vals.length === 3 && b.inMinute.length === 0 && b.ok && b.rev.length === 1 && b.rev[0].k === 'tool', { a, b });
  }
  // RW06
  {
    const ev = { mode: 'dist', len: 1.2345, hor: 1.2, ver: 0.294 };
    const a = await one({}, async (H) => {
      await H.ff(61000);
      await H.ev(() => window.QalcAR.open()); await sleep(1500);
      const r0 = await H.rev();
      await H.ev(async (ev) => { await window.QalcAR.result(ev); }, ev); await sleep(500);
      const vals = await H.ev((t) => Array.from(eval(t).querySelectorAll('.geo-row .geo-val')).map((x) => x.textContent), TOP);
      await H.wait();
      return { r0, vals, rev: await H.rev() };
    });
    const b = await one({}, async (H) => {
      await H.ev(() => window.QalcAR.open()); await sleep(1500);
      await H.ev(async (ev) => { await window.QalcAR.result(ev); }, ev); await sleep(500);
      await H.wait();
      const inMinute = await H.rev();
      await H.ff(61000);
      await H.ev((t) => { const r = eval(t).querySelector('.geo-row'); if (r) r.click(); }, TOP); await sleep(700);
      const k = await H.ev((label) => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.textContent.trim() === label); if (b) b.click(); return !!b; }, T('Copy the result', '結果をコピー'));
      await H.wait();
      return { inMinute, k, rev: await H.rev() };
    });
    check('RW06', 'AR: the values of the AR screen read ask (' + a.vals.join(' | ') + '); a value tapped and copied asks too',
      a.r0.length === 0 && a.vals.length >= 3 && a.rev.length === 1 && a.rev[0].k === 'tool' && b.inMinute.length === 0 && b.k && b.rev.length === 1 && b.rev[0].k === 'tool', { a, b });
  }
  // RW07
  {
    // ((2.0.1, the review of 12-08 15:26) the ruler and the protractor: a point let go does not ask (the points are still being set);
    // the value used (Copy, Add to the total) or the tool closed after a measurement asks)
    const a = await one({ ruler: RULER }, async (H) => {
      await H.ff(61000); await H.it('ruler');
      const r0 = await H.rev();
      await H.move(1, -63);
      const v = await H.rulerText(); await H.wait();
      const r1 = await H.rev();
      await H.move(0, 20); await H.wait();
      const r2 = await H.rev();
      await H.ev(() => window.qalcBack()); await H.wait();
      return { r0, v, r1, r2, closed: await H.ev(() => !document.querySelector('.panel.open .it-ruler-m')), rev: await H.rev() };
    });
    const b = await one({ ruler: Object.assign({}, RULER, { mode: 'prot' }) }, async (H) => {
      await H.ff(61000); await H.it('ruler');
      await H.move(2, -40);
      const v = await H.rulerText(); await H.wait();
      const r1 = await H.rev();
      const ok = await H.button(L.copy); await H.wait();
      return { v, r1, ok, rev: await H.rev() };
    });
    const c = await one({ ruler: RULER }, async (H) => {
      await H.ff(61000); await H.it('ruler');
      // (the point keeps the focus: three arrows move it three steps (one step: 1 unit of the picture), not one)
      const at = () => H.ev(() => { const s = document.querySelector('.panel.open .it-ruler-m'), g = s.querySelectorAll('.it-ruler-h')[1], r = g.querySelector('.it-ruler-hit').getBoundingClientRect(); return [r.left + r.width / 2, s.getScreenCTM().a]; });
      await H.ev(() => document.querySelectorAll('.panel.open .it-ruler-h')[1].focus());
      const x0 = await at();
      for (let i = 0; i < 3; i++) await H.page.keyboard.press('ArrowLeft');
      const x1 = await at();
      const focused = await H.ev(() => !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('.it-ruler-h')));
      await H.wait();
      const r1 = await H.rev();
      const ok = await H.button(L.addTotal); await H.wait();
      return { v: await H.rulerText(), steps: Math.round((x0[0] - x1[0]) / x1[1] * 10) / 10, focused, r1, ok, rev: await H.rev() };
    });
    // (opened and closed without a measurement: not asked)
    const d = await one({ ruler: RULER }, async (H) => { await H.ff(61000); await H.it('ruler'); await H.ev(() => window.qalcBack()); await H.wait(); return { rev: await H.rev() }; });
    check('RW07', 'the ruler: a point let go does not ask (' + a.v + '), the tool closed after it asks; the protractor: an arm let go does not ask (' + b.v.split('  ')[0] + '), Copy asks; three arrows: ' + c.steps + ' steps (the point still focused), not asked, Add to the total asks; opened and closed only: not asked',
      a.r0.length === 0 && /mm/.test(a.v) && a.r1.length === 0 && a.r2.length === 0 && a.closed && a.rev.length === 1 && a.rev[0].k === 'tool' &&
      /°/.test(b.v) && b.r1.length === 0 && b.ok && b.rev.length === 1 && b.rev[0].k === 'tool' &&
      Math.abs(c.steps - 3) < 0.3 && c.focused && c.r1.length === 0 && c.ok && c.rev.length === 1 && c.rev[0].k === 'tool' && d.rev.length === 0, { a, b, c, d });
  }
  // RW08
  {
    const a = await itAction(L.copy, { inst: 0.5, rec: { first: NOW - 0.5 * DAY, opens: 9, last: NOW - 2 * 3600000 } });
    const base = { first: NOW - 90 * DAY, opens: 30, last: NOW - 2 * 3600000 };
    const b = await one({ inst: 90, rec: Object.assign({ asked: [NOW - 10 * DAY] }, base) }, async (H) => {
      await H.ff(61000);
      await H.ev(() => window.QalcAR.open()); await sleep(1500);
      await H.ev(async () => { await window.QalcAR.result({ mode: 'dist', len: 2, hor: 2, ver: 0 }); }); await sleep(500);
      await H.wait();
      return { rev: await H.rev() };
    });
    const c = await one({ pro: false }, async (H) => {
      await H.ff(61000); await H.it('logic');
      const dl = H.page.waitForEvent('download', { timeout: 4000 }).then((d) => d.suggestedFilename()).catch(() => '');
      const ok = await H.button(L.csv);
      const sheet = await H.ev(() => document.getElementById('sheet').classList.contains('open') || !!document.querySelector('.panel.open.pro-panel, .panel.open [data-pro]'));
      const name = await dl; await H.wait();
      return { ok, sheet, name, rev: await H.rev() };
    });
    check('RW08', 'the conditions: installed 12 hours ago, a copy in IT does not ask; asked 10 days ago, an AR result does not ask; without Pro, Save as CSV (the Pro sheet, nothing saved) does not ask',
      a.ok && a.rev.length === 0 && b.rev.length === 0 && c.ok && !c.name && c.rev.length === 0, { a: { ok: a.ok, rev: a.rev }, b, c });
  }
  // RW09
  {
    const r = await one({}, async (H) => {
      await H.ff(61000);
      await H.it('logic'); await H.wait();
      const opened = (await H.rev()).length;
      await H.home();
      await H.page.locator('#expr').fill('{1,2,3} ∪ {3,4}'); await sleep(300); await enter(H.page, { press: () => H.page.keyboard.press('Enter'), after: 700 });
      const line = await H.ev(() => { const it = Array.from(document.querySelectorAll('.h-item')).pop(); return it ? it.textContent : ''; });
      await H.wait();
      const set = (await H.rev()).length;
      await H.cad(); await H.mode('dist'); await H.wait();
      const mode = (await H.rev()).length;
      return { opened, line, set, mode };
    });
    check('RW09', 'not every use: a tool only opened, a set in the input field (' + r.line.replace(/\s+/g, ' ').slice(0, 40) + '), a mode of CAD chosen: not asked',
      r.opened === 0 && /\{1, ?2, ?3, ?4\}/.test(r.line) && r.set === 0 && r.mode === 0, r);
  }
  check('RW--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
