// F-2 of handoff/plan/refactor-prevention-221.md (the owner's decision of 12-22), QCalc実装3's part: the settings of the calculator changed all at
// once, and the same work done on the page: the statistics, the calculation notes (lines and table), the converter, the everyday and stock
// tools, the physics formulas, the table of values, the memory, and a line of the calculator with #n of it. (The graph and the shapes: QCalc実装2, refactor/settings-sweep-221.)
// Compared with the settings as they come (A): what is shown, what "Keep it in the history" keeps and #n of it gives the next calculation, and
// the expression kept, each worked out by the engine with nothing of the settings but the angle.
//   SW-<group>-<settings>  one check for each group and each set of settings, with every difference in it
// The sets: B degrees, 1 decimal place, fractions, base 2, scientific, "1.234,5"; C gradians, 0 places, engineering, "1 234,5"; D degrees, mixed
// fractions, base 16; E 2 places, base 16, "1.234,5" (more than one: fractions hide what the decimal places do, a line then being exact). With SWEEP=full: also each setting alone, every quantity of the 46 formulas (the short one: the first), and the examples with their
// numbers made uneven. The short one in under 2 minutes (tests/ci/invariants.sh); SWEEP_ONLY=notes,convert: these groups only; SWEEP_SETS=B: these sets.
// What is shown may have fewer digits where the screen follows the settings (FOLLOWS below): there its value is compared within what it shows.
//   SW-guard  the comparison finds one put in (a value, a unit, a digit lost)
//   SW--      no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-sweep2-221.js
const { chromium, counter, open, inPage, plain, typed, compare, valueOf, sameValue } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('SW');
const FULL = process.env.SWEEP === 'full', ONLY = process.env.SWEEP_ONLY ? process.env.SWEEP_ONLY.split(',') : null;
const SETS = {
  A: { numfmt: 'dot', angle: 'rad' },
  B: { numfmt: 'comma', angle: 'deg', max_decimals: 1, fraction: 'fraction', base: 2, notation: 'sci' },
  C: { numfmt: 'space', angle: 'gra', max_decimals: 0, notation: 'eng' },
  D: { numfmt: 'dot', angle: 'deg', fraction: 'combined', base: 16, notation: 'none' },
  E: { numfmt: 'comma', angle: 'rad', max_decimals: 2, base: 16 }
};
const SINGLE = { deg: { angle: 'deg' }, gra: { angle: 'gra' }, places0: { max_decimals: 0 }, places2: { max_decimals: 2 }, fraction: { fraction: 'fraction' }, combined: { fraction: 'combined' }, decimal: { fraction: 'decimal' }, exact: { fraction: 'exact' },
  hex: { base: 16 }, bin: { base: 2 }, sci: { notation: 'sci' }, eng: { notation: 'eng' }, pure: { notation: 'pure' }, none: { notation: 'none' }, comma: { numfmt: 'comma' }, space: { numfmt: 'space' } };
if (FULL) for (const [k, v] of Object.entries(SINGLE)) SETS[k] = Object.assign({ numfmt: 'dot', angle: 'rad' }, v);
const RUN = process.env.SWEEP_SETS ? process.env.SWEEP_SETS.split(',') : Object.keys(SETS).filter((k) => k !== 'A');

