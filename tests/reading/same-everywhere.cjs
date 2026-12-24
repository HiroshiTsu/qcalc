// One expression has one value wherever it is typed (2.2.1, the reviewer 12-24 05:10). r = sin 2θ was drawn as a spiral (NG-241) and a volume with cos πx was of cos(π) × x (NG-244), in
// 2.2.0 as well, so that no comparison with it (against-old.cjs) could show them. Here an expression without brackets is given to each place that takes one, through the page's own functions,
// and what the engine answers there is held to its value worked out by JavaScript.
//   node tests/reading/same-everywhere.cjs [--only REGEXP of a door or an expression] [--show 60] [--all]
// doors: the field (where x = …), a line y =, r =, x = … and y = … (t), an implicit line, a surface, the table of values, the tangent, its derivative, the area and the length of a line y =, of r = and of
//   a line in t, the solids of revolution, the numbers of a volume (in x and y, in polar coordinates), a slider, the cross section A(s), the partial derivative
// Exit code 0: every value that came is the right one, and enough came. A place that says that it cannot is counted, no failure.
'use strict';
const path = require('node:path');
const { engineOf, Engine } = require('./engine.cjs');
const { pageVm } = require('../lib/page-vm.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ONLY = opt('only', '') ? new RegExp(opt('only', ''), 'u') : null, SHOW = Number(opt('show', 60));
const { PI, E, sin, cos, tan, exp, log, sqrt, abs, atan, cbrt } = Math;
const fact = (v) => { let r = 1, z = v; while (z < 7) { z++; r *= z; } const t = z + 1; return sqrt(2 * PI / t) * (t / E) ** t * exp(1 / (12 * t) - 1 / (360 * t ** 3) + 1 / (1260 * t ** 5) - 1 / (1680 * t ** 7)) / r; };
// (v: the variable, w: a second one, for the places with two)
const ONE = [['sin 2v', (v) => sin(2 * v)], ['sin2v', (v) => sin(2 * v)], ['1/2v', (v) => 1 / (2 * v)], ['1/(2v)', (v) => 1 / (2 * v)], ['2^3v', (v) => 8 * v], ['v|v|', (v) => v * abs(v)], ['|v|v', (v) => v * abs(v)], ['2|v|', (v) => 2 * abs(v)], ['|v − 1|', (v) => abs(v - 1)], ['√2v', null], ['√v', (v) => sqrt(v)], ['2√v', (v) => 2 * sqrt(v)], ['√v+1', (v) => sqrt(v) + 1], ['ln v²', (v) => log(v * v)], ['ln v', (v) => log(v)], ['v ln v', (v) => v * log(v)],
  ['−v²', (v) => -v * v], ['-v^2', (v) => -v * v], ['2−v²', (v) => 2 - v * v], ['3v!', (v) => 3 * fact(v)], ['v!', (v) => fact(v)], ['v%', (v) => v / 100], ['2v% + 1', null], ['v² + 10%', null], ['e^−v²', (v) => exp(-v * v)], ['e^-v^2', (v) => exp(-v * v)], ['e^-v', (v) => exp(-v)], ['e^2v', null], ['e^v/2', (v) => exp(v) / 2], ['cos πv', (v) => cos(PI * v)], ['sin 2πv', (v) => sin(2 * PI * v)], ['2 + cos πv', (v) => 2 + cos(PI * v)], ['2sinv cosv', (v) => 2 * sin(v) * cos(v)], ['2 sin v cos v', (v) => 2 * sin(v) * cos(v)], ['sin v²', (v) => sin(v * v)], ['sin²v', (v) => sin(v) ** 2], ['sin^2 v', (v) => sin(v) ** 2], ['sinv', (v) => sin(v)], ['3sinv', (v) => 3 * sin(v)], ['v sin v', (v) => v * sin(v)], ['vsinv', (v) => v * sin(v)],
  ['v²', (v) => v * v], ['2v²', (v) => 2 * v * v], ['(2v)²', (v) => 4 * v * v], ['v^2/3', (v) => v * v / 3], ['v^1/2', (v) => v / 2], ['2v(v + 1)', (v) => 2 * v * (v + 1)], ['v(v+1)', (v) => v * (v + 1)], ['(v+1)(v−2)', (v) => (v + 1) * (v - 2)], ['(v+1)v', (v) => (v + 1) * v], ['1/v²', (v) => 1 / v ** 2], ['1/v+1', (v) => 1 / v + 1], ['v/2v', null], ['2/3v', (v) => 2 / (3 * v)], ['2v/3', (v) => 2 * v / 3], ['v²/2 + v', (v) => v * v / 2 + v], ['v^v', (v) => v ** v], ['2^v', (v) => 2 ** v], ['2^-v', (v) => 2 ** -v], ['10^v', (v) => 10 ** v], ['v^−1', (v) => 1 / v], ['πv', (v) => PI * v], ['πv²', (v) => PI * v * v], ['2πv', (v) => 2 * PI * v], ['tan v/2', null], ['arctan 2v', (v) => atan(2 * v)], ['atan v', (v) => atan(v)], ['∛v', (v) => cbrt(v)], ['log2(v)', (v) => log(v) / log(2)], ['log₂ v', (v) => log(v) / log(2)], ['log₁₀ 2v', (v) => log(2 * v) / log(10)], ['exp −v', (v) => exp(-v)], ['exp(−v)', (v) => exp(-v)], ['max(v, 1)', (v) => Math.max(v, 1)], ['v mod 1', (v) => v % 1], ['1.5v', (v) => 1.5 * v], ['3 × v − 1', (v) => 3 * v - 1], ['3 v', (v) => 3 * v], ['v 3', (v) => 3 * v], ['5e', () => 5 * E], ['ev', (v) => E * v], ['2ev', (v) => 2 * E * v], ['cos v + 1', (v) => cos(v) + 1], ['1 + cos v', (v) => 1 + cos(v)], ['1−sinv', (v) => 1 - sin(v)], ['sin(v)cos(v)', (v) => sin(v) * cos(v)], ['sin v/v', null], ['sin(v)/v', (v) => sin(v) / v], ['sin(2v)/2v', null], ['√(1 − v²/9)', (v) => sqrt(1 - v * v / 9)], ['√1+v²', (v) => 1 + v * v], ['sin 3v²', (v) => sin(3 * v * v)], ['cos² 2v', (v) => cos(2 * v) ** 2], ['−2v', (v) => -2 * v], ['−v', (v) => -v], ['v', (v) => v], ['v³', (v) => v ** 3], ['4', () => 4]];
const TWO = [['sin vw', (v, w) => sin(v * w)], ['v²w', (v, w) => v * v * w], ['vw', (v, w) => v * w], ['1/vw', (v, w) => 1 / (v * w)], ['v^2 + w^2', (v, w) => v * v + w * w], ['√(v² + w²)', (v, w) => sqrt(v * v + w * w)], ['√v²+w²', null], ['4 − v² − w²', (v, w) => 4 - v * v - w * w], ['sin v cos w', (v, w) => sin(v) * cos(w)], ['sin v + cos w', (v, w) => sin(v) + cos(w)], ['e^−v²−w²', null], ['e^-(v²+w²)', (v, w) => exp(-(v * v + w * w))], ['v|w|', (v, w) => v * abs(w)], ['|v|w', (v, w) => abs(v) * w], ['|v||w|', (v, w) => abs(v) * abs(w)], ['2vw/3', (v, w) => 2 * v * w / 3], ['v/w', (v, w) => v / w], ['vw²', (v, w) => v * w * w], ['v w', (v, w) => v * w], ['v(w+1)', (v, w) => v * (w + 1)], ['cos πvw', (v, w) => cos(PI * v * w)], ['2 + cos πv', (v) => 2 + cos(PI * v)], ['ln vw', (v, w) => log(v * w)], ['v^w', (v, w) => v ** w], ['−v² + w', (v, w) => -v * v + w], ['3v!w', null], ['w sin v', (v, w) => w * sin(v)], ['wsinv', (v, w) => w * sin(v)], ['√vw', null], ['1 − v² − w²', (v, w) => 1 - v * v - w * w]];
const V = 1.3, W = 0.7;
const put = (s, v, w) => Array.from(s, (c, i) => (c === 'v' ? v : c === 'w' ? w : c)).join('');
// Simpson's rule, for what an integral is held to
const integral = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const D = (f, v) => (f(v - 2e-3) - 8 * f(v - 1e-3) + 8 * f(v + 1e-3) - f(v + 2e-3)) / 12e-3;

const HOOK = `QalcNative.send = (t) => { const q = JSON.parse(t); native(q).then((r) => QalcBridge.receiveText(JSON.stringify(Object.assign({}, r || { ok: false, error: 'engine' }, { id: q.id })))); };
  let native = null;
  window.qa = { connect: (f) => { native = f; }, P, normalizeExpr, plotItems, sampleCurve, hasX, vtValue, subXY, withSliders, curveValue, curveSolidExprs, drawTangent, partialOf, tsIntegral, regionExpr, substituted: QalcCore.write.substituted, engineOpts, send: (c, p) => Bridge.send(c, p) };`;

(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const En = new Engine(at), P = pageVm(path.join(ROOT, 'app/assets'), 'en-US', 'dot', 'en', [], HOOK, {}); await En.send({ cmd: 'init' }); P.connect((q) => En.ask(q));
  const N = (s) => P.normalizeExpr(s);
  const calc = async (expr) => { const r = await P.send('calc', { expr, opts: P.engineOpts.value({ angle: 'rad', grouping: false, approx: 'approx', precision: 15, fraction: 'decimal' }), timeout: 6000 }); const t = r && r.ok && !r.timeout ? String(r.result).split(/ [≈=] /).pop().replace(/−/g, '-').replace(/[\s\u202f\u2009]/g, '') : ''; return { v: /^-?[\d.]+(?:E-?\d+)?$/i.test(t) ? Number(t) : null, sent: expr, word: r ? (r.error || t || '').slice(0, 60) : 'no answer' }; };
  const out = { textContent: '' };
  // [name, the letters v and w are there, (expression, its function) → { v, sent } , (its function) → the value]
  const line = (e) => { const q = P.plotItems(e, 6); return q.length === 1 ? q[0] : null; };
  const seen = []; // (what a function of the page sent last)
  const last = async (f) => { seen.length = 0; const was = P.send; P.connect((q) => { seen.push(q); return En.ask(q); }); try { await f(); } finally { P.connect((q) => En.ask(q)); } return seen; };
  const curve = async (kind, C, k) => { await P.sampleCurve(C); const i = C.ts.findIndex((t) => t >= V); return { C, i }; };
  const doors = {
    'the field': ['x', 'y', (e) => calc('(' + N(e) + ') where x = ' + V + ' and y = ' + W), (f) => f(V, W)],
    'y =': ['x', '', async (e) => { const q = line('y = ' + e) || {}; if (q.kind !== 'fx') return { word: q.kind }; const r = await P.send('plot', { exprs: [q.f], min: '1.3', max: '2.3', steps: 10, var: 'x', opts: P.engineOpts.shown(), timeout: 5000 }); return { v: r && r.series && r.series[0] ? r.series[0].y[0] : null, sent: q.f }; }, (f) => f(V)],
    'a line without y =': ['x', '', async (e) => { const q = line(e) || {}; if (q.kind !== 'fx') return { word: q.kind }; const r = await P.send('plot', { exprs: [q.f], min: '1.3', max: '2.3', steps: 10, var: 'x', opts: P.engineOpts.shown(), timeout: 5000 }); return { v: r && r.series && r.series[0] ? r.series[0].y[0] : null, sent: q.f }; }, (f) => f(V)],
    'r =': ['θ', '', async (e) => { const C = line('r = ' + e); if (!C || C.kind !== 'polar') return { word: 'not polar' }; const { i } = await curve('polar', C); if (i < 0 || C.xs[i] === null) return { word: C.error || 'no point' }; const t = C.ts[i]; return { v: abs(cos(t)) > 0.1 ? C.xs[i] / cos(t) : C.ys[i] / sin(t), sent: C.r, at: t }; }, (f, t) => f(t)],
    'r = (t)': ['t', '', async (e) => { const C = line('r = ' + e); if (!C || C.kind !== 'polar') return { word: 'not polar' }; const { i } = await curve('polar', C); if (i < 0 || C.xs[i] === null) return { word: C.error || 'no point' }; const t = C.ts[i]; return { v: abs(cos(t)) > 0.1 ? C.xs[i] / cos(t) : C.ys[i] / sin(t), sent: C.r, at: t }; }, (f, t) => f(t)],
    'x(t)': ['t', '', async (e) => { const C = line('x = ' + e + ', y = t'); if (!C || C.kind !== 'param') return { word: 'not in t' }; const { i } = await curve('param', C); return i < 0 || C.xs[i] === null ? { word: C.error || 'no point' } : { v: C.xs[i], sent: C.x, at: C.ts[i] }; }, (f, t) => f(t)],
    '(…, …) in t': ['t', '', async (e) => { const C = line('(t, ' + e + ')'); if (!C || C.kind !== 'param') return { word: 'not in t' }; const { i } = await curve('param', C); return i < 0 || C.ys[i] === null ? { word: C.error || 'no point' } : { v: C.ys[i], sent: C.y, at: C.ts[i] }; }, (f, t) => f(t)],
    'an implicit line': ['x', 'y', async (e) => { const C = line(e + ' = 2y^2 + 5'); if (!C || C.kind !== 'implicit') return { word: 'not implicit' }; const r = await P.send('plot3d', { exprs: [C.F], xmin: '1.3', xmax: '2.3', ymin: '0.7', ymax: '1.7', nx: 5, ny: 5, opts: P.engineOpts.shown(), timeout: 6000 }); return { v: r && r.series ? r.series[0].z[0] : null, sent: C.F }; }, (f) => f(V, W) - 2 * W * W - 5],
    'a surface': ['x', 'y', async (e) => { const r = await P.send('plot3d', { exprs: [N(e)], xmin: '1.3', xmax: '2.3', ymin: '0.7', ymax: '1.7', nx: 5, ny: 5, opts: P.engineOpts.shown(), timeout: 6000 }); return { v: r && r.series ? r.series[0].z[0] : null, sent: N(e) }; }, (f) => f(V, W)],
    'the table': ['x', '', async (e) => { const f = N(e); if (!P.hasX(f)) return { word: 'no x' }; const v = await P.vtValue(f, '1.3'); return { v: v && !v.none ? v.num : null, sent: f, word: v && v.shown }; }, (f) => f(V)],
    'the tangent': ['x', '', async (e) => { P.P.items = []; const l = await P.drawTangent({ expr: N(e) }, '1.3'); return l ? calc('(' + l + ') where x = 2.3') : { word: 'no tangent' }; }, (f) => f(V) + D(f, V)],
    'its derivative': ['x', '', (e) => calc('(diff(' + N(e) + ')) where x = 1.3'), (f) => D(f, V)],
    'its integral, area': ['x', '', (e) => calc('integrate(abs((' + N(e) + ') − (0)), 1, 2)'), (f) => integral((v) => abs(f(v)), 1, 2)],
    'area, numbers': ['x', '', async (e) => { const F = 'abs((' + N(e) + ') − (0))', r = await P.tsIntegral(F, '1', '2'); return { v: r && typeof r === 'object' ? r.v : r, sent: F, word: String(r && r.error) }; }, (f) => integral((v) => abs(f(v)), 1, 2)],
    'length': ['x', '', (e) => calc('integrate(√(1 + (diff(' + N(e) + ', x))^2), 1, 2)'), (f) => integral((v) => sqrt(1 + D(f, v) ** 2), 1, 2)],
    'solid round the x axis': ['x', '', (e) => calc('integrate(π × (' + N(e) + ')^2, 1, 2)'), (f) => PI * integral((v) => f(v) ** 2, 1, 2)],
    'area of r =': ['θ', '', async (e) => { const C = line('r = ' + e); if (!C || C.kind !== 'polar') return { word: 'not polar' }; Object.assign(C, { xs: [], ys: [], ts: [] }); const q = (await last(() => P.curveValue(C, 'area', out))).filter((x) => x.cmd === 'calc')[0]; return q ? calc(q.expr.replace(/, [^,]*, [^,]*\)$/, ', 1, 2)')) : { word: out.textContent }; }, (f) => integral((v) => f(v) ** 2 / 2, 1, 2)],
    'length of r =': ['θ', '', async (e) => { const C = line('r = ' + e); if (!C || C.kind !== 'polar') return { word: 'not polar' }; Object.assign(C, { xs: [], ys: [], ts: [] }); const q = (await last(() => P.curveValue(C, 'len', out))).filter((x) => x.cmd === 'calc')[0]; return q ? calc(q.expr.replace(/, [^,]*, [^,]*\)$/, ', 1, 2)')) : { word: out.textContent }; }, (f) => integral((v) => sqrt(f(v) ** 2 + D(f, v) ** 2), 1, 2)],
    'length of x(t)': ['t', '', async (e) => { const C = line('x = ' + e + ', y = t'); if (!C || C.kind !== 'param') return { word: 'not in t' }; Object.assign(C, { xs: [], ys: [], ts: [] }); const q = (await last(() => P.curveValue(C, 'len', out))).filter((x) => x.cmd === 'calc')[0]; return q ? calc(q.expr.replace(/, [^,]*, [^,]*\)$/, ', 1, 2)')) : { word: out.textContent }; }, (f) => integral((v) => sqrt(D(f, v) ** 2 + 1), 1, 2)],
    'solid of r =': ['θ', '', (e) => { const C = line('r = ' + e); return C && C.kind === 'polar' ? calc('(' + P.curveSolidExprs(C, { kind: 'h', k: '0' }).u + ') where x = 1.3') : { word: 'not polar' }; }, (f) => f(V) * sin(V)],
    'solid of x(t)': ['t', '', (e) => { const C = line('x = ' + e + ', y = t'); return C && C.kind === 'param' ? calc('(' + P.curveSolidExprs(C, { kind: 'h', k: '0' }).w + ') where x = 1.3') : { word: 'not in t' }; }, (f) => f(V)],
    'a number put in (volumes)': ['x', 'y', (e) => calc(P.subXY(N(e), '(1.3)', '(0.7)')), (f) => f(V, W)],
    'an expression put in (volumes)': ['x', 'y', (e) => calc('(' + P.subXY(N(e), '1 + 0.1 × 3', '1 − 0.3') + ')'), (f) => f(V, W)],
    'a volume in polar coordinates': ['x', 'y', (e) => calc(P.regionExpr({ disk: true, R: '1' }, '(' + N(e) + ')').replace(/^integrate\(integrate\(([\s\S]*) × \\r, 0, 1, \\r\), 0, .*$/, '$1').replace(/\\r/g, '(2)').replace(/\\θ/g, '(0.5)')), (f) => f(2 * cos(0.5), 2 * sin(0.5))],
    'a slider': ['x', 'a', (e) => calc('(' + P.withSliders(N(e), { a: '0.7' }) + ') where x = 1.3'), (f) => f(V, W)],
    'a slider alone': ['b', '', (e) => calc('(' + P.withSliders(N(e), { b: '1.3' }) + ')'), (f) => f(V)],
    'a slider below 0': ['x', 'a', (e) => calc('(' + P.withSliders(N(e), { a: '-0.7' }) + ') where x = 1.3'), (f) => f(V, -W)],
    'a cross section A(s)': ['s', '', (e) => { const F = P.substituted(N(e), { s: 'abs((x) − (0))' }); return F === N(e) ? { word: 'no s' } : calc('(' + F + ') where x = 1.3'); }, (f) => f(V)],
    'a partial derivative': ['x', 'y', async (e) => { const d = await P.partialOf(N(e), 'x'); return d ? calc('(' + d + ') where x = 1.3 and y = 0.7') : { word: 'none' }; }, (f) => D((v) => f(v, W), V)]
  };
  const bad = [], none = [], count = { right: 0, none: 0, wrong: 0 };
  for (const [name, [v, w, run, want]] of Object.entries(doors)) for (const [s, f0] of w ? ONE.concat(TWO) : ONE) {
    const e = put(s, v, w);
    if (ONLY && !ONLY.test(name) && !ONLY.test(e)) continue;
    let f = f0;
    // (read in one of two ways: the way of the field)
    if (!f) { const q = async (x, y) => (await calc('(' + N(put(s, 'x', 'y')) + ') where x = (' + x + ') and y = (' + y + ')')).v; if (/area|length|solid round|derivative|tangent/.test(name)) continue; const own = {}; f = (x, y) => own.v; const o = await run(e); const u = o.at === undefined ? V : o.at; own.v = name === 'a volume in polar coordinates' ? await q(2 * cos(0.5), 2 * sin(0.5)) : await q(u, name === 'a slider below 0' ? -W : W); check(o); continue; }
    if (/area|length|solid|tangent|derivative/.test(name) && /mod|max|\|v − 1/.test(s)) continue; // (a corner)
    let o; try { o = await run(e); } catch (x) { o = { word: 'THROWS ' + x.message }; }
    check(o);
    function check(r) {
      const right = want(f, r.at === undefined ? V : r.at);
      if (r.v === null || r.v === undefined || !Number.isFinite(r.v) || !Number.isFinite(right)) { count.none++; none.push([name, e, r.word || '', r.sent || '']); return; }
      if (abs(r.v - right) <= 1e-6 * Math.max(1, abs(right))) { count.right++; return; }
      count.wrong++; bad.push([name, e, right, r.v, r.sent]);
    }
  }
  for (const [n, e, a, b, t] of bad.slice(0, SHOW)) console.log('WRONG  ' + n + '   ' + e + '   right ' + a + '   got ' + b + '   sent ' + String(t).slice(0, 160));
  if (argv.includes('--all')) for (const l of none) console.log('none   ' + l.join('   ').slice(0, 220));
  console.log(JSON.stringify(count));
  process.exit(bad.length || (!ONLY && count.right < 2000) ? 1 : 0);
})();
