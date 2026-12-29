// QCalc 2.4.0 (fix/tools-240): what one pass through every tool found (handoff/integration/fix-tools-240.md).
//   TL-1 a box whose text is no number is named and marked, also while other boxes are empty: six tools (3 languages); 10 % people keeps its own sentence; a stop loss and a take profit too
//   TL-2 the rate of a foreign stock has the currency of the stock in its name, and follows it (a chip, the box typed in)
//   TL-3 a break of 0 is no break
//   TL-4 a sign that cannot be read is shown as it was typed (sets, logic), not by the program's name for it
//   TL-5 −5 ∈ A is read, and A − 5 … is still a difference
//   TL-6 "-5" and "1e30" are no line of hosts (they were 5 hosts and 30)
//   TL-7 the search of Tools finds everyday words and phrases (円の面積, area of a circle), and a word of no tool still finds none
//   G-4 the converter reads what is typed once: 1.250 km/L with "," set is 1250 in the value shown, in the expression kept and in #n (fuel and km), 6,50 and an expression too
//   TL-- no page errors
// Run: node tests/ui/test-tools240.js http://127.0.0.1:PORT/
'use strict';
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787), C = counter();
const msgOf = (H) => H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return { msg: Array.from(P.querySelectorAll('.geo-msg')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' ').trim(), bad: Array.from(P.querySelectorAll('[aria-invalid="true"]')).map((x) => (x.closest('[data-k]') || { dataset: {} }).dataset.k), text: P.innerText.replace(/\s+/g, ' ') }; });
// the boxes of a tool of modes, by their place
const it = async (H, id, vals, mode) => {
  await H.tool(id); await H.page.waitForSelector('.panel.open .it-in', { state: 'attached' }); await sleep(500);
  if (mode) { await H.page.evaluate((k) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), c = P.querySelector('.it-modes [data-k="' + k + '"]'); if (c) c.click(); }, mode); await sleep(400); }
  await H.page.evaluate((vals) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(P.querySelectorAll('.it-in')).filter((x) => x.offsetParent); for (const [k, v] of vals) { const i = typeof k === 'number' ? k : b.findIndex((x) => x.dataset.k === k); b[i].value = v; b[i].dispatchEvent(new InputEvent('input', { bubbles: true })); } }, vals);
  await sleep(900); return msgOf(H);
};
(async () => {
  const b = await chromium.launch();
  for (const [lang, locale, said] of [['ja', 'ja-JP', '数として読めません：abc'], ['en', 'en-US', 'not a number: abc'], ['de', 'de-DE', 'keine Zahl: abc']]) {
    const H = await open(b, BASE, C, { lang, locale, numfmt: lang === 'de' ? 'comma' : 'dot', w: 360, h: 740 }), bad = [];
    for (const [id, k] of [['percent', 'a'], ['split', 'total'], ['loan', 'amount'], ['savings', 'monthly'], ['pnl', 'sell'], ['carry', 'rate']]) {
      await H.tool(id); await H.fill({ [k]: 'abc' }); const r = await msgOf(H);
      if (!r.msg.includes(said) || r.bad.join() !== k) bad.push([id, r.msg, r.bad]);
    }
    C.check('TL-1', lang + ': abc in one box of six tools, the others empty: the box is named and marked', !bad.length, bad.length ? bad : undefined);
    if (lang === 'ja') {
      await H.tool('split'); await H.fill({ total: '1000', n: '10%' }); let r = await msgOf(H);
      C.check('TL-1', '10% people: its own sentence', r.msg && !/数として読めません/.test(r.msg) && r.bad.join() === 'n', r.msg);
      await H.fill({ total: '', n: '3' }); r = await msgOf(H);
      C.check('TL-1', 'an empty box is not called wrong', /入れてください/.test(r.msg) && !r.bad.length, r.msg);
      await H.tool('possize'); await H.fill({ capital: '1000000', entry: '1000', stop: 'abc' }); r = await msgOf(H); const r2 = (await H.fill({ stop: '950', tp: 'xyz' }), await msgOf(H));
      C.check('TL-1', 'a stop and a take profit that are no numbers are called so', /読めません：abc/.test(r.msg) && r.bad.join() === 'stop' && /読めません：xyz/.test(r2.msg) && r2.bad.join() === 'tp', [r.msg, r2.msg]);
      const name = () => H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('[data-k="rate"] .geo-lbl').textContent);
      await H.tool('fxstock'); const n0 = await name(); await H.fill({ price: '150', n: '10', rate: '155' }); await H.chip('cur', 2); const n1 = await name(); await H.fill({ cur: 'chf' }); const n2 = await name();
      C.check('TL-2', 'the rate is named with the currency of the stock: USD, GBP by its chip, chf typed', n0.includes('1 USD =') && n1.includes('1 GBP =') && n2.includes('1 CHF ='), [n0, n1, n2]);
      await H.tool('time'); r = await H.fill({ t1: '9:00', t2: '17:30', brk: '0' });
      C.check('TL-3', '9:00 to 17:30 with a break of 0: 8:30', !!r.rows[0] && r.rows[0].value === '8:30', [r.msg, r.rows]);
      const S = 'U = {-9..9}\nA = {-5, 1, 2}\nB = {2, 3}';
      r = await it(H, 'sets', [[0, S], [1, 'A ∪ ∩ B']]);
      C.check('TL-4', 'A ∪ ∩ B: the sign ∩ is shown', /：∩/.test(r.msg) && !/diff|and/.test(r.msg), r.msg);
      r = await it(H, 'sets', [[0, S], [1, '−5 ∈ A']]); const t1 = r.text; r = await it(H, 'sets', [[0, S], [1, 'A - B']]);
      C.check('TL-5', '−5 ∈ A is true, A - B is still {−5, 1}', /∈ A = 真/.test(t1) && /= \{[−-]5, 1\}/.test(r.text), [t1.slice(0, 200), r.text.slice(0, 200)]);
      r = await it(H, 'logic', [[0, 'p ∧ → q']]);
      C.check('TL-4', 'p ∧ → q: the sign → is shown', /：→/.test(r.msg) && !/imp/.test(r.msg), r.msg);
      const v = []; for (const t of ['-5', '1e30', 'Lab -5']) v.push((await it(H, 'prac', [['net', '192.168.7.0/24'], ['need', t]], 'v4s')).msg);
      const ok = await it(H, 'prac', [['net', '192.168.7.0/24'], ['need', 'LAN-A 50\nWLAN2 20']], 'v4s');
      C.check('TL-6', '-5, 1e30 and Lab -5 are refused; LAN-A 50 and WLAN2 20 are read', v.every((m) => /名前とホスト数/.test(m)) && !ok.msg && /LAN-A/.test(ok.text), [v, ok.msg]);
      await H.page.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } window.qalcOpen('tools'); }); await sleep(700);
      const miss = [];
      for (const [w, id] of [['残業', 'time'], ['半額', 'price'], ['チップ', 'split'], ['締め切り', 'date'], ['ガソリン', 'convert'], ['カロリー', 'convert'], ['成績', 'stats'], ['利益率', 'percent'], ['円の面積', 'flat'], ['area of a circle', 'flat'], ['overtime', 'time'], ['Überstunden', 'time'], ['propina', 'split'], ['税込', 'price'], ['qwxyz', '']]) {
        const got = await H.page.evaluate(async (w) => { const i = document.querySelector('.panel.open input.search'); i.value = w; i.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 120)); return Array.from(document.querySelectorAll('.panel.open .tool-row')).filter((x) => x.offsetParent).map((x) => x.dataset.tool); }, w);
        if (id ? !got.includes(id) : got.length) miss.push([w, got]);
      }
      C.check('TL-7', 'everyday words and phrases find their tool, a word of none finds none', !miss.length, miss.length ? miss : undefined);
    }
    if (lang === 'de') {
      const hist = () => H.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]')), got = [];
      for (const [kind, v] of [['fuel', '1.250'], ['fuel', '6,50'], ['fuel', '(2 + 3) * 2'], ['fuel', '1.234.567'], ['Length', '1.250']]) {
        await H.tool('convert'); const n0 = (await hist()).length;
        const from = await H.page.evaluate(async ([kind, v]) => {
          const wait = (ms) => new Promise((r) => setTimeout(r, ms)), P = Array.from(document.querySelectorAll('.panel.open')).pop();
          const k = Array.from(P.querySelectorAll('button[data-kind]')).find((x) => x.dataset.kind === kind) || P.querySelector('button[data-kind]'); k.click(); await wait(400);
          const i = Array.from(P.querySelectorAll('input')).filter((x) => x.offsetParent)[0]; i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); await wait(1800);
          const r = P.querySelector('.geo-row.tool-main'); if (!r) return ''; r.click(); await wait(500);
          const t = r.querySelector('.geo-name').textContent; Array.from(document.querySelectorAll('#sheet.open button')).find((x) => /Verlauf/.test(x.textContent)).click(); return t;
        }, [kind, v]);
        await sleep(1500); const h = await hist(), l = h[h.length - 1]; got.push([from, h.length > n0 ? l.expr : 'not kept']);
      }
      const want = [['1250 km/L', '1 / (1250 km/L)'], ['6,5 km/L', '1 / (6.50 km/L)'], ['10 km/L', '1 / (((2 + 3) * 2) km/L)'], ['1234567 km/L', '1 / (1234567 km/L)'], ['1250 km', '1250 km to mi']];
      C.check('G-4', 'the value shown and the expression kept are of the same number', got.every((g, i) => g[0] === want[i][0] && g[1].startsWith(want[i][1])), got);
    }
    await H.ctx.close();
  }
  C.check('TL--', 'no page errors', !C.errors.length, C.errors.slice(0, 3));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(1); });