// (the short one: the two sets that found the most, B (",", 1 decimal place, base 2) and C (0 decimal places), and D for the notes, which show their
// values with the fractions and the base of the settings; all of them with SWEEP=full or SWEEP_SETS)
const setsOf = (g) => (FULL || process.env.SWEEP_SETS ? RUN : g === 'notes' ? ['B', 'C', 'D'] : ['B', 'C']);
// ---- the work, the same with every set. Each gives { name: { shown: [text …], kept: [[name, { n, expr, … }] …], asks: [[text for the field] …] } }
const EVERYDAY = ['price', 'percent', 'unitprice', 'split', 'loan', 'savings', 'pnl', 'avgcost', 'margin', 'possize', 'yield', 'carry', 'fxstock', 'date', 'time'];
const work = {
  async everyday(H, nf) {
    const out = {};
    for (const id of EVERYDAY) {
      // (the short one: the first example of each tool, its numbers made uneven, with every row)
      const n = await H.page.evaluate(async (id) => { await __sw.tool(id); return __sw.top().querySelectorAll('.tool-chips .area-chip').length; }, id);
      for (let i = 0; i < n; i++) for (const uneven of FULL ? [false, true] : i === 0 ? [true] : []) {
        out[id + ' ' + i + (uneven ? ' uneven' : '')] = await H.page.evaluate(async ([id, i, uneven, comma, max]) => {
          const S = window.__sw;
          if (!S.top() || !S.top().querySelector('.tool-chips')) await S.tool(id);
          S.top().querySelectorAll('.tool-chips .area-chip')[i].click();
          const d = S.top().querySelector('details.sec-more'); if (d) d.open = true;
          if (uneven) for (const x of S.top().querySelectorAll('.tool-fields [data-k] input')) {
            const t = x.value.trim();
            if (S.seen(x) && /^\d+(?:[.,]\d+)?$/.test(t)) S.set(x, String(Math.round(Number(t.replace(',', '.')) * 1013.7) / 1000).replace('.', comma ? ',' : '.'));
          }
          const s = await S.settle(S.read), kept = await S.keepRows(max);
          return { shown: s.unsettled !== undefined ? ['unsettled'] : s.rows.map((r) => r.join(': ')).concat(s.msg ? ['message: ' + s.msg] : [], s.table.map((r) => r.join(' | '))), kept };
        }, [id, i, uneven, nf !== 'dot', FULL || i === 0 ? 99 : 1]);
      }
    }
    return out;
  },
  async convert(H, nf) {
    const out = {};
    const cases = [['Length', 'km', 'mi', '1/7', 0], ['Length', 'ft', 'mm', '1234.5678', 1], ['Mass', 'kg', 'lb', '0.0123', 0], ['Temperature', 'oC', 'oF', '36.65', 0], ['Temperature', 'oC', 'oF', '98.77', 1], ['Currency', 'EUR', 'JPY', '1234.56', 0],
      ['Area', null, null, '2.5', 0], ['Volume', null, null, '0.75', 1], ['Speed', null, null, '99.9', 0], ['Time', null, null, '100', 0], ['fuel', null, null, '15.5', 0], ['Length', 'km', 'mi', '1E-7', 0]];
    for (const [k, a, b, v, second] of FULL ? cases : cases.filter((x, i) => ![1, 6, 8].includes(i))) {
      out[[k, a, b, v, second].join(' ')] = await H.page.evaluate(async ([k, a, b, v, second]) => {
        const S = window.__sw;
        if (!S.top() || !S.top().querySelector('.conv-row')) { await S.tool('convert'); for (let i = 0; i < 200 && !S.top().querySelector('.conv-kinds [data-kind]'); i++) await S.wait(50); }
        const kind = S.top().querySelector('.conv-kinds [data-kind="' + k + '"]');
        if (!kind) return { shown: ['no kind ' + k], kept: [] };
        kind.click();
        const row = Array.from(S.top().querySelectorAll('.conv-row')), sel = row.map((r) => r.querySelector('select')), box = row.map((r) => r.querySelector('input'));
        [a, b].forEach((u, i) => { if (!u) return; const o = Array.from(sel[i].options).find((x) => x.textContent.split(/\s{2,}/)[0] === u); if (o) S.set(sel[i], o.value); });
        await S.wait(400); // (the conversion of the kind chosen)
        S.set(box[second], v); await S.wait(400);
        const s = await S.settle(() => { const q = S.read(); return q.rows.length || q.msg ? [box.map((x) => x.value), sel.map((x) => x.selectedOptions[0].textContent), q] : Math.random(); });
        if (s.unsettled !== undefined) return { shown: ['unsettled'], kept: [] };
        return { shown: s[0].concat(s[1], s[2].rows.map((r) => r.join(': ')), s[2].msg ? ['message: ' + s[2].msg] : []), kept: await S.keepRows() };
      }, [k, a, b, typed(v, nf), second]);
    }
    return out;
  },
  async notes(H) {
    const out = {};
    const one = (id, title) => H.page.evaluate(async ([id, title]) => {
      const S = window.__sw;
      if (!S.top() || !S.top().querySelector('.note-pick')) await S.tool('memo');
      S.set(S.top().querySelector('.note-pick select'), String(id));
      const f = () => { const p = S.top(); return Array.from(p.querySelectorAll('.note-line .note-res, .note-fx')).filter(S.seen).map((x) => S.text(x)); };
      await S.settle(() => { const l = f(); return l.length && l.every((x) => x) ? l : Math.random(); }, 60000);
      const shown = f(), kept = [];
      const n = shown.length;
      for (let i = 0; i < n; i++) { const b = Array.from(S.top().querySelectorAll('.note-line .note-res, .note-fx')).filter(S.seen)[i], l = b ? await S.keep(b) : null; if (l) kept.push([title + ' ' + (i + 1), l]); }
      return { shown, kept };
    }, [id, title]);
    out.lines = await one(1, 'line'); out.total = await one(2, 'total'); out.table = await one(3, 'cell');
    return out;
  },
  async stats(H, nf) {
    const out = {}, one = (what, arg, max) => H.page.evaluate(async ([what, arg, max]) => {
      const S = window.__sw;
      if (!S.top() || !S.top().querySelector('.stat-mode')) await S.tool('stats');
      const p = S.top(), click = (x) => { if (x) x.click(); };
      if (what === 'example') { click(p.querySelectorAll('.stat-mode button')[0]); click(Array.from(p.querySelectorAll('button.area-chip')).filter(S.seen)[arg]); }
      if (what === 'model') click(p.querySelectorAll('.stat-models button')[arg]);
      if (what === 'dist') {
        click(p.querySelectorAll('.stat-mode button')[1]); await S.wait(60);
        click(p.querySelectorAll('.stat-dists button')[arg[0]]); await S.wait(60);
        const ins = Array.from(p.querySelectorAll('.stat-dist input')).filter(S.seen);
        arg[1].forEach((v, i) => { if (v !== null && ins[i]) S.set(ins[i], v); });
      }
      const d = p.querySelector('details.sec-more'); if (d && S.seen(d)) d.open = true;
      const s = await S.settle(() => {
        const r = S.read(), q = S.top(), rows = r.rows.filter((x, i) => S.seen(S.rowsOf(q)[i]));
        // (the t distribution: its quantile comes a second later)
        return !r.msg && rows.length < (what === 'dist' && arg[0] === 3 ? 6 : 1) ? Math.random() : [rows, r.msg, Array.from(q.querySelectorAll('.stat-cap, .stat-chart-cap')).filter(S.seen).map(S.text)]; });
      if (s.unsettled !== undefined) return { shown: ['unsettled'], kept: [] };
      return { shown: s[0].map((r) => r.join(': ')).concat(s[1] ? ['message: ' + s[1]] : [], s[2]), kept: await S.keepRows(max) };
    }, [what, arg, max || 99]);
    out.own = await one('own');
    const models = await H.page.evaluate(() => document.querySelectorAll('.panel.open .stat-models button').length);
    for (let i = 1; i < models; i++) if (FULL || i === 1 || i === 4) out['model ' + i] = await one('model', i, FULL ? 99 : 3);
    for (const i of FULL ? [0, 1, 2] : [0]) out['example ' + i] = await one('example', i, FULL ? 99 : 4);
    const t = (l) => l.map((v) => (v === null ? null : typed(v, nf)));
    for (const [i, vals] of [[0, ['1.5', '0.7', '0.25', '2.125', '0.333']], [1, ['12', '0.35', '2', '5', '0.8']], [2, ['3.7', '1', '4', '0.65']], [3, ['7.5', '-1.25', '2.5', '0.9']], [4, ['4.5', '0.5', '6.75', '0.05']]]) if (FULL || i !== 3) out['distribution ' + i] = await one('dist', [i, t(vals)], FULL ? 99 : 3);
    return out;
  },
  async physics(H, nf) {
    const out = {}, ids = await H.page.evaluate(async () => { await __sw.tool('physics'); return Array.from(__sw.top().querySelector('.phys-sel').options).map((o) => o.value).filter((v) => !/^own:/.test(v)); });
    if (!FULL) for (let i = ids.length - 1; i > 0; i--) if (i % 3) ids.splice(i, 1); // (the short one: every third formula)
    for (const id of ids) {
      const all = await H.page.evaluate(async ([id, full]) => {
        const S = window.__sw, got = {};
        S.set(S.top().querySelector('.phys-sel'), id); await S.wait(30);
        const n = S.top().querySelectorAll('.phys-find button').length;
        for (let i = 0; i < (full ? n : 1); i++) {
          if (!S.top() || !S.top().querySelector('.phys-sel')) { await S.tool('physics'); S.set(S.top().querySelector('.phys-sel'), id); await S.wait(30); }
          const b = S.top().querySelectorAll('.phys-find button')[i]; if (b) b.click();
          const ex = S.top().querySelector('.phys-ex'); if (ex) ex.click();
          await S.wait(170);
          // (an answer or a message, not the time between them)
          const s = await S.settle(() => { const q = S.read(); return q.rows.length || q.msg ? q : Math.random(); }, 12000);
          got[id + ' ' + i] = s.unsettled !== undefined ? { shown: ['unsettled'], kept: [] } : { shown: s.rows.map((r) => r.join(': ')).concat(s.msg ? ['message: ' + s.msg] : []), kept: await S.keepRows() };
        }
        return got;
      }, [id, FULL]);
      Object.assign(out, all);
    }
    return out;
  },
  async vtable(H, nf) {
    const out = {};
    for (const [f, a, b, st] of [['x^2/7', '-1', '1', '0.5'], ['x/300 + 1.25', '0', '1000', '250'], ['sqrt(x) × 1.1', '0', '2', '1/3'], ['sin(x rad)', '0', '1', '0.25']]) {
      out[f] = await H.page.evaluate(async ([f, a, b, st]) => {
        const S = window.__sw;
        await S.back();
        // the line of f, its menu, "Table of values"
        if (!(await S.line(f))) return { shown: ['unsettled'], kept: [] };
        await S.wait(100);
        const it = Array.from(document.querySelectorAll('.h-item')).filter((q) => q._h && q._h.n === S.lines().pop().n).pop(), more = it.querySelector('.h-more');
        for (const t of ['pointerdown', 'pointerup']) more.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, isPrimary: true }));
        more.click();
        for (let i = 0; i < 40 && !S.sheet(); i++) await S.wait(30);
        const k = S.sheet() && S.sheet().querySelector('button[data-key="f-table"]');
        if (!k) return { shown: ['no table of values'], kept: [] };
        k.click();
        for (let i = 0; i < 60 && !(S.top() && S.top().querySelector('.vt-tbl')); i++) await S.wait(30);
        for (const [q, v] of [['a', a], ['b', b], ['step', st]]) S.set(S.top().querySelector('[data-k="' + q + '"] input'), v);
        await S.wait(450); // (the table is worked out 0.35 s after the last change)
        const cells = () => Array.from(S.top().querySelectorAll('.vt-tbl tbody tr')).map((r) => Array.from(r.cells).map(S.text));
        const s = await S.settle(() => (S.seen(S.top().querySelector('.vt-btns')) ? cells() : Math.random()), 60000);
        if (s.unsettled !== undefined) return { shown: ['unsettled'], kept: [] };
        // what goes on: "Into the statistics": the table kept there
        const btns = Array.from(S.top().querySelectorAll('.vt-btns button')).filter(S.seen);
        btns[3].click();
        for (let i = 0; i < 60 && !(S.top() && S.top().querySelector('.stat-mode')); i++) await S.wait(30);
        await S.wait(300);
        const go = Array.from(S.top().querySelectorAll('input[data-cell]')).map((q) => q.value);
        return { shown: s.map((r) => r.join(' | ')), kept: [], cells: go };
      }, [typed(f, nf), typed(a, nf), typed(b, nf), typed(st, nf)]);
    }
    return out;
  },
  // a line of the calculator, then #n × 1000 (an exact decimal that the settings show rounded is still exact: HL-1)
  async line(H, nf) {
    const out = {};
    for (const e of ['255.5', '12.3^2', '1234567.891 × 2', '1/7', '2^0.3', '2.345 m', '10']) {
      const got = await H.page.evaluate(async (e) => {
        const S = window.__sw;
        await S.back();
        const h = await S.line(e), a = h && await S.line('#' + h.h.n + ' × 1000');
        S.set(document.getElementById('expr'), '');
        return a ? a.asked : null;
      }, typed(e, nf));
      out[e] = { shown: [], kept: [], asks: [got] };
    }
    return out;
  },
  async memory(H, nf) {
    const out = {};
    for (const [name, steps] of [['1/7, 0.25', ['1/7', '0.25']], ['2^0.3', ['2^0.3']], ['1234.5678 × 3', ['1234.5678 × 3', '1/3']], ['255.5', ['255.5']]]) {
      const kept = await H.page.evaluate(async (steps) => {
        const S = window.__sw, x = document.getElementById('expr');
        await S.back(); S.set(x, ''); S.key('MC'); await S.wait(150);
        const mem = () => localStorage.getItem('qalc.memory');
        for (const t of steps) { const m = mem(); S.set(x, t); await S.wait(60); S.key('M+'); for (let i = 0; i < 100 && mem() === m; i++) await S.wait(50); }
        S.set(x, ''); const n0 = window.__asks.length; S.key('MR');
        for (let i = 0; i < 100; i++) { await S.wait(40); const a = window.__asks.slice(n0).filter((r) => r.cmd === 'calc'); if (a.length) { S.set(x, ''); return a.pop().expr; } }
        return x.value ? 'field ' + x.value : null;
      }, steps.map((t) => typed(t, nf)));
      out[name] = { shown: [], kept: [], asks: [kept] };
    }
    return out;
  }
};
// ---- where the screen follows the settings of the calculator: the value shown is compared, not the text
const FOLLOWS = new Set(['notes', 'vtable']);
const NOTES = (nf) => {
  const f = (l) => l.map((t) => typed(t, nf));
  return { cur: 1, memos: [
    { id: 1, title: 'L', lines: f(['a = 1/7', 'b = 2.345 m', 'a × 3', 'ans + 1', 'sin(30°)', 'b × 4 + 1 m', '100/3', '#7 × 3', 'sqrt(2)', 'asin(0.5) to deg', '1234567.891 × 2', 'max(1.5, 2.25)', '12.5% × 80', '5 ft to cm', '2^0.3']) },
    { id: 2, title: 'S', lines: f(['1/7', '2.345', '1000.5', 'total', 'ans / 3']) },
    { id: 3, title: 'T', lines: [''], kind: 'table', table: { cols: [{ n: 'q', f: '' }, { n: 'p', f: '' }, { n: 's', f: 'q × p / 7' }], rows: [f(['3', '1.25', '']), f(['2.5', '1000.1', '']), f(['1/3', '99.99', ''])] } }
  ] };
};
const STATS = (nf) => ({ cols: 2, rows: [['1.25', '3.1'], ['2.5', '4.85'], ['3.125', '6.002'], ['4.75', '9.9'], ['1000.5', '2001.7'], ['7.0625', '14.3']].map((r) => r.map((t) => typed(t, nf))), px: typed('5.5', nf), mode: 'data', model: 'linear', fmt: { dot: '.,', comma: ',.', space: ',\u202f' }[nf] });

