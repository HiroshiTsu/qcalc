// QCalc 2.4.0 (K-2, D-236): the menu of a line of the history: six buttons at the top, the list under them, the rarest behind "Others".
//   LM01 every choice there was before is there (by its key), the six at the top, the rest of them under "Others"   LM02 360 x 740: the six and five more or more in sight without scrolling; 48 px to touch
//   LM03 ten languages at 360, German and French at 320, text 200 %, a phone on its side: no word cut or over its button, names for a screen reader that hold the word seen
//   LM13 a message still shown when the menu opens is above it
//   LM04 Edit   LM05 Copy: the answer   LM06 #n into the expression   LM07 Choose   LM08 Pin, then "Unpin" with the star filled   LM09 Delete and Undo   LM10 "Others" opens in place, and each of it works   LM11 a line of a tool   LM12 a definition, a matrix   LM-- no page errors
// Usage: node tests/ui/test-linemenu240.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { enter } = require('./lib-enter.js');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); }
(async () => {
  const errs = [], browser = await chromium.launch();
  const open = async (o = {}) => {
    const c = await browser.newContext({ viewport: { width: o.w || 360, height: o.h || 740 }, hasTouch: true, isMobile: true, locale: 'en-US' }), p = await c.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(([lang, big]) => {
      if (localStorage.getItem('qalc.lang') === null) for (const [k, v] of Object.entries({ lang, moved112: true, news: '9.99', defaults115: true, try3d: '2026-11-01', settings: { natural: false, auto_rates: false } })) localStorage.setItem('qalc.' + k, JSON.stringify(v));
      if (big) { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important}'; document.addEventListener('DOMContentLoaded', () => document.head.append(st)); }
    }, [o.lang || 'en', !!o.big]);
    await p.goto(BASE + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(500);
    return p;
  };
  const calc = async (p, l) => { for (const x of l) { await p.locator('#expr').fill(x); await enter(p); } };
  const line = (p, n) => p.locator('#history .h-item').filter({ has: p.locator('.h-no', { hasText: new RegExp('^#' + n + '$') }) }).first();
  const menu = async (p, n) => { const m = line(p, n).locator('.h-more'); await m.scrollIntoViewIfNeeded(); await sleep(150); await m.tap(); await p.waitForSelector('#sheet.open'); await sleep(350); };
  const key = async (p, k) => { await p.locator('#sheet.open button[data-key="' + k + '"]').tap(); await sleep(600); };
  const shut = async (p) => { await p.locator('#sheet button[data-key="cancel"]').evaluate((b) => b.click()); await sleep(350); };
  const look = (p) => p.evaluate(() => {
    const box = (e) => e.getBoundingClientRect(), sh = box(document.querySelector('#sheet')), top = [...document.querySelectorAll('#sheet .lm-b')];
    return { keys: [...document.querySelectorAll('#sheet button')].map((b) => b.dataset.key), top: top.map((b) => b.dataset.key), rest: [...document.querySelectorAll('#sheet .lm-rest button')].map((b) => b.dataset.key),
      small: top.filter((b) => box(b).width < 47.5 || box(b).height < 47.5).length, out: top.filter((b) => { const x = box(b.querySelector('.lm-w')), y = box(b); return x.left < y.left - 0.5 || x.right > y.right + 0.5 || y.right > sh.right || y.left < sh.left; }).map((b) => b.textContent),
      name: top.filter((b) => !b.querySelector('.sr-only').textContent.toLowerCase().includes(b.querySelector('.lm-w').dataset.w.toLowerCase())).length,
      seen: [...document.querySelectorAll('#sheet > button')].filter((b) => box(b).height && box(b).bottom <= innerHeight + 1).length, wide: document.querySelector('#sheet').scrollWidth - document.querySelector('#sheet').clientWidth };
  });
  const p = await open();
  await calc(p, ['1980+10%', '25*4', '1/3', '[1,2;3,4]*2', 'rate := 7']);
  await menu(p, 1); let v = await look(p);
  const ALL = ['details', 'whole', 'copy-res', 'copy-expr', 'copy-tex', 'share-img', 'edit', 'digits', 'ins-ans', 'ins-ref', 'select', 'star', 'note', 'l-size', 'del', 'card', 'cancel'];
  check('LM01', 'every choice is there', ALL.every((k) => v.keys.includes(k)) && v.top.join() === 'edit,copy-res,ins-ref,select,star,del' && v.rest.join() === 'copy-tex,digits,ins-ans,l-size', v);
  check('LM02', 'the six and five more in sight, 48 px to touch', v.seen >= 5 && !v.small, v); await shut(p);
  const bad = [];
  for (const o of [{ lang: 'ja' }, { lang: 'de' }, { lang: 'es' }, { lang: 'fr' }, { lang: 'it' }, { lang: 'id' }, { lang: 'ko' }, { lang: 'pt-BR' }, { lang: 'zh-TW' }, { lang: 'de', w: 320, h: 640 }, { lang: 'fr', w: 320, h: 640 }, { lang: 'ja', w: 320, h: 640 }, { lang: 'de', big: true }, { lang: 'fr', big: true, w: 320, h: 640 }, { lang: 'ja', w: 740, h: 360 }]) {
    const q = await open(o); await calc(q, ['25*4', '1+1']); await menu(q, 1); const x = await look(q);
    if (x.top.length !== 6 || x.small || x.out.length || x.name || x.wide > 1 || (!o.big && !o.w && x.seen < 5)) bad.push([o, x]);
    await q.context().close();
  }
  check('LM03', 'ten languages, narrow, large text, on its side', !bad.length, bad);
  const field = () => p.locator('#expr').inputValue();
  await menu(p, 2); await key(p, 'edit');
  check('LM04', 'Edit', await line(p, 2).evaluate((x) => x.classList.contains('editing')), await field());
  await p.locator('.hedit button:visible').last().tap(); await sleep(500);
  await p.evaluate(() => { window.COPIED = []; const n = navigator.clipboard; if (n) n.writeText = (t) => { window.COPIED.push(t); return Promise.resolve(); }; document.addEventListener('copy', () => window.COPIED.push(String(document.activeElement && document.activeElement.value))); if (window.QalcNative && QalcNative.copy) { const c = QalcNative.copy.bind(QalcNative); QalcNative.copy = (t) => { window.COPIED.push(t); return c(t); }; } });
  await menu(p, 2); await key(p, 'copy-res'); const got = await p.evaluate(() => window.COPIED);
  check('LM05', 'Copy: the answer', got.some((t) => String(t).trim() === '100'), got);
  await p.locator('#expr').fill(''); await menu(p, 2); await key(p, 'ins-ref');
  check('LM06', '#2 into the expression', (await field()).trim() === '#2', await field());
  await p.locator('#expr').fill(''); await menu(p, 2); await key(p, 'select');
  check('LM07', 'Choose', await p.evaluate(() => document.body.classList.contains('hselect') && document.querySelectorAll('#history .h-item.sel').length === 1), 0);
  await p.locator('.hselbar .btn.primary').tap(); await sleep(700);
  await menu(p, 2); await key(p, 'star'); await menu(p, 2);
  const star = await p.evaluate(() => { const b = document.querySelector('#sheet button[data-key="star"]'); return [b.querySelector('.lm-w').dataset.w, b.querySelector('path').getAttribute('fill')]; });
  await key(p, 'star');
  check('LM08', 'Pin, then Unpin', star[0] === 'Unpin' && star[1] === 'currentColor' && !(await line(p, 2).evaluate((x) => x.classList.contains('starred'))), star);
  await menu(p, 3); await key(p, 'del'); const gone = await line(p, 3).count();
  await p.locator('.toast button, #toast button').first().tap(); await sleep(600);
  check('LM09', 'Delete and Undo', gone === 0 && await line(p, 3).count() === 1, gone);
  await menu(p, 1); const more = p.locator('#sheet .lm-more'); const shutBefore = await p.locator('#sheet .lm-rest').isHidden();
  await more.scrollIntoViewIfNeeded(); await more.tap(); await sleep(700);
  const opened = [await more.getAttribute('aria-expanded'), await p.locator('#sheet .lm-rest button').evaluateAll((l) => l.filter((b) => b.getBoundingClientRect().height >= 47.5).length)];
  await p.locator('#sheet .lm-rest button[data-key="l-size"]').tap(); await sleep(400); const size = await p.locator('#sheet.open .ts-range').count(); await p.locator('#sheet button').last().tap(); await sleep(400);
  await p.locator('#expr').fill(''); await menu(p, 2); await more.tap(); await sleep(700); await key(p, 'ins-ans'); const ans = await field();
  check('LM10', 'Others: opens in place, its choices work', shutBefore && opened[0] === 'true' && opened[1] === 4 && size === 1 && ans.trim() === '100', { shutBefore, opened, size, ans });
  await p.locator('#expr').fill('');
  await p.evaluate(() => window.QalcLearn.it('sets')); await p.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(900);
  await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .it-abar .it-abtn')).find((x) => /Keep in the history/.test(x.textContent)); b.click(); }); await sleep(500);
  await p.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open'); i++) window.qalcBack(); }); await sleep(500);
  const tool = p.locator('#history .h-item.h-tool .h-more').last();
  if (await tool.count()) { await tool.scrollIntoViewIfNeeded(); await tool.tap(); await p.waitForSelector('#sheet.open'); await sleep(350); const x = await look(p); check('LM11', 'a line of a tool', x.top.join() === 'open,copy-res,star,del' && !x.out.length && !x.small && x.keys.includes('copy-expr') && x.keys.includes('note'), x); await shut(p); }
  else check('LM11', 'a line of a tool', false, 'no such line');
  const kinds = []; for (const n of [4, 5]) { await menu(p, n); const x = await look(p); if (x.top.length !== 6 || x.out.length || x.wide > 1) kinds.push([n, x]); await shut(p); }
  check('LM12', 'a matrix and a definition', !kinds.length, kinds);
  // ((D-238) "Pinned at the top", "Deleted  Undo" and the like were in the middle of the screen, over the first choices of the menu opened next)
  const over = [];
  for (const o of [{}, { lang: 'ja' }, { lang: 'de', w: 320, h: 640, big: true }, { lang: 'fr', w: 740, h: 360 }]) {
    const q = await open(o); await calc(q, ['1+1', '2+2', '3+3']);
    for (const k of ['star', 'del']) {
      await menu(q, k === 'star' ? 2 : 1); await q.locator('#sheet.open button[data-key="' + k + '"]').tap(); await sleep(500);
      await line(q, 3).locator('.h-more').tap(); await q.waitForSelector('#sheet.open'); await sleep(260);
      const g = await q.evaluate(() => { const t = document.getElementById('toast'), x = t.getBoundingClientRect(), y = document.getElementById('sheet').getBoundingClientRect(); return { up: t.classList.contains('show') && !!t.textContent, top: x.top, foot: x.bottom, sheet: y.top }; });
      if (!g.up || g.top < 0 || g.foot > g.sheet + 0.5) over.push([o, k, g]);
      await shut(q);
    }
    await q.context().close();
  }
  check('LM13', 'a message is above the menu opened next, not over its choices', !over.length, over);
  check('LM--', 'no page errors', errs.length === 0, errs);
  await browser.close(); console.log(passed + ' passed, ' + failed + ' failed'); process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); process.exit(1); });
