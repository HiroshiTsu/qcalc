// QCalc 2.0.0 (group 1, item 5, and the review of 12-06, 1 and 7): regular expressions, test, read and convert (it.js, free)
//   CV01 the phone number (the first example): 5 lines, ✓ ✓ ✓ ✗ ✗; 6 parts in colours, 090-1234-5678 cut into them; the railroad diagram; a
//        meaning for each part
//   CV02 (a|b)*abb: the NFA of Thompson, the subsets (a table of sets), the smallest DFA (4 states, the rounds), the expression back: the same
//   CV03 300 random expressions (classes, ., counts, groups, (?: ), ^ $): against JavaScript's RegExp (u) on 30 strings each, whole and every
//        match with its groups and a replacement; the NFA, the DFA and the smallest DFA accept the same; 200 with lazy quantifiers: whole
//   CV04 the same language: (ab)* = ε|a(ba)*b, \d{3} = [0-9][0-9][0-9], \w+ ≠ [a-z]+ with a string accepted by one only
//   CV05 (changed by item 25 of the review of 12-07 16:10: \b, (?=, \1, [[:digit:]] and ^ in the middle are read now) \b and ^ in the middle
//        drawn with their ε, (?= matched and "Not drawn", \1 matched and "No finite automaton"; a{ and []a] said; "Open in Finite automata"
//   CV06 German, dark, 360 px, large text: nothing wider than the screen
//   CV07 the NFA, the DFA and the smallest DFA drawn in layers from left to right, the NFA fitted to the screen (zoomable), no arrow through a state
//   CV08 find in the string (the postal code): the matches coloured inside the lines, every match in a table, copied as CSV
//   CV09 replace (the date): $3/$2/$1 gives 06/12/2026, the lines that do not match unchanged; the code for Python with \g<3>
//   CV10 a tap on a line puts it on the tape of the automaton and plays it: the characters one by one, then accepted
//   CV11 Japanese: the meanings (数字 1 文字（0〜9）を 1〜4 回) and the count under a loop (1〜4 回)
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
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('regex')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(800); };
  // the fields, in their order: the expression, the strings, the replacement, the other expression
  H.fill = async (v) => {
    await page.evaluate((v) => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ins = p.querySelectorAll('.it-tool > .it-field .it-in, .it-tool .it-block .it-in, .it-tool details > .it-field .it-in');
      const all = Array.from(p.querySelectorAll('.it-in')).filter((x) => !x.closest('.it-autoview'));
      const map = { a: all[0], t: all[1], r: all[2], b: all[3] };
      for (const k of Object.keys(v)) map[k].value = v[k];
      for (const k of Object.keys(v)) map[k].dispatchEvent(new Event('input', { bubbles: true }));
    }, v);
    await sleep(800);
    return H.state();
  };
  H.mode = async (k) => { await page.evaluate((k) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const s = p.querySelector('.it-mode-pick'); if (s) { s.selectedIndex = k; s.dispatchEvent(new Event('change', { bubbles: true })); } else Array.from(p.querySelectorAll('.it-mode'))[k].click(); }, k); await sleep(800); return H.state(); };
  H.state = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const tb = (t) => Array.from(t.querySelectorAll('tr')).map((r) => Array.from(r.cells).map((x) => x.textContent));
    return { msg: (p.querySelector('.it-msg') || {}).textContent || '', h: Array.from(p.querySelectorAll('.it-h')).map((x) => x.textContent),
      lines: Array.from(p.querySelectorAll('.it-rxline')).map((b) => ({ ok: b.classList.contains('ok'), segs: Array.from(b.querySelectorAll('.it-rxtext > span')).map((s) => [/rr-p(\d)/.test(s.className) ? s.className.match(/rr-p(\d)/)[1] : /rr-m/.test(s.className) ? 'm' : '', s.textContent]) })),
      mean: (() => { const t = p.querySelector('.it-mean'); return t ? tb(t) : []; })(), rr: p.querySelectorAll('.it-rr .rr-box').length, rrN: Array.from(p.querySelectorAll('.it-rr .rr-n')).map((x) => x.textContent),
      matches: (() => { const t = p.querySelector('.it-matches'); return t ? tb(t) : []; })(), repl: (() => { const t = p.querySelector('.it-repl'); return t ? tb(t) : []; })(),
      kind: (p.querySelector('.it-autoview .it-kind') || {}).textContent || '', states: p.querySelectorAll('.it-autoview .it-auto .it-a-q').length, res: (p.querySelector('.it-autoview .it-ans') || {}).textContent || '',
      tbls: Array.from(p.querySelectorAll('.it-tbl')).map(tb), ans: Array.from(p.querySelectorAll('.it-ans-v')).map((x) => x.textContent), code: Array.from(p.querySelectorAll('.it-code')).map((x) => x.textContent),
      tape: Array.from(p.querySelectorAll('.it-autoview .it-cell')).map((c) => c.textContent + (c.classList.contains('head') ? '^' : '')).join('') };
  });
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  await H.openTool();
  // CV01
  const s1 = await H.state();
  const l2 = s1.lines[1] ? s1.lines[1].segs.map((x) => x.join(':')).join(' ') : '';
  check('CV01', 'the phone number: ✓ ✓ ✓ ✗ ✗; 090-1234-5678 in the colours of its 6 parts; a railroad diagram; 6 meanings', s1.lines.map((l) => (l.ok ? '✓' : '✗')).join('') === '✓✓✓✗✗' && l2 === '0:0 1:90 2:- 3:1234 4:- 5:5678' && s1.rr >= 6 && s1.mean.length === 7 && s1.mean[2][1] === 'a digit (0–9), 1 to 4 times' && s1.rrN.indexOf('1 to 4') >= 0 && !s1.msg, { lines: s1.lines.map((l) => l.ok), l2, rr: s1.rr, mean: s1.mean, rrN: s1.rrN });
  // CV02
  await H.fill({ a: '(a|b)*abb', t: 'aabb\nabab' });
  const n1 = await H.state(), d1 = await H.mode(1), m1 = await H.mode(2), x1 = await H.mode(3);
  const back = (x1.ans.find((a) => a && a !== '(a|b)*abb' && /[ab]/.test(a)) || '');
  const same = await page.evaluate((b) => { const C = window.QIT._.conv; return C.sameLang(C.rxToNFA(C.rxParse('(a|b)*abb')), C.rxToNFA(C.rxParse(b))) === null; }, back);
  check('CV02', '(a|b)*abb: the NFA of Thompson (ε), the subsets (a table of sets), the smallest DFA of 4 states with its rounds, the expression back: the same', /An NFA/.test(n1.kind) && n1.states > 8 && n1.lines.map((l) => l.ok).join() === 'true,false' && /DFA by subsets/.test(d1.h.join()) && d1.tbls.some((t) => t[0] && /Set of NFA states/.test(t[0][1])) && /smallest DFA \(4 states\)/.test(m1.h.join()) && m1.tbls.some((t) => t[0] && t[0][0] === 'Round') && !!back && same, { n: [n1.kind, n1.states], d1: d1.h, m1: m1.h, back, same });
  await H.mode(0);
  // CV03
  const fz = await page.evaluate(() => {
    const C = window.QIT._.conv, Au = window.QIT._.auto, R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = (a) => a[R(0, a.length - 1)];
    const atoms = ['a', 'b', '0', '1', '-', '\\d', '\\w', '\\s', '\\D', '.', '[ab]', '[^a]', '[0-1a]', '[a-c]', 'é', '\\.', ' '];
    const gen = (d, lazy) => { const q = lazy ? ['*', '+', '?', '*?', '+?', '??', '{1,2}?'] : ['*', '+', '?', '{2}', '{1,3}', '{0,2}', '{2,}']; const r = Math.random(); if (d <= 0 || r < 0.3) return pick(atoms); if (r < 0.5) return gen(d - 1, lazy) + gen(d - 1, lazy); if (r < 0.62) return '(' + gen(d - 1, lazy) + '|' + gen(d - 1, lazy) + ')'; if (r < 0.72) return '(?:' + gen(d - 1, lazy) + ')' + pick(q); if (r < 0.85) return '(' + gen(d - 1, lazy) + ')' + pick(q); return pick(atoms) + pick(q); };
    const chars = ['a', 'b', '0', '1', '-', ' ', 'é', '😀', '\n', '.', 'c'];
    const toCp = (s, i16) => Array.from(s.slice(0, i16)).length;
    const bad = []; let n = 0, k2 = 0;
    for (let i = 0; i < 500 && bad.length < 4; i++) {
      const lazy = i >= 300;
      let e = gen(R(1, 4), lazy); if (Math.random() < 0.1) e = '^' + e; if (Math.random() < 0.1) e = e + '$';
      const tree = C.rxParse(e), M = C.pikeCompile(tree), src = C.rxSource(tree, 'js');
      const re1 = new RegExp('^(?:' + src + ')$', 'u'), reg = new RegExp((tree.anchS ? '^' : '') + src + (tree.anchE ? '$' : ''), 'gu');
      const N = C.rxToNFA(tree), D = C.subsetDFA(N).A, Mi = C.minimize(D).A;
      n++;
      for (let k = 0; k < 30; k++) {
        const s = Array.from({ length: R(0, 7) }, () => pick(chars)).join('');
        const want = re1.test(s), vm = C.rxMatches(M, s, true).list.length > 0, au = [Au.autoRun(N, s).ok, Au.autoRun(D, s).ok, Au.autoRun(Mi, s).ok];
        if (vm !== want || au.some((x) => x !== want)) { bad.push(['whole', e, s, want, vm, au]); break; }
        if (lazy) continue;
        const js = [...s.matchAll(reg)].map((m) => [toCp(s, m.index), toCp(s, m.index + m[0].length)].concat(m.slice(1).map((g) => (g === undefined ? null : g))));
        const r = C.rxMatches(M, s, false);
        const mine = r.list.map((m) => [m.s, m.e].concat(Array.from({ length: M.G }, (x, g) => (m.caps[2 * g + 2] < 0 || m.caps[2 * g + 3] < 0 ? null : String.fromCodePoint(...r.cps.slice(m.caps[2 * g + 2], m.caps[2 * g + 3]))))));
        if (JSON.stringify(js) !== JSON.stringify(mine)) { bad.push(['find', e, s, js, mine]); break; }
        if (s.replace(reg, '[$1|$&]') !== C.rxReplace(M, s, '[$1|$&]', tree.names).text) { bad.push(['replace', e, s]); break; }
        k2++;
      }
    }
    return { n, k2, bad };
  });
  check('CV03', 'random expressions against RegExp (u): 300 whole + every match with groups + replace (' + fz.k2 + ' strings), 200 with lazy quantifiers whole; NFA, DFA, smallest DFA the same', fz.n === 500 && fz.bad.length === 0 && fz.k2 > 8000, fz);
  // CV04
  const s4a = await H.fill({ a: '(ab)*', b: 'ε|a(ba)*b' }), s4b = await H.fill({ a: '\\d{3}', b: '[0-9][0-9][0-9]' }), s4c = await H.fill({ a: '\\w+', b: '[a-z]+' });
  const yes = (s) => s.ans.some((a) => /^Yes: the same language/.test(a)), no = (s) => s.ans.find((a) => /^No: /.test(a)) || '';
  check('CV04', '(ab)* = ε|a(ba)*b; \\d{3} = [0-9][0-9][0-9]; \\w+ ≠ [a-z]+ with a string accepted by the first only', yes(s4a) && yes(s4b) && /^No: “[^”]+” is accepted by the first only/.test(no(s4c)), [s4a.ans, s4b.ans, no(s4c)]);
  await H.fill({ b: '' });
  // CV05
  const es = [];
  for (const e of ['\\bword', '(?=a)b', '(a)\\1', 'a{', '[[:digit:]]', 'a^b', '[]a]']) { const st = await H.fill({ a: e }); await sleep(600); es.push([st.msg, await page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-noauto, .it-cond')).map((x) => x.textContent).join(' | '))]); }
  await H.fill({ a: '(a|b)*abb' });
  await page.evaluate(() => { const b = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('button')).find((x) => /Open in “Finite automata”/.test(x.textContent)); b.click(); }); await sleep(900);
  const op = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, text: (p.querySelector('textarea.it-in') || {}).value || '' }; });
  check('CV05', 'read now: \\b and ^ in the middle (drawn with their ε), look-ahead (Not drawn), back reference (No finite automaton), [[:digit:]]; a{ and []a] said; "Open in Finite automata" opens the automaton there',
    !es[0][0] && /hold only somewhere/.test(es[0][1]) && !es[1][0] && /^Not drawn: look-ahead/.test(es[1][1]) && !es[2][0] && /^No finite automaton can be made: a back reference \(\\1\)/.test(es[2][1]) && /“\{” is a count/.test(es[3][0]) && !es[4][0] && !es[5][0] && /hold only somewhere/.test(es[5][1]) && /Write \] in \[ \] as \\\]/.test(es[6][0]) && /Finite automata/.test(op.title) && /^start q0\naccept /.test(op.text), { es, op: { title: op.title, text: op.text.slice(0, 40) } });
  await H.ctx.close();
  // CV06
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  await D.mode(2);
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'conv200-de.png') });
  await D.ctx.close();
  check('CV06', 'German, dark, 360 px, large text: nothing wider than the screen', lay.sw <= 360 && lay.bw <= lay.cw + 1, lay);
  // CV07 (the review of 12-06, 7)
  const V = await open(browser, { w: 360 });
  await V.openTool();
  await V.fill({ a: '(a|b)*abb', t: '' });
  const lay7 = [];
  for (const k of [0, 1, 2]) {
    await V.mode(k);
    lay7.push(await V.page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), d = p.querySelector('.it-autoview .it-dia'), s = d.querySelector('svg');
      const qs = Array.from(s.querySelectorAll('.it-a-q')).map((g) => { const c = g.querySelector('.it-a-c'); return c.tagName === 'circle' ? [g.dataset.q, +c.getAttribute('cx'), +c.getAttribute('cy'), +c.getAttribute('r'), +c.getAttribute('r')] : [g.dataset.q, +c.getAttribute('x') + c.getAttribute('width') / 2, +c.getAttribute('y') + c.getAttribute('height') / 2, c.getAttribute('width') / 2, c.getAttribute('height') / 2]; });
      const inside = (P, x, y, hw, hh) => Math.hypot(Math.max(Math.abs(P.x - x) - Math.max(0, hw - hh), 0), P.y - y) < hh;
      const bad = [];
      for (const pa of s.querySelectorAll('path.it-a-e[data-e]')) { const [a, b] = pa.getAttribute('data-e').split('→'); const L = pa.getTotalLength(); for (let i = 0; i <= 50; i++) { const P = pa.getPointAtLength(L * i / 50); for (const [n, x, y, hw, hh] of qs) if (n !== a && n !== b && inside(P, x, y, hw, hh)) { bad.push(a + '→' + b + ' over ' + n); break; } } }
      const start = s.querySelector('.it-a-start').getAttribute('d'), x0 = Math.min(...qs.map((q) => q[1] - q[3]));
      const zc = d.querySelector('.it-zoom'), sr = s.getBoundingClientRect(), dr = d.getBoundingClientRect();
      return { n: qs.length, cw: d.clientWidth, sw: d.scrollWidth, svgIn: sr.left >= dr.left - 1 && sr.right <= dr.right + 1, zoom: !!zc && !zc.hidden, page: document.documentElement.scrollWidth, bad: Array.from(new Set(bad)), startLeft: Number(start.match(/L(-?[\d.]+)/)[1]) <= x0 + 0.5 };
    }));
  }
  // (the review of 12-06 14:37: a diagram wider than the screen is fitted to its width, with + − ⤢ and two fingers to zoom, instead of
  //  being scrolled sideways as asked at 11:42)
  check('CV07', 'NFA (fitted to the width of the screen, + − ⤢ shown), DFA and smallest DFA in layers from the left: the start arrow at the left, no arrow through a state, the page not wider', lay7[0].sw <= lay7[0].cw + 1 && lay7[0].svgIn && lay7[0].zoom && lay7.every((l) => l.bad.length === 0 && l.startLeft && l.page <= 360) && lay7[2].n === 4, lay7);
  await V.mode(0);
  // CV08
  await V.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[1].click(); }); await sleep(900);
  const s8 = await V.state();
  await V.page.evaluate(() => { window.__copied = null; const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const f = p.querySelector('.it-matches').closest('details'); f.open = true; try { navigator.clipboard.writeText = (t) => { window.__copied = t; return Promise.resolve(); }; } catch (e) { } const b = Array.from(f.querySelectorAll('button')).find((x) => /CSV/.test(x.textContent)); b.click(); });
  await sleep(300);
  const csv = await V.page.evaluate(() => window.__copied);
  const seg1 = s8.lines[0] ? s8.lines[0].segs.map((x) => x.join(':')).join(' ') : '';
  check('CV08', 'find (the postal code): line 1 ✓ with 123-4567 coloured inside it, line 2 ✗, line 3 ✓ (765-4321 only); 2 matches in the table; CSV',
    s8.lines.map((l) => l.ok).join() === 'true,false,true' && /0:123 1:- 2:4567/.test(seg1) && s8.matches.length === 3 && s8.matches[1].slice(0, 3).join() === '1,2,123-4567' && s8.matches[2].slice(0, 3).join() === '3,14,765-4321' && (!csv || /^Line,Position,Match\n1,2,123-4567\n3,14,765-4321$/.test(csv)), { lines: s8.lines, seg1, m: s8.matches, csv });
  // CV09
  await V.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[2].click(); }); await sleep(900);
  const s9 = await V.state();
  s9.code = await V.page.evaluate(() => { const C = window.QIT._.conv; return C.rxReplaceCode(C.rxParse('(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])'), '$3/$2/$1').map((x) => x[2]); });
  check('CV09', 'replace (the date): $3/$2/$1 → 06/12/2026; 2026-13-01 unchanged (no match), 2026-02-30 → 30/02/2026 (the shape only); Python with \\g<3>',
    s9.repl.length === 5 && s9.repl[1].slice(1).join('|') === '2026-12-06|06/12/2026|1' && s9.repl[2].slice(1).join('|') === '2026-13-01|2026-13-01|0' && s9.repl[3][2] === '30/02/2026' && s9.code.some((c) => /re\.sub\(.*g<3>\/\\+g<2>\/\\+g<1>/.test(c)), { repl: s9.repl, code: s9.code.filter((c) => /re\.sub/.test(c)) });
  // CV10
  await V.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-ex-b'))[0].click(); }); await sleep(900);
  await V.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelectorAll('.it-rxline')[2].click(); });
  const heads = [];
  for (let i = 0; i < 16; i++) { await sleep(500); const st = await V.state(); heads.push(st.tape.indexOf('^')); if (/Accepted/.test(st.res)) break; }
  const s10 = await V.state();
  await V.ctx.close();
  check('CV10', 'a tap on 0120-12-3456: on the tape (12 characters), played one a step, accepted at the end', s10.tape.replace('^', '') === '0120-12-3456⊔' && new Set(heads).size >= 5 && /Accepted/.test(s10.res), { tape: s10.tape, heads, res: s10.res });
  // CV11
  const J = await open(browser, { lang: 'ja', locale: 'ja-JP', w: 360 });
  await J.openTool();
  const j = await J.state();
  await J.ctx.close();
  check('CV11', 'Japanese: 数字 1 文字（0〜9）を 1〜4 回; 1〜4 回 under the loop; the lines ✓ ✓ ✓ ✗ ✗', !!j.mean[2] && j.mean[2][1] === '数字 1 文字（0〜9）を 1〜4 回' && j.rrN.indexOf('1〜4 回') >= 0 && j.lines.map((l) => l.ok).join() === 'true,true,true,false,false', { mean: j.mean.slice(0, 4), rrN: j.rrN });
  check('CV--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
