  // The result of a history line as an expression in x (x³ − 3x, 3x² + C), or null: not for numbers, equations, comparisons, matrices or
  // results that cannot be inserted. "+ C" of an indefinite integral is left out.
  function functionOfX(h) {
    if (h.cmp || h.cut) return null;
    let t = insertText(h);
    if (t === null || t.length > 2000 || /[[\]=<>≤≥≠]/.test(t) || / (?:or|and) /.test(t)) return null;
    if (outerParens(t)) t = t.slice(1, -1);
    t = t.replace(/\s*\+\s*C$/, '');
    return hasX(t) ? t : null; // 3x and x³ count, x2 is another name
  }
  // "(x + 1)" but not "(x + 1)(x − 1)": the first parenthesis is closed by the last character
  function outerParens(t) {
    if (t[0] !== '(' || t[t.length - 1] !== ')') return false;
    for (let i = 0, d = 0; i < t.length; i++) if (t[i] === '(') d++; else if (t[i] === ')' && --d === 0) return i === t.length - 1;
    return false;
  }
  // ------------------------------------------------- next steps and details (1.15.0)
  // The owner's design of 11-23 10:46. Under the newest answer, a row of buttons for what is often done next with it
  // (setting "Suggest the next steps", on at first): by the kind of the answer, at most 6, in a row that scrolls
  // sideways. A button that calculates puts its expression into the field and calculates it as a new line of the
  // history (factor: "(x^2 − 1) to factors"); Graph opens the graph, Details the sheet of details, Convert… the
  // conversion of units. What the engine has no function or conversion for here (expand; a fraction, a decimal, the
  // scientific notation: "to sci" and the like give way to the settings of the display) is worked out with those
  // settings for once, and kept as a line with a note ("Expanded", "As a fraction").
  const POLY_X = /^[\dx\s+\-−×*/^().·⁰¹²³⁴⁵⁶⁷⁸⁹]+$/u; // (a polynomial or a quotient of them in x)
  const UNIT_RES = /^\(?[−-]?\d[\d.]*(?:E[−-]?\d+)?\)?\s+[^\d\s()[\]][^()[\]]*$/u; // ("5 m", "27.78 m/s", "3 mi + 188 yd")
  function nextSteps(h) {
    // ((1.18 ①) an equation the steps can be written for: Steps only; a derivative: Steps after Details, in place of Integral)
    const sj = stepJob(h), STEP = { id: 'steps', label: tr('t.steps.cdde4f', 'Steps', '途中式') };
    // ((2.6.0, D-276) a quotient below 10, 3200 ÷ 4800: in per cent, first in the row; × 100 need not be typed)
    const pc = percentStep(h);
    if (sj && sj.kind !== 'diff') return pc ? [pc, STEP] : [STEP];
    if (!h || h.cut || h.big || h.cmp || typeof h.result !== 'string' || Number(h.base) !== 10) return []; // num-ok: count
    let t = insertText(h);
    if (!t) return [];
    const D = { id: 'details', label: tr('t.details.dc3dec', 'Details', '詳しく') };
    const mat = parseMatrix(t);
    if (mat) {
      const n = mat.rows.length, m = mat.rows[0].length, out = [];
      if (n === m && n > 1) {
        out.push({ id: 'det', label: tr('t.determinant.41aa45', 'Determinant', '行列式'), expr: `det(${t})` }, { id: 'inv', label: tr('t.inverse.bbe739', 'Inverse', '逆行列'), expr: `inverse(${t})` });
        if (n <= 6) out.push({ id: 'eig', label: tr('t.eigenvalues.79c996', 'Eigenvalues', '固有値'), expr: `solve(det(${t} − x × identity(${n})) = 0)` });
      }
      out.push({ id: 'tr', label: tr('t.transpose.fa2574', 'Transpose', '転置'), expr: `transpose(${t})` });
      return out;
    }
    const fx = functionOfX(h);
    if (fx) {
      // ((1.22.0, 3) the table of values after the graph)
      // ((2.3.1, D-227) Solve = 0 beside Details, in sight on every phone: it was the last, six buttons to the right)
      const out = [D, { id: 'solve', label: tr('t.solve-0.dd3092', 'Solve = 0', '= 0 を解く'), expr: `solve(${fx} = 0)` }, { id: 'graph', label: tr('t.graph.9a7405', 'Graph', 'グラフ') }, { id: 'vtable', label: tr('t.table-of-values.1ce7f3', 'Table of values', '値の表') }];
      const poly = POLY_X.test(fx);
      if (poly) out.push(/\)\s*(?:[(\^×*·²³⁴⁵⁶⁷⁸⁹]|$)/u.test(fx) ? { id: 'expand', label: tr('t.expand.9869e5', 'Expand', '展開'), expr: fx, opts: { structuring: 'expand' }, note: tr('t.expanded.6d1704', 'Expanded', '展開') } : { id: 'factor', label: tr('t.factor.451edd', 'Factor', '因数分解'), expr: `(${fx}) to factors` });
      else out.push({ id: 'taylor', label: tr('t.taylor.1e5fa7', 'Taylor', 'テイラー展開'), expr: `taylor(${fx}, x, 0, 5)` });
      out.push({ id: 'diff', label: tr('t.derivative.95562b', 'Derivative', '微分'), expr: `diff(${fx})` }, { id: 'int', label: tr('t.integral.e3b59c', 'Integral', '積分'), expr: `integrate(${fx})` });
      if (sj) { out.splice(2, 0, STEP); out.splice(out.findIndex((s) => s.id === 'int'), 1); }
      return out.slice(0, 7); // ((1.22.0) 7 with the table of values: the row scrolls sideways)
    }
    if (outerParens(t) && UNIT_RES.test(t.slice(1, -1))) t = t.slice(1, -1);
    // ((1.17.0, item 6 of the list, the owner's choice of 11-29 00:30) money: to "Split the bill" and "Price: discount and tax"
    // with its value, and to the conversion of currencies (until now a sum of money had no next step at all)
    const money = moneyOf(t);
    if (money) return [D, { id: 'split', label: tr('t.split-the-bill.44f815', 'Split the bill', '割り勘'), money }, { id: 'price', label: tr('t.price-discount-and-tax.5d36b8', 'Price: discount and tax', '値段：割引と税'), money }, { id: 'convert', label: tr('t.convert.5b50b1', 'Convert…', 'ほかの単位に換算…') }];
    if (UNIT_RES.test(t) && !/[πℯ]/u.test(t)) return [D, { id: 'convert', label: tr('t.convert.5b50b1', 'Convert…', 'ほかの単位に換算…') }];
    const num = plainNumber(h);
    const SCI = { id: 'sci', label: tr('t.scientific.f828e4', 'Scientific', '指数表記'), expr: t, opts: { notation: 'pure', approx: 'approx', fraction: 'decimal' }, note: tr('t.scientific.f828e4', 'Scientific', '指数表記') };
    if (num) {
      if (/^-?\d+$/.test(num) && !h.approx) {
        const out = pc ? [pc, D] : [D];
        if (Math.abs(Number(num)) > 1) out.push({ id: 'factors', label: tr('t.prime-factors.733e94', 'Prime factors', '素因数分解'), expr: `${t} to factors` });
        out.push({ id: 'hex', label: tr('t.in-hex.270ab4', 'In hex', '16 進で'), expr: `${t} to hex` });
        return out;
      }
      const out = pc ? [pc, D] : [D];
      // (1.16.0, R6: also for a decimal that was approximated when its value is a fraction, 2/3 ≈ 0.666…, h.input "2/3")
      if ((h.result.indexOf(' ≈ ') < 0 && !h.approx) || (/^\(?[−-]?\d+\/\d+\)?$/.test(t) && !/\//.test(h.result))) out.push({ id: 'frac', label: tr('t.as-a-fraction.120a66', 'As a fraction', '分数で'), expr: t, opts: { fraction: 'fraction', approx: 'exact' }, note: tr('t.as-a-fraction.120a66', 'As a fraction', '分数で') }); // reply-ok: how a line kept is written, for its other forms
      // (the scientific notation only where it changes something: from 10 000, and below 0.001)
      const v = Math.abs(Number(num));
      if ((v >= 1e4 || (v > 0 && v < 1e-3)) && !/E[−-]?\d+$/.test(h.result)) out.push(SCI); // reply-ok: the answer as it is written (2²⁰⁰ has its × 10⁶⁰ already)
      return out;
    }
    // an exact value without a decimal shown (1/3 with "Always exact", √2, 2π): the decimal
    if (/^[\d\s+\-−×*/^().·√∛πℯ⁰¹²³⁴⁵⁶⁷⁸⁹=]+$/u.test(h.result) && /\d|π|ℯ/u.test(h.result)) return [D, { id: 'dec', label: tr('t.as-a-decimal.13a3fb', 'As a decimal', '小数で'), expr: t, opts: { approx: 'approx', fraction: 'decimal' }, note: tr('t.as-a-decimal.13a3fb', 'As a decimal', '小数で') }]; // reply-ok: as above
    return [];
  }
  function percentStep(h) {
    if (!h || h.cut || h.big || h.cmp || Number(h.base) !== 10 || !QalcCore.offers || !QalcCore.offers.isShare(String(h.expr))) return null; // num-ok: count
    const num = plainNumber(h), t = num ? insertText(h) : '', d = num ? QalcCore.numbers.parseDec(num) : null, is = QalcCore.numbers.decIs;
    return t && is(d, '<', 10) && is(d, '>', -10) && !is(d, '=', 0) ? { id: 'percent', label: tr('t.in.2af42f', 'In %', '％で'), expr: `${t} to %` } : null;
  }
  // (1.17.0, item 6) an amount of money as the engine writes it ("¥1782", "$12.50", "1782 JPY"): { v: '1782', code: 'JPY' } or null
  const MONEY_SYM = { '¥': ['JPY', 'CNY'], $: ['USD', 'CAD', 'AUD', 'NZD', 'TWD', 'HKD', 'SGD', 'MXN'], '€': ['EUR'], '£': ['GBP'], '₩': ['KRW'], '₹': ['INR'] };
  function moneyOf(t) {
    const s = String(t || '').replace(/^\((.*)\)$/, '$1').replace(/[\u202f\u2009]/g, '').replace(/−/g, '-').trim();
    let m = /^([¥$€£₩₹])\s?(-?\d+(?:\.\d+)?)$/.exec(s);
    if (m) { const list = MONEY_SYM[m[1]]; return { v: m[2], code: list.indexOf(MONEY().cur) >= 0 ? MONEY().cur : list[0] }; }
    m = /^(-?\d+(?:\.\d+)?)\s+(JPY|USD|EUR|GBP|KRW|TWD|CNY|MXN|CHF|INR|CAD|AUD|NZD|HKD|SGD)$/.exec(s);
    return m ? { v: m[1], code: m[2] } : null;
  }
  // a tool opened with some of its values (kept as the tool keeps what is typed in it)
  // ((2.1.0, B-10 A03) in the number format of now. (A03-a) The values given are marked as typed in it (src); the others kept as they
  // are, read by toolSaved in the format they were typed in (it wrote them all again here, the dates as numbers, without the fields)
  function toolWith(id, vals, open) {
    const o = Object.assign({}, store.get('qalc.tool.' + id, null) || {}), cur = store.form().nf;
    o.src = Object.assign({}, o.src && typeof o.src === 'object' ? o.src : {});
    o.hold = Object.assign({}, o.hold && typeof o.hold === 'object' ? o.hold : {});
    for (const [k, v] of Object.entries(vals)) { o[k] = v; if (typeof v === 'string') o.src[k] = [cur, v]; else delete o.src[k]; delete o.hold[k]; }
    store.persist('qalc.tool.' + id, o);
    toolFresh.add(id);
    open();
  }
  /** @type {Record<string, string>} */
  const SMALL_BESIDE = { cm: 'in', mm: 'in', m: 'ft', in: 'cm', ft: 'm', yd: 'm', g: 'oz', mg: 'g', oz: 'g', mL: 'fl_oz', cup: 'mL', tsp: 'mL', tbsp: 'mL', s: 'min', d: 'h', 'cm²': 'in²', 'm/s': 'km/h' };
  // (1.17.0, item 6) the conversion opened on the value and the unit of an answer (until now on what it showed the last time)
  async function convertWith(h) {
    const t = insertText(h) || '', money = moneyOf(t);
    let x = money ? { v: money.v, unit: money.code } : await answerNumber(h);
    if (!x || !x.unit) { openConverter(); return; }
    let units = [];
    try { units = await loadCatalog('units'); } catch (e) { units = []; }
    const it = units.find((u) => u.name === x.unit || u.abbr === x.unit || u.display === x.unit);
    if (!it) { openConverter(); return; }
    const kind = unitKind(it);
    const saved = store.kept('qalc.conv', null) || {};
    // ((2.3.2, US-1) 5 cm beside inches, 200 g beside ounces: they were beside miles and pounds, 0.00003106856 mi)
    const near = SMALL_BESIDE[x.unit], other = near ? units.find((u) => u.name === near || u.abbr === near) : null;
    store.persist('qalc.conv', { kind, a: it.name, b: saved.kind === kind && saved.b !== it.name ? saved.b : other ? other.name : '', va: toDisplay(x.v) });
    if (KM.field()) KM.pane.load(); else openConverter(true); // ((2.3.0) in Convert: there
  }
  async function runStep(h, s) {
    if (QC.ui.twice('step ' + s.id)) return; // ((2.3.0, NG-855) a quick second tap added the line of the step again)
    await runStepOnly(h, s);
    reviewMoment('step'); // ((1.17.0, item 2) a next step used: a moment that worked, for the review)
  }
  async function runStepOnly(h, s) {
    if (s.id === 'details') { openDetails(h); return; }
    if (s.id === 'tools') { QC.give.tools(); return; }
    if (s.id === 'steps') { openSteps(h); return; }
    if (s.id === 'graph') { const fx = functionOfX(h); if (fx && !(await graphOf(fx))) openPlotWith(fx); return; }
    if (s.id === 'vtable') { const fx = functionOfX(h); if (fx) openValueTable(fx); return; }
    if (s.id === 'convert') { await convertWith(h); return; }
    if (s.id === 'split') { toolWith('split', { total: decSign(s.money.v) }, openSplitTool); return; }
    if (s.id === 'price') { toolWith('price', { price: decSign(s.money.v) }, openPriceTool); return; }
    if (s.opts) { await keepWithOpts(s.expr, s.opts, s.note); return; }
    commit(s.expr); // (1.16.0, R5: the field is not touched)
  }
  // whether another form of an answer is one: an exact form that is exact, a mixed number with its whole part, a fraction, a power of ten
  const formSays = (id, k, r) => (id === 'exact' ? !r.approx : id === 'mixed' ? k.text.includes(' + ') : id === 'frac' ? k.text.includes('/') : id === 'sci' ? /E[−-]?\d/.test(k.text) : true);
  // a value worked out with other settings of the display, kept as a line of the history with a note
  async function keepWithOpts(expr, opts, note) {
    const r = await Bridge.send('calc', { expr, opts: engineOpts.shown(opts), timeout: timeLimit() * 1000 }); // shown-only: the text of the line; its value is asked by keepResult
    const k = kindOf(r);
    if (k.kind === 'absent' || (k.kind === 'novalue' && /^(?:error|refused|empty)$/.test(k.why))) { toast(k.kind === 'absent' ? Bridge.noAnswer(k.why) : tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした'), 2000); return; }
    // ((2.2.1, KS-1) in the engine's form, and with its value: with "," the line kept "0,125", two values, and #n × 1000 was [0  125000])
    await keepResult({ expr, shown: resultText(r), value: { ask: expr, opts: opts.angle ? { angle: opts.angle } : {} } });
    const line = history[history.length - 1];
    if (line && opts.angle) line.angle = opts.angle; // ((DT-1) the exact form of a line in another unit than now)
    if (line && note) { line.note = note; historyChanged(); }
  }
  // the row under the newest answer (drawn again with the history, after a result, and when its value comes)
  // ((2.0.0, 0-A-1) the row of the next steps never stops what calls it (a calculation, the start, the history drawn again): an error
  // leaves no row, and is noted in the console)
  function refreshSteps() {
    try { refreshStepsNow(); } catch (e) { try { console.warn('next steps: no row', e && e.message); } catch (e2) { } }
  }
  function refreshStepsNow() {
    for (const n of histEl.querySelectorAll('.h-steps')) n.remove();
    if (S.next_steps === false || histSel || histFiltered() || histEdit) return;
    const items = histEl.querySelectorAll(':scope > .h-item');
    const item = items[items.length - 1];
    const h = item && item._h;
    if (!h || h !== history[history.length - 1]) return;
    const steps = nextSteps(h).slice();
    if (KM.isNew()) steps.splice(1, 0, { id: 'tools', label: '🧰 ' + tr('t.tools.4fa8cc', 'Tools', '道具') });
    if (!steps.length) return;
    const row = el('div', { class: 'h-steps', role: 'group', 'aria-label': tr('t.next-steps.11fc14', 'Next steps', '次の操作') });
    for (const s of steps) row.append(tapButton({ class: 'step-chip', text: s.label, 'data-step': s.id }, () => runStep(h, s)));
    item.after(row);
  }
  // ((1.22.0, the owner's choice of 12-05, 3) The table of values of a function of x: from a start to an end by a step, x and f(x),
  // each value worked out by the engine with the settings of now (= exact as now, ≈ an approximation; the number format of the
  // screen). A point without a real value (1/x at 0, √x below 0, ln 0) shows "—" and says so. At most VT_MAX rows. Then: Copy as a
  // table (for a spreadsheet: the decimal of a value that has both), into the notes as a table (QCalc Pro, as the tables of the
  // notes), drawn as points, into the statistics (x and y), saved as CSV (QCalc Pro, as the tables of the tools). Free.
  // The start, end and step: decimals (worked out here, exactly), or expressions such as π/6 (worked out by the engine).
  const VT_MAX = 201;
  function vtDec(t) {
    const m = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(String(t).replace(/[\s  ]/g, '').replace(/−/g, '-'));
    if (!m || (!m[2] && !m[3])) return null;
    const f = m[3] || '';
    return { n: BigInt((m[1] === '-' ? '-' : '') + ((m[2] || '0') + f).replace(/^0+(?=\d)/, '')), d: f.length };
  }
  const vtScale = (v, d) => v.n * 10n ** BigInt(d - v.d);
  function vtText(n, d) {
    const neg = n < 0n, a = (neg ? -n : n).toString().padStart(d + 1, '0');
    let t = d ? a.slice(0, -d) + '.' + a.slice(-d) : a;
    if (d) t = QalcCore.numbers.cutZeros(t).replace(/\.$/, '');
    return (neg && t !== '0' ? '-' : '') + t;
  }
  // the x values in the engine's form, or { msg }
  async function vtXs(A, B, St) {
    const a = vtDec(A), b = vtDec(B), st = vtDec(St);
    if (a && b && st) {
      const d = Math.max(a.d, b.d, st.d), na = vtScale(a, d), nb = vtScale(b, d), ns = vtScale(st, d);
      if (ns === 0n) return { msg: tr('t.the-step-must-not-be-0.a54bfa', 'The step must not be 0', 'きざみは 0 以外にしてください'), bad: 'step' };
      const span = nb - na;
      if (span !== 0n && (span < 0n) !== (ns < 0n)) return { msg: tr('t.with-this-step-the-end-is.4181be', 'With this step the end is never reached: change the sign of the step', 'このきざみでは終わりに届きません。きざみの符号を変えてください'), bad: 'step' };
      const n = span / ns + 1n;
      if (n > BigInt(VT_MAX)) return { msg: trf('t.at-most-rows-make-the-step.eb3043', 'At most {0} rows: make the step larger or the range smaller', '行は {0} 行までです。きざみを大きくするか、範囲を狭くしてください', VT_MAX), bad: 'step' };
      const xs = [];
      for (let k = 0n; k < n; k++) xs.push(vtText(na + k * ns, d));
      return { xs, exact: true };
    }
    // (expressions: π/6 and the like)
    const [na, nb, ns] = [numberOr(await askNumber(A), NaN, Bridge.noAnswer), numberOr(await askNumber(B), NaN, Bridge.noAnswer), numberOr(await askNumber(St), NaN, Bridge.noAnswer)];
    for (const x of [na, nb, ns]) if (typeof x === 'string') return { msg: x }; // ((NG-303) no answer came: nothing is wrong with what is typed)
    if (![na, nb, ns].every(Number.isFinite)) return { msg: tr('t.the-start-the-end-and-the.78ff21', 'The start, the end and the step must be numbers (π/6 and the like can be used)', '始め・終わり・きざみは数にしてください（π/6 なども使えます）') };
    if (ns === 0) return { msg: tr('t.the-step-must-not-be-0.a54bfa', 'The step must not be 0', 'きざみは 0 以外にしてください'), bad: 'step' };
    const q = (nb - na) / ns;
    if (q < -1e-9) return { msg: tr('t.with-this-step-the-end-is.4181be', 'With this step the end is never reached: change the sign of the step', 'このきざみでは終わりに届きません。きざみの符号を変えてください'), bad: 'step' };
    const n = Math.floor(q + 1e-9) + 1;
    if (n > VT_MAX) return { msg: trf('t.at-most-rows-make-the-step.eb3043', 'At most {0} rows: make the step larger or the range smaller', '行は {0} 行までです。きざみを大きくするか、範囲を狭くしてください', VT_MAX), bad: 'step' };
    const xs = [];
    for (let k = 0; k < n; k++) xs.push(k ? `(${A}) + ${k} × (${St})` : `${A}`);
    return { xs, exact: false };
  }
  // a value of f: { shown, copy, num } (shown as in the history: ≈ for an approximation; num for the graph and the statistics), or
  // { none: true } when there is no real value there
  // ((2.2.1, VO-a) worked out with every decimal place: num and copy go on to the statistics, the graph, the notes and a file. Until then with
  // "Maximum decimal places" 2 they got 1/300 as 0. Only shown is in the decimal places set (vtShown)
  const vtAsk = (expr, opts) => Bridge.send('calc', { expr, opts, timeout: 4000 });
  async function vtShown(expr, r) {
    const o = engineOpts.shown(), q = o.max_decimals >= 0 ? await vtAsk(expr, o) : r; // num-ok: count
    return came(q) ? q : r;
  }
  async function vtValue(f, x) {
    const expr = `(${f}) where x = (${x})`, ask = () => vtAsk(expr, engineOpts.value());
    let r = await ask();
    // ((2.0.0, the review of 12-06, 5) after a row that took too long the engine starts again: the next row had no answer and showed "no
    // real value"; it is asked again a little later)
    let k = kindOf(r);
    for (let n = 0; n < 3 && k.kind === 'absent' && k.why !== 'late' && r.code !== 'cancelled'; n++) { await new Promise((res) => setTimeout(res, 400 * (n + 1))); r = await ask(); k = kindOf(r); }
    if (r.code === 'cancelled') return { none: true, stopped: true }; // ((2.6.0) by the user: the rows after it are not asked for)
    // ((NG-304) nor when the engine did not come back: "—" says that there is no real value there)
    if (k.kind === 'absent') return { none: true, slow: true }; // ((2.0.0, 0-C) "…": it took too long, not "—" (no real value))
    // ((2.0.0, the review of 12-06, 5) the engine gave the expression back (3^1000000000, "Floating point overflow"): too large, "…" too)
    if (k.kind === 'large' || (k.kind === 'value' && /\^\(?[−-]?\d{5,}/.test(k.last))) return { none: true, slow: true, big: true };
    // ((NG-305) nor an expression that was left as it is, diff(atan2(2, y), y, 1, 2) / 1.7: it stood in the row as its value)
    if (k.kind !== 'value' || k.byZero || /∞|undefined|nan|\/ 0\b/i.test(k.text) || /(^|[^\p{L}_])i($|[^\p{L}_])/u.test(k.text) || hasX(k.text)) return { none: true };
    const shown = resultText(await vtShown(expr, r)).replace(/^= /, '');
    const plain = (v) => ungroupText(displayText(v)).trim();
    const copy = plain(k.last), num = Number(numberPart(k.last));
    return { shown, copy, num };
  }
  function openValueTable(fx) {
    const p = panel('vtable', tr('t.table-of-values.1ce7f3', 'Table of values', '値の表'), (p) => {
      const saved = store.kept('qalc.tool.vtable', null) || {};
      const field = (k, label, def, wide) => {
        const inp = el('input', { 'data-bk': wide ? 'cfx' : 'cval', 'data-fk': wide ? 'x' : '', 'data-fk-next': '', inputmode: wide ? 'text' : 'decimal', autocapitalize: 'off', spellcheck: 'false', 'aria-label': label });
        inp.value = typeof saved[k] === 'string' ? saved[k] : decSign(def);
        inp.addEventListener('input', () => { inp.removeAttribute('aria-invalid'); if (k !== 'f') store.persist('qalc.tool.vtable', { a: p.in.a.value, b: p.in.b.value, step: p.in.step.value }); p.status.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…'); p.msg.textContent = ''; run(); });
        inp.addEventListener('focus', () => inp.select());
        return [el('label', { class: 'geo-size' + (wide ? ' vt-f' : ''), 'data-k': k }, el('span', { class: 'geo-lbl', text: label }), inp), inp];
      };
      const [rf, inF] = field('f', 'f(x) =', '', true), [ra, inA] = field('a', tr('t.from-x.926771', 'From x =', 'x の始め'), '-5'), [rb, inB] = field('b', tr('t.to.ae79ea (range)', 'To', '終わり'), '5'), [rs, inS] = field('step', tr('t.step.dc416e', 'Step', 'きざみ'), '1');
      p.in = { f: inF, a: inA, b: inB, step: inS };
      // ((2.2.1, stage 3, K4) another number format: the range and the step typed, and the function (as an expression of the graph), written in it
      store.onFormat('qalc.tool.vtable', () => ({ a: inA.value, b: inB.value, step: inS.value }), (v) => { inA.value = v.a; inB.value = v.b; inS.value = v.step; });
      store.onFormat('qalc.plot.exprs', () => inF.value, (v) => { inF.value = v; });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      p.msg = msg;
      const status = el('div', { class: 'vt-status', 'aria-live': 'polite' });
      p.status = status;
      const head = el('tr', {}, el('th', { text: 'x' }), el('th', { text: 'f(x)' }));
      const tbody = el('tbody');
      const tbl = el('table', { class: 'tool-tbl vt-tbl', 'aria-label': tr('t.table-of-values.1ce7f3', 'Table of values', '値の表') }, el('thead', {}, head), tbody);
      p.rows = [];
      // (for a spreadsheet: "-" as the minus sign)
      const tablePart = () => ({ head: ['x', inF.value.trim() || 'f(x)'], rows: p.rows.map((r) => [r.xCopy, r.v.none ? '' : r.v.copy].map((c) => String(c).replace(/−/g, '-'))) });
      const numRows = async () => {
        const out = [];
        for (const r of p.rows) {
          if (r.v.none) continue;
          const x = Number.isFinite(r.xNum) ? r.xNum : numberOr(await askNumber(r.x), NaN, Bridge.noAnswer), y = Number.isFinite(r.v.num) ? r.v.num : numberOr(await askNumber(r.v.copy ? toInternal(r.v.copy) : 'nan'), NaN, Bridge.noAnswer);
          // ((NG-300) a row whose value did not come was left out without a word, and the statistics and the graph had the others only)
          for (const v of [x, y]) if (typeof v === 'string') { toast(v, 2600); return null; }
          if (Number.isFinite(x) && Number.isFinite(y)) out.push([x, y]);
        }
        return out;
      };
      const proMark = (k) => (PRO_GATES[k] === 'pro' && !hasPro() ? '  ⭐ Pro' : '');
      const btns = el('div', { class: 'tool-tbl-btns vt-btns' },
        tapButton({ class: 'btn', text: tr('t.copy-as-a-table.90c99c', 'Copy as a table', '表としてコピー') }, () => { const t = tablePart(); copyText([t.head].concat(t.rows).map((r) => r.join('\t')).join('\n')); reviewMoment('tool'); }),
        tapButton({ class: 'btn', text: tr('t.into-the-notes-as-a-table.201a4e', 'Into the notes as a table', '計算メモの表へ') + proMark('notes_table') }, async () => {
          const t = tablePart();
          const np = openNotesTool();
          if (np.importLines) await np.importLines({ lines: [t.head].concat(t.rows).map((r) => r.join(', ')), csv: 'first', rows: [t.head].concat(t.rows), title: trf('t.values-of.743f69', 'Values of {0}', '{0} の値', t.head[1]), name: '', direct: 'table' });
        }),
        tapButton({ class: 'btn', text: tr('t.draw-as-points.30b058', 'Draw as points', 'グラフに点で描く') }, async () => {
          const pts = await numRows();
          if (!pts) return;
          if (!pts.length) { toast(tr('t.there-is-no-value-to-draw.73e623', 'There is no value to draw', '描ける値がありません'), 2200); return; }
          openPlotWith([], { points: pts.map(([x, y]) => ({ x, y })) });
        }),
        tapButton({ class: 'btn', text: tr('t.into-the-statistics.295988', 'Into the statistics', '統計へ') }, () => {
          const rows = p.rows.filter((r) => !r.v.none).map((r) => [r.x0, toInternal(r.v.copy)]).slice(0, STAT_MAX); // (in the engine's form: statsWith writes them)
          if (!rows.length) { toast(tr('t.there-is-no-value-to-use.5114c7', 'There is no value to use', '使える値がありません'), 2200); return; }
          statsWith({ cols: 2, rows, mode: 'data' });
        }),
        tapButton({ class: 'btn', text: tr('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存') + proMark('tables') }, () => { const t = tablePart(); saveTableCsv({ head: t.head, rows: t.rows, name: 'values', title: tr('t.table-of-values.1ce7f3', 'Table of values', '値の表') }); }),
        // ((1.22.0, 4) the table as shown, as a picture with the small "QCalc")
        tapButton({ class: 'btn', text: tr('t.share-as-a-picture.80f67a', 'Share as a picture', '画像で共有') }, () => {
          const head = ['x', inF.value.trim() || 'f(x)'], rows = Array.from(tbody.rows).map((tr) => Array.from(tr.cells).map((c) => c.textContent));
          shareData(tablePng(trf('t.values-of.743f69', 'Values of {0}', '{0} の値', head[1]), head, rows), 'image/png', trf('t.values-of.743f69', 'Values of {0}', '{0} の値', head[1]) + ' — QCalc', 'QCalc-table');
        }));
      const note = el('div', { class: 'form-hint', text: trf('t.up-to-rows-the-start-the-end.446fac', 'Up to {0} rows. The start, the end and the step can be decimals or values such as π/6; "—": no real value there', '{0} 行まで。始め・終わり・きざみは小数のほか π/6 なども使えます。「—」はその点に実数の値がないことを表します', VT_MAX) });
      p.body.append(el('div', { class: 'tool-fields vt-fields' }, rf, ra, rb, rs), msg, status, el('div', { class: 'tool-table' }, el('div', { class: 'tbl-wrap vt-wrap' }, tbl)), btns, note);
      const vtGen = QalcCore.async.latest('valueTable');
      const run = debounce(async () => {
        const my = vtGen.next(), live = () => vtGen.current(my) && panelStack.indexOf(p) >= 0;
        msg.textContent = ''; status.textContent = '';
        const f = normalizeExpr.ofX(inF.value), has = (v) => QalcCore.asks.uses(f, v) || QalcCore.vars.uses(f, v); // ((2.2.1, NG-101) as the tree reads it, as = and the graph do (sinx, 2cosx), or beside a letter read as a unit (ax)
        if (!f || f.length > 2000 || /[[\]=<>≤≥≠]/.test(f) || !has('x')) { msg.textContent = tr('t.enter-a-function-of-x.162854', 'Enter a function of x', 'x の式を入れてください'); inF.setAttribute('aria-invalid', 'true'); tbody.textContent = ''; p.rows = []; btns.hidden = true; return; }
        // ((2.0.0, 0-C) another letter (x*y): the table is of x only; until then each row was "—" or "−5 y" without a word)
        if (has('y') || has('z') || /(?<![\p{L}\p{N}_.\\])(?![xei])[a-zA-Z](?![\p{L}\p{N}_(])/u.test(f)) { msg.textContent = tr('t.use-an-expression-in-x-only.acb078', 'Use an expression in x only', 'x だけの式にしてください'); inF.setAttribute('aria-invalid', 'true'); tbody.textContent = ''; p.rows = []; btns.hidden = true; return; }
        const X = await vtXs(...[inA, inB, inS].map((x) => toInternal(normalizeExpr.ungrouped(x.value)).trim()));
        if (!live()) return;
        if (X.msg) { msg.textContent = X.msg; if (X.bad && p.in[X.bad]) p.in[X.bad].setAttribute('aria-invalid', 'true'); tbody.textContent = ''; p.rows = []; btns.hidden = true; return; }
        const letters = await Bridge.letterNotes([f]); // ((2.2.1) 2a x: a read as the are)
        if (!live()) return;
        tbody.textContent = ''; p.rows = []; btns.hidden = true;
        for (let i = 0; i < X.xs.length; i++) {
          status.textContent = trf('t.calculating.ec686b', 'Calculating {0} / {1}', '計算中 {0} / {1}', i + 1, X.xs.length);
          // (the x of a decimal step: as typed, with "−"; of π/6 and the like: as the engine writes it, = and ≈ as in the history)
          let xShown = groupText(toDisplay(X.xs[i])).replace(/^-/, '−'), xNum = Number(X.xs[i]), xCopy = decSign(X.xs[i]);
          if (!X.exact) {
            const r = await vtAsk(X.xs[i], engineOpts.value());
            if (!live()) return;
            const t = r && r.ok ? String(r.result || '') : '';
            xShown = t ? resultText(await vtShown(X.xs[i], r)).replace(/^= /, '') : toDisplay(X.xs[i]);
            xNum = Number(numberPart(t));
            xCopy = t ? ungroupText(displayText(t.split(/ [≈=] /).pop().replace(/^≈\s*/, ''))).trim() : String(xNum);
          }
          const v = await vtValue(f, X.xs[i]);
          if (!live()) return;
          if (v.stopped) { status.textContent = Bridge.noAnswer('stopped'); btns.hidden = !p.rows.length; return; }
          const row = { x: X.xs[i], x0: X.exact ? X.xs[i] : String(xNum), xNum, xCopy, v };
          p.rows.push(row);
          const slowT = v.big ? tr('t.too-large-to-work-out.f77a5b', 'Too large to work out', '大きすぎて計算できません') : tr('t.it-took-too-long-so-it-was.61629e', 'It took too long, so it was stopped', '時間がかかるので止めました');
          tbody.append(el('tr', {}, el('td', { text: xShown }),
            v.slow ? el('td', { class: 'vt-none vt-slow', text: '…', title: slowT, 'aria-label': slowT })
              : v.none ? el('td', { class: 'vt-none', text: '—', title: tr('t.no-real-value.6efdc6', 'no real value', '実数の値なし'), 'aria-label': tr('t.no-real-value.6efdc6', 'no real value', '実数の値なし') }) : el('td', { text: v.shown.replace(/≈ /g, '≈\u00a0') })));
        }
        const slow = p.rows.filter((r) => r.v.slow && !r.v.big).length, big = p.rows.filter((r) => r.v.big).length;
        status.textContent = trf('t.rows.1b97d0', '{0} rows', '{0} 行', X.xs.length) + (slow ? tr('t.x.b858cb', ' ', '') + trf('t.rows-took-too-long-so-they.81db3b', '(“…”: {0} rows took too long, so they were stopped)', '（「…」の {0} 行は、時間がかかるため計算を中止しました）', slow) : '') +
          (big ? tr('t.x.b858cb', ' ', '') + trf('t.rows-too-large-to-work-out.76eb8c', '(“…”: {0} rows too large to work out)', '（「…」の {0} 行は大きすぎて計算できません）', big) : '') + letters.map((t) => ' ' + t).join('');
        btns.hidden = false;
      }, 350);
      p.run = run;
    });
    p.in.f.value = toDisplay(fx);
    p.run();
    return p;
  }
  // ---- the sheet of details (from "Details" and ⋯ "Details"): rows worked out one after another after it opens
  // ("Calculating…"), each with a short time limit; a row that cannot be had is left out, and closing the sheet stops
  // the rest. A tap on a row: put its expression into the field, keep it in the history, or copy its result.
  // ((R3) the generations of the details: QalcCore.async.latest)
  const detailGen = QalcCore.async.latest('details');
  const UNIT_FAMILIES = [
    ['m', 'km', 'cm', 'mm', 'in', 'ft', 'yd', 'mi'], ['kg', 'g', 'lb', 'oz'], ['s', 'min', 'h', 'd'], ['L', 'mL', 'm³', 'gal'],
    ['m²', 'km²', 'ha', 'ft²', 'acre'], ['m/s', 'km/h', 'mph', 'knot'], ['J', 'kJ', 'kWh', 'kcal'], ['°C', '°F', 'K'],
    ['Pa', 'kPa', 'bar', 'atm', 'psi'], ['W', 'kW', 'hp']];
  function detailRows(h, t, fx) {
    const rows = [];
    const R = (id, label, expr, opts) => rows.push({ id, label, expr, opts });
    if (fx) {
      rows.push({ id: 'graph', label: tr('t.graph.9a7405', 'Graph', 'グラフ'), graph: fx });
      R('zeros', tr('t.zeros-0.7ebd49', 'Zeros (= 0)', '零点（= 0 の解）'), `solve(${fx} = 0)`);
      R('diff', tr('t.derivative.95562b', 'Derivative', '導関数'), `diff(${fx})`);
      R('int', tr('t.integral.e3b59c', 'Integral', '不定積分'), `integrate(${fx})`);
      R('taylor', tr('t.taylor-series-x-0-degree-5.c82d0f', 'Taylor series (x = 0, degree 5)', 'テイラー展開（x = 0、5 次）'), `taylor(${fx}, x, 0, 5)`);
      if (POLY_X.test(fx)) { R('factor', tr('t.factored.af6fc1', 'Factored', '因数分解'), `(${fx}) to factors`); R('expand', tr('t.expanded.6d1704', 'Expanded', '展開'), fx, { structuring: 'expand' }); rows[rows.length - 1].note = tr('t.expanded.6d1704', 'Expanded', '展開'); }
      return rows;
    }
    let v = t;
    if (outerParens(v) && UNIT_RES.test(v.slice(1, -1))) v = v.slice(1, -1);
    if (UNIT_RES.test(v)) {
      R('dec', tr('t.decimal.e4c3a2', 'Decimal', '小数'), v, { approx: 'approx', fraction: 'decimal' });
      R('sci', tr('t.scientific.f828e4', 'Scientific', '指数表記'), v, { notation: 'pure', approx: 'approx', fraction: 'decimal' });
      rows.push({ id: 'units', label: tr('t.other-units.65a0e8', 'Other units', 'ほかの単位'), units: v });
      return rows;
    }
    // ((2.2.1, fix/details-line-221, DT-1) the expression as the line has it: its #n and ans the answers it was worked out with, its angle unit
    // its own; none when one of them is gone or approximate. Until then "ans × √(2)" was asked again as it stands ("Exact: = √(2) × ans"), and a
    // line in degrees with the unit of now
    const rx = editRefs(h.expr, history.indexOf(h) >= 0 ? h : null);
    // ((DL-a) nor when an ans is hidden in a word of it: 5, ansπ, 100 showed 100π for the line ansπ)
    // ((2.3.1, LB-3) nor when a name in it has another definition now
    if (!rx.error && !rx.hidden && !rx.past && !QalcCore.asks.unsure(rx.expr)) R('exact', tr('t.exact.0cae74', 'Exact', '厳密な値'), rx.expr, Object.assign({ approx: 'exact', fraction: 'fraction' }, h.angle ? { angle: h.angle } : {}));
    R('dec', tr('t.decimal.e4c3a2', 'Decimal', '小数'), t, { approx: 'approx', fraction: 'decimal' });
    const num = plainNumber(h);
    const isInt = !!num && /^-?\d+$/.test(num) && !h.approx;
    if (!isInt) {
      R('frac', tr('t.fraction.e3037e', 'Fraction', '分数'), t, { fraction: 'fraction', approx: 'exact' });
      R('mixed', tr('t.mixed-fraction.8cecb6', 'Mixed fraction', '帯分数'), t, { fraction: 'combined', approx: 'exact' });
      R('sci', tr('t.scientific.f828e4', 'Scientific', '指数表記'), t, { notation: 'pure', approx: 'approx', fraction: 'decimal' });
    } else {
      R('bin', tr('t.binary.66639f', 'Binary', '2 進数'), t, { base: 2 }); R('oct', tr('t.octal.10500e', 'Octal', '8 進数'), t, { base: 8 }); R('hex', tr('t.hexadecimal.54b1a9', 'Hexadecimal', '16 進数'), t, { base: 16 });
      if (Math.abs(Number(num)) > 1) R('factors', tr('t.prime-factors.733e94', 'Prime factors', '素因数分解'), `${t} to factors`);
    }
    for (const r of rows) if (r.opts && !r.note) r.note = r.label;
    return rows;
  }
  // (1.16.2, W, the owner's wish of 11-24 22:28) "View whole": a screen to read an expression and its answer, from the field
  // (⤢ at its edge: the expression typed and the answer of the preview) or from a line of the history ("View whole" in its
  // ⋯). The expression in math notation and as text with the groups of digits, the answer as the history shows it, and its
  // other forms when there are (exact, decimal, fraction, mixed, scientific: as Details). At first it fits the width of the
  // screen (not under a readable size: then it scrolls both ways, as it does when larger); two fingers make it larger or
  // smaller, one finger scrolls. Copy the expression, Copy the answer, Edit this line (a line), ✕; Back closes it.
  let wvCancel = null; const wholeGen = QalcCore.async.latest('wholeAnswer');
  function openWhole(h, waited = 0) {
    if (wvCancel) wvCancel(); // (1.16.3, W3: an editing left open)
    // ((1.16.3, E1, the review of 11-25 07:40) the line being edited in its place: what is being typed for it (the field) and its
    // answer as it is now, not the line as it was; "Done" puts the expression back into that editing, which goes on (it
    // changed the line itself, while the editing went on with the field: the line edited in two places))
    const editing = !!h && !!histEdit && histEdit.h === h && history.indexOf(h) >= 0;
    const hh0 = editing ? null : h; // (the line as it is kept, when it is not being edited)
    const expr = hh0 ? hh0.expr : toInternal(exprEl.value);
    if (!String(expr || '').trim()) return;
    const late = !hh0 && !!liveRes && liveRes.of !== exprEl.value, seq = wholeGen.next(), live = () => wholeGen.current(seq);
    if (late && waited < 10) { setTimeout(() => { if (live()) openWhole(h, waited + 1); }, 200); return; } // (the answer under the field is still that of the expression before)
    const r0 = hh0 || late ? null : liveRes;
    const p = panel('whole', tr('t.view-whole.2005f8', 'View in full', '全体を見る'), () => {});
    p.body.textContent = '';
    p.body.classList.add('wv-body');
    const zoom = el('div', { class: 'wv-zoom' });
    const box = el('div', { class: 'wv-box', tabindex: '0', role: 'region', 'aria-label': tr('t.the-expression-and-its.8c5220', 'The expression and its answer', '式と答え') }, zoom);
    const m = el('div', { class: 'wv-math', 'aria-hidden': 'true' });
    const disp = toDisplay(expr);
    let mathOk = false;
    try { if (window.QMath) mathOk = QalcCore.symbols.inLine(h, () => QMath.render(m, normalizeExpr(disp), { richOnly: true })); } catch (e) { mathOk = false; }
    if (mathOk) { commaMath(m); zoom.append(m); }
    const exDiv = el('div', { class: 'wv-expr', text: seenExpr(expr, hh0 && hh0.tool) });
    exDiv.hidden = mathOk; // ((2.2.2, the owner's phone 12-24 11:36) the expression once: as text only when the notation does not show it)
    zoom.append(exDiv);
    const res = el('div', { class: 'wv-res' });
    const answer = hh0 ? QC.seen.line(hh0) : (r0 ? QC.seen.reply(toDisplay(expr), r0) : '');
    if (answer) { showResult(res, answer, hh0 ? hh0.msgs : r0.messages); zoom.append(res); }
    const forms = el('div', { class: 'wv-forms' });
    zoom.append(forms);
    for (const g of zoom.querySelectorAll('.mx')) g.style.fontSize = ''; // (their own size: the whole is made larger or smaller)
    const copyAns = hh0 ? copyResultText(hh0) : r0 ? copyResultText({ result: r0.result, tail: r0.tail, typed: expr }) : String(QC.seen.value() || '').replace(/^\s*[=≈]\s*/, '').trim();
    // ((1.16.3, W3, the owner's wish of 11-25 05:38) "Edit expression": the expression edited here, in large letters (the size
    // of this screen, two fingers too, and the wrapping chosen), its answer under it at once (the preview's calculation);
    // "Done" puts it in the line (as = after editing a line: worked out again, with the time it was edited) or back into the
    // field; "Cancel" and back leave it as it was)
    let ed = null;
    const viewBtns = [
      tapButton({ class: 'btn wv-edit', type: 'button', text: tr('t.edit-expression.5094b4', 'Edit expression', '式を直す') }, () => startEdit()),
      tapButton({ class: 'btn', type: 'button', text: tr('t.copy-expression.e3f322', 'Copy expression', '式をコピー') }, () => copyText(disp)), // (CE-1: as on the screen)
      answer ? tapButton({ class: 'btn', type: 'button', text: tr('t.copy-result.23400c', 'Copy result', '結果をコピー') }, () => copyText(copyAns)) : null
      // ((2.2.2, the same) one row of buttons: ✕ went (‹ of the bar and back close it) and "Edit this line" (⋯ of the line has it, and "Edit
      // expression" here puts the change into the line)
      ].filter(Boolean);
    const editBtns = [
      tapButton({ class: 'btn primary wv-ok', type: 'button', 'data-fk-do': '', text: tr('t.done.e9b450', 'Done', '決定') }, () => finishEdit(true)),
      tapButton({ class: 'btn wv-cancel', type: 'button', text: tr('t.cancel.77dfd2', 'Cancel', 'やめる') }, () => finishEdit(false))];
    for (const b of editBtns) b.hidden = true;
    const btns = el('div', { class: 'wv-btns' }, ...viewBtns, ...editBtns);
    p.body.append(box, btns);
    // (back, and ← of the bar: the editing stops first)
    p.beforeClose = () => { if (!ed) return false; finishEdit(false); return true; };
    const keep = () => requestAnimationFrame(() => {
      if (!ed || !ed.ta.isConnected) return;
      const ta = ed.ta, sp = cellSpot(ta, ta.selectionEnd || 0), r = ta.getBoundingClientRect(), b = box.getBoundingClientRect(), vv = window.visualViewport;
      const bottom = Math.min(b.bottom, vv ? vv.offsetTop + vv.height : innerHeight) - 10, top = b.top + 10;
      const y = r.top + sp.y - ta.scrollTop, x = r.left + sp.x - ta.scrollLeft;
      if (y + sp.h > bottom) box.scrollTop += y + sp.h - bottom; else if (y < top) box.scrollTop -= top - y;
      if (x > b.right - 14) box.scrollLeft += x - b.right + 14; else if (x < b.left + 14) box.scrollLeft -= b.left + 14 - x;
    });
    const grow = () => { if (!ed) return; const ta = ed.ta; ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + (ta.offsetHeight - ta.clientHeight)) + 'px'; };
    const runLive = async () => {
      if (!ed) return;
      const my = ed.gen.next(), txt = ed.ta.value;
      const out = await previewFor(txt, h);
      if (!ed || !ed.gen.current(my) || !live()) return;
      ed.live.textContent = '';
      if (out.result) { showResult(ed.live, out.result); fitMatrices(ed.live); }
      ed.lmsg.textContent = out.note || '';
      ed.lmsg.classList.toggle('error', !!out.error);
      keep();
    };
    const queueLive = () => { if (!ed) return; clearTimeout(ed.timer); ed.timer = setTimeout(runLive, 250); };
    const onView = () => keep(), onTurn = () => { grow(); keep(); }; // ((2.2.2, NG-846) as high as its lines at the new width)
    function startEdit() {
      if (ed) return;
      const ta = el('textarea', { class: 'wv-ta', rows: '1', inputmode: 'text', enterkeyhint: 'done', autocomplete: 'off', autocapitalize: 'off', 'data-fk': '', 'data-fk-one': '', autocorrect: 'off', spellcheck: 'false', 'aria-label': tr('t.expression-editing.ebea95', 'Expression (editing)', '式（直しています）') });
      ta.value = toDisplay(expr);
      ed = { ta, live: el('div', { class: 'wv-res wv-live', 'aria-live': 'polite' }), lmsg: el('div', { class: 'wv-lmsg' }), gen: QalcCore.async.latest('wholeEdit'), timer: null, start: ta.value };
      for (const x of [m, exDiv, res, forms]) x.hidden = true;
      zoom.prepend(ta, ed.live, ed.lmsg);
      for (const b of viewBtns) b.hidden = true;
      for (const b of editBtns) b.hidden = false;
      wvCancel = () => finishEdit(false);
      ta.addEventListener('input', () => { grow(); queueLive(); keep(); });
      for (const ev of ['focus', 'click', 'keyup']) ta.addEventListener(ev, onView);
      ta.addEventListener('keydown', (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter') { e.preventDefault(); finishEdit(true); } else if (e.key === 'Escape') { e.preventDefault(); finishEdit(false); }
      });
      document.addEventListener('selectionchange', onView);
      window.addEventListener('resize', onTurn);
      if (window.visualViewport) window.visualViewport.addEventListener('resize', onView);
      grow();
      try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); }
      ta.setSelectionRange(ta.value.length, ta.value.length);
      runLive(); keep();
    }
    function finishEdit(ok) {
      if (!ed) return;
      const e0 = ed, txt = e0.ta.value.trim();
      ed = null; wvCancel = null;
      clearTimeout(e0.timer);
      document.removeEventListener('selectionchange', onView);
      window.removeEventListener('resize', onTurn);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', onView);
      const back = () => {
        e0.ta.remove(); e0.live.remove(); e0.lmsg.remove();
        for (const x of [m, exDiv, res, forms]) x.hidden = false;
        exDiv.hidden = mathOk;
        if (!mathOk) m.hidden = true;
        for (const b of viewBtns) b.hidden = false;
        for (const b of editBtns) b.hidden = true;
        try { box.focus({ preventScroll: true }); } catch (e) { }
      };
      if (!ok || !txt || txt === e0.start.trim()) { back(); return; }
      closePanel();
      if (hh0) {
        if (history.indexOf(h) < 0) { toast(tr('t.this-line-is-no-longer-in.305a30', 'This line is no longer in the history', 'この行はもう履歴にありません'), 2200); return; }
        // (as typed in the line and =: worked out again in its place, the lines below asked about, the time it was edited)
        startHistEdit(h);
        exprEl.value = txt;
        exprEl.setSelectionRange(txt.length, txt.length);
        exprChanged();
        commit();
      } else {
        exprEl.value = txt;
        exprEl.setSelectionRange(txt.length, txt.length);
        exprChanged();
        focusExpr();
      }
    }
    // the size: the width of the screen at first (from 80 % to 2.2 times of 22 px), then two fingers (from 50 % to 4 times)
    let z = 1, byHand = false;
    const BASE = 22;
    const setZ = (nz, cx, cy) => {
      const old = z;
      z = Math.max(0.5, Math.min(4, nz));
      const fx = cx === undefined ? 0 : cx + box.scrollLeft, fy = cy === undefined ? 0 : cy + box.scrollTop;
      zoom.style.fontSize = (BASE * z).toFixed(2) + 'px';
      if (cx !== undefined) { byHand = true; box.scrollLeft = fx * z / old - cx; box.scrollTop = fy * z / old - cy; }
      edgeFade(box);
    };
    const fit = () => {
      zoom.style.fontSize = BASE + 'px';
      zoom.style.width = 'max-content';
      forms.hidden = true; // ((2.2.2, NG-846) (the size is the expression's and its answer's; the other forms come later, or are there already)
      const w = zoom.scrollWidth, room = box.clientWidth - 24;
      zoom.style.width = ''; forms.hidden = !!ed;
      // ((1.16.3, F1) when it wraps, a long one keeps the size of this screen and takes more lines, instead of getting smaller)
      setZ(w > 0 ? Math.max(wrapMode() === 'none' ? 0.8 : 1, Math.min(2.2, room / w)) : 1);
    };
    requestAnimationFrame(fit);
    onSize(box, () => { if (!byHand) fit(); }); // ((2.2.2, NG-846) the phone turned: the size of this screen, unless two fingers chose one)
    let pz = null;
    const dist = (l) => Math.hypot(l[0].clientX - l[1].clientX, l[0].clientY - l[1].clientY);
    box.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { pz = { d0: dist(e.touches) || 1, z0: z }; if (e.cancelable) e.preventDefault(); } }, { passive: false });
    box.addEventListener('touchmove', (e) => {
      if (!pz) return;
      if (e.cancelable) e.preventDefault();
      if (e.touches.length < 2) return;
      const q = box.getBoundingClientRect(), cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - q.left, cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - q.top;
      setZ(pz.z0 * dist(e.touches) / pz.d0, cx, cy);
    }, { passive: false });
    const endPz = (e) => { if (pz && e.touches.length < 2) pz = null; };
    box.addEventListener('touchend', endPz);
    box.addEventListener('touchcancel', endPz);
    box.addEventListener('scroll', () => edgeFade(box));
    // the other forms of the answer (as Details: what could not be had or says nothing new is left out)
    const hh = hh0 || (r0 ? { expr, result: r0.result, approx: r0.approx } : null);
    const tt = hh ? insertText(hh) : '';
    if (!tt || functionOfX(hh)) return;
    const rows = detailRows(hh, tt, null).filter((row) => ['exact', 'dec', 'frac', 'mixed', 'sci'].indexOf(row.id) >= 0);
    const same = (a, b) => toDisplay(String(a || '')).replace(/\s+/g, '') === toDisplay(String(b || '')).replace(/\s+/g, '');
    const seen = String(answer).split(/\s*(?:^|\n|\s)[=≈]\s*/).map((x) => x.trim()).filter(Boolean); // (each line of the answer)
    (async () => {
      for (const row of rows) {
        const r = await Bridge.send('calc', { expr: row.expr, opts: engineOpts.shown(row.opts || {}), timeout: 3000 }); // shown-only: a form of the answer, to read and copy
        if (!live()) return;
        const k = kindOf(r), shown = k.kind === 'value' || k.kind === 'form' ? resultText(r).replace(/^= /, '') : '';
        if (!shown || !formSays(row.id, k, r) || seen.some((q) => same(q, shown) || same(q, '≈ ' + shown) || same('≈ ' + q, shown))) continue;
        seen.push(shown);
        if (!forms.children.length) { forms.setAttribute('role', 'group'); forms.setAttribute('aria-label', tr('t.other-forms.e9b9ac', 'Other forms', 'ほかの形')); }
        const v = el('div', { class: 'wv-val' });
        showResult(v, resultText(r));
        forms.append(el('div', { class: 'wv-row' }, el('div', { class: 'wv-lbl', text: row.label }), v));
      }
      if (live()) edgeFade(box);
    })();
  }
  async function openDetails(h) {
    const t = insertText(h);
    if (!t) { toast(tr('t.this-result-is-too-long-for.8b89a3', 'This result is too long for details', 'この結果は長すぎて詳しく見られません'), 2200); return; }
    const fx = functionOfX(h);
    const rows = detailRows(h, t, fx);
    if (sheetResolve) closeSheet(null);
    const seq = detailGen.next();
    const sh = $('#sheet');
    sh.textContent = '';
    const list = el('div', { class: 'dt-list', 'aria-live': 'polite' });
    const head = el('div', { class: 'dt-head' }, el('div', { class: 'dt-expr', text: clip(seenExpr(h.expr, h.tool), 160) }), el('div', { class: 'dt-res' }));
    showResult(head.lastChild, QC.seen.line(h), h.msgs);
    for (const m of h.msgs || []) { const old = QC.give.oldRates(m, true); if (old) head.append(el('div', { class: 'h-msg warning' }, old)); } // (K-7)
    sh.append(el('div', { class: 'stitle', text: tr('t.details.dc3dec', 'Details', '詳しく見る') }), head, list, el('button', { text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeSheet(null) }));
    const done = new Promise((resolve) => { sheetResolve = resolve; $('#scrim').classList.add('show', 'over-panels'); sh.classList.add('open'); sh.inert = false; });
    done.then(() => detailGen.end(seq));
    const live = () => detailGen.current(seq);
    const shownOf = (r) => resultText(r).replace(/^= /, '');
    const same = (a, b) => toDisplay(String(a || '')).replace(/\s+/g, '') === toDisplay(String(b || '')).replace(/\s+/g, '');
    // ((2.6.0, SCREENS 39) the forms of the answer at the top: 1.606… × 10⁶⁰ was there again as "Scientific", and $20,000 as "Exact")
    const top = String(QC.seen.line(h)).split(/\s*(?:^|\n|\s)[=≈]\s*/).map((x) => x.trim()).filter(Boolean);
    const nodes = rows.map((row) => {
      const val = el('div', { class: 'dt-val', text: tr('t.calculating.c57377', 'Calculating…', '計算中…') });
      const n = tapButton({ class: 'dt-row', 'data-row': row.id }, () => rowActions(row));
      n.append(el('div', { class: 'dt-lbl', text: row.label }), val);
      list.append(n);
      return { row, n, val };
    });
    for (const it of nodes) {
      if (!live()) return;
      const { row, n, val } = it;
      try {
        if (row.graph) {
          const ok = await detailGraph(val, row.graph, live);
          if (!ok) n.remove(); else { n.setAttribute('aria-label', tr('t.graph-opens-the-2d-graph.c2abef', 'Graph (opens the 2D graph)', 'グラフ（2D グラフを開く）')); n.onclick = null; }
          continue;
        }
        if (row.units) {
          const lines = await unitRows(row.units, live);
          if (!live()) return;
          if (!lines.length) { n.remove(); continue; }
          n.remove();
          for (const L of lines) {
            const m = tapButton({ class: 'dt-row', 'data-row': 'unit' }, () => rowActions(L));
            m.append(el('div', { class: 'dt-lbl', text: L.label }), el('div', { class: 'dt-val', text: L.shown }));
            list.append(m);
          }
          continue;
        }
        const r = await Bridge.send('calc', { expr: row.expr, opts: engineOpts.shown(row.opts || {}), timeout: 3000 }); // shown-only: a form of the answer, to read and copy
        if (!live()) return;
        const k = kindOf(r), shown = k.kind === 'value' || k.kind === 'form' ? shownOf(r) : '';
        // (left out: what could not be had, what says nothing new, and a value of the engine that is not a value)
        const prev = nodes.slice(0, nodes.indexOf(it)).map((q) => q.row.shown).filter(Boolean);
        if (!shown || !formSays(row.id, k, r) || prev.some((q) => same(q, shown)) || (row.id === 'exact' && same(r.result, plainNumber(h))) || ((row.id === 'factor' || row.id === 'expand') && same(r.result, fx))
          || (row.id === 'dec' && same(r.result, h.result)) || ((row.id === 'sci' || (row.id === 'exact' && top.length === 1)) && top.some((q) => same(q, shown.replace(/^≈ /, ''))))) { n.remove(); continue; }
        row.shown = shown;
        val.textContent = '';
        showResult(val, resultText(r));
        n.setAttribute('aria-label', row.label + ': ' + shown);
      } catch (e) { n.remove(); }
    }
    if (live() && !list.children.length) list.append(el('div', { class: 'dt-none', text: tr('t.nothing-more-to-show-for.8f7580', 'Nothing more to show for this result', 'この結果について表示できる内容はありません') }));
  }
  // a small graph of f(x) from −10 to 10 (the engine's values); a tap opens the 2D graph
  async function detailGraph(box, fx, live) {
    const r = await Bridge.send('plot', { exprs: [fx], min: '-10', max: '10', steps: 160, var: 'x', opts: engineOpts.shown(), timeout: 3000 });
    if (!live() || !r.ok || !Array.isArray(r.series) || !r.series[0]) return false;
    const s = r.series[0], ys = s.y.filter((y) => y !== null && isFinite(y)).sort((a, b) => a - b);
    if (ys.length < 10) return false;
    let y0 = ys[Math.floor(ys.length * 0.02)], y1 = ys[Math.ceil(ys.length * 0.98) - 1];
    if (!(y1 > y0)) { y0 -= 1; y1 += 1; }
    const pad = (y1 - y0) * 0.1; y0 -= pad; y1 += pad;
    const c = el('canvas', { class: 'dt-graph', 'aria-hidden': 'true' });
    box.textContent = '';
    box.append(c);
    const paint = () => {
    const W = c.clientWidth || 260, H = 110, dpr = window.devicePixelRatio || 1;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    g.scale(dpr, dpr);
    const X = (x) => (x + 10) / 20 * W, Y = (y) => H - (y - y0) / (y1 - y0) * H;
    g.strokeStyle = cs.getPropertyValue('--line').trim() || '#ccc'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(X(0), 0); g.lineTo(X(0), H); if (y0 < 0 && y1 > 0) { g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); } g.stroke();
    g.strokeStyle = cs.getPropertyValue('--accent').trim() || '#2563eb'; g.lineWidth = 2;
    g.beginPath();
    let pen = false;
    for (let i = 0; i < s.x.length; i++) {
      const y = s.y[i];
      if (y === null || !isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; }
      if (pen) g.lineTo(X(s.x[i]), Y(y)); else g.moveTo(X(s.x[i]), Y(y));
      pen = true;
    }
    g.stroke();
    };
    paint(); onSize(c, paint);
    c.addEventListener('click', (e) => { e.stopPropagation(); closeSheet(null); graphOf(fx).then((ok) => { if (!ok) openPlotWith(fx); }); });
    return true;
  }
  // the value in the other units of its kind (the first unit of a kind it converts to cleanly tells the kind)
  async function unitRows(v, live) {
    // ((2.2.1, CV-6) every decimal place: with 2 of them 1 mm was 0 m and 0 km here)
    const opts = engineOpts.value({ mixed_units: false, approx: 'approx' });
    const to = async (u) => { const r = await Bridge.send('calc', { expr: `(${v}) to ${u}`, opts, timeout: 1500 }); const k = kindOf(r); return k.kind === 'value' && !r.notThat ? k.last : ''; }; // ((2.3.2, M7-10) not J for 20 °C (E = kT) or for 440 Hz (E = hν))
    const ends = (res, u) => new RegExp('^[−-]?[\\d.\\s\\u202f\\u2009]+(?:E[−-]?\\d+)?\\s*' + u.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + (u === 'knot' ? 's?' : '') + '$').test(res); // ((M7-11) kn is kN or a knot since 2.3.1, and asked back)
    const own = v.replace(UNIT_RES, (m) => m).replace(/^\(?[−-]?\d[\d.]*(?:E[−-]?\d+)?\)?\s+/, '').trim();
    for (const fam of UNIT_FAMILIES) {
      if (!live()) return [];
      const first = await to(fam[0]);
      if (!ends(first, fam[0])) continue;
      const out = [];
      for (const u of fam) {
        if (u === own || out.length >= 5) continue;
        const res = u === fam[0] ? first : await to(u);
        if (!live()) return [];
        if (ends(res, u)) out.push({ label: u, expr: `(${v}) to ${u}`, shown: toDisplay(res), opts });
      }
      return out;
    }
    return [];
  }
  async function rowActions(row) {
    if (!row || !row.expr || !row.shown) return;
    const a = await sheet(row.label + '\n' + clip(row.shown, 200), [['ins', tr('t.put-the-expression-in-the.9c0dfa', 'Put the expression in the field', '式を入力欄に入れる')], ['keep', tr('t.keep-it-in-the-history.a41ced', 'Keep it in the history', '履歴に残す')], ['copy', tr('t.copy-result.23400c', 'Copy result', '結果をコピー')]]);
    if (a === 'ins') QC.turn.put(() => { setExpr(row.expr); focusExpr(); }, row.label);
    else if (a === 'keep') { if (row.opts) await keepWithOpts(row.expr, row.opts, row.note); else QC.turn.put(() => { setExpr(row.expr); commit(); }, row.label); }
    else if (a === 'copy') copyText(ungroupText(row.shown)); // (1.16.0, R8)
  }
  // ---- 1.18 ① Steps of the working (途中式; free)
  // The request of 11-29 19:40: linear equations, quadratic equations (factoring, the quadratic formula with the discriminant,
  // completing the square) and derivatives (sum, constant factor, product, quotient, chain), one line at a time ("Next line",
  // hidden at first; "Show all"), from "Steps" in the row under an answer and in the ⋯ of a line, only where the steps can be
  // written. The lines are written here, from the engine's reading of the expression ("parsed", with × and the parentheses
  // written out), with exact fractions; every line is checked with the engine before it is shown, against the expression as
  // it was typed: an equation at five values of x (its L − R a constant, not 0, times that of the equation typed), a solution
  // put into the equation typed (0), a derivative line at three values of x against diff(f, x, 1, a) of the function typed; a
  // line that does not agree is left out, with the lines that come from it. The sheet covers the keys; the steps can be kept
  // in the history (each line worked out by the engine, its reason as the note) and sent to the calculation notes.
  const STEPX = { steps: 'no' };
