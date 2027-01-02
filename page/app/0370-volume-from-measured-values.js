  // ------------------------------------------ volume from measured values (1.11.0)
  // Two ways that are used on site, from values typed or pasted from a spreadsheet:
  // - a table of cross sections (the distance along the axis and the area of the section there):
  //   the average end area method (trapezoids) V = Σ (Aᵢ + Aᵢ₊₁)/2 · (xᵢ₊₁ − xᵢ), and Simpson's rule
  //   V = h/3 (A₀ + 4A₁ + 2A₂ + … + 4Aₙ₋₁ + Aₙ) when the steps are equal and their number is even
  //   (otherwise the reason is given, and for an odd number of equal steps the last three are taken
  //   with Simpson's 3/8 rule);
  // - heights at the corners of a grid of a × b cells (the method of point heights): every point
  //   counts as often as the cells it is a corner of, V = (ab/4)(Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄). A cell
  //   is a cell when its four corners have heights (empty boxes are no points).
  // The values are exact when they are typed exactly (2.5, 1/3): the engine adds them. The lengths
  // have one unit; the volume is given in it cubed, in m³ and in L. The tables are remembered.
  const SEC_UNITS = ['m', 'cm', 'mm', 'km', 'ft', 'in', 'yd'];
  function openSections() {
    if (!proGate('sections')) return null;
    const p = panel('sections', tr('t.volume-from-measured-values.19beec', 'Volume from measured values', '測った値から体積'), (p) => {
      const saved = store.kept('qalc.sections', null) || {};
      const M = { mode: saved.mode === 'grid' ? 'grid' : 'sec', unit: SEC_UNITS.indexOf(saved.unit) >= 0 ? saved.unit : 'm', gen: QalcCore.async.latest('measured'),
        rows: Array.isArray(saved.rows) && saved.rows.length ? saved.rows : [['0', '0'], ['1', '1'], ['2', '4'], ['3', '9'], ['4', '16']],
        a: typeof saved.a === 'string' ? saved.a : '10', b: typeof saved.b === 'string' ? saved.b : '10',
        grid: Array.isArray(saved.grid) && saved.grid.length ? saved.grid : [['1', '1', '1'], ['1', '1', '1'], ['1', '1', '1']] };
      const save = () => store.persist('qalc.sections', { mode: M.mode, unit: M.unit, rows: M.rows, a: M.a, b: M.b, grid: M.grid });
      const bSec = tapButton({ text: tr('t.cross-sections.4c3692', 'Cross sections', '断面積の表') }, () => setMode('sec')), bGrid = tapButton({ text: tr('t.grid-of-heights.2c9fe4', 'Grid of heights', '点高法（格子の高さ）') }, () => setMode('grid'));
      const unit = el('select', { 'aria-label': tr('t.unit-of-the-lengths.5cf9f2', 'Unit of the lengths', '長さの単位') });
      for (const u of SEC_UNITS) unit.append(el('option', { value: u, text: u }));
      unit.value = M.unit;
      const table = el('div', { class: 'sec-table', role: 'table', 'aria-label': tr('t.data.e5e429', 'Data', 'データ') });
      const tools = el('div', { class: 'sec-tools' });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const outs = el('div', { class: 'geo-out', 'aria-live': 'polite' });
      const how = el('div', { class: 'form-hint sec-how' });
      const ab = el('div', { class: 'sec-ab' });
      // a value box of the table; r, c: its place; on paste of several values (tabs, commas, lines) they fill the table from there
      const cell = (list, r, c, ph, label) => {
        const inp = el('input', { 'data-bk': 'cell', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', placeholder: ph, 'aria-label': label, value: list[r][c] || '' });
        inp.addEventListener('input', () => { list[r][c] = inp.value; inp.removeAttribute('aria-invalid'); save(); run(); });
        inp.addEventListener('paste', async (e) => { // await-ok(1): the table the user pasted, after the sheet
          const t = (e.clipboardData || window.clipboardData).getData('text');
          if (!tableIn.fits(t)) return;
          e.preventDefault();
          const lines = tableIn.rowsOf(t);
          // (a first row of headings, such as "distance, area", without any number in it, is left out)
          if (lines.length > 1 && !/\d/.test(lines[0])) lines.shift();
          const T = await tableIn.lines(lines, false);
          if (!T || !inp.isConnected) return;
          const table = T.rows;
          if (T.said) toast(T.said, 3500);
          // ((2.3.1, WA-2) two rows or more pasted into the first box are the whole table, of its own size: a value that is missing there is an empty box, and no value of the table before
          // stays beside or under it (2 × 2 heights in a table of 3 × 3 were 350 m³, not 200 m³). Pasted into another box, or one row: those boxes only)
          const sec = M.mode === 'sec', whole = r === 0 && c === 0 && table.length >= 2, wide = Math.max(2, ...table.map((v) => v.length));
          if (whole) list.splice(0, list.length, ...table.map((v) => Array.from({ length: sec ? 2 : wide }, (_x, j) => v[j] || '')));
          else table.forEach((vals, i) => {
            while (list.length <= r + i) list.push(new Array(list[0].length).fill(''));
            vals.forEach((v, j) => { if (!sec || c + j < 2) { while (list[r + i].length <= c + j) { for (const row of list) row.push(''); } list[r + i][c + j] = v; } });
          });
          save(); build(); run();
        });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); inp.blur(); } });
        return inp;
      };
      const btn = (text, label, f) => tapButton({ class: 'btn sec-btn', text, 'aria-label': label }, () => { f(); save(); build(); run(); });
      const build = () => {
        table.textContent = ''; tools.textContent = ''; ab.textContent = '';
        const u = M.unit;
        if (M.mode === 'sec') {
          table.className = 'sec-table sec-2';
          table.append(el('div', { class: 'sec-h', role: 'columnheader', text: tr('t.distance-x.104379', 'Distance x', '距離 x') + ' (' + u + ')' }), el('div', { class: 'sec-h', role: 'columnheader', text: tr('t.area-a.ef7695', 'Area A', '断面積 A') + ' (' + u + '²)' }));
          M.rows.forEach((row, r) => table.append(cell(M.rows, r, 0, 'x', trf('t.distance-row.d01d6b', 'Distance, row {0}', '{0} 行目の距離', r + 1)), cell(M.rows, r, 1, 'A', trf('t.area-row.b1a309', 'Area, row {0}', '{0} 行目の断面積', r + 1))));
          tools.append(btn(tr('t.row.8fc568', '+ Row', '+ 行'), tr('t.add-a-row.e00e3f', 'Add a row', '行を追加'), () => M.rows.push(['', ''])),
            btn(tr('t.row.9bac89', '− Row', '− 行'), tr('t.delete-the-last-row.eb328c', 'Delete the last row', '最後の行を削除'), () => { if (M.rows.length > 2) M.rows.pop(); }));
        } else {
          const nc = M.grid[0].length;
          table.className = 'sec-table sec-grid';
          table.style.gridTemplateColumns = 'repeat(' + nc + ', minmax(0, 1fr))';
          M.grid.forEach((row, r) => row.forEach((v, c) => table.append(cell(M.grid, r, c, 'h', trf('t.height-row-column.0c7e10', 'Height, row {0}, column {1}', '{0} 行 {1} 列の高さ', r + 1, c + 1)))));
          tools.append(btn(tr('t.row.8fc568', '+ Row', '+ 行'), tr('t.add-a-row.e00e3f', 'Add a row', '行を追加'), () => M.grid.push(new Array(nc).fill(''))),
            btn(tr('t.row.9bac89', '− Row', '− 行'), tr('t.delete-the-last-row.eb328c', 'Delete the last row', '最後の行を削除'), () => { if (M.grid.length > 2) M.grid.pop(); }),
            btn(tr('t.column.5a7f40', '+ Column', '+ 列'), tr('t.add-a-column.46dd84', 'Add a column', '列を追加'), () => { for (const row of M.grid) row.push(''); }),
            btn(tr('t.column.67f06d', '− Column', '− 列'), tr('t.delete-the-last-column.4424f3', 'Delete the last column', '最後の列を削除'), () => { if (M.grid[0].length > 2) for (const row of M.grid) row.pop(); }));
          const ia = el('input', { 'data-bk': 'value', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', value: M.a, 'aria-label': tr('t.spacing-a-across.7ecf68', 'Spacing a (across)', '間隔 a（横）') });
          const ib = el('input', { 'data-bk': 'value', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', value: M.b, 'aria-label': tr('t.spacing-b-down.1ead88', 'Spacing b (down)', '間隔 b（縦）') });
          ia.addEventListener('input', () => { M.a = ia.value; ia.removeAttribute('aria-invalid'); save(); run(); });
          ib.addEventListener('input', () => { M.b = ib.value; ib.removeAttribute('aria-invalid'); save(); run(); });
          M.ia = ia; M.ib = ib;
          ab.append(el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.spacing-a-across.7ecf68', 'Spacing a (across)', '間隔 a（横）') }), ia, el('span', { class: 'geo-unit', text: u })),
            el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.spacing-b-down.1ead88', 'Spacing b (down)', '間隔 b（縦）') }), ib, el('span', { class: 'geo-unit', text: u })));
        }
      };
      const setMode = (m) => {
        M.mode = m; bSec.classList.toggle('on', m === 'sec'); bGrid.classList.toggle('on', m === 'grid');
        bSec.setAttribute('aria-pressed', String(m === 'sec')); bGrid.setAttribute('aria-pressed', String(m === 'grid'));
        save(); build(); run();
      };
      unit.addEventListener('change', () => { M.unit = unit.value; save(); build(); run(); });
      // a result row: tap to put the expression into the input field or to copy the result
      const row = (name, small) => {
        const val = el('span', { class: 'geo-val', text: '…' });
        const r = { val, expr: '', result: '' };
        r.node = tapButton({ class: 'geo-row' }, async () => {
          // ((1.18.1, found by the search for buttons that do nothing) a row without a value (Simpson's rule with two sections) did
          // nothing when tapped: it says its reason again)
          if (!r.expr) { const t = val.textContent.trim(); if (t && t !== '…') toast(name + tr('t.x.ceca32', ': ', '：') + t, 3500); return; }
          resultSheet({ title: name, expr: r.expr, shown: r.result, value: { ask: r.expr, near: true } });
        });
        r.node.append(el('span', { class: 'geo-name' }, name, small ? el('small', { text: small }) : ''), val);
        outs.append(r.node);
        return r;
      };
      // the volume of the expression e (in the unit cubed): "= 64/3 m³ ≈ 21.33333333 m³ = 21333.33333 L"
      // (in m³ too when the unit is another one); the expression for the input field has the unit
      // near: the formula is used for steps that are not quite equal: the value is about the volume (≈)
      const show = async (r, e, seq, near = false) => {
        const u = M.unit, withUnit = `(${e}) × 1 ${QalcCore.vars.unitsKept(u)}^3`;
        const v = await Bridge.send('calc', { expr: e, opts: iOpts({ precision: digitsPrecision('sections', digitsAuto('sections')) }), timeout: 3000 });
        if (!M.gen.current(seq)) return false;
        const k = kindOf(v);
        if (k.kind !== 'value') { r.val.textContent = k.kind === 'absent' ? Bridge.noAnswer(k.why) : tr('t.could-not-be-calculated.2e0b0f', 'could not be calculated', '計算できませんでした'); return false; }
        const exact = k.first, dec = numberPart(k.last).replace(/-/g, '−');
        // ((2.2.1, GR-22) a value the engine gives by its digits alone (14.5/3): "≈", and the expression itself for the input field, not those digits)
        const about = !k.exact || near, twice = near || k.approx || k.text.includes(' ≈ ');
        let text = (about ? '≈ ' : '= ') + exact + ' ' + u + '³';
        if (dec !== exact) text += (twice ? ' ≈ ' : ' = ') + dec + ' ' + u + '³';
        for (const to of (u === 'm' ? [] : ['m^3']).concat(['L'])) {
          const c = await Bridge.send('calc', { expr: `${withUnit} to ${to}`, opts: iOpts({ approx: 'approx', precision: digitsPrecision('sections', digitsAuto('sections')) }), timeout: 3000 });
          if (!M.gen.current(seq)) return false;
          // ("21333.33333 L", "0.0000025 m³": the number and its unit)
          const kc = kindOf(c);
          if (kc.kind === 'value') text += (twice || kc.text.includes('≈') ? ' ≈ ' : ' = ') + numberPart(kc.last).replace(/-/g, '−').replace(/^([−\d.Ee+×^]+)(.*)$/, (all, n, un) => n + ' ' + (un || (to === 'L' ? 'L' : 'm³')));
        }
        // (as plain text: the math notation would put the unit into the fraction; BG13: in the number format)
        r.val.textContent = valueShown(text, 'sections');
        r.result = valueShown(text, 'sections'); r.expr = about ? withUnit : withUnit.replace(`(${e})`, '(' + exact + ')');
        return true;
      };
      const { decAdd, decNeg, decMul, decCmp, decText } = QC.num, { decOf, decIs } = QalcCore.numbers;
      // ((2.3.1, WA-7) a number typed is kept as that decimal (d), and its sign, its order and its steps are of that decimal; until then of the double near it,
      // to which 9007199254740992 and …993 are the same. An expression has its double (v), and its differences are asked of the engine)
      const ask = (e) => askEngine(e, iOpts({ approx: 'approx', precision: 60, grouping: false, fraction: 'decimal' }), 3000);
      const num = async (t) => { const s = normalizeExpr.typed(t), d = s ? QalcCore.numbers.parseDec(s.replace(/^−/, '-')) : null; return s ? { t: s, d, v: d ? Number(decText(d)) : QalcCore.box.unread(s) ? NaN : QalcCore.answer.numberOr(QalcCore.answer.numberOf(await ask(s)), NaN, Bridge.noAnswer) } : null; }; // num-ok: approx
      const isNum = (q) => !!q && (!!q.d || isFinite(q.v)), above0 = (q) => !!q && (q.d ? decIs(q.d, '>', 0) : q.v > 0), below0 = (q) => (q.d ? decIs(q.d, '<', 0) : q.v < 0);
      // b − a as a decimal; of an expression 60 digits, and what is left of two equal values (√2 and 2^0.5) at the 40th digit of them is 0. A text: no answer came; null: no number
      const step = async (a, b) => {
        if (a.d && b.d) return decAdd(b.d, decNeg(a.d));
        const k = await ask(`(${b.t}) − (${a.t})`);
        if (k.kind === 'absent') return Bridge.noAnswer(k.why);
        const d = k.kind === 'value' ? QalcCore.numbers.parseDec(k.last.replace(/−/g, '-')) : null;
        return d && k.kind === 'value' && k.approx && Math.abs(Number(decText(d))) <= 1e-40 * Math.max(Math.abs(a.v), Math.abs(b.v)) ? decOf(0) : d; // num-ok: approx
      };
      // ((NG-303) no answer came for one of them: said so, and no box is marked as wrong)
      const gone = (/** @type {({ v: number | string } | null)[]} */ ...l) => { const q = l.find((x) => !!x && typeof x.v === 'string'); if (q) bad(null, String(q.v)); return !!q; };
      const bad = (inp, text) => { if (inp) inp.setAttribute('aria-invalid', 'true'); msg.textContent = text; outs.textContent = ''; how.textContent = ''; };
      const inputAt = (r, c) => table.querySelectorAll('input')[M.mode === 'sec' ? r * 2 + c : r * M.grid[0].length + c];
      // ((2.2.1, stage 3, K4) another number format: the rows, the spacings and the grid typed, written in it (as they are kept)
      store.onFormat('qalc.sections', () => ({ rows: M.rows, a: M.a, b: M.b, grid: M.grid }), (v) => { M.rows = v.rows; M.a = v.a; M.b = v.b; M.grid = v.grid; save(); build(); run(); });
      const run = async () => { // await-ok(10): after each wait a check of M.gen, or show(…, seq), which gives false when this run is old
        const seq = M.gen.next();
        msg.textContent = ''; outs.textContent = ''; how.textContent = '';
        if (M.mode === 'sec') {
          // the rows with both values, in order of x
          const pts = [];
          for (let r = 0; r < M.rows.length; r++) {
            const [x, A] = M.rows[r];
            if (!String(x || '').trim() && !String(A || '').trim()) continue;
            const nx = await num(x), nA = await num(A);
            if (!M.gen.current(seq)) return;
            if (gone(nx, nA)) return;
            if (!isNum(nx)) return bad(inputAt(r, 0), trf('t.row-enter-the-distance-as-a.a9b930', 'Row {0}: enter the distance as a number', '{0} 行目：距離には数を入れてください', r + 1));
            if (!isNum(nA)) return bad(inputAt(r, 1), trf('t.row-enter-the-area-as-a.01c41d', 'Row {0}: enter the area as a number', '{0} 行目：断面積には数を入れてください', r + 1));
            if (below0(nA)) return bad(inputAt(r, 1), trf('t.row-an-area-cannot-be.83f3c8', 'Row {0}: an area cannot be negative', '{0} 行目：断面積に負の数は使えません', r + 1));
            pts.push({ x: nx, A: nA, r });
          }
          if (pts.length < 2) return bad(null, tr('t.enter-at-least-two-sections.08d1fc', 'Enter at least two sections', '断面を 2 つ以上入れてください'));
          const steps = [];
          for (let i = 1; i < pts.length; i++) {
            const d = await step(pts[i - 1].x, pts[i].x);
            if (!M.gen.current(seq)) return;
            if (typeof d === 'string') return bad(null, d);
            if (!decIs(d, '>', 0)) return bad(inputAt(pts[i].r, 0), trf('t.row-the-distances-must-grow.3b3d08', 'Row {0}: the distances must grow from row to row', '{0} 行目：距離は行ごとに大きくしてください', pts[i].r + 1));
            steps.push(d);
          }
          const n = pts.length - 1, P = (q) => '(' + q.t + ')';
          const trap = pts.slice(1).map((q, i) => `(${P(pts[i].A)} + ${P(q.A)}) / 2 × (${P(q.x)} − ${P(pts[i].x)})`).join(' + ');
          const r1 = row(tr('t.average-end-area-trapezoids.cb1e72', 'Average end area (trapezoids)', '平均断面法（台形）'), 'Σ (Aᵢ + Aᵢ₊₁)/2 · Δx');
          if (!(await show(r1, trap, seq))) return;
          // Simpson: equal steps and an even number of them
          // ((2.3.0, NG-747) of the step itself: steps of 10⁻¹⁰ and 5 × 10⁻¹⁰ m were taken as equal. (WA-7) equal to a billionth of the step (0.333333333333333 and
          // 0.666666666666667 from a spreadsheet) they are used, and the volume is then said to be about that. same: quite equal, but for the 40th digit of an expression)
          const far = Math.max(...pts.map((q) => (q.x.d ? 0 : Math.abs(q.x.v)))), most = steps.map((d) => { const x = decAdd(d, decNeg(steps[0])); return x.m < 0n ? decNeg(x) : x; }).reduce((a, x) => (decCmp(x, a) > 0 ? x : a), decOf(0));
          const even = decCmp(most, decMul(steps[0], { m: 1n, e: -9 })) <= 0, same = decIs(most, '=', 0) || far > 0 && Number(decText(most)) <= 1e-40 * far; // num-ok: approx
          const h = `((${P(pts[n].x)} − ${P(pts[0].x)}) / ${n})`;
          const simp = (from, to) => { const t = []; for (let i = from; i <= to; i++) t.push((i === from || i === to ? '' : (i - from) % 2 ? '4 × ' : '2 × ') + P(pts[i].A)); return `${h} / 3 × (${t.join(' + ')})`; };
          const r2 = row(tr('t.simpson-s-rule.5cd8cb', "Simpson's rule", 'シンプソンの公式'), 'h/3 (A₀ + 4A₁ + 2A₂ + … + Aₙ)');
          if (n < 2) { r2.val.textContent = tr('t.needs-three-sections-or-more.f212cc', 'needs three sections or more', '断面が 3 つ以上必要です'); }
          else if (!even) { r2.val.textContent = tr('t.not-usable-the-steps-are-not.7ea771', 'not usable: the steps are not equal', '使えません：間隔が等しくありません'); how.textContent = tr('t.simpson-s-rule-needs-equal.9aabc7', "Simpson's rule needs equal steps between the sections: use the average end area value, or measure at equal steps.", 'シンプソンの公式には等しい間隔が必要です。平均断面法の値を使うか、等しい間隔で測ってください。'); }
          else if (n % 2) {
            r2.val.textContent = trf('t.not-usable-the-number-of.dc8598', 'not usable: the number of steps ({0}) is odd', '使えません：区間の数（{0}）が奇数です', n);
            if (n >= 3) {
              // the last three steps by Simpson's 3/8 rule, the others by Simpson's rule
              const k = n - 3, t38 = `3 × ${h} / 8 × (${P(pts[k].A)} + 3 × ${P(pts[k + 1].A)} + 3 × ${P(pts[k + 2].A)} + ${P(pts[n].A)})`;
              const r3 = row(tr('t.simpson-s-rule-with-the-3-8.db24ba', "Simpson's rule with the 3/8 rule for the last three steps", 'シンプソン（最後の 3 区間は 3/8 公式）'), k ? '1/3 + 3/8' : '3h/8 (A₀ + 3A₁ + 3A₂ + A₃)');
              if (!(await show(r3, k ? `${simp(0, k)} + ${t38}` : t38, seq, !same))) return;
              how.textContent = tr('t.simpson-s-rule-needs-an-even.098e27', "Simpson's rule needs an even number of steps. Instead the last three steps are taken by Simpson's 3/8 rule; or add or drop one section.", 'シンプソンの公式には偶数個の区間が必要です。代わりに最後の 3 区間をシンプソンの 3/8 公式で計算しました（断面を 1 つ足すか減らしても使えます）。');
            }
          } else if (!(await show(r2, simp(0, n), seq, !same))) return;
          return;
        }
        // the grid of heights
        const na = await num(M.a), nb = await num(M.b);
        if (!M.gen.current(seq)) return;
        if (gone(na, nb)) return;
        if (!above0(na)) return bad(M.ia, tr('t.enter-the-spacing-a-as-a.249bf5', 'Enter the spacing a as a positive number', '間隔 a には正の数を入れてください'));
        if (!above0(nb)) return bad(M.ib, tr('t.enter-the-spacing-b-as-a.c65215', 'Enter the spacing b as a positive number', '間隔 b には正の数を入れてください'));
        const R = M.grid.length, C = M.grid[0].length, H = [];
        for (let r = 0; r < R; r++) {
          H.push([]);
          for (let c = 0; c < C; c++) {
            const t = String(M.grid[r][c] || '').trim();
            if (!t) { H[r].push(null); continue; }
            const v = await num(t);
            if (!M.gen.current(seq)) return;
            if (gone(v)) return;
            if (!isNum(v)) return bad(inputAt(r, c), trf('t.row-column-enter-the-height.48dbcb', 'Row {0}, column {1}: enter the height as a number', '{0} 行 {1} 列：高さには数を入れてください', r + 1, c + 1));
            H[r].push(v);
          }
        }
        // how many cells each point is a corner of
        const w = H.map((row) => row.map(() => 0));
        let cells = 0;
        for (let r = 0; r + 1 < R; r++) for (let c = 0; c + 1 < C; c++) {
          if (H[r][c] && H[r][c + 1] && H[r + 1][c] && H[r + 1][c + 1]) { cells++; w[r][c]++; w[r][c + 1]++; w[r + 1][c]++; w[r + 1][c + 1]++; }
        }
        if (!cells) return bad(null, tr('t.no-cell-has-heights-at-its.1c4324', 'No cell has heights at its four corners', '4 つの角に高さがあるマスがありません'));
        const sums = [[], [], [], []];
        for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (w[r][c]) sums[w[r][c] - 1].push('(' + H[r][c].t + ')');
        const S = sums.map((s) => (s.length ? '(' + s.join(' + ') + ')' : '0'));
        const e = `(${na.t}) × (${nb.t}) / 4 × (${S[0]} + 2 × ${S[1]} + 3 × ${S[2]} + 4 × ${S[3]})`;
        const r1 = row(tr('t.volume-method-of-point.8edcca', 'Volume (method of point heights)', '体積（点高法）'), 'ab/4 (Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄)');
        if (!(await show(r1, e, seq))) return;
        how.textContent = trf('t.cells-points-that-are.f9c2eb', '{0} cells; points that are corners of 1, 2, 3, 4 cells: {1}, {2}, {3}, {4}', 'マス {0} 個。1・2・3・4 つのマスの角になる点：{1}・{2}・{3}・{4} 個', cells, sums[0].length, sums[1].length, sums[2].length, sums[3].length);
      };
      // one tap: examples
      const EX = [
        [tr('t.sections-x-0-to-4.699884', 'Sections x² (0 to 4)', '断面 x²（0〜4）'), () => { M.mode = 'sec'; M.unit = 'm'; M.rows = [['0', '0'], ['1', '1'], ['2', '4'], ['3', '9'], ['4', '16']]; }],
        [tr('t.constant-10-m-over-5-m.1891aa', 'Constant 10 m² over 5 m', '一定 10 m²・5 m'), () => { M.mode = 'sec'; M.unit = 'm'; M.rows = [['0', '10'], ['5', '10']]; }],
        [tr('t.3-3-points-10-m-squares.b20146', '3 × 3 points, 10 m squares', '3 × 3 点・10 m のマス'), () => { M.mode = 'grid'; M.unit = 'm'; M.a = '10'; M.b = '10'; M.grid = [['1', '1', '1'], ['1', '1', '1'], ['1', '1', '1']]; }]
      ];
      const ex = el('div', { class: 'rev-ex' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
        ...EX.map(([label, f]) => tapButton({ class: 'area-chip', text: label }, () => { f(); unit.value = M.unit; setMode(M.mode); })));
      p.body.append(el('div', { class: 'seg', role: 'group', 'aria-label': tr('t.method.883069', 'Method', '方法') }, bSec, bGrid),
        el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.unit-of-the-lengths.5cf9f2', 'Unit of the lengths', '長さの単位') }), unit),
        ab, table, tools, msg, outs, how,
        // the note under the results (A7): between the measured values the shape is filled in by the formulas
        cautionLine(tr('t.between-the-measured-values.681d33', 'Between the measured values the shape is filled in by the formulas shown.', '前提：測った値の間は、表示した公式で補っています。')), ex,
        el('div', { class: 'form-hint', text: tr('t.type-the-values-or-paste-a.1e3187', 'Type the values or paste a table from a spreadsheet (columns separated by tabs or commas) into a box: it fills the table from there. Tap a result to put its expression into the input field or to copy it. The tables are kept for the next time.', '値を入れるか、表計算ソフトの表（タブかカンマ区切り）を欄に貼り付けると、そこから表に入ります。結果をタップすると、式を入力欄に入れたりコピーしたりできます。表は次回のために残ります。') }));
      p.run = run;
      digitsButton(p, 'sections'); digitsRefresh.sections = () => run();
      setMode(M.mode);
    });
    return p;
  }
  // a sphere of radius r in the 3D graph, with its volume and surface area (a QCalc Pro feature)
  async function showSphere(r) {
    if (!open3dOk(tr('t.3d-graphs-are-a-qcalc-pro.ee2039', '3D graphs are a QCalc Pro feature', '3D グラフは QCalc Pro の機能です'))) return;
    const built = !!panels.plot;
    if (!built) { store.persist('qalc.plot.mode', '3d'); store.persist('qalc.plot3d.ok', false); }
    openPlot();
    if (built) P.setMode('3d');
    drawSphere(r);
  }

