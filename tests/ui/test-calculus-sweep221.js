// QCalc 2.2.1 (refactor/calculus-sweep-221): where the variable stands in an expression, swept: every function that takes a variable, by every form of an
// expression in it, by every kind of name; the engine's answer to what the page sends against a value worked out here (Simpson's rule, a difference
// quotient, the sum of the terms), also with the arguments parted by ";". integrate(2x, x) = −∞ and integrate(x², x) = +∞ (2.2.0) are of this kind: the page did not see the x.
//   CS01  integrate, romberg   CS02  diff   CS03  limit   CS04  sum, product   CS05  solve, newtonsolve, secantsolve   CS06  replace, where
//   CS07  taylor, multisolve, extremum, genvector, coeff, a sum in an integral, two letters
//   CS08  = in the page: the lines of a few of them, with their messages
//   CS09  the area under a graph, a letter of a sum (no slider), the length and the area of a parametric and a polar line   CS10  the table of values
//   CS11  the form ∫, its variable t     CS12  the steps of a derivative and an equation     CS--  no page errors
// Run (about 5 minutes; QUICK=1: x, t and rate only): BASE=http://127.0.0.1:PORT/ node tests/ui/test-calculus-sweep221.js
const path = require('path');
const { chromium, counter, open, inPage, sleep, engine } = require('./lib-sweep2.js');
const { pageVm } = require('../lib/page-vm.cjs');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('CS');
const page = pageVm(path.join(__dirname, '..', '..', 'app', 'assets'), 'en-US', 'dot', 'en', [], 'engineReady = true;\nwindow.qa = { engineForm, normalizeExpr, formatProblem };', {});
const opts = { angle: 'rad', approx: 'approx', precision: 15, max_decimals: -1, base: 10, fraction: 'decimal', notation: 'auto', units: 'base', mixed_units: false, complex: 'rect', grouping: false };
const ask = (expr) => engine(BASE, { cmd: 'calc', expr, opts, timeout: 8000 });
const num = (t) => { const m = /^\(?(-?\d+(?:\.\d+)?(?:E-?\d+)?)\)?$/.exec(String(t).split(/ [=≈] /).pop().replace(/−/g, '-').replace(/±.*$/, '').trim()); return m ? Number(m[1]) : NaN; };
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-6) * Math.max(1e-3, Math.abs(b));

const NAMES = process.env.QUICK ? ['x', 't', 'rate'] : ['x', 'y', 'z', 't', 'k', 'n', 'm', 's', 'θ', 'α', '\\t', 'foo', 'rate', 'x_1', 'x₁'];
// V: the variable, P: another letter with the value 1.3; [the text, f(x)] and 'w' where V is written on to a letter or a bracket (one letter only)
const FORMS = [['2V', (x) => 2 * x], ['2V+1', (x) => 2 * x + 1], ['V²', (x) => x * x], ['V^2', (x) => x * x], ['3V²+2V', (x) => 3 * x * x + 2 * x], ['ln V', Math.log], ['|V|', Math.abs], ['√V', Math.sqrt], ['2√V', (x) => 2 * Math.sqrt(x)],
  ['e^V', Math.exp], ['1/V', (x) => 1 / x], ['(V+1)(V+2)', (x) => (x + 1) * (x + 2)], ['V V', (x) => x * x], ['5 V', (x) => 5 * x], ['1.5V', (x) => 1.5 * x], ['2(V)', (x) => 2 * x], ['3V×2', (x) => 6 * x], ['V²P', (x) => 1.3 * x * x], ['P²V', (x) => 1.69 * x], ['5', () => 5],
  ['Vln V', (x) => x * Math.log(x), 'w'], ['Vln(V)', (x) => x * Math.log(x), 'w'], ['Vsin(V)', (x) => x * Math.sin(x), 'w'], ['V(V+1)', (x) => x * (x + 1), 'w'], ['πV', (x) => Math.PI * x, 'w'], ['2πV²', (x) => 2 * Math.PI * x * x, 'w'], ['PV', (x) => 1.3 * x, 'w'], ['2PV', (x) => 2.6 * x, 'w']];
