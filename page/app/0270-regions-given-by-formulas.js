  // --------------------------------------- regions given by formulas (3D graph, 1.11.0)
  // "Region: Custom" of "Volume and surface": a rectangle typed with numbers, a disk with a centre, a
  // ring, a sector, a region between two curves (g₁(x) ≤ y ≤ g₂(x) or h₁(y) ≤ x ≤ h₂(y)), or
  // inequalities joined by "and". Each becomes pieces that are iterated integrals: { t: 'rect' |
  // 'polar' | 'xs' | 'ys', … }. The exact value is the engine's; the numeric one checks it (a 2D
  // tanh-sinh rule on the engine's grid, which copes with a boundary such as √(1 − x²/4) that stands
  // upright at its ends) or is the answer. d (in x and y, above 0 inside) is the same region for the
  // graph, where the solid is shaded over it. Inequalities are cut into pieces between the curves
  // where they hold with equality, solved for y (x²/4 + y² ≤ 1 and y ≥ 0: 0 ≤ y ≤ √(1 − x²/4) for x
  // from −2 to 2); when that fails, they are measured on a fine grid only.
  const CUS_KINDS = [
    ['rect', tr('t.rectangle.c15869', 'Rectangle', '長方形')], ['disk', tr('t.disk-with-a-centre.0b7f50', 'Disk with a center', '中心のある円')], ['ring', tr('t.ring.96ddac', 'Ring', '環')], ['sector', tr('t.sector.39fd20', 'Sector', '扇形')],
    ['xs', tr('t.between-curves-g-x-y-g-x.7664da', 'Between curves g₁(x) ≤ y ≤ g₂(x)', '曲線ではさむ g₁(x) ≤ y ≤ g₂(x)')], ['ys', tr('t.between-curves-h-y-x-h-y.9c3bef', 'Between curves h₁(y) ≤ x ≤ h₂(y)', '曲線ではさむ h₁(y) ≤ x ≤ h₂(y)')],
    ['ineq', tr('t.inequalities.e564d5', 'Inequalities', '不等式')]
  ];
  // the word that joins conditions, as each language writes it in mathematics (Spanish "y" would be
  // read as the variable y: "∧")
  const AND_WORD = () => ({ ja: 'かつ', es: '∧', de: 'und', fr: 'et', ko: '그리고', 'zh-TW': '且', it: 'e', 'pt-BR': 'e', id: 'dan' })[LANG] || 'and';
  const CUS_DEF = () => ({ rect: {}, disk: { cx: '0', cy: '0', R: '1' }, ring: { cx: '0', cy: '0', r1: '1', r2: '2' }, sector: { cx: '0', cy: '0', R: '2', t1: '0', t2: '90' },
    xs: { a: '0', b: '1', g1: 'x^2', g2: 'x' }, ys: { c: '0', d: '1', h1: 'y', h2: '1' }, ineq: { ineq: 'x^2/4 + y^2 ≤ 1 ' + AND_WORD() + ' y ≥ 0' } });
  // the rows of fields of each kind: a field is [key, placeholder, aria-label], a text is put between
  const CUS_ROWS = {
    rect: [[['a', 'a'], '≤ x ≤', ['b', 'b']], [['c', 'c'], '≤ y ≤', ['d', 'd']]],
    disk: [[tr('t.centre.36c00b', 'center (', '中心 ('), ['cx', 'a'], ',', ['cy', 'b'], ')'], ['R =', ['R', 'R']]],
    ring: [[tr('t.centre.36c00b', 'center (', '中心 ('), ['cx', 'a'], ',', ['cy', 'b'], ')'], [['r1', 'r₁'], '≤ r ≤', ['r2', 'r₂']]],
    sector: [[tr('t.centre.36c00b', 'center (', '中心 ('), ['cx', 'a'], ',', ['cy', 'b'], ')', 'r ≤', ['R', 'R']], [['t1', 'θ₁'], '≤ θ ≤', ['t2', 'θ₂']]],
    xs: [[['a', 'a'], '≤ x ≤', ['b', 'b']], [['g1', 'g₁(x)'], '≤ y ≤', ['g2', 'g₂(x)']]],
    ys: [[['c', 'c'], '≤ y ≤', ['d', 'd']], [['h1', 'h₁(y)'], '≤ x ≤', ['h2', 'h₂(y)']]],
    ineq: [[['ineq', 'x^2/4 + y^2 ≤ 1 ' + AND_WORD() + ' y ≥ 0']]]
  };
  // "x ≥ 0 e y ≥ 0" cut at the words "e" that stand between two conditions: a relation on both sides, and no operand missing next to it
  function splitAtE(t) {
    const w = t.trim().split(/\s+/), rel = /[≤≥<>]/, out = [];
    let from = 0;
    for (let i = 1; i + 1 < w.length; i++) {
      if (w[i] !== 'e' || /[≤≥<>=+−*×·/÷^(-]$/.test(w[i - 1]) || /^[≤≥<>=+*×·/÷^)]/.test(w[i + 1])) continue;
      if (!rel.test(w.slice(from, i).join(' ')) || !rel.test(w.slice(i + 1).join(' '))) continue;
      out.push(w.slice(from, i).join(' ')); from = i + 1;
    }
    return out.concat(w.slice(from).join(' '));
  }
  // the conditions of "… ≤ … and … ≥ …" (chains such as 0 ≤ y ≤ 1 too): [{ L, op, R, d }] with d the
  // amount by which the condition holds (above 0: inside), or null when it cannot be read
  function parseIneqs(text) {
    // ((2.2.1, GR-19, GR-18) "dan" (Indonesian) and "e" (Italian, Portuguese) too: with AND_WORD's own "e" the half ellipse of the examples was
    // y² ≤ 1 × e × y …, 6.35 instead of π. "e" is Euler's number as well: it joins only between two conditions, whole on both sides. A comma is
    // read as in the lines of a graph (topParts): not the decimal comma of 2,25, not inside brackets)
    const words = String(text || '').split(/∧|&&|&|、|，|かつ|\band\b|\bund\b|\bet\b|\bdan\b|그리고|並且|且/i);
    const parts = words.flatMap(topParts).flatMap((t) => (AND_WORD() === 'e' ? splitAtE(t) : [t])).filter(Boolean);
    if (!parts.length) return null;
    const out = [];
    for (const p of parts) {
      const t = p.replace(/<=|=</g, '≤').replace(/>=|=>/g, '≥');
      const seg = t.split(/(≤|≥|<|>)/).map((s) => s.trim());
      if (seg.length < 3 || seg.length % 2 === 0) return null;
      for (let i = 0; i + 2 < seg.length; i += 2) {
        const L = normalizeExpr(seg[i]), op = seg[i + 1], R = normalizeExpr(seg[i + 2]);
        if (!L || !R) return null;
        out.push({ L, op, R, d: op === '≤' || op === '<' ? `(${R}) − (${L})` : `(${L}) − (${R})` });
      }
    }
    return out;
  }
  // a whole number as text without a sign problem: −1 → "(−1)" inside sums
  const cusP = (t) => (/^[\d.]+$|^[\p{L}π]+$/u.test(t) ? t : '(' + t + ')');
  // the region of the kind with the typed values: { pieces, d, text, cutBox } or { error, field }
  async function customRegion(kind, vals, unit) {
    const need = (k, name) => { const t = normalizeExpr.typed(vals[k] || ''); return t ? t : null; };
    const bad = (field, text) => ({ error: text, field });
    const nums = {};
    const num = async (k) => {
      const t = need(k);
      if (t === null) return bad(k, tr('t.enter-a-number.44f5c8', 'Enter a number', '数を入れてください'));
      const v = numberOr(await askNumber(t), NaN, Bridge.noAnswer);
      if (typeof v === 'string') return bad('', v); // ((NG-303) no field is marked: none is wrong)
      if (!isFinite(v)) return bad(k, tr('t.this-is-not-a-number.d81d1b', 'This is not a number', '数になっていません'));
      nums[k] = v; // await-ok: nums is this call's own (made by the function around this one)
      return null;
    };
    const tx = (k) => normalizeExpr.typed(vals[k]);
    if (kind === 'rect' || kind === 'xs') {
      for (const k of ['a', 'b']) { const e = await num(k); if (e) return e; }
      if (!(nums.b > nums.a)) return bad('b', tr('t.b-must-be-larger-than-a.75eaae', 'b must be larger than a', 'b は a より大きくしてください'));
    }
    if (kind === 'rect' || kind === 'ys') {
      for (const k of ['c', 'd']) { const e = await num(k); if (e) return e; }
      if (!(nums.d > nums.c)) return bad('d', tr('t.d-must-be-larger-than-c.2fd89b', 'd must be larger than c', 'd は c より大きくしてください'));
    }
    if (kind === 'rect') {
      const [a, b, c, d] = ['a', 'b', 'c', 'd'].map(tx);
      return { pieces: [{ t: 'rect', x0: a, x1: b, y0: c, y1: d }], d: `min(x − ${cusP(a)}, ${cusP(b)} − x, y − ${cusP(c)}, ${cusP(d)} − y)`,
        text: a + ' ≤ x ≤ ' + b + tr('t.x.d3bc9a', ', ', '、') + c + ' ≤ y ≤ ' + d };
    }
    if (kind === 'disk' || kind === 'ring' || kind === 'sector') {
      for (const k of ['cx', 'cy']) { const e = await num(k); if (e) return e; }
      const cx = tx('cx'), cy = tx('cy'), turn = fullTurn();
      let r0 = '0', r1;
      if (kind === 'ring') {
        for (const k of ['r1', 'r2']) { const e = await num(k); if (e) return e; }
        if (!(nums.r1 >= 0)) return bad('r1', tr('t.r-must-be-0-or-more.bd4b9b', 'r₁ must be 0 or more', 'r₁ は 0 以上にしてください'));
        if (!(nums.r2 > nums.r1)) return bad('r2', tr('t.r-must-be-larger-than-r.6dcfc1', 'r₂ must be larger than r₁', 'r₂ は r₁ より大きくしてください'));
        r0 = tx('r1'); r1 = tx('r2');
      } else {
        const e = await num('R'); if (e) return e;
        if (!(nums.R > 0)) return bad('R', tr('t.the-radius-must-be-a.c29572', 'The radius must be a positive number', '半径は正の数にしてください'));
        r1 = tx('R');
      }
      const ex = (v) => ({ v: nums[v], text: tx(v) });
      const lhs = shiftSq('x', ex('cx')) + ' + ' + shiftSq('y', ex('cy'));
      const rho2 = `(x − ${cusP(cx)})^2 + (y − ${cusP(cy)})^2`;
      let t0 = '0', t1 = turn, text, d;
      if (kind === 'sector') {
        for (const k of ['t1', 't2']) { const e = await num(k); if (e) return e; }
        const full = unit === 'deg' ? 360 : 2 * Math.PI, span = nums.t2 - nums.t1;
        if (!(span > 0)) return bad('t2', tr('t.must-be-larger-than.438894', 'θ₂ must be larger than θ₁', 'θ₂ は θ₁ より大きくしてください'));
        if (span > full * (1 + 1e-12)) return bad('t2', tr('t.the-angle-must-be-one-turn.0a11d7', 'The angle must be one turn or less', '角度の幅は 1 回転以内にしてください'));
        // the angles in the unit of the setting (the integral in θ is in it, times 2π/turn)
        const same = (unit === 'deg' && S.angle === 'deg') || (unit === 'rad' && S.angle === 'rad');
        const conv = async (k) => (same ? tx(k) : (textOr(await askText(`${cusP(tx(k))} × ${cusP(turn)} / ${unit === 'deg' ? '360' : '(2π)'}`), '', () => '')) || `${cusP(tx(k))} × ${cusP(turn)} / ${unit === 'deg' ? '360' : '(2π)'}`);
        t0 = await conv('t1'); t1 = await conv('t2');
        const a1 = nums.t1 * 2 * Math.PI / full, a2 = nums.t2 * 2 * Math.PI / full;
        const c1 = `${engineNum(-Math.sin(a1))} × (x − ${cusP(cx)}) + ${engineNum(Math.cos(a1))} × (y − ${cusP(cy)})`;
        const c2 = `${engineNum(Math.sin(a2))} × (x − ${cusP(cx)}) − ${engineNum(Math.cos(a2))} × (y − ${cusP(cy)})`;
        const wedge = span <= full / 2 + 1e-12 ? `min(${c1}, ${c2})` : `max(${c1}, ${c2})`;
        d = `min(${cusP(r1)}^2 − (${rho2}), ${wedge})`;
        const deg = unit === 'deg' ? '°' : '';
        text = trf('t.and-a-sector.a91ad3', '{0} ≤ {1} and {2} ≤ θ ≤ {3} (a sector)', '{0} ≤ {1} かつ {2} ≤ θ ≤ {3}（扇形）', lhs, r1 === tx('R') && /^[\d.]+$/.test(r1) ? (nums.R * nums.R).toString() : cusP(r1) + '²', tx('t1') + deg, tx('t2') + deg);
      } else if (kind === 'ring') {
        d = `min((${rho2}) − ${cusP(r0)}^2, ${cusP(r1)}^2 − (${rho2}))`;
        text = trf('t.a-ring.b5c9d0', '{0} ≤ {1} ≤ {2} (a ring)', '{0} ≤ {1} ≤ {2}（環）', /^[\d.]+$/.test(r0) ? String(nums.r1 * nums.r1) : cusP(r0) + '²', lhs, /^[\d.]+$/.test(r1) ? String(nums.r2 * nums.r2) : cusP(r1) + '²');
      } else {
        d = `${cusP(r1)}^2 − (${rho2})`;
        text = trf('t.a-disk.35b496', '{0} ≤ {1} (a disk)', '{0} ≤ {1}（円）', lhs, /^[\d.]+$/.test(r1) ? String(nums.R * nums.R) : cusP(r1) + '²');
      }
      return { pieces: [{ t: 'polar', cx, cy, r0, r1, t0, t1 }], d, text };
    }
    if (kind === 'xs' || kind === 'ys') {
      const v = kind === 'xs' ? 'x' : 'y', w = kind === 'xs' ? 'y' : 'x';
      const [k1, k2] = kind === 'xs' ? ['g1', 'g2'] : ['h1', 'h2'];
      const [ka, kb] = kind === 'xs' ? ['a', 'b'] : ['c', 'd'];
      const lo = need(k1), hi = need(k2);
      if (!lo) return bad(k1, tr('t.enter-a-function.8fa1c9', 'Enter a function', '関数を入れてください'));
      if (!hi) return bad(k2, tr('t.enter-a-function.8fa1c9', 'Enter a function', '関数を入れてください'));
      for (const [k, e] of [[k1, lo], [k2, hi]]) if (QalcCore.vars.uses(e, w)) return bad(k, trf('t.use-only-here.c79f69', 'Use only {0} here', 'ここでは {0} だけを使ってください', v));
      // (sampled as functions of x: a function of y is read with y named x)
      const asX = (e) => (v === 'x' ? e : subXY(e, 'y', 'x'));
      const sm = await revSamplesOf([asX(lo), asX(hi), `(${asX(hi)}) − (${asX(lo)})`], tx(ka), tx(kb));
      if (!sm) return bad(k2, tr('t.could-not-read-the-functions.2529ba', 'Could not read the functions', '関数の値を読めませんでした'));
      const real = (s) => s.y.filter((q) => q !== null && isFinite(q));
      if (real(sm[0]).length < sm[0].y.length * 0.9) return bad(k1, tr('t.the-function-has-no-real.494e71', 'The function has no real value in part of the range', '範囲の一部で関数に実数の値がありません'));
      if (real(sm[1]).length < sm[1].y.length * 0.9) return bad(k2, tr('t.the-function-has-no-real.494e71', 'The function has no real value in part of the range', '範囲の一部で関数に実数の値がありません'));
      const gap = real(sm[2]), scale = Math.max(1, ...gap.map(Math.abs));
      if (gap.some((q) => q < -1e-9 * scale)) return bad(k2, kind === 'xs' ? tr('t.g-x-is-below-g-x-somewhere.106109', 'g₂(x) is below g₁(x) somewhere in the range', '範囲のどこかで g₂(x) が g₁(x) より下にあります') : tr('t.h-y-is-left-of-h-y-somewhere.eca4af', 'h₂(y) is left of h₁(y) somewhere in the range', '範囲のどこかで h₂(y) が h₁(y) より左にあります'));
      const a = tx(ka), b = tx(kb);
      const d = kind === 'xs' ? `min(x − ${cusP(a)}, ${cusP(b)} − x, y − (${lo}), (${hi}) − y)` : `min(y − ${cusP(a)}, ${cusP(b)} − y, x − (${lo}), (${hi}) − x)`;
      const text = kind === 'xs' ? a + ' ≤ x ≤ ' + b + tr('t.x.d3bc9a', ', ', '、') + revPretty(lo) + ' ≤ y ≤ ' + revPretty(hi) : a + ' ≤ y ≤ ' + b + tr('t.x.d3bc9a', ', ', '、') + revPretty(lo) + ' ≤ x ≤ ' + revPretty(hi);
      return { pieces: [{ t: kind, a, b, lo, hi }], d, text };
    }
    // inequalities
    const conds = parseIneqs(vals.ineq);
    if (!conds) return bad('ineq', trf('t.write-conditions-such-as.2357aa', 'Write conditions such as {0}', '{0} のように書いてください', 'x^2 + y^2 ≤ 4 ' + AND_WORD() + ' y ≥ 0'));
    const d = conds.length === 1 ? conds[0].d : `min(${conds.map((c) => c.d).join(', ')})`;
    return { ineq: conds, d, text: conds.map((c) => revPretty(c.L) + ' ' + c.op + ' ' + revPretty(c.R)).join(' ' + AND_WORD() + ' '), box: true };
  }
  // inequalities cut into pieces between curves, inside the drawn range: [{ t: 'xs', a, b, lo, hi }]
  // or null (the conditions cannot be solved for y, or a piece has no single interval of y)
  async function ineqPieces(conds, S, seq) {
    const X0 = numberOr(await askNumber(S.x0), NaN, () => NaN), X1 = numberOr(await askNumber(S.x1), NaN, () => NaN), Y0 = numberOr(await askNumber(S.y0), NaN, () => NaN), Y1 = numberOr(await askNumber(S.y1), NaN, () => NaN);
    if (![X0, X1, Y0, Y1].every(isFinite)) return null;
    const hasY = (e) => QalcCore.vars.uses(e, 'y');
    // the curves where a condition holds with equality, as functions of x (y = …); conditions in x
    // alone give the places of x where they change
    const curves = [S.y0, S.y1], xcuts = [];
    for (const c of conds) {
      const eq = `(${c.L}) = (${c.R})`;
      if (!hasY(c.L) && !hasY(c.R)) {
        const r = await revSolve(`(${c.L}) − (${c.R})`);
        for (const q of r) if (q.v > X0 && q.v < X1) xcuts.push({ v: q.v, text: q.text });
        continue;
      }
      const rs = await Bridge.send('calc', { expr: `solve(${eq}, y)`, opts: engineOpts.value({ precision: 15, grouping: false, approx: 'exact' }), timeout: 3000 });
      if (seq()) return null;
      const k = kindOf(rs);
      if ((k.kind !== 'value' && k.kind !== 'form') || /=|≠|∨|∧|\bor\b|\band\b/.test(k.text)) return null;
      const m = parseMatrix(k.text);
      const list = m ? m.rows[0] : [k.text];
      for (const t of list) { const e = t.replace(/^\((.*)\)$/, '$1').trim(); if (e && !hasY(e)) curves.push(e); else return null; }
    }
    if (curves.length > 10) return null;
    // the places of x where the pieces change: where a curve begins or stops having real values, and
    // where two curves meet
    const rp = await realParts(curves.slice(2), S.x0, S.x1, X0, X1);
    if (seq()) return null;
    const cuts = [].concat(xcuts);
    for (const e of curves.slice(2)) {
      const p1 = await realParts([e], S.x0, S.x1, X0, X1);
      if (p1) for (const p of p1.parts) for (const [v, text] of [[p.lo, p.a], [p.hi, p.b]]) if (v > X0 && v < X1) cuts.push({ v, text });
    }
    void rp;
    const diffs = [];
    for (let i = 0; i < curves.length; i++) for (let j = i + 1; j < curves.length; j++) if (i > 1 || j > 1) diffs.push(`(${curves[i]}) − (${curves[j]})`);
    const dc = await revCuts(diffs, X0, X1, S.x0, S.x1, seq);
    if (!dc) return null;
    const span = X1 - X0;
    const all = cuts.concat(dc).sort((p, q) => p.v - q.v).filter((c, i, arr) => i === 0 || c.v - arr[i - 1].v > span * 1e-10);
    const pieces = [];
    const bounds = [{ v: X0, text: S.x0 }].concat(all, [{ v: X1, text: S.x1 }]);
    for (let i = 0; i + 1 < bounds.length; i++) {
      const p = bounds[i], q = bounds[i + 1];
      if (q.v - p.v <= span * 1e-10) continue;
      const xm = engineNum((p.v + q.v) / 2);
      const vals = await sumVector('[' + curves.map((e) => `re(${subXY(e, '(' + xm + ')', 'y')})`).join(', ') + ']', 20);
      const ims = await sumVector('[' + curves.map((e) => `im(${subXY(e, '(' + xm + ')', 'y')})`).join(', ') + ']', 20);
      if (seq()) return null;
      if (!vals || !ims) return null;
      // the real curves at xm, from below, without repeats
      const ys = curves.map((e, n) => ({ e, v: vals[n], ok: Math.abs(ims[n]) <= 1e-12 * Math.max(1, Math.abs(vals[n])) && vals[n] >= Y0 - 1e-12 && vals[n] <= Y1 + 1e-12 }))
        .filter((c) => c.ok).sort((u, v) => u.v - v.v).filter((c, n, arr) => n === 0 || c.v - arr[n - 1].v > 1e-12 * Math.max(1, Math.abs(c.v)));
      if (ys.length < 2) continue;
      // which of the intervals between them are inside (all conditions hold at their middle)
      const mids = [];
      for (let n = 0; n + 1 < ys.length; n++) mids.push((ys[n].v + ys[n + 1].v) / 2);
      const tests = [];
      for (const ym of mids) for (const c of conds) tests.push(subXY(c.d, '(' + xm + ')', '(' + engineNum(ym) + ')'));
      const tv = await sumVector('[' + tests.join(', ') + ']', 20);
      if (seq()) return null;
      if (!tv) return null;
      let open = -1;
      for (let n = 0; n <= mids.length; n++) {
        const inside = n < mids.length && conds.every((c, m) => tv[n * conds.length + m] > 0);
        if (inside && open < 0) open = n;
        if (!inside && open >= 0) { pieces.push({ t: 'xs', a: p.text, b: q.text, lo: ys[open].e, hi: ys[n].e }); open = -1; }
      }
    }
    return pieces;
  }
  // the 2D tanh-sinh rule: ∬ G over [−3, 3]² in x and y (the substitutions are in G), the trapezoid
  // sums with the steps h and 2h on the engine's grid. { v, digits, pos, neg, bad } or null
  const TS2_N = 40;
  async function tsGrid(G) {
    const n = 2 * TS2_N + 1, h = 3 / TS2_N;
    const r = await Bridge.send('plot3d', { exprs: [G], xmin: '−3', xmax: '3', ymin: '−3', ymax: '3', nx: n, ny: n, opts: sampleOpts(), timeout: Math.max(20000, timeLimit() * 1000) });
    if (!r.ok || !Array.isArray(r.series) || !r.series[0] || r.series[0].complete === false) return null;
    const z = r.series[0].z;
    let s1 = 0, s2 = 0, bad = 0, pos = false, neg = false;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const v = z[j * n + i];
      if (typeof v !== 'number' || !isFinite(v)) { if (Math.abs(i - TS2_N) < TS2_N - 4 && Math.abs(j - TS2_N) < TS2_N - 4) bad++; continue; }
      if (v > 0) pos = true; else if (v < 0) neg = true;
      s1 += v;
      if (i % 2 === 0 && j % 2 === 0) s2 += v;
    }
    const v1 = s1 * h * h, v2 = s2 * 4 * h * h;
    if (!isFinite(v1)) return null;
    return Object.assign(trusted(v1, Math.abs(v1 - v2) / Math.max(Math.abs(v1), 1e-300)), { pos, neg, bad });
  }
  const TS_T = (u) => `tanh(π/2 × sinh(${u}))`, TS_W = (u) => `π/2 × cosh(${u}) / cosh(π/2 × sinh(${u}))^2`;
  // a piece as an iterated integral of F for the engine, and as the integrand of the rule above
  function pieceExpr(p, F) {
    const turn = fullTurn();
    if (p.t === 'rect') return `integrate(integrate(${F}, ${p.y0}, ${p.y1}, y), ${p.x0}, ${p.x1}, x)`;
    if (p.t === 'polar') return `integrate(integrate((${polar(subXY(F, `${cusP(p.cx)} + x`, `${cusP(p.cy)} + y`))}) × \\r, ${p.r0}, ${p.r1}, \\r), ${p.t0}, ${p.t1}, \\θ)` + (turn === '2π' ? '' : ` × 2π/${turn}`);
    if (p.t === 'xs') return `integrate(integrate(${F}, ${p.lo}, ${p.hi}, y), ${p.a}, ${p.b}, x)`;
    return `integrate(integrate(${F}, ${p.lo}, ${p.hi}, x), ${p.a}, ${p.b}, y)`;
  }
  // (flat: over 0 … 1 in x and y, with even steps)
  function pieceGrid(p, F, flat) {
    const lin = (a, b, u) => `(${a}) + ((${b}) − (${a})) × ` + (flat ? u : `(1 + ${TS_T(u)}) / 2`), wt = (a, b, u) => `((${b}) − (${a}))` + (flat ? '' : ` / 2 × ${TS_W(u)}`);
    if (p.t === 'rect') return `(${subXY(F, lin(p.x0, p.x1, 'x'), lin(p.y0, p.y1, 'y'))}) × ${wt(p.x0, p.x1, 'x')} × ${wt(p.y0, p.y1, 'y')}`;
    if (p.t === 'polar') {
      const r = `(${lin(p.r0, p.r1, 'x')})`, q = `(${lin(p.t0, p.t1, 'y')})`, turn = fullTurn();
      return `(${subXY(F, `${cusP(p.cx)} + ${r} × cos(${q})`, `${cusP(p.cy)} + ${r} × sin(${q})`)}) × ${r} × ${wt(p.r0, p.r1, 'x')} × ${wt(p.t0, p.t1, 'y')}` + (turn === '2π' ? '' : ` × 2π/${turn}`);
    }
    if (p.t === 'xs') {
      const X = `(${lin(p.a, p.b, 'x')})`, lo = subXY(p.lo, X, 'y'), hi = subXY(p.hi, X, 'y');
      return `(${subXY(F, X, lin(lo, hi, 'y'))}) × ${wt(p.a, p.b, 'x')} × ${wt(lo, hi, 'y')}`;
    }
    const Y = `(${lin(p.a, p.b, 'y')})`, lo = subXY(p.lo, 'x', Y), hi = subXY(p.hi, 'x', Y);
    return `(${subXY(F, lin(lo, hi, 'x'), Y)}) × ${wt(lo, hi, 'x')} × ${wt(p.a, p.b, 'y')}`;
  }
  // the iterated integral as it is read: "∫[x: 0 → 1] ∫[y: x² → x] (x y) dy dx"
  function pieceText(p, Ftext) {
    const m = /^abs\((.*)\)$/.exec(Ftext), f = m ? '|' + clip(revPretty(m[1]), 40) + '|' : '(' + clip(revPretty(Ftext), 40) + ')';
    if (p.t === 'rect') return `∫[x: ${p.x0} → ${p.x1}] ∫[y: ${p.y0} → ${p.y1}] ${f} dy dx`;
    if (p.t === 'polar') return `∫[θ: ${p.t0} → ${p.t1}] ∫[r: ${p.r0} → ${p.r1}] ${f} r dr dθ` + tr('t.x.9cac87', ' (x = ', '（x = ') + (p.cx === '0' ? '' : p.cx + ' + ') + 'r cos θ, y = ' + (p.cy === '0' ? '' : p.cy + ' + ') + 'r sin θ' + tr('t.x.e7064f', ')', '）');
    if (p.t === 'xs') return `∫[x: ${p.a} → ${p.b}] ∫[y: ${revPretty(p.lo)} → ${revPretty(p.hi)}] ${f} dy dx`;
    return `∫[y: ${p.a} → ${p.b}] ∫[x: ${revPretty(p.lo)} → ${revPretty(p.hi)}] ${f} dx dy`;
  }
  // the exact value when it agrees with the numeric one as far as that can be trusted, else the numeric one
  function cusBest(ex, n) {
    if (ex && n && Math.abs(ex.v - n.v) <= Math.max(1e-5, 3 * Math.pow(10, -n.digits)) * Math.abs(n.v) + 1e-13) return ex; // (NG-261)
    return n && isFinite(n.v) ? { text: '≈ ' + fmtV(+n.v.toPrecision(Math.min(10, Math.max(2, n.digits)))), exact: '', v: n.v, digits: n.digits } : null;
  }
  // ∬ F over the pieces: { val, expr, bad } (abs: F is |s| for the signed integrand s, whose exact
  // value gives the volume when s keeps its sign)
  async function cusIntegral(pieces, F, signedF, ms, seq) {
    const vals = [], exprs = [];
    for (const p of pieces) {
      const n = await tsGrid(pieceGrid(p, F));
      if (seq()) return null;
      if (!n) return { val: null };
      if (n.bad) return { val: null, bad: true };
      const expr = pieceExpr(p, F);
      let ex = await exactIntegral(expr, Math.min(ms, timeLimit() * 1000));
      if (seq()) return null;
      if (!ex && signedF) {
        // |s| where s keeps one sign: the exact value of s, its size
        const ns = await tsGrid(pieceGrid(p, signedF));
        if (seq()) return null;
        if (ns && !(ns.pos && ns.neg)) {
          const es = await exactIntegral(pieceExpr(p, signedF), Math.min(ms, timeLimit() * 1000));
          if (es) ex = es.v < 0 ? await exactIntegral(`abs(${es.exact})`, 3000) : es;
        }
      }
      // (a kink inside, where s changes sign: the rule is good to fewer digits; a rectangle is also
      // measured by Simpson's rule on 101 × 101 points, which copes better with it)
      // ((2.3.0, NG-272) and any other piece on a grid laid over it: |x y| over a ring could not be calculated)
      if (n.digits < 7) {
        const s2 = p.t === 'rect' ? await simpsonRect(F, p.x0, p.x1, p.y0, p.y1, null) : await simpsonRect(pieceGrid(p, F, true), '0', '1', '0', '1', null, p.t === 'polar' ? 'turn' : [121, 121]);
        if (seq()) return null;
        if (s2 && isFinite(s2.v) && !s2.missing && s2.digits > n.digits) { n.v = s2.v; n.digits = s2.digits; }
      }
      const val = cusBest(ex, n);
      if (!val) return { val: null };
      vals.push(val); exprs.push(expr);
    }
    return { val: await sumValues(vals), expr: exprs.join(' + ') };
  }
  // the inequalities on a fine grid of the drawn range when they cannot be cut into pieces: the
  // values of d and F at its points, measured as computeEnclosed does with a part of no known shape
  async function cusGridIntegral(S, dExpr, F) {
    const G = await encGrid(S, [dExpr, F]);
    if (!G) return null;
    const E = encParts(G.z[0], G.xs.length, G.ys.length);
    if (!E.parts.length) return { v: 0, digits: 10, none: true };
    let v = 0, digits = 10;
    for (let id = 0; id < E.parts.length; id++) { const r = encNumeric(G, E.lab, id, G.z[0], G.z[1]); v += r.v; digits = Math.min(digits, r.digits); }
    return { v, digits: Math.min(6, digits), cut: E.parts.some((p) => p.cut) };
  }
  // the region shown in the graph: d at the points of the drawn grid
  async function cusShade(S, dExpr) {
    const D = Q3.data, live = () => Q3.data === D; // ((2.2.1, stage 2) the shade of the surfaces drawn now (other ones meanwhile: none)
    const r = await Bridge.send('plot3d', { exprs: [dExpr], xmin: S.x0, xmax: S.x1, ymin: S.y0, ymax: S.y1, nx: D.nx, ny: D.ny, opts: sampleOpts(), timeout: 15000 });
    if (!live()) return false;
    if (!r.ok || !r.series || !r.series[0] || r.x.length !== D.nx || r.y.length !== D.ny) { Q3.volShade = null; requestDraw3d(); return false; }
    const z = r.series[0].z, d = new Float64Array(z.length);
    for (let k = 0; k < z.length; k++) d[k] = typeof z[k] === 'number' && isFinite(z[k]) ? z[k] : NaN;
    Q3.volShade = { D, fi: D.series.indexOf(S.f), gi: S.g ? D.series.indexOf(S.g) : -1, disk: false, R: 0, enc: d };
    requestDraw3d();
    return true;
  }
  // "Custom": the volume (or the integral with its sign) and the surface area over the region typed
  async function computeCustom(seq) {
    if (!proGate('regions')) return;
    const S = volumeSetup();
    if (!S) { setVolumeShade(null); return; }
    const { U } = S, C = U.cus;
    if (seq === undefined) { clearTimeout(U.timer); seq = U.gen.next(); }
    const stale = () => !U.gen.current(seq);
    C.clearErr();
    U.ins.hidden = true;
    U.out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const R = await customRegion(C.kind, C.vals[C.kind], C.unit);
    if (stale()) return;
    if (R.error) { C.showErr(R.field, R.error); U.out.textContent = ''; Q3.volShade = null; requestDraw3d(); return; }
    C.text.textContent = R.text;
    await cusShade(S, R.d);
    if (stale()) return;
    let pieces = R.pieces, warn = '';
    if (R.ineq) {
      pieces = await ineqPieces(R.ineq, S, stale);
      if (stale()) return;
      const g = await cusGridIntegral(S, R.d, '1');
      if (stale()) return;
      if (g && g.none) { U.out.textContent = tr('t.no-point-of-the-drawn-range.df75f3', 'No point of the drawn range meets the conditions', '描いている範囲には、条件をみたす点がありません'); return; }
      if (g && g.cut) warn = tr('t.the-region-is-cut-at-the.f4589d', 'The region is cut at the edge of the drawn range: widen the range of the graph. The values below are those inside the range.', '範囲の端で切れています。描く範囲を広げてください。下の値は範囲の中の値です。');
      // (the pieces are trusted when their area agrees with the area on the grid)
      if (pieces && pieces.length && g) {
        const a = await cusIntegral(pieces, '1', null, 2000, stale);
        if (stale()) return;
        if (!a || !a.val || Math.abs(a.val.v - g.v) > Math.max(3 * Math.pow(10, -g.digits), 2e-3) * Math.max(1, Math.abs(g.v))) pieces = null;
      } else pieces = null;
    }
    const d = S.g ? `(${S.f.expr}) − (${S.g.expr})` : S.f.expr, signed = U.signed;
    const F = signed ? d : `abs(${d})`;
    const name = signed ? tr('t.integral.c12d5b', 'Integral ', '積分の値 ') : tr('t.volume.fa15ea', 'Volume ', '体積 ');
    U.out.textContent = '';
    if (warn) U.out.append(el('div', { class: 'form-hint warn', text: warn }));
    const vol = el('div', { class: 'area-out' }), how = el('div', { class: 'form-hint cus-formula' }), surf = el('div', { class: 'area-out' });
    U.out.append(vol, how, surf);
    vol.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    let val, expr = '';
    if (pieces && pieces.length) {
      const r = await cusIntegral(pieces, F, signed ? null : d, VOLUME_EXACT_MS, stale);
      if (stale() || !r) return;
      if (r.bad) { vol.textContent = tr('t.the-surfaces-have-no-real.a2bc5a', 'The surfaces have no real values in part of this region', '曲面に実数の値がない所がこの範囲の中にあります'); return; }
      val = r.val; expr = r.expr;
      how.textContent = pieces.map((p) => pieceText(p, F)).join(' + ');
    } else {
      const g = await cusGridIntegral(S, R.d, F);
      if (stale()) return;
      val = g && !g.none ? cusBest(null, g) : null;
      how.textContent = tr('t.on-a-fine-grid-of-the-drawn.5e8c5b', 'On a fine grid of the drawn range (the conditions could not be solved for y)', '描いている範囲の細かい格子で計算しました（条件を y について解けなかったため）');
    }
    if (!val) { vol.textContent = signed ? tr('t.could-not-calculate-the.2f2d40', 'Could not calculate the integral', '積分の値を計算できませんでした') : tr('t.could-not-calculate-the.7a8d22', 'Could not calculate the volume', '体積を計算できませんでした'); return; }
    vol.textContent = '';
    showResult(vol, name + valueShown(shownValue(val), 'graph', 'vol'));
    if (expr) { Q3.volExpr = expr; U.ins.hidden = false; }
    // the surface area of the surfaces over the region (the floor z = 0: the area of the region)
    surf.textContent = tr('t.calculating-the-surface-area.a88a2a', 'Calculating the surface area…', '表面積を計算中…');
    const A = [];
    for (const s1 of S.g ? [S.f, S.g] : [S.f]) {
      const a = recipSqrt(await symText(`√(1 + (diff(${s1.expr}, x))^2 + (diff(${s1.expr}, y))^2)`));
      if (stale()) return;
      if (!a) { surf.textContent = tr('t.could-not-calculate-the.478eea', 'Could not calculate the surface area', '表面積を計算できませんでした'); return; }
      A.push({ a, name: clip(s1.expr, 24) });
    }
    if (!S.g) A.push({ a: '1', name: tr('t.floor-z-0.577550', 'floor z = 0', '底面 z = 0') });
    const sums = [];
    for (const x of A) {
      let v;
      if (pieces && pieces.length) { const r = await cusIntegral(pieces, x.a, null, SURFACE_EXACT_MS, stale); if (stale() || !r) return; v = r.val; }
      else { const g = await cusGridIntegral(S, R.d, x.a); if (stale()) return; v = g ? cusBest(null, g) : null; }
      if (!v) { surf.textContent = tr('t.could-not-calculate-the.478eea', 'Could not calculate the surface area', '表面積を計算できませんでした'); return; }
      sums.push(v);
    }
    const all = await sumValues(sums);
    if (stale()) return;
    surf.textContent = '';
    showResult(surf, tr('t.surface-area.a0bf36', 'Surface area ', '表面積 ') + valueShown(shownValue(all), 'graph', 'area'));
    surf.append(el('div', { class: 'form-hint', text: sums.map((p, m) => A[m].name + tr('t.x.ceca32', ': ', '：') + valueShown(shownValue(p), 'graph', 'area').replace(/^= /, '')).join(tr('t.x.0d0c4d', ' / ', ' ／ ')) }));
  }
  // whether "Enclosed" is the first choice for the surfaces that are chosen: two surfaces that cross
  // in the drawn range (f − g takes both signs on its grid). One surface with z = 0, or two that only
  // meet where they end (the halves of a sphere), keep the rectangle as before (it gives the same values
  // there); "Enclosed" can be chosen for them
  const encFits = (S) => !!S.g && signChanges(S);

  // the functions of a graph: one in each line; a line "sin(x), cos(x)" is two (a "," or ";" outside
  // parentheses). Returns the first `max` of them; .more is how many were left out. 1.12.0 (BG14): with
  // a decimal comma, a "," that is a decimal sign (as toInternal reads it: "0,5x", ",5") does not split
  // the line; until the fix "0,5x^2" was drawn as the two functions 0 and 5x^2.
  function plotExprs(text, max) {
    const all = [];
    for (const line of text.split('\n')) all.push(...topParts(line)); // ((2.2.1, GR-18) the one reader of these commas; a copy of it until then)
    const list = all.map((t) => normalizeExpr.typed(t)).filter(Boolean);
    const out = list.slice(0, max);
    out.more = list.length - out.length;
    return out;
  }
  // what to say below a graph: an error of the engine, functions that were left out, functions without values
  function plotNote(err, exprs, empty, max, three) {
    if (err) return localMessage(err.text);
    const notes = [], vars = three ? tr('t.x-and-y.9c7489', 'x and y', 'x と y') : 'x';
    if (exprs.more > 0) notes.push(trf('t.up-to-functions-are-drawn.af846b', 'Up to {0} functions are drawn: {1} more left out', '描けるのは {0} つまでです（残りの {1} つは描いていません）', max, exprs.more));
    if (empty.length) notes.push(trf('t.no-values-for-check-the.59c489', 'No values for {0}: check the expression and the range (the variable is {1})', '{0}は値を計算できません。式と範囲を確認してください（変数は {1}）',
      JA ? empty.map((e) => '「' + clip(e, 18) + '」').join('、') : empty.map((e) => '"' + clip(e, 18) + '"').join(', '), vars));
    // (a letter that has a value of its own is no longer the variable of the tools below the graph)
    const dv = (three ? ['x', 'y'] : ['x']).find((l) => definedVars.has(l));
    if (dv) notes.push(trf('t.has-a-value-of-its-own-a.b6c9a0', '{0} has a value of its own (a user variable): the derivative, area and other tools below may be wrong until it is deleted (menu: Lists → My own)',
      '{0} に値が定義されています（ユーザー定義の変数）。下の微分・面積などの計算は、{0} を削除するまで正しく出ないことがあります（メニュー「一覧」→「自分の定義」）', dv));
    return notes.join(' ');
  }