// a value shown with the digits of the settings: the value it is of, to half a unit of its last digit
async function within(a, b) {
  const last = (t) => t.split(/ ?[≈=] ?/).pop().trim(), va = await valueOf(BASE, last(a), 'rad'), vb = await valueOf(BASE, last(b), 'rad'), x = Number((/-?[\d.]+(?:E-?\d+)?/.exec(va) || [])[0]), y = Number((/-?[\d.]+(?:E-?\d+)?/.exec(vb) || [])[0]);
  if (/[a-z°]/i.test(va.replace(/E-?\d+/, '')) || !isFinite(x) || !isFinite(y)) return sameValue(va, vb) || compare(last(a), last(b)) === 'digits';
  // (the unit of the last digit shown: 2E6 with 0 decimal places is 2469135.782 to half a million)
  const half = (t) => { const m = /^-?\d+(?:\.(\d+))?(?:E(-?\d+))?$/.exec(t); return m ? 0.5000001 * Math.pow(10, Number(m[2] || 0) - (m[1] || '').length) : 0; };
  // (either of them: an average is shown with 8 digits, and with the fractions as 35/18)
  return Math.abs(x - y) <= Math.max(half(last(a)), half(last(b))) + 1e-9 * Math.abs(x);
}
// the text of a line kept (the engine's form, base 10) is of the value #n of it gives, to a unit of its last digit: a text of one form read as the
// other is not (0.048 m kept as 48 m, PF-1). Numbers and numbers with a unit; not a formula, nor another base
async function saysItsValue(l, asked, set) {
  const t = String(l.result || '').split(/ ?[≈=] ?/).pop().replace(/[\u202f\u2009]/g, '').replace(/−/g, '-').trim(), m = /^(-?\d+(?:\.\d+)?(?:E-?\d+)?)( ?[^\d\s+*/^-][^+]*)?$/.exec(t);
  if (/[,;]/.test(t) && !/^[[(]/.test(t)) return false;
  if (!m || !asked || (l.base && l.base !== 10)) return true;
  const v = await Promise.all([valueOf(BASE, t, set.angle), valueOf(BASE, asked, set.angle)]), [x, y] = v.map((q) => Number((/-?[\d.]+(?:E-?\d+)?/.exec(String(q || '')) || [])[0])), d = (/\.(\d+)/.exec(m[1]) || ['', ''])[1].length, e = Number((/E(-?\d+)/.exec(m[1]) || [0, 0])[1]), n = Number(m[1]);
  if (!isFinite(x) || !isFinite(y) || !n) return true;
  return Math.abs(x - y) <= 1.01 * Math.pow(10, e - d) * Math.abs(x / n) + 1e-9 * Math.abs(x);
}
// the differences of one group between A and a set
// (work 3, the angle of the work, acos(0.5): the engine says ≈ 60° in radians and = 60° in degrees, the same value: left as it is)
async function differ(group, a, b, set) {
  const out = [], nf = set.numfmt, add = (...x) => { if (out.length < 60) out.push(x.join(' ')); else out.more = (out.more || 0) + 1; };
  for (const k of Object.keys(a)) {
    const x = a[k], y = b[k];
    if (!y) { add(k, 'missing'); continue; }
    if (x.shown.includes('unsettled') || y.shown.includes('unsettled')) { add(k, 'did not settle'); continue; }
    if (x.shown.length !== y.shown.length) add(k, 'shows', x.shown.length, 'and', y.shown.length, JSON.stringify(y.shown).slice(0, 200));
    else if (!FOLLOWS.has(group)) x.shown.forEach((t, i) => { const d = compare(plain(t, 'dot'), plain(y.shown[i], nf)); if (d && !(k === 'work 3' && plain(t, 'dot').replace('≈', '=') === plain(y.shown[i], nf).replace('≈', '='))) add(k, d + ':', JSON.stringify(t), JSON.stringify(y.shown[i])); });
    else if (!set.base) for (let i = 0; i < x.shown.length; i++) for (const [t, u] of x.shown[i].split(' | ').map((c, j) => [plain(c, 'dot'), plain(y.shown[i].split(' | ')[j] || '', nf)])) if (t !== u && !(await within(t, u))) add(k, 'shows', JSON.stringify(t), 'and', JSON.stringify(u));
    if (x.kept.length !== y.kept.length) { add(k, 'keeps', x.kept.length, 'and', y.kept.length); continue; }
    for (let i = 0; i < x.kept.length; i++) {
      const p = x.kept[i], q = y.kept[i];
      if (p[1].none || q[1].none) { add(k, p[0], 'not kept'); continue; }
      const v = await Promise.all([valueOf(BASE, p[2], SETS.A.angle), valueOf(BASE, q[2], set.angle), valueOf(BASE, p[1].expr, SETS.A.angle), valueOf(BASE, q[1].expr, set.angle)]);
      if (!(await saysItsValue(q[1], q[2], set))) add(k, q[0], 'the line says', JSON.stringify(q[1].result), 'and its value is', JSON.stringify(q[2]));
      if (!sameValue(v[0], v[1])) add(k, p[0], 'the next calculation gets', JSON.stringify(p[2]), v[0], 'and', JSON.stringify(q[2]), v[1]);
      if (!sameValue(v[2], v[3])) add(k, p[0], 'the expression', JSON.stringify(p[1].expr).slice(0, 160), v[2], 'and', JSON.stringify(q[1].expr).slice(0, 160), v[3]);
    }
    for (let i = 0; i < (x.asks || []).length; i++) { const v = [await valueOf(BASE, x.asks[i], SETS.A.angle), await valueOf(BASE, y.asks[i], set.angle)]; if (!sameValue(v[0], v[1])) add(k, 'gives', x.asks[i], v[0], 'and', y.asks[i], v[1]); }
    if (x.cells) { const p = x.cells.map((t) => plain(t, 'dot')), q = (y.cells || []).map((t) => plain(t, nf)); if (p.length !== q.length || p.some((t, i) => !sameValue(t, q[i]))) add(k, 'to the statistics', JSON.stringify(p).slice(0, 300), 'and', JSON.stringify(q).slice(0, 300)); }
  }
  return out;
}

// "[a, (b, c)]" → ["a", "(b, c)"]
const partsOf = (t) => {
  const m = /^\s*\[([^]*)\]\s*$/.exec(t || ''), out = [''];
  let d = 0;
  for (const c of m ? m[1] : '') { if (c === ',' && !d) { out.push(''); continue; } d += /[([]/.test(c) ? 1 : /[)\]]/.test(c) ? -1 : 0; out[out.length - 1] += c; }
  return out.map((x) => x.trim());
};

(async () => {
  const browser = await chromium.launch(), got = {}, groups = Object.keys(work).filter((g) => !ONLY || ONLY.includes(g)), t0 = Date.now();
  try {
    // each group of each set in a page of its own, some at a time (most of the time is waiting)
    const one = async ([name, g]) => {
      const s = Object.assign({}, SETS[name]), nf = s.numfmt, t1 = Date.now(); delete s.numfmt;
      const H = await open(browser, BASE, C, { numfmt: nf, settings: Object.assign({ memkeys: true, numfmt: nf }, s), store: { notes: NOTES(nf), stats: STATS(nf) } });
      await H.page.evaluate(inPage);
      const o = (got[name] = got[name] || {})[g] = await work[g](H, nf);
      // #n of every line kept: what the next calculation is given
      const kept = Object.values(o).flatMap((c) => c.kept);
      for (let i = 0; i < kept.length; i += 8) {
        // (eight at a time: [#1, #2, …], the parts of what the engine is asked for it)
        const some = kept.slice(i, i + 8), ns = some.map((l) => l[1].n), all = ns.every(Boolean) ? partsOf(await H.page.evaluate((t) => window.__sw.asked(t), '[' + ns.map((n) => '#' + n).join(nf === 'dot' ? ', ' : '; ') + ']')) : [];
        for (let k = 0; k < some.length; k++) some[k].push(all.length === some.length ? all[k] : ns[k] ? partsOf(await H.page.evaluate((n) => window.__sw.asked('[#' + n + ']'), ns[k])).join(', ') : null);
      }
      if (process.env.SWEEP_TIME) console.log(name, g, Date.now() - t1, 'ms');
      await H.ctx.close();
    };
    // (the long ones first)
    const todo = ['physics', 'everyday', 'stats', 'notes', 'convert', 'vtable', 'line', 'memory'].filter((g) => groups.includes(g)).flatMap((g) => ['A'].concat(setsOf(g)).map((name) => [name, g]));
    await Promise.all(Array.from({ length: Number(process.env.SWEEP_PAGES) || 4 }, async () => { while (todo.length) await one(todo.shift()); }));
    if (process.env.SWEEP_OUT) require('fs').writeFileSync(process.env.SWEEP_OUT, JSON.stringify(got, null, 1));
    for (const g of groups) for (const name of setsOf(g)) {
      const d = await differ(g, got.A[g], got[name][g], SETS[name]), n = Object.values(got.A[g]), kept = n.reduce((q, c) => q + c.kept.length + (c.asks || []).length, 0);
      C.check('SW-' + g + '-' + name, g + ' with ' + JSON.stringify(SETS[name]) + ': the same (' + n.length + ' cases, ' + n.reduce((q, c) => q + c.shown.length, 0) + ' texts, ' + kept + ' values that go on)', d.length === 0 && n.length > 0, d.length ? { differences: d.length + (d.more || 0), d } : undefined);
      if (d.length && process.env.SWEEP_ALL) d.forEach((x) => console.log('   ' + x.slice(0, 420)));
    }
    const say = (a, b) => compare(plain(a, 'dot'), plain(b, 'comma'));
    C.check('SW-guard', 'the comparison finds a value, a unit and a digit that are not the same', say('1,458.50', '1.458,50') === '' && say('1,458.50', '1.458,5') === 'digits' && say('1,458.50', '1.459,50') === 'value' && say('5 g', '5 kg') === 'text' && !sameValue('0.142857142857', '0.1') && sameValue('0.333333333333333', '0.33333333333333'));
    console.log(((Date.now() - t0) / 1000).toFixed(0) + ' s');
  } catch (e) { C.check('SW..', String((e && e.stack) || e).slice(0, 700), false); }
  C.check('SW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
