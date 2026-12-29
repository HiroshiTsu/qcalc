// QCalc 2.3.1 (fix/more-6-231, SD-1, SD-2): the lines of the steps, read as they are shown. The sheet checks its lines with the engine by their inner form; what
// is written on the screen was checked by nobody: 3 × 2^x stood there as 32^x. Here every line is read from its text, by a reader of its own.
//   SR01 diff(3*2^x): 3 × 2^x in every line and in what is kept in the history, never 32^x
//   SR02 diff(x*(2x+1)^2), diff(sin(x)*(3x-1)^2), diff(exp((2x+1)^2)): a power of a sum inside another rule gets the chain rule (until then its derivative was
//        written with ln, the engine refused the line and the sheet had no steps at all)
//   SR03 2,100 random problems (equations of degree 1 and 2, fractions, expanding, factoring, derivatives, integrals): every line has the value, the solutions
//        or the derivative of what was typed
//   SR04 the sheet itself: the steps of SR01 and SR02 are shown, the last line the answer
//   SR--  no page errors
// Usage: node test-steps-read231.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, rng } = require('../lib/seeded.js');
const BASE = ARGS.base(8787), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0; const errors = [];
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1500) : '')); };

// ---- the reader: the text of a line (or what is typed) → a function of x. Factors side by side, × · / from the left, as they are read
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, exp: Math.exp, sqrt: Math.sqrt };
// (from the values about x; none where they change too fast to say: sin(e^30))
const slope = (f) => (x) => { const d = (h) => (f(x + h) - f(x - h)) / (2 * h), a = d(1e-3), b = d(5e-4), c = d(2.5e-4); return Math.abs(b - c) > 1e-4 * Math.max(1, Math.abs(c)) ? NaN : (4 * b - a) / 3; };
function read(t, pm) {
  let i = 0; const ws = () => { while (/\s/.test(t[i] || '')) i++; }, at = (c) => { ws(); if (t.startsWith(c, i)) { i += c.length; return true; } return false; }, is = (re) => { ws(); return re.test(t.slice(i)); };
  const need = (c) => { if (!at(c)) throw new Error('no ' + c + ' at ' + i); };
  const sum = () => { let v = prod(); for (;;) { const a = v; if (at('+')) { const b = prod(); v = (x) => a(x) + b(x); } else if (at('−') || at('-')) { const b = prod(); v = (x) => a(x) - b(x); } else if (at('±')) { const b = prod(); v = (x) => a(x) + pm * b(x); } else return v; } };
  const prod = () => { let v = un(); for (;;) { const a = v; if (at('×') || at('·') || at('*')) { const b = un(); v = (x) => a(x) * b(x); } else if (at('/')) { const b = un(); v = (x) => a(x) / b(x); } else if (is(/^(?:[\d(√x|e]|sin|cos|tan|ln|exp|sqrt)/)) { const b = pow(); v = (x) => a(x) * b(x); } else return v; } };
  const un = () => { if (at('−') || at('-')) { const a = un(); return (x) => -a(x); } if (at('±')) { const a = un(); return (x) => pm * a(x); } return pow(); };
  const pow = () => { const a = post(); if (!at('^')) return a; const b = un(); return (x) => Math.pow(a(x), b(x)); };
  const post = () => { let a = atom(); for (;;) { const f = a, m = /^⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(t.slice(i)); if (m) { i += m[0].length; const k = Number(Array.from(m[0], (c) => (c === '⁻' ? '-' : SUP.indexOf(c))).join('')); a = (x) => Math.pow(f(x), k); } else if (at('′')) a = slope(f); else return a; } };
  const atom = () => { ws(); let m; const s = t.slice(i);
    if ((m = /^\d+(?:\.\d+)?/.exec(s))) { i += m[0].length; const v = Number(m[0]); return () => v; }
    if (at('(')) { const a = sum(); need(')'); return a; }
    if (at('|')) { const a = sum(); need('|'); return (x) => Math.abs(a(x)); }
    if (at('√')) { const a = post(); return (x) => Math.sqrt(a(x)); }
    if ((m = /^(?:sin|cos|tan|ln|exp|sqrt)/.exec(s))) { i += m[0].length; if (t[i] !== '(' && t[i] !== '|') throw new Error('no ( after ' + m[0]); const a = atom(), f = FN[m[0]]; return (x) => f(a(x)); }
    if (at('x')) return (x) => x; if (at('e')) return () => Math.E; if (at('π') || at('pi')) return () => Math.PI;
    throw new Error('not read: ' + s.slice(0, 12)); };
  const v = sum(); ws(); if (i < t.length) throw new Error('left over: ' + t.slice(i, i + 12)); return v;
}
const PTS = [0.37, 1.29, 2.63, 0.83, 3.41, -0.71], near = (a, b, e) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
// two functions the same where both have a value (null: nowhere)
const same = (f, g, e) => { let n = 0; for (const x of PTS) { const a = f(x), b = g(x); if (!isFinite(a) || !isFinite(b) || Math.abs(a) > 1e9) continue; n++; if (!near(a, b, e)) return false; } return n ? true : null; };
// what is wrong with the lines of a problem: [[line, why], …]; n: the lines read
function wrong(kind, typed, lines, n) {
  const bad = [], one = /^\w+\((.*)\)$/;
  const [a, b] = typed.split('='), F = kind === 'eq' ? ((p, q) => (x) => p(x) - q(x))(read(a), read(b)) : read(kind === 'diff' || kind === 'factor' ? one.exec(typed)[1] : kind === 'int' ? one.exec(typed)[1].split(', ')[0] : typed);
  const zero = (r, L, R) => Math.abs(L(r) - R(r)) <= 1e-7 * Math.max(1, Math.abs(L(r)), Math.abs(R(r)), Math.abs(L(0)), Math.abs(R(0)));
  const roots = []; // (the solutions, from the values of the equation at −1, 0 and 1)
  if (kind === 'eq') { const c = F(0), A = (F(1) + F(-1)) / 2 - c, B = (F(1) - F(-1)) / 2, z = 1e-9 * Math.max(1, Math.abs(B), Math.abs(c)); if (Math.abs(A) <= z) { if (Math.abs(B) > z) roots.push(-c / B); } else { const D = B * B - 4 * A * c, d = Math.abs(D) <= 1e-9 * Math.max(1, B * B) ? 0 : D; if (d >= 0) roots.push((-B - Math.sqrt(d)) / (2 * A), (-B + Math.sqrt(d)) / (2 * A)); } }
  for (const t of lines) {
    if (!t || /∫|^u = |\bu\b| du|^[aDP][ (]| i\b|√\(−|< 0$|^(?:Every|No) /.test(t)) continue;
    try {
      if (kind === 'eq') {
        for (const part of t.split(' or ')) { const [p, q] = part.split(' = ');
          if (/±/.test(t)) { if (roots.length) for (const s of [1, -1]) { const L = read(p, s), R = read(q, s); if (!roots.some((r) => zero(r, L, R))) bad.push([t, 'not a solution']); } }
          else { const L = read(p), R = read(q); if (/ or /.test(t) ? !roots.some((r) => zero(r, L, R)) : roots.some((r) => !zero(r, L, R)) && !/^x = /.test(t)) bad.push([t, 'the solutions']); if (/^x = /.test(t) && / or /.test(t) === false && roots.length && !roots.some((r) => near(r, R(0), 1e-7))) bad.push([t, 'not a solution']); } }
      } else if (kind === 'int') { if (!/x/.test(t)) continue; const G = read(t.replace(/ \+ C$/, '')); if (/^[^x]*$/.test(t) || same(slope(G), F, 1e-5) === false) bad.push([t, 'its derivative']); }
      else if (same(read(t), kind === 'diff' ? slope(F) : F, kind === 'diff' ? 1e-5 : 1e-8) === false) bad.push([t, 'its value']);
      n.lines++;
    } catch (e) { bad.push([t, String(e.message)]); }
  }
  return bad;
}

// ---- random problems, as they are typed
function problems(R, n) {
  const I = (a, b) => a + Math.floor(R() * (b - a + 1)), C = (l) => l[I(0, l.length - 1)], par = (s) => (/\//.test(s) ? '(' + s + ')' : s), op = () => C(['+', '-']);
  const num = () => { const k = R(); return k < 0.7 ? String(I(1, 12)) : k < 0.8 ? String(I(13, 99)) : k < 0.92 ? I(1, 9) + '/' + I(2, 9) : I(0, 9) + '.' + I(1, 9); };
  const lin = () => `${C(['', '', '-'])}${C(['x', par(num()) + '*x'])} ${op()} ${num()}`, side = () => C([lin(), `${par(num())}*(${lin()})`, `(${lin()})/${I(2, 9)}`, num()]);
  const fr = () => C([`${I(1, 20)}/${I(2, 20)}`, `(-${I(1, 9)}/${I(2, 9)})`, String(I(1, 9)), `(${I(1, 9)}/${I(2, 9)} ${op()} ${I(1, 9)}/${I(2, 9)})`]);
  const fn = () => C([`x^${C([2, 3, 4, -1, -2])}`, `${C(['sin', 'cos', 'tan', 'ln', 'sqrt', 'exp'])}(${C(['x', 'x', lin(), 'x^2', I(2, 5) + '*x'])})`, `(${lin()})^${C([2, 3, 4, -1])}`, `e^(${lin()})`, lin(), `${I(2, 5)}^x`, `${I(2, 9)}*${I(2, 5)}^x`]);
  const S = { eq: () => C([() => side() + ' = ' + side(), () => { const p = I(-12, 12), q = I(-12, 12), a = C([1, 1, 2, 3, -1]); return `${a}*x^2 + (${-a * (p + q)})*x + (${a * p * q}) = 0`; }, () => `${par(num())}*x^2 ${op()} ${par(num())}*x ${op()} ${num()} = ${C(['0', num(), lin()])}`, () => `(${lin()})^2 = ${num()}`])(),
    frac: () => { let s = fr(); for (let k = I(1, 3); k > 0; k--) { const o = C(['+', '-', '*', '/']), t = fr(); s += ` ${o} ${/[*/]/.test(o) && /\//.test(t) && t[0] !== '(' ? '(' + t + ')' : t}`; } return s; },
    expand: () => C([() => `(${lin()})*(${lin()})`, () => `(${lin()})^${C([2, 3])}`, () => `${par(num())}*(${lin()})^2 ${op()} ${par(num())}*(${lin()})`, () => `(${lin()})*(x^2 ${op()} ${I(1, 9)}*x ${op()} ${I(1, 9)})`])(),
    factor: () => { const a = C([1, 1, 2, 3]), p = I(-9, 9), q = I(-9, 9), k = C([1, 1, 2, -1]); return `factor(${k * a}*x^2 + (${k * (a * q + p)})*x + (${k * p * q}))`; },
    diff: () => `diff(${C([() => `${par(num())}*${fn()} ${op()} ${par(num())}*${fn()}`, () => `(${fn()})*(${fn()})`, () => `(${fn()})/(${fn()})`, () => `${C(['sin', 'cos', 'ln', 'sqrt', 'exp'])}(${fn()})`, () => `(${fn()} ${op()} ${fn()})^${C([2, 3])}`])()})`,
    int: () => `integrate(${C([() => `${par(num())}*x^${I(1, 5)} ${op()} ${num()}`, () => `${C(['sin', 'cos', 'exp'])}(${I(1, 5)}*x ${op()} ${I(0, 5)})`, () => `(${I(1, 5)}*x + ${I(1, 5)})^${I(2, 5)}`, () => `x*${C(['sin(x)', 'cos(x)', 'exp(x)', 'ln(x)', `exp(${I(2, 4)}*x)`, 'exp(x^2)', 'sin(x^2)', 'sqrt(x^2+1)'])}`, () => `${I(2, 9)}*${I(2, 5)}^x`])()})` };
  const out = []; for (const k of Object.keys(S)) for (let j = 0; j < n; j++) out.push([k, S[k]()]); return out;
}

(async () => {
  const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(() => { try { if (sessionStorage.getItem('sr')) return; sessionStorage.setItem('sr', '1'); localStorage.clear(); localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.settings', JSON.stringify({ angle: 'rad', natural: false, keep_eq: false })); } catch (e) { } });
  const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(600);
  const build = (list) => page.evaluate((list) => list.map((e) => { const r = window.QalcSteps.build(e); return r && r.order.map((o) => (Array.isArray(r.methods[o]) ? (r.head || []).concat(r.methods[o]) : [])).map((ls) => ({ t: ls.map((L) => window.QalcSteps.text(L)), h: ls.map((L) => window.QalcSteps.hist(L)), w: ls.map((L) => L.why) })); }), list);
  const all = (b) => b.flatMap((m) => m.t.concat(m.h.filter(Boolean), m.w)).join(' | ');

  const [p] = await build(['diff(3*2^x)']), T = p && all(p); // (the table of derivatives in the words too)
  check('SR01', 'diff(3*2^x): 3 × 2^x in every line, in the words over it and in the history', !!T && /3 × 2\^x/.test(T) && !/32\^x/.test(T), p);
  const TWO = ['diff(x*(2*x+1)^2)', 'diff(sin(x)*(3*x-1)^2)', 'diff(exp((2*x+1)^2))'], B = await build(TWO), n = { lines: 0 };
  const w2 = TWO.map((e, k) => (B[k] ? wrong('diff', e, B[k].flatMap((m) => m.t), n) : [['', 'no steps']]));
  check('SR02', 'a power of a sum inside another rule: every line the derivative', w2.every((w) => !w.length), w2);
  const P = problems(rng(seedOf('steps-read231')), 350), G = await build(P.map((q) => q[1])); let built = 0; n.lines = 0; const bad = [];
  P.forEach(([k, e], j) => { if (!G[j]) return; built++; const w = G[j].flatMap((m) => wrong(k, e, m.t, n)); if (w.length) bad.push([e, w[0]]); });
  check('SR03', `${P.length} random problems (${built} with steps, ${n.lines} lines read): every line what was typed`, built > 1800 && n.lines > 7000 && !bad.length, { n: bad.length, bad: bad.slice(0, 6) });

  const run = async (e) => {
    await page.evaluate((e) => { const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new Event('input', { bubbles: true })); }, e); await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1800);
    if (!(await page.evaluate(() => { const c = Array.from(document.querySelectorAll('#history .h-steps .step-chip[data-step="steps"]')).pop(); if (c) c.click(); return !!c; }))) return [];
    await page.waitForFunction(() => { const b = document.querySelector('#sheet .st-all'), m = document.querySelector('#sheet .st-msg'); return (b && !b.disabled) || (m && !/…$/.test(m.textContent)); }, null, { timeout: 60000 }).catch(() => {});
    await page.evaluate(() => { const b = document.querySelector('#sheet .st-all'); if (b && !b.disabled) b.click(); }); await sleep(800);
    const r = await page.evaluate(() => Array.from(document.querySelectorAll('#sheet .st-line')).map((l) => l.innerText)); await page.evaluate(() => { const b = document.querySelector('#sheet .st-close'); if (b) b.click(); }); await sleep(300); return r;
  };
  const seen = []; for (const e of ['diff(3*2^x)'].concat(TWO)) seen.push(await run(e));
  check('SR04', 'the sheet shows these steps, to the answer', seen.every((l) => l.length >= 2) && /3 × 2\^x/.test(seen[0].join(' ')) && !/32\^x/.test(seen[0].join(' ')), seen.map((l) => l.length + ' lines, the last: ' + (l[l.length - 1] || '')));
  check('SR--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close(); console.log(`${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
