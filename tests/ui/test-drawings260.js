// 2.6.0, REVIEW-2 of "Build" (the owner: a diagram is cut, hard to use): every drawing of every IT tool, each calculation with each of its examples
//   DW01 none is drawn smaller than 85 % (DIA_LEAST of it.js); what is wider than the room can be moved sideways, and is moved by a finger
//   DW02 no name in a drawing ends with …: long names are written in full
//   DW03 + − ⤢ of a wide diagram: larger about the middle of what is seen, back, the whole of it
//   DW04 a diagram is seen in one size from the first frame on (it was drawn for a guessed width, with − and + for a moment, and up to four times in 50 ms)
// Usage: [LANGS=ja,en] [W=360] [TOOLS=pert,auto] node test-drawings260.js <url>
const ARGS = require('../lib/testrun.cjs'), fs = require('fs'), path = require('path');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787), C = counter(), check = C.check, W = Number(process.env.W || 360);
// the tools are those of the menu, not a list written here (the list of test-diacut260.js had names that no tool has, and went on without them)
const IDS = [...new Set([...fs.readFileSync(path.join(__dirname, '../../page/app/0480-tools-1.js'), 'utf8').matchAll(/openIT\('([a-z0-9]+)'\)/g)].map((m) => m[1]))];
const TOOLS = process.env.TOOLS ? process.env.TOOLS.split(',') : IDS;
const SCAN = () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!P) return [];
  return Array.from(P.querySelectorAll('svg')).filter((s) => s.getClientRects().length && s.viewBox.baseVal.width > 60 && s.querySelector('text')).map((s) => {
    const v = s.viewBox.baseVal, r = s.getBoundingClientRect(); let e = s.parentElement, moves = false, cut = false;
    for (; e && e !== P; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === 'auto' || o === 'scroll') { const x = e.scrollLeft; e.scrollLeft = 1e6; moves = e.scrollLeft > 0; if (moves) cut = s.getBoundingClientRect().right > e.getBoundingClientRect().right + 1.5; e.scrollLeft = x; break; } if ((o === 'hidden' || o === 'clip') && r.right > e.getBoundingClientRect().right + 1.5) cut = true; }
    if (!moves && r.right > innerWidth + 1.5) cut = true;
    return { c: s.getAttribute('class') || '', k: Math.round(r.width / v.width * 100), cut, moves, finger: getComputedStyle(s).touchAction, dots: Array.from(s.querySelectorAll('text')).map((x) => x.textContent).filter((x) => /[^\s…]…|\.\.\./.test(x)) }; }); };