const A = 1.2, B = 1.7;
const area = (f) => { const n = 400, h = (B - A) / n; let s = f(A) + f(B); for (let i = 1; i < n; i++) s += f(A + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const slope = (f) => (f(A + 1e-5) - f(A - 1e-5)) / 2e-5, terms = (f, g) => [1, 2, 3, 4].map(f).reduce(g);
// value: the answer; anti: an antiderivative; at: a function, taken at A; root: solutions, one of them 1.5
const CALLS = {
  CS01: [['integrate(E, V)', 'anti', area], ['integrate( E , V )', 'anti', area], ['integrate (E, V)', 'anti', area], ['integrate(E; V)', 'anti', area], ['∫(E, V)', 'anti', area], ['∫ (E, V)', 'anti', area], ['integral(E, V)', 'anti', area], ['∫(E, 1.2, 1.7, V)', 'value', area], ['Integral(E, V, 1.2, 1.7)', 'value', area], ['integrate(E; V; 1.2; 1.7)', 'value', area], ['integrate(E; 1.2; 1.7; V)', 'value', area], ['integrate(E, V, 1.2, 1.7)', 'value', area], ['integrate(E, 1.2, 1.7, V)', 'value', area], ['romberg(E, 1.2, 1.7, 6, 20, V)', 'value', area]],
  CS02: [['diff(E, V)', 'at', slope], ['diff(E, V, 1, 1.2)', 'value', slope], ['diff (E, V)', 'at', slope], ['diff(E; V)', 'at', slope], ['derivative(E, V)', 'at', slope]],
  CS03: [['limit(E, V, 1.2)', 'value', (f) => f(A)], ['limit(E; V; 1.2)', 'value', (f) => f(A)], ['limit(E, 1.2, V)', 'value', (f) => f(A)], ['limit(E, V, 1.2, 1)', 'value', (f) => f(A)], ['limit(E, 1.2, V, −1)', 'value', (f) => f(A)]],
  CS04: [['Σ(E, V, 1, 4)', 'value', (f) => terms(f, (a, b) => a + b)], ['Π(E, 1, 4, V)', 'value', (f) => terms(f, (a, b) => a * b)], ['sum(E; V; 1; 4)', 'value', (f) => terms(f, (a, b) => a + b)], ['sum(E, V, 1, 4)', 'value', (f) => terms(f, (a, b) => a + b)], ['sum(E, 1, 4, V)', 'value', (f) => terms(f, (a, b) => a + b)], ['product(E, V, 1, 4)', 'value', (f) => terms(f, (a, b) => a * b)], ['product(E, 1, 4, V)', 'value', (f) => terms(f, (a, b) => a * b)]],
  CS05: [['solve(E = c; V)', 'root', (f) => f(1.5)], ['solve(E = c, V)', 'root', (f) => f(1.5)], ['newtonsolve(E = c, 1.4, V)', 'root', (f) => f(1.5)], ['secantsolve(E = c, 1.4, 1.6, V)', 'root', (f) => f(1.5)]],
  CS06: [['replace(E, V, 1.2)', 'value', (f) => f(A)], ['E where V = 1.2', 'value', (f) => f(A)]]
};
// what is not read so, and why: [the text, the kind]: the name sln is a function of the engine; the engine finds no root of x sin x; |rate|: a function before a bar
const NOT = (text, P) => /\bsln[ (]/.test(text) || /^solve\(.*sin/.test(text) || (/^\|rate\| where/.test(text)) || (/^(?:solve|newton|secant)/.test(text) && /\(5 = /.test(text))
  // (worked out in numbers, or as a list: not with another letter in it)
  || (P && (/^(?:romberg|newton|secant)/.test(text) || (/^solve/.test(text) && /²/.test(text))));
async function one(call, kind, want, form0, f, name, P) {
  const E = form0.replace(/P/g, P).replace(/V/g, () => name);
  const w = want(f), text = call.replace('E', () => E).replace(/V/g, () => name).replace('= c', '= ' + w);
  if (NOT(text, /P/.test(form0))) return null;
  const n = page.normalizeExpr(text), why = page.formatProblem(n), form = why ? null : page.engineForm(n);
  if (!form || form.error) return [text, why || form.error];
  const r = await ask(form.expr), l = name.replace(/^\\/, ''), as = l.length > 1 ? '"' + l + '"' : /^[xyz]$/.test(l) ? l : '\\' + l;
  const got = String(r.input || r.result).replace(/−/g, '-').replace(/\s*\+\s*C$/, '').replace(/^.* = (?=[^=]*$)/, ''), at = async (x) => num((await ask('replace(replace(' + got + ', ' + as + ', ' + x + '), ' + P + ', 1.3)')).result);
  const plain = kind === 'value' ? num(r.result) : NaN;
  const ok = kind === 'value' ? near(isNaN(plain) ? await at(A) : plain, w) : kind === 'anti' ? near(await at(B) - await at(A), w) : kind === 'at' ? near(await at(A), w)
    : (String(r.result).replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/g) || []).some((x) => near(Number(x), 1.5, 1e-5)) || near(await at(A), 1.5, 1e-5);
  return ok ? '' : [text, form.expr, String(r.result), w];
}

(async () => {
  const kindOf = { CS01: 'integrate, romberg', CS02: 'diff', CS03: 'limit', CS04: 'sum, product', CS05: 'solve, newtonsolve, secantsolve', CS06: 'replace, where' };
  for (const id of Object.keys(CALLS)) {
    const bad = []; let n = 0;
    for (const name of NAMES) for (const [t, f, word] of FORMS) {
      const long = name.replace(/^\\/, '').length > 1, P = name === 'x' ? 'y' : 'x';
      if (word && long) continue;
      for (const [call, kind, want] of CALLS[id]) { const r = await one(call, kind, want, t, f, name, P); if (r === null) continue; n++; if (r) bad.push(r); }
    }
    C.check(id, kindOf[id] + ': ' + n + ' calls', n > (process.env.QUICK ? 60 : 500) && !bad.length, bad.length + ' wrong: ' + JSON.stringify(bad.slice(0, 12)));
  }
  {
    const bad = [];
    for (const [t, want] of [['taylor(sin(t), t, 0, 3) where t = 0.5', null], ['multisolve([t + s = 3, t − s = 1], [t, s])', '[2  1]'], ['extremum(t² − 2t, t)', '1'], ['genvector(t², 1, 3, 1, t)', '[1  4  9]'], ['coeff(t² + 3t, 1, t)', '3'], ['process(t², t, [1 2 3])', '[1  4  9]'], ['for(1, k, k < 5, k + 1, 0, s + k, s)', '10'], ['select([1 2 3], t > 1, t)', '[2  3]'], ['multilimit(t + s, [t s], [1 2])', '3'], ['sum(k n, k, 1, 3) where n = 2', '12'], ['integrate(sum(k t, k, 1, 3), t, 0, 1)', '3'],
      ['sum(integrate(x^k, x, 0, 1), k, 1, 3)', String(1 / 2 + 1 / 3 + 1 / 4)], ['integrate(a t, a, 1, t) where t = 2', '3'], ['integrate(integrate(xy, x, 0, 1), y, 0, 2)', '1'], ['diff(x²y, y) where x = 3', '9'], ['integrate(yln(y), y, 1, 2)', String(2 * Math.log(2) - 0.75)], ['limit(2y, 1.2)', '2.4']]) {
      if (want === null) continue;
      const r = await ask(page.engineForm(page.normalizeExpr(t)).expr), got = String(r.result);
      if (got !== want && !near(num(got), Number(want))) bad.push([t, got, want]);
    }
    C.check('CS07', 'lists of variables, calls in calls, two letters', !bad.length, bad);
  }
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad', numfmt: 'dot' } }), p = H.page;
    await p.evaluate(inPage);
    const line = (t) => p.evaluate(async (t) => { const S = window.__sw; await S.back(); const r = await S.line(t); return r && { r: r.h.result, m: (r.h.msgs || []).length }; }, t);
    const bad = [];
    for (const [t, want, m] of [['integrate(x², x)', 'x³ / 3 + C', 0], ['integrate(2x, x)', 'x² + C', 0], ['integrate(5, x)', '5x + C', 0], ['integrate(t², t)', "'t'³ / 3 + C", 0], ['integrate(2x, x, 0, 3)', '9', 1], ['sum(rate², rate, 1, 4)', '30', 1], ['solve(t² = 4, t)', '[2  −2]', 0], ['integrate(yln(y), y)', '(ln(y) × y²) / 2 − y² / 4 + C', 0]]) {
      const l = await line(t);
      if (!l || l.r !== want || l.m !== m) bad.push([t, l, want]);
    }
    C.check('CS08', 'the lines of the page', !bad.length, bad);
    const last = (t) => num(String(t).replace(/^[^=]*=\s*/, '').split(/ ?≈ ?/).pop().replace(/[\s\u202f\u2009]|²$/g, ''));
    const under = async (box, r) => {
      await H.graph('2D'); await H.draw(box, r, 4500); await H.act('area'); await sleep(300);
      return p.evaluate(async (r) => { const S = window.__sw; S.top().querySelectorAll('[data-range]').forEach((x, i) => S.set(x, r[i])); await S.wait(900); return S.settle(() => { const o = S.top().querySelector('.area-out'); return o && /\d/.test(o.textContent) ? S.text(o) : Math.random(); }, 25000); }, r);
    };
    const wrong = [];
    for (const [t, want] of [['πx', 1.5 * Math.PI], ['x²', 7 / 3], ['xsin(x)', Math.sin(2) - 2 * Math.cos(2) - Math.sin(1) + Math.cos(1)], ['sum(x k, k, 1, 3)', 9]]) { const got = await under(t, ['1', '2']); if (!near(last(got), want)) wrong.push([t, got, want]); }
    // (the line's own Length and Area: what the page asks the engine for them, worked out)
    for (const [t, wantLen, wantArea] of [['(πt, 2πt)', Math.PI * Math.sqrt(5), 0], ['r = πθ', null, Math.PI ** 2 / 6]]) {
      await H.graph('2D'); await H.draw(t, null, 4500);
      const n0 = (await H.asks()).length;
      await p.evaluate(async () => { const S = window.__sw; for (const b of Array.from(S.top().querySelectorAll('button')).filter((x) => S.seen(x) && /^(Length|Area)$/.test(S.text(x)))) { b.click(); await S.wait(1500); } }); // text-ok: the page is in English here
      await sleep(2500);
      const asked = (await H.asks()).slice(n0).filter((a) => a.cmd === 'calc' && /integrate\(/.test(a.expr)).map((a) => a.expr);
      if (!asked.length || asked.some((e) => /(?<![\p{L}])t(?![\p{L}])|πt/u.test(e))) wrong.push([t, asked.slice(0, 3), wantLen, wantArea]);
    }
    C.check('CS09', 'the graphs', !wrong.length, wrong);
    const table = async (t) => p.evaluate(async (t) => {
      const S = window.__sw; await S.back(); const r = await S.line(t); if (!r) return null; // (its line, then its table)
      const b = document.querySelector('.h-steps [data-step="vtable"]'); if (!b) return 'no table';
      b.click(); await S.wait(800);
      return S.settle(() => { const p = S.top(); const rows = p ? Array.from(p.querySelectorAll('.vt-wrap tr')).map((x) => Array.from(x.cells).map(S.text)) : []; return rows.length > 2 ? rows : Math.random(); }, 15000);
    }, t);
    const rows = await table('diff(πx², x)'), off = Array.isArray(rows) ? rows.filter((r) => r.length >= 2 && !isNaN(num(r[0])) && !near(last(r[1]), 2 * Math.PI * num(r[0]), 1e-4)) : [rows];
    C.check('CS10', 'the table of values of 2πx', Array.isArray(rows) && rows.length > 3 && !off.length, off.length ? off : rows);
    const form = await p.evaluate(async () => {
      const S = window.__sw, w = S.wait; await S.back();
      document.getElementById('tab-calc').click(); await w(500);
      Array.from(document.querySelectorAll('.key')).find((b) => b.textContent.trim() === '∫').click(); await w(1200); // text-ok: a key
      for (const [k, v] of [['f', '2πt'], ['a', '0'], ['b', '1'], ['v', 't']]) { const x = document.querySelector('.cf-box[data-k="' + k + '"]'); x.focus(); S.set(x, v); await w(300); }
      return S.settle(() => { const o = document.querySelector('#cform .cf-res'); return o && /\d/.test(o.textContent) ? S.text(o) : Math.random(); }, 15000);
    });
    C.check('CS11', 'the form ∫ of 2πt dt from 0 to 1', near(last(form), Math.PI), form);
    const steps = await p.evaluate(async () => {
      const S = window.__sw, out = [];
      const x = document.querySelector('button[data-act="close-form"]'); if (x && x.offsetParent) x.click();
      for (const t of ['diff(x²ln(x))', 'solve(x² = 4, x)']) { await S.back(); const r = await S.line(t); out.push([t, r && r.h.result, !!document.querySelector('.h-steps [data-step="steps"]')]); }
      return out;
    });
    C.check('CS12', 'the steps are offered', steps.every((s) => s[2]), steps);
    await H.ctx.close();
  } catch (e) { C.check('CS..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('CS--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
