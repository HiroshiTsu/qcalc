  // ---- (1.16.0, feature/stats-plus, the owner's request of 11-23 11:16: the statistics of R, made here) probability
  // distributions, the histogram and the box plot of one column, regression with a choice of the curve (polynomials
  // of degree 2 to 4, exponential, power, logarithmic) and a column read from a CSV file. The probabilities are the
  // engine's (normdist, binomdist, poisson, tdist, chisqdist and their inverses, so that a tap on a result gives the
  // expression for the calculator); the curves of the densities are drawn from the formulas here.
  function statLgamma(z) {
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - statLgamma(1 - z);
    const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    z -= 1;
    let x = c[0];
    for (let i = 1; i < 9; i++) x += c[i] / (z + i);
    const t = z + 7.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  // the distributions: [key, name, parameters [key, symbol, default, what it is], discrete]
  const DISTS = () => [
    ['norm', tr('t.normal.45e118 (distribution)', 'Normal', '正規'), [['mu', 'μ', '0', tr('t.mean.5f00f7', 'mean', '平均')], ['sd', 'σ', '1', tr('t.standard-deviation.552e37', 'standard deviation', '標準偏差')]], false],
    ['binom', tr('t.binomial.f22fc4', 'Binomial', '二項'), [['n', 'n', '10', tr('t.trials.3a17c5', 'trials', '試行の回数')], ['p', 'p', '0.5', tr('t.probability-of-success.8ad4d4', 'probability of success', '成功の確率')]], true],
    ['pois', tr('t.poisson.7f6c43', 'Poisson', 'ポアソン'), [['lam', 'λ', '3', tr('t.mean-number.7171b6', 'mean number', '平均の回数')]], true],
    ['t', 't', [['df', 'ν', '10', tr('t.degrees-of-freedom.4bc651', 'degrees of freedom', '自由度')]], false],
    ['chisq', 'χ²', [['df', 'k', '3', tr('t.degrees-of-freedom.4bc651', 'degrees of freedom', '自由度')]], false]
  ];
  const DIST_DEF = { norm: { a: '-1.96', b: '1.96', q: '0.975' }, binom: { a: '3', b: '7', q: '0.5' }, pois: { a: '0', b: '2', q: '0.9' }, t: { a: '-2', b: '2', q: '0.975' }, chisq: { a: '0', b: '7.81', q: '0.95' } };
  // the parameters checked: '' or why not
  function distCheck(k, P) {
    const pos = (v) => isFinite(v) && v > 0;
    if (k === 'norm') return !isFinite(P.mu) ? tr('t.enter-the-mean.c3761e', 'Enter the mean μ', '平均 μ を入れてください') : !pos(P.sd) ? tr('t.the-standard-deviation-must.eab736', 'The standard deviation σ must be above 0', '標準偏差 σ は 0 より大きくしてください') : '';
    if (k === 'binom') return !(Number.isInteger(P.n) && P.n >= 1 && P.n <= 100000) ? tr('t.the-number-of-trials-n-is-a.edbe7b', 'The number of trials n is a whole number from 1 to 100000', '試行の回数 n は 1〜100000 の整数です') : !(P.p >= 0 && P.p <= 1) ? tr('t.the-probability-p-is-from-0.a19cab', 'The probability p is from 0 to 1', '確率 p は 0〜1 です') : '';
    if (k === 'pois') return !(pos(P.lam) && P.lam <= 1e6) ? tr('t.the-mean-number-must-be.8a2ae6', 'The mean number λ must be above 0', '平均の回数 λ は 0 より大きくしてください') : '';
    return !(pos(P.df) && P.df <= 1e6) ? tr('t.the-degrees-of-freedom-must.a99222', 'The degrees of freedom must be above 0', '自由度は 0 より大きくしてください') : '';
  }
  // the density (continuous) or the probability of each value (discrete), here for the drawing and the quantiles
  function distPdf(k, P, x) {
    const lg = statLgamma;
    if (k === 'norm') { const z = (x - P.mu) / P.sd; return Math.exp(-z * z / 2) / (P.sd * Math.sqrt(2 * Math.PI)); }
    if (k === 't') { const v = P.df; return Math.exp(lg((v + 1) / 2) - lg(v / 2) - 0.5 * Math.log(v * Math.PI) - (v + 1) / 2 * Math.log(1 + x * x / v)); }
    if (k === 'chisq') { const h = P.df / 2; if (x < 0) return 0; if (x === 0) return h < 1 ? Infinity : h === 1 ? 0.5 : 0; return Math.exp((h - 1) * Math.log(x) - x / 2 - h * Math.log(2) - lg(h)); }
    if (!Number.isInteger(x) || x < 0) return 0;
    if (k === 'binom') {
      if (x > P.n) return 0;
      if (P.p === 0) return x === 0 ? 1 : 0;
      if (P.p === 1) return x === P.n ? 1 : 0;
      return Math.exp(lg(P.n + 1) - lg(x + 1) - lg(P.n - x + 1) + x * Math.log(P.p) + (P.n - x) * Math.log(1 - P.p));
    }
    return Math.exp(x * Math.log(P.lam) - P.lam - lg(x + 1));
  }
  // ((2.2.1, stage 3, K4) the settings of now for Bridge.fresh (the samples of the graphs and the kept answers that depend on settings):
  // settingsNow of 0440, given here where the part knows both
  Bridge.fresh.useSettings(settingsNow);
  // ((2.2.0, refactor/parts-cross-220) moved as it was from 0170: only this part uses it)
  // (1.16.0, the review of 11-24, T6) units left out of the lists of the converter, in every language: units of physics in natural or
  // atomic units, of astronomy and old French measures, and the quantities of another kind in a list (flows among the volumes,
  // accelerations among the speeds, densities among the masses); they can still be typed in an expression
  const CONV_HIDE = new Set(('pied_du_roi pouce ligne toise planck_length bohr_unit rack_unit planck_c_p_eV l_N solar_radius US_rd ' + // cache-ok: constant
    'pfund zentner planck_mass electron_unit eV_p_sqc kg_p_kg solar_mass kg_p_cum g_p_cudm g_p_cucm g_p_mol ' +
    'imperial_minim imperial_fluid_scruple UK_fl_dr minim fl_dr sverdrup cum_p_kg l_p_km l_p_s l_p_min l_p_h cum_p_s cucm_p_min cuf_p_min cfm cuf_p_s cfs gpm gph gal_p_s acre_ft_p_d mpg US_dessertspoon dessertspoon ' +
    'cmil kcmil b section township darcy millidarcy planck_temperature eV_p_kB ' +
    'c_unit m_p_sqs Gal gee m_p_scu gee_p_s m_p_sfourth m_p_sfifth m_p_ssixth bohr_Ha_p_planck ' +
    'planck_time planck_p_Ha planck_p_electron_sqc planck_p_eV a_g a_t ' +
    'electron_sqc Ha Ry foe boltzmann_unit planck_unit J_p_K J_p_kg_K W_p_m_K J_p_cum J_p_mol J_p_mol_K J_s erg_p_s solar_luminosity cal_fifteen cal_mean therm_ISO therm_US thermie kcal_p_g J_p_kg ton_refrigaration ' +
    'sqdeg sr rad_p_sqs rad_p_s tex_scaled_point agate ata_pica new_didot didot cicero ' +
    'erg_p_sqcm_p_s W_p_sqm_sr sb lambert foot_lambert ph planck_p_e_sqbohr e_planck_p_electron kayser recm A_sqm ' +
    'tribble nonet declet octal_digit hartley trit nat ' +
    'abampere abcoulomb statcoulomb planck_charge e_unit C_p_cum C_m D C_p_sqm statvolt abvolt Ha_p_e V_p_C recF daraf abohm statohm Ha_p_e_bohr F_p_m abhenry H_p_m A_p_sqm ' +
    'einstein einstein_p_sqm_p_s microeinstein_p_sqm_p_s micromol_p_sqm_p_s mol_p_sqm_p_s kat_p_cum Rd rad_radioactivity erg_p_g ' +
    'electron_c Ha_p_bohr eV_p_c planck_p_bohr kg_m_p_s poundal Ba sqm_p_s N_p_m Pa_s P cP_c St cSt_c N_m Np').split(' '));
  // the mean and the variance; the range drawn
  function distMoments(k, P) {
    if (k === 'norm') return [P.mu, P.sd * P.sd];
    if (k === 'binom') return [P.n * P.p, P.n * P.p * (1 - P.p)];
    if (k === 'pois') return [P.lam, P.lam];
    if (k === 't') return [P.df > 1 ? 0 : NaN, P.df > 2 ? P.df / (P.df - 2) : P.df > 1 ? Infinity : NaN];
    return [P.df, 2 * P.df];
  }
  function distRange(k, P) {
    const [m, v] = distMoments(k, P), s = Math.sqrt(v);
    if (k === 'norm') return [m - 4 * s, m + 4 * s];
    if (k === 't') { const w = P.df < 1.5 ? 12 : P.df < 3 ? 8 : 5; return [-w, w]; }
    if (k === 'chisq') return [0, Math.max(8, m + 4.5 * s)];
    if (k === 'binom') return [Math.max(0, Math.floor(m - 5 * s - 1)), Math.min(P.n, Math.ceil(m + 5 * s + 1))];
    return [Math.max(0, Math.floor(m - 5 * s - 1)), Math.ceil(m + 5 * s + 2)];
  }
  // the engine's expressions: the cumulative probability P(X ≤ x), the density or P(X = x), the quantile (null: here)
  // ((2.1.0, fix/stats-review6, B-10 R6-07) the numbers with every digit of their value (exprIn): the probability 0.9999999999999 shown was
  // normdistinv(1, 0, 1) with 12 digits
  // ((2.2.0, D-060【３】) P and x as the decimals typed (statPlain, the engine's form): every digit, not the shortest decimal of the
  // JavaScript number (exprIn: 0.1234567890123456789 was 0.12345678901234568); x a whole number of the range of a discrete distribution
  // as its digits
  function distExpr(k, P, what, x) {
    const E = (t) => String(t).replace(/^-/, '−');
    const args = k === 'norm' ? [E(P.mu), E(P.sd)] : k === 'binom' ? [E(P.n), E(P.p)] : k === 'pois' ? [E(P.lam)] : [E(P.df)];
    // ((feature/next-31) the engine's chisqdist takes whole degrees of freedom only; 7.5 had no answer: by the incomplete gamma function, and the quantile here, chisqQuantile)
    if (k === 'chisq' && !Number.isInteger(Number(P.df))) { // num-ok: index (is it whole?)
      const h = `(${E(P.df)} / 2)`, X = E(x);
      return what === 'cdf' ? `(1 − igamma(${h}, ${X} / 2) / gamma(${h}))` : what === 'pdf' ? `(${X})^(${h} − 1) × e^(−(${X}) / 2) / (2^${h} × gamma(${h}))` : null;
    }
    const f = { norm: 'normdist', binom: 'binomdist', pois: 'poisson', t: 'tdist', chisq: 'chisqdist' }[k];
    if (what === 'cdf') return f + '(' + [E(x)].concat(args, ['1']).join(', ') + ')';
    if (what === 'pdf') return f + '(' + [E(x)].concat(args).join(', ') + ')';
    const inv = { norm: 'normdistinv', t: 'tdistinv', chisq: 'chisqdistinv' }[k];
    return inv ? inv + '(' + [E(x)].concat(args).join(', ') + ')' : null;
  }
  // the x with P(X ≤ x) = q of χ² for any degrees of freedom: the incomplete gamma function by its series, or beyond the middle by its continued fraction (the part above x, compared with 1 − q); halved in ln x
  function chisqQuantile(df, q) {
    const a = df / 2, front = (y) => Math.exp(a * Math.log(y) - y - statLgamma(a));
    const below = (y) => {
      if (y < a + 1) { let t = 1 / a, sum = t; for (let n = 1; n < 1e5 && t > sum * 1e-17; n++) sum += t *= y / (a + n); return front(y) * sum < q; }
      let b = y + 1 - a, c = 1e300, d = 1 / b, h = d;
      for (let i = 1; i < 1e5; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b); c = b + an / c; h *= d * c; if (Math.abs(d * c - 1) < 1e-16) break; }
      return front(y) * h > 1 - q;
    };
    let lo = (Math.log(q) + statLgamma(a + 1)) / a - 1, hi = Math.log(a + 40 * Math.sqrt(a) + 800); // (P(y) ≤ y^a / Γ(a + 1))
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (below(Math.exp(m))) lo = m; else hi = m; }
    return 2 * Math.exp((lo + hi) / 2);
  }
  // the smallest whole k with P(X ≤ k) ≥ q (binomial, Poisson), summed here
  // ((2.1.0, fix/stats-numbers, B-10 R4-02) The probabilities are worked out from the mode outwards by their ratios (relative to the
  // mode's), the part left of k summed from its small end and the part right of k from its small end, each with Neumaier's compensated
  // sum; q is compared with the left part, or 1 − q (exact for q > ½) with the right part. A tie within the rounding is settled exactly
  // with whole numbers (BigInt) when p is a short decimal and n not too large, and for p = ½, q = ½ and n odd by the symmetry. p = 0
  // and p = 1 are on their own. Until then the terms were summed from 0 and compared with q − 10⁻¹²: n = 100, p = ½, q = 10⁻¹³ gave 0
  // (15), n = 1, p = 1, q = 10⁻¹³ gave 0 (1), n = 10001, p = q = ½ gave 5001 (5000), n = 10000, p = ½, q = 0.999999999999 gave 10000
  // (5352: the sum never reached q, and the largest k was the answer)
  function distDiscreteQuantile(k, P, q) {
    if (!(q > 0)) return 0;
    if (k === 'binom' && P.p === 0) return 0;
    if (k === 'binom' && P.p === 1) return P.n;
    if (k === 'binom' && P.p === 0.5 && q === 0.5 && P.n % 2 === 1) return (P.n - 1) / 2; // (P(X ≤ (n − 1)/2) = ½ exactly)
    const binom = k === 'binom', top = binom ? P.n : Infinity;
    const mode = binom ? Math.min(P.n, Math.floor((P.n + 1) * P.p)) : Math.floor(P.lam);
    const up = (i) => (binom ? (P.n - i) / (i + 1) * (P.p / (1 - P.p)) : P.lam / (i + 1)); // w(i + 1) / w(i)
    // the weights w(i) / w(mode), from the mode down to 0 and up to the top, until they are 0 as numbers
    const left = [], right = [];
    for (let i = mode, w = 1; i >= 0 && w > 0; i--) { left.push(w); if (i > 0) w /= up(i - 1); }
    for (let i = mode + 1, w = up(mode); i <= top && w > 0; i++) { right.push(w); w *= up(i); }
    const lo = mode - left.length + 1; // (the smallest i with a weight)
    const ws = left.slice().reverse().concat(right); // w(lo), w(lo + 1) … in order
    const sum = (a) => { let t = 0, c = 0; for (const x of a) { const y = t + x; c += Math.abs(t) >= Math.abs(x) ? (t - y) + x : (x - y) + t; t = y; } return t + c; };
    const W = sum(ws.slice().sort((a, b) => a - b));
    let at = -1, tie = false;
    if (q <= 0.5) {
      // P(X ≤ k) ≥ q: the left part, summed from the small end
      let t = 0, c = 0, prev = -Infinity;
      const need = q * W, tol = 1e-12 * W;
      for (let j = 0; j < ws.length; j++) {
        const x = ws[j], y = t + x; c += Math.abs(t) >= Math.abs(x) ? (t - y) + x : (x - y) + t; t = y;
        const L = t + c;
        if (L >= need) { at = lo + j; tie = Math.abs(L - need) <= tol || Math.abs(prev - need) <= tol; break; }
        prev = L;
      }
    } else {
      // P(X > k) ≤ 1 − q: the right part, summed from its small end (the far right) towards the mode
      const r = 1 - q, n = ws.length, tail = new Array(n + 1).fill(0);
      let t = 0, c = 0;
      for (let j = n - 1; j >= 0; j--) { const x = ws[j], y = t + x; c += Math.abs(t) >= Math.abs(x) ? (t - y) + x : (x - y) + t; t = y; tail[j] = t + c; }
      const tol = 1e-12 * W;
      for (let j = 0; j < n; j++) if (tail[j + 1] <= r * W) { at = lo + j; tie = Math.abs(tail[j + 1] - r * W) <= tol || Math.abs(tail[j] - r * W) <= tol; break; }
      if (at < 0) at = lo + n - 1;
    }
    if (at < 0) at = binom ? P.n : lo + ws.length - 1;
    // a tie: P(X ≤ at) and q worked out exactly (binomial, p and q short decimals, n × the digits of p ≤ 40,000), as P(X ≤ at − 1) too
    if (tie && binom) { if (binomExactAtLeast(P.n, P.p, q, at - 1) === true) at--; else if (binomExactAtLeast(P.n, P.p, q, at) === false) at++; }
    return at;
  }
  // ((2.1.0, B-10 R4-02) P(X ≤ k) ≥ q for the binomial, exactly with whole numbers: true, false, or null (p or q not a short decimal, or
  // too many digits to work out quickly)
  function binomExactAtLeast(n, p, q, k) {
    if (k < 0) return false;
    if (k >= n) return true;
    // (a number as its shortest decimal, 0.1875 or 3.0517578125e-5: a / 10^d)
    const dec = (v) => {
      // ((2.2.0, fix/hp200k-freeze) one way to read the digits: (\d*)\.?(\d*) split a run of digits in every way before it failed)
      const m = /^(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/.exec(String(v));
      if (!m) return null;
      if (m[2] === undefined) m[2] = '';
      const d = m[2].length - Number(m[3] || 0), digits = (m[1] + m[2]).replace(/^0+(?=\d)/, '') || '0';
      return d >= 0 ? { a: BigInt(digits), d } : { a: BigInt(digits) * 10n ** BigInt(-d), d: 0 };
    };
    const P1 = dec(p), Q1 = dec(q);
    if (!P1 || !Q1 || n * Math.max(1, P1.d) > 40000 || Q1.d > 40) return null;
    const D = 10n ** BigInt(P1.d), a = P1.a, b = D - a, N = BigInt(n), K = BigInt(k), QD = 10n ** BigInt(Q1.d);
    // the terms C(n, i) aⁱ bⁿ⁻ⁱ one after the other, exact: T_{i+1} = T_i (n − i) a / ((i + 1) b), T_{i−1} = T_i i b / ((n − i + 1) a)
    if (2 * k <= n) {
      // Σ_{i ≤ k} against q Dⁿ
      let T = b ** N, S = 0n;
      for (let i = 0n; i <= K; i++) { S += T; T = T * (N - i) * a / ((i + 1n) * b); }
      return S * QD >= Q1.a * D ** N;
    }
    // Σ_{i > k} against (1 − q) Dⁿ (fewer terms)
    let T = a ** N, S = 0n;
    for (let i = N; i > K; i--) { S += T; T = T * i * b / ((N - i + 1n) * a); }
    return S * QD <= (QD - Q1.a) * D ** N;
  }
  // a chart drawn on a canvas in the panels: the theme's colours, the size of the box, the device's pixels
  function chartCanvas(box, h, label) {
    let c = box.querySelector('canvas.st-chart');
    if (!c) { c = el('canvas', { class: 'st-chart', role: 'img' }); box.prepend(c); }
    c.setAttribute('aria-label', label);
    const W = Math.max(200, box.clientWidth || 320), dpr = window.devicePixelRatio || 1;
    c.style.height = h + 'px';
    c.width = Math.round(W * dpr); c.height = Math.round(h * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(document.documentElement), col = (n, d) => cs.getPropertyValue(n).trim() || d;
    const C = { bg: col('--plot-bg', '#fff'), line: col('--line', '#ccd'), text: col('--muted', '#667'), accent: col('--accent', '#2563eb'), fill: col('--accent', '#2563eb'), danger: col('--danger', '#c62828') };
    g.fillStyle = C.bg; g.fillRect(0, 0, W, h);
    g.font = '11px system-ui, sans-serif'; g.textBaseline = 'top';
    return { c, g, W, H: h, C };
  }
  // tick marks: about n nice numbers from lo to hi
  function niceTicks(lo, hi, n) {
    const span = hi - lo;
    if (!(span > 0)) return [lo];
    const raw = span / Math.max(1, n), p = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / p;
    const step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p, out = [];
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  }
  const tickNum = (v) => statNum(+v.toPrecision(6), 6);
  // a nice width for the bins of a histogram: 1, 2 or 5 × 10^k, the next larger or smaller. ((1.18.3) Named niceStep from 1.16.0 to
  // 1.18.2, like the function of the graphs' grids above, which this one replaced in the whole page (the later of two functions of one
  // name wins): the 2D graph had no grid lines or numbers on its axes, and the 3D box almost none)
  function binStep(w, dir) {
    if (!(w > 0)) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(w) + 1e-9)), r = w / p;
    const steps = [1, 2, 5, 10];
    if (!dir) return steps.find((s) => s >= r - 1e-9) * p;
    let i = steps.findIndex((s) => Math.abs(s - r) < 1e-6);
    if (i < 0) return binStep(w, 0);
    i += dir;
    return i < 0 ? 5 * p / 10 : i > 3 ? 2 * p * 10 : steps[i] * p;
  }
  // the short names of the curves (the buttons above the results); the curves that are QCalc Pro (PRO_GATES.stats_fit)
  const STAT_CURVE_SHORT = () => ({ linear: tr('t.line.ea9676 (straight)', 'Line', '直線'), quad: tr('t.degree-2.884e1d', 'Degree 2', '2 次'), cubic: tr('t.degree-3.45dd80', 'Degree 3', '3 次'), quartic: tr('t.degree-4.ffb8e4', 'Degree 4', '4 次'), exp: tr('t.exponential.345334 (curve)', 'Exponential', '指数'), power: tr('t.power.7548ab', 'Power', '累乗'), log: tr('t.log.8bf95e', 'Log', '対数') });
  const STAT_PRO_CURVES = ['cubic', 'quartic'];
  const fitLocked = () => PRO_GATES.stats_fit === 'pro' && !hasPro();
  // the statistics tool opened with a table of values (the next steps, the selected lines of the history; until 2.2.0 in 0420, the card
  // of what is new, where it was first used: moved here beside openStatsTool, as it was)
  // ((2.1.0, feature/stats-input-guard) the table there before kept as the table of before ("↶ Previous table" in the statistics)
  // ((2.2.0, fix/review7-stats-input, A15: ChatGPT's review of 12-21) a kept state of the statistics written in the number format of now,
  // once, its fmt with it (openStatsTool, and statsWith before new rows go in)
  const statsNow = (s) => { const now = nfKey(NF); if (typeof s.fmt === 'string' && s.fmt !== now) { const was = nfOf(s.fmt); if (was) statsTextsTo(s, was, NF); s.fmt = now; } return s; };
  // ((A15) the table kept in another number format first written in this one, then the rows sent, which are in this one (numbersTo of the
  // history, pasteChoice). Until then the rows went in beside the fmt of the table kept, and openStatsTool wrote them again from that
  // format too: 1.234 and 2.345 sent after the format became 1,5 were 1234 and 2345)
  // ((2.2.1 stage 4a, §2.2 of ChatGPT's plan of 12-21) the one way into the statistics from another place (the lines selected, a paste,
  // the table of values): o.rows are values in the engine's form ("1.234", "-5", "1.5E8"), written here, once, as cells of the table in
  // the number format of now (until then each of the three places wrote them, two with toDisplay and one with the text it copies)
  const statsWith = (o) => {
    if (o.rows) o = Object.assign({}, o, { rows: o.rows.map((r) => r.map(toDisplay)) });
    const s = statsNow(store.get('qalc.stats', null) || {}), was = { cols: s.cols, rows: s.rows };
    if (o.rows && statTableOk(was) && was.rows.some((r) => r.some((c) => c.trim()))) s.prev = was;
    store.persist('qalc.stats', Object.assign(s, o));
    openStatsTool();
  };
  // ((2.2.0, fix/review7-stats-input, A16, the owner's decision of 12-21 12:27) the values of one column worked out in decimals from the texts
  // typed (QalcCore.numbers: every digit), for when a number of JavaScript does not give a typed value back: what statOne gives, the sum,
  // the median, the quartiles and the extremes exact, the mean and the variances as quotients (n, d: rounded where they are shown, as
  // fmtDigitsDec rounds them), the standard deviations to 25 digits past their size (statSqrt), the modes counted on the decimals (two
  // values one number of JavaScript are two values). null when a text is not a decimal (past LIMITS)
  function statOneDec(ts) {
    const Q = QalcCore.numbers, ds = ts.map((t) => Q.parseDec(String(t).replace(/^(-?)\./, '$10.')));
    if (!ds.length || ds.some((d) => !d)) return null;
    const n = ds.length, N = Q.dec(BigInt(n), 0), add = Q.decAdd, mul = Q.decMul, cmp = Q.decCmp;
    const minus = (a, b) => add(a, mul(b, Q.dec(-1n, 0))), half = (a, b) => mul(add(a, b), Q.dec(5n, -1));
    const o = ds.map((d, i) => [d, i]).sort((a, b) => cmp(a[0], b[0]) || a[1] - b[1]).map((e) => e[0]);
    const med = (v) => (v.length % 2 ? v[(v.length - 1) / 2] : half(v[v.length / 2 - 1], v[v.length / 2]));
    let sum = Q.dec(0n, 0), sq = Q.dec(0n, 0);
    for (const d of ds) { sum = add(sum, d); sq = add(sq, mul(d, d)); }
    const m2n = minus(mul(N, sq), mul(sum, sum)); // (n times the sum of the squares of the differences from the mean)
    const h = Math.floor(n / 2), lower = o.slice(0, h), upper = o.slice(n - h), runs = [];
    let top = 0;
    for (let i = 0; i < n;) { let j = i; while (j < n && cmp(o[j], o[i]) === 0) j++; runs.push([o[i], j - i]); top = Math.max(top, j - i); i = j; }
    // (QUARTILE.INC: the place (n − 1) p, p a quarter, between two values: its part is 0, 1/4, 1/2 or 3/4)
    const inc = (p4) => { const at = (n - 1) * p4, lo = Math.floor(at / 4); return add(o[lo], mul(Q.dec(BigInt((at % 4) * 25), -2), minus(o[Math.min(lo + 1, n - 1)], o[lo]))); };
    const vp = { n: m2n, d: mul(N, N) }, vs = n > 1 ? { n: m2n, d: mul(N, Q.dec(BigInt(n - 1), 0)) } : null;
    return { n, sum, mean: { n: sum, d: N }, median: med(o), modes: top > 1 ? runs.filter((r) => r[1] === top).map((r) => r[0]) : [], top, vs, vp,
      sds: vs && statSqrt(vs), sdp: statSqrt(vp), q1: n > 1 ? med(lower) : null, q3: n > 1 ? med(upper) : null, min: o[0], max: o[n - 1],
      range: minus(o[n - 1], o[0]), iqr: n > 1 ? minus(med(upper), med(lower)) : null, inc1: inc(1), inc3: inc(3) };
  }
  // the square root of a quotient { n, d } of decimals (not below 0) as a decimal, cut 25 digits past its size (null past LIMITS): the whole
  // number √(n · 10^(2k) / d) by Newton's method on BigInt, from a power of two above it
  /** @param {{ n: { m: bigint, e: number }, d: { m: bigint, e: number } }} x */
  function statSqrt(x) {
    const size = (d) => (d.m < 0n ? -d.m : d.m).toString().length + d.e;
    if (x.n.m === 0n) return QalcCore.numbers.parseDec('0');
    const k = 25 + Math.max(0, Math.ceil((size(x.d) - size(x.n)) / 2) + 1), sh = x.n.e - x.d.e + 2 * k;
    let a = x.n.m, b = x.d.m;
    if (sh >= 0) a *= 10n ** BigInt(sh); else b *= 10n ** BigInt(-sh);
    if (b < 0n) { a = -a; b = -b; }
    const v = a / b;
    if (v <= 0n) return QalcCore.numbers.parseDec('0');
    let r = 1n << BigInt(Math.ceil(v.toString(2).length / 2));
    for (;;) { const y = (r + v / r) >> 1n; if (y >= r) break; r = y; }
    const t = r.toString().padStart(k + 1, '0');
    return QalcCore.numbers.parseDec(t.slice(0, t.length - k) + '.' + t.slice(t.length - k));
  }
  function openStatsTool() {
    const p = panel('stats', tr('t.statistics.2086b2', 'Statistics', '統計'), (p) => {
      const saved = store.get('qalc.stats', null) || {};
      // ((2.1.0, fix/stats-table-format, B-10 R6-01: ChatGPT's sixth review of 12-14) the table is kept with the number format it was typed
      // in (fmt): kept in another one, its texts are written again in this one first, read as the same values (statsTextsTo). Until then
      // they were read again: 1,234 and 2,345 (sum 3,579) were 1.234 and 2.345 (3.579) once a decimal comma was set. fmtAsk: a table kept
      // before its format was, with a cell read as two numbers in two formats (1,234): asked once (askBar)
      statsNow(saved);
      const ex0 = STAT_EX()[0];
      const D = { cols: saved.cols === 2 ? 2 : 1, rows: Array.isArray(saved.rows) && saved.rows.length ? saved.rows.slice(0, STAT_MAX) : ex0[2].map((r) => r.slice()), px: typeof saved.px === 'string' ? saved.px : '',
        // (1.16.0) the part shown (data or distributions), the curve chosen for two columns, the chart of one column and
        // the width of its bins ('' automatic), the distribution with its parameters, range and probability
        mode: saved.mode === 'dist' ? 'dist' : 'data', model: typeof saved.model === 'string' ? saved.model : 'linear', chart: saved.chart === 'box' ? 'box' : 'hist',
        bw: typeof saved.bw === 'string' ? saved.bw : '', dist: Object.assign({ k: 'norm', P: {}, at: {} }, saved.dist && typeof saved.dist === 'object' ? saved.dist : {}),
        // ((2.1.0, feature/stats-input-guard, B-10 I-01, I-02, R4-09) prev: the table before the last one put in whole (a file, a paste
        // from the first box, Clear, an example taken, values sent from the history), kept with it (qalc.stats); trying: an example
        // shown in place of your table, which stays saved as it was ({ i, label, mine })
        prev: statTableOk(saved.prev) ? { cols: saved.prev.cols, rows: saved.prev.rows.slice(0, STAT_MAX) } : null, trying: null, fmtAsk: !!saved.fmtAsk };
      const save = () => {
        const t = D.trying ? D.trying.mine : D; // (an example tried is not saved: your table, its columns, x to predict and curve stay)
        store.persist('qalc.stats', { cols: t.cols, rows: t.rows, px: t.px, mode: D.mode, model: t.model, chart: t.chart, bw: t.bw, dist: D.dist, prev: D.prev || undefined, fmt: nfKey(NF), fmtAsk: D.fmtAsk || undefined });
      };
      const snap = () => ({ cols: D.cols, rows: D.rows.map((r) => r.slice()) });
      // the table put in whole: the table of before kept first, and held in the storage (else nothing changes, said); Undo for a while,
      // and "↶ Previous table" (prevBtn) as long as there is one
      const replaceTable = (cols, rows, said) => {
        const before = snap(), prevWas = D.prev;
        D.prev = before; D.cols = cols; D.rows = rows;
        if (!quietly(() => { save(); return storeHeld('qalc.stats'); })) {
          D.prev = prevWas; D.cols = before.cols; D.rows = before.rows;
          quietly(save);
          setCols(D.cols);
          messageSheet(tr('t.nothing-was-changed-the.cdafda', 'Nothing was changed: the table could not be saved (the storage of QCalc is full)', '何も変えていません：表を保存できませんでした（QCalc の保存場所がいっぱいです）'), true);
          return false;
        }
        setCols(cols);
        toast.undo(said, 6000, { before, put: () => { if (D.prev === before) backToPrev(); } });
        return true;
      };
      const backToPrev = () => {
        if (D.trying) leaveExample();
        if (!D.prev) return;
        const p = D.prev;
        D.prev = snap(); D.cols = p.cols; D.rows = p.rows.map((r) => r.slice());
        save(); setCols(D.cols);
      };
      // ((I-01) an example: shown in place of your table, which stays as it was until "Use this example" (then it is the table of before)
      const tryBar = el('div', { class: 'stat-try', role: 'status', hidden: '' });
      const showTrying = () => {
        tryBar.textContent = '';
        tryBar.hidden = !D.trying;
        if (!D.trying) return;
        tryBar.append(el('div', { class: 'stat-try-t', text: trf('t.trying-the-example-your.5ef682', 'Trying the example “{0}”: your table is kept', '例「{0}」を試しています（自分の表はそのままです）', D.trying.label) }),
          el('div', { class: 'stat-try-b' },
            tapButton({ class: 'btn stat-try-back', text: tr('t.back-to-your-table.2cd395', 'Back to your table', '自分の表に戻る') }, () => leaveExample()),
            tapButton({ class: 'btn stat-try-use', text: tr('t.use-this-example.20d2d7', 'Use this example', 'この例から始める') }, () => useExample())));
      };
      // ((B-10 R6-01) the old table asked about once: "“1,234” is read as 1234: is that right?", and the readings of the other formats
      const askBar = el('div', { class: 'stat-ask', role: 'status', hidden: '' }); // (its own class: the example's bar is .stat-try)
      const showAsk = () => {
        askBar.textContent = '';
        const amb = D.fmtAsk && !D.trying ? statsAmbiguous(D) : null;
        if (D.fmtAsk && !D.trying && !amb) { D.fmtAsk = false; save(); }
        askBar.hidden = !amb;
        if (!amb) return;
        // ((2.2.1 stage 4a, K5) the values are decimals (statsAmbiguous): written with the decimal sign, two the same decimal shown once
        const Q = QalcCore.numbers, plain = (v) => Q.decText(Q.parseDec(v)).replace('-', '−').replace('.', NF.dec), vals = new Set();
        const opts = amb.other.filter(([, v]) => !vals.has(plain(v)) && vals.add(plain(v)));
        askBar.append(el('div', { class: 'stat-try-t', text: trf('t.this-table-was-kept-before.b20b6b', 'This table was kept before its number format was kept with it. “{0}” is read as {1}: is that right?', 'この表は、数の書き方を一緒に保存する前のものです。「{0}」を {1} と読んでいます。これで正しいですか？', amb.cell, plain(amb.as)) }),
          el('div', { class: 'stat-try-b' },
            tapButton({ class: 'btn stat-ask-yes', text: tr('t.yes-it-is-right.11ca08', 'Yes, it is right', 'はい、正しい') }, () => { D.fmtAsk = false; save(); showAsk(); }),
            ...opts.map(([f, v]) => tapButton({ class: 'btn stat-ask-no', text: f.dec === ',' ? trf('t.no-typed-with-a-decimal.764ce9', 'No: {0} (typed with a decimal comma)', 'いいえ：{0}（小数点がコンマの書き方で入力）', plain(v)) : trf('t.no-typed-with-a-decimal.ba19c6', 'No: {0} (typed with a decimal point)', 'いいえ：{0}（小数点がピリオドの書き方で入力）', plain(v)) },
              () => { statsTextsTo(D, f, NF); D.fmtAsk = false; pxIn.value = D.px; save(); showAsk(); setCols(D.cols); }))));
      };
      const tryExample = (i) => {
        const [label, cols, rows] = STAT_EX()[i];
        if (!D.trying) D.trying = { mine: { cols: D.cols, rows: D.rows, px: D.px, model: D.model, chart: D.chart, bw: D.bw } };
        D.trying.i = i; D.trying.label = label;
        D.cols = cols; D.rows = rows.map((r) => r.slice());
        setCols(cols); showTrying();
      };
      const leaveExample = () => {
        if (!D.trying) return;
        const m = D.trying.mine;
        D.trying = null;
        Object.assign(D, m);
        pxIn.value = D.px;
        setCols(D.cols); showTrying();
      };
      const useExample = () => {
        if (!D.trying) return;
        const m = D.trying.mine, ex = snap();
        D.trying = null;
        D.cols = m.cols; D.rows = m.rows;
        showTrying();
        replaceTable(ex.cols, ex.rows, tr('t.the-example-is-now-your.ce0bff', 'The example is now your table', '例を自分の表にしました'));
      };
      const chips = el('div', { class: 'rev-ex tool-chips' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
        ...STAT_EX().map(([label], i) => tapButton({ class: 'area-chip', text: label }, () => tryExample(i))));
      const b1 = tapButton({ text: tr('t.1-column.5c052c', '1 column', '1 列') }, () => setCols(1)), b2 = tapButton({ text: tr('t.2-columns-x-and-y.0dea9d', '2 columns (x and y)', '2 列（x と y）') }, () => setCols(2));
      const seg = el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.columns.cf723c', 'Columns', '列の数') }, b1, b2);
      const table = el('div', { class: 'sec-table stat-table', role: 'table', 'aria-label': tr('t.data.e5e429', 'Data', 'データ') });
      const tools = el('div', { class: 'sec-tools' });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const outs = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      const more = el('details', { class: 'sec-more stat-more' }, el('summary', { text: tr('t.more.41296f', 'More ▾', '詳しく ▾') }));
      const moreOut = el('div', { class: 'geo-out tool-out' });
      more.append(moreOut);
      const pxIn = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', value: D.px, placeholder: tr('t.e-g-185.f1df53', 'e.g. 185', '例：185'), 'aria-label': tr('t.x-for-the-predicted-value.5f2ad6', 'x for the predicted value', '予測する x') });
      const pxRow = el('label', { class: 'geo-size stat-px' }, el('span', { class: 'geo-lbl', text: tr('t.predict-at-x.d82675', 'Predict at x =', '予測：x =') }), pxIn);
      const graph = tapButton({ class: 'btn geo-graph', text: tr('t.show-in-a-graph.9bddf6', '📈 Show in a graph', '📈 グラフで見る') }, () => showGraph());
      const hint = el('div', { class: 'form-hint stat-hint' });
      // (1.16.0) a column read from a CSV file (free), the table saved as a CSV file (QCalc Pro, as the other tables)
      const csvRead = tapButton({ class: 'btn', text: tr('t.read-a-csv-file.043341', 'Import a CSV file', 'CSV を読み込む') }, () => { statImport = (text, name) => { leaveExample(); return takeCsv(text, name); }; clearHistImport(); openImportFile(); });
      const csvSave = tapButton({ class: 'btn', text: tr('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存') + (PRO_GATES.tables === 'pro' && !hasPro() ? '  ⭐ Pro' : '') }, () => {
        const rows = D.rows.filter((r) => String(r[0] || '').trim() || String(r[1] || '').trim()).map((r) => r.slice(0, D.cols).map((c) => String(c || '').trim()));
        // ((2.1.0, B-10 R6-02, J6-03) the cells from their values, read back before saving
        // ((2.2.0, fix/codec-tools-rules) by the form STATS_CSV (QalcCore.codec.saveChecked): the file read back as "Read a CSV file" reads
        // it, and each value compared as the decimal it is; the row and the column said are those of the table (the heading is row 0)
        const head = D.cols === 2 ? ['x', 'y'] : [tr('t.values.b1564f', 'Values', '値')];
        const got = QalcCore.codec.saveChecked(STATS_CSV, { head, rows, sep: settingsNow().nf.dec === ',' ? ';' : ',' });
        if (!got.ok) { const at = csvAt([head].concat(rows), got.at); messageSheet(trf('t.not-saved-the-value-in-row.7842ce', 'Not saved: the value in row {0}, column {1} would not be read back as it is. Type it again and save again', '保存しませんでした：{0} 行目・{1} 列目の値が、そのまま読み戻せません。入力し直してから保存してください', Math.max(at[0] - 1, 1), at[1])); return; }
        saveTableCsv({ title: tr('t.statistics.2086b2', 'Statistics', '統計'), name: 'statistics', head, rows, text: got.text });
      });
      const csvRow = el('div', { class: 'tool-tbl-btns stat-csv' }, csvRead, csvSave);
      // two columns: the curve (the line is free; the others are QCalc Pro: PRO_GATES.stats_fit)
      const modelRow = el('div', { class: 'seg mini stat-models', role: 'group', 'aria-label': tr('t.curve.916f09', 'Curve', '曲線') });
      // one column: the histogram or the box plot
      const cHist = tapButton({ text: tr('t.histogram.f16459', 'Histogram', 'ヒストグラム') }, () => { D.chart = 'hist'; save(); run(); });
      const cBox = tapButton({ text: tr('t.box-plot.cf1e2c', 'Box plot', '箱ひげ図') }, () => { D.chart = 'box'; save(); run(); });
      const bwIn = el('input', { 'data-bk': 'pos', inputmode: 'decimal', autocapitalize: 'off', spellcheck: 'false', class: 'stat-bw', 'aria-label': tr('t.width-of-the-bins.a33655', 'Width of the bins', '階級の幅') });
      const bwMinus = tapButton({ class: 'btn stat-bw-btn', text: '−', 'aria-label': tr('t.narrower-bins.8fd681', 'Narrower bins', '階級の幅を狭く') }, () => stepBins(-1));
      const bwPlus = tapButton({ class: 'btn stat-bw-btn', text: '+', 'aria-label': tr('t.wider-bins.41282f', 'Wider bins', '階級の幅を広く') }, () => stepBins(1));
      const bwAuto = tapButton({ class: 'btn stat-bw-btn', text: tr('t.auto.c614ba', 'Auto', '自動') }, () => { D.bw = ''; save(); run(); });
      bwIn.addEventListener('change', () => { const v = statVal(bwIn.value); if (v > 0) { D.bw = String(v); save(); run(); } else bwIn.setAttribute('aria-invalid', 'true'); });
      const bwRow = el('label', { class: 'geo-size stat-bwrow' }, el('span', { class: 'geo-lbl', text: tr('t.width-of-the-bins.a33655', 'Width of the bins', '階級の幅') }), bwIn, bwMinus, bwPlus, bwAuto);
      const chartCap = el('div', { class: 'form-hint stat-cap' });
      const chartShare = tapButton({ class: 'btn', text: tr('t.share-the-picture.c98b28', 'Share the picture', '画像で共有') }, () => { const c = chartArea.querySelector('canvas'); if (c) shareData(graphPng(c, chartCap.textContent, shareFull()), 'image/png', 'QCalc'); });
      const chartArea = el('div', { class: 'stat-chart' });
      const chartBox = el('div', { class: 'stat-charts' }, el('div', { class: 'seg mini', role: 'group', 'aria-label': tr('t.chart.66c773', 'Chart', 'グラフ') }, cHist, cBox), chartArea, bwRow, chartCap, chartShare);
      let binNow = 0;
      const stepBins = (dir) => { const w = binStep(binNow || 1, dir); if (w > 0) { D.bw = String(+w.toPrecision(6)); save(); run(); } };
      // a value box: on paste of several values (tabs, commas, lines) the table becomes the pasted one from there
      // (D-275: one column of values flows in as many as fit its longest value; only when a box is left, so that none moves under the finger)
      const widthNow = () => table.style.setProperty('--most', String(Math.min(40, Math.max(0, ...D.rows.map((x) => String(x[0] || '').length)))));
      const cell = (r, c) => {
        const inp = el('input', { 'data-bk': 'cell', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', value: (D.rows[r] || [])[c] || '',
          placeholder: D.cols === 1 ? tr('t.value.f32b67', 'value', '値') : c ? 'y' : 'x', 'aria-label': D.cols === 1 ? trf('t.value-row.9240fa', 'Value, row {0}', '{0} 行目の値', r + 1) : trf('t.row.56c521', '{0}, row {1}', '{1} 行目の {0}', c ? 'y' : 'x', r + 1), 'data-cell': r + ',' + c });
        inp.addEventListener('input', () => { while (D.rows[r].length <= c) D.rows[r].push(''); D.rows[r][c] = inp.value; inp.removeAttribute('aria-invalid'); save(); run(); });
        inp.addEventListener('change', widthNow);
        inp.addEventListener('paste', async (e) => { // await-ok(2): the table the user pasted, after the sheet
          const t = (e.clipboardData || window.clipboardData).getData('text');
          if (!tableIn.fits(t)) return;
          e.preventDefault();
          // ((WA-2) into the first box, the whole table: an empty row says nothing. Beside values that stay, it keeps its place)
          const whole = r === 0 && c === 0, lines = (whole ? t.replace(/\r/g, '').split('\n') : tableIn.rowsOf(t)).map((l, i) => ({ l, at: i + 1 })).filter((x) => !whole || x.l.trim() !== '');
          const T = await tableIn.lines(lines.map((x) => x.l), false);
          if (!T) return;
          const cells = T.rows;
          if (cells.length === 1 && cells[0].length === 1) { inp.value = cells[0][0]; inp.dispatchEvent(new Event('input')); if (T.said) toast(T.said, 3500); return; }
          const wide = Math.max(...cells.map((x) => x.length));
          // ((2.1.0, feature/stats-input-guard, B-10 R4-09, I-02) from the first box: the table in place of yours (the table of before
          // kept); else from this row and column on. The rows that would not all go in (2,000 at most), a row left out (empty or not a
          // number) or a first row taken as headings: shown and confirmed first (readSheet); else pasted at once, with Undo
          const cols = whole ? (wide >= 2 ? 2 : 1) : D.cols, n = Math.min(wide, cols - c), room = STAT_MAX - r;
          const fixed = n === 2 ? [0, 1] : [0], isNum = (x) => !whole && !x || isFinite(statVal(x));
          const headGuess = cells.length > 1 && fixed.some((k) => cells[0][k] && !isNum(cells[0][k]));
          const body = headGuess ? cells.slice(1) : cells;
          const clean = !headGuess && body.length <= room && body.every((v) => fixed.every((k) => isNum(v[k] || '')));
          const only = wide > 2 ? tr('t.only-the-first-two-columns.9f7ef7', 'Only the first two columns are used', '最初の 2 列だけを使います') : ''; // (SCREENS 14: beside the button that pastes, or with what was pasted; on its own "Pasted 3 rows" came over it at once)
          const vals = clean ? body.map((v) => fixed.map((k) => v[k])) : await readSheet({ title: tr('t.paste-into-the-table.5e221c', 'Paste into the table', '表に貼り付ける'), verb: 'paste', only, rows: cells, place: lines.map((x) => x.at), cols: n, room, fixed });
          if (!vals || !vals.length) return;
          const rowsNew = whole ? [] : D.rows.map((x) => x.slice());
          vals.forEach((v, i) => { while (rowsNew.length <= r + i) rowsNew.push(['', '']); v.slice(0, n).forEach((x, j) => { rowsNew[r + i][c + j] = x; }); });
          if (D.trying) { D.cols = cols; D.rows = rowsNew; setCols(cols); return; } // (into the example tried: not saved)
          replaceTable(cols, rowsNew, trf('t.pasted-rows.66e0c0', 'Pasted {0} rows', '{0} 行を貼り付けました', vals.length) + (T.said ? ' · ' + T.said : '') + (only ? ' · ' + only : ''));
        });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); inp.blur(); } });
        return inp;
      };
      const btn = (text, label, f) => tapButton({ class: 'btn sec-btn', text, 'aria-label': label }, () => { f(); save(); build(); run(); });
      const build = () => {
        table.textContent = ''; tools.textContent = ''; widthNow();
        table.classList.toggle('sec-2', D.cols === 2);
        if (D.cols === 2) table.append(el('div', { class: 'sec-h', role: 'columnheader', text: 'x' }), el('div', { class: 'sec-h', role: 'columnheader', text: 'y' }));
        else table.append(el('div', { class: 'sec-h', role: 'columnheader', text: tr('t.values.b1564f', 'Values', '値') }));
        D.rows.forEach((row, r) => { for (let c = 0; c < D.cols; c++) table.append(cell(r, c)); });
        tools.append(...[btn(tr('t.row.8fc568', '+ Row', '+ 行'), tr('t.add-a-row.e00e3f', 'Add a row', '行を追加'), () => { if (D.rows.length < STAT_MAX) D.rows.push(['', '']); }),
          btn(tr('t.row.9bac89', '− Row', '− 行'), tr('t.delete-the-last-row.eb328c', 'Delete the last row', '最後の行を削除'), () => { if (D.rows.length > 1) D.rows.pop(); }),
          D.trying ? btn(tr('t.clear.719ea3', 'Clear', 'すべて消す'), tr('t.clear-the-table.de65dd', 'Clear the table', '表をすべて消す'), () => { D.rows = [['', ''], ['', ''], ['', '']]; })
            // ((2.1.0, B-10 I-02) Clear keeps the table of before (Undo, "↶ Previous table")
            : tapButton({ class: 'btn sec-btn', text: tr('t.clear.719ea3', 'Clear', 'すべて消す'), 'aria-label': tr('t.clear-the-table.de65dd', 'Clear the table', '表をすべて消す') }, () => replaceTable(D.cols, [['', ''], ['', ''], ['', '']], tr('t.table-cleared.0b33b1', 'Table cleared', '表を消しました'))),
          D.prev && !D.trying ? tapButton({ class: 'btn sec-btn stat-prev', text: tr('t.previous-table.35cb8a', '↶ Previous table', '↶ 前の表'), 'aria-label': trf('t.previous-table-rows.1dc267', 'Previous table ({0} rows)', '前の表（{0} 行）', D.prev.rows.length) }, () => backToPrev()) : null].filter(Boolean));
      };
      const setCols = (n) => {
        D.cols = n;
        for (const [b, k] of [[b1, 1], [b2, 2]]) { b.classList.toggle('on', n === k); b.setAttribute('aria-pressed', String(n === k)); }
        pxRow.hidden = n !== 2; graph.hidden = n !== 2;
        save(); build(); run();
      };
      pxIn.addEventListener('input', () => { D.px = pxIn.value; pxIn.removeAttribute('aria-invalid'); save(); run(); });
      // a result row: a tap offers the three actions with the engine's expression
      // ((2.1.0, feature/rounded-values, B-10 I-04) the numbers shown by the last run, with their values before rounding (shownBefore)
      let seen = null;
      // ((2.1.0, fix/fit-formula, B-10 R6-05: ChatGPT's sixth review of 12-14) main 'formula': the main row of the line or curve of the
      // regression ("y = 2x", its expression 2x): kept in the history, the line keeps its kind and its right side for #n ((2x) + 1); it kept
      // the answer "y = 2x", and #n gave the engine y (another value once a variable y is made)
      const row = (box, name, small, shown, expr, main) => {
        const how = {}, val = el('span', { class: 'geo-val', text: shown }), full = shownBefore(shown, seen, how);
        const value = main === 'formula' && expr ? { input: expr, formula: true } : { ask: expr, near: true };
        const node = tapButton({ class: 'geo-row' + (main ? ' tool-main' : '') }, () => { if (expr) resultSheet({ title: name, expr, shown: shown.replace(/^(?![=≈])/, '= '), value, full, js: how.js }); else if (shown) valueSheet(name, shown, undefined, { full, js: how.js }); }); // ((1.18.1) without an expression: its value to copy)
        node.append(el('span', { class: 'geo-name' }, name, small ? el('small', { text: small }) : ''), val);
        box.append(node);
        if (window.QalcDev && window.QalcDev.rows) window.QalcDev.rows.push({ tool: 'stats', name, value: shown, expr }); // ((2.2.0) the test server only: tests/ui/test-exprrows220.js
        return node;
      };
      // ((2.1.0, feature/stats-two-values, B-10 R4-01, I-03) a row of two values (the quartiles, the smallest and the largest, the variances,
      // QUARTILE.INC, the means of x and y): each value a button of its own with its own expression; tapped, that value alone goes into the
      // field, the history or the clipboard, and "Copy both values" copies the two. Until then the row was one button with the first value's
      // expression and both values as its answer: kept in the history, min([2, 4, 6, 8]) = 2 / 8, and #n of it was (2 / 8) + 1 = 1.25.
      // a, b: [label, shown, expr]
      const row2 = (box, name, small, a, b) => {
        const both = a[1] + ' / ' + b[1];
        const part = (p) => {
          const how = {}, full = shownBefore(p[1], seen, how);
          const btn = tapButton({ class: 'stat-v2', 'aria-label': name + ', ' + p[0] + ': ' + p[1] }, () => { if (p[2]) resultSheet({ title: name + ' — ' + p[0], expr: p[2], shown: '= ' + p[1], both, value: { ask: p[2], near: true }, full, js: how.js }); else valueSheet(name, p[1], undefined, { full, js: how.js }); });
          btn.append(el('small', { text: p[0] }), el('span', { text: p[1] }));
          if (window.QalcDev && window.QalcDev.rows) window.QalcDev.rows.push({ tool: 'stats', name: name + ' ' + p[0], value: p[1], expr: p[2] }); // ((2.2.0) the test server only
          return btn;
        };
        const node = el('div', { class: 'geo-row stat-row2' }, el('span', { class: 'geo-name' }, name, small ? el('small', { text: small }) : ''),
          el('span', { class: 'geo-val stat-v2s' + (both.length > 22 ? ' far' : '') }, part(a), el('span', { class: 'stat-v2-sep', 'aria-hidden': 'true', text: '/' }), part(b)));
        box.append(node);
        return node;
      };
      const inputAt = (r, c) => table.querySelectorAll('input')[r * D.cols + c];
      const fail = (inp, text) => { if (inp) inp.setAttribute('aria-invalid', 'true'); msg.textContent = text; outs.textContent = ''; moreOut.textContent = ''; more.hidden = true; D.fit = null; };
      // ((2.1.0, fix/stats-review6, B-10 R6-07) a list of the values for the engine's expressions (the history, the field, the copy) with
      // every digit typed (statPlain: 1000000000001 and −1000000000000), not 12 significant digits (exprNum): total([1000000000000,
      // −1000000000000]) was 0 while the sum shown was 1. (plainOf, a value's text found by its number, until A16 below)
      const list = (vs) => '[' + vs.map(plainNum).join(', ') + ']';
      // ((2.2.0, fix/review7-stats-input, A16: ChatGPT's review of 12-21, the owner's decision) the texts of the cells as typed (statPlain:
      // every digit), in the order of the table (tx, ty): the engine's expressions are made of them, and the halves of the quartiles are
      // sorted by those decimals (decOrder), the same values in the order typed. Until then each number found a text again by its number
      // of JavaScript (plainOf, the first cell with it): 9007199254740993 and 9007199254740992 are one number there, and the sum kept in the
      // history was total([9007199254740993, 9007199254740993]). near: a value typed that a number of JavaScript does not give back (the
      // results on the screen, worked out with those numbers, are then shown with ≈). A value given as a number (not from a cell): its digits
      let tx = [], ty = [], near = false;
      const plainNum = (v) => String(v).replace(/^-/, '−');
      const decOf = (t) => QalcCore.numbers.parseDec(String(t).replace(/^(-?)\./, '$10.'));
      // (vs: the numbers of the same values, for a text past what a decimal can hold, 1e-2000000)
      const decOrder = (ts, vs) => ts.map((t, i) => [t, i, decOf(t), vs[i]]).sort((a, b) => (a[2] && b[2] ? QalcCore.numbers.decCmp(a[2], b[2]) : a[3] - b[3]) || a[1] - b[1]).map((e) => e[0]);
      const halves = (ts, vs) => { const o = decOrder(ts, vs), h = Math.floor(o.length / 2); return { lower: o.slice(0, h), upper: o.slice(o.length - h) }; };
      const lost = (t, v) => { const d = decOf(t), e = decOf(String(v)); return !d || !e || QalcCore.numbers.decCmp(d, e) !== 0; };
      const nearly = (t) => (near && /\d/.test(t) ? '≈ ' + t : t);
      // ((A16, 12-21 12:27) two different values typed in a column that are one number of JavaScript (9007199254740993 and …992)
      const clashed = (ts, vs) => { const m = new Map(); return ts.some((t, i) => { const d = decOf(t), e = m.get(vs[i]); if (e === undefined) { m.set(vs[i], d); return false; } return !d || !e || QalcCore.numbers.decCmp(d, e) !== 0; }); };
      const run = () => {
        tx = []; ty = []; near = false;
        seen = digitsMark();
        msg.textContent = ''; outs.textContent = ''; moreOut.textContent = ''; more.hidden = false; D.fit = null;
        chartBox.hidden = true; modelRow.hidden = true; modelRow.textContent = '';
        const xs = [], ys = [];
        let dx = 0, dy = 0; // the decimals of the data (feature/screen-digits)
        for (let r = 0; r < D.rows.length; r++) {
          const a = String(D.rows[r][0] || '').trim(), b = D.cols === 2 ? String(D.rows[r][1] || '').trim() : '';
          if (!a && !b) continue;
          if (D.cols === 2 && (!a || !b)) return fail(inputAt(r, a ? 1 : 0), trf('t.row-enter-both-x-and-y-or.3f13c9', 'Row {0}: enter both x and y (or clear the row)', '{0} 行目：x と y の両方を入れてください（使わない行は空にします）', r + 1));
          const va = statVal(a);
          if (!isFinite(va)) return fail(inputAt(r, 0), trf('t.row-enter-a-number-such-as.43bd77', 'Row {0}: enter a number, such as 12.5', '{0} 行目：数を入れてください（例：12.5）', r + 1).replace('12.5', toDisplay('12.5')));
          // ((B-10 R6-01) the decimals of a value as it is read (statPlain): 1.234 with a decimal comma is 1234, no decimals (it was 3: the
          // sum of 1.234 and 2.345 shown 3.579,000)
          xs.push(va); dx = Math.max(dx, decimalsOf(statPlain(a) || a)); tx.push(statPlain(a) || String(va)); near = near || lost(tx[tx.length - 1], va);
          if (D.cols === 2) {
            const vb = statVal(b);
            if (!isFinite(vb)) return fail(inputAt(r, 1), trf('t.row-enter-a-number-such-as.43bd77', 'Row {0}: enter a number, such as 12.5', '{0} 行目：数を入れてください（例：12.5）', r + 1).replace('12.5', toDisplay('12.5')));
            ys.push(vb); dy = Math.max(dy, decimalsOf(statPlain(b) || b)); ty.push(statPlain(b) || String(vb)); near = near || lost(ty[ty.length - 1], vb);
          }
        }
        if (!xs.length) return fail(null, tr('t.enter-the-values-in-the.6ae8d2', 'Enter the values in the table, one in each row (or paste them)', '表に値を 1 行に 1 つずつ入れてください（貼り付けもできます）'));
        // the digits (recommended): the mean, the median, the quartiles and the standard deviations with 2 decimals
        // more than the data (the zeros kept, so that they line up), the smallest, the largest and the sum as the
        // data, r and R² with 4 decimals
        // ((2.1.0, fix/stats-numbers, B-10 R4-03) with the recommended digits, a value that is not 0 is never shown as 0: with its
        // significant digits and × 10^ (as statNum), not rounded away silently; digits chosen in ⋯ as they are)
        const chosenD = !!digitsRule('stats', { m: 'dec', n: 2 }).chosen;
        const nz = (v, t) => nearly(!chosenD && isFinite(v) && v !== 0 && !/[1-9]/.test(t) ? statNum(v) : t);
        const A = (v, d) => nz(v, fmtDigits('stats', v, { m: 'dec', n: (d === undefined ? dx : d) + 2, zeros: true }));
        const Bd = (v, d) => nz(v, fmtDigits('stats', v, { m: 'dec', n: d === undefined ? dx : d, zeros: true }));
        // ((feature/next-31) a variance has twice the decimals of its data: that of 5.7 × 10⁻⁸ … 8.7 × 10⁻⁷ was 0.0000000000001. With fewer than 3 digits of its own left, 4 significant digits)
        const Va = (v, t) => (!chosenD && isFinite(v) && v !== 0 && t.replace(/[^1-9\d]|^[^1-9]*/g, '').length < 3 && !/^[^\d]*[1-9]/.test(t) ? nearly(statNum(v, 4)) : t);
        const R4 = (v) => nearly(fmtDigits('stats', v, { m: 'dec', n: 4, zeros: true }));
        if (D.cols === 1) {
          // (tx: as many as xs, or none when only the numbers are given)
          const T = tx.length === xs.length ? tx : xs, s = statOne(xs), H = halves(T, xs), L = list(T), dash = '—';
          // ((2.2.0, fix/review7-stats-input, A16, the owner's decision of 12-21 12:27) a value typed that a number of JavaScript does not give
          // back (near): every result worked out in decimals from the texts (statOneDec, shown by fmtDigits as decimals), the modes counted on them;
          // else with the numbers, as before. Until then the screen showed the numbers' results, marked ≈: 9007199254740993 and …992 had a
          // mode "2 times" and a standard deviation of 0.00 (it is 0.71)
          const x = near && tx.length === xs.length ? statOneDec(tx) : null;
          const Ax = (q) => (q ? fmtDigits('stats', q, { m: 'dec', n: dx + 2, zeros: true }, undefined, true) : dash), Bx = (q) => (q ? fmtDigits('stats', q, { m: 'dec', n: dx, zeros: true }, undefined, true) : dash);
          const v = x ? { n: x.n, mean: Ax(x.mean), sum: Bx(x.sum), median: Ax(x.median), modes: x.modes.map(Bx), top: x.top, sds: x.vs ? Ax(x.sds) : dash, sdp: Ax(x.sdp),
            q1: x.n > 1 ? Ax(x.q1) : dash, q3: x.n > 1 ? Ax(x.q3) : dash, min: Bx(x.min), max: Bx(x.max), range: Bx(x.range), iqr: x.n > 1 ? Ax(x.iqr) : dash, vs: x.vs ? Va(quotNum(x.vs), Ax(x.vs)) : dash, vp: Va(quotNum(x.vp), Ax(x.vp)), inc1: Ax(x.inc1), inc3: Ax(x.inc3) }
            : { n: s.n, mean: A(s.mean), sum: Bd(s.sum), median: A(s.median), modes: s.modes.map((m) => Bd(m)), top: s.top, sds: s.n > 1 ? A(Math.sqrt(s.vs)) : dash, sdp: A(Math.sqrt(s.vp)),
              q1: s.n > 1 ? A(s.q1) : dash, q3: s.n > 1 ? A(s.q3) : dash, min: Bd(s.min), max: Bd(s.max), range: Bd(s.max - s.min), iqr: s.n > 1 ? A(s.q3 - s.q1) : dash, vs: s.n > 1 ? Va(s.vs, A(s.vs)) : dash, vp: Va(s.vp, A(s.vp)), inc1: A(s.inc1), inc3: A(s.inc3) };
          row(outs, tr('t.mean.51cda5', 'Mean', '平均'), 'x̄', v.mean, 'mean(' + L + ')', true);
          row(outs, tr('t.count.66e129', 'Count', '個数'), 'n', String(v.n), String(v.n));
          row(outs, tr('t.sum.fc9ce1', 'Sum', '合計'), 'Σx', v.sum, 'total(' + L + ')');
          row(outs, tr('t.median.b887ba', 'Median', '中央値'), '', v.median, 'median(' + L + ')');
          const mo = row(outs, tr('t.mode.a7b93d', 'Mode', '最頻値'), v.modes.length ? trf('t.times.72f0ed', '{0} times', '{0} 回', v.top) : '', v.modes.length ? v.modes.join(', ') : tr('t.none-every-value-once.7daee8', 'none (every value once)', 'なし（どの値も 1 回）'), v.modes.length === 1 ? 'mode(' + L + ')' : '');
          if (!v.modes.length) mo.querySelector('.geo-val').classList.add('geo-val-text'); // (words, not a number)
          row(outs, tr('t.standard-deviation-sample.bcd0c3', 'Standard deviation (sample)', '標準偏差（標本）'), tr('t.s-divided-by-n-1.6a0ff3', 's, divided by n − 1', 's、n − 1 で割る'), v.sds, v.n > 1 ? 'stdev(' + L + ')' : '');
          row(outs, tr('t.standard-deviation.0f6b78', 'Standard deviation (population)', '標準偏差（母集団）'), tr('t.divided-by-n.a37545', 'σ, divided by n', 'σ、n で割る'), v.sdp, 'stdevp(' + L + ')');
          if (v.n > 1) row2(outs, tr('t.quartiles.a666c9', 'Quartiles', '四分位数'), '', ['Q1', v.q1, 'median(' + list(H.lower) + ')'], ['Q3', v.q3, 'median(' + list(H.upper) + ')']);
          else row(outs, tr('t.quartiles.a666c9', 'Quartiles', '四分位数'), 'Q1 / Q3', dash, '');
          row2(moreOut, tr('t.smallest-largest.36fd8d', 'Smallest / largest', '最小値 / 最大値'), '', ['min', v.min, 'min(' + L + ')'], ['max', v.max, 'max(' + L + ')']);
          row(moreOut, tr('t.range.a16c5b', 'Range', '範囲'), tr('t.largest-smallest.7717d2', 'largest − smallest', '最大 − 最小'), v.range, 'max(' + L + ') − min(' + L + ')');
          if (v.n > 1) row(moreOut, tr('t.interquartile-range.e032ad', 'Interquartile range', '四分位範囲'), 'Q3 − Q1', v.iqr, 'median(' + list(H.upper) + ') − median(' + list(H.lower) + ')');
          if (v.n > 1) row2(moreOut, tr('t.variance-sample-population.dadc77', 'Variance (sample / population)', '分散（標本 / 母集団）'), '', ['s²', v.vs, 'var(' + L + ')'], ['σ²', v.vp, 'stdevp(' + L + ')^2']);
          row2(moreOut, tr('t.quartiles-as-in-spreadsheets.f55dcd', 'Quartiles as in spreadsheets', '表計算ソフトの四分位数'), 'QUARTILE.INC', ['Q1', v.inc1, 'quartile(' + L + ', 1)'], ['Q3', v.inc3, 'quartile(' + L + ', 3)']);
          drawChart(xs, s, dx);
          hint.textContent = tr('t.the-sample-standard.a02537', 'The sample standard deviation divides by n − 1 (for a part of all the data), the population one by n (for all of it). The quartiles are the medians of the lower and the upper half (without the median when n is odd), as in school books.',
            '標本の標準偏差は n − 1 で割ります（全体の一部のデータから全体を推し量るとき）。母集団の標準偏差は n で割ります（データが全体のとき）。四分位数は、下半分と上半分のそれぞれの中央値です（n が奇数のときは中央値を除く。教科書の方法）。');
          return;
        }
        if (xs.length < 2) return fail(null, tr('t.enter-at-least-two-rows-of-x.abf745', 'Enter at least two rows of x and y', 'x と y を 2 行以上入れてください'));
        // ((2.2.0, fix/review7-stats-input, A16, the owner's decision of 12-21 12:27) two different values of a column that are one number of
        // JavaScript: the line, the curves, r and R² worked out with those numbers would be wrong ("every x is the same" for 9007199254740993
        // and …992), so "—" and why; the means worked out in decimals (statOneDec)
        if (tx.length === xs.length && ty.length === ys.length && (clashed(tx, xs) || clashed(ty, ys))) {
          msg.textContent = tr('t.some-values-differ-only-past.01bcb0', 'Some values differ only past the 15 to 17 digits this calculation works with, so it cannot tell them apart: the line, r and R² are not shown (—)', '一部の値は、この計算で使う 15〜17 桁では同じになるため、区別できません。直線・r・R² は出しません（—）');
          row(outs, tr('t.regression-line.85336d', 'Regression line', '回帰直線'), '', '—', '');
          row(outs, tr('t.correlation-coefficient.1b288f', 'Correlation coefficient', '相関係数'), 'r', '—', '');
          row(outs, tr('t.coefficient-of-determination.b68c55', 'Coefficient of determination', '決定係数'), 'R²', '—', '');
          row(outs, tr('t.rows.52d0b3', 'Rows', '行の数'), 'n', String(xs.length), String(xs.length));
          const mx = statOneDec(tx), my = statOneDec(ty), M = (q, d) => (q ? fmtDigits('stats', q.mean, { m: 'dec', n: d + 2, zeros: true }, undefined, true) : '—');
          row2(moreOut, tr('t.means-of-x-and-y.53080c', 'Means of x and y', 'x と y の平均'), '', ['x̄', M(mx, dx), 'mean(' + list(tx) + ')'], ['ȳ', M(my, dy), 'mean(' + list(ty) + ')']);
          return;
        }
        const models = statModels(xs, ys), lin = models.find((m) => m[0] === 'linear');
        if (!lin) return fail(null, tr('t.every-x-is-the-same-so-no.37002b', 'Every x is the same, so no line can be drawn: enter different x', 'x がすべて同じなので、直線を引けません。違う x を入れてください'));
        // (1.16.0) the curve chosen above the results: the line (free) or another (QCalc Pro); one that cannot be worked
        // out for these values (needs more different x, or values above 0) is shown greyed with the reason
        const locked = fitLocked();
        let sel = models.find((m) => m[0] === D.model && m.length > 3) || lin;
        if (sel !== lin && locked) sel = lin;
        for (const m of models) {
          const b = tapButton({ class: m === sel ? 'on' : '', text: STAT_CURVE_SHORT()[m[0]] + (m[0] !== 'linear' && locked ? ' ⭐' : ''), 'aria-pressed': String(m === sel), 'aria-label': m[1] + (m.length === 3 ? ' — ' + m[2] : '') }, () => {
            if (m.length === 3) { toast(m[1] + ': ' + m[2], 3000); return; }
            if (m[0] !== 'linear' && !proGate('stats_fit')) return;
            D.model = m[0]; save(); run();
          });
          if (m.length === 3) b.classList.add('off');
          modelRow.append(b);
        }
        modelRow.hidden = false;
        D.fit = { xs, ys, expr: sel[3], name: sel[1] };
        const L = lin[6], logFit = /^(exp|power|log)$/.test(sel[0]);
        row(outs, sel === lin ? tr('t.regression-line.85336d', 'Regression line', '回帰直線') : trf('t.regression-curve.e914bb', 'Regression curve ({0})', '回帰曲線（{0}）', sel[1]), logFit ? tr('t.least-squares-on-the.cd13ed', 'least squares on the logarithms', '対数をとって最小二乗法') : tr('t.least-squares.9b7a4f', 'least squares', '最小二乗法'), sel[2], sel[3], 'formula');
        // ((2.1.0, B-10 R4-05) every y the same: the horizontal line, r and R² undefined, said so (they were 0)
        const flat = L.flat ? tr('t.undefined-every-y-is-the.0c2906', 'Undefined: every y is the same', '定義できません（y がすべて同じ）') : '';
        if (sel === lin) row(outs, tr('t.correlation-coefficient.1b288f', 'Correlation coefficient', '相関係数'), flat || 'r', isFinite(L.r) ? R4(L.r) : '—', isFinite(L.r) ? approxExpr(L.r) : '');
        row(outs, tr('t.coefficient-of-determination.b68c55', 'Coefficient of determination', '決定係数'), flat || 'R²', isFinite(sel[5]) ? R4(sel[5]) : '—', isFinite(sel[5]) ? approxExpr(sel[5]) : '');
        const pxv = statVal(D.px);
        // ((2.4.0, Q-4) from the exact value (m[7]: of the line and the polynomials) when a JavaScript number has not the digits shown: 2⁵² + 0.5)
        const AP = (m) => { const v = m[4](pxv), t = m[7] && Math.log10(Math.abs(v)) + dy + 2 > 14 ? QalcCore.numbers.parseDec(m[7](pxv)) : null; return t ? fmtDigits('stats', /** @type {any} */ (t), { m: 'dec', n: dy + 2, zeros: true }) : A(v, dy); }; // num-ok: count (the digits shown)
        if (String(D.px).trim() && !isFinite(pxv)) pxIn.setAttribute('aria-invalid', 'true');
        if (isFinite(pxv)) {
          // ((2.1.0, feature/stats-range, B-10 I-05, D-036) a prediction outside the x of the data (an extrapolation) is said to be so, in
          // the colour of a warning: the line or curve is only known between the smallest and the largest x (both ends inside)
          let x0 = Infinity, x1 = -Infinity;
          for (const v of xs) { if (v < x0) x0 = v; if (v > x1) x1 = v; }
          const outside = pxv < x0 || pxv > x1;
          const pr = row(outs, trf('t.predicted-y-at-x.1f8bd2', 'Predicted y at x = {0}', 'x = {0} のときの y（予測）', statNumAll(pxv)), outside ? 'ŷ · ' + trf('t.outside-the-observed-range-x.9deed5', 'outside the observed range (x from {0} to {1})', '観測範囲の外の予測（x は {0}〜{1}）', statNumAll(x0), statNumAll(x1)) : 'ŷ', AP(sel), sel[3].replace(/x/g, '(' + statPlain(D.px).replace(/^-/, '−') + ')')); // ((N2-02) the x as typed, all its digits: expr ((2.2.0, D-060【３】) statPlain, not String of the number)Num kept 12)
          if (outside) pr.querySelector('.geo-name small').classList.add('warn');
        }
        row(outs, tr('t.rows.52d0b3', 'Rows', '行の数'), 'n', String(xs.length), String(xs.length));
        let lockRow = false;
        for (const m of models.filter((q) => q !== sel)) {
          if (locked && STAT_PRO_CURVES.indexOf(m[0]) >= 0) {
            // (the polynomials of degree 3 and 4 are QCalc Pro: one row that says so)
            if (lockRow) continue;
            lockRow = true;
            const lr = tapButton({ class: 'geo-row' }, () => proGate('stats_fit'));
            lr.append(el('span', { class: 'geo-name', text: tr('t.cubic-and-quartic.fb757e', 'Cubic and quartic', '3 次式・4 次式') }), el('span', { class: 'geo-val geo-val-text', text: '⭐ QCalc Pro' }));
            moreOut.append(lr);
            continue;
          }
          if (m.length === 3) { row(moreOut, m[1], '', m[2], ''); continue; }
          const at = isFinite(pxv) ? '  ' + trf('t.x.2aa78c', '(x = {0}: {1})', '（x = {0} で {1}）', statNumAll(pxv), AP(m)) : '';
          row(moreOut, m[1], 'R² = ' + (isFinite(m[5]) ? R4(m[5]) : '—') + at, m[2], m[3]);
        }
        const xm = statSum(xs) / xs.length, ym = statSum(ys) / ys.length; // (B-10 R4-08)
        row2(moreOut, tr('t.means-of-x-and-y.53080c', 'Means of x and y', 'x と y の平均'), '', ['x̄', A(xm, dx), 'mean(' + list(tx.length === xs.length ? tx : xs) + ')'], ['ȳ', A(ym, dy), 'mean(' + list(ty.length === ys.length ? ty : ys) + ')']);
        // ((2.2.0, J6-05 of ChatGPT's sixth review) each point with the y of the line or curve chosen (ŷ) and the difference y − ŷ (the
        // residual): how far each observed y is from what the fit predicts there, as a table (Copy, CSV, picture: showTable), under "More".
        // x and y with the decimals of the data, ŷ and y − ŷ with two more (as the means). Worked out with the numbers of the fit
        // (JavaScript, about 15 digits), as the rest of the fit
        const fitAt = sel[4];
        if (typeof fitAt === 'function') {
          const res = xs.map((x, i) => { const p = fitAt(x); return [x, ys[i], p, ys[i] - p]; });
          showTable(moreOut, { title: tr('t.observed-and-predicted-y.ddede5', 'Observed and predicted y', '実測と予測の y'), name: 'residuals', head: ['x', 'y', 'ŷ', 'y − ŷ'],
            rows: res.map(([x, y, p, d]) => [Bd(x, dx), Bd(y, dy), isFinite(p) ? A(p, dy) : '—', isFinite(d) ? A(d, dy) : '—']),
            note: tr('t.the-y-of-the-fit-at-x-y-how.7b5200', 'ŷ: the y of the fit at x. y − ŷ: how far the observed y is from it (the residual). Both are rounded to the decimals shown.', 'ŷ：x での回帰の y。y − ŷ：実測の y と予測の差（残差）。どちらも表示の桁で丸めています。') });
        }
        hint.textContent = tr('t.the-line-is-found-by-least.29aa32', 'The line is found by least squares; r near ±1 means the points lie close to it. Other curves are under "More"; their R² is worked out on the y values themselves. Choosing another curve above, with its prediction and graph, is a QCalc Pro feature.',
          '回帰直線は最小二乗法で求めます。r が ±1 に近いほど、点は直線の近くに並びます。ほかの曲線は「詳しく」の中にあります（決定係数は元の y の値で計算）。上でほかの曲線を選び、その予測とグラフを出すのは QCalc Pro の機能です。');
        if (!locked) hint.textContent = tr('t.the-line-is-found-by-least.1ff325', 'The line is found by least squares; r near ±1 means the points lie close to it. Choose another curve above: its R² is worked out on the y values themselves. "More" compares all the curves.',
          '回帰直線は最小二乗法で求めます。r が ±1 に近いほど、点は直線の近くに並びます。上でほかの曲線も選べます（決定係数は元の y の値で計算）。「詳しく」ですべての曲線を比べられます。');
      };
      // the points and the line in the 2D graph
      const showGraph = () => {
        if (!D.fit) return;
        const { xs, ys, expr } = D.fit; // (1.16.0: the curve chosen)
        let lo = Math.min(...xs), hi = Math.max(...xs);
        const pad = (hi - lo) * 0.15 || Math.abs(lo) * 0.2 || 1;
        openPlotWith([expr], { points: xs.map((x, i) => ({ x, y: ys[i] })), range: [+(lo - pad).toPrecision(6), +(hi + pad).toPrecision(6)] });
      };
      // (1.16.0) one column: the histogram (bins of a nice width: automatic by Sturges' rule, or chosen) or the box plot
      // (the box from Q1 to Q3 with the median, the whiskers to the furthest values within 1.5 × IQR, the others as points)
      const drawChart = (xs, s, dx) => {
        if (xs.length < 2) return;
        onSize(chartArea, () => drawChart(xs, s, dx), true);
        chartBox.hidden = false;
        for (const [b, k] of [[cHist, 'hist'], [cBox, 'box']]) { b.classList.toggle('on', D.chart === k); b.setAttribute('aria-pressed', String(D.chart === k)); }
        bwRow.hidden = D.chart !== 'hist';
        const lo = s.min, hi = s.max;
        // ((2.1.0, fix/stats-tolerance, N2-03) a label of the x axis is drawn only when it does not run into the one before it and stays
        // on the canvas (the tick stays): "1 × 10^−14" every 64 px ran into each other at 320 to 640 px)
        const axisLabels = (g, W) => { let right = -Infinity; return (text, x, y) => {
          const tw = g.measureText(text).width, l = g.textAlign === 'right' ? x - tw : g.textAlign === 'left' ? x : x - tw / 2;
          if (l < right + 4 || l < 0 || l + tw > W) return;
          g.fillText(text, x, y); right = l + tw;
        }; };
        if (D.chart === 'hist') {
          const auto = binStep((hi - lo) / Math.max(1, Math.ceil(Math.log2(xs.length) + 1)), 0) || 1;
          let w = D.bw ? Number(D.bw) : NaN; // ((B-10 R6-01) kept in the engine's form (String(v)): not read in the number format (1.234 was 1234 with a decimal comma)
          if (!(w > 0) || (hi - lo) / w > 200) w = auto;
          binNow = w;
          bwIn.value = statNum(w, 6); bwIn.removeAttribute('aria-invalid');
          // ((2.1.0, R4-14) the bins by the decimals: the edges k·w written with the decimals of w (the digits of its mantissa less its
          // exponent: 0.1 → 1, 2.5e−7 → 8), so that 0.3 is the edge 0.3 and not 0.30000000000000004, and each value compared with them.
          // Until then floor((x − start) ÷ w + 10⁻⁹): a value within 10⁻⁹ of a width below an edge (0.9999999999 with the width 1) was
          // counted in the next bin)
          const wR = Number(w.toPrecision(12)), wm = wR.toExponential().split('e'), wd = Math.min(100, Math.max(0, (wm[0].split('.')[1] || '').length - Number(wm[1])));
          const edge = (k) => Number((k * wR).toFixed(wd));
          // (a few steps at most: past 2⁵³ bins from 0, k + 1 is k and the edges no longer move)
          const binOf = (x) => { let k = Math.floor(x / wR); for (let i = 0; i < 4 && x < edge(k); i++) k--; for (let i = 0; i < 4 && x >= edge(k + 1); i++) k++; return k; };
          const k0 = binOf(lo), start = edge(k0), nb = Math.max(1, binOf(hi) - k0 + 1), counts = new Array(nb).fill(0);
          for (const x of xs) counts[Math.min(nb - 1, Math.max(0, binOf(x) - k0))]++;
          const top = Math.max(...counts);
          const { g, W, H, C } = chartCanvas(chartArea, 190, trf('t.histogram-bins-of-width.054dae', 'Histogram: {0} bins of width {1}', 'ヒストグラム：幅 {1} の階級が {0} 個', nb, statNum(w, 6)));
          const L = 30, R = 8, T = 8, B = 20, X = (v) => L + (v - start) / (nb * w) * (W - L - R), Y = (n) => H - B - n / top * (H - T - B);
          g.strokeStyle = C.line; g.fillStyle = C.text; g.lineWidth = 1;
          for (const t of niceTicks(0, top, 4).filter((t) => Number.isInteger(t))) { g.beginPath(); g.moveTo(L, Y(t) + 0.5); g.lineTo(W - R, Y(t) + 0.5); g.stroke(); g.textAlign = 'right'; g.fillText(String(t), L - 4, Y(t) - 6); }
          g.fillStyle = C.fill; g.globalAlpha = 0.75;
          counts.forEach((n, i) => { if (n) g.fillRect(X(start + i * w) + 1, Y(n), X(start + (i + 1) * w) - X(start + i * w) - 2, H - B - Y(n)); });
          g.globalAlpha = 1; g.fillStyle = C.text; g.textAlign = 'center';
          const every = Math.max(1, Math.ceil(nb / Math.max(1, Math.floor((W - L - R) / 56))));
          const lab = axisLabels(g, W);
          for (let i = 0; i <= nb; i += every) { const x = X(start + i * w); g.textAlign = x > W - 24 ? 'right' : x < L + 12 ? 'left' : 'center'; lab(tickNum(edge(k0 + i)), x, H - B + 4); }
          chartCap.textContent = trf('t.bins-of-width-from.5aa52e', '{0} bins of width {1} (from {2})', '幅 {1} の階級が {0} 個（{2} から）', nb, statNum(w, 6), statNumAll(start)) + (D.bw ? '' : tr('t.automatic.ed91cd', ' — automatic', '（自動）'));
        } else {
          const iqr = s.q3 - s.q1, f1 = s.q1 - 1.5 * iqr, f3 = s.q3 + 1.5 * iqr;
          // ((2.1.0, R4-14) a value on a fence is inside: the fences worked out in doubles are off by a few units of their last place, so the
          // margin is that (16 ε of the fences), not a fixed 10⁻¹²: with Q1 = Q3 = 0, 10⁻¹³ was inside and is now an outlier)
          const tol = 16 * Number.EPSILON * Math.max(Math.abs(f1), Math.abs(f3));
          const inside = xs.filter((x) => x >= f1 - tol && x <= f3 + tol), out = xs.filter((x) => x < f1 - tol || x > f3 + tol).sort((a, b) => a - b);
          const w0 = Math.min(...inside), w1 = Math.max(...inside), pad = (hi - lo) * 0.06 || Math.abs(hi) * 0.1 || 1;
          const { g, W, H, C } = chartCanvas(chartArea, 150, tr('t.box-plot.cf1e2c', 'Box plot', '箱ひげ図'));
          const L = 12, R = 12, a0 = lo - pad, a1 = hi + pad, X = (v) => L + (v - a0) / (a1 - a0) * (W - L - R), yc = 60, bh = 26;
          g.strokeStyle = C.line; g.fillStyle = C.text; g.lineWidth = 1; g.textAlign = 'center';
          g.beginPath(); g.moveTo(L, H - 26.5); g.lineTo(W - R, H - 26.5); g.stroke();
          const lab = axisLabels(g, W);
          for (const t of niceTicks(a0, a1, Math.max(2, Math.floor((W - L - R) / 64)))) { g.beginPath(); g.moveTo(X(t) + 0.5, H - 26); g.lineTo(X(t) + 0.5, H - 22); g.stroke(); lab(tickNum(t), X(t), H - 19); }
          g.strokeStyle = C.accent; g.lineWidth = 2;
          g.beginPath(); g.moveTo(X(w0), yc); g.lineTo(X(s.q1), yc); g.moveTo(X(s.q3), yc); g.lineTo(X(w1), yc);
          g.moveTo(X(w0), yc - bh / 3); g.lineTo(X(w0), yc + bh / 3); g.moveTo(X(w1), yc - bh / 3); g.lineTo(X(w1), yc + bh / 3); g.stroke();
          g.fillStyle = C.fill; g.globalAlpha = 0.18; g.fillRect(X(s.q1), yc - bh, X(s.q3) - X(s.q1), 2 * bh); g.globalAlpha = 1;
          g.strokeRect(X(s.q1), yc - bh, X(s.q3) - X(s.q1), 2 * bh);
          g.lineWidth = 3; g.beginPath(); g.moveTo(X(s.median), yc - bh); g.lineTo(X(s.median), yc + bh); g.stroke();
          g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(s.mean) - 4, yc - 4); g.lineTo(X(s.mean) + 4, yc + 4); g.moveTo(X(s.mean) + 4, yc - 4); g.lineTo(X(s.mean) - 4, yc + 4); g.stroke();
          g.strokeStyle = C.danger; g.lineWidth = 1.5;
          for (const x of out) { g.beginPath(); g.arc(X(x), yc, 4, 0, 2 * Math.PI); g.stroke(); }
          const Bd = (v) => fmtDigits('stats', v, { m: 'dec', n: dx, zeros: true }), A2 = (v) => fmtDigits('stats', v, { m: 'dec', n: dx + 2, zeros: true });
          chartCap.textContent = trf('t.box-q1-to-q3-median-mean.443f5b', 'Box Q1 {0} to Q3 {1}, median {2} (|), mean ×; whiskers {3} to {4}', '箱は Q1 {0}〜Q3 {1}、中央値 {2}（|）、平均 ×。ひげは {3}〜{4}', A2(s.q1), A2(s.q3), A2(s.median), Bd(w0), Bd(w1)) + '. '
            + (out.length ? trf('t.outliers-beyond-1-5-iqr.df8281', 'Outliers (beyond 1.5 × IQR): {0} ({1})', '外れ値（1.5 × IQR より外）：{0} 個（{1}）', out.length, clip(out.map(Bd).join(', '), 80)) : tr('t.no-outliers-none-beyond-1-5.e1f79b', 'No outliers (none beyond 1.5 × IQR).', '外れ値はありません（1.5 × IQR より外の値なし）。'));
        }
      };
      // ((2.1.0, feature/stats-input-guard, B-10 I-02, R4-09) what a file or a paste will put in the table, shown before anything changes:
      // the column (or x and y) when there is a choice, whether the first row is headings (its cells shown; a heading of numbers such as
      // 2024 can be marked), how many rows of all are read, those left out with their place (empty or not a number), the first only when
      // the table has no room for all (2,000 rows), the first rows and the count, total and mean. "Read n rows" or Cancel (nothing changed).
      // o: { title, verb: 'read' | 'paste', rows (cells), place (their rows in the file or the paste), cols (1 or 2), room, numeric (the
      // columns to choose from) or fixed (the columns used) }. The rows to put in, or null. Until then a paste of 2,001 rows kept the first
      // 2,000 without a word, and a file was read at once (the rows left out said after)
      const readSheet = (o) => new Promise((resolve) => {
        if (sheetResolve) closeSheet(null);
        if (kept) releaseKept('clear');
        const isNum = (c) => isFinite(statVal(c));
        const rows = o.rows, cs0 = o.fixed || o.numeric;
        const colName = (c) => (rows.length > 1 && rows[0][c] && !isNum(rows[0][c]) ? clip(rows[0][c], 24) + '  ' : '') + trf('t.column.58c92e', '(column {0})', '（{0} 列目）', c + 1)
          + ' — ' + clip(rows.slice(1).map((r) => r[c] || '').filter(isNum).slice(0, 3).join(', '), 30);
        const mkSel = (label, def) => {
          const sel = el('select', { 'aria-label': label });
          for (const c of o.numeric) sel.append(el('option', { value: String(c), text: colName(c) }));
          sel.value = String(def);
          return el('label', { class: 'stat-read-col' }, el('span', { text: label }), sel);
        };
        const pickers = o.fixed || o.numeric.length < (o.cols === 2 ? 3 : 2) ? [] : o.cols === 1 ? [mkSel(tr('t.column.65ba00', 'Column', '列'), o.numeric[0])] : [mkSel('x', o.numeric[0]), mkSel('y', o.numeric[1])];
        const chosen = () => (pickers.length ? pickers.map((l) => Number(l.querySelector('select').value)) : cs0.slice(0, o.cols));
        const headBox = el('input', { type: 'checkbox' }), headText = el('span');
        const headRow = el('label', { class: 'reset-row stat-read-head' }, headBox, headText);
        const sum = el('div', { class: 'stat-read-sum', 'aria-live': 'polite' });
        const go = el('button', { class: 'accent stat-read-go' });
        let headTouched = false, use = [];
        headBox.addEventListener('change', () => { headTouched = true; update(); });
        const list = (xs) => xs.slice(0, 10).map(groupedInt).join(', ') + (xs.length > 10 ? ' …' : '');
        const update = () => {
          const cs = chosen();
          const first = rows.length > 1 ? cs.map((c) => rows[0][c] || '') : [];
          headRow.hidden = !first.length;
          if (!headTouched) headBox.checked = first.some((c) => c && !isNum(c));
          headText.textContent = trf('t.the-first-row-is-headings.4b5d71', 'The first row is headings: {0}', '1 行目は見出し：{0}', clip(first.join(', '), 40));
          const from = headBox.checked ? 1 : 0, got = [], out = [];
          for (let i = from; i < rows.length; i++) {
            const v = cs.map((c) => rows[i][c] || '');
            if (v.every(isNum)) got.push(o.cols === 1 ? [v[0], ''] : [v[0], v[1]]); else out.push(o.place[i]);
          }
          use = got.slice(0, Math.max(0, o.room));
          const lines = [trf('t.of-rows.24457c', '{0} of {1} rows', '{1} 行のうち {0} 行', groupedInt(use.length), groupedInt(rows.length - from))];
          if (out.length) lines.push(trf('t.left-out-empty-or-not-a.a7f322', 'Left out (empty or not a number): row {0}', '空欄か、数ではないため除く行：{0} 行目', list(out)));
          if (got.length > use.length) lines.push(trf('t.only-the-first-the-table.206637', 'Only the first {0}: the table holds {1} rows at most', '最初の {0} 行だけです（表は {1} 行まで）', groupedInt(use.length), groupedInt(STAT_MAX)));
          if (use.length) {
            const xs = use.map((r) => statVal(r[0])), n = xs.length, near = (x) => (Math.abs(Number(x.toPrecision(10)) - x) > Math.abs(x) * 1e-14 ? '≈ ' : '') + statNum(x); // num-ok: approx (ten digits are shown: said where that is not all of it, D-275)
            lines.push(trf('t.first-rows.eaaa48', 'First rows: {0}', '最初の行：{0}', use.slice(0, 3).map((r) => (o.cols === 1 ? r[0] : '(' + r[0] + ', ' + r[1] + ')')).join('; ') + (n > 3 ? ' …' : '')));
            if (o.cols === 1) lines.push(trf('t.count-total-mean.6985ac', 'Count {0} · total {1} · mean {2}', '個数 {0}・合計 {1}・平均 {2}', groupedInt(n), near(statSum(xs)), near(statSum(xs) / n)));
            else { const ys = use.map((r) => statVal(r[1])); lines.push(trf('t.count-mean-of-x-mean-of-y.ad94bf', 'Count {0} · mean of x {1} · mean of y {2}', '個数 {0}・x の平均 {1}・y の平均 {2}', groupedInt(n), near(statSum(xs) / n), near(statSum(ys) / n))); }
          }
          if (o.only) lines.push(o.only);
          sum.textContent = lines.join('\n');
          go.textContent = o.verb === 'paste' ? trf('t.paste-rows.64bee2', 'Paste {0} rows', '{0} 行を貼り付ける', groupedInt(use.length)) : trf('t.read-rows.7f84fc', 'Import {0} rows', '{0} 行を読み込む', groupedInt(use.length));
          go.disabled = !use.length || (o.cols === 2 && cs[0] === cs[1]);
        };
        for (const l of pickers) l.querySelector('select').addEventListener('change', update);
        go.addEventListener('click', () => { resolve(use); closeSheet(null); });
        const sh = $('#sheet');
        sh.textContent = '';
        sh.append(el('div', { class: 'stitle stitle-long', text: o.title }), el('div', { class: 'stat-read' }, ...pickers, headRow, sum), go,
          el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), onclick: () => closeSheet(null) }));
        sheetResolve = () => resolve(null);
        update();
        $('#scrim').classList.add('show', 'over-panels');
        sh.classList.add('open');
        sh.inert = false;
      });
      // (1.16.0) a CSV file read in: one column (or x and y) chosen when it has more; a row of headings is skipped,
      // and so are the cells that are not numbers
      const takeCsv = async (text, name) => {
        // ((2.1.0, fix/stats-csv, B-10 R4-04) the rows with their place in the file (for the rows left out); the first row is a heading only
        // when, in the columns chosen, it has a cell that is not a number: until then any cell (東京 of 東京,10) made it one, and the first
        // values were lost (10 of 東京,10 / 大阪,20 / 京都,30: 2 rows, the mean 25). ((2.1.0, feature/stats-input-guard, I-02) the columns,
        // the first row and the rows read are shown and confirmed first (readSheet); the table of before is kept (replaceTable)
        const plain = String(text).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n'), csv = (sep) => importCsvRows(plain, sep).map((r, i) => ({ r: r.map((c) => String(c).trim()), at: i + 1 })).filter((x) => x.r.some((c) => c));
        const T = csv(null).length ? await tableIn((sep) => csv(sep).map((x) => x.r), ['\t', '', ';', ','], false, D.cols) : { rows: [], sep: null, said: '' };
        if (!T) return;
        const rows = T.rows, place = csv(T.sep).map((x) => x.at);
        const isNum = (c) => isFinite(statVal(c));
        if (!rows.length) { messageSheet(tr('t.there-is-nothing-to-read-in.b6ec75', 'There are no rows in it to import', '読み込む行がありません')); return; }
        const probe = rows.length > 1 ? rows.slice(1) : rows;
        const ncol = Math.max(...rows.map((r) => r.length));
        const numeric = [];
        for (let c = 0; c < ncol; c++) { const v = probe.map((r) => r[c] || '').filter((x) => x); if (v.length && v.filter(isNum).length >= v.length / 2) numeric.push(c); }
        if (!numeric.length) { messageSheet(tr('t.no-column-of-numbers-was.e4a001', 'No column of numbers was found in this file', 'このファイルには数の列がありません')); return; }
        if (D.cols === 2 && numeric.length < 2) { messageSheet(tr('t.this-file-has-only-one.aca563', 'This file has only one column of numbers: choose "1 column" to read it', 'このファイルの数の列は 1 つだけです。「1 列」にして読み込んでください')); return; }
        const got = await readSheet({ title: trf('t.read-into-the-table.398f50', 'Import “{0}” into the table', '「{0}」を表に読み込む', name || 'CSV'), verb: 'read', rows, place, cols: D.cols, room: STAT_MAX, numeric });
        if (!got) return;
        replaceTable(D.cols, got, trf('t.read-rows-from.d7f04c', 'Imported {0} rows from “{1}”', '「{1}」から {0} 行を読み込みました', got.length, name || 'CSV') + (T.said ? ' · ' + T.said : ''));
      };
      // ---- the distributions (free): P(a ≤ X ≤ b) shaded under the curve, the density (or P(X = a)), P(X ≤ b), P(X ≥ a),
      // the quantile for a cumulative probability, the mean and the standard deviation
      const distSeg = el('div', { class: 'seg mini stat-dists', role: 'group', 'aria-label': tr('t.distribution.1d3c45', 'Distribution', '分布') });
      const distPars = el('div', { class: 'stat-dpars' });
      const inBox = (ph, label) => el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', placeholder: ph, 'aria-label': label });
      const aIn = inBox('−∞', tr('t.from-a-empty-no-limit.389dd0', 'From a (empty: no limit)', '下限 a（空：なし）')), bIn = inBox('∞', tr('t.to-b-empty-no-limit.a2bf04', 'To b (empty: no limit)', '上限 b（空：なし）')), qIn = inBox('0.95', tr('t.cumulative-probability-for.e0e010', 'Cumulative probability for the quantile', '分位点の累積確率'));
      const rangeRow = el('div', { class: 'geo-size stat-range' }, el('span', { class: 'geo-lbl', text: tr('t.range-a-x-b.f1346a', 'Range a ≤ X ≤ b', '範囲 a ≤ X ≤ b') }), aIn, el('span', { class: 'stat-tilde', text: '〜' }), bIn);
      const qRow = el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.quantile-p-x-x.d3190d', 'Quantile: P(X ≤ x) =', '分位点：P(X ≤ x) =') }), qIn);
      const distMsg = el('div', { class: 'geo-msg', role: 'alert' });
      // ((2.1.0, fix/stats-review6, J6-06: ChatGPT's sixth review of 12-14) under the range of a binomial or Poisson distribution: the whole
      // numbers it takes in ("2, 3", "3 to 10 (8 numbers)", "none: the probability is 0")
      const rangeInfo = el('div', { class: 'form-hint stat-rinfo', 'aria-live': 'polite' });
      const distChart = el('div', { class: 'stat-chart' });
      const distOut = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      const distShare = tapButton({ class: 'btn', text: tr('t.share-the-picture.c98b28', 'Share the picture', '画像で共有') }, () => { const c = distChart.querySelector('canvas'); if (c) shareData(graphPng(c, c.getAttribute('aria-label') || '', shareFull()), 'image/png', 'QCalc'); });
      const distHint = el('div', { class: 'form-hint', text: tr('t.in-the-input-field-too.6a8abe', 'In the input field too: normdist(x, μ, σ, 1) is P(X ≤ x), normdistinv(P, μ, σ) its quantile; binomdist(k, n, p, 1), poisson(k, λ, 1), tdist(x, ν, 1), tdistinv(P, ν), chisqdist(x, k, 1), chisqdistinv(P, k). Without the last 1: the density (P(X = k) for the binomial and Poisson). Tap a result for its expression.',
        '入力欄でも使えます：normdist(x, μ, σ, 1) が P(X ≤ x)、normdistinv(P, μ, σ) がその分位点。binomdist(k, n, p, 1)・poisson(k, λ, 1)・tdist(x, ν, 1)・tdistinv(P, ν)・chisqdist(x, k, 1)・chisqdistinv(P, k)。最後の 1 を省くと密度（二項・ポアソンは P(X = k)）。結果をタップすると式を使えます。') });
      const distBox = el('div', { class: 'stat-dist' }, distSeg, distPars, rangeRow, rangeInfo, qRow, distMsg, distChart, distOut, distShare, distHint);
      const distGen = QalcCore.async.latest('distribution');
      // ((B-10 R6-01) the values of before (−1.96, 0.975 …) in the number format: 0.975 kept as it was with a decimal comma was read 975; a
      // value kept that is still that of before in the engine's form and read otherwise now is put right)
      const dAt = () => {
        const k = D.dist.k, def = DIST_DEF[k], at = Object.assign({}, D.dist.at[k] || {});
        // ((2.2.1 stage 4a, K5) a default kept as it was written that is not read as the same decimal in the number format of now)
        const sameDec = (t) => { const p = statPlain(t); return !!p && QalcCore.numbers.decEq(p, t); };
        for (const f of Object.keys(def)) if (at[f] === undefined || (at[f] === def[f] && !sameDec(def[f]))) at[f] = decSign(def[f]);
        D.dist.at[k] = at;
        return at;
      };
      for (const [inp, f] of [[aIn, 'a'], [bIn, 'b'], [qIn, 'q']]) inp.addEventListener('input', () => { dAt()[f] = inp.value; inp.removeAttribute('aria-invalid'); save(); runDist(); });
      const buildDist = () => {
        distSeg.textContent = ''; distPars.textContent = '';
        for (const [k, name] of DISTS()) distSeg.append(tapButton({ class: k === D.dist.k ? 'on' : '', 'aria-pressed': String(k === D.dist.k), text: name }, () => { D.dist.k = k; save(); buildDist(); runDist(); }));
        const def = DISTS().find((d) => d[0] === D.dist.k), P = D.dist.P[D.dist.k] = D.dist.P[D.dist.k] || {};
        for (const [pk, sym, d0, what] of def[2]) {
          const inp = inBox(decSign(d0), sym + ' — ' + what);
          inp.value = P[pk] !== undefined ? P[pk] : decSign(d0);
          inp.addEventListener('input', () => { P[pk] = inp.value; inp.removeAttribute('aria-invalid'); save(); runDist(); });
          distPars.append(el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl' }, sym + ' ', el('small', { text: what })), inp));
        }
        const at = dAt();
        aIn.value = at.a; bIn.value = at.b; qIn.value = at.q;
      };
      const runDist = async () => {
        const seq = distGen.next(), k = D.dist.k, def = DISTS().find((d) => d[0] === k), disc = def[3];
        distMsg.textContent = ''; distOut.textContent = '';
        const P = {}, PIn = D.dist.P[k] || {}, PT = {};
        for (const [pk, , d0] of def[2]) { P[pk] = statVal(PIn[pk] !== undefined ? PIn[pk] : decSign(d0)); PT[pk] = statPlain(PIn[pk] !== undefined ? PIn[pk] : decSign(d0)); }
        const bad = distCheck(k, P);
        if (bad) { distMsg.textContent = bad; distChart.textContent = ''; return; }
        // ((2.1.0, fix/stats-review6, B-10 R6-12) a box empty (no limit), with a number, or with something else: until then "1.2.3" was
        // taken as empty (P(X ≤ 1) for a = 1.2.3, b = 1). A bound that is not a number stops the range (its rows, the shading); the
        // quantile and the mean stay, as they do not use it. The message says which, with a button to that box
        const at = dAt(), num = (t, inp) => { if (!String(t || '').trim()) return null; const v = statVal(t); if (isFinite(v)) return v; inp.setAttribute('aria-invalid', 'true'); return undefined; };
        let a = num(at.a, aIn), b = num(at.b, bIn);
        const q = num(at.q, qIn);
        if (q !== null && q !== undefined && !(q > 0 && q < 1)) qIn.setAttribute('aria-invalid', 'true');
        const badAt = a === undefined ? 'a' : b === undefined ? 'b' : '';
        if (a === undefined) a = null;
        if (b === undefined) b = null;
        if (badAt) distMsg.textContent = badAt === 'a' ? tr('t.check-the-range-a-is-not-a.52aeb2', 'Check the range: a is not a number', '範囲の a が数ではありません（確かめてください）') : tr('t.check-the-range-b-is-not-a.1f9bcb', 'Check the range: b is not a number', '範囲の b が数ではありません（確かめてください）');
        else if (a !== null && b !== null && a > b) { distMsg.textContent = tr('t.a-must-not-be-larger-than-b.f59ec6', 'a must not be larger than b', 'a は b 以下にしてください'); }
        const badRange = !!badAt;
        // the bounds as the distribution has them: whole numbers for the binomial and Poisson, none below 0 for χ²
        // ((R6-11) a lower bound rounded up and an upper bound rounded down, as they are: with ± 10⁻⁹ before, [1.0000000001, 2] was [1, 2]
        // and [0, 0.9999999999] [0, 1] (the probability 0.75 for 0.25). A range with no whole number in it has the probability 0)
        const lo = a === null ? null : disc ? Math.ceil(a) : a, hi = b === null ? null : disc ? Math.floor(b) : b;
        const none = disc && lo !== null && hi !== null && lo > hi && !(a > b);
        const lowCut = lo !== null && (disc ? lo > 0 : k !== 'chisq' || lo > 0);
        // ((2.2.0, D-060【３】) the bounds for the expressions: as typed for a continuous distribution, the whole numbers of a discrete one
        const xT = (v) => (!disc && v === a ? statPlain(at.a) : !disc && v === b ? statPlain(at.b) : String(v));
        const cdf = (x) => distExpr(k, PT, 'cdf', xT(x));
        const sh = (v) => statNum(v, 8), F6 = (v) => fmtDigits('stats', v, { m: 'sig', n: 6 });
        // ((J6-06) the whole numbers in the range, shown under it
        let ints = '';
        if (disc && !badRange && (lo !== null || hi !== null) && !(a !== null && b !== null && a > b)) {
          const from = lo === null ? 0 : Math.max(0, lo), to = hi === null ? (k === 'binom' ? P.n : null) : k === 'binom' ? Math.min(P.n, hi) : hi;
          ints = to === null ? trf('t.and-above.f6bae5', '{0} and above', '{0} 以上', sh(from)) : to < from ? tr('t.none-the-probability-is-0.a47eef', 'none (the probability is 0)', 'なし（確率は 0）')
            : to - from < 5 ? Array.from({ length: to - from + 1 }, (_, i) => sh(from + i)).join(tr('t.x.d3bc9a', ', ', '、')) : trf('t.to-numbers.226638', '{0} to {1} ({2} numbers)', '{0}〜{1}（{2} 個）', sh(from), sh(to), sh(to - from + 1));
        }
        const rows = [];
        if (!badRange && (lo !== null || hi !== null) && !(a !== null && b !== null && a > b)) {
          const e = none ? '0' : lo !== null && hi !== null ? (lowCut ? cdf(hi) + ' − ' + cdf(disc ? lo - 1 : lo) : cdf(hi)) : hi !== null ? cdf(hi) : lowCut ? '1 − ' + cdf(disc ? lo - 1 : lo) : '1';
          const name = none ? 'P(' + sh(a) + ' ≤ X ≤ ' + sh(b) + ')' : 'P(' + (lo !== null ? sh(lo) + ' ≤ ' : '') + 'X' + (hi !== null ? ' ≤ ' + sh(hi) : '') + ')';
          rows.push([name, tr('t.the-shaded-part.4f08b9', 'the shaded part', '色を付けた部分'), e, true]);
        }
        if (!badRange && !none && hi !== null && lo !== null) rows.push(['P(X ≤ ' + sh(hi) + ')', '', cdf(hi)]);
        if (!badRange && !none && lo !== null && hi !== null) rows.push(['P(X ≥ ' + sh(lo) + ')', '', lowCut ? '1 − ' + cdf(disc ? lo - 1 : lo) : '1']);
        if (!badRange && a !== null && (!disc || Number.isInteger(a))) rows.push([disc ? 'P(X = ' + sh(a) + ')' : 'f(' + sh(a) + ')', disc ? '' : tr('t.density.bbbf26', 'density', '確率密度'), distExpr(k, PT, 'pdf', statPlain(at.a))]);
        let qx = null;
        if (q !== null && q > 0 && q < 1) {
          const ie = distExpr(k, PT, 'inv', statPlain(at.q));
          // ((2.1.0, B-10 R4-02) q with its own digits: 0.999999999999 was shown "1")
          const shq = (v) => statNum(v, 15);
          if (ie) rows.push([trf('t.x-with-p-x-x.7d420d', 'x with P(X ≤ x) = {0}', 'P(X ≤ x) = {0} の x', shq(q)), tr('t.quantile.2c73ea', 'quantile', '分位点'), ie, false, 'q']);
          else if (!disc) { qx = chisqQuantile(P.df, q); rows.push([trf('t.x-with-p-x-x.7d420d', 'x with P(X ≤ x) = {0}', 'P(X ≤ x) = {0} の x', shq(q)), tr('t.quantile.2c73ea', 'quantile', '分位点'), approxExpr(qx), false, 'x']); } // num-ok: approx (worked out here, about 14 digits)
          else { qx = distDiscreteQuantile(k, P, q); rows.push([trf('t.smallest-k-with-p-x-k.faf723', 'Smallest k with P(X ≤ k) ≥ {0}', 'P(X ≤ k) ≥ {0} となる最小の k', shq(q)), tr('t.quantile.2c73ea', 'quantile', '分位点'), String(qx), false, 'k']); }
        }
        const [mean, vr] = distMoments(k, P);
        // (the bounds as typed: 1.0000000001 to 2 has only 2)
        const ta = String(at.a || '').trim(), tb = String(at.b || '').trim();
        rangeInfo.textContent = !ints ? '' : a !== null && b !== null ? trf('t.whole-numbers-from-to.00262f', 'Whole numbers from {0} to {1}: {2}', '{0}〜{1} に含まれる整数：{2}', ta, tb, ints)
          : a !== null ? trf('t.whole-numbers-from.98d84e', 'Whole numbers from {0}: {1}', '{0} 以上の整数：{1}', ta, ints) : trf('t.whole-numbers-up-to.fd30dd', 'Whole numbers up to {0}: {1}', '{0} 以下の整数：{1}', tb, ints);
        // ((J6-06) a button to the box that is not a number
        if (badAt) { const inp = badAt === 'a' ? aIn : bIn; distMsg.append(' ', tapButton({ class: 'linkish', text: badAt === 'a' ? tr('t.go-to-a.3211e9', 'Go to a', 'a の欄へ') : tr('t.go-to-b.1a1400', 'Go to b', 'b の欄へ') }, () => { inp.focus(); try { inp.select(); } catch (e) { } })); }
        // the numbers from the engine, one after the other (a newer change wins)
        for (const [name, small, e, main, kind] of rows) {
          const v = kind === 'k' || kind === 'x' ? [qx] : e === '1' ? [1] : e === '0' ? [0] : await resultNumbers(e);
          if (!distGen.current(seq)) return;
          const shown = v ? (kind === 'k' ? String(v[0]) : F6(Math.abs(v[0]) < 1e-300 ? 0 : v[0])) : '—';
          if (kind === 'q' && v) qx = v[0];
          row(distOut, name, small, shown, v ? e : '', !!main);
        }
        row(distOut, tr('t.mean-standard-deviation.ed61aa', 'Mean / standard deviation', '平均 / 標準偏差'), 'E(X) / √V(X)', (isFinite(mean) ? F6(mean) : '—') + ' / ' + (isFinite(vr) ? F6(Math.sqrt(vr)) : vr === Infinity ? '∞' : '—'), '');
        // the picture: the density (or the bars), the range shaded, the quantile dashed
        let [x0, x1] = distRange(k, P);
        const label = def[1] + ': ' + (rows[0] ? rows[0][0] : '');
        const paint = () => {
        const { g, W, H, C } = chartCanvas(distChart, 190, label);
        const L = 10, R = 10, T = 10, B = 20, X = (x) => L + (x - x0) / (x1 - x0) * (W - L - R);
        let top = 0;
        const pts = [];
        if (disc) for (let i = Math.ceil(x0); i <= x1; i++) { const y = distPdf(k, P, i); pts.push([i, y]); top = Math.max(top, y); }
        else { for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240, y = distPdf(k, P, x); pts.push([x, y]); if (isFinite(y)) top = Math.max(top, y); } }
        if (!(top > 0)) top = 1;
        const fin = pts.filter((p) => isFinite(p[1])).map((p) => p[1]).sort((u, v) => u - v);
        if (!disc && k === 'chisq' && P.df < 2 && fin.length > 10) top = fin[Math.floor(fin.length * 0.97)];
        const Y = (y) => H - B - Math.min(1.05, y / top) / 1.05 * (H - T - B);
        const inR = (x) => (lo === null || x >= lo - 1e-12) && (hi === null || x <= hi + 1e-12);
        g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(L, H - B + 0.5); g.lineTo(W - R, H - B + 0.5); g.stroke();
        g.fillStyle = C.text; g.textAlign = 'center';
        for (const t of niceTicks(x0, x1, Math.max(3, Math.floor((W - L - R) / 60)))) g.fillText(tickNum(t), X(t), H - B + 4);
        if (disc) {
          const bw = Math.max(1, Math.min(18, (W - L - R) / Math.max(1, pts.length) * 0.7));
          for (const [x, y] of pts) { g.fillStyle = inR(x) && rows[0] && rows[0][3] ? C.fill : C.line; g.globalAlpha = inR(x) && rows[0] && rows[0][3] ? 0.85 : 0.9; g.fillRect(X(x) - bw / 2, Y(y), bw, H - B - Y(y)); }
          g.globalAlpha = 1;
        } else {
          if (rows[0] && rows[0][3]) {
            const s0 = lo === null ? x0 : Math.max(x0, lo), s1 = hi === null ? x1 : Math.min(x1, hi);
            if (s1 > s0) {
              g.fillStyle = C.fill; g.globalAlpha = 0.28; g.beginPath(); g.moveTo(X(s0), H - B);
              for (let i = 0; i <= 160; i++) { const x = s0 + (s1 - s0) * i / 160, y = distPdf(k, P, x); g.lineTo(X(x), Y(isFinite(y) ? y : top * 1.05)); }
              g.lineTo(X(s1), H - B); g.closePath(); g.fill(); g.globalAlpha = 1;
            }
          }
          g.strokeStyle = C.accent; g.lineWidth = 2; g.beginPath();
          let pen = false;
          for (const [x, y] of pts) { if (!isFinite(y)) { pen = false; continue; } if (pen) g.lineTo(X(x), Y(y)); else g.moveTo(X(x), Y(y)); pen = true; }
          g.stroke();
        }
        if (qx !== null && isFinite(qx) && qx >= x0 && qx <= x1) {
          g.strokeStyle = C.danger; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(X(qx) + 0.5, T); g.lineTo(X(qx) + 0.5, H - B); g.stroke(); g.setLineDash([]);
          g.fillStyle = C.danger; g.textAlign = X(qx) > W - 60 ? 'right' : 'left'; g.fillText((disc ? 'k = ' : 'x = ') + tickNum(qx), X(qx) + (X(qx) > W - 60 ? -4 : 4), T);
        }
        };
        paint(); onSize(distChart, paint, true);
      };
      // data or distributions
      const mData = tapButton({ text: tr('t.data.e5e429', 'Data', 'データ') }, () => setMode('data')), mDist = tapButton({ text: tr('t.distributions.71fff5', 'Distributions', '確率分布') }, () => setMode('dist'));
      const dataBox = el('div', { class: 'stat-data' });
      const setMode = (m) => {
        D.mode = m; save();
        for (const [b, k] of [[mData, 'data'], [mDist, 'dist']]) { b.classList.toggle('on', m === k); b.setAttribute('aria-pressed', String(m === k)); }
        dataBox.hidden = m !== 'data'; distBox.hidden = m !== 'dist';
        if (m === 'dist') { buildDist(); runDist(); } else run();
      };
      dataBox.append(chips, askBar, tryBar, el('div', { class: 'geo-size tool-choice' }, el('span', { class: 'geo-lbl', text: tr('t.columns.cf723c', 'Columns', '列') }), seg), table, tools, csvRow, pxRow, msg, modelRow, outs, chartBox, more, graph, hint);
      p.body.append(el('div', { class: 'seg stat-mode', role: 'group', 'aria-label': tr('t.statistics.2086b2', 'Statistics', '統計') }, mData, mDist), dataBox, distBox);
      digitsButton(p, 'stats'); digitsRefresh.stats = () => { if (D.mode === 'dist') runDist(); else run(); };
      // ((B-10 R6-01) another number format chosen while the statistics are open (or were): the texts written again, read the same
      statsFmtTo = (was) => { statsTextsTo(D, was, NF); pxIn.value = D.px; save(); showAsk(); setCols(D.cols); if (D.mode === 'dist') { buildDist(); runDist(); } };
      setCols(D.cols);
      setMode(D.mode);
      showAsk();
    });
    return p;
  }
  // ((2.3.0, NG-748) the ratios with every digit (a mile over a gallon, by their definitions), and each as the engine reads it (fuelAsk): the answer was
  // kept in the history as "36.19 mpg (US)", which the engine read as siemens, and "6.5 L/100 km" as 0.065 L·km: #n gave another quantity)
  const FUEL = [['km/L', 'km/L', ['1', '1'], 'km/L'], ['L/100km', 'L/100 km', null, 'L/(100 km)'], ['mpgUS', 'mpg (US)', ['1.609344', '3.785411784'], 'mi/gal'], ['mpgUK', 'mpg (UK)', ['1.609344', '4.54609'], 'mi/UK_gal']];
  /** @param {string} v the value, a number or in parentheses @param {string} a @param {string} b @returns {string} */
  const fuelAsk = (v, a, b) => {
    const u = (n) => FUEL.find((f) => f[0] === n)[3], from = a === 'L/100km' ? `100 km / (${v} L)` : `${v} ${u(a)}`;
    return QalcCore.vars.unitsKept(a === b ? `${v} ${u(a)}` : b === 'L/100km' ? `1 / (${from}) to L/(100 km)` : `(${from}) to ${u(b)}`);
  };
  // ((2.3.1, WA-3) the decimal x (above 0) in the unit a as a quotient { n, d } of decimals in the unit b, every digit of it: through JavaScript's numbers 10000000000000001 km/L was
  // 10000000000000000 km/L. It is rounded once, where it is shown
  const fuelQuot = (x, a, b) => {
    const N = QalcCore.numbers, r = (u) => { const f = FUEL.find((q) => q[0] === u)[2]; return f && f.map((t) => N.parseDec(t)); }, h = N.parseDec('100'), ra = r(a), rb = r(b);
    const k = ra ? { n: N.decMul(x, ra[0]), d: ra[1] } : { n: h, d: x }; // (km/L)
    return rb ? { n: N.decMul(k.n, rb[1]), d: N.decMul(k.d, rb[0]) } : { n: N.decMul(h, k.d), d: k.n };
  };
  // the parts of the world, for the converter's list (the Caucasus and Turkey with Asia, as the United Nations have them)
  const CURRENCY_AREAS = {
    asia: 'AED AFN AMD AZN BDT BHD BND CNY GEL HKD IDR ILS INR IQD IRR JOD JPY KGS KHR KPW KRW KWD KZT LAK LBP LKR MMK MNT MOP MVR MYR NPR OMR PHP PKR QAR SAR SGD SYP THB TJS TMT TRY TWD UZS VND YER'.split(' '),
    europe: 'ALL BAM BYN CHF CZK DKK EUR GBP GIP HUF ISK MDL MKD NOK PLN RON RSD RUB SEK UAH'.split(' '),
    south: 'ARS BOB BRL CLP COP FKP GYD PEN PYG SRD UYU VES'.split(' '),
    north: 'AWG BBD BMD BSD BZD CAD CRC CUP DOP GTQ HNL HTG JMD KYD MXN NIO PAB TTD USD XCD'.split(' '),
    africa: 'AOA BIF BWP CDF CVE DJF DZD EGP ERN ETB GHS GMD GNF KES KMF LRD LSL LYD MAD MGA MRU MUR MWK MZN NAD NGN RWF SCR SDG SLE SOS STN SZL TND TZS UGX XAF XOF ZAR ZMW'.split(' '),
    oceania: 'AUD FJD NZD PGK SBD TOP VUV XPF'.split(' ')
  };
  const KIND_ALIASES = { Speed: ['Speed', 'Velocity'], Mass: ['Mass', 'Weight'] };
  const JP_UNIT_KIND = { 坪: 'Area', 反: 'Area', 畝: 'Area', 町歩: 'Area', 歩: 'Area', 寸: 'Length', 尺: 'Length', 間: 'Length', 丈: 'Length', 里: 'Length', 町: 'Length',
    合: 'Volume', 升: 'Volume', 斗: 'Volume', 石: 'Volume', 勺: 'Volume', 匁: 'Mass', 貫: 'Mass', 斤: 'Mass', 両: 'Mass' };
  /** The kind of a unit in the converter: 坪 is an area, though the engine has it with the Japanese units @param {any} it @returns {string} */
  const unitKind = (it) => it._kind || JP_UNIT_KIND[it.name] || JP_UNIT_KIND[it.abbr] || Object.keys(KIND_ALIASES).find((k) => KIND_ALIASES[k].indexOf(it._top) >= 0) || it._top;
  const FUEL_UNITS = FUEL.map(([n, label]) => ({ name: n, abbr: label, title: '', _kind: 'fuel', _cat: 'fuel', _i: 0 }));
  // every unit to choose from; those of a kind, in the engine's order: the common ones first (a mile of the Japanese units with their kind)
  const convUnits = (kind) => (kind === 'fuel' ? FUEL_UNITS : (catalogs.units || []).filter((it) => (!kind || unitKind(it) === kind || it._top === kind) && !CONV_HIDE.has(it.name) && it._cat !== 'Volume/Fuel Economy').sort((x, y) => x._i - y._i));
  // ((2.3.0, NG-749) °C and °F as they are written, not oC and oF, the engine's names; Ω, not ohm)
  const unitShort = (it) => (/^[A-Z]{3}$/.test(it.name) && it.currency ? it.name : { eurocent: '¢ EUR', US_cent: '¢ USD' }[it.name] || (it.display && /[°Ω]/.test(it.display) ? it.display : it.abbr) || it.name);
  /** The name to show: キロメートル, ペルー・ソル, Sol peruano @param {any} it @returns {string} */
  const unitName = (it) => (JA && it._ja ? it._ja.split(' ')[0] : it.title) || '';
  /** What a unit measures, in words: pressure (not force, the kind it is in) @param {any} it */
  const unitMeasures = (it) => { const g = unitGroup(it); return g.includes('/') ? catName(g.split('/').pop()) : unitKindName(unitKind(it)); };
  const unitKindName = (kind) => (CONV_KINDS().find((k) => k[0] === kind) || [])[1] || catName(kind);
  // what can be converted into each other has one text here: a kind of the engine holds several (force and pressure, energy and power), all volumes are one (L, gal, cups)
  const unitGroup = (it) => (/^Volume\/(?:Cooking|Imperial Capacity|U\.S\. Capacity)$/.test(it._cat) ? 'Volume' : it._cat === 'Japanese Units' ? unitKind(it) : it._cat);
  /** The unit to put beside another when none was chosen, or one that it cannot be converted into: the usual ones first (PS: W, not J) @param {any} it @param {any[]} [of] the units to take it from */
  const unitBeside = (it, of) => {
    const list = (of || convUnits(unitKind(it))).filter((u) => u.name !== it.name && unitGroup(u) === unitGroup(it)), usual = own(COMMON_UNITS, unitGroup(it)) || [];
    return usual.map((s) => list.find((u) => (u.currency ? u.name : unitShort(u)) === s)).find(Boolean) || list[0] || it;
  };

  // ((2.3.1, D-180, the owner's requests of 12-25: currencies and units easy to find) choosing a unit, or one of the 148 currencies: a screen of its own in the place of the phone's long list. A box to
  // search in (the name or the sign, of every kind; for money also the country: Germany finds the euro, for every country goes with its currency), those chosen last, the usual ones, then all of the kind:
  // the units by what they measure, the currencies by part of the world
  const unitPick = { places: null, words: null, signs: new Map() }; // cache-ok: work (the names of the countries, and the signs, do not change while the app is open)
  /** What is typed and what it is looked for in, made alike: m² as m2, μ as u, no accents, small letters, hiragana as katakana, nothing between words @param {string} t */
  const plainText = (t) => String(t || '').normalize('NFKD').replace(/(?![\u3099\u309A])\p{M}/gu, '').normalize('NFC').toLowerCase().replace(/ß/g, 'ss').replace(/[μµ]/g, 'u').replace(/Ω|ω/g, 'ohm').replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).replace(/[\s・⋅·.'’ʻʼ‘/^_°()（）-]/g, '');
  /** The countries of each currency, in the language of the page and in English (none where the phone does not know their names) @returns {Map<string, string[]>} */
  const currencyPlaces = () => {
    if (unitPick.places) return unitPick.places;
    const names = [LANG, 'en'].map((l) => { try { return new Intl.DisplayNames([l], { type: 'region', fallback: 'none' }); } catch (e) { return null; } }), out = new Map();
    for (const [region, code] of Object.entries(REGION_CURRENCY)) { if (!out.has(code)) out.set(code, []); for (const n of names) { const w = n && n.of(region); if (w) out.get(code).push(w); } }
    return (unitPick.places = out);
  };
  /** $, ₫, ₹: the sign of a currency @param {string} code @returns {string} */
  const currencySign = (code) => {
    if (code === 'PEN') return 'S/'; // (Intl has none for the sol, nor for the boliviano: S/ found the seconds)
    if (code === 'BOB') return 'Bs';
    if (!unitPick.signs.has(code)) { let s = ''; try { s = new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' }).formatToParts(0).filter((x) => x.type === 'currency').map((x) => x.value).join(''); } catch (e) { s = ''; } unitPick.signs.set(code, s); }
    return unitPick.signs.get(code);
  };
  /** US$, HK$, S$: the other ways the sign of a currency is written, beside its short one @param {string} code @returns {string[]} */
  const currencyOtherSigns = (code) => {
    const k = code + ' long';
    if (!unitPick.signs.has(k)) { let s = ''; try { s = new Intl.NumberFormat('en', { style: 'currency', currency: code }).formatToParts(0).filter((x) => x.type === 'currency').map((x) => x.value).join(''); } catch (e) { s = ''; } unitPick.signs.set(k, s); }
    return [unitPick.signs.get(k)].concat(own({ USD: ['US$'], CAD: ['C$', 'CAD$'], AUD: ['AU$'], SGD: ['S$'], MXN: ['Mex$'], CNY: ['RMB'], GHS: ['₵'] }, code) || []);
  };
  /** The flag: the first two letters of a code are those of its country (PEN: PE), the euro has that of the EU @param {any} it */
  const unitFlag = (it) => (!it.currency || /^X/.test(it.name) ? '' : it.name === 'BTC' ? '₿' : String.fromCodePoint(...Array.from({ eurocent: 'EU', US_cent: 'US' }[it.name] || it.name.slice(0, 2), (c) => 0x1F1E6 + c.charCodeAt(0) - 65)));
  /** The usual ones of a kind: for money that of the region first @param {string} kind @param {any[]} list */
  const usualUnits = (kind, list) => (kind === 'Currency' ? [MY_CURRENCY].concat(COMMON_UNITS.Currency).map((c) => list.find((it) => it.name === c)) : [].concat(...Array.from(new Set(list.map(unitGroup)), (g) => own(COMMON_UNITS, g) || [])).map((s) => list.find((it) => unitShort(it) === s)))
    .filter((it, i, all) => it && all.indexOf(it) === i);
  /** The units chosen last, by their names (nothing but names: what is kept may be of another version) @returns {string[]} */
  const lastUnits = () => { const l = store.get('qalc.units.recent', []); return Array.isArray(l) ? l.filter((n) => typeof n === 'string') : []; };
  /** What is shown of a kind, in parts: [what the part is, its name, its units] @returns {[string, string, any[]][]} */
  const unitParts = (kind) => {
    const list = convUnits(kind), last = lastUnits().map((n) => list.find((it) => it.name === n)).filter(Boolean).slice(0, 5), byCode = (x, y) => (unitShort(x) < unitShort(y) ? -1 : 1);
    /** @type {[string, string, any[]][]} */
    const parts = [['last', tr('t.recently-used.cc5bc9', 'Recently used', '最近使った'), last]];
    if (list.length > 8) parts.push(['usual', tr('t.often-used.b4b8d1', 'Often used', 'よく使う'), usualUnits(kind, list)]);
    if (kind === 'Currency') {
      const A = CURRENCY_AREAS, of = (codes) => list.filter((it) => codes.includes(it.name)).sort(byCode);
      parts.push(['asia', tr('t.asia-and-the-middle-east.ba09bc', 'Asia and the Middle East', 'アジア・中東'), of(A.asia)], ['europe', tr('t.europe.576347', 'Europe', 'ヨーロッパ'), of(A.europe)], ['south', tr('t.south-america.b1ffb4', 'South America', '南米'), of(A.south)],
        ['north', tr('t.north-and-central-america.2703cd', 'North and Central America, the Caribbean', '北米・中米・カリブ海'), of(A.north)], ['africa', tr('t.africa.1d3511', 'Africa', 'アフリカ'), of(A.africa)], ['oceania', tr('t.oceania.364295', 'Oceania', 'オセアニア'), of(A.oceania)],
        ['other', tr('t.other-currencies.1aba38', 'Other currencies', 'その他の通貨'), list.filter((it) => !Object.values(A).some((l) => l.includes(it.name))).sort(byCode)]);
    } else for (const c of Array.from(new Set(list.map((it) => (it._cat === 'Japanese Units' ? 'Japanese Units' : it._cat))))) parts.push([c, catName(c.split('/').pop()), list.filter((it) => it._cat === c)]);
    return parts.filter((p) => p[2].length);
  };
  /** pulgadas → in: the words of units of the language of the page (words-es.js) @returns {Record<string, string>} */
  const unitWords = () => { if (!unitPick.words) { unitPick.words = {}; for (const p of String(((window.QCALC_WORDS || {})[LANG] || {}).units || '').split('|')) { const i = p.lastIndexOf('='); for (const w of p.slice(0, i).split(',')) unitPick.words[w] = p.slice(i + 1); } } return unitPick.words; };
  /** The units that what is typed fits, those of the kind first, each with its kind or the country it was found by, when that is not plain @param {string} kind @param {string} typed @param {boolean} only @returns {[any, string][]} */
  const unitFind = (kind, typed, only) => {
    const qs = plainText(typed), sign = typed.trim().normalize('NFKC'), usual = [MY_CURRENCY].concat(COMMON_UNITS.Currency), found = [];
    if (!qs && !typed.trim()) return [];
    // (the words of the calculation in this language find their units here too: pulgadas, grado)
    const said = own(unitWords(), typed.trim().toLowerCase());
    // (one of what is typed as many: soles, miles, pulgadas)
    const alike = [qs].concat(qs === 'feet' ? ['foot'] : /[a-z]{2}s$/.test(qs) ? [qs.slice(0, -1)] : [], /[a-z]{3}es$/.test(qs) ? [qs.slice(0, -2)] : []);
    for (const it of only ? convUnits(kind) : convUnits('').concat(FUEL_UNITS)) {
      const code = plainText(unitShort(it)), codes = [code, plainText(it.abbr), plainText(it.name)], names = [unitName(it), it._en, it.title].concat(it._ja ? it._ja.split(' ') : []).filter(Boolean);
      const whole = names.map(plainText), words = whole.concat(...names.map((n) => n.split(/[\s・（）()-]+/).map(plainText))).filter(Boolean), places = it.currency ? currencyPlaces().get(it.name) || [] : [];
      const mine = unitKind(it) === kind, often = usual.includes(it.name), group = [plainText(unitMeasures(it)), plainText(unitKindName(unitKind(it)))];
      const best = alike.map((q, i) => {
        const country = q && mine && places.find((p) => plainText(p) === q), begins = q && places.find((p) => plainText(p).startsWith(q)), has = q && places.find((p) => plainText(p).includes(q));
        const rank = unitShort(it) === sign ? 0 : it.currency && currencySign(it.name).toLowerCase() === sign.toLowerCase() ? 0.5 : it.currency && currencyOtherSigns(it.name).some((x) => x.toLowerCase() === sign.toLowerCase()) ? 0.6 : said && (it.abbr === said || it.name === said || unitShort(it) === said) ? 1 : !q ? -1 : codes.includes(q) ? 0.5 : country ? 0.9 : words.includes(q) ? 1
          : codes.some((c) => c.startsWith(q)) ? 2 : words.some((w) => w.startsWith(q)) ? 3 : begins ? 4 : whole.some((w) => w.includes(q)) ? (often ? 3 : 5) : has || q && group.includes(q) ? 6 : -1; // (圧力: the units of pressure)
        return { rank: rank < 0 ? 99 : rank + (i ? 0.2 : 0), by: rank === 0.9 ? country : rank === 4 ? begins : rank === 6 ? has || '' : '' };
      }).sort((x, y) => x.rank - y.rank)[0];
      if (best.rank < 99) found.push({ it, rank: best.rank + (mine ? 0 : best.rank < 1.5 ? 0.9 : 2.5), by: !mine ? unitMeasures(it) : best.by, at: often ? usual.indexOf(it.name) : 99 });
    }
    return found.sort((x, y) => x.rank - y.rank || x.at - y.at || unitShort(x.it).length - unitShort(y.it).length || x.it._i - y.it._i).slice(0, 60).map((f) => [f.it, f.by]);
  };
  /** Opens the screen; done gets what is tapped (Back: nothing) @param {{kind: string, now: string, only?: boolean}} o the kind, the one chosen now; only: no unit of another kind is found @param {(it: any) => void} done */
  function pickUnit(o, done) {
    const money = o.kind === 'Currency';
    const p = panel(money ? 'pick-currency' : 'pick-unit', money ? tr('t.choose-a-currency.be859f', 'Choose a currency', '通貨を選ぶ') : tr('t.choose-a-unit.57dcff', 'Choose a unit', '単位を選ぶ'), (p) => {
      const search = el('input', { class: 'search', type: 'search', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search',
        placeholder: money ? tr('t.search-country-name-or-code.2ad3fe', 'Search: country, name or code', '検索（国・通貨の名前・記号）') : tr('t.search-all-units-name-or.5b1cb5', 'Search all units: name or sign', '全部の単位から検索（名前・記号）') });
      const cats = el('div', { class: 'cats', role: 'group', 'aria-label': tr('t.go-to-a-part-of-the-list.d7f11e', 'Go to a part of the list', '一覧の場所へ移動') }), list = el('div', { class: 'cur-list' });
      p.body.append(el('div', { class: 'cur-head' }, search, QC.ui.band(cats, [tr('t.all-categories.060be0', 'All categories', '全分類'), tr('t.close.bbfa77', 'Close', '閉じる')])), list);
      const row = ([it, by]) => { const on = it.name === p.o.now; return el('button', { class: 'cur-row' + (on ? ' on' : ''), 'data-code': it.name, 'aria-current': on ? 'true' : null, onclick: () => { vibrate(); p.choose(it); } },
        ...(it.currency ? [el('span', { class: 'cur-flag', 'aria-hidden': 'true', text: unitFlag(it) })] : []), el('b', { text: unitShort(it) }), el('span', { class: 'cur-name' }, unitName(it), by ? el('small', { text: by }) : null)); };
      p.render = () => {
        const typed = search.value.trim();
        list.textContent = '';
        if (typed) {
          const found = unitFind(p.o.kind, typed, !!p.o.only);
          cats.hidden = true;
          list.append(found.length ? el('div', { class: 'cur-rows' }, ...found.map(row)) : el('div', { class: 'count', role: 'status', text: tr('t.nothing-found-try-another.86b0c2', 'Nothing found. Try another word.', '見つかりません。ほかの言葉で探してください。') }));
          return;
        }
        const parts = unitParts(p.o.kind), go = parts.filter(([id]) => id !== 'last' && id !== 'usual');
        cats.hidden = go.length < 2;
        cats.replaceChildren(...go.map(([id, name]) => el('button', { 'data-part': id, text: name, onclick: () => { const at = Array.from(list.children).find((x) => x instanceof HTMLElement && x.dataset.part === id); if (at) p.body.scrollTop += at.getBoundingClientRect().top - cats.getBoundingClientRect().bottom; } })));
        list.append(...parts.map(([id, name, its]) => el('section', { class: 'cur-part', 'data-part': id }, el('h2', { text: name }), el('div', { class: 'cur-rows' }, ...its.map((it) => row([it, '']))))));
      };
      search.addEventListener('input', () => { p.render(); p.body.scrollTop = 0; });
      search.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); const b = list.querySelector('.cur-row'); if (search.value.trim() && b instanceof HTMLElement) b.click(); }); // (the first found)
      p.search = search;
    });
    p.o = o; p.search.value = ''; p.render(); p.body.scrollTop = 0;
    p.choose = (it) => {
      store.persist('qalc.units.recent', [it.name].concat(lastUnits().filter((c) => c !== it.name)).slice(0, 30));
      closePanel(); done(it);
    };
  }

  // given: a value was put into qalc.conv for it (convertWith). ((2.3.0) with Convert above the keys (KM.pane, the same qalc.conv) it reads it too)
  function openConverter(given) {
    const p = panel('convert', tr('t.convert-units-and-currencies.7e4c55', 'Convert units and currencies', '単位・通貨の換算'), (p) => { buildConverter(p, false); });
    if ((given || KM.pane) && p.conv.ready) p.conv.load(); // (else it is read when the units have come)
    return p;
  }
  // ((2.3.1) from the card of what is new: the converter on money, with the list of the first currency open)
  QC.findCurrency = () => {
    const p = openConverter(), go = () => { for (const s of ['[data-kind=Currency]', '.cur-btn']) { const b = p.body.querySelector(s); if (b instanceof HTMLElement) b.click(); } };
    if (p.conv.ready) go(); else p.conv.then = go; // (the units are read the first time)
  };
  // ((2.3.0, feature/ui-230, proposal 1) the converter in the place of the input field, typed in with the keys (KM, 0086): the same boxes,
  // digits and answers as the tool, and = keeps the answer in the history, as "Keep it in the history" of the tool's sheet does
  function convertPane(entry) {
    const p = { body: el('section', { class: 'convpane', id: 'convpane', 'aria-label': tr('t.convert-units-and-currencies.7e4c55', 'Convert units and currencies', '単位・通貨の換算'), hidden: true }) };
    entry.after(p.body);
    buildConverter(p, true);
    return Object.assign(p.conv, { show: (on) => { const was = !p.body.hidden; p.body.hidden = !on; if (on && !was && p.conv.ready) p.conv.load(); } });
  }
  // the converter in a panel, or in its pane (pane: the keys type into it)
  function buildConverter(p, pane) {
      // ((2.3.1, WA-1, WA-3) from and text: the box typed in, and what was typed there. Every sum is made of them alone; what the other box shows is written there and never read again
      // (rounded, it was the value of the next sum after a swap: 6000 km/L was 5988.02, 1 km was 0.99999999639936 km). at: the box the keys type into
      const C = { kind: 'Length', from: 'a', text: '1', at: 'a', keep: false, early: false, gen: QalcCore.async.latest('convert'), units: [] };
      // (vb: the value typed in the second box, when the first follows it; ((2.2.1, fix/convert-answer-221, CV-2) until then not kept)
      // ((2.3.0, NG-741) while the units are still on their way from the engine (the first time) nothing is kept nor converted: the units chosen last were
      // written over by none; load does both when they have come)
      const ready = () => !!(p.conv && p.conv.ready);
      const save = () => ready() && store.persist('qalc.conv', Object.assign({ kind: C.kind, a: uA.value, b: uB.value, va: vA.value }, C.from === 'b' ? { vb: vB.value } : {}));
      // ((2.2.1, stage 3, K4) another number format: the value written in it, and converted again
      store.onFormat('qalc.conv', () => (C.from === 'b' ? { va: vA.value, vb: vB.value } : { va: vA.value }), (v) => { const b = C.from === 'b'; vA.value = v.va; if (b) vB.value = v.vb; (b ? vB : vA).dispatchEvent(new Event('input', { bubbles: true })); });
      const mode = pane ? 'none' : 'decimal';
      const vA = el('input', { 'data-bk': 'conv', type: 'text', inputmode: mode, autocapitalize: 'off', spellcheck: 'false', value: '1', 'aria-label': tr('t.value-to-convert.99202d', 'Value to convert', '換算する値') });
      const vB = el('input', { 'data-bk': 'conv', type: 'text', inputmode: mode, autocapitalize: 'off', spellcheck: 'false', 'aria-label': tr('t.converted-value.448b80', 'Converted value', '換算した値') });
      const uA = el('select', { 'aria-label': tr('t.unit-of-the-first-value.8fa59c', 'Unit of the first value', '1 つめの単位') }), uB = el('select', { 'aria-label': tr('t.unit-of-the-second-value.a15dbc', 'Unit of the second value', '2 つめの単位') });
      // ((2.3.1, D-180) a button in the place of each of the phone's lists: it opens the screen where a unit is found by its name or sign, and a currency by its country (pickUnit). The list
      // stays behind it, and holds what is chosen as before
      const faces = [uA, uB].map((sel, i) => ({ sel, btn: tapButton({ class: 'cur-btn', 'aria-haspopup': 'dialog' }, () => { if (ready()) pickUnit({ kind: C.kind, now: sel.value }, (it) => picked(i, it)); }) }));
      // (the other box follows where it must: a unit of another kind, or one that the other cannot be converted into, as PS beside J)
      const picked = (i, it) => {
        const kind = unitKind(it), other = [uB, uA][i], was = C.units.find((u) => u.name === other.value);
        if (kind === C.kind && it.name === faces[i].sel.value) return;
        const beside = kind === C.kind && was && unitGroup(was) === unitGroup(it) ? was : unitBeside(it);
        if (kind !== C.kind) first();
        setKind(kind, i ? [beside.name, it.name] : [it.name, beside.name]); choose(); save(); convert();
      };
      const face = () => { for (const { sel, btn } of faces) {
        const it = C.units.find((u) => u.name === sel.value);
        sel.hidden = true;
        if (!it || btn.dataset.code === it.name) continue;
        btn.dataset.code = it.name; btn.setAttribute('aria-label', sel.getAttribute('aria-label') + tr('t.x.ceca32', ': ', '：') + (unitName(it) ? unitName(it) + ' (' + shortOf(it) + ')' : shortOf(it)));
        btn.replaceChildren(...(it.currency ? [el('span', { class: 'cur-flag', 'aria-hidden': 'true', text: unitFlag(it) })] : []), el('b', { text: shortOf(it) }), el('span', { class: 'cur-name', text: unitName(it) }));
        whole(btn);
      } };
      // (a name that has no room in two lines is not cut: the flag and the sign say it, and the name is on the screen where it is chosen)
      const whole = (btn) => { const n = btn.querySelector('.cur-name'); if (!n || !btn.offsetWidth) return; n.hidden = false; n.hidden = n.scrollHeight > n.clientHeight + 1 || n.scrollWidth > n.clientWidth + 1; };
      if (window.ResizeObserver) { const see = new ResizeObserver((seen) => { for (const x of seen) whole(x.target); }); for (const { btn } of faces) see.observe(btn); }
      const swap = tapButton({ class: 'btn conv-swap', 'aria-label': tr('t.swap-the-units.f176ca', 'Swap the units', '単位を入れ替える'), text: '⇅' }, () => {
        const ua = uA.value; uA.value = uB.value; uB.value = ua;
        const va = vA.value; vA.value = vB.value; vB.value = va; C.from = C.from === 'a' ? 'b' : 'a'; C.at = 'a'; // (the two amounts change places with their units: the one typed is still the one typed)
        face(); choose(); save(); convert();
      });
      const kinds = el('div', { class: 'geo-chips conv-kinds', role: 'group', 'aria-label': tr('t.kind-of-units.0021bf', 'Kind of units', '単位の種類') });
      const other = el('select', { 'aria-label': tr('t.other-kinds.c8a22e', 'Other kinds', 'ほかの種類') });
      const recentRow = el('div', { class: 'rev-ex conv-recent' });
      const outs = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const rates = el('div', { class: 'form-hint conv-rates' });
      const rowA = el('div', { class: 'conv-row' }, vA, uA, faces[0].btn), rowB = el('div', { class: 'conv-row' }, vB, uB, faces[1].btn);
      if (pane) {
        kinds.append(other);
        p.body.append(QC.ui.band(kinds, [tr('t.all-categories.060be0', 'All categories', '全分類'), tr('t.close.bbfa77', 'Close', '閉じる')]), el('div', { class: 'cp-rows' }, el('div', { class: 'cp-row' }, uA, faces[0].btn, vA), el('div', { class: 'cp-row' }, uB, faces[1].btn, vB), swap), msg, rates);
      } else p.body.append(kinds, el('div', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.other-kinds.c8a22e', 'Other kinds', 'ほかの種類') }), other),
        rowA, el('div', { class: 'conv-mid' }, swap), rowB, msg, outs, rates, recentRow,
        el('div', { class: 'form-hint', text: tr('t.type-in-either-box-the-other.7ad83a', 'Type in either box: the other follows. A value can be an expression (1/3, 2 + 3). Tap the result to keep it, put it into the field or copy it.', 'どちらの欄に入れても、もう一方が換算されます。値は式でもかまいません（1/3、2 + 3）。結果をタップすると、履歴に残す・入力欄に入れる・コピーができます。') }));
      const fmtOut = (t) => toDisplay(String(t).replace(/^-/, '−'));
      if (!pane) digitsButton(p, 'convert');
      const others = digitsRefresh.convert; // (the tool and the pane: both follow the digits chosen)
      digitsRefresh.convert = () => { if (others) others(); convert(); };
      const unitsOf = convUnits, shortOf = unitShort;
      const label = (it) => shortOf(it) + (unitName(it) ? '  ' + unitName(it) : '');
      const findUnit = (list, wants) => list.find((it) => wants.some((w) => it.name === w || it.abbr === w)) || null;
      const setKind = (kind, keepUnits) => {
        C.kind = kind;
        const list = unitsOf(kind), own = keepUnits && keepUnits[0];
        // (the unit of an answer that the list leaves out: at its end, never another unit in its place)
        if (own && !list.some((u) => u.name === own)) { const u = (catalogs.units || []).find((x) => x.name === own); if (u) list.push(u); }
        C.units = list;
        for (const sel of [uA, uB]) { sel.textContent = ''; for (const it of list) sel.append(el('option', { value: it.name, text: label(it) })); }
        const def = CONV_KINDS().find((k) => k[0] === kind);
        const kept = (i) => keepUnits && list.find((u) => u.name === keepUnits[i]), a0 = kept(0) || def && findUnit(list, def[2]) || (usualUnits(kind, list)[0] || list[0]), d0 = def && findUnit(list, def[3]);
        const b0 = kept(1) || (a0 && (d0 && d0 !== a0 && unitGroup(d0) === unitGroup(a0) ? d0 : unitBeside(a0, list)));
        if (a0) uA.value = a0.name; if (b0) uB.value = b0.name;
        kinds.querySelectorAll('button').forEach((b) => { const on = b.dataset.kind === kind; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
        other.value = CONV_KINDS().some((k) => k[0] === kind) ? '' : kind;
        rates.textContent = '';
        if (pane) { const on = kinds.querySelector('.on'); if (on) kinds.scrollLeft = on.offsetLeft - (kinds.clientWidth - on.offsetWidth) / 2; }
        face();
        if (kind === 'Currency') ratesLine();
        save();
      };
      const ratesLine = () => { rates.textContent = ''; rates.append(tr('t.exchange-rates-updated.1734aa', 'Exchange rates updated: ', '為替レートの更新：') + fmtTime(ratesTime) + ' ', el('a', { href: '#', text: tr('t.update-now.c4cbac', 'Update now', '今すぐ更新'), onclick: (e) => { e.preventDefault(); openRates(); } })); };
      // ((2.2.1, fix/convert-ignored-221, UL-14) what the engine left out of the value is said, as the calculator does: 1.2.3 was converted as
      // 1.23 with no word
      // ((2.3.0, NG-750) and that the rates are old)
      const leftOut = (r) => { const left = (r.messages || []).filter((x) => x && (isNote(x, 'left') || isNote(x, 'rates'))); const t = left.length ? '⚠ ' + left.map((x) => localMessage(x.text)).join(' ') : ''; if (t ? msg.textContent !== t : msg.textContent === C.told) msg.textContent = t; C.told = t; }; // ((2.3.2, TB-7) the same note is not written again: a screen reader said that the rates are old at every key)
      const convert = QC.fn.answersOf([outs], async () => {
        if (!ready()) return;
        const seq = C.gen.next(), dst = C.from === 'a' ? vB : vA, su = C.from === 'a' ? uA.value : uB.value, du = C.from === 'a' ? uB.value : uA.value;
        if (!C.told || msg.textContent !== C.told || C.kind !== 'Currency' || !C.text.trim()) msg.textContent = '';
        outs.textContent = '';
        if (C.kind === 'Currency') ratesLine(); // ((NG-750) the time of the rates of now: they may have come while this was open)
        const raw = C.text.trim();
        if (!raw) { dst.value = ''; C.keep = false; fit(); return; }
        if (QalcCore.box.unread(normalizeExpr(raw))) { dst.value = ''; C.keep = false; msg.textContent = trf('t.cannot-be-read-as-a-value.ab783c', 'Cannot be read as a value: “{0}”', '値として読めません：「{0}」', clip(raw, 30)); return; } // ((2.2.1, RW-10) "(" km was 0 mi)
        // ((2.4.0, G-4) what is typed is read once, here, in the engine's form, and the value shown and the expression kept are both made from it: with "," set the fuel read 1.250 km/L as 1250 for the
        // screen and as 1.25 for its expression, 1,000 times apart
        // ((2.3.1, T-02) a number with its digits grouped (1,234.5) is the number, as in every other tool: until then "This cannot be converted")
        // (as typed, its zeros at the end too: the line of the history of 1.50 km is 1.50 km, U107)
        const N = QalcCore.numbers, box = /^[\d.,'’\u00a0\u202f −-]+$/.test(raw) ? N.readCell(raw, NF) : null, v0 = box ? N.exprText(box) : asRead(raw); // regex-ok: only digits and separators
        if (C.kind === 'fuel') {
          const auto = { m: 'dec', n: 2, least: true }, typed = box ? N.parseDec(box) : null;
          let x = typed;
          // ((2.1.0, B-10 R3-13, D-035) an expression (1/3, 2 + 3, 100 / 6.5) as in the other kinds: worked out by the engine, and taken
          // only as a number without a unit, finite and above 0 (it was refused: a number only)
          if (!x) {
            const r = await Bridge.send('calc', { expr: v0, opts: engineOpts.value({ approx: 'approx', grouping: false, base: 10, notation: 'auto', fraction: 'decimal', mixed_units: false, units: 'none', precision: Math.max(20, digitsPrecision('convert', auto)) }), timeout: 3000 });
            if (!C.gen.current(seq)) return;
            const k = kindOf(r), res = k.kind === 'value' ? k.last : '';
            if (k.kind === 'absent') { dst.value = ''; C.keep = false; msg.textContent = Bridge.noAnswer(k.why); return; } // (NG-303)
            const m = /^([−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[−+-]?\d+)?)$/.exec(res);
            x = m ? N.parseDec(m[1].replace(/−/g, '-')) : null;
            leftOut(r); // (UL-14)
          }
          if (!decIs(x, '>', 0)) { msg.textContent = tr('t.enter-a-number-above-0-such.efb87c', 'Enter a number above 0, such as 15', '15 のように、0 より大きい数を入れてください'); dst.value = ''; C.keep = false; return; }
          // (fuel economy: 2 decimals, recommended, without zeros at the end)
          const q = fuelQuot(x, su, du), rule = digitsRule('convert', auto), size = (d) => N.decText({ m: d.m, e: 0 }).length + d.e;
          // (RT-2: a value of more than 40 digits with its power of ten, as the engine writes it: 1E100000 km/L filled the box and the history with 100,000 digits)
          const order = size(q.n) - size(q.d), far = order > 40 && N.parseDec(N.sigText(N.decQuotText(q.n, N.dec(q.d.m, q.d.e + order), 30), 8)), fd = far && N.cutZeros(String(far.m));
          const t = far ? fd[0] + (fd[1] ? '.' + fd.slice(1) : '') + 'E' + (order + size(far) - 1) : ruleDigits(N.decQuotText(q.n, q.d, Math.max(0, 1 - order) + rule.n + 25), rule), shown = N.parseDec(t);
          dst.value = fmtOut(t);
          const w = /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(v0) ? v0 : '(' + v0 + ')'; // (CV-5: the engine's form; with "," set 6,45 L was two values)
          showRow(fmtOut(size(x) > 40 ? v0 : typed ? N.decText(x) : N.sigText(N.decText(x), 10)) + ' ' + FUEL.find((f) => f[0] === su)[1], fmtOut(t) + ' ' + FUEL.find((f) => f[0] === du)[1], fuelAsk(w, su, du), !shown || N.decCmp(N.decMul(shown, q.d), q.n) !== 0);
          return;
        }
        // ((2.1.0, fix/convert-whole, B-10 R3-07) the whole value in the unit: an expression in parentheses (2 + 3 m to cm was 2 + 300 cm,
        // shown 300 + 200 m⁻¹ as a ratio: the unit on the 3 only); a plain number as it is (5 m to cm in the history)
        const whole = (t) => { if (t[0] !== '(') return false; let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '(') d++; else if (t[i] === ')' && --d === 0) return i === t.length - 1; } return false; };
        const v = /^[−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[−+-]?\d+)?$/.test(v0) || whole(v0) ? v0 : '(' + v0 + ')';
        const A = C.units.find((u) => u.name === su) || { abbr: su, name: su }, B = C.units.find((u) => u.name === du) || { abbr: du, name: du };
        // the number in the second unit: the ratio of the two amounts (no unit to read back; also for
        // currencies, which the engine may show with a symbol); temperatures (with their zero points)
        // with "to"
        const temp = C.kind === 'Temperature';
        // ((2.3.0, NG-361) the units chosen are units, whatever names the user has given: with m := 2 the metre was the 2, and 7.5 m was 3.75 cm. One whose whole name is the user's and
        // that has no longer one (mi := 11) cannot be written: not converted)
        const unit = QalcCore.vars.unitsKept, ua = unit(C.kind === 'Currency' ? A.name : (A.typed || A.abbr)), ub = unit(C.kind === 'Currency' ? B.name : (B.typed || B.abbr)), taken = QalcCore.vars.unitTaken(ua) || QalcCore.vars.unitTaken(ub);
        // ((2.3.1, NG-176) money by the rate that "to" gives (fxRateText): the line that = keeps in the history is worked out so
        const money = C.kind === 'Currency', notes = /** @type {any[]} */ ([]), rate = money && !taken ? await fxRateText(ua, ub, notes) : '';
        if (!C.gen.current(seq)) return;
        const pace = (u) => /^min\/(?:km|mi)$/.test(u.abbr); // (UL-2: 5 min/km is 12 km/h, one over it, as the field reads it; the list of speeds offers both, and it was "This cannot be converted")
        const q = temp ? `(${v} (${ua})) to ${unit(B.name)}` : rate ? `${v} * ${rate}` : pace(A) !== pace(B) ? `1 / ((${v} ${ua}) * (1 ${ub}))` : `(${v} ${ua}) / (1 ${ub})`; // (beside its number a unit is one, whatever its letters: 1 ch with c and h given)
        const expr = `${v} ${ua} to ${ub}`;
        // the digits (feature/screen-digits): currencies with 2 decimals more than the smallest unit of the
        // currency converted to (the zeros at the end shown up to that unit, as money: 0.60 USD, 155.2 JPY), the
        // other kinds 8 significant digits (an exact answer in full); the engine works with 12 digits more (with
        // decimals: also as many as the size of the answer, found the first time)
        // ((2.3.1, NG-177) by its code: the dollar is "$" in the engine's list, and had 8 digits. (NG-178) An amount below one with 4 significant digits: 1 Iranian rial was 0 yen)
        const cur = money && /^[A-Z]{3}$/.test(B.name);
        let auto = cur ? { m: 'dec', n: currencyDecimals(B.name) + 2 } : { m: 'sig', n: 8 };
        // ((2.3.0, NG-755) below absolute zero: said, not converted (−300 °C was −26.85 K)
        if (temp) {
          const pk = await Bridge.kelvins(`(${v} (${ua}))`);
          if (!C.gen.current(seq)) return;
          if (pk && pk.num < 0) { dst.value = ''; C.keep = false; msg.textContent = Bridge.tooColdText(); fit(); return; }
        }
        const ask = (prec) => Bridge.send('calc', { expr: q, opts: engineOpts.value({ approx: 'approx', grouping: false, fraction: 'decimal', mixed_units: false, units: 'none', precision: prec }), timeout: 3000 }); // digits-ok: the digits of the converter (digitsRule). ((2.2.1, CV-4) not the decimal places of the calculator: with 0 of them 0.0123 kg was "= 0 lb", and the next calculation got 0
        const answer = (r) => { const k = kindOf(r); return (k.kind === 'value' ? k.last : '').match(/^([−-]?[\d.]+(?:E[−+-]?\d+)?)\s*(°?[A-Za-zµ°]*)$/); };
        const p1 = digitsPrecision('convert', auto, Math.abs(boxAmount(raw)) || 0);
        let r = taken ? { ok: false, refused: true, messages: [] } : await ask(p1);
        if (!C.gen.current(seq)) return;
        let m = answer(r);
        if (m && cur && /^[−-]?0\./.test(m[1]) || m && cur && /E[−-]/.test(m[1])) auto = { m: 'sig', n: 4 };
        if (m) {
          const p2 = digitsPrecision('convert', auto, Math.abs(Number(m[1].replace('−', '-'))));
          if (p2 > p1) { r = await ask(p2); if (!C.gen.current(seq)) return; m = answer(r); }
        }
        const none = kindOf(r);
        if (!m || (!temp && m[2])) { msg.textContent = (none.kind === 'absent' ? Bridge.noAnswer(none.why) : localMessage(r.error)) || tr('t.this-cannot-be-converted.5ff110', 'This cannot be converted: check the value', '換算できません。値を確かめてください'); dst.value = ''; C.keep = false; return; }
        leftOut({ messages: notes.concat(r.messages || []).filter((x, i, all) => x && all.findIndex((y) => y && y.text === x.text) === i) });
        const rule = digitsRule('convert', auto);
        // (an exact answer is shown in full when the digits are the recommended ones: 1 acre = 4046.8564224 m²)
        let num = !rule.chosen && !cur && !r.approx ? m[1] : (roundDigits(m[1], rule.m, rule.n, rule.zeros, rule.minDec) || m[1]).replace(/^-/, '−');
        if (cur && !rule.chosen) { const k = currencyDecimals(B.name), f = (num.split('.')[1] || '').length; if (k > f && !/E/.test(num)) num += (f ? '' : '.') + '0'.repeat(k - f); }
        dst.value = fmtOut(num);
        showRow(toDisplay(v) + ' ' + shortOf(A), fmtOut(num) + ' ' + shortOf(B), expr, num.replace('−', '-') !== m[1].replace('−', '-') || r.approx);
      }, 150, C.gen);
      // (rounded: ((2.2.1, CV-4) the value shown is not the whole one: kept with ≈, and #n of it is the whole; undefined for the fuel, worked out here)
      const showRow = (from, to, expr, rounded) => {
        const value = { ask: expr, base: 10, rounded }, sign = rounded ? '≈ ' : '= '; // ((NG-746) = only for the whole value)
        fit();
        if (C.keep) { // ((2.3.0) = of the pane)
          C.keep = false; $('#status').textContent = from + tr('t.x.d3bc9a', ', ', '、') + sign + to; // ((2.3.2, TB-6) said, as the answer of a calculation: until then only "Kept in the history")
          const now = C.gen.now();
          keepAsAns(expr, () => keepResult({ expr, shown: sign + to, value, isans: true })).then(() => { if (C.gen.current(now)) choose(); });
        }
        const node = tapButton({ class: 'geo-row tool-main' }, () => { resultSheet({ title: from, expr, shown: sign + to, copy: to, value }); });
        node.append(el('span', { class: 'geo-name', text: from }), el('span', { class: 'geo-val', text: sign + to }));
        outs.append(node);
        // the pair, remembered (the four last)
        const pair = { kind: C.kind, a: uA.value, b: uB.value };
        const list = (store.get('qalc.conv.recent', []) || []).filter((q) => !(q.kind === pair.kind && q.a === pair.a && q.b === pair.b));
        list.unshift(pair);
        store.persist('qalc.conv.recent', list.slice(0, 4));
        showRecent();
      };
      const showRecent = () => {
        recentRow.textContent = '';
        const list = (store.get('qalc.conv.recent', []) || []).filter((q) => q && q.kind && q.a && q.b);
        if (!list.length) return;
        const abbr = (kind, name) => (kind === 'fuel' ? (FUEL.find((f) => f[0] === name) || [0, name])[1] : shortOf((catalogs.units || []).find((u) => u.name === name) || { abbr: name }));
        recentRow.append(el('span', { class: 'area-lbl', text: tr('t.used-last.dc7bc0', 'Recent: ', '最近：') }),
          // ((1.18.1, found by the search for buttons that do nothing) the pair on the screen (always the first) is marked as chosen: a
          // tap on it changed nothing, and nothing said that it was the one shown)
          ...list.map((q) => { const on = q.kind === C.kind && q.a === uA.value && q.b === uB.value; return tapButton({ class: 'area-chip' + (on ? ' on' : ''), 'aria-pressed': String(on), text: abbr(q.kind, q.a) + ' → ' + abbr(q.kind, q.b) }, () => { first(); setKind(q.kind, [q.a, q.b]); convert(); }); }));
      };
      // (another kind, another pair: the value typed is the one of the first box)
      const first = () => { if (C.from === 'b') vA.value = C.text; C.from = C.at = 'a'; };
      const typedIn = (at) => { C.from = C.at = at; C.text = field().value; C.keep = false; C.early = !ready(); save(); convert(); };
      vA.addEventListener('input', () => typedIn('a'));
      vB.addEventListener('input', () => typedIn('b'));
      // ---- the pane: the box the keys type into (C.at), its value taken as a whole at first (what is typed takes its place, an operator
      // goes on from it), and the numbers smaller when they are long
      const field = () => (C.at === 'b' ? vB : vA);
      const mark = () => { vA.parentNode.classList.toggle('on', C.at === 'a'); vB.parentNode.classList.toggle('on', C.at === 'b'); };
      const choose = () => { if (!pane) return; mark(); const f = field(); f.setSelectionRange(0, f.value.length); CF.navSel = f; };
      const fit = () => { if (pane) for (const f of [vA, vB]) { f.style.fontSize = ''; for (let n = 24; n >= 12 && f.scrollWidth > f.clientWidth; n--) f.style.fontSize = n + 'px'; f.classList.toggle('cp-cut', f.scrollWidth > f.clientWidth); } }; // ((2.3.1) smaller until the whole of it is in the box: 1 px too long, 140468,2368 ended in "…" at 360 px)
      if (pane) onSize(histEl, () => histEl.classList.toggle('h-none', histEl.clientHeight < 24), false, 'conv'); // (no room for a line of the history: nothing of it to touch or read)
      if (pane) onSize(vA, fit, true); // ((2.3.0, NG-846) the phone turned: as large as fits the box now)
      const keep = () => { C.gen.next(); C.keep = true; convert(); }; // (the answer still on its way is that of the value before: not kept in place of this one)
      if (pane) for (const [f, at] of [[vA, 'a'], [vB, 'b']]) {
        f.addEventListener('focus', () => { if (C.at !== at) { C.at = at; choose(); } });
        f.addEventListener('click', () => { if (CF.navSel !== f || f.selectionStart === f.selectionEnd) CF.navSel = null; });
        f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); keep(); } });
      }
      uA.addEventListener('change', () => { face(); save(); convert(); });
      uB.addEventListener('change', () => { face(); save(); convert(); });
      // ((2.2.1, fix/random-walk-221, RW-3) the first box is the one converted from before the kind is kept (setKind): it was kept with the second box
      // typed in before, and the app started again showed that box, not the values seen
      other.addEventListener('change', () => { if (other.value) { first(); setKind(other.value); convert(); } });
      // what is kept, shown: when the converter is made, and when an answer is given to it (convertWith: ((2.2.1, CV-3) until then only when it
      // was made, and a unit without a second one was not taken: 5 g came as 5 kg = 11.02 lb)
      const lastConv = () => store.kept('qalc.conv', null) || {};
      const values = (saved) => { const b = typeof saved.vb === 'string'; vA.value = typeof saved.va === 'string' ? saved.va : '1'; vB.value = b ? saved.vb : ''; C.from = C.at = b ? 'b' : 'a'; C.text = field().value; choose(); };
      const load = () => {
        const saved = lastConv(), early = C.early;
        C.early = false;
        if (!early) values(saved); // (typed before the units came: it stays, with = if it was pressed)
        setKind(saved.kind || 'Length', saved.a ? [saved.a, saved.b] : null);
        convert();
      };
      values(lastConv()); // ((NG-741) at once, and chosen: 5 typed before the units came was 51)
      QC.listing(msg, { wait: tr('t.loading-the-units.542677', 'Loading the units…', '単位を読み込み中…'), failed: tr('t.could-not-load-the-units.3c04bc', 'Could not load the units', '単位を読み込めませんでした'), again: tr('t.try-again.042c86', 'Try again', 'もう一度読み込む') }, () => loadCatalog('units'), () => {
        for (const x of kinds.querySelectorAll('.geo-chip')) x.remove(); // (tried again: what was made the first time)
        other.textContent = '';
        // (the pane: money right after length, the two used most in sight without scrolling)
        for (const [k, name] of pane ? CONV_KINDS().sort((x, y) => { const at = (k) => (k === 'Length' ? 0 : k === 'Currency' ? 1 : 2); return at(x[0]) - at(y[0]); }) : CONV_KINDS()) {
          if (k !== 'fuel' && !unitsOf(k).length) continue;
          kinds.insertBefore(tapButton({ class: 'geo-chip', 'data-kind': k, 'aria-pressed': 'false', text: name }, () => { first(); setKind(k); choose(); convert(); }), pane ? other : null);
        }
        const tops = Array.from(new Set((catalogs.units || []).map((it) => it._top))).filter((t) => t && !CONV_KINDS().some((k) => (KIND_ALIASES[k[0]] || [k[0]]).indexOf(t) >= 0)).sort((x, y) => catName(x).localeCompare(catName(y)));
        other.append(el('option', { value: '', text: tr('t.choose.c3b69e', 'Choose…', '選ぶ…') }), ...tops.map((t) => el('option', { value: t, text: catName(t) })));
        showRecent();
        p.conv.ready = true;
        load();
        if (p.conv.then) { p.conv.then(); p.conv.then = null; }
      });
      p.conv = { vA, vB, uA, uB, setKind, load, ready: false, then: null, field, keep,
        typed: () => { CF.navSel = null; field().dispatchEvent(new Event('input', { bubbles: true })); } };
  }

