// QCalc 2.0.0 (group 1, item 6): sequential machines, Mealy and Moore (it.js, free)
//   MA01 the example (Mealy, the output 1 after two 1s): M = ⟨K, Σ, Λ, δ, λ, q₀⟩; the diagram with "1/1" on an arrow; the table B/1 (signs of
//        mathematics); 0110111 gives 0010011; ⏮ ▶: the state lit and the output tape growing; the table of the states
//   MA02 Moore (odd number of 1s): the states drawn E /0 and O /1; 1101 gives 01001 (λ(q₀) first, said); the table of the states with t = 0 … 4
//   MA03 written as a table (state 0 1, the cells A0 B1: the two's complement, the lowest bit first) and as a table with pipes, δ( ) λ( ),
//        arrows and four columns: the same machines; 60 random numbers of 8 bits: the output is 256 − n
//   MA04 200 random machines (Mealy and Moore): the JavaScript written agrees with the run; the Python written too (python3); Mealy → Moore
//        and Moore → Mealy give the same outputs (after λ(q₀)) on every string up to length 6; the text written back reads the same
//   MA05 "Use this machine" (as a Moore machine) puts the Moore machine in the field: the same outputs after λ(q₀)
//   MA06 what is wrong says why: outputs on both, no outputs, two next states, a state without output, B1 not readable, a "/" in a word, 202 states;
//        an input not in Σ and a missing transition stop the run, said; more than 500 inputs: said
//   MA08 words for the inputs and the outputs (a login screen: login, ok, fail, timeout / ask, show, beep): typed with spaces; the cells auth/ask;
//        the code with lists of words (C: strcmp)
//   MA09 a Moore machine with words (a traffic light): the check of the specification and the tests with the outputs they should give
//   MA10 Play: the arrow of each step lit, the outputs and the table of the states growing (the review of 12-06, 10)
//   MA07 German, dark, 360 px, large text, the exam's signs: the table B1 (next state and output side by side); nothing wider than the screen
//   MA--  no page errors
// Usage: node test-mach200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('mach200');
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
      if (sessionStorage.getItem('ma')) return; sessionStorage.setItem('ma', '1'); localStorage.clear();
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
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('machines')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(600); };
  H.state = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const tb = (t) => Array.from(t.querySelectorAll('tr')).map((r) => Array.from(r.cells).map((x) => x.textContent));
    const v = p.querySelector('.it-machview');
    return { kind: (p.querySelector('.it-kind') || {}).textContent || '', defs: Array.from(p.querySelectorAll('.it-def')).map((x) => x.textContent), msg: (p.querySelector('.it-msg') || {}).textContent || '',
      states: p.querySelectorAll('.it-auto .it-a-q').length, labels: Array.from(p.querySelectorAll('.it-auto .it-a-t')).map((x) => x.textContent), subs: Array.from(p.querySelectorAll('.it-auto .it-a-o')).map((x) => x.textContent),
      on: Array.from(p.querySelectorAll('.it-auto .it-a-q.on')).map((g) => g.dataset.q), tbls: v ? Array.from(v.querySelectorAll('.it-tbl')).map(tb) : [],
      trace: v && v.querySelector('.it-trace') ? tb(v.querySelector('.it-trace')) : [], res: v ? Array.from(v.querySelectorAll('.it-ans')).map((x) => x.textContent) : [],
      tapeO: Array.from(p.querySelectorAll('.it-tape-o .it-cell')).map((c) => c.textContent).join(''), tapeI: Array.from(p.querySelectorAll('.it-tape:not(.it-tape-o) .it-cell')).map((c) => c.textContent + (c.classList.contains('head') ? '^' : '')).join(''),
      notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent), text: (p.querySelector('textarea.it-in') || {}).value || '' };
  });
  H.text = async (t) => { await page.evaluate((t) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('textarea.it-in'); i.value = t; i.dispatchEvent(new Event('input', { bubbles: true })); }, t); await sleep(500); return H.state(); };
  H.word = async (w) => { await page.evaluate((w) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('.it-machview .it-in'); i.value = w; i.dispatchEvent(new Event('input', { bubbles: true })); }, w); await sleep(250); return H.state(); };
  H.step = async (lbl) => { await page.evaluate((lbl) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('.it-machview .chip')).find((x) => x.textContent === lbl); b.click(); }, lbl); await sleep(150); return H.state(); };
  return H;
}
const outOf = (s) => (s.res.find((x) => /^Output string/.test(x)) || '').replace(/^Output string\s*/, '').replace(/A Moore.*$/, '');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  await H.openTool();
  // MA01
  const s1 = await H.word('0110111');
  const st = [];
  for (const k of ['⏮', '▶', '▶', '▶']) { const s = await H.step(k); st.push(s.on.join() + ':' + s.tapeO.replace(/^out/, '')); }
  check('MA01', 'Mealy (two 1s): ⟨K, Σ, Λ, δ, λ, q₀⟩; 1/1 on an arrow; the table B/1; 0110111 → 0010011; the states A, A, B, B with the outputs 0, 00 lit step by step; the table of the states',
    /A Mealy machine/.test(s1.kind) && /M = ⟨K, Σ, Λ, δ, λ, q₀⟩, K = \{A, B\}, Σ = \{0, 1\}, Λ = \{0, 1\}, q₀ = A/.test(s1.defs[0]) && /λ: K × Σ → Λ/.test(s1.defs[1]) && s1.states === 2 && s1.labels.indexOf('1/1') >= 0 &&
    JSON.stringify(s1.tbls[0]) === JSON.stringify([['State', '0', '1'], ['→A', 'A/0', 'B/0'], ['B', 'A/0', 'B/1']]) && outOf(s1) === '0010011' && st.join('|') === 'A:|A:0|B:00|B:001' &&
    s1.trace.length === 8 && s1.trace[3].join() === '2,B,1,1,B', { s1: { kind: s1.kind, defs: s1.defs, labels: s1.labels, t: s1.tbls[0], out: outOf(s1), trace: s1.trace.slice(0, 4) }, st });
  // MA02
  const s2a = await H.text('# odd\nstart E\nout E 0\nout O 1\nE 0 E\nE 1 O\nO 0 O\nO 1 E');
  const s2 = await H.word('1101');
  check('MA02', 'Moore (odd number of 1s): E /0 and O /1 in the circles; 1101 → 01001, λ(q₀) first said; the table t = 0 … 4',
    /A Moore machine/.test(s2a.kind) && /λ: K → Λ/.test(s2.defs[1]) && s2.subs.join() === '/0,/1' && outOf(s2) === '01001' && s2.notes.some((n) => /output of q₀ first/.test(n)) && s2.trace.length === 6 && s2.trace[5].join() === '4,O,1,,' && JSON.stringify(s2.tbls[0][1]) === JSON.stringify(['→E', 'E', 'O', '0']), { subs: s2.subs, out: outOf(s2), trace: s2.trace, t: s2.tbls[0] });
  // MA03
  await seedPage(page, SEED);
  const same = await page.evaluate(() => {
    const Mc = window.QIT._.mach, ws = ['', '0110111', '1111', '010101', '1'];
    const forms = ['A 0/0 A\nA 1/0 B\nB 0/0 A\nB 1/1 B', '| | 0 | 1 |\n|---|---|---|\n| A | A/0 | B/0 |\n| B | A/0 | B/1 |', 'state 0 1\nA A0 B0\nB A0 B1', 'δ(A,0)=A\nλ(A,0)=0\nδ(A,1)=B\nλ(A,1)=0\nδ(B,0)=A\nλ(B,0)=0\nδ(B,1)=B\nλ(B,1)=1', 'A -0/0-> A\nA -1/0-> B\nB -0/0-> A\nB -1/1-> B', 'A 0 A 0\nA 1 B 0\nB 0 A 0\nB 1 B 1'];
    const outs = forms.map((f) => ws.map((w) => Mc.machRun(Mc.machParse(f), Array.from(w)).outs.join('')).join('|'));
    const tw = Mc.machParse('state 0 1\nA A0 B1\nB B1 B0');
    const bad = [];
    for (let i = 0; i < 60; i++) {
      const n = 1 + Math.floor(RND() * 255), bits = Array.from({ length: 8 }, (x, k) => String(n >> k & 1)).join('');
      const o = Mc.machRun(tw, Array.from(bits)).outs, v = o.reduce((s, b, k) => s + Number(b) * (1 << k), 0);
      if (v !== 256 - n) bad.push([n, bits, o.join('')]);
    }
    return { outs, bad };
  });
  const s3 = await H.text('state 0 1\nA A0 B1\nB B1 B0');
  const s3b = await H.word('01100');
  check('MA03', 'a table with A0 B1 (two’s complement), pipes, δ( ) λ( ), arrows, four columns: the same machines; 01100 → 01011; 60 random bytes: 256 − n',
    same.outs.every((x) => x === same.outs[0]) && same.outs[0] === '|0010011|0111|000000|0' && same.bad.length === 0 && /Mealy/.test(s3.kind) && outOf(s3b) === '01011', { same, out: outOf(s3b) });
  // MA04
  await seedPage(page, SEED);
  const rnd = await page.evaluate(() => {
    const Mc = window.QIT._.mach, R = (a, b) => a + Math.floor(RND() * (b - a + 1)), pick = (a) => a[R(0, a.length - 1)];
    const res = { bad: [], n: 0, py: [] };
    for (let i = 0; i < 200; i++) {
      const nq = R(1, 7), ins = pick([['0', '1'], ['a', 'b', 'c'], ['x', "'", '\\'], ['login', 'ok', 'time_out']]), outs = pick([['0', '1'], ['p', 'q', 'r'], ['1', '2', '3', '4'], ['show', 'beep', 'none']]);
      const names = Array.from({ length: nq }, (x, j) => pick(['ABCDEFG'[j], 'q' + j, 'Zα' + j]));
      const moore = i % 2 === 1, lines = ['start ' + names[0]];
      if (moore) names.forEach((q) => lines.push('out ' + q + ' ' + pick(outs)));
      for (const q of names) for (const a of ins) if (RND() > 0.1) lines.push(q + ' ' + a + (moore ? '' : '/' + pick(outs)) + ' ' + pick(names));
      if (!moore && lines.length === 1) lines.push(names[0] + ' ' + ins[0] + '/' + outs[0] + ' ' + names[0]); // (at least one transition: a machine with no output at all is refused)
      // ((2.0.1, the full run of 12-12) a Moore machine needs one too: with none its inputs are none, and the random strings picked from
      // them were [undefined …], "typed" in MA04 failed in about 1 run in 20: start A, out A 0)
      if (moore && lines.length === 1 + names.length) lines.push(names[0] + ' ' + ins[0] + ' ' + names[0]);
      let M; try { M = Mc.machParse(lines.join('\n')); } catch (e) { res.bad.push(['parse', lines.join('\\n'), e.message]); continue; }
      res.n++;
      const wi = M.S.some((a) => a.length > 1);
      const ls = Array.from({ length: 20 }, () => Array.from({ length: R(0, 10) }, () => pick(M.S)));
      const ws = ls.map((l) => (wi ? l : l.join('')));
      const want = ls.map((l) => Mc.machRun(M, l).outs.join(Mc.machSep(M)));
      ls.forEach((l) => { if (JSON.stringify(Mc.machInputs(M, l.join(wi ? ' ' : ''))) !== JSON.stringify(l)) res.bad.push(['typed', lines.join('\\n'), l]); });
      const code = Object.fromEntries(Mc.machCode(M).map((c) => [c[0], c[2]]));
      const f = new Function(code.js + '\nreturn run;')();
      ws.forEach((w, j) => { if (f(w) !== want[j]) res.bad.push(['js', lines.join('\\n'), w]); });
      if (i < 40) res.py.push({ code: code.py, ws, want });
      const N = M.kind === 'mealy' ? Mc.mealyToMoore(M) : Mc.mooreToMealy(M);
      let level = [[]];
      for (let L = 0; L <= 5; L++) {
        for (const w of level) { const a = JSON.stringify(Mc.machRun(M, w).outs.slice(M.kind === 'mealy' ? 0 : 1)), b = JSON.stringify(Mc.machRun(N, w).outs.slice(M.kind === 'mealy' ? 1 : 0)); if (a !== b) { res.bad.push(['conv', lines.join('\\n'), w, a, b]); break; } }
        level = [].concat(...level.map((w) => M.S.map((s) => w.concat([s]))));
      }
      const M2 = Mc.machParse(Mc.machText(M));
      ls.forEach((l, j) => { if (Mc.machRun(M2, l).outs.join(Mc.machSep(M)) !== want[j]) res.bad.push(['text', lines.join('\\n'), l]); });
      if (res.bad.length > 3) break;
    }
    return res;
  });
  let pyBad = [];
  try {
    const prog = rnd.py.map((x, i) => 'def m' + i + '():\n' + x.code.split('\n').map((l) => '    ' + l).join('\n') + '\n    return run\nprint(json.dumps([m' + i + '()(w) for w in json.loads(' + JSON.stringify(JSON.stringify(x.ws)) + ')], separators=(",", ":"), ensure_ascii=False))').join('\n');
    const out = execFileSync('python3', ['-I', '-c', 'import json\n' + prog], { encoding: 'utf8', timeout: 20000 }).trim().split('\n');
    out.forEach((l, i) => { if (l !== JSON.stringify(rnd.py[i].want)) pyBad.push([i, l, rnd.py[i].want]); });
    if (out.length !== rnd.py.length) pyBad.push(['lines', out.length]);
  } catch (e) { pyBad.push('ERR ' + e.message.slice(0, 300)); }
  check('MA04', '200 random machines (some with words): the JavaScript written and the Python written agree; Mealy ↔ Moore the same outputs up to length 5; the text written back the same', rnd.n === 200 && rnd.bad.length === 0 && pyBad.length === 0 && rnd.py.length === 40, { n: rnd.n, bad: rnd.bad.slice(0, 3), pyBad: pyBad.slice(0, 3) });
  // MA05
  await H.text('start A\nA 0/0 A\nA 1/0 B\nB 0/0 A\nB 1/1 B');
  await H.word('0110111');
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = Array.from(p.querySelectorAll('button')).find((x) => x.textContent === 'Use this machine'); b.closest('details').open = true; b.click(); });
  await sleep(700);
  const s5 = await H.state();
  check('MA05', '"Use this machine": the Moore machine in the field (states A0, B0, B1), 0110111 → 0 + 0010011', /A Moore machine/.test(s5.kind) && /^start A0\nout A0 0\nout B0 0\nout B1 1/.test(s5.text) && outOf(s5) === '00010011', { text: s5.text, out: outOf(s5) });
  // MA08
  await H.text('# a login screen\nstart idle\nidle login/ask auth\nauth ok/show home\nauth fail/beep idle\nauth timeout/beep idle\nhome logout/bye idle');
  const s8 = await H.word('login fail login  ok, logout');
  const code8 = await page.evaluate(() => { const Mc = window.QIT._.mach; const M = Mc.machParse('start idle\nidle login/ask auth\nauth ok/show home\nauth fail/beep idle\nauth timeout/beep idle\nhome logout/bye idle'); const c = Object.fromEntries(Mc.machCode(M).map((x) => [x[0], x[2]])); return { r: new Function(c.js + '\nreturn run;')()(['login', 'timeout', 'login', 'ok']), c: c.c.slice(0, 400) }; });
  check('MA08', 'words (a login screen): login fail login ok logout (spaces, a comma) → ask beep ask show bye; 5 cells on the tape; the cell auth/ask; the code takes ["login", …]; C with strcmp',
    outOf(s8) === 'ask beep ask show bye' && s8.tapeI === 'loginfailloginoklogout⊔^' && s8.tbls[0][1][s8.tbls[0][0].indexOf('login')] === 'auth/ask' && s8.labels.indexOf('login/ask') >= 0 && code8.r === 'ask beep ask show' && /strcmp\(x, "login"\) == 0/.test(code8.c), { out: outOf(s8), tape: s8.tapeI, t: s8.tbls[0], labels: s8.labels, code8 });
  // MA09
  await H.text('# light\nstart green\nout green go\nout yellow slow\nout red stop\nout walk walk\ngreen button yellow\ngreen timer green\nyellow timer red\nred timer walk\nwalk timer green');
  const s9 = await H.word('timer button timer timer timer');
  const ck9 = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const d of p.querySelectorAll('details')) d.open = true; const tb = p.querySelector('.it-tests'); return { check: Array.from(p.querySelectorAll('.it-check li')).map((x) => x.textContent), miss: p.querySelectorAll('.it-machview .it-miss').length, head: tb ? Array.from(tb.querySelectorAll('th')).map((x) => x.textContent) : [], tests: tb ? Array.from(tb.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).map((c) => c.textContent)) : [] }; });
  check('MA09', 'Moore with words (a traffic light): go go slow stop walk go; the check: 3 empty cells red; the tests pass all 5 transitions with the outputs they should give',
    outOf(s9) === 'go go slow stop walk go' && ck9.miss === 3 && ck9.check.some((x) => /Empty cells of the table \(no transition\): 3/.test(x)) && ck9.head[3] === 'Expected outputs' && ck9.tests.length >= 1 && ck9.tests.every((r) => r[2].split(' → ')[0] === 'green') && ck9.tests.map((r) => r[1]).join(' ').split(' ').length >= 5, { out: outOf(s9), ck9 });
  // MA10 (play with the arrow lit and the table of the states growing: the review of 12-06, 10)
  await H.text('start A\nA 0/0 A\nA 1/0 B\nB 0/0 A\nB 1/1 B');
  await H.word('0110');
  await H.step('⏮');
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.it-play').click(); });
  const pl = [];
  for (let i = 0; i < 12; i++) { await sleep(200); pl.push(await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { lit: Array.from(p.querySelectorAll('.it-auto path.it-a-e.on')).map((x) => x.getAttribute('data-e')).join(), rows: p.querySelectorAll('.it-trace tbody tr').length, out: Array.from(p.querySelectorAll('.it-tape-o .it-cell')).map((c) => c.textContent).join('') }; })); }
  check('MA10', 'Play: the arrows A→B, B→B, B→A lit in turn, the outputs 0, 00, 001, 0010 growing, the table of the states growing to 4 rows', pl.some((x) => x.lit === 'A→B') && pl.some((x) => x.lit === 'B→B') && pl.some((x) => x.lit === 'B→A') && pl[pl.length - 1].out === '0010' && pl[pl.length - 1].rows === 4 && pl.some((x) => x.rows === 2), pl);
  // MA06
  const errs = [];
  for (const t of ['A 0/1 B\nout A 1', 'A 0 B', 'A 0/1 B\nA 0/1 C', 'out A 1\nA 0 B', 'state 0 1\nA AB B1\nAB A0 B0', 'A 0/1/2 B', Array.from({ length: 201 }, (x, i) => 'q' + i + ' 0/1 q' + (i + 1)).join('\n')]) errs.push((await H.text(t)).msg);
  await H.text('start A\nA 0/0 A\nA 1/1 B\nB 1/0 B');
  const r1 = await H.word('012'), r2 = await H.word('110'), r3 = await H.word('0'.repeat(600));
  check('MA06', 'errors said: both, none, two next states, no output of B, B1, a word with “/”, 202 states; 2 not in Σ and B with 0 stop the run; 600 inputs: up to 500',
    /not both/.test(errs[0]) && /Write the outputs:/.test(errs[1]) && /Two next states for A and the input 0/.test(errs[2]) && /No output for the state B/.test(errs[3]) && /next state and the output: B1/.test(errs[4]) && /Not an input or an output: 1\/2/.test(errs[5]) && /Up to 200 states/.test(errs[6]) &&
    r1.res.some((x) => /“2” is not an input of Σ: stopped/.test(x)) && r2.res.some((x) => /No transition from B with 0: stopped/.test(x)) && outOf(r2) === '10' && r3.notes.some((n) => /Up to 500 inputs/.test(n)) && r3.trace.length === 201, { errs, r1: r1.res, r2: r2.res, r3: r3.notes.filter((n) => /500|200/.test(n)), rows: r3.trace.length });
  await H.ctx.close();
  // MA07
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge', it_sym: 'exam' } });
  await D.openTool();
  const dt = (await D.state()).tbls[0] || [];
  await D.page.evaluate(() => { for (const d of document.querySelectorAll('.panel.open details')) d.open = true; });
  await sleep(300);
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth, title: p.querySelector('.ptitle').textContent }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'mach200-de.png') });
  await D.ctx.close();
  check('MA07', 'German, dark, 360 px, large text, the exam’s signs: the cells A0 B0 / A0 B1; nothing wider than the screen', lay.sw <= 360 && lay.bw <= lay.cw + 1 && JSON.stringify(dt.slice(1).map((r) => r.slice(1))) === '[["A0","B0"],["A0","B1"]]', { lay, dt });
  check('MA--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
