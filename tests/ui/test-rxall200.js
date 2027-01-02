// QCalc 2.0.0 (the review of 12-07 16:10, 25): regular expressions as programs write them (it.js)
//   RX01 1,700 random expressions against JavaScript's matchAll (positions and groups): \b \B and ^ $ inside (500), (?i) against "iu"
//        (500, with K ſ ß ẞ Σ ς İ ı), \p{…} (300), look-around and back references by the RegExp of the page (400)
//   RX02 the automata of ^ $ \b \B: the NFA, the DFA of the subsets, the smallest DFA and the expression back accept what JavaScript's test
//        accepts (the whole string and "found in"), 260 expressions on the strings of a b space , K up to length 4
//   RX03 each writing of the review in the tool: the lines ✓/✗ and the note of the automata ((^|,)a, a$|c, \b, \B drawn with their ε;
//        (?= (?<= (?<! "Not drawn"; \1 \k<q> (?P=y) "No finite automaton"; \p{L} (?i) (?i: ) [[:alpha:]] \Q…\E \x{61} \R {,2} a++ (?>…));
//        (a+)+b with a look-ahead stopped after 2 seconds and said; \p{Foo}, \p{InGreek}, \2(a), (*UTF8) said (\K is read since 2.6.0, D-265)
//   RX04 the code: grep -P for look-behind, (?=( ))\N for (?> ) in JavaScript, (?i) back reference as /…/ui
//   RX05 German, 360 px, dark, large text: the notes in German, nothing wider than the screen
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8860);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'en' });
  const page = H.page;
  await page.evaluate(() => window.QalcLearn.it('regex')); await page.waitForSelector('.panel.open textarea'); await sleep(800);
  // RX01
  const r1 = await page.evaluate(async () => {
    const X = window.QIT._.conv, out = { n: 0, bad: [], err: 0, js: 0, t: {} };
    let seed = 11; const rnd = (k) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % k; };
    const pos = (str, m) => [Array.from(str.slice(0, m.index)).length, Array.from(str.slice(0, m.index + m[0].length)).length];
    const jsAll = (re, fl, str) => Array.from(str.matchAll(new RegExp(re, 'g' + fl))).map((m) => pos(str, m).concat(Array.from({ length: m.length - 1 }, (x, g) => (m[g + 1] === undefined ? null : m[g + 1]))));
    const mineAll = async (re, str) => {
      const t = X.rxParse(re);
      const res = (await X.rxMatchJobs(t, [{ texts: [str], whole: false, lim: 1000 }]))[0][0];
      if (t.js) out.js++;
      return res.list.map((m) => [m.s, m.e].concat(Array.from({ length: t.groups }, (x, g) => (m.caps[2 * g + 2] < 0 ? null : String.fromCodePoint(...res.cps.slice(m.caps[2 * g + 2], m.caps[2 * g + 3]))))));
    };
    const cmp = async (kind, re, fl, str, re2) => {
      let js;
      try { js = jsAll(re, fl, str); } catch (e) { return; }
      let mine;
      try { mine = await mineAll(re2 || re, str); } catch (e) { out.err++; out.bad.push([kind, re2 || re, str, 'ERR ' + e.message]); return; }
      out.n++; out.t[kind] = (out.t[kind] || 0) + 1;
      if (JSON.stringify(js) !== JSON.stringify(mine)) out.bad.push([kind, re2 || re, str, JSON.stringify(js), JSON.stringify(mine)]);
    };
    const rs = (k, chars) => { let s = ''; const L = rnd(k); for (let q = 0; q < L; q++) s += chars[rnd(chars.length)]; return s; };
    const A1 = ['a', 'b', ' ', '-', '.', '\\w', '\\W', '\\b', '\\B', '^', '$', '(a|b)', 'a*', '\\w+', '[ab-]', '(?:a|\\b)', 'b?'];
    for (let k = 0; k < 500; k++) { const br = []; const nb = 1 + rnd(2); for (let j = 0; j < nb; j++) { let t = ''; const na = 1 + rnd(4); for (let q = 0; q < na; q++) t += A1[rnd(A1.length)]; br.push(t); } await cmp('wb', br.join('|'), 'u', rs(8, 'ab -_')); }
    const A2 = ['a', 'B', 'k', 'S', 'ß', 'é', 'Σ', 'ς', '[a-c]', '[^a]', '\\w', '\\W', '\\b', '[^\\W]', 'σ', '[À-Ö]', '(k|s)', 'İ', 'ı', 'i'];
    const S2 = ['a', 'A', 'b', 'B', 'k', 'K', '\u212a', 's', 'S', '\u017f', 'ß', '\u1e9e', 'é', 'É', 'Σ', 'σ', 'ς', 'İ', 'ı', 'i', 'I', ' ', '-', 'ö', 'Ö'];
    for (let k = 0; k < 500; k++) { let t = ''; const na = 1 + rnd(3); for (let q = 0; q < na; q++) t += A2[rnd(A2.length)]; let s = ''; const L = rnd(6); for (let q = 0; q < L; q++) s += S2[rnd(S2.length)]; await cmp('ci', t, 'iu', s, '(?i)' + t); }
    const P = ['\\p{L}', '\\p{Lu}', '\\P{L}', '\\p{Script=Greek}', '\\p{sc=Han}', '[\\p{N}x]', '\\p{Alphabetic}', '[^\\p{L}]', '\\p{Emoji}', '\\p{Ll}+'];
    const S3 = ['a', 'Z', '1', '٣', 'α', 'Ω', '漢', 'あ', '😀', '-', ' ', 'x', '\u0301', 'Ⅻ'];
    for (let k = 0; k < 300; k++) { const t = P[rnd(P.length)] + (rnd(2) ? P[rnd(P.length)] : ''); let s = ''; const L = rnd(6); for (let q = 0; q < L; q++) s += S3[rnd(S3.length)]; await cmp('prop', t, 'u', s); }
    const A4 = ['a', 'b', '(a|b)', '(?=a)', '(?!b)', '(?<=a)', '(?<!b)', '\\1', '(a+)', 'b*', '(?<n>a|b)', '\\k<n>', '(?:ab)?', '.'];
    for (let k = 0; k < 400; k++) {
      let t = ''; const na = 1 + rnd(4); for (let q = 0; q < na; q++) t += A4[rnd(A4.length)];
      if (/\\k<n>/.test(t) && !/\(\?<n>/.test(t)) t = '(?<n>a|b)' + t;
      if (/\\1/.test(t) && !/\((?!\?)/.test(t)) t = '(a)' + t;
      if ((t.match(/\(\?<n>/g) || []).length > 1) continue;
      await cmp('js', t, 'u', rs(7, 'ab'));
    }
    out.bad = out.bad.slice(0, 5);
    return out;
  });
  check('RX01', 'random expressions against matchAll: \\b \\B ^ $ (500), (?i) as "iu" (500), \\p{…} (300), look-around and back references by the RegExp (' + r1.js + ')', r1.n >= 1600 && r1.t.wb === 500 && r1.t.ci === 500 && r1.t.prop === 300 && r1.js > 80 && r1.err === 0 && r1.bad.length === 0, r1);
  // RX02
  const r2 = await page.evaluate(() => {
    const X = window.QIT._.conv, out = { n: 0, words: 0, bad: [], err: [] };
    let seed = 5; const rnd = (k) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % k; };
    const A = ['a', 'b', ' ', '\\w', '\\W', '\\b', '\\B', '^', '$', '(a|b)', 'a*', '\\w+', '[ab]', '(?:a|\\b)', 'b?', '(^|,)', ','];
    const exprs = ['(^|,)a', 'a$|c', '\\bab\\b', '\\Ba', 'a\\b', '^a|b$', 'x^y', '\\b', '\\B', '(?i)\\bk\\b'];
    for (let k = 0; k < 250; k++) { const br = []; const nb = 1 + rnd(2); for (let j = 0; j < nb; j++) { let t = ''; const na = 1 + rnd(4); for (let q = 0; q < na; q++) t += A[rnd(A.length)]; br.push(t); } exprs.push(br.join('|')); }
    const strs = [''], ch = ['a', 'b', ' ', ',', 'K'];
    for (let L = 1; L <= 4; L++) { const tot = Math.pow(ch.length, L); for (let x = 0; x < tot; x++) { let s = '', y = x; for (let q = 0; q < L; q++) { s += ch[y % ch.length]; y = Math.floor(y / ch.length); } strs.push(s); } }
    for (const re of exprs) for (const search of [false, true]) {
      let N, D, Mn, back;
      try { const t = X.rxParse(re); N = X.rxToNFA(t, null, search); D = X.subsetDFA(N).A; Mn = X.minimize(D).A; try { back = X.rxParse(X.rxShow(X.autoToRx(Mn).rx)); } catch (e) { back = null; } } catch (e) { out.err.push([re, search, e.message]); continue; }
      out.n++;
      const ci = /^\(\?i\)/.test(re), body = re.replace(/^\(\?i\)/, '');
      const js = new RegExp(search ? body : '^(?:' + body + ')$', ci ? 'iu' : 'u');
      for (const s of strs) {
        out.words++;
        const want = js.test(s), got = [X.autoRun(N, s).ok, X.autoRun(D, s).ok, X.autoRun(Mn, s).ok];
        if (back) got.push(X.rxMatches(X.pikeCompile(back), s, true, 1).list.length > 0);
        if (got.some((g) => g !== want)) { out.bad.push([re, search, s, want, got]); break; }
      }
    }
    out.bad = out.bad.slice(0, 5); out.err = out.err.slice(0, 5);
    return out;
  });
  check('RX02', 'the automata of ^ $ \\b \\B (NFA, DFA, smallest DFA, the expression back) accept as JavaScript: ' + r2.n + ' automata, ' + r2.words + ' strings', r2.n === 520 && r2.words > 400000 && !r2.err.length && !r2.bad.length, r2);
  // RX03
  const tryIt = (a, t, find) => page.evaluate(async ([a, t, find]) => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const kind = Array.from(p.querySelectorAll('.it-kindc'))[find ? 1 : 0]; if (!kind.classList.contains('on')) kind.click();
    const ta = p.querySelectorAll('textarea');
    ta[0].value = a; ta[0].dispatchEvent(new Event('input', { bubbles: true }));
    ta[1].value = t; ta[1].dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise((res) => setTimeout(res, a.indexOf('(a+)+') >= 0 ? 3200 : 900));
    const q = (s) => Array.from(p.querySelectorAll(s)).map((x) => x.textContent.trim()).filter(Boolean);
    return { msg: q('.it-msg, [role=alert]').join(' | '), lines: q('.it-rxline .it-rxmark').join(''), auto: q('.it-noauto, .it-cond').join(' | '), nfa: !!p.querySelector('.it-autoview svg'), stop: !!p.querySelector('.it-rxstop') };
  }, [a, t, find]);
  const W = [
    ['(^|,)a', 'a,a\nba\nb,a', true, '✓✗✓', 'cond'], ['a$|c', 'ca\nab\nc', false, '✗✗✓', 'cond'], ['\\bcat\\b', 'cat\nconcat\na cat!', true, '✓✗✓', 'cond'], ['\\Bcat', 'concat\ncat', true, '✓✗', 'cond'],
    ['(?=\\d{3})\\d+', '12345\n12', false, '✓✗', 'look'], ['(?<=\\$)\\d+', 'cost $45\n45', true, '✓✗', 'look'], ['(?<!x)y', 'xy\nay', true, '✗✓', 'look'],
    ['(\\w)\\1', 'hello\nabc', true, '✓✗', 'bref'], ['(?<q>[\'"]).*?\\k<q>', '"hi" and \'yo\'\nnone', true, '✓✗', 'bref'], ['(?P<y>\\d{4})-(?P=y)', '2026-2026\n2026-2025', false, '✓✗', 'bref'],
    ['\\p{L}+', 'Δέλτα\n123', false, '✓✗', 'nfa'], ['(?i)hello', 'HeLLo\nhelp', false, '✓✗', 'nfa'], ['a(?i:b)c', 'aBc\nABC', false, '✓✗', 'nfa'], ['[[:alpha:]]+', 'abc\nabc123', false, '✓✗', 'nfa'],
    ['\\Qa.b\\E', 'a.b\naxb', false, '✓✗', 'nfa'], ['\\x{61}+', 'aaa\nb', false, '✓✗', 'nfa'], ['a\\Rb', 'a\u2028b\nab', false, '✓✗', 'nfa'], ['a{,2}b', 'aab\naaab', false, '✓✗', 'nfa'],
    ['a++a', 'aaa\nb', false, '✗✗', 'atom'], ['(?>a+)b', 'aab\nb', false, '✓✗', 'atom']
  ];
  const r3 = [];
  for (const [a, t, find, want, kind] of W) {
    const s = await tryIt(a, t, find);
    const ok = !s.msg && s.lines === want && (kind === 'cond' ? /hold only somewhere/.test(s.auto) && s.nfa : kind === 'look' ? /^Not drawn: look-ahead/.test(s.auto) && !s.nfa : kind === 'bref' ? /^No finite automaton can be made/.test(s.auto) && !s.nfa : kind === 'atom' ? /^Not drawn: an atomic group/.test(s.auto) : s.nfa && !s.auto);
    r3.push([a, ok ? 'ok' : s]);
  }
  const slow = await tryIt('(?:(a+)+)b(?!c)', 'a'.repeat(36) + '!', false);
  const said = [];
  for (const a of ['\\p{Foo}', '\\p{InGreek}', '\\2(a)', '(*UTF8)x']) said.push((await tryIt(a, 'a', false)).msg);
  check('RX03', 'each writing of the review: lines and the note of the automata (20); (a+)+b stopped after 2 s and said; \\p{Foo} \\p{InGreek} \\2(a) (*UTF8) said',
    r3.every((x) => x[1] === 'ok') && slow.stop && /^Stopped after 2 seconds/.test(slow.msg) && /No such class of Unicode: \\p\{Foo\}/.test(said[0]) && /blocks of Unicode/.test(said[1]) && /there is no group 2 \(the groups: 1\)/.test(said[2]) && /\(\*UTF8\) is not supported/.test(said[3]),
    { bad: r3.filter((x) => x[1] !== 'ok'), slow, said });
  // RX04
  const code = await page.evaluate(() => {
    const X = window.QIT._.conv, c = (a, f) => X.rxCode(X.rxParse(a), f).map((x) => x[1] + ': ' + x[2]).join('\n');
    return { lb: c('(?<=\\$)\\d+', true), at: c('(?>a+)b', false), ci: c('(?i)(a)\\1', true) };
  });
  check('RX04', 'the code: grep -P for a look-behind; (?=( ))\\N for (?> ) in JavaScript, (?> ) in Java; a back reference in (?i): /…/gui',
    /grep -oP '\(\?<=\\\$\)\\d\+'/.test(code.lb) && /\/\^\(\?:\(\?=\(a\+\)\)\\1b\)\$\/u;/.test(code.at) && /\(\?>a\+\)b/.test(code.at) && /Python 3\.11/.test(code.at) && /\/gui;/.test(code.ci), code);
  // RX05
  const G = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'de', dark: true, big: true });
  await G.page.evaluate(() => window.QalcLearn.it('regex')); await G.page.waitForSelector('.panel.open textarea'); await sleep(800);
  const g5 = await G.page.evaluate(async () => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ta = p.querySelectorAll('textarea');
    const out = {};
    for (const a of ['\\bab\\b', '(a)\\1', '(?=a)a']) { ta[0].value = a; ta[0].dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 900)); out[a] = Array.from(p.querySelectorAll('.it-noauto, .it-cond')).map((x) => x.textContent).join(' | '); }
    return out;
  });
  const wide = await G.wide();
  check('RX05', 'German, 360 px, dark, large text: the notes in German, nothing wider than the screen', /ε/.test(g5['\\bab\\b']) && !/hold only/.test(g5['\\bab\\b']) && !/^No finite/.test(g5['(a)\\1']) && !/^Not drawn/.test(g5['(?=a)a']) && wide.bad.length === 0, { g5, wide });
  check('RX--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
