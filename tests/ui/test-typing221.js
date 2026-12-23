// QCalc 2.2.1 (NG-103, D-144): while an expression is typed and ends with an operator, the answer so far is shown, pale and with no warning; = says that a value is missing.
// The search tests type whole expressions only, and did not see that this answer had gone.
//   TY01 12 + 3 ×, 2^, (5+3)×, sin(1)/, 3!+ … : the answer of what is before the operator, pale, no message
//   TY02 the same of expressions made at random (tests/reading/tree-write.cjs; SEED)
//   TY03 after = : a value is missing, no line kept
//   TY-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ [SEED=1] [N=24] node tests/ui/test-typing221.js
const { chromium, counter, open } = require('./lib-invariants.js');
const { maker, write } = require('../reading/tree-write.cjs');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', N = Number(process.env.N || 24), SEED = Number(process.env.SEED || 1);
const C = counter('TY'), OPS = [' + ', ' − ', ' × ', ' ÷ ', '^', '+', '*', '/'];
(async () => {
  const browser = await chromium.launch();
  try {
    const page = (await open(browser, BASE, C, { settings: { angle: 'rad', natural: false } })).page, wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const shown = () => page.evaluate(() => { const p = document.getElementById('preview'), t = p.cloneNode(true); t.querySelectorAll('.katex-mathml, .sr').forEach((x) => x.remove()); return { pv: t.textContent.replace(/\s+/g, ' ').trim(), pale: /pending/.test(p.className), msg: document.getElementById('msg').textContent.trim() }; });
    // (until two looks are the same: the engine is slow under qemu)
    const type = async (v) => { await page.fill('#expr', ''); await wait(120); await page.fill('#expr', v); await wait(450); let a = await shown(); for (let k = 0; k < 12; k++) { await wait(200); const b = await shown(); if (b.pv && b.pv === a.pv && !/Calculating/.test(b.pv)) return b; a = b; } return a; };
    const judge = async (e, op) => { const whole = await type(e); if (!/^[=≈]/.test(whole.pv)) return null; const part = await type(e + op); return part.pv === whole.pv && part.pale && !part.msg ? '' : [e + op, whole.pv, part]; };
    const a = [], b = []; let done = 0;
    for (const [e, op] of [['12 + 3', ' ×'], ['5', ' −'], ['2', '^'], ['(5+3)', '×'], ['sin(1)', '/'], ['3!', '+'], ['√4', ' ×'], ['max(2, 3)', ' +'], ['1/3', ' −'], ['2 km', ' +'], ['50%', ' ×']]) { const r = await judge(e, op); if (r !== '') a.push(r); }
    C.check('TY01', 'the answer so far, pale, with no message', !a.length, a.slice(0, 4));
    const next = maker(SEED, { fns: /^(?:sin|cos|ln|exp|√|sqrt|abs|max|round)$/ });
    for (let k = 0; k < N * 6 && done < N; k++) { const t = next(); t.way = {}; let e; try { e = write(t); } catch (x) { continue; } if (e.length > 26 || /x|\|/.test(e)) continue; const r = await judge(e, OPS[k % OPS.length]); if (r === null) continue; done++; if (r) b.push(r); }
    C.check('TY02', 'the same of ' + N + ' at random', done === N && !b.length, [done, b.slice(0, 4)]);
    const c = [];
    for (const t of ['12 + 3 ×', '2^', '7 −']) { const n = await page.evaluate(() => (localStorage.getItem('qalc.history') || '').length); await type(t); await page.focus('#expr'); await page.keyboard.press('Enter'); await wait(1000); const s = await shown(); if (!/missing/.test(s.msg) || await page.evaluate(() => (localStorage.getItem('qalc.history') || '').length) !== n) c.push([t, s]); }
    C.check('TY03', 'after =: a value is missing, nothing kept', !c.length, c);
  } catch (e) { C.check('TY..', String((e && e.stack) || e).slice(0, 500), false); }
  C.check('TY--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
