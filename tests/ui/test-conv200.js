// QCalc 2.0.0 (group 1, item 5): regular expressions and automata, the conversions (it.js, free)
//   CV01 (a|b)*abb: the NFA of Thompson (ε), aabb accepted and abab rejected on the tape; the JavaScript regex written agrees
//   CV02 the subsets (the table of sets), the smallest DFA (4 states, the rounds of groups), the regular expression back (state elimination):
//        it is the same language as (a|b)*abb (the check of the page)
//   CV03 300 random regular expressions over {a, b}: the NFA, the DFA, the smallest DFA and the expression back accept the same strings up to
//        length 10 as JavaScript's RegExp; the smallest DFA cannot be made smaller
//   CV04 the same language: (ab)* and ε|a(ba)*b yes, a(b|c)* and a(b*c*)* yes, (a|b)*abb and (a|b)*ab no with a string accepted by one only
//   CV05 what is wrong says why: "(" not closed, ")" alone, more than 300 characters; "Open in Finite automata" opens the automaton there
//   CV06 German, dark, 360 px, large text: nothing wider than the screen
//   CV07 the NFA, the DFA and the smallest DFA drawn in layers from left to right, the NFA scrolled sideways, no arrow through a state
//   CV--  no page errors
// Usage: node test-conv200.js <url>
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('cv')) return; sessionStorage.setItem('cv', '1'); localStorage.clear();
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
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('regex')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(600); };
  H.set = async (a, b) => { await page.evaluate(([a, b]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = p.querySelectorAll('.it-tool > .it-field .it-in'); ins[0].value = a; ins[1].value = b || ''; ins[0].dispatchEvent(new Event('input', { bubbles: true })); }, [a, b]); await sleep(700); return H.state(); };
  H.mode = async (k) => { await page.evaluate((k) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.it-mode'))[k]; b.click(); }, k); await sleep(700); return H.state(); };
  H.word = async (w) => { await page.evaluate((w) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('.it-autoview .it-in'); i.value = w; i.dispatchEvent(new Event('input', { bubbles: true })); }, w); await sleep(250); return H.state(); };
  H.state = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    return { ans: Array.from(p.querySelectorAll('.it-out > .it-block > .it-ans')).map((x) => x.textContent), h: Array.from(p.querySelectorAll('.it-h')).map((x) => x.textContent), msg: (p.querySelector('.it-msg') || {}).textContent || '',
      kind: (p.querySelector('.it-kind') || {}).textContent || '', states: p.querySelectorAll('.it-auto .it-a-q').length, res: (p.querySelector('.it-autoview .it-ans') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent),
      tbls: Array.from(p.querySelectorAll('.it-tbl')).map((tb) => Array.from(tb.querySelectorAll('tr')).map((r) => Array.from(r.cells).map((x) => x.textContent))), code: Array.from(p.querySelectorAll('.it-code')).map((x) => x.textContent) };
  });
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  await H.openTool();
  // CV01
  const r1 = await H.set('(a|b)*abb');
  const w1 = await H.word('aabb'), w2 = await H.word('abab');
  const jsre = (r1.code.find((c) => /const re = /.test(c)) || '').match(/const re = (\/.*\/);/);
  const re = jsre ? eval(jsre[1]) : null;
  check('CV01', '(a|b)*abb: the NFA of Thompson; aabb accepted, abab rejected; the JavaScript regex agrees', /NFA by Thompson/.test(r1.h.join()) && /An NFA/.test(r1.kind) && r1.states > 8 && /Accepted/.test(w1.res) && /Rejected/.test(w2.res) && !!re && re.test('aabb') && !re.test('abab'), { h: r1.h, states: r1.states, w1: w1.res, w2: w2.res, re: jsre && jsre[1] });
  // CV02
  const d1 = await H.mode(1), m1 = await H.mode(2), x1 = await H.mode(3);
  const back = x1.ans.find((a) => a && a !== '(a|b)*abb') || '';
  const same = await page.evaluate((b) => { const C = window.QIT._.conv; const r = C.sameLang(C.rxToNFA(C.rxParse('(a|b)*abb')), C.rxToNFA(C.rxParse(b))); return r === null; }, back);
  check('CV02', 'the subsets (a table of sets), the smallest DFA of 4 states with its rounds, the expression back: the same language', /DFA by subsets/.test(d1.h.join()) && d1.tbls.some((t) => t[0] && /Set of NFA states/.test(t[0][1])) && /smallest DFA \(4 states\)/.test(m1.h.join()) && m1.tbls.some((t) => t[0] && t[0][0] === 'Round') && !!back && same, { d1: d1.h, m1: m1.h, back, same });
  // CV03
  const fz = await page.evaluate(() => {
    const C = window.QIT._.conv, Au = window.QIT._.auto, R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const gen = (d) => { const r = Math.random(); if (d <= 0 || r < 0.3) return ['a', 'b', 'ε'][R(0, 2)]; if (r < 0.55) return gen(d - 1) + gen(d - 1); if (r < 0.75) return '(' + gen(d - 1) + '|' + gen(d - 1) + ')'; if (r < 0.9) return '(' + gen(d - 1) + ')*'; return '(' + gen(d - 1) + ')' + ['+', '?'][R(0, 1)]; };
    const all = []; for (let L = 0; L <= 10; L++) for (let m = 0; m < 1 << L; m++) all.push(Array.from({ length: L }, (x, i) => (m >> (L - 1 - i) & 1 ? 'b' : 'a')).join(''));
    const bad = [];
    let checked = 0;
    for (let i = 0; i < 300; i++) {
      const e = gen(R(1, 4));
      let tree, N, D, M, back;
      try { tree = C.rxParse(e); N = C.rxToNFA(tree); D = C.subsetDFA(N).A; M = C.minimize(D).A; back = C.rxToNFA(C.rxParse(C.rxShow(C.autoToRx(M).rx))); } catch (x) { bad.push([e, 'throw ' + x.message]); continue; }
      const js = new RegExp('^(?:' + C.rxCode(tree)[0][2].match(/\/\^\(\?:(.*)\)\$\//)[1] + ')$');
      // the automata may not know b (an expression with a only): a symbol not in Σ is rejected by each
      for (const w of all) {
        const want = js.test(w);
        const got = [Au.autoRun(N, w).ok, Au.autoRun(D, w).ok, Au.autoRun(M, w).ok, Au.autoRun(back, w).ok];
        if (got.some((g) => g !== want)) { bad.push([e, w, want, got]); break; }
      }
      if (C.minimize(M).A.K.length !== M.K.length) bad.push([e, 'not smallest']);
      checked++;
      if (bad.length > 3) break;
    }
    return { bad, checked };
  });
  check('CV03', '300 random expressions: NFA, DFA, smallest DFA and the expression back accept what RegExp accepts (all strings up to length 10); the smallest cannot be smaller', fz.bad.length === 0 && fz.checked === 300, fz);
  // CV04
  const s1 = await H.set('(ab)*', 'ε|a(ba)*b'), s2 = await H.set('a(b|c)*', 'a(b*c*)*'), s3 = await H.set('(a|b)*abb', '(a|b)*ab');
  check('CV04', '(ab)* = ε|a(ba)*b; a(b|c)* = a(b*c*)*; (a|b)*abb ≠ (a|b)*ab with a string', /Yes/.test(s1.ans[0]) && /Yes/.test(s2.ans[0]) && /No: “[ab]+” is accepted by/.test(s3.ans[0]) && s1.notes.some((n) => /the same$/.test(n)), [s1.ans[0], s2.ans[0], s3.ans[0], s1.notes[0]]);
  // CV05
  const e1 = await H.set('(ab'), e2 = await H.set(')a'), e3 = await H.set('a'.repeat(301));
  await H.set('(a|b)*abb');
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open button')).find((x) => /Open in “Finite automata”/.test(x.textContent)); b.click(); }); await sleep(900);
  const op = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, text: (p.querySelector('textarea.it-in') || {}).value || '' }; });
  check('CV05', '"(" not closed, ")" alone, 301 characters: each said; "Open in Finite automata": the automaton there', /not closed/.test(e1.msg) && /Not understood (here|from here): \)/.test(e2.msg) && /Up to 300 characters/.test(e3.msg) && /Finite automata/.test(op.title) && /^start q0\naccept /.test(op.text), { e: [e1.msg, e2.msg, e3.msg], op: { title: op.title, text: op.text.slice(0, 60) } });
  await H.ctx.close();
  // CV06
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  await D.mode(2);
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'conv200-de.png') });
  await D.ctx.close();
  check('CV06', 'German, dark, 360 px, large text: nothing wider than the screen', lay.sw <= 360 && lay.bw <= lay.cw + 1, lay);
  // CV07 (the NFA, the DFA and the smallest DFA in layers from left to right, scrolled sideways: the review of 12-06, 7)
  const V = await open(browser, { w: 360 });
  await V.openTool();
  await V.set('(a|b)*abb');
  const lay7 = [];
  for (const k of [0, 1, 2]) {
    await V.mode(k);
    lay7.push(await V.page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), d = p.querySelector('.it-autoview .it-dia'), s = d.querySelector('svg');
      const qs = Array.from(s.querySelectorAll('.it-a-q')).map((g) => [g.dataset.q, +g.querySelector('circle').getAttribute('cx'), +g.querySelector('circle').getAttribute('cy')]);
      const bad = [];
      for (const pa of s.querySelectorAll('path.it-a-e[data-e]')) { const [a, b] = pa.getAttribute('data-e').split('→'); const L = pa.getTotalLength(); for (let i = 0; i <= 50; i++) { const P = pa.getPointAtLength(L * i / 50); for (const [n, x, y] of qs) if (n !== a && n !== b && Math.hypot(P.x - x, P.y - y) < 19) { bad.push(a + '→' + b + ' over ' + n); break; } } }
      const start = s.querySelector('.it-a-start').getAttribute('d'), x0 = Math.min(...qs.map((q) => q[1]));
      return { n: qs.length, cw: d.clientWidth, sw: d.scrollWidth, page: document.documentElement.scrollWidth, bad: Array.from(new Set(bad)), startLeft: Number(start.match(/^M([\d.]+)/)[1]) >= 0 && Number(start.match(/L([\d.]+)/)[1]) < x0 };
    }));
  }
  await V.ctx.close();
  check('CV07', 'NFA (scrolled sideways, wider than the screen), DFA and smallest DFA in layers from the left: the start arrow at the left, no arrow through a state, the page not wider', lay7[0].sw > lay7[0].cw + 50 && lay7.every((l) => l.bad.length === 0 && l.startLeft && l.page <= 360) && lay7[2].n === 4, lay7);
  check('CV--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
