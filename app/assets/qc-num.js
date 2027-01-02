'use strict';
/* QCalc: QC.num, the decimals of the page's tools as { m, e } (m × 10^e, BigInt), the first part of app.js made a script of its own
 * (2.2.0, refactor/parts-qc, D-056 【３】; design-review-20261214 #1: plain scripts and one namespace QC, as math3d.js). Moved as they
 * were from app.js (page/app/0440-everyday-calculations.js): they use nothing of the page's function, only BigInt. The page's function
 * takes them back under the same names (page/app/0020-helpers.js, the top of start()). No JavaScript Number for a value here.
 * QC.text (2.2.1) and QC.fn (2.3.0): functions that most parts use, moved in the same way. */
(function () {
  const QC = window.QC = window.QC || {};
  // ((2.1.0, fix/margin-line, R5-01) exact decimals for the comparisons of the tools: sums, products and comparisons of { m, e } with
  // BigInt. A comparison worked out with these says "=" when the decimals are equal (29 % of 100 is 29: 29 / 100 × 100 was 28.999… below 29)
  const decAlign = (a, b) => { const e = Math.min(a.e, b.e); return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e), e]; };
  const decAdd = (...xs) => xs.reduce((a, b) => { const [x, y, e] = decAlign(a, b); return { m: x + y, e }; });
  const decMul = (...xs) => xs.reduce((a, b) => ({ m: a.m * b.m, e: a.e + b.e }));
  const decNeg = (a) => ({ m: -a.m, e: a.e });
  const decCmp = (a, b) => { const [x, y] = decAlign(a, b); return x < y ? -1 : x > y ? 1 : 0; };
  // ((2.1.0, fix/avg-target, R5-02) a / b (b a whole number above 0) as a decimal text with n decimals, cut towards 0, and a last digit 1
  // after them when something is left over: rounded down or up to fewer decimals (roundDigits), it gives the exact rounding of a / b
  function decDivText(a, b, n) {
    let num = a.m < 0n ? -a.m : a.m, den = BigInt(b);
    const k = a.e + n;
    if (k >= 0) num *= 10n ** BigInt(k); else den *= 10n ** BigInt(-k);
    const q = (num / den).toString().padStart(n + 1, '0'), left = num % den !== 0n;
    return (a.m < 0n ? '-' : '') + q.slice(0, q.length - n) + '.' + q.slice(q.length - n) + (left ? '1' : '');
  }
  // ((2.1.0, fix/money-tables, J5-06) a decimal written out in the engine's form (−1.25 → "-1.25"), and a number as shown in a box or a
  // table (the number format, groups, −) read as one, or null
  function decText(a) {
    const neg = a.m < 0n, d = (neg ? -a.m : a.m).toString();
    if (a.e >= 0) return (neg ? '-' : '') + d + '0'.repeat(a.e);
    const k = -a.e, t = d.padStart(k + 1, '0');
    return (neg ? '-' : '') + t.slice(0, t.length - k) + '.' + t.slice(t.length - k);
  }
  // ((2.2.1, the parts' "cross" of core/tools/parts.mjs) moved as it was from page/app/0070-history.js: the beginning of a long text, for titles and
  // announcements
  function clip(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n) + '…' : t; }
  // ((2.3.0, feature/ui-230, the parts' "cross") moved as they were from page/app/0020-helpers.js: the last call of several, ms after it; and
  // a value from a table whose keys come from outside (names of functions, variables, units): never something inherited from
  // Object.prototype (a user variable may be called "constructor")
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
  // ((2.3.1, T-03) the answers (nodes) of a tool that works them out a moment after a change (ms) and waits for the engine: from the change until the
  // newest answers are there, those of before are dimmed and do nothing (inert), as in the everyday calculations. Returns what a change calls
  // (nodes: a function when they are made anew with each calculation, as the cells of a table)
  // ((2.3.1, WA-1) gen: the generations of the tool (QalcCore.async.latest). A change makes the answers on their way old at once, not when the next sum starts ms later: 777 typed in
  // the second box of the converter was written over by the answer for the first. Without gen: a tool that waits for nothing)
  function answersOf(nodes, work, ms, gen) {
    let n = 0;
    const list = () => (typeof nodes === 'function' ? nodes() : nodes), old = (on) => { for (const x of list()) x.inert = on; };
    const soon = debounce(async () => { const my = n; try { await work(); } finally { if (my === n) old(false); } }, ms);
    // (a change made in the answers themselves, a switch of a picture tapped, a slider under it: they stay alive, or the next tap would be lost)
    return () => { const e = window.event, at = e && e.target; n++; old(!(at instanceof Node && list().some((x) => x.contains(at)))); if (gen) gen.next(); soon(); };
  }
  const own = (table, key) => (Object.prototype.hasOwnProperty.call(table, key) ? table[key] : undefined);
  // ((2.3.0) moved as it was from page/app/0230-area.js)
  // "≈ 0.7390851332", "= 1" … -> the number
  function numberPart(t) {
    const m = String(t).split('≈').pop().split('=').pop().trim().replace(/−/g, '-').replace(/\s/g, '');
    return m;
  }
  // ((2.3.0, stage/2.3.0-a, the parts' "cross") moved as it was from page/app/0190-sliders.js, ten parts use it
  // numbers sent to the engine: all digits ("e" would be Euler's number in some positions). ((2.3.0, NG-242) the e of a power of ten alone: a range of θ
  // from 0 to e went as E and was 0, exp(1) as Exp(1))
  function engineNum(v) {
    return String(v).replace(/([\d.])e(?=[+\-−]?\d)/g, '$1E');
  }
  // ((2.3.1, S-09) A table that comes from elsewhere (pasted, a CSV file): where its cells end and which of "." and "," is the decimal sign is not guessed. Every way to read it is tried, and a way
  // counts only when each number, written back in that way (its groups of three with it), is the text that came: 1.5 is no number with "," as the decimal sign (it would be written 15), 3.125 is one
  // both ways. One way left: that. Two or more with other values: all of them given back, and the page asks (tableIn, page/app/0110). None (1,5 beside 2.25): clash, and the page says so and stops
  const CELL = /^(\(?[−+-]?[¥$€£₩]?\s?)((?:\d|[.,]\d)[\d., \u00a0\u202f\u2009]*?)(\s?(?:[%¥$€£₩]|[eE][−+-]?\d+)?\)?)$/, UNIT = /^([−+-]?)((?:\d|[.,]\d)[\d., \u00a0\u202f\u2009]*?)(\s?[^\d\s.,;:()+−*/×÷^=<>-][^\s,;]*)$/; // (UNIT: 12,5 kg, its unit kept as it is)
  const GLUED = /\d\s*[;,]\s*[\d+−-]|\d\s+[\d+−-]/; // (numbers still joined in a cell: 1,5;2)
  // the digits of a whole number in groups, as written elsewhere: 1,234,567, or 12,34,567 as in India
  function inGroups(n, sign, step) {
    const out = [];
    let end = n.length, size = 3;
    while (end > size) { out.push(n.slice(end - size, end)); end -= size; size = step; }
    out.push(n.slice(0, end));
    return out.reverse().join(sign);
  }
  // the text of a number (its sign and unit apart) read with the decimal sign d: [whole, fraction or null], or null when that written back is not the text
  function readAs(t, d) {
    const at = t.lastIndexOf(d), int = at < 0 ? t : t.slice(0, at), frac = at < 0 ? null : t.slice(at + 1), g = /[^\d]/.exec(int);
    if (frac !== null && !/^\d*$/.test(frac)) return null;
    if (!g) return [int, frac];
    const n = int.replace(/[^\d]/g, '');
    if (g[0] === d || n[0] === '0') return null;
    return inGroups(n, g[0], 3) === int || (g[0] === ',' && inGroups(n, ',', 2) === int) ? [n, frac] : null;
  }
  // the ways to read the cells of a table: { ways: [{ rows, sign, sure }], clash }. In the rows a number has no groups and the decimal sign of the page (dec); sure: written as the page writes
  function waysOf(rows, dec, units, group) {
    const cell = (x) => { const m = CELL.exec(x) || (units ? UNIT.exec(x) : null); return m && { m, '.': readAs(m[2], '.'), ',': readAs(m[2], ',') }; };
    const seen = rows.map((r) => r.map((x) => { const c = cell(x); return c && (c['.'] || c[',']) ? c : null; })), signs = [dec, dec === '.' ? ',' : '.'];
    const can = (cs) => signs.filter((d) => cs.every((c) => !c || c[d]));
    const wrote = (signAt) => rows.map((r, i) => r.map((x, j) => { const c = seen[i][j]; if (!c) return x; const v = c[signAt(j)]; return c.m[1] + v[0] + (v[1] ? dec + v[1] : '') + c.m[3]; }));
    const nums = seen.map((r) => r.filter(Boolean).length), all = can(seen.flat());
    if (all.length) {
      // (as the page writes: its decimal sign, and its own sign for the groups, 1,200 with a decimal point; a space is of the format that has it)
      const plain = all[0] === dec && seen.every((r) => r.every((c) => !c || /^\d*$/.test(c.m[2].replace(dec, '').replace(/[\u202f\u2009\u00a0]/g, ' ').split(group).join(''))));
      return { nums, clash: null, ways: all.map((d) => ({ rows: wrote(() => d), sign: d, sure: plain && d === dec })) };
    }
    // (the times 9.30 beside the prices 1,5: a sign for each column, when no column can be read in two ways)
    const cols = [];
    for (let j = 0; j < rows.reduce((n, r) => Math.max(n, r.length), 0); j++) cols.push(can(seen.map((r) => r[j])));
    const one = (d) => { const c = seen.flat().find((x) => x && x[d] && !x[d === '.' ? ',' : '.']); return c ? c.m.slice(1).join('').trim() : ''; };
    const alike = (j, d) => JSON.stringify(wrote(() => d).map((r) => r[j]));
    if (cols.some((c, j) => !c.length || (c.length > 1 && seen.some((r) => r[j] && JSON.stringify(r[j]['.']) !== JSON.stringify(r[j][',']))))) return { nums, clash: [one(','), one('.')], ways: [] };
    return { nums, clash: null, ways: [{ rows: wrote((j) => cols[j][0]), sign: '', sure: false }] };
  }
  /**
   * The ways to read a table. cut(sep): its rows and cells with that sign between the cells ('' none, null: as the place cuts what is no table); seps: the signs that may stand there; units: 12,5 kg is a
   * number too. { ways: [rows …], seps: the sign between the cells of each, sign: the decimal sign of the only way when it is not the page's, clash: two numbers that no one sign reads }
   */
  function tableWays(cut, seps, dec, units, group = dec === ',' ? '.' : ',') {
    const good = [], isNum = (x) => { const m = CELL.exec(x) || (units ? UNIT.exec(x) : null); return !!m && !!(readAs(m[2], '.') || readAs(m[2], ',')); };
    let clash = null;
    const take = (w, sep) => { if (w.clash) clash = clash || w.clash; good.push(...(w.ways[0] && w.ways[0].sure ? [w.ways[0]] : w.ways).map((x) => Object.assign(x, { sep }))); };
    for (const sep of seps) {
      const rows = cut(sep), w = waysOf(rows, dec, units, group), from = rows.length > 1 ? 1 : 0;
      if (sep === '\t' || sep === ';') {
        if (rows.some((r) => r.length > 1) && !(sep === ';' && w.nums.slice(from).some((n) => !n))) { good.length = 0; clash = null; take(w, sep); break; } // (nothing else in a table is written with these)
        continue;
      }
      if (sep && (rows[0].length < 2 || rows.some((r) => r.length !== rows[0].length))) continue;
      if (w.nums.slice(from).some((n) => !n) || rows.slice(from).some((r) => r.some((x) => GLUED.test(x) && !isNum(x)))) continue;
      if (!sep && from && !w.nums[0] && /[,;]/.test(rows[0][0])) continue; // (x,y over the numbers: two columns)
      take(w, sep);
      if (!sep && w.ways[0] && w.ways[0].sure) break;
    }
    if (!good.length && !clash) take(waysOf(cut(null), dec, units, group), null);
    const seen = new Set(), ways = good.filter((w) => { const k = JSON.stringify(w.rows); return !seen.has(k) && !!seen.add(k); });
    return { ways: ways.map((w) => w.rows), seps: ways.map((w) => w.sep), sign: ways.length === 1 && ways[0].sign !== dec ? ways[0].sign : '', clash: ways.length ? null : clash };
  }
  // (2.6.0, SCREENS 14) the ways to read a pasted table, in the sheet that asks: each button shows its rows as a table ("1 | 5 / 2 | 5" was not understood)
  function wayTables(ways, rows) {
    ways.forEach((w, i) => {
      const b = document.querySelector('#sheet.open [data-key="w' + i + '"]');
      if (!b) return;
      const t = document.createElement('table'), wide = Math.min(6, Math.max(...w.map((r) => r.length)));
      t.className = 'way-tbl'; t.setAttribute('aria-hidden', 'true'); // (the name of the button says the rows)
      b.setAttribute('aria-label', b.textContent);
      for (const j of rows) { const tr = document.createElement('tr'); for (let c = 0; c < wide; c++) { const d = document.createElement('td'); d.textContent = clip(String((w[j] || [])[c] || ''), 14); tr.append(d); } t.append(tr); }
      b.textContent = b.textContent.replace(/\s*[:：].*$/s, ''); b.append(t);
    });
  }
  const small = (x, by, least = 0.6) => x.style.setProperty('--fit', String(Math.max(least, Math.floor(by * 98) / 100))), whole = (x) => x.style.removeProperty('--fit'); // (a share of the size in style.css: a size in px would be made larger again by the letters of the phone)
  // the line at the bottom with the main answer: its value under its name when it does not fit beside it ("13,5…" with letters at 200 %). → under it
  function fitPin(pin, v) {
    pin.classList.remove('two'); whole(v);
    if (v.scrollWidth <= v.clientWidth + 1) return false;
    pin.classList.add('two');
    if (v.scrollWidth > v.clientWidth + 1) small(v, v.clientWidth / v.scrollWidth);
    return true;
  }
  // (2.6.0, D-275: twelve digits, letters at 200 %, 320 px) a tool with long values. What is typed has the whole width when it does not fit beside its name ("123,456,7" of 123,456,789,012 was
  // in sight); an answer is written smaller, down to 60 %, before a number is broken in two ("1,694,958,83 / 2円"), and its name has the whole width when the answer stands under it
  function fitValues(body) {
    if (!body || !body.isConnected || !body.clientWidth) return;
    const words = (x) => { const w = x.offsetWidth, s = getComputedStyle(x), pad = parseFloat(s.paddingLeft) + parseFloat(s.paddingRight), t = document.createRange(); x.style.overflowWrap = 'normal'; t.selectNodeContents(x); const n = x.offsetWidth > w + 1 || t.getBoundingClientRect().width > w - pad + 1; x.style.overflowWrap = ''; return n; }; // num-ok: draw (a word that is broken inside)
    for (const r of body.querySelectorAll('.geo-size')) {
      if (!r.offsetParent) continue;
      const i = r.querySelector(':scope > input'), name = r.querySelector(':scope > .geo-lbl');
      r.classList.remove('long'); if (i) whole(i);
      if ((i && i.scrollWidth > i.clientWidth + 1) || (name && words(name)) || Array.from(r.querySelectorAll(':scope > .seg button')).some(words)) r.classList.add('long');
      if (i && i.scrollWidth > i.clientWidth + 1) small(i, i.clientWidth / i.scrollWidth);
    }
    // (the price and the shares of the buys: under each other when one of them does not fit)
    const buys = body.querySelector('.buy-row') && body.querySelector('.buy-row').parentElement;
    if (buys) { buys.classList.remove('buy-two'); if (Array.from(buys.querySelectorAll('.buy-row input')).some((i) => i.scrollWidth > i.clientWidth + 1)) buys.classList.add('buy-two'); }
    for (const v of body.querySelectorAll('.tool-out .geo-val')) {
      const row = v.parentElement, name = row.querySelector('.geo-name');
      row.classList.remove('under'); whole(v);
      const room = row.clientWidth - 24;
      v.style.overflowWrap = 'normal'; v.style.flex = '0 0 min-content'; const need = v.offsetWidth; v.style.overflowWrap = v.style.flex = '';
      if (need > room && room > 0) small(v, room / need, row.classList.contains('tool-main') ? 0.5 : 0.6);
      if (name && v.offsetTop >= name.offsetTop + name.offsetHeight - 1) row.classList.add('under');
    }
  }
  // (body: looked at again when its width or the letters change)
  function fitting(body) {
    if (typeof ResizeObserver !== 'function') return () => {};
    let w = 0;
    new ResizeObserver(() => { if (body.clientWidth !== w) { w = body.clientWidth; fitValues(body); } }).observe(body);
    return () => fitValues(body);
  }
  QC.text = Object.freeze({ clip, numberPart, engineNum, tableWays, wayTables, fitting, fitPin });
  // ((2.3.1, T-09) the answers of a tool that works out only when it is told to (Draw, a box left): they are of the texts that the boxes had when made(i) was
  // said, and while the boxes have others they do nothing (inert). boxes: the boxes, one function for each part that is worked out for itself (the graph,
  // the area under it); see(): asked at each change of a box
  function answersFor(boxes, nodes) {
    const now = (f) => Array.from(f(), (x) => x.value).join('\u0000'), of = boxes.map(() => null);
    const see = () => { const old = of.some((t, i) => t !== null && t !== now(boxes[i])); for (const x of nodes()) if (x) x.inert = old; };
    return { made: (i) => { of[i] = now(boxes[i]); see(); }, see };
  }
  // ((2.3.1, T-12) an engine's decimal beyond the numbers of JavaScript (1.2E999): its mantissa with n digits (trim: without the zeros at the end) and its
  // exponent; null: an ordinary number (near)
  function farNumber(x, n, trim) {
    const q = typeof x === 'string' && /^(-?\d+(?:\.\d+)?)E([+-]?\d+)$/.exec(x); // regex-ok: the engine's decimal, not an expression
    if (!q || Math.abs(Number(q[2])) <= 290) return null; // num-ok: count (an exponent)
    const [m, e] = Number(q[1]).toExponential(n - 1).split('e'); // num-ok: approx (15 digits at most are shown)
    return { m: trim && m.includes('.') ? m.replace(/0+$/, '').replace(/\.$/, '') : m, e: Number(e) + Number(q[2]) }; // num-ok: count
  }
  const near = (x) => Number(x); // num-ok: approx (a value shown with 15 digits at most)
  // about how much a quotient { n, d } of decimals is (the value beside an exact input n/d of the history)
  const quotNum = (q) => { const N = QalcCore.numbers; return Number(N.decQuotText(N.dec(q.n.m, q.n.e), N.dec(q.d.m, q.d.e), 25 + Math.max(0, -q.n.e - q.d.e) + q.d.m.toString().length)); }; // num-ok: approx
  // a precise number that is a simple fraction or a simple multiple of π (3.14159265358979 -> π,
  // 4.71238898038469 -> 3π/2, 0.25 -> 1/4), as exact text, or ''
  function niceNumber(v) {
    const tol = 1e-10 * Math.max(1, Math.abs(v));
    if (Math.abs(v) < 1e-13) return '0';
    const sign = v < 0 ? '−' : '';
    for (let q = 1; q <= 12; q++) {
      const p = Math.round(Math.abs(v) * q);
      if (p && p <= 1000 && Math.abs(Math.abs(v) - p / q) < tol) return sign + (q === 1 ? String(p) : p + '/' + q);
    }
    for (let q = 1; q <= 12; q++) {
      const p = Math.round(Math.abs(v) * q / Math.PI);
      if (p && p <= 100 && Math.abs(Math.abs(v) - p * Math.PI / q) < tol) return sign + (p === 1 ? '' : p) + 'π' + (q === 1 ? '' : '/' + q);
    }
    return '';
  }
  // (the colours of a surface by its height, t from 0 to 1)
  const VIRIDIS = [[68, 1, 84], [65, 68, 135], [42, 120, 142], [34, 168, 132], [122, 209, 81], [253, 231, 37]];
  function viridis(t) {
    t = Math.max(0, Math.min(1, t)) * (VIRIDIS.length - 1);
    const i = Math.min(VIRIDIS.length - 2, Math.floor(t)), f = t - i, a = VIRIDIS[i], b = VIRIDIS[i + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  }
  // (what of a line goes into the field: QalcCore.value.insertText, in the angle unit of that line at, NG-172)
  function insertText(h, at) { return QalcCore.value.inUnit(String((at && at.angle) || ''), () => QalcCore.value.insertText(h)); }
  // (a value of a graph with its sign: ≈ stays, = is put before an exact one)
  const shownValue = (val) => (val.text.indexOf('≈ ') === 0 ? val.text : '= ' + val.text);
  QC.fn = Object.freeze({ debounce, own, answersOf, answersFor, farNumber, near, quotNum, niceNumber, viridis, insertText, shownValue });
  // ((2.2.1, UI-18 and fix/ui-last-221 UL-02) a choice of a list (select) whole in its box: where the box is narrow, the one chosen is shown
  // without its last words in brackets ("(typical)"), then without the others ("(SUS304)"), then in smaller letters, down to 80 %; its
  // title keeps every word. First in cad.js alone; the materials of AR measuring, of the shapes and of
  // the solid from a profile were cut at 360 px
  function wholeChoice(sel) {
    const whole = Array.from(sel.options, (o) => o.textContent), probe = sel.cloneNode(false);
    probe.removeAttribute('id'); probe.removeAttribute('aria-label');
    probe.classList.add('whole-probe'); probe.setAttribute('aria-hidden', 'true'); probe.tabIndex = -1;
    const back = () => { whole.forEach((t, i) => { if (sel.options[i] && sel.options[i].textContent !== t) sel.options[i].textContent = t; }); };
    const fit = () => {
      if (!sel.clientWidth) return;
      back();
      sel.style.fontSize = '';
      const o = sel.selectedOptions[0];
      sel.title = o ? whole[o.index] : '';
      if (!o) return;
      if (probe.parentNode !== sel.parentNode) sel.after(probe);
      const fits = (t, k) => {
        const one = document.createElement('option');
        one.textContent = t; probe.replaceChildren(one);
        probe.style.fontSize = k === 1 ? '' : size * k + 'px';
        return probe.offsetWidth <= sel.offsetWidth;
      };
      const size = parseFloat(getComputedStyle(sel).fontSize); // num-ok: draw
      const t0 = whole[o.index], t1 = t0.replace(/\s*[（(][^()（）]*[)）]$/, ''), t2 = t1.replace(/\s*[（(][^()（）]*[)）]/g, '');
      const t = [t0, t1, t2].find((x) => fits(x, 1)) || t2;
      let k = 1;
      while (k > 0.8 && !fits(t, k)) k = Math.max(0.8, k - 0.05);
      probe.replaceChildren();
      if (k < 1) sel.style.fontSize = size * k + 'px';
      if (t !== t0) o.textContent = t;
    };
    sel.addEventListener('change', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(sel);
  }
  // ((2.2.2, fix/stale-shape-222, NG-846) what is drawn as large as its box (a canvas, a diagram laid out for a width, a list put beside a button) drawn again when the box has another size: the
  // phone turned, its keyboard, a split screen. Until then each drew once, by the size of then, and a drawing of CAD or a chart was stretched. again: the drawing, the newest one given for
  // the box; told each time it has drawn. What is no drawing but a size set on a part of the page is taken off and worked out again
  // on another screen: onScreen, below; tests/ui/test-staleshape222.js opens every screen, changes its size and compares)
  const onSize = (() => {
    const kept = new WeakMap(); // cache-ok: state (the drawing of each box)
    const watch = typeof ResizeObserver === 'function' ? new ResizeObserver((l) => { for (const x of l) for (const k of kept.get(x.target).values()) look(x.target, k); }) : null;
    const size = (n, wide) => n.clientWidth + (wide ? '' : 'x' + n.clientHeight);
    const look = (n, k) => {
      const other = () => n.isConnected && n.clientWidth > 0 && size(n, k.wide) !== k.size;
      if (k.wait || !other()) return;
      k.wait = requestAnimationFrame(() => { k.wait = 0; if (!other()) return; k.again(); k.size = size(n, k.wide); });
    };
    // (wide: only another width counts, for a drawing that makes its box as high as it is itself)
    // (who: two parts of the page that watch the same box, each its own: the pane of Conversion took the place of the ridges beside the history, which then kept the height of before; GP-1, 2.3.2)
    return (n, again, wide = false, who = '') => {
      const all = kept.get(n) || new Map(), k = all.get(who) || { again, size: '', wide, wait: 0 }, first = !kept.has(n);
      k.again = again; k.wide = wide; k.size = size(n, wide); all.set(who, k); kept.set(n, all);
      if (first && watch) watch.observe(n);
    };
  })();
  // ((2.3.0, NG-846) another screen (the phone turned, its keyboard, a split screen): all that is worked out from the size of the screen and set on the parts of the main screen, worked out
  // again, each by the part of the page that sets it, in the order given (what is above and changes the height of what is under it first). font: a font has come, the screen is the same: what
  // was measured with the font of before (the notation was cut on the wrong side the first time, the number of a line of the history stood 2 px lower)
  const again = [];
  const onScreen = (order, fn) => { again.push([order, fn]); again.sort((a, b) => a[0] - b[0]); }; // num-ok: count
  const newScreen = (font) => { for (const [, fn] of again) fn(font); };
  if (window.addEventListener) window.addEventListener('resize', () => newScreen(false));
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => newScreen(true));
  // ((2.3.0, NG-850) two quick taps on a button that opens or closes something: the second one met what had come under the finger meanwhile. It closed the sheet that the first had
  // opened (nothing seemed to happen), opened the menu behind a screen that was closed, or typed a key. A touch in the same place within 0.4 s of the one before is let go when another
  // sheet, panel or menu is on top than at that one, or when what the first touched is no longer in its place and another thing is (the line of a new answer had come under it); the same
  // button, a key typed twice, two keys beside each other are as they were)
  const TWICE = { ms: 400, px: 30 };
  let tapped = null, letGo = false;
  const onTop = () => { const s = document.querySelector('#sheet.open'), p = document.querySelectorAll('.panel.open'); return s ? s.firstChild : document.querySelector('#drawer.open') || p[p.length - 1] || document.body; }; // num-ok: count
  const alike = (a, b) => a === b || a.contains(b) || b.contains(a) || (a.tagName === b.tagName && a.className === b.className && a.textContent === b.textContent); // (drawn again: the same)
  const moved = (was) => { const now = document.elementFromPoint(was.x, was.y); return !!now && !alike(was.on, now); };
  // (and a click that lands on another thing than the finger was put on: the page changed under it between the two)
  const slid = (e) => !!tapped && e.timeStamp - tapped.at < 1000 && !alike(tapped.on, e.target) && moved(tapped); // num-ok: draw
  if (window.addEventListener) {
    window.addEventListener('pointerdown', (e) => {
      if (!e.isTrusted) { letGo = false; return; } // (made by a program, at no place)
      const top = onTop(), was = tapped; quick = !!was && e.timeStamp - was.at < 600; // num-ok: draw
      letGo = !!was && e.isPrimary && e.timeStamp - was.at < TWICE.ms && Math.hypot(e.clientX - was.x, e.clientY - was.y) < TWICE.px && (top !== was.top || moved(was)); // num-ok: draw
      if (letGo) { e.stopImmediatePropagation(); e.preventDefault(); return; }
      tapped = { at: e.timeStamp, x: e.clientX, y: e.clientY, top, on: e.target };
    }, true);
    for (const type of ['pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) window.addEventListener(type, (e) => { if (type === 'click' && !e.detail) return; if (!letGo && !(type === 'click' && slid(e))) return; e.stopImmediatePropagation(); if (!/^touch/.test(type) && e.cancelable) e.preventDefault(); }, { capture: true, passive: /^touch/.test(type) }); // (passive: the scrolling waits for nothing)
  }
  // ((2.3.0, NG-855) what adds a line to the history, asked for again by a quick second tap on the same button: true, and not done again (two lines the same were added)
  let last = '', quick = false; // (quick: this tap came within 0.6 s of the one before; a key of a keyboard and a click by a program are no second tap)
  const twice = (what) => { const same = quick && !!tapped && performance.now() - tapped.at < 1000 && what === last; last = what; quick = false; return same; }; // num-ok: draw (a click without a finger, long after two quick taps, is none of them: NG-169)
  // ((2.3.0, NG-851) what the back button closes first: each part of the page that opens a small list over itself says how; true: it was open, and is closed)
  const closers = [];
  const onBack = (fn) => { closers.push(fn); };
  const back = () => closers.some((fn) => fn());
  // ((2.3.0, NG-858) how much larger an element is drawn than its own pixels are (with large letters of the phone the panels are, up to 1.15 times): the place of a finger is in the pixels of the
  // screen, a drawing counts in its own; without it a tap on a drawing of CAD or a 3D graph took a point up to 15 % of the width away from the finger
  const drawn = (e) => e.getBoundingClientRect().width / e.offsetWidth || 1; // num-ok: draw
  // ((2.6.0, L70) is the user still where a tool was asked for? Its parts are read from files, and one who had gone back meanwhile was brought to it. here = stay() when it is asked for; here() when it is ready: false, a panel was closed since then. leave(): one is closed)
  let gone = 0;
  const leave = () => { gone++; }, stay = () => { const at = gone; return () => at === gone; };
  // ((2.6.0, L31) a row of buttons that scrolls sideways (the categories of a list, the groups of Tools, the samples of a graph) did not say that it goes on, nor what there is at its end: a button
  // stays at its end while it is wider than the screen, and opens it, the same buttons in lines under each other. One of them tapped, or the button again, or Back, and it is a row again.
  // words: the button's text, the one of the open row, and what the row is when a screen has more than one (read aloud: three buttons were called "Show all"). Gives the box with the row and its button, to be put in the place of the row
  let openBand = null;
  onBack(() => { if (!openBand || !openBand.isConnected || !openBand.offsetWidth) return false; openBand.shut(); return true; });
  function band(strip, words) {
    const box = document.createElement('div'), btn = document.createElement('button');
    box.className = 'band ' + strip.classList[strip.classList.length - 1] + '-band'; btn.type = 'button'; btn.className = 'band-all';
    const fit = () => { const on = box.classList.contains('band-open'); box.hidden = strip.hidden; btn.hidden = strip.hidden || !on && strip.scrollWidth <= strip.clientWidth + btn.offsetWidth + (btn.hidden ? 1 : 0); };
    const set = (on) => {
      box.classList.toggle('band-open', on); const say = words[on ? 1 : 0]; btn.textContent = say + (/ /.test(say) ? '\u00a0' : ' ') + (on ? '▴' : '▾'); btn.setAttribute('aria-expanded', String(on)); if (words[2]) btn.setAttribute('aria-label', say + ' – ' + words[2]);
      if (on) { if (openBand && openBand !== box) openBand.shut(); openBand = box; strip.scrollLeft = 0; } else if (openBand === box) openBand = null;
      const it = on ? null : strip.querySelector('.on'); if (it) strip.scrollLeft = it.offsetLeft - strip.offsetLeft - (strip.clientWidth - it.offsetWidth) / 2;
      fit();
    };
    box.shut = () => set(false); set(false);
    btn.addEventListener('click', () => set(!box.classList.contains('band-open')));
    strip.addEventListener('click', (e) => { if (e.target !== strip && box.classList.contains('band-open') && e.target.closest('button')) set(false); }, true); // (before the button's own work: a place scrolled to is measured under the row, not under the lines)
    strip.addEventListener('change', () => { if (box.classList.contains('band-open')) set(false); });
    if (window.MutationObserver) new MutationObserver(fit).observe(strip, { childList: true, attributes: true, attributeFilter: ['hidden'] });
    box.append(strip, btn); onSize(box, fit, true, 'band');
    return box;
  }
  QC.ui = Object.freeze({ leave, stay, wholeChoice, onSize, onScreen, onBack, back, twice, drawn, band });
  // ((2.6.0) the name of a unit in the language, from the browser (Intl): foot, Fuß, フィート; '' for one it has no name for
  const UNIT_ID = { m: 'meter', km: 'kilometer', cm: 'centimeter', mm: 'millimeter', ft: 'foot', in: 'inch', yd: 'yard', mi: 'mile', kg: 'kilogram', g: 'gram', lb: 'pound', oz: 'ounce', h: 'hour', min: 'minute', s: 'second', ms: 'millisecond', d: 'day', week: 'week', month: 'month', year: 'year', '°': 'degree',
    ha: 'hectare', acre: 'acre', L: 'liter', mL: 'milliliter', gal: 'gallon', fl_oz: 'fluid-ounce', GB: 'gigabyte', MB: 'megabyte', kB: 'kilobyte', TB: 'terabyte', bit: 'bit', byte: 'byte' };
  const unitWord = (u, lang) => { const id = Object.prototype.hasOwnProperty.call(UNIT_ID, u) ? UNIT_ID[u] : ''; if (!id) return ''; try { const p = new Intl.NumberFormat(lang, { style: 'unit', unit: id, unitDisplay: 'long' }).formatToParts(2).filter((x) => x.type === 'unit').map((x) => x.value).join(' ').trim(); return p === u ? '' : p; } catch (e) { return ''; } };
  QC.num = Object.freeze({ unitWord, decAlign, decAdd, decMul, decNeg, decCmp, decDivText, decText });
  // ((2.3.0, NG-650) what acts when the finger is lifted (a key, a tab, a line of the history) may move the screen; the click of the same touch comes
  // after that, to what is under the finger then: from Conversion to Simple it was AC, and the expression was gone; from Simple to Functions it typed
  // ans. That click is let go when it falls on something else than what was touched
  let lifted = null;
  window.addEventListener('pointerdown', () => { lifted = null; }, true);
  window.addEventListener('click', (e) => {
    const l = lifted;
    if (!l || !e.detail) return; // (detail 0: of a keyboard or a screen reader)
    lifted = null;
    if (l.node.isConnected && l.node.contains(e.target)) return;
    e.stopImmediatePropagation(); e.preventDefault();
  }, true);
  // The start of the page (2.3.2, item 46; until then in 0580-boot.js). mark(k): the time of a step, once (ui: the first screen is there, all: app-2.js too, engine: ready, first: the
  // first answer), and one line of them in the console, which the app writes to its log (adb logcat -s QCalc); ui is told to the system as "fully drawn" (pageReady). times(): the steps of this start for About, in ms from the start of the app (of its process when that was started for it, else of its
  // window): { app, web, page, ui, engine }. building: while the first screen is put together nothing is measured, each measure had the browser lay the page out once more (7 times)
  const steps = {};
  // (what one part of the page gives to the others by one name, each set beside the function it is: parts.mjs counts the names a part takes from another)
  QC.give = { failed: false, notes: () => { }, mine: () => 'USD', words: () => Promise.resolve(true), tools: () => { }, lifted: () => { }, kept: () => { }, fade: (box) => { }, sideways: (body) => { }, tabs: /** @type {(pad?: HTMLElement) => void} */ (() => { }) };
  QC.start = {
    building: false,
    engine: null, // (what the engine answers to "init", asked as soon as it can be: 0150, taken up by startEngine)
    lines: (all) => ('engine' in steps ? all : 12), // (the lines of the history drawn at once: at the start those that can be seen)
    rest: () => null, // (the engine while it starts: = waits for it, commit)
    mark(k) {
      if (k in steps) return;
      steps[k] = Math.round(window.performance && performance.now ? performance.now() : 0);
      if (k === 'ui') { try { if (window.QalcNative && QalcNative.pageReady) QalcNative.pageReady(); } catch (e) { } }
      if (k === 'engine' || k === 'first') { try { console.info('QCalc startup: ' + Object.keys(steps).map((x) => x + ' ' + steps[x] + ' ms').join(', ')); } catch (e) { } }
    },
    times() {
      let a = null;
      try { a = window.QalcNative && QalcNative.startTimes ? JSON.parse(QalcNative.startTimes()) : null; } catch (e) { a = null; }
      const before = a && a.process > 0 ? a.process : 0, own = a ? a.now - performance.now() : 0, at = (k) => (k in steps ? Math.round(before + own + steps[k]) : 0);
      return { app: before, web: a ? before + a.web : 0, page: a ? before + a.page : 0, ui: at('ui'), engine: at('engine') };
    }
  };
  QC.fold = { io: null, on: false, by: '', set() { }, scrolled() { }, atEnd() { }, screen() { }, swipes() { }, grip: () => document.createElement('span'), button: () => document.createElement('button'), bar: () => document.createElement('button') }; // (the keys hidden and shown: qc-fold.js puts its own here)
  QC.back = { all() { }, start() { }, leave() { }, drop() { }, note() { }, each() { }, drafts: [] }; // (the row with the way back above the field, 2.6.0: qc-back.js)
  QC.steps = { io: null, note() { }, step: () => false, key: () => false, begin() { }, before() { }, take: () => null, give() { }, each() { } }; // (↶ and ↷ of the field: qc-steps.js puts its own here)
  QC.now = { io: {}, way() { }, made() { }, touch() { }, begin() { }, edit() { }, back: () => Promise.resolve(), leave() { } }; // (what comes back when the page's process was gone: qc-gone.js puts its own here)
  QC.offers = { io: /** @type {any} */ (null), open: false, update() { }, after: /** @type {(f: any, text: string, op?: boolean) => void} */ (() => { }), chosen: /** @type {(v: string, p: number, s: number, e: number) => readonly [number, number] | null} */ (() => null) }; // (the row over the field: qc-offers.js)
  QC.wide = { on: false, menu() { }, days() { }, open() { }, close: () => false, toggle() { }, start() { } }; // (the history over the whole screen: qc-wide.js)
  QC.press = { lifted: (node) => { lifted = { node }; } };
  // (2.3.0, NG-659, NG-660) steps that wait for the engine (=, a step of RPN), one at a time: the keys pressed meanwhile wait and come after it, in their order, as if they
  // had been pressed when its answer was there. (Until then a digit went on in the number still in the field, and a sign or = was let go without a word:
  // 12 + 3 = 5 + 1 = gave 12 + 35 …, and in RPN 3 ENTER 4 × 5 + gave 3 × 45.) say: shown when they wait half a second or longer (… × 2 =)
  // (NG-376) one that waited does what it did when it was pressed, in the field (field.go), whatever was opened meanwhile (Conversion, a form, a panel with formulas: aside, they keep
  // the focus). at: a step on the field, only while the field is what is typed into; put: waits, or is done at once. One that fails does not take the others with it. first: before those that wait
  QC.inTurn = (say) => {
    let on = false, shut = false, timer; const q = [];
    // (led: one that waited opened another box itself, ∫ its form: those after it go there, as they would have)
    let led = false;
    const go = (x) => {
      const here = !T.field || T.field.is(); if (here) led = false;
      try { if (x[2] || here || led) x[0](); else { T.aside = true; T.field.go(x[0]); } } catch (e) { try { console.error('turn', e); } catch (e2) { } }
      if (here && T.field && !T.field.is()) led = true; T.aside = false;
    };
    const tell = () => { if (on && q.length) { say('… ' + q.map((x) => x[1]).join(' ').slice(-24)); timer = setTimeout(tell, 900); } };
    const T = {
      field: null, type: null, aside: false, at: (f, name) => !!T.field && T.field.is() && T.wait(f, name), put: (f, name) => { if (!T.wait(f, name)) f(); },
      busy: () => on, asked: () => q.length,
      // ((2.3.2, item 47) at the start of the page. until: = waits for the engine or for the rest of the page before it has read the field: AC waits behind it too (shut; else AC is at once and
      // took the expression away before it was worked out). hold: what was tapped needs the rest of the page: it, and all that is pressed after it, waits for p, whatever comes of p)
      shut: () => shut, until: (p) => { shut = true; const open = () => { shut = false; }; return Promise.resolve(p).then(open, open); },
      hold: (p) => { if (on) return; on = shut = true; const go = () => { shut = false; T.end(); }; Promise.resolve(p).then(go, go); }, next: () => (q.length ? q[0][1] : ''), start: () => { on = true; }, drop: () => { q.length = 0; },
      wait: (f, name, own, first) => { if (!on) return false; q[first ? 'unshift' : 'push']([f, String(name), own]); clearTimeout(timer); timer = setTimeout(tell, 500); return true; },
      end: () => { on = false; clearTimeout(timer); while (!on && q.length) go(q.shift()); if (q.length) timer = setTimeout(tell, 500); else led = false; },
    };
    return T;
  };
  // ((2.6.0, feature/ac-stop-260) what is being worked out is stopped (engine-bridge.js, stop): by a tap on "Calculating…" (eq), and by AC, which is where the hand is (key). The expression
  // stays; AC once more empties the field. AC stops = when it is shown as worked out (400 ms, when "Calculating…" comes): before that it empties the field as always, for one who types on
  // fast, and the line is recorded. Besides =, in the field it is the preview that runs: it ends, with no word, and AC empties the field; in a box of a tool or a graph it is what that works out
  QC.stops = (bridge, of) => {
    const LONG = 400; let from = 0, again = null, left = null;
    const S = {
      begin: () => { from = of.now(); return from; }, done: () => { clearInterval(again); },
      eq() { of.mark(); bridge.stop(); S.done(); again = setInterval(() => { if (of.busy()) bridge.stop(); else S.done(); }, 400); }, // (= may go on with another step: Giac, more digits)
      // (AC and then 8 + 1: a new calculation, as on any calculator, though the one that was stopped is still to be seen. Asked at the next key, once: is the field as AC left it?)
      fresh() { const was = left; left = null; return was !== null && was === of.typed(); },
      // AC: true when it stopped something and is to do nothing else
      key() {
        const w = bridge.work();
        // (!w: = is worked out and looks for its notes only: it is there in a moment; AC empties the field as always, and the line is recorded)
        if (of.busy()) { if (of.stopping() || of.now() - from < LONG || !w) return false; S.eq(); left = of.typed(); return true; } // (stopped already: AC once more)
        if (!of.tool()) { bridge.leave(LONG); return false; }
        if (!w || w.ms < LONG) return false;
        bridge.stop(true); of.say();
        return true;
      }
    };
    for (const e of ['pointerdown', 'keydown', 'input', 'click']) window.addEventListener(e, () => bridge.touched(e), true);
    // (a tool and a graph have a "Calculating…" of their own, and often no keys in sight: from the first second it says how long, and a tap on it stops, as under the field. In a part that
    // is read out by itself the words change once only. A tool that says nothing while it works, with no AC in sight either: a toast with Stop, until it is over)
    const inSight = (n) => { const r = n.getBoundingClientRect(), t = r.width ? document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) : null; return !!t && n.contains(t); };
    bridge.setLong((w) => {
      if (!w || of.busy()) { of.wait(null); return; }
      let said = !document.querySelector('.panel.open') || Array.from(document.querySelectorAll('.key.ctl')).some((k) => k.textContent === 'AC' && inSight(k));
      for (const n of document.querySelectorAll('.panel *')) {
        const mine = n.dataset && n.dataset.stop === n.textContent;
        if (n.childElementCount || !(mine || n.textContent === of.words()) || !n.getClientRects().length || (mine && n.closest('[aria-live], [role=status]'))) continue;
        n.textContent = n.dataset.stop = of.words(Math.floor(w.ms / 1000)); said = said || inSight(n);
      }
      if (!said) of.wait(() => { bridge.stop(true); of.say(); });
    });
    document.addEventListener('click', (e) => {
      const n = e.target instanceof Element ? e.target.closest('[data-stop]') : null;
      if (!(n instanceof HTMLElement) || n.dataset.stop !== n.textContent || !bridge.work()) return;
      e.preventDefault(); e.stopPropagation(); bridge.stop(true); of.say();
    }, true);
    return S;
  };
  // ((2.3.1, T-24) while the names of the user are being made, taken away or listed (user_defs, delete_def, define_…, and an Undo): = , M+ and the preview wait. An expression was written
  // with the names of before: a := √2 with 200,000 digits, whose ans the engine writes out before it lists the names, then a^2 at once was 10,000 m⁴ (the are), without a word; right
  // after the start too. Let go a moment after the answer, when whoever asked has read it, or has asked on
  let naming = null;
  QC.names = Object.freeze({
    hold: (p) => {
      const mine = Promise.all([naming, Promise.resolve(p).catch(() => { })]).then(() => new Promise((r) => { setTimeout(r, 0); })).then(() => { if (naming === mine) naming = null; }); // await-ok: let go only by the promise that set it
      naming = mine; return p;
    },
    now: () => !!naming, done: async () => { while (naming) await naming; }
  });
  // (2.3.0, NG-656) a list that is read first and made then, in one place: `box` says it is being read; what `make` gives is put in only when all of it is
  // made; whatever fails, reading or making, the box says so and has "Try again". (Until then an error while a list was made left "Loading…", or
  // nothing, for good.) say: { wait, failed, again } the words, a function for those that need the error; live: is the place still for this list?
  QC.listing = (box, say, read, make, live) => {
    const word = (w, e) => (typeof w === 'function' ? w(e) : w);
    const node = (tag, cls, text) => { const x = document.createElement(tag); x.className = cls; x.textContent = text; return x; };
    const start = () => {
      const wait = say.wait ? node('div', 'form-hint', say.wait) : node('div', 'spinner', '');
      box.replaceChildren(wait);
      let making = false; // (what `make` does itself may already have taken the word away: its error is said all the same)
      const mine = () => wait.parentNode === box && (!live || live());
      return Promise.resolve().then(read).then((v) => {
        if (!mine()) return;
        making = true; // await-ok: of this reading alone
        const made = [].concat(make(v) || []);
        if (mine()) box.replaceChildren(...made);
      }).catch((e) => {
        try { console.error('list', e); } catch (e2) { }
        if (!mine() && !making) return;
        const again = node('button', 'btn primary list-again', say.again), said = node('div', 'form-hint list-failed', word(say.failed, e));
        said.setAttribute('role', 'alert'); again.type = 'button'; again.addEventListener('click', start);
        box.replaceChildren(said, again);
      });
    };
    return start();
  };
  // (2.3.0, NG-655) where the caret of a field is: the end of a selection that moves (Shift+Home, Shift+◀: its start)
  QC.caretAt = (field) => (field.selectionDirection === 'backward' ? field.selectionStart : field.selectionEnd) || 0;
  // ---- ((2.3.0, D-173, D-174, the owner of 12-24 17:58, 18:08 and 19:57: "where do I touch to scroll the history", "my fingers are thick", "a flat upright drum") the drum at the right
  // edge of a list that scrolls. Turned with a finger the list goes the same way as the finger, at 1.6 times its way when it is slow (a line for 30 px) and up to 7.6 times when it is
  // fast; let go in motion it runs on. It answers over 44 px from the edge (more for a thick finger, whose middle is farther in: where the finger covers the drum), from the top of the list to its end. The lines are touched and held as before:
  // the drum takes a finger only when it moves. Its ridges turn with every scrolling, the mark beside them says where in the whole one is.
  // box.gripped: while it turns the keys do not fold, which would change the height under the finger
  const SLOW = 1.6, FASTER = 6, NEAR = 44;
  function grip(box, hum) {
    if (!box || !box.after || !window.requestAnimationFrame) return;
    const g = document.createElement('div'), ridges = document.createElement('i'), mark = document.createElement('b');
    g.className = 'grip'; g.setAttribute('aria-hidden', 'true'); g.hidden = true; g.append(ridges, mark);
    box.after(g);
    let at = null, take = null, due = 0, turned = 0, was = box.scrollTop, run = 0; // at: where it is drawn; take: the finger on it; run: the turn that goes on by itself
    const place = () => {
      due = 0;
      const far = box.scrollHeight - box.clientHeight, r = box.getBoundingClientRect(), high = r.height - Math.max(0, parseFloat(getComputedStyle(box).paddingBottom) - 12 || 0), on = far > 24 && high >= 96 && r.width > 0; // num-ok: draw (high: without what a bar over its end covers, as in choosing lines)
      if (g.hidden === on) g.hidden = !on;
      at = null;
      // (no more than 4 px of the 11 from ridge to ridge at a time: faster they would seem to turn back)
      turned = (turned + Math.max(-4, Math.min(4, (was - box.scrollTop) / SLOW)) + 11) % 11; was = box.scrollTop;
      if (!on) return;
      at = { top: r.top, h: high, right: r.right };
      g.style.cssText = 'top:' + r.top + 'px;height:' + high + 'px;left:' + (r.right - 14) + 'px';
      ridges.style.backgroundPositionY = turned.toFixed(1) + 'px'; // num-ok: draw
      mark.style.top = ((high - 28) * Math.min(1, box.scrollTop / far)).toFixed(1) + 'px'; // num-ok: draw
    };
    const soon = () => { if (!due) due = requestAnimationFrame(place); };
    // (its place with the part of a px that the list does not keep: at a slow turn a third of the way was lost)
    const go = (to) => { const p = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, to)); box.scrollTop = p; return p; };
    // px of the list for px of the finger, at v px per ms
    const gain = (v) => SLOW + Math.min(FASTER, Math.abs(v) * 3.2);
    const rest = () => { run++; if (!box.gripped) return; box.gripped = false; g.classList.remove('held'); box.dispatchEvent(new Event('scroll')); }; // (the keys fold now, when it stands more than a screen back)
    const down = (x, y, t, wide) => { rest(); place(); take = at && x > at.right - Math.max(NEAR, Math.min(72, 28 + (wide || 0))) && x <= at.right && y > at.top && y < at.top + at.h ? { x, y, t, v: 0, on: false } : null; };
    const move = (x, y, t) => {
      if (!take) return;
      // (a thick finger rolls a little in a tap: 8 px are none yet; and one that goes sideways is no turn)
      if (!take.on) { if (Math.abs(x - take.x) > 24) take = null; else if (Math.abs(y - take.y) >= 8) { Object.assign(take, { y, t, on: true, at: box.scrollTop }); box.gripped = true; g.classList.add('held'); if (hum) hum(); } return; }
      const dy = y - take.y;
      take.v = take.v * 0.6 + (dy / Math.max(4, t - take.t)) * 0.4;
      take.at = go(take.at - dy * gain(take.v));
      take.y = y; take.t = t;
    };
    const up = (t) => {
      const k = take; take = null;
      if (!k || !k.on) return;
      let v = t - k.t > 80 ? 0 : k.v, last = 0, stood = k.at;
      const mine = ++run, turn = (now) => {
        if (mine !== run) return;
        const dt = last ? Math.min(40, now - last) : 16; last = now;
        // (moved by something else, a new line or a search: it stops)
        if (Math.abs(v) < 0.03 || Math.abs(box.scrollTop - stood) > 2) { rest(); return; }
        const to = stood - v * dt * gain(v);
        stood = go(to);
        if (stood !== to) { rest(); return; } // (its beginning or its end)
        v *= Math.exp(-dt / 330);
        requestAnimationFrame(turn);
      };
      requestAnimationFrame(turn);
    };
    // (a touch while it runs on stops it, and does nothing to the line under it: its press ends)
    box.addEventListener('touchstart', (e) => { if (box.gripped && !take && e.target) e.target.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true })); }, { passive: true });
    box.addEventListener('touchstart', (e) => { take = null; if (e.touches.length === 1) down(e.touches[0].clientX, e.touches[0].clientY, e.timeStamp, e.touches[0].radiusX); else rest(); }, { passive: true });
    box.addEventListener('touchmove', (e) => { if (!take) return; if (e.touches.length !== 1) { up(Infinity); return; } if (e.cancelable) e.preventDefault(); move(e.touches[0].clientX, e.touches[0].clientY, e.timeStamp); }, { passive: false });
    box.addEventListener('touchend', (e) => up(e.timeStamp), { passive: true });
    box.addEventListener('touchcancel', () => up(Infinity), { passive: true });
    // (a mouse: on what is seen of it)
    box.addEventListener('mousedown', (e) => {
      down(e.clientX, e.clientY, e.timeStamp);
      if (!take || e.button || e.clientX < at.right - 16) { take = null; return; }
      e.preventDefault();
      const drag = (q) => move(q.clientX, q.clientY, q.timeStamp), end = (q) => { window.removeEventListener('mousemove', drag); up(q.timeStamp); };
      window.addEventListener('mousemove', drag); window.addEventListener('mouseup', end, { once: true });
    });
    box.addEventListener('scroll', soon, { passive: true });
    if (typeof MutationObserver === 'function') new MutationObserver(soon).observe(box, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
    onSize(box, soon, false, 'grip'); onScreen(10, soon);
    soon();
  }
  QC.grip = grip;
  // ---- ((2.2.2, fix/entry-222) the textbook input: moved as they were from page/app/0080; mlDrawn: the notation of a text; commaMode: the decimal comma)
  // what a key types (the field's text: "sin()" with the caret back 1, "(□)/(□)", "^2", "7") as LaTeX for MathLive's insert: the first box
  // (or the caret's place) is #0, which takes what is selected, the others #? (MathLive's placeholders)
  const ONE = { ' nCr ': '\\operatorname{nCr}', ' nPr ': '\\operatorname{nPr}', 'nCr ': '\\operatorname{nCr}', 'nPr ': '\\operatorname{nPr}', '×': '\\times ', '*': '\\times ', '÷': '\\div ', '/': '\\div ', '−': '-', '-': '-', '+': '+', '=': '=', '<': '<', '>': '>', '≤': '\\le ',
    '≥': '\\ge ', '≠': '\\ne ', 'π': '\\pi ', '∞': '\\infty ', '!': '!', '%': '\\%', '°': '\\degree ', '(': '(', ')': ')', '[': '\\lbrack ', ']': '\\rbrack ',
    '^': '^{#0}', '²': '^{2}', '³': '^{3}', '→': '\\to ', ' to ': '\\to ', ' ': '' };
  // ((2.6.0) a comma typed before the one of gcd(48, □): on to that empty place, as in the line; it was a third value)
  function nextSlot(mf, text) {
    if (!/^[,;]\s*$/.test(String(text)) || !mf.selectionIsCollapsed) return false;
    const at = mf.position, before = at > 0 ? mf.getValue(at - 1, at, 'latex') : ''; let t = ''; for (let n = 1; n < 5 && !/placeholder/.test(t); n++) t = mf.getValue(at, Math.min(at + n, mf.lastOffset), 'latex');
    if (!before || /placeholder/.test(before) || !/^(?:,|;|\{,\})(?:\\[,;: ]|\s)*\\placeholder/.test(t)) return false;
    mf.executeCommand('moveToNextPlaceholder'); return true;
  }
  function tex(text, back, mlDrawn, commaMode) {
    let t = String(text);
    if (back) t = t.slice(0, t.length - back) + '□' + t.slice(t.length - back);
    if (Object.prototype.hasOwnProperty.call(ONE, t)) return ONE[t];
    if (/^[;,]\s*$/.test(t)) return commaMode ? (t[0] === ',' ? '{,}' : ';') : ',';
    if (/^\.$/.test(t)) return '.';
    if (/^\d+$/.test(t) || /^[A-Za-z]$/.test(t)) return t;
    // (a power after what is there: x², x⁻¹, xʸ)
    const pw = /^\^(.*)$/.exec(t);
    if (pw) { const inner = pw[1].replace(/^\((.*)\)$/, '$1'); const r = inner && mlDrawn(inner); return '^{' + (r ? r.tex.replace(/\{\\char"2C\}/g, '{,}') : '#0') + '}'; }
    const r = mlDrawn(t);
    if (!r) return null;
    let k = 0, x = r.tex.replace(/\{\\char"2C\}/g, '{,}');
    if (!t.includes('□')) x = x.replace(/^\s*\\square\s*/, '').replace(/\s*\\square\s*$/, ''); // (a sign by itself, · ± ‰ ‼: the notation has boxes at its sides, which are not typed: 5 and · was 5 □×□; NG-161)
    if (t.length > 2 && t[0] === ' ' && t.endsWith(' ')) x += '\\,'; // ((2.6.0) a unit: what is typed after it stands by itself, 5 ft 3, not ft3, which is ft³)
    return x.replace(/\\square/g, () => (k++ ? '#?' : '#0'));
  }
  // brackets or a bar not closed yet: the next key goes inside them, which the math-field, that closes them, would not know
  const open = (t) => { let d = 0, bars = 0; for (const c of String(t).replace(/"[^"]*"?/g, '')) { if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; else if (c === '|') bars++; } return d > 0 || bars % 2 === 1 || /#/.test(t); }; // (and a # whose number is still to come)
  // a text put in at the caret of the math-field (pasted, composed, typed, #1) goes into the field's text there, as without the textbook input, and
  // the whole is drawn again (NG-642: MathLive read it letter by letter, cos(60°) as c·o·s·60°, 2^10 as 2¹ × 0)
  // the text before the caret of the math-field and after it, what is selected in neither: all and '' at its end
  function place(mf, all, read) {
    if (mf.selectionIsCollapsed && mf.position === mf.lastOffset) return [all, ''];
    const was = mf.getValue('latex'), at = mf.position, one = mf.selectionIsCollapsed, times = one && at > 0 && /times|cdot/.test(mf.getValue(at - 1, at, 'latex'));
    let a = all, b = '';
    mf.executeCommand(['insert', '\\mathrm{qcalcmark}']); // (a mark put there and read back)
    try { [a, b] = read(mf.getValue('latex')).split(/\s*[×*]?\s*qcalcmark\s*[×*]?\s*/, 2); if (b === undefined) { a = all; b = ''; } } catch (e) { a = all; b = ''; }
    set(mf, was); if (one) mf.position = at;
    // (2.4.0: a × that was typed beside the caret went with the mark: 7×|3)
    if (one && a + b !== all && a + '×' + b === all) { if (times) a += '×'; else b = '×' + b; }
    return [a, b];
  }
  // (2.4.0) the caret of the math-field where the one of the field is: before the text that is after it
  function follow(mf, exprEl, read) {
    const all = exprEl.value, rest = all.slice(exprEl.selectionEnd).replace(/\s/g, ''); if (!rest) return;
    for (let p = mf.lastOffset - 1, n = 0; p >= 0 && n < 80; p--, n++) { mf.position = p; if (place(mf, all, read)[1].replace(/\s/g, '') === rest) return; }
    mf.position = mf.lastOffset;
  }
  // (2.4.0) the caret of the field where the one of the math-field is; back: the other way round, after the field was changed
  function caret(mf, exprEl, read, back) {
    if (back) { follow(mf, exprEl, read); return; }
    const [a, b] = place(mf, exprEl.value, read);
    if (a + b !== exprEl.value) exprEl.value = a + b;
    exprEl.setSelectionRange(a.length, a.length);
  }
  function put(mf, exprEl, text, how, read) {
    const all = exprEl.value;
    const [a, b] = place(mf, all, read);
    if (!exprEl.dispatchEvent(new InputEvent('beforeinput', { inputType: how || 'insertText', data: text, cancelable: true }))) return; // (after =: beforeinput above)
    exprEl.value = a + text + b;
    exprEl.setSelectionRange((a + text).length, (a + text).length);
    exprEl.dispatchEvent(new InputEvent('input', { inputType: how || 'insertText', data: text }));
  }
  // (hidden while it had the focus, MathLive thinks that it still has it and does not take it: its own box is given it then)
  function focus(mf) {
    mf.focus({ preventScroll: true });
    const box = document.activeElement !== mf && mf.shadowRoot && mf.shadowRoot.querySelector('[part=keyboard-sink], [contenteditable=true], textarea');
    if (box) box.focus({ preventScroll: true });
  }
  // (NG-163) after a sign that MathLive has only as a text (5‰) it stays in its text mode, also when the field is emptied: from then on every key was written as letters, √ as "\sqrt{}",
  // and nothing could be worked out until the app was closed
  const math = (mf) => { if (mf.mode !== 'math') mf.mode = 'math'; };
  const set = (mf, tex) => { math(mf); mf.setValue(tex, { mode: 'math', silenceNotifications: true }); };
  // a hardware keyboard, the clipboard and words being composed in the math-field
  function keyboard(mf, exprEl, ML, DO) {
    const own = (e) => { e.preventDefault(); e.stopPropagation(); };
    mf.addEventListener('keydown', (e) => {
      if (e.isComposing || e.keyCode === 229 || e.altKey) return;
      const k = e.key, ctrl = e.ctrlKey || e.metaKey, box = ctrl && mf.shadowRoot && mf.shadowRoot.activeElement;
      if (box && box.isContentEditable) { box.blur(); box.focus({ preventScroll: true }); getSelection().selectAllChildren(box); } // (without a place in it, a paste does not come)
      if (k === 'Enter' && !ctrl) { own(e); DO.eq(); } else if (k === 'Escape') { own(e); if (!(window.qalcBack && window.qalcBack()) && exprEl.value) DO.clear(); } else if (ctrl && /^[zy]$/i.test(k)) { own(e); DO.step(k.toLowerCase() === 'z' && !e.shiftKey); }
      else if (k === 'Backspace' && !ctrl && (ML.typed === exprEl.value || ML.drawn === exprEl.value)) { own(e); DO.del(); }
      // (at the end of the expression a character is typed after its text: inside a fraction or a power MathLive knows where)
      else if (!ctrl && k.length === 1 && !ML.bad && mf.selectionIsCollapsed && mf.position === mf.lastOffset) { own(e); DO.text(k); }
    }, true);
    // (a character that comes without a key: an on-screen keyboard, ×, １; MathLive says one of its own for every key put in, from the math-field itself: not that)
    mf.addEventListener('beforeinput', (e) => { if (e.composedPath()[0] !== mf && e.inputType === 'insertText' && e.data && !ML.ime && !e.isComposing && !ML.bad) { own(e); DO.text(e.data); } }, true);
    mf.addEventListener('paste', (e) => {
      const t = e.clipboardData ? e.clipboardData.getData('text') : '';
      own(e);
      if (!DO.pasted(t) && t.trim()) DO.text(t.trim(), 'insertFromPaste');
    }, true);
    // a word being composed: MathLive shows it; when it is done, or cut short by a key, a turned screen or another field, what MathLive made of it is taken
    // back and the word goes into the text (ML.ime: from its beginning to its end; ended in one place, so that it can not stay)
    const look = () => { for (const ms of [0, 60, 200]) setTimeout(() => seen(mf), ms); }; // (MathLive draws, and scrolls, a little later)
    const finish = () => {
      const was = ML.ime;
      if (!was) return;
      ML.ime = null;
      if (mf !== ML.el) return;
      set(mf, was.tex);
      if (!was.end) mf.position = was.at;
      if (was.text) DO.text(was.text);
    };
    mf.addEventListener('compositionstart', () => { finish(); ML.ime = { tex: mf.getValue('latex'), at: mf.position, end: mf.position === mf.lastOffset, text: '', finish }; }, true);
    mf.addEventListener('compositionupdate', (e) => { if (ML.ime) ML.ime.text = e.data || ''; look(); }, true);
    mf.addEventListener('compositionend', (e) => { const was = ML.ime; if (was) was.text = e.data || ''; setTimeout(() => { if (was && ML.ime === was) finish(); else if (!ML.ime) DO.redraw(); }, 0); }, true);
    mf.addEventListener('blur', finish);
    // (Shift+Home and the like: MathLive scrolls when the caret moves, not when a selection grows; turned, or in another size, not at all)
    mf.addEventListener('selection-change', look);
    if (typeof ResizeObserver === 'function') new ResizeObserver(look).observe(mf);
    // ("Next box ▶" beside the field: the next empty box of the math-field)
    document.getElementById('nextbox').addEventListener('click', (e) => { if (!ML.el || ML.plain || mf !== ML.el || !exprEl.value.includes('□')) return; own(e); mf.executeCommand('moveToNextPlaceholder'); focus(mf); }, true);
    for (const [ev, on] of [['compositionstart', true], ['compositionend', false]]) exprEl.addEventListener(ev, () => { ML.composing = on; }, true);
  }
  // (2.3.0, NG-655) the caret of the math-field, or the end of a selection that moves, in sight sideways: also of a word being composed
  function seen(mf) {
    const c = mf.shadowRoot && mf.shadowRoot.querySelector('.ML__content');
    if (!c || c.scrollWidth <= c.clientWidth + 1) return;
    const b = c.getBoundingClientRect(), drawn = mf.selectionIsCollapsed && [...c.querySelectorAll('.ML__caret, .ML__text-caret, .ML__latex-caret, .ML__composition')].pop();
    let x = null;
    if (drawn) { const r = drawn.getBoundingClientRect(); x = r.right; }
    else { const all = [...c.querySelectorAll('.ML__selected, .ML__selection')].map((e) => e.getBoundingClientRect()), s = mf.selection; if (all.length) x = s && s.direction === 'backward' ? Math.min(...all.map((r) => r.left)) : Math.max(...all.map((r) => r.right)); }
    if (x === null) return;
    const pad = Math.min(24, b.width / 4);
    if (x < b.left + pad) c.scrollLeft += x - b.left - pad; else if (x > b.right - pad) c.scrollLeft += x - b.right + pad;
  }
  // (NG-663) typed as a text, 2/128: ⌫ takes its last character. MathLive went into the fraction, and what came next went into it too: 2/128 ⌫ + 1 was 2/(128+□)1
  // The same of a text drawn (Undo, from the history: ML.drawn); there an empty pair of brackets, with its function, goes at once, as after its key: (, AC, Undo gave (), and ⌫
  // had to be pressed three times (NG-664)
  function takeBack(ML, f, changed) {
    const t = f.value, mf = ML.el, typed = ML.typed === t;
    if (!t || !(typed || ML.drawn === t) || !mf.selectionIsCollapsed || mf.position !== mf.lastOffset) return false;
    const all = typed ? null : window.QalcCore.typed.erased(t, t.length) || (/[([{|‖⌊⌈][)\]}|‖⌋⌉]$/.test(t) ? window.QalcCore.typed.erased(t, t.length - 1) : null);
    f.value = ML.typed = all ? t.slice(0, all[0]) + t.slice(all[1]) : Array.from(t).slice(0, -1).join(''); f.setSelectionRange(f.value.length, f.value.length);
    changed();
    ML.text = f.value;
    return true;
  }
  // after that ⌫ a key goes on in the text too: 2^34 ⌫ 5 is 2^35, and 1/3 ⌫ 5 is 1/5 (drawn, the caret is after the power, or after a fraction with an empty box);
  // true: put in as a text. A key with boxes, or with brackets for what comes, goes into the empty box
  function goesOn(ML, value, text, back) {
    if (!value || ML.text !== value) return false;
    if (!back && !String(text).includes('□')) return true;
    if (!value.includes('□') && ML.el.getValue('latex').includes('\\placeholder')) for (const c of ['moveToMathfieldStart', 'moveToNextPlaceholder']) ML.el.executeCommand(c);
    return false;
  }
  // (2.4.0) is a value that is no number typed just before the caret of the math-field: π, ), %, or a power, a root, a fraction just gone out of. (The field's text
  // ends with the brackets the math-field closes by itself: (5× was taken for (5×), and ×10ⁿ put a second × there.) value: that of the field's text
  function afterValue(mf, read, value) {
    const at = mf.position, one = at > 0 ? mf.getValue(at - 1, at, 'latex').trim() : '';
    if (one) try { return !/^(?:[([|]|\\(?:lbrack|lbrace|left|lfloor|lceil|vert|mid)(?![A-Za-z]))/.test(one) && value(read(one)); } catch (e) { return false; } // (2.5.0: the point alone cannot be read, and 90. ×10ⁿ 3 was 90.3)
    return /(?:\}|[\^_]\s*\w|\\sqrt\s*\w|\\[dt]?frac\s*\w\s*\w)$/.test(at > 0 ? mf.getValue(0, at, 'latex').trim() : '');
  }
  QC.textbook = { back: takeBack, goesOn, nextSlot, tex, open, caret, put, focus, keyboard, math, set, afterValue };
})();