// long names, as people write them
const LONG = {
  pert: { text: 'Kundenanforderungen 15\nGrundlagenermittlung 25 Kundenanforderungen\n要件定義書の作成と関係者の確認 40 Grundlagenermittlung\nTest 10 Kundenanforderungen\nIntegration 20 Test 要件定義書の作成と関係者の確認', start: '' },
  sets: { defs: 'A = {strawberry, blueberry, 1, (1, 23456)}\nB = {blueberry, raspberry, 2}\nC = {blackcurrant, raspberry, 1}', ex: 'A ∪ B ∪ C' }
};
(async () => {
  const br = await chromium.launch(); let drawn = 0;
  for (const lang of (process.env.LANGS || 'ja,en').split(',')) {
    const H = await open(br, BASE, C, { w: W, h: 780, lang }), p = H.page, small = [], dots = [], none = [], kinds = new Set();
    for (const t of TOOLS) {
      const ok = await p.evaluate(async (x) => { for (const q of document.querySelectorAll('.panel')) q.dataset.old = '1'; try { await window.QalcLearn.it(x); return true; } catch (e) { return false; } }, t); await sleep(1100);
      const top = await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return P && !P.dataset.old ? { modes: [...P.querySelectorAll('.it-mode-pick option')].map((o) => o.value).concat([...P.querySelectorAll('.it-modes .chip')].map((c) => c.dataset.k)).filter((x, i, a) => x && a.indexOf(x) === i) } : null; });
      if (!ok || !top) { none.push(t); continue; }
      const take = async (at) => { for (const s of await p.evaluate(SCAN)) { drawn++; kinds.add(s.c.split(' ').slice(0, 2).join(' ')); if (s.cut || s.k < 85 || s.moves && /^(none|pan-y)$/.test(s.finger)) small.push([t, at, s.c, s.k, s.cut ? 'cut' : '', s.finger]); if (s.dots.length) dots.push([t, at, s.c, s.dots.slice(0, 3)]); } };
      for (const m of top.modes.length ? top.modes : ['']) {
        if (m) { await p.evaluate((k) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), c = P.querySelector('.it-modes [data-k="' + k + '"]'), s = P.querySelector('.it-mode-pick'); if (c) c.click(); else if (s) { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, m); await sleep(500); }
        await take(m + ' start');
        const n = await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); window.__ex = [...P.querySelectorAll('.it-ex-b')].filter((b) => b.getClientRects().length); return window.__ex.length; });
        for (let j = 0; j < n; j++) { await p.evaluate((k) => { const b = window.__ex[k]; if (b && b.isConnected) b.click(); }, j); await sleep(450); await take(m + ' example ' + (j + 1)); }
      }
      if (LONG[t]) { await p.evaluate(([x, s]) => window.QalcLearn.it(x, { state: s }), [t, LONG[t]]); await sleep(1100); const n0 = drawn; await take('long names'); if (drawn === n0) none.push(t + ' with long names'); }
    }
    check('DW01', `${lang}, ${W} px: no drawing of the ${TOOLS.length} tools is smaller than 85 % or cut; a wider one is moved by a finger`, !small.length && !none.length, { small: small.slice(0, 20), none });
    check('DW02', `${lang}: no name in a drawing ends with … (${kinds.size} kinds of drawings)`, !dots.length, dots.slice(0, 20));
    await H.ctx.close();
  }
  if (!process.env.TOOLS) {
    const c = await br.newContext({ viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true }), p = await c.newPage(); await p.addInitScript(() => localStorage.setItem('qalc-lang', 'en')); await p.goto(BASE); await sleep(2500);
    await p.evaluate(() => window.QalcLearn.it('regex', { state: { a: '(?:a(?:b(?:c(?:d(?:e(?:f|gg+)*|hh)+|ii){2,4}|jj)?|kk)+|ll)*x', t: '', r: '', b: '', mode: 'nfa' } })); await sleep(1500);
    const at = () => p.evaluate(() => { const d = Array.from(document.querySelectorAll('.it-rrbox')).filter((x) => x.getClientRects().length).pop(), s = d.querySelector('svg'), v = s.viewBox.baseVal, z = d.querySelector('.it-zoom-l'), r = d.getBoundingClientRect(); return { left: Math.round(d.scrollLeft), over: d.scrollWidth - d.clientWidth, w: d.clientWidth, x: v.x, vw: v.width, sw: s.getBoundingClientRect().width, all: s._base[2], z: z ? z.textContent : '', box: [r.left, r.top, r.width, r.height], role: d.getAttribute('role') }; });
    await p.evaluate(() => Array.from(document.querySelectorAll('.it-rrbox')).filter((x) => x.getClientRects().length).pop().scrollIntoView({ block: 'center' })); await sleep(300);
    const a = await at(), cdp = await c.newCDPSession(p), y = a.box[1] + Math.min(a.box[3] / 2, 80);
    const touch = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await touch('touchStart', 300); for (let k = 1; k <= 20; k++) { await touch('touchMove', 300 - k * 8); await sleep(16); } await touch('touchEnd'); await sleep(700); const b = await at();
    const tap = async (n) => { await p.evaluate((k) => Array.from(document.querySelectorAll('.it-rrbox')).filter((x) => x.getClientRects().length).pop().querySelectorAll('.it-zoom .chip')[k].click(), n); await sleep(300); return at(); };
    const mid = (q) => (q.over > 1 ? (q.left + q.w / 2) / (q.sw / q.vw) : q.x + q.vw / 2);
    const big = await tap(1), back = await tap(0), whole = await tap(2);
    check('DW03', 'a diagram wider than the room: moved by a finger; + − ⤢', a.over > 20 && a.z === '85%' && a.role === 'group' && b.left > 20 && big.vw < a.vw && Math.abs(mid(big) - mid(b)) < 12 && back.z === '85%' && Math.abs(mid(back) - mid(b)) < 12 && whole.over <= 1 && whole.vw === whole.all && whole.sw <= whole.w + 1, { a, b, big, back, whole });
    await c.close();
  }
  if (!process.env.TOOLS) {
    const more = [];
    for (const o of [{ lang: 'id' }, { lang: 'en', big: true }]) {
      const H = await open(br, BASE, C, Object.assign({ w: 360, h: 780, pro: true }, o)), p = H.page; await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(300);
      await p.locator('.panel.open .it-multi').first().fill(''); await sleep(350); await p.locator('.panel.open .it-look').first().click(); await p.waitForSelector('.panel.open .rxm-ways'); await sleep(450);
      await p.evaluate(() => { window.__s = []; (function f() { const z = Array.from(document.querySelectorAll('.panel.open .it-rxb .it-rrbox')).find((x) => x.getClientRects().length), v = z && z.querySelector('svg'); if (v) { const t = Math.round(v.getBoundingClientRect().width) + (z.querySelector('.it-zoom').hidden ? '' : ' with − +'); if (window.__s[window.__s.length - 1] !== t) window.__s.push(t); } requestAnimationFrame(f); })(); });
      for (let j = 0; j < 10; j++) {
        if (!await p.locator('.panel.open .rxm-ways[data-way="smp"]').count()) { await p.locator('.panel.open .rxm-way[data-k="smp"]').first().click(); await sleep(450); }
        await p.evaluate(() => { window.__s.length = 0; }); await sleep(40); const was = await p.evaluate(() => window.__s[0]);
        await p.locator('.panel.open .rxb-samples .it-ex-b').nth(j).click(); await sleep(500); const seen = (await p.evaluate(() => window.__s)).filter((x, i) => i || x !== was); if (seen.length > 1 || !seen.length && !was) more.push([o.lang, j, seen]);
      }
      await H.ctx.close();
    }
    check('DW04', 'the ten samples of "Build" one after another: each diagram seen in one size only', !more.length, more);
  }
  check('DW--', `no page errors; ${drawn} drawings seen`, !C.errors.length && drawn > 0, C.errors);
  await br.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
