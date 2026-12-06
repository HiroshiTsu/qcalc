// QCalc 2.0.0 (group 1, item 4): finite automata (it.js, free)
//   AU01 the example (the number of 1s a multiple of 3): a DFA; A = ⟨K, Σ, δ, q₀, F⟩; the diagram (3 states, ◎ on a, the start arrow, a loop);
//        1011 accepted; ⏮ step 0 in a, ▶ steps through a, b, b, c, a
//   AU02 the NFA "ends with ab": abab accepted, aba rejected (the set of states shown); the strings accepted up to length 10 are those ending
//        with ab (the first ones, checked by listing all strings)
//   AU03 200 random automata (DFA and NFA, with ε): the run agrees with the JavaScript written (it runs in Node) on 30 random strings each;
//        the Python written runs and agrees (python3)
//   AU04 ε: a*b* accepts ε, aab, bb and rejects ba
//   AU05 a state moved with a finger: it moves, the diagram stays the same picture
//   AU06 what is wrong says why: a line not understood, a symbol of two characters, 41 states
//   AU07 German, dark, 360 px, large text: nothing wider than the screen
//   AU08 the note of the example in Japanese and German (the review of 12-06, 9)
//   AU--  no page errors
// Usage: node test-auto200.js <url>
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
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
      if (sessionStorage.getItem('au')) return; sessionStorage.setItem('au', '1'); localStorage.clear();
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
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('automata')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(600); };
  H.state = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    return { kind: (p.querySelector('.it-kind') || {}).textContent || '', def: (p.querySelector('.it-def') || {}).textContent || '', msg: (p.querySelector('.it-msg') || {}).textContent || '',
      states: p.querySelectorAll('.it-auto .it-a-q').length, acc: p.querySelectorAll('.it-auto .it-a-c2').length, on: Array.from(p.querySelectorAll('.it-auto .it-a-q.on')).map((g) => g.dataset.q),
      res: (p.querySelector('.it-autoview .it-ans') || {}).textContent || '', tape: Array.from(p.querySelectorAll('.it-cell')).map((c) => c.textContent + (c.classList.contains('head') ? '^' : '')).join(''), words: (p.querySelector('.it-words') || {}).textContent || '', loops: Array.from(p.querySelectorAll('.it-auto path')).filter((x) => / C/.test(x.getAttribute('d'))).length };
  });
  H.text = async (t) => { await page.evaluate((t) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('textarea.it-in'); i.value = t; i.dispatchEvent(new Event('input', { bubbles: true })); }, t); await sleep(500); };
  H.word = async (w) => { await page.evaluate((w) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelectorAll('.it-autoview .it-in')[0]; i.value = w; i.dispatchEvent(new Event('input', { bubbles: true })); }, w); await sleep(250); return H.state(); };
  H.step = async (lbl) => { await page.evaluate((lbl) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.it-autoview .chip')).find((x) => x.textContent === lbl); b.click(); }, lbl); await sleep(150); return H.state(); };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  await H.openTool();
  // AU01
  const s0 = await H.word('1011');
  const st = [];
  st.push((await H.step('⏮')).on.join());
  for (let i = 0; i < 4; i++) st.push((await H.step('▶')).on.join());
  check('AU01', 'the example: a DFA; ⟨K, Σ, δ, q₀, F⟩; 3 states, ◎ on a, loops; 1011 accepted; the states a, b, b, c, a step by step',
    /A DFA/.test(s0.kind) && /K = \{a, b, c\}, Σ = \{0, 1\}, q₀ = a, F = \{a\}/.test(s0.def) && s0.states === 3 && s0.acc === 1 && s0.loops >= 3 && /Accepted/.test(s0.res) && st.join('|') === 'a|b|b|c|a', { s0, st });
  // AU02
  await H.text('start s\naccept u\ns a s\ns b s\ns a t\nt b u');
  const n1 = await H.word('abab'), n2 = await H.word('aba');
  const words = n2.words.split(', ').slice(0, 8);
  const want = []; for (let L = 0; L <= 10 && want.length < 8; L++) for (let m = 0; m < 1 << L && want.length < 8; m++) { const w = Array.from({ length: L }, (x, i) => (m >> (L - 1 - i) & 1 ? 'b' : 'a')).join(''); if (/ab$/.test(w)) want.push(w); }
  check('AU02', 'the NFA "ends with ab": abab accepted, aba rejected with a set of states; the strings accepted are those ending with ab', /An NFA/.test(n1.kind) && /Accepted/.test(n1.res) && /Rejected/.test(n2.res) && /\{s, t\}/.test(n2.res) && words.join() === want.join(), { n1: n1.res, n2: n2.res, words, want });
  // AU03
  const rnd = await page.evaluate(() => {
    const Au = window.QIT._.auto, R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const out = [];
    for (let i = 0; i < 200; i++) {
      const n = R(1, 6), syms = ['a', 'b', 'c'].slice(0, R(1, 3)), nfa = i % 2 === 1, lines = ['start q0', 'accept ' + Array.from({ length: n }, (x, k) => 'q' + k).filter(() => Math.random() < 0.4).join(' ')];
      for (let k = 0; k < n; k++) for (const a of syms) {
        if (nfa) { for (let j = 0; j < n; j++) if (Math.random() < 0.3) lines.push('q' + k + ' ' + a + ' q' + j); if (Math.random() < 0.15) lines.push('q' + k + ' ε q' + R(0, n - 1)); }
        else if (Math.random() < 0.9) lines.push('q' + k + ' ' + a + ' q' + R(0, n - 1));
      }
      const t = lines.filter((l) => l !== 'accept ').join('\n');
      let A0;
      try { A0 = Au.autoParse(t); } catch (e) { out.push({ t, err: e.message }); continue; }
      const js = Au.autoCode(A0).find((c) => c[0] === 'js')[2];
      const acc = new Function(js + '; return accepts;')();
      for (let w = 0; w < 30; w++) {
        const s = Array.from({ length: R(0, 8) }, () => syms[R(0, syms.length - 1)]).join('');
        const a1 = Au.autoRun(A0, s).ok, a2 = acc(s);
        if (a1 !== a2) { out.push({ t, s, a1, a2 }); break; }
      }
    }
    const A1 = Au.autoParse('start a\naccept a\na 0 a\na 1 b\nb 0 b\nb 1 c\nc 0 c\nc 1 a');
    return { bad: out.slice(0, 4), n: out.length, py: Au.autoCode(A1).find((c) => c[0] === 'py')[2], py2: Au.autoCode(Au.autoParse('start s\naccept u\ns a s\ns b s\ns a t\nt b u')).find((c) => c[0] === 'py')[2] };
  });
  let pyOut = '';
  try { pyOut = execFileSync('python3', ['-I', '-c', rnd.py + '\nprint([accepts(w) for w in ["", "1", "111", "1011", "10101"]])\n' + rnd.py2.replace(/accepts/g, 'acc2') + '\nprint([acc2(w) for w in ["ab", "aba", "bab"]])'], { encoding: 'utf8', timeout: 10000 }).trim(); } catch (e) { pyOut = 'ERR ' + e.message; }
  check('AU03', '200 random automata: the run agrees with the JavaScript written; the Python written agrees', rnd.n === 0 && pyOut === '[True, False, True, True, True]\n[True, False, True]', { bad: rnd.bad, pyOut });
  // AU04
  await H.text('start p\naccept q\np a p\np ε q\nq b q');
  const e1 = await H.word(''), e2 = await H.word('aab'), e3 = await H.word('bb'), e4 = await H.word('ba');
  check('AU04', 'a*b* with ε: ε, aab, bb accepted; ba rejected', [e1, e2, e3].every((x) => /Accepted/.test(x.res)) && /Rejected/.test(e4.res), [e1.res, e2.res, e3.res, e4.res]);
  // AU05
  const mv = await page.evaluate(async () => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), svg = p.querySelector('.it-auto'), g = svg.querySelector('.it-a-q[data-q="q"]');
    const c0 = g.querySelector('circle').getAttribute('cx'), b = g.getBoundingClientRect();
    const ev = (t, x, y) => svg.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 3, clientX: x, clientY: y }));
    g.querySelector('circle').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 3, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 }));
    ev('pointermove', b.x + b.width / 2 - 60, b.y + b.height / 2 + 30); ev('pointermove', b.x + b.width / 2 - 90, b.y + b.height / 2 + 40); ev('pointerup', 0, 0);
    const svg2 = p.querySelector('.it-auto');
    return { c0, c1: svg2.querySelector('.it-a-q[data-q="q"] circle').getAttribute('cx'), same: svg === svg2 };
  });
  check('AU05', 'a state moved with a finger: it moves; the same picture', mv.same && Number(mv.c1) < Number(mv.c0) - 30, mv);
  // AU06
  await H.text('this is not a transition at all here'); const x1 = await H.state();
  await H.text('q0 ab q1'); const x2 = await H.state();
  await H.text(Array.from({ length: 41 }, (x, i) => 'q' + i + ' a q' + (i + 1)).join('\n')); const x3 = await H.state();
  check('AU06', 'a line not understood, a symbol of 2 characters, 41 states: each said', /Write a transition|one character/.test(x1.msg) && /one character/.test(x2.msg) && /Up to 40 states/.test(x3.msg), [x1.msg, x2.msg, x3.msg]);
  await H.ctx.close();
  // AU07
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  await D.word('101101');
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'auto200-de.png') });
  await D.ctx.close();
  check('AU07', 'German, dark, 360 px, large text: nothing wider than the screen', lay.sw <= 360 && lay.bw <= lay.cw + 1, lay);
  // AU08
  const notes = [];
  for (const [lang, loc] of [['ja', 'ja-JP'], ['de', 'de-DE']]) { const X = await open(browser, { lang, locale: loc }); await X.openTool(); notes.push(await X.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('textarea.it-in').value.split('\n')[0])); await X.ctx.close(); }
  check('AU08', 'the note of the example in the language of the page (the review of 12-06, 9): Japanese and German', notes[0] === '# 1 の数が 3 の倍数' && notes[1] === '# die Anzahl der 1 ist ein Vielfaches von 3', notes);
  check('AU--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
