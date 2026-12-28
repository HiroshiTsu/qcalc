// QCalc 2.0.0 (group 1, item 1): sets and Venn diagrams (it.js, free)
//   SE01 Tools has the group "IT and computing" with "Sets and Venn diagrams"; it opens with its example: (A ∪ B) ∩ C = {3, 6}, the Venn
//        diagram of three sets with a filled part, the elements of the answer in bold
//   SE02 300 random expressions of ∪ ∩ − Δ on random sets of numbers: the same answer as the engine's union, intersect, setdiff and setxor
//   SE03 the complement in U (and without U: in the union, said so), |A ∪ B|, P({a, b, c}) (8 subsets, ∅ first), A × B (pairs), 3 ∈ A ∩ C
//        (true), ⊆ and ⊂ (proper), {2, 4, …, 20} and {1..10}
//   SE04 what is wrong says why: a set not defined, "{" not closed, P( ) of 13 elements (2^13), a number alone ({5}); never an exception
//   SE05 the code: the JavaScript written runs (Node) and gives the answer; the Python written runs (python3) and gives the answer; C and
//        Verilog write the sets as bits of U
//   SE06 the signs: the IT exams (Japanese at first): the complement of a group with a line over it; mathematics: (A ∩ B)ᶜ
//   SE07 German, dark, 360 px, text 200%: nothing wider than the screen; the Venn diagram fits
//   SE--  no page errors
// Usage: node test-sets200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('sets200');
const { execFileSync } = require('child_process');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('se')) return; sessionStorage.setItem('se', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false }, o.dark ? { appearance: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('sets')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(500); };
  H.set = async (defs, ex) => {
    await page.evaluate(([defs, ex]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = p.querySelectorAll('.it-in'); if (defs !== null) { ins[0].value = defs; ins[0].dispatchEvent(new Event('input', { bubbles: true })); } ins[1].value = ex; ins[1].dispatchEvent(new Event('input', { bubbles: true })); }, [defs, ex]);
    await sleep(450);
    return page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { ans: (p.querySelector('.it-ans') || {}).textContent || '', v: (p.querySelector('.it-ans-v') || {}).textContent || '', msg: (p.querySelector('.it-msg') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.it-note')).map((n) => n.textContent),
      venn: !!p.querySelector('.it-venn'), circles: p.querySelectorAll('.it-venn .it-v-c').length, fills: p.querySelectorAll('.it-venn .it-v-fill').length, bold: Array.from(p.querySelectorAll('.it-venn .it-v-on')).map((t) => t.textContent.trim()), ov: !!p.querySelector('.it-ans .it-ov') }; });
  };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  // SE01
  await page.evaluate(() => { document.getElementById('btn-menu').click(); }); await sleep(400);
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('#drawer > button')).find((x) => /^Tools/.test(x.textContent.trim().replace(/^\S+\s*/, '')) || /Tools/.test(x.textContent)); b.click(); }); await sleep(800);
  const grp = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .section-title')).map((x) => x.textContent));
  await page.evaluate(() => document.querySelector('.panel.open .tool-row[data-tool="sets"]').click());
  await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(600);
  const r1 = await H.set(null, '(A ∪ B) ∩ C');
  check('SE01', 'Tools: "IT and computing" › Sets; (A ∪ B) ∩ C = {3, 6}, a Venn diagram of 3 sets, filled, 3 and 6 in bold', grp.indexOf('IT and computing') >= 0 && r1.v === '{3, 6}' && r1.circles === 3 && r1.fills >= 1 && r1.bold.join() === '3,6', { grp, r1 });
  // SE02
  const engine = async (e) => page.evaluate(async (e) => { const r = await window.QalcLearn.calc(e, {}); return r && r.result; }, e);
  await seedPage(page, SEED);
  const cases = await page.evaluate(() => {
    const S = window.QIT._.sets, R = (a, b) => a + Math.floor(RND() * (b - a + 1));
    const rs = () => { const n = R(0, 8), s = new Set(); while (s.size < n) s.add(R(1, 20)); return Array.from(s); };
    const out = [];
    for (let i = 0; i < 300; i++) {
      const A = rs(), B = rs(), C = rs(), op1 = ['∪', '∩', '−', 'Δ'][R(0, 3)], op2 = ['∪', '∩', '−', 'Δ'][R(0, 3)];
      const ex = '(A ' + op1 + ' B) ' + op2 + ' C';
      const D = S.setDefs('A = {' + A.join(', ') + '}\nB = {' + B.join(', ') + '}\nC = {' + C.join(', ') + '}');
      const v = S.setEval(S.setParse(ex), D.defs);
      out.push({ A, B, C, op1, op2, got: Array.from(v.set.values()).map((e) => e.n).sort((x, y) => x - y) });
    }
    return out;
  });
  const F = { '∪': 'union', '∩': 'intersect', '−': 'setdiff', 'Δ': 'setxor' };
  let bad2 = [];
  for (const c of cases) {
    const vec = (a) => '[' + a.join(' ') + ']';
    const e = F[c.op2] + '(' + F[c.op1] + '(' + vec(c.A) + ', ' + vec(c.B) + '), ' + vec(c.C) + ')';
    const r = await engine(e);
    const want = r === '[]' || r === null || r === undefined ? [] : String(r).replace(/[[\]]/g, '').trim().split(/\s+/).filter(Boolean).map(Number).sort((x, y) => x - y);
    if (want.join() !== c.got.join()) { bad2.push({ e, r, got: c.got }); if (bad2.length > 4) break; }
  }
  check('SE02', '300 random (A op B) op C with ∪ ∩ − Δ: the same as the engine (union, intersect, setdiff, setxor)', bad2.length === 0, bad2);
  // SE03
  const defs = 'U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}\nE = {2, 4, …, 20}';
  const g = {};
  for (const ex of ['Aᶜ', '|A ∪ B|', 'P({a, b, c})', '{1, 2} × {x, y}', '3 ∈ A ∩ C', 'B ⊆ E', 'B ⊂ E', 'A ⊂ A', 'A ⊆ A', '|E|']) g[ex] = (await H.set(defs, ex)).v;
  const noU = await H.set('A = {1, 2}\nB = {2, 3}', 'Aᶜ');
  check('SE03', 'Aᶜ in U, |A ∪ B| = 7, P({a, b, c}) 8 subsets from ∅, {1, 2} × {x, y}, 3 ∈ A ∩ C true, ⊆ ⊂, {2, 4, …, 20}; without U: in the union (said)',
    g['Aᶜ'] === '{6, 7, 8, 9, 10}' && g['|A ∪ B|'] === '7' && /^\{∅, \{a\}, \{b\}, \{c\}, \{a, b\}/.test(g['P({a, b, c})']) && (g['P({a, b, c})'].match(/\{/g) || []).length === 8 && g['{1, 2} × {x, y}'] === '{(1, x), (1, y), (2, x), (2, y)}'
      && /true/.test(g['3 ∈ A ∩ C']) && /true/.test(g['B ⊆ E']) && /true/.test(g['B ⊂ E']) && /false/.test(g['A ⊂ A']) && /true/.test(g['A ⊆ A']) && g['|E|'] === '10' && noU.v === '{3}' && noU.notes.some((n) => /There is no U/.test(n)), { g, noU });
  // SE04
  const e1 = await H.set(defs, 'A ∪ Z'), e2 = await H.set('A = {1, 2', 'A'), e3 = await H.set('A = {1..13}', 'P(A)'), e4 = await H.set(defs, 'A ∪ 5');
  check('SE04', 'a set not defined, "{" not closed, P( ) of 13 elements, a number alone: each says why', /Z is not defined/.test(e1.msg) && /Write a set as|not closed/.test(e2.msg) && /2\^13/.test(e3.msg) && /\{5\}/.test(e4.msg), [e1.msg, e2.msg, e3.msg, e4.msg]);
  // SE05
  await H.set(defs, '(A ∪ B)ᶜ ∩ C');
  const codes = await page.evaluate(() => { const S = window.QIT._.sets; const D = S.setDefs('U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}'); return S.setCode(S.setParse('(A ∪ B)ᶜ ∩ C'), D.defs, D.order); });
  const js = codes.find((c) => c[0] === 'js')[2], py = codes.find((c) => c[0] === 'py')[2], cc = codes.find((c) => c[0] === 'c')[2], vv = codes.find((c) => c[0] === 'v')[2];
  let jsOut = null, pyOut = null;
  try { jsOut = execFileSync(process.execPath, ['-e', js + '\nconsole.log([...answer].sort((a, b) => a - b).join(","))'], { encoding: 'utf8', timeout: 10000 }).trim(); } catch (e) { jsOut = 'ERR ' + e.message; }
  try { pyOut = execFileSync('python3', ['-I', '-c', py + '\nprint(",".join(str(x) for x in sorted(answer)))'], { encoding: 'utf8', timeout: 10000 }).trim(); } catch (e) { pyOut = 'ERR ' + e.message; }
  check('SE05', '(A ∪ B)ᶜ ∩ C = {9}: the JavaScript and the Python written give 9; C and Verilog as bits of U', jsOut === '9' && pyOut === '9' && /uint64_t A = 0x1FULL/.test(cc) && /assign Y = /.test(vv) && /wire \[9:0\]/.test(vv), { jsOut, pyOut, cc, vv });
  // SE08 (fix/it-syntax-level, 2.2.0): the C written for ∈ and ∉ (the two places that used ??, not allowed in the page's scripts)
  // gives the bit of the element: compiled with gcc and run, 3 ∈ A ∩ C is 1, 7 ∈ A is 0, 7 ∉ A is 1
  const mem = await page.evaluate(() => { const S = window.QIT._.sets; const D = S.setDefs('U = {1..10}\nA = {1, 2, 3, 4, 5}\nC = {3, 6, 9}'); return ['3 ∈ A ∩ C', '7 ∈ A', '7 ∉ A'].map((ex) => S.setCode(S.setParse(ex), D.defs, D.order).find((c) => c[0] === 'c')[2]); });
  const runC = (src, i) => { try { const fs = require('fs'), os = require('os'), path = require('path'); const d = fs.mkdtempSync(path.join(os.tmpdir(), 'se08-')); fs.writeFileSync(path.join(d, 'a.c'), '#include <stdint.h>\n#include <stdio.h>\nint main(void) {\n' + src + '\nprintf("%d\\n", answer);\nreturn 0;\n}\n'); execFileSync('gcc', ['-O0', '-o', path.join(d, 'a'), path.join(d, 'a.c')], { timeout: 20000 }); return execFileSync(path.join(d, 'a'), { encoding: 'utf8', timeout: 10000 }).trim(); } catch (e) { return 'ERR ' + i + ' ' + e.message.split('\n')[0]; } };
  const memOut = mem.map(runC);
  check('SE08', 'the C written for 3 ∈ A ∩ C, 7 ∈ A, 7 ∉ A compiles (in a main with stdint.h) and prints 1, 0, 1 (the bit of the element)', memOut.length === 3 && /\b1\s*$/.test(memOut[0]) && /\b0\s*$/.test(memOut[1]) && /\b1\s*$/.test(memOut[2]), { memOut, c0: mem[0] });
  await H.ctx.close();
  // SE06
  const J = await open(browser, { lang: 'ja', locale: 'ja-JP' });
  await J.openTool();
  const j1 = await J.set(defs, '(A ∩ B)ᶜ');
  await J.ctx.close();
  const M = await open(browser, { settings: { it_sym: 'math' } });
  await M.openTool();
  const m1 = await M.set(defs, '(A ∩ B)ᶜ');
  await M.ctx.close();
  check('SE06', 'the IT exams (Japanese at first): a line over (A ∩ B); mathematics: (A ∩ B)ᶜ', j1.ov && !/ᶜ/.test(j1.ans) && j1.v === '{1, 3, 5, 6, 7, 8, 9, 10}' && !m1.ov && /\(A ∩ B\)ᶜ/.test(m1.ans), { j1, m1 });
  // SE07
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  await D.set(defs, '(A ∪ B) − C');
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const v = p.querySelector('.it-venn'); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth, venn: v ? Math.round(v.getBoundingClientRect().width) : 0 }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'sets200-de.png') });
  await D.ctx.close();
  check('SE07', 'German, dark, 360 px, large text: nothing wider than the screen; the Venn diagram fits', lay.sw <= 360 && lay.bw <= lay.cw + 1 && lay.venn > 200 && lay.venn <= 360, lay);
  check('SE--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
