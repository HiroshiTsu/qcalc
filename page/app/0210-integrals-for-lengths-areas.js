  // ------------------------- integrals for lengths, areas, volumes and surfaces (exact or numeric)
  // The engine is asked for the exact value first. When it cannot give one, the value is found
  // numerically with the double exponential (tanh-sinh) rule: x = m + h tanh(π/2 sinh t) and a sum
  // over even steps of t, which stays accurate with an infinite slope or 1/√ at the ends (the edge
  // of a circle or a sphere). The engine works out these sums with 40 to 50 digits.
  // The angle unit of the settings is kept, as for drawing the graph (sin(x) in degrees has its area
  // and length in degrees too); polar coordinates go round a full turn in that unit (2π, 360° or
  // 400 gradians) and are scaled to radians by 2π / (full turn).
  // (feature/screen-digits: the values of the graph are calculated with the digits shown + 4, 12 when recommended, 24 at most)
  const iOpts = (more) => engineOpts.value({ grouping: false, precision: digitsPrecision('graph') }, iRad ? { angle: 'rad' } : {}, more || {});
  // ((1.18.1) while the solid of a parametric or polar line is worked out: its parameter is in radians, as when it is drawn)
  let iRad = 0;
  iOpts.inRad = async (job) => { iRad++; try { return await job(); } finally { iRad--; } };
  // (the samples of the curves and surfaces stay with the precision of the settings: they are doubles anyway)
  const sampleOpts = (more) => engineOpts.value({ grouping: false }, iRad ? { angle: 'rad' } : {}, more || {});
  const fullTurn = () => QalcCore.angles.fullTurn(S.angle);
  // x and y of an expression replaced by other expressions; "2xy" (x times y) counts too, and πx, xsin(x) (2.2.1)
  const subXY = (expr, xs, ys) => QalcCore.write.substituted(absBars(expr), { x: xs, y: ys });
  // |x − 1| as the engine writes it, as abs(x − 1) (1.9.3): once a number is put in for x,
  // "2 |a| − b" can be read wrongly ("|" is also "or"); this kept the length of the heart from
  // being found. A bar after a number, a name or ")" closes the innermost one that is open.
  function absBars(t) {
    if (t.indexOf('|') < 0) return t;
    let out = '', depth = 0;
    for (const c of t) {
      if (c !== '|') { out += c; continue; }
      const prev = out.replace(/\s+$/, '').slice(-1);
      if (depth > 0 && /[\p{L}\p{N}_)\]}²³¹⁰⁴⁵⁶⁷⁸⁹!′°.]/u.test(prev)) { out += ')'; depth--; } else { out += 'abs('; depth++; }
    }
    return depth === 0 ? out : t;
  }
  // what the engine made of √(1 + f′²) (two: of √(1 + fx² + fy²)), for the integrals: the text t with its roots of 1 / … written as they are integrated (QalcCore.forms), when it has the values of what it was
  // made of; else ''. ((fix/more-7d-231) the exact value and the numeric one are both worked out from this text: when it was read as another function, 1 / √(e^(2x) + 1) for √(1 / e^(2x) + 1), they agreed)
  async function arcText(t, f, two) {
    const L = QalcCore.forms.reciprocalRoots(absBars(t));
    if (!L) return '';
    let seen = 0;
    for (const [x, y] of [['0.31', '0.23'], ['1.37', '0.52'], ['−0.73', '1.19'], ['3.6', '−2.3'], ['−4.1', '3.3'], ['12.7', '9.1']]) {
      const at = (e) => subXY(e, `(${x})`, two ? `(${y})` : 'y'), d = (v, w) => `(diff(${v === 'x' ? subXY(f, 'x', two ? `(${y})` : 'y') : subXY(f, `(${x})`, 'y')}, ${v}, 1, ${w}))^2`;
      const v = await sumVector(`[${at(L)}, √(1 + ${d('x', x)}${two ? ' + ' + d('y', y) : ''})]`, 15);
      if (!v || !v.every(isFinite)) continue; // (no real value there)
      if (Math.abs(v[0] - v[1]) > 1e-6 * Math.abs(v[1])) return '';
      if (++seen === 2) break;
    }
    return L;
  }
  // an expression worked out, as text for the next step, or ''
  async function symText(expr) {
    const r = await Bridge.send('calc', { expr, opts: iOpts(), timeout: 4000 });
    const k = kindOf(r);
    return (k.kind === 'value' || k.kind === 'form') && !String(k.first).includes('=') ? k.first : ''; // (none, and no answer alike: the expression goes on as it is written; fix/more-7e-231: "3/2 = 1 + 1/2 = 1.5" is one value in three forms, as in symInfo: the plane x − y/2 had no surface area)
  }
  // √(1 + fx² + fy²) of the surface z = f(x, y): as the engine writes it, or as it is asked when that is another function; '' when it has none
  async function surfaceText(f) {
    const e = `√(1 + (diff(${f}, x))^2 + (diff(${f}, y))^2)`, t = await symText(e);
    return t && (await arcText(t, f, true) || e);
  }
  // exact values already looked for (1.8.2): drawing a surface again, or going back to a region,
  // shows them at once. Emptied when the user's definitions change (Bridge.fresh); the
  // settings are part of the key. The oldest go when there are more than EXACT_CACHE_MAX.
  const exactCache = Bridge.fresh.derivedCache('exact', { defs: true }), EXACT_CACHE_MAX = 200;
  // the exact value of an integral: { text: "8π ≈ 25.13274123", v }, or null
  async function exactIntegral(expr, ms) {
    ms = ms || 6000;
    // the same expression with the same settings has the same answer: it is kept (exactCache), also
    // "none" when the time ran out, which is used again for a time limit that is not longer
    const key = JSON.stringify(iOpts()) + '\n' + expr;
    const kept = exactCache.get(key);
    if (kept && (kept.res || kept.ms >= ms)) { exactCache.delete(key); exactCache.set(key, kept); return kept.res; }
    const r = await Bridge.send('calc', { expr, opts: iOpts(), timeout: ms });
    let res = null;
    // (1.11.0: nor a decimal the engine marks as approximate without saying so, as for
    // integrate(2π x² √(4x² + 1), 0, 1) = 3.809729705: it was shown with "=" as if it were exact)
    const k = kindOf(r);
    if ((k.kind === 'value' || k.kind === 'form') && k.exact && !k.numeric) {
      const v = Number(numberPart(k.last));
      // ((2.2.1, GR-26) nor a real value written with i: the slanted disk x + 3 had the area "π − i × √(−2) × π"; the numeric one is shown)
      if (isFinite(v) && !/(^|[\s(−×])i($|[\s)×])/.test(k.text)) res = { text: k.text, exact: k.text.split(' ≈ ')[0].trim(), v };
    }
    // (an engine that did not answer, after a restart or a lost request, is not remembered)
    if (k.kind !== 'absent' || k.why === 'late') {
      exactCache.set(key, { res, ms: k.kind === 'absent' ? ms : Infinity });
      if (exactCache.size > EXACT_CACHE_MAX) exactCache.delete(exactCache.keys().next().value);
    }
    return res;
  }
  // sums worked out by the engine with many digits (the ends of x = m + h tanh(…) come very close
  // to a and b, and 1 − tanh must not round to 0 there), several at once ("[s1, s2, …]"), or null
  async function sumVector(expr, digits) {
    const r = await Bridge.send('calc', { expr, opts: iOpts({ approx: 'approx', precision: digits }), timeout: Math.max(20000, timeLimit() * 1000) });
    const k = kindOf(r);
    if (k.kind !== 'value' && k.kind !== 'form') return null;
    const t = numberPartVec(k.text);
    // ((2.2.1, GR-23) a vector of one value comes as the value alone: "[3]" is 3; until then a region given by one inequality had no pieces)
    const m = parseMatrix(t) || { rows: [[numberPart(t)]] };
    if (!m.rows.length) return null;
    const v = (m.rows.length === 1 ? m.rows[0] : m.rows.map((x) => x[0])).map((x) => Number(String(x).replace(/−/g, '-').replace(/\s/g, '')));
    return v.every(isFinite) ? v : null;
  }
  // ∫ F dx from a to b, numerically: t from −4 to 4 in steps of 1/50. 1.9.3: the even and the odd
  // steps are summed apart (each is the rule with steps of 1/25: they agree when the rule is
  // accurate, and differ when the integrand is not smooth inside the range), and the terms at the
  // very ends (3.8 ≤ |t| ≤ 4) once more: they fade fast; when they do not, the integral is
  // infinite, as for the length of ln(x) from 0. { v, digits (the digits that can be trusted), inf }, or null
  // (how: 'once', that rule alone, with its error; 'halves', cut into pieces)
  /** @param {string} F @param {string} a @param {string} b @param {string} [how] @returns {Promise<any>} */
  async function tsIntegral(F, a, b, how) {
    if (how === 'halves') return halved(F, a, b);
    const H = '(4/200)', hh = 4 / 200;
    const m = `(((${a}) + (${b})) / 2)`, h = `(((${b}) − (${a})) / 2)`;
    const G = (t) => `(${subXY(F, `${m} + ${h} × tanh(π/2 × sinh(${t}))`, 'y')}) × ${h} × π/2 × cosh(${t}) / cosh(π/2 × sinh(${t}))^2`;
    const ev = G(`(2\\k) × ${H}`), od = G(`(2\\k + 1) × ${H}`), any = G(`\\k × ${H}`);
    const r = await sumVector(`[sum(${ev}, −100, 100, \\k), sum(${od}, −100, 99, \\k), sum(${any}, 191, 200, \\k) + sum(${any}, −200, −191, \\k)]`, 50);
    let res = r && r.length === 3 ? tsResult(r, hh) : null;
    // a curve that bends sharply many times (the samples "Beats", "Chirp"): √(1 + f′²) is then
    // singular close to the real axis (where f′ = ±i, about 1/|f″| away), and the rule above is not
    // accurate: 1.9.2 showed 10 digits of which only 3 to 7 were right (Beats 27.39 for 27.50). The
    // range is then cut into 32 and 64, then 128 and 256 equal parts with the 15-point Kronrod rule
    // in each; the difference between the two counts of parts tells how many digits can be trusted.
    let before = 0;
    for (const [n1, n2] of [[32, 64], [128, 256]]) {
      if (how || !res || res.inf || res.digits >= 10) break;
      const more = await gkParts(F, a, b, n1, n2, before);
      if (more) before = more.apart;
      if (more && more.digits > res.digits) res = more;
    }
    return !how && res && !res.inf && !res.digits ? null : res;
  }
  // the same by halves, the worst piece again and again: a bend inside is then left in a small piece, and the smooth pieces are right at once; or null.
  // (8 digits at most: how much is left in the small piece is not seen well)
  async function halved(F, a, b) {
    const list = [{ a, b, r: await tsIntegral(F, a, b, 'once') }], sum = (k) => list.reduce((t, p) => t + p.r[k], 0), bad = () => list.some((p) => !p.r || p.r.inf || !isFinite(p.r.err));
    for (let n = 0; n < 12 && !bad() && sum('err') > 1e-8 * Math.abs(sum('v')); n++) {
      const k = list.reduce((m, p, i) => (p.r.err > list[m].r.err ? i : m), 0), p = list[k], m = `(((${p.a}) + (${p.b})) / 2)`;
      list.splice(k, 1, { a: p.a, b: m, r: await tsIntegral(F, p.a, m, 'once') }, { a: m, b: p.b, r: await tsIntegral(F, m, p.b, 'once') });
    }
    if (bad()) return null;
    const v = sum('v');
    return { v, digits: Math.min(8, trustedDigits(sum('err') / Math.max(Math.abs(v), 1e-300))) };
  }
  // the value and the digits that can be trusted, from the sums of the even and the odd steps and of
  // the terms at the very ends (step hh): the rule with the even steps alone differs by d
  function tsResult([E, O, T2], hh) {
    const v = (E + O) * hh;
    if (!isFinite(v)) return null;
    const scale = Math.max(Math.abs(v), 1e-300), tail = Math.abs(T2 * hh) / scale;
    if (tail > 1e-4) return { inf: true, v, digits: 0 };
    const err = Math.max(Math.abs((O - E) * hh) / scale, tail);
    return nothing(v, err) ? { v: 0, digits: 10, err: err * scale } : { v, digits: trustedDigits(err), err: err * scale };
  }
  // ((2.3.0, NG-270) 0: none, from an error of 2 % on. Until then every value had 2 digits at least: a solid of r = 2 − |cos 3θ| was "≈ 150" and not 193)
  const trustedDigits = (err) => (err <= 1e-11 ? 10 : !(err <= 0.02) ? 0 : Math.max(2, Math.min(10, Math.floor(-Math.log10(err)) - 1)));
  // the 15-point Gauss–Kronrod rule (nodes ±x and 0 on [−1, 1], with their weights)
  // (0, as ∬ x y over a disk around the origin: all that is left is the rounding of the sums)
  const nothing = (v, err) => err > 0.02 && Math.abs(v) < 1e-11 && err * Math.abs(v) < 1e-12;
  // a value with the digits that can be trusted, no value when there are none
  const trusted = (v, err) => { if (nothing(v, err)) return { v: 0, digits: 10 }; const digits = trustedDigits(err); return { v: digits ? v : NaN, digits }; };
  const GK_X = ['0.991455371120812639206854697526329', '0.949107912342758524526189684047851', '0.864864423359769072789712788640926', '0.741531185599394439863864773280788',
    '0.586087235467691130294144845693013', '0.405845151377397166906606412076961', '0.207784955007898467600689403773245'];
  const GK_W = ['0.022935322010529224963732008058970', '0.063092092629978553290700663189204', '0.104790010322250183839876322541518', '0.140653259715525918745189590510238',
    '0.169004726639267902826583426598550', '0.190350578064785409913256402421014', '0.204432940075298892414161999234649', '0.209482141084727828012999174891714'];
  // ∫ F from a to b with that rule on n1 and on n2 equal parts: { v (with n2), digits }, or null
  // ((2.3.0, NG-252) before: how far apart the rules with a quarter of the parts were. How much closer these are tells how fast it goes, and so what is
  // left: x² sin(1/x) − x from −2 to 2 was shown with 8 digits, 0.65183283, of which 6 were right (0.65183210))
  async function gkParts(F, a, b, n1, n2, before) {
    const rule = (n) => {
      const w = `(((${b}) − (${a})) / ${2 * n})`, mid = `((${a}) + (2\\p + 1) × ${w})`;
      const at = (u) => `(${subXY(F, `${mid} + ${w} × ${u}`, 'y')})`;
      const terms = GK_X.map((x, i) => `${GK_W[i]} × (${at(x)} + ${at('(−' + x + ')')})`).concat(`${GK_W[7]} × ${at('0')}`);
      return `sum(${terms.join(' + ')}, 0, ${n - 1}, \\p) × ${w}`;
    };
    const r = await sumVector(`[${rule(n1)}, ${rule(n2)}]`, 25);
    if (!r || r.length !== 2 || !r.every(isFinite)) return null;
    // (the finer one is much closer than the difference: about its power 1.5, as in QUADPACK)
    const scale = Math.max(Math.abs(r[1]), 1e-300);
    const apart = Math.abs(r[1] - r[0]) / scale, rate = before > 0 ? Math.min(0.9, Math.sqrt(apart / before)) : 0;
    return { v: r[1], apart, digits: trustedDigits(before > 0 ? Math.max(apart * rate / (1 - rate), Math.pow(apart, 1.5)) : Math.pow(apart, 1.5)) };
  }
  // ∬ F over the ring r0 ≤ √(x² + y²) ≤ r1 (the disk when r0 = 0), numerically: r by the rule above
  // (t from −3.2 to 3.2), θ in 36 even steps of a full turn (the integrand is periodic in θ; each
  // step is 2π/36 in radians)
  // 1.9.3: an integrand that is the same all around the origin (a sphere, the doughnut) needs one
  // angle only: 2π ∫ F(r, 0) r dr by the rule of tsIntegral, 36 times faster (the surface of the
  // doughnut took 28 s on a PC and could not be found). { v, digits }
  async function tsAnnulus(F, r0, r1) {
    if (await roundIntegrand(F, r0, r1)) {
      const r = await tsIntegral(`(${subXY(F, 'x', '0')}) × x`, r0, r1);
      return r && !r.inf ? { v: 2 * Math.PI * r.v, digits: r.digits } : { v: NaN, digits: 0 };
    }
    // (else 36 angles; also every other angle and every other step in r, to tell the digits that can
    // be trusted: |x y| has kinks where the angle crosses an axis, which 36 angles do not follow)
    const N = 64, M = 36, H = '(3.2/64)', w = `(((${r1}) − (${r0})) / 2)`;
    const g = (k, j, m) => {
      const t = `${k} × ${H}`, q = `${j} × ${fullTurn()}/${m || M}`, rr = `((${r0}) + ${w} × (1 + tanh(π/2 × sinh(${t}))))`;
      return `(${subXY(F, `${rr} × cos(${q})`, `${rr} × sin(${q})`)}) × ${rr} × ${w} × π/2 × cosh(${t}) / cosh(π/2 × sinh(${t}))^2`;
    };
    const r = await sumVector(`[sum(sum(${g('\\k', '\\j')}, −${N}, ${N}, \\k), 1, ${M}, \\j), sum(sum(${g('\\k', '\\j', 25)}, −${N}, ${N}, \\k), 1, 25, \\j), sum(sum(${g('(2\\k)', '\\j')}, −${N / 2}, ${N / 2}, \\k), 1, ${M}, \\j)]`, 40);
    if (!r || r.length !== 3) return { v: NaN, digits: 0 };
    const hh = 3.2 / 64, v = r[0] * hh * 2 * Math.PI / M, vq = r[1] * hh * 2 * Math.PI / 25, vr = r[2] * 2 * hh * 2 * Math.PI / M;
    const scale = Math.max(Math.abs(v), 1e-300), t = trusted(v, Math.max(Math.abs(v - vq) / 3, Math.abs(v - vr)) / scale);
    if (t.digits >= 7) return t;
    // ((2.3.0, NG-272) a surface that bends, |x y| or |x² − y²|: on a fine grid of r and θ. The second count of angles was half of the first: both were
    // wrong by the same amount for a surface that is the same in each quarter, and x y over the disk of radius 1 had the volume 0.4949127 and not 1/2)
    const s = await simpsonRect(`(${subXY(F, 'x × cos(y)', 'x × sin(y)')}) × x`, r0, r1, '0', fullTurn(), null, 'turn');
    return isFinite(s.v) && !s.missing && s.digits > t.digits ? { v: fullTurn() === '2π' ? s.v : s.v * 2 * Math.PI / Number(fullTurn()), digits: s.digits } : t; // num-ok: approx
  }
  // Simpson's rule on four strips of y, one after another (in each quarter of a turn 45°, 30° and 60° are points of the grid, where |x y| … bend)
  async function simpsonTurn(F, x0, x1, y0, y1) {
    let v = 0, missing = 0, off = 0;
    for (let k = 0; k < 4; k++) {
      const at = (m) => `((${y0}) + ((${y1}) − (${y0})) × ${m} / 4)`, s = await simpsonRect(F, x0, x1, at(k), at(k + 1), null, [49, 97]);
      v += s.v; missing += s.missing; off += Math.abs(s.v) * Math.pow(10, -s.digits);
    }
    return { v, missing, digits: Math.min(8, trustedDigits(off / Math.max(Math.abs(v), 1e-300) / 10)) };
  }
  const tsDisk = (F, R) => tsAnnulus(F, '0', R);
  // true when F (in x and y) has the same value all around the origin, at two radii between r0 and r1
  async function roundIntegrand(F, r0, r1) {
    const vals = [];
    for (const f of ['0.31', '0.77']) {
      const r = `((${r0}) + ((${r1}) − (${r0})) × ${f})`;
      for (const k of [0, 1, 2, 3, 5, 8]) { const q = `(${k} × ${fullTurn()} / 13)`; vals.push(subXY(F, `${r} × cos(${q})`, `${r} × sin(${q})`)); }
    }
    const v = await sumVector('[' + vals.join(', ') + ']', 20);
    if (!v || v.length !== 12) return false;
    const same = (a) => a.every((x) => Math.abs(x - a[0]) <= 1e-12 * Math.max(1, Math.abs(a[0])));
    return same(v.slice(0, 6)) && same(v.slice(6));
  }
  // ∬ F over a rectangle, numerically: Simpson's rule on 97 × 97 points (points without a value left out).
  // 1.9.3: masks, the surfaces themselves: a point counts only where they have real values too
  // (n: [nx, ny] in place of the usual numbers of points, each 8k + 1; 'turn': y is an angle, in strips)
  async function simpsonRect(F, x0, x1, y0, y1, masks, n) {
    if (n === 'turn') return simpsonTurn(F, x0, x1, y0, y1);
    const exprs = [F].concat(masks || []);
    const r = await Bridge.send('plot3d', { exprs, xmin: x0, xmax: x1, ymin: y0, ymax: y1, nx: n ? n[0] : VOL_N, ny: n ? n[1] : VOL_N, opts: sampleOpts(), timeout: Math.max(15000, timeLimit() * 1000) });
    if (!r.ok || !Array.isArray(r.series) || r.series.length !== exprs.length || r.series.some((s) => s.complete === false)) return { v: NaN, missing: 0, error: r.error };
    const nx = r.x.length, ny = r.y.length, z = r.series[0].z, w = (i, n) => (i === 0 || i === n - 1 ? 1 : i % 2 ? 4 : 2);
    const hx = (r.x[nx - 1] - r.x[0]) / (nx - 1), hy = (r.y[ny - 1] - r.y[0]) / (ny - 1);
    const real = (s, k) => typeof s.z[k] === 'number' && isFinite(s.z[k]);
    // 1.9.3: the same rule on every other point too. The volume of a surface that changes sign has a kink where it is 0 (abs(f)), and the rule is then
    // good to 3 or 4 digits only (the sample "Egg carton": 39.939589 for 39.943457, shown with 8 digits until 1.9.2); the difference of the two tells
    // how many digits can be trusted. ((2.3.0, NG-273) and on every fourth one: how much closer the finer ones come tells a smooth surface (16 times), a
    // bend (4 times) and a jump (twice) from each other. Until then |x| was taken for smooth, as f did not change its sign, and floor(x) + 3 over
    // −1 … 2 × −1 … 1 was 18.02 and not 18)
    const three = nx % 8 === 1 && ny % 8 === 1, sums = [0, 0, 0];
    let missing = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, v = z[k];
      if (typeof v !== 'number' || !isFinite(v) || r.series.slice(1).some((s) => !real(s, k))) { missing++; continue; }
      for (let m = 0, s = 1; m < 3 && i % s === 0 && j % s === 0; m++, s *= 2) sums[m] += w(i / s, (nx - 1) / s + 1) * w(j / s, (ny - 1) / s + 1) * v;
    }
    const [v, v2, v4] = sums.map((s, m) => s * hx * hy * Math.pow(4, m) / 9), d1 = Math.abs(v - v2), q = Math.min(0.9, Math.max(1 / 16, d1 / Math.max(Math.abs(v2 - v4), 1e-300)));
    // (with points left out: all of the difference at least)
    const err = Math.max(d1 * q / (1 - q) * (q > 0.12 ? 2 : 1), missing ? 3 * d1 : 0, 2 * missing / (nx * ny) * Math.abs(v)) / Math.max(Math.abs(v), 1e-300);
    const digits = !three ? 8 : err <= 1e-9 ? 8 : Math.max(2, Math.min(8, Math.round(-Math.log10(err))));
    return nothing(v, err) ? { v: 0, missing, digits: 8 } : { v: err > 0.02 ? NaN : v, missing, digits }; // (NG-270)
  }
  const fmtV = (v) => (+(+v).toPrecision(10)).toLocaleString('en-US', { maximumSignificantDigits: 10 });
  // the exact value when it agrees with the numeric one, else the numeric one: { text, exact, v }
  function bestValue(ex, num, digits) {
    // ((2.3.0, NG-261) compared by the size of the value itself, not by 0.00001 for every value below 1)
    if (ex && (!isFinite(num) || Math.abs(ex.v - num) <= Math.max(1e-5, Math.pow(10, 1 - (digits || 10))) * Math.abs(num) + 1e-13)) return ex;
    return isFinite(num) ? { text: '≈ ' + fmtV(+num.toPrecision(digits || 10)), exact: '', v: num, digits: digits || 10 } : null;
  }
  // a sum of parts: exact when all parts are
  async function sumValues(parts) {
    const v = parts.reduce((t, p) => t + p.v, 0);
    if (parts.length > 1 && parts.every((p) => p.exact)) {
      const expr = parts.map((p) => '(' + p.exact + ')').join(' + ');
      const r = await exactIntegral(expr, 3000);
      if (r && Math.abs(r.v - v) <= 1e-6 * Math.max(1, Math.abs(v))) return r;
      // 1.11.0: a sum that the setting "auto" shows as a decimal only (√2 π + π): its exact form
      const x = await exactForm(expr);
      // ((2.3.0, NG-271) the same value: the diamond (sgn(cos t) cos² t, sgn(sin t) sin² t) turned was "(11/48) × π ≈ 1.963")
      const n = x ? await sumVector(`[${x}]`, 20) : null;
      if (n && Math.abs(n[0] - v) <= 1e-6 * Math.abs(v)) return { text: x + ' ≈ ' + fmtV(+v.toPrecision(10)), exact: x, v };
    }
    const digits = Math.min(...parts.map((p) => p.digits || 10));
    return parts.length === 1 ? parts[0] : { text: '≈ ' + fmtV(+v.toPrecision(digits)), exact: '', v, digits };
  }
  const shownValue = (val) => (val.text.indexOf('≈ ') === 0 ? val.text : '= ' + val.text);
  // a value's text as shown (1.12.0, BG10): the values of the area and solid tools are in the engine's form
  // (decimal point; the decimals made here grouped with commas, fmtV), and showResult takes the form shown:
  // with a decimal comma their decimal point was taken for a group separator and dropped (0.4188790205 was
  // shown as 04188790205)
  // (feature/screen-digits: rounded for the digits of the screen, the graph's unless another is given, and of a kind
  // of quantity for the shared digits: 'vol', 'area', 'len', 'mass', 'pct'; noPad: no zeros added, the value has
  // only the digits that can be trusted)
  const valueShown = (t, key, kind, noPad) => { const d = roundedSigns(String(t), digitsText(key || 'graph', String(t), null, kind, noPad)); return displayText(commaMode ? d.replace(/(\d),(?=\d{3}(?!\d))/g, '$1') : d); };
  // the exact form of an expression of exact values (calculated with "exact"), or ''
  async function exactForm(expr) {
    const r = await Bridge.send('calc', { expr, opts: iOpts({ approx: 'exact' }), timeout: 3000 });
    const k = kindOf(r);
    if ((k.kind !== 'value' && k.kind !== 'form') || k.approx) return '';
    const t = k.first;
    return /^[−-]?[\d.]+(e[−+-]?\d+)?$/.test(t) ? '' : t;
  }

