// QCalc 2.3.1 (fix/similar-5-231): the gate of the physics formulas (page/app/0480, physGate; handoff/integration/fix-similar-5-231.md), with the
// app's engine. Not examples but every combination: each formula × each quantity to find × the example values, the same × 1.7 and × 10^−6, each one
// value negative, each one 0, in degrees and in radians. The formulas are written here once more, by hand, as functions of JavaScript: what the tool
// shows is compared with these, not with its own table.
//   PG01 an answer shown fulfils the formula, and no mass, length, period … is negative; else a message, and no answer
//   PG02 the examples (as they are, × 1.7 and × 10^−6) all have an answer: the gate stops nothing that is right
//   PG03 every formula of the tool is in the table here
//   PG04 what was shown before: a period of −2 s, a mass of −2 kg, a swing of 200°
//   PG05 (fix/more-7b-231) an answer halfway between two is rounded up: 0.35 kg × 0.50 m/s² is 0.18 N (was 0.17, beside 0.175), 0.25 × 0.50 is 0.13 N, 2.675 × 1.00 is 2.68 N
//   PG-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-physgate231.js [--only pendulum]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/'), ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : '';
const C = counter('PG');
const d = Math.PI / 180, G = 6.6743e-11, h = 6.62607015e-34, c = 299792458, e0 = 8.8541878188e-12, Rg = 8.31446261815324, sin = (x) => Math.sin(x * d), cos = (x) => Math.cos(x * d);
const K = (th) => { let a = 1, b = Math.cos(th * d / 2); for (let i = 0; i < 40; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return Math.PI / (2 * a); }; // (the arithmetic-geometric mean)
// the two sides of each formula
const TWO = {
  uam1: (q) => [q.v, q.v0 + q.a * q.t], uam2: (q) => [q.x, q.v0 * q.t + q.a * q.t ** 2 / 2], uam3: (q) => [q.v ** 2 - q.v0 ** 2, 2 * q.a * q.x], fall: (q) => [q.h, q.g * q.t ** 2 / 2], fallv: (q) => [q.v ** 2, 2 * q.g * q.h],
  newton: (q) => [q.F, q.m * q.a], weight: (q) => [q.W, q.m * q.g], friction: (q) => [q.f, q.mu * q.N], work: (q) => [q.W, q.F * q.x * cos(q.th)], kinetic: (q) => [q.K, q.m * q.v ** 2 / 2], potential: (q) => [q.U, q.m * q.g * q.h],
  spring: (q) => [q.F, q.k * q.x], springU: (q) => [q.U, q.k * q.x ** 2 / 2], power: (q) => [q.P * q.t, q.W], momentum: (q) => [q.p, q.m * q.v], impulse: (q) => [q.F * q.dt, q.m * q.dv], centripetal: (q) => [q.F * q.r, q.m * q.v ** 2],
  circleT: (q) => [q.T * q.v, 2 * Math.PI * q.r], springT: (q) => [q.T, 2 * Math.PI * Math.sqrt(q.m / q.k)], pendulum: (q) => [q.T, 2 * Math.PI * Math.sqrt(q.L / q.g)], pendulumL: (q) => [q.T, 4 * Math.sqrt(q.L / q.g) * K(q.th0)],
  gravity: (q) => [q.F * q.r ** 2, G * q.M * q.m], orbit: (q) => [q.v, Math.sqrt(G * q.M / q.r)], gas: (q) => [q.p * q.V, q.n * Rg * q.T], heat: (q) => [q.Q, q.m * q.c * q.dT], expansion: (q) => [q.dL, q.al * q.L * q.dT],
  wave: (q) => [q.v, q.f * q.lam], period: (q) => [q.f * q.T, 1], snell: (q) => [q.n1 * sin(q.th1), q.n2 * sin(q.th2)], doppler: (q) => [q.fp * (q.V - q.vs), q.f * (q.V + q.vo)], lens: (q) => [1 / q.a + 1 / q.b, 1 / q.f],
  ohm: (q) => [q.V, q.R * q.I], epower: (q) => [q.P, q.V * q.I], joule: (q) => [q.P, q.R * q.I ** 2], resistivity: (q) => [q.R * q.S, q.rho * q.L], cap: (q) => [q.Q, q.C * q.V], capPlate: (q) => [q.C * q.d, q.er * e0 * q.S], capU: (q) => [q.U, q.C * q.V ** 2 / 2],
  coulomb: (q) => [q.F * 4 * Math.PI * e0 * q.r ** 2, q.q1 * q.q2], lorentz: (q) => [q.F, q.q * q.v * q.B], currentForce: (q) => [q.F, q.I * q.B * q.L], emf: (q) => [q.V, q.v * q.B * q.L], photon: (q) => [q.E, h * q.f], photonL: (q) => [q.E * q.lam, h * c],
  debroglie: (q) => [q.lam * q.m * q.v, h], emc2: (q) => [q.E, q.m * c ** 2]
};
// the quantities that cannot be negative, by formula
const NOT = { newton: 'm', weight: 'm', friction: 'mu N', kinetic: 'K m', potential: 'm', spring: 'k', springU: 'U k', momentum: 'm', impulse: 'm', centripetal: 'F m r', circleT: 'T r', springT: 'T m k', pendulum: 'T L', pendulumL: 'T L th0', gravity: 'F M m r', orbit: 'v M r',
  gas: 'p V n T', heat: 'm c', expansion: 'L', wave: 'v f lam', period: 'f T', snell: 'n1 n2 th1 th2', doppler: 'fp f V', ohm: 'R', joule: 'R', resistivity: 'R rho L S', cap: 'C', capPlate: 'C er S d', capU: 'U C', coulomb: 'r', currentForce: 'L', emf: 'L', photon: 'E f', photonL: 'E lam', debroglie: 'lam m', emc2: 'E m', uam2: 't' };
const SCALE = { '1 mm^2': 1e-6, '10 μF': 1e-5, '100 μF': 1e-4, '500 nm': 5e-7 };
(async () => {
  const b = await chromium.launch(), bad = [], stopped = [], missing = []; let n = 0, shown = 0;
  const num = (t) => (SCALE[t] !== undefined ? SCALE[t] : Number(t));
  for (const deg of ONLY ? [true] : [true, false]) {
    const H = await open(b, BASE, C, { lang: 'en', pro: true, store: { settings: { natural: false, auto_rates: false, angle: deg ? 'deg' : 'rad' } } }), p = H.page;
    await sleep(1200);
    const list = await p.evaluate(() => window.QalcPhysics.list().map((F) => ({ id: F[0], keys: F[4].map((v) => v[0]), first: Object.fromEntries(F[4].map((v) => [v[0], F[8] && F[8][v[0]] !== undefined ? F[8][v[0]] : v[4]])), finds: Object.keys(F[5]) })));
    for (const F of list) {
      if (!TWO[F.id]) { missing.push(F.id); continue; }
      if (ONLY && F.id !== ONLY) continue;
      const cases = [], g = (k) => String(F.first[k]);
      for (const find of F.finds) {
        const others = F.keys.filter((k) => k !== find), one = (f, right) => { const v = {}; for (const k of others) v[k] = f(k); cases.push({ find, vals: v, right }); };
        one(g, true);
        if (!deg) continue; // (in radians the examples only: the angles of this tool are always degrees)
        one((k) => String(num(g(k)) * (F.id === 'snell' && /^th/.test(k) ? 1 : 1.7)), F.id !== 'snell' && F.id !== 'work'); one((k) => (/^th/.test(k) ? g(k) : String(num(g(k)) * 1e-6)), !/uam|snell|lens|work|kinetic|centripetal|gravity|coulomb|doppler/.test(F.id));
        for (const o of others) { one((k) => (k === o ? String(-num(g(k))) : g(k))); one((k) => (k === o ? '0' : g(k))); }
      }
      const got = await p.evaluate(async ([id, cases]) => { const P = window.QalcPhysics, F = P.list().find((f) => f[0] === id), out = []; for (const q of cases) { const a = await P.solve(F, q.find, q.vals); out.push(a.msg ? { msg: a.msg } : { num: a.pr.num, ok: a.okUnit }); } return out; }, [F.id, cases]);
      cases.forEach((q, i) => {
        n++; const a = got[i], tag = F.id + ' ' + q.find + ' ' + JSON.stringify(q.vals);
        if (a.msg !== undefined) { if (q.right) stopped.push(tag + ': ' + a.msg); return; }
        shown++; const v = Object.fromEntries(Object.entries(q.vals).map(([k, t]) => [k, num(t)])); v[q.find] = a.num;
        const [x, y] = TWO[F.id](v), neg = (NOT[F.id] || '').split(' ').filter((k) => k && v[k] < 0 && (F.id !== 'uam2' || q.find === 't')); // (uam2: a time before 0 may be typed)
        // (G has 5 digits, and the answers of it as many)
        // (the sum of the sizes for the formulas with a difference: 2 terms of 100 that give 10^-9)
        const size = Math.max(Math.abs(x), Math.abs(y), /uam|doppler|work/.test(F.id) ? Math.max(...Object.values(v).map(Math.abs)) : 0);
        if (!a.ok || !(Math.abs(x - y) <= (/gravity|orbit/.test(F.id) ? 1e-3 : 1e-6) * size) || neg.length || (F.id === 'pendulumL' && v.th0 > 180)) bad.push(tag + ' = ' + a.num + ' (' + x + ' against ' + y + (neg.length ? ', negative: ' + neg : '') + ')');
      });
    }
    if (deg && !ONLY) {
      const old = await p.evaluate(async () => { const P = window.QalcPhysics, F = (id) => P.list().find((f) => f[0] === id), m = async (id, f, v) => { const a = await P.solve(F(id), f, v); return a.msg || String(a.pr.num); };
        return [await m('pendulum', 'L', { T: '-2', g: '9.8' }), await m('newton', 'm', { F: '10', a: '-5' }), await m('pendulumL', 'T', { L: '1', g: '9.8', th0: '200' }), await m('pendulum', 'L', { T: '2', g: '9.8' })]; });
      C.check('PG04', 'said, not shown', /^T .*cannot be negative/.test(old[0]) && /^No answer: m .*cannot be negative/.test(old[1]) && /from 0° to 180°/.test(old[2]) && /^0\.9929/.test(old[3]), old);
    }
    await H.ctx.close();
  }
  if (!ONLY || ONLY === 'newton') {
    const H = await open(b, BASE, C, { lang: 'en' }); await H.tool('physics');
    const got = await H.page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), sel = P.querySelector('select'), out = [], box = (r) => Array.from(P.querySelectorAll('input')).find((x) => r.test(x.getAttribute('aria-label') || ''));
      sel.value = Array.from(sel.options).find((x) => /F = ma/.test(x.textContent)).value; sel.dispatchEvent(new Event('change', { bubbles: true })); await wait(500);
      for (const q of [['0.35', '0.50'], ['0.25', '0.50'], ['2.675', '1.00']]) {
        [/mass/, /acceleration/].forEach((r, i) => { const x = box(r); x.value = q[i]; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
        await wait(2500); out.push((P.querySelector('.tool-main .geo-val') || {}).textContent);
      }
      return out;
    });
    C.check('PG05', 'halfway between two: rounded up', got.length === 3 && ['F = 0.18 N', 'F = 0.13 N', 'F = 2.68 N'].every((t, i) => got[i] === t), got); await H.ctx.close();
  }
  C.check('PG01', 'an answer shown is one of the formula (' + n + ' combinations, ' + shown + ' answers)', !bad.length && n > (ONLY ? 5 : 900), bad.slice(0, 12).concat(bad.length));
  C.check('PG02', 'the examples have an answer', !stopped.length, stopped.slice(0, 12).concat(stopped.length));
  C.check('PG03', 'every formula is checked here', !missing.length, missing);
  C.check('PG--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
