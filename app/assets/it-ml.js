'use strict';
/* QCalc 2.0.0 (group 3, item 22) — AI and machine learning: the measures of a confusion matrix (two classes or more), ROC and AUC (checked by
 * counting every positive–negative pair), regression errors and R², standardization and min-max scaling, k-means step by step, gradient
 * descent (the derivative by the engine), the perceptron, the folds of cross-validation, activation functions and softmax with a
 * temperature, entropy and Gini with the information gain. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TF, el, svg, block, table, SetErr, eng, show, showN, numIn } = H;
  Q._.ml = Q._.ml || {};
  const S = (x, d) => showN(x, d || 6);
  const S0 = (x, d) => S(x, d).replace(/^≈ /, '');
  const opt = (t) => String(t == null ? '' : t).trim() !== '';
  const LJ = () => (A.commaMode() ? '; ' : ', ');
  const nums = (t, what, max) => H.numList(t, what, max || 10000);
  // a ratio of whole numbers: exact decimal when it ends, else a/b ≈ decimal
  function frac(a, b) {
    if (!b) return '—';
    let g = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) [x, y] = [y, x % y]; return x; };
    const d = g(a, b) || 1, n = a / d, m = b / d;
    let mm = m; while (mm % 2 === 0) mm /= 2; while (mm % 5 === 0) mm /= 5;
    if (mm === 1) return S(n / m, 10);
    return n + '/' + m + ' ≈ ' + S0(n / m, 6);
  }
  const pc = (x, d) => S(x * 100, d || 4) + ' %';
  // (the noise of doubles hidden: 0 − 0.1 × (−6) is 0.6)
  const SN = (x, d) => (Number.isFinite(x) ? showN(Number(x.toPrecision(12)), d || 8) : String(x));
  const SP = (x) => (x < 0 ? '(' + SN(x) + ')' : SN(x));

  // ------------------------------------------------------------ a function of x in JavaScript (2x, x², sin, exp …)
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs, atan: Math.atan, tanh: Math.tanh };
  function fxParse(src) {
    let s = A.toInternal(String(src)).replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/√/g, 'sqrt').replace(/π/g, 'pi')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + Array.from(m).map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''));
    if (s.length > 200) throw SetErr('t.up-to-letters.c4379a', 'Up to {0} letters', '{0} 文字までです', 200);
    let i = 0;
    const ws = () => { while (s[i] === ' ') i++; };
    const peek = () => { ws(); return s[i]; };
    const prim = () => {
      ws();
      const m = /^(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i.exec(s.slice(i));
      if (m) { i += m[0].length; const v = Number(m[0]); return mulNext(() => v); }
      const w = /^[a-z]+/i.exec(s.slice(i));
      if (w) {
        i += w[0].length;
        const nm = w[0].toLowerCase();
        if (nm === 'x') return mulNext((x) => x);
        if (nm === 'pi') return mulNext(() => Math.PI);
        if (nm === 'e') return mulNext(() => Math.E);
        if (!FN[nm]) throw SetErr('t.not-known-here.56a8fe', 'Not known here: {0}', 'ここでは使えません：{0}', nm);
        const a = peek() === '(' ? prim() : pow();
        return mulNext((x) => FN[nm](a(x)));
      }
      if (peek() === '(') { i++; const a = add(); if (peek() !== ')') throw SetErr('t.a-is-missing.2f8601', 'A “)” is missing', '「)」がありません'); i++; return mulNext(a); }
      throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」のところが読めません', H.clipT(s.slice(i) || '…', 8));
    };
    const mulNext = (a) => { const c = peek(); if (c && /[a-z(]/i.test(c) && !/^(e[-+]?\d)/i.test(s.slice(i))) { const b = pow(); return (x) => a(x) * b(x); } return a; };
    const pow = () => { const a = prim(); if (peek() === '^') { i++; const b = unary(); return (x) => Math.pow(a(x), b(x)); } return a; };
    const unary = () => { if (peek() === '-') { i++; const a = unary(); return (x) => -a(x); } if (peek() === '+') { i++; return unary(); } return pow(); };
    const mul = () => { let a = unary(); for (;;) { const c = peek(); if (c === '*' || c === '/') { i++; const b = unary(), l = a; a = c === '*' ? (x) => l(x) * b(x) : (x) => l(x) / b(x); } else return a; } };
    const add = () => { let a = mul(); for (;;) { const c = peek(); if (c === '+' || c === '-') { i++; const b = mul(), l = a; a = c === '+' ? (x) => l(x) + b(x) : (x) => l(x) - b(x); } else return a; } };
    if (!s.trim()) return null;
    const f = add();
    if (peek() !== undefined) throw SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」のところが読めません', H.clipT(s.slice(i), 8));
    return f;
  }
  Q._.ml.fxParse = fxParse;

  // ------------------------------------------------------------ charts: lines and points, with colours
  function chart(series, o) {
    o = o || {};
    const W = 300, Hh = o.h || 220, L = 38, B = 22, all = series.flatMap((s) => s.pts);
    if (!all.length) return '';
    let x0 = o.x0 !== undefined ? o.x0 : Math.min(...all.map((p) => p[0])), x1 = o.x1 !== undefined ? o.x1 : Math.max(...all.map((p) => p[0]));
    let y0 = o.y0 !== undefined ? o.y0 : Math.min(...all.map((p) => p[1])), y1 = o.y1 !== undefined ? o.y1 : Math.max(...all.map((p) => p[1]));
    if (x1 === x0) { x0 -= 1; x1 += 1; } if (y1 === y0) { y0 -= 1; y1 += 1; }
    if (o.pad) { const px = (x1 - x0) * 0.08, py = (y1 - y0) * 0.08; x0 -= px; x1 += px; y0 -= py; y1 += py; }
    const X = (x) => L + (x - x0) / (x1 - x0) * (W - L - 10), Y = (y) => Hh - B - (Math.min(y1, Math.max(y0, y)) - y0) / (y1 - y0) * (Hh - B - 10);
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || T('t.chart.66c773', 'Chart', 'グラフ') });
    const lab = (x) => S0(x, 3);
    s.append(svg('line', { x1: L, y1: Hh - B, x2: W - 6, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: 6, x2: L, y2: Hh - B, class: 'it-ch-ax' }),
      svg('text', { x: L - 3, y: Y(y1) + 4, 'text-anchor': 'end', class: 'it-ch-t' }, lab(y1)), svg('text', { x: L - 3, y: Y(y0), 'text-anchor': 'end', class: 'it-ch-t' }, lab(y0)),
      svg('text', { x: L, y: Hh - 6, class: 'it-ch-t' }, lab(x0)), svg('text', { x: W - 8, y: Hh - 6, 'text-anchor': 'end', class: 'it-ch-t' }, lab(x1)));
    if (o.xl) s.append(svg('text', { x: (L + W) / 2, y: Hh - 6, 'text-anchor': 'middle', class: 'it-ch-t' }, o.xl));
    if (o.yl) s.append(svg('text', { x: L + 4, y: 14, class: 'it-ch-t' }, o.yl));
    for (const p of o.fill ? [o.fill] : []) s.append(svg('path', { d: p.map((q, k) => (k ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join(' ') + 'Z', class: 'it-ch-fill' }));
    series.forEach((sr, i) => {
      if (sr.pts.length > 1 && !sr.noline) s.append(svg('path', { d: sr.pts.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '), class: 'it-ch-l c' + (sr.c !== undefined ? sr.c : i) + (sr.dash ? ' it-ml-dash' : '') }));
      if (sr.marks) sr.pts.forEach((p, k) => s.append(svg('circle', { cx: X(p[0]), cy: Y(p[1]), r: sr.r || 3.5, class: 'it-ml-p k' + (sr.cls ? sr.cls[k] : (sr.c !== undefined ? sr.c : i)) + (sr.big ? ' big' : '') })));
    });
    return el('div', { class: 'it-tw' }, s);
  }

  // ------------------------------------------------------------ the measures
  function matIn(t) {
    const rows = H.lines(t, 12).map((l) => H.numList(l, T('t.matrix.58947e', 'Matrix', '行列'), 12));
    if (!rows.length) return null;
    if (rows.some((r) => r.length !== rows.length)) throw SetErr('t.a-square-matrix-is-needed-as.5fc313', 'A square matrix is needed: as many columns as rows', '正方行列にしてください（行と列の数を同じに）');
    if (rows.some((r) => r.some((x) => !(Number.isInteger(x) && x >= 0)))) throw SetErr('t.the-counts-must-be-whole.2efd1a', 'The counts must be whole numbers 0 or more', '件数は 0 以上の整数です');
    return rows;
  }
  function rocOf(data) {
    const P = data.filter((d) => d.y).length, N = data.length - P;
    const s = data.slice().sort((a, b) => b.s - a.s), pts = [[0, 0]], th = [];
    let tp = 0, fp = 0;
    for (let i = 0; i < s.length;) { const t = s[i].s; while (i < s.length && s[i].s === t) { if (s[i].y) tp++; else fp++; i++; } pts.push([fp / N, tp / P]); th.push([t, tp, fp]); }
    let auc = 0; for (let i = 1; i < pts.length; i++) auc += (pts[i][0] - pts[i - 1][0]) * (pts[i][1] + pts[i - 1][1]) / 2;
    return { P, N, pts, th, auc };
  }
  Object.assign(Q._.ml, { rocOf });

  const MODES = () => [
    { k: 'conf', label: T('t.confusion-matrix.b5baa4', 'Confusion matrix', '混同行列'),
      fields: [['m', T('t.counts-rows-actual-columns.b595ff', 'Counts: rows actual, columns predicted', '件数：行が実際、列が予測'), '42 8\n6 144', { multi: true, rows: 3 }], ['names', T('t.names-of-the-classes-the.8a90c4', 'Names of the classes (the positive first)', 'クラスの名前（陽性を先に）'), T('t.spam-normal.392ba6', 'Spam Normal', 'スパム 通常'), {}]],
      ex: [[T('t.spam-filter.523d16', 'Spam filter', '迷惑メール'), { m: '42 8\n6 144', names: T('t.spam-normal.392ba6', 'Spam Normal', 'スパム 通常') }], [T('t.rare-disease.7f5f2e', 'Rare disease', 'まれな病気'), { m: '9 1\n49 941', names: T('t.ill-healthy.dd44ee', 'Ill Healthy', '病気 健康') }], [T('t.three-classes.e9c7a0', 'Three classes', '3 クラス'), { m: '30 4 1\n3 25 2\n2 5 28', names: T('t.cat-dog-bird.97c994', 'Cat Dog Bird', '猫 犬 鳥') }]],
      hint: T('t.two-classes-tp-positive.5c7c0a', 'Two classes: TP (positive, predicted positive), FN, FP, TN. Accuracy = (TP + TN) ÷ all; precision = TP ÷ (TP + FP) (of the predicted positives, how many are right); recall (sensitivity) = TP ÷ (TP + FN) (of the real positives, how many are found); specificity = TN ÷ (TN + FP); F1 = 2PR ÷ (P + R). With rare positives accuracy misleads: look at precision and recall. More classes: each class against the rest, then the macro (plain) and weighted averages.', '2 クラス：TP（陽性を陽性と予測）、FN、FP、TN。正解率 = (TP + TN) ÷ 全体、適合率 = TP ÷ (TP + FP)（陽性と予測したうち正しい割合）、再現率（感度）= TP ÷ (TP + FN)（本当の陽性のうち見つけた割合）、特異度 = TN ÷ (TN + FP)、F 値（F1）= 2PR ÷ (P + R)。陽性がまれだと正解率はあてになりません：適合率と再現率を見ます。3 クラス以上：各クラスと残りで求め、マクロ平均（単純平均）と重み付き平均を出します。'),
      input: (v) => H.oneLine(v.m),
      compute: async (v) => {
        const M = matIn(v.m);
        if (!M) return null;
        const n = M.length, names = String(v.names || '').trim().split(/\s+/).filter(Boolean), nm = (i) => names[i] || String(i + 1);
        const tot = M.flat().reduce((s, x) => s + x, 0);
        if (!tot) throw SetErr('t.all-the-counts-are-0.37e8b4', 'All the counts are 0', '件数がすべて 0 です');
        const heat = table([T('t.actual-predicted.0e86c2', 'Actual \\ predicted', '実際 \\ 予測')].concat(M.map((r, j) => nm(j))), M.map((r, i) => [nm(i)].concat(r.map((x, j) => ({ text: String(x), class: (i === j ? 'it-ml-ok' : x ? 'it-ml-ng' : '') })))));
        if (n === 2) {
          const [[tp, fn], [fp, tn]] = M, P = tp + fn, Pp = tp + fp;
          const prec = Pp ? tp / Pp : NaN, rec = P ? tp / P : NaN, f1 = prec + rec ? 2 * prec * rec / (prec + rec) : NaN;
          const rows = [[T('t.accuracy.12a3a4', 'Accuracy', '正解率'), '(TP + TN) ÷ ' + T('t.all.d87c44', 'all', '全体'), frac(tp + tn, tot)], [T('t.precision.3dd4db', 'Precision', '適合率'), 'TP ÷ (TP + FP)', frac(tp, Pp)], [T('t.recall-sensitivity.fd3f9a', 'Recall (sensitivity)', '再現率（感度）'), 'TP ÷ (TP + FN)', frac(tp, P)],
            [T('t.specificity.e2d3a8', 'Specificity', '特異度'), 'TN ÷ (TN + FP)', frac(tn, tn + fp)], ['F1', '2PR ÷ (P + R)', 2 * tp + fp + fn ? frac(2 * tp, 2 * tp + fp + fn) : '—'], [T('t.false-positive-rate.68a03f', 'False positive rate', '偽陽性率'), 'FP ÷ (FP + TN)', frac(fp, fp + tn)]];
          return { ans: 'F1 = ' + (2 * tp + fp + fn ? frac(2 * tp, 2 * tp + fp + fn) : '—'), sub: TF('t.precision-recall.c4c108', '(precision {0}, recall {1})', '（適合率 {0}、再現率 {1}）', S0(prec, 4), S0(rec, 4)), note: TF('t.tp-fn-fp-tn-accuracy.6942c4', 'TP {0}, FN {1}, FP {2}, TN {3}; accuracy {4}', 'TP {0}、FN {1}、FP {2}、TN {3}、正解率 {4}', tp, fn, fp, tn, pc((tp + tn) / tot)),
            steps: [TF('t.precision.57399b', 'Precision = {0} ÷ ({0} + {1}) = {2}', '適合率 = {0} ÷ ({0} + {1}) = {2}', tp, fp, frac(tp, Pp)), TF('t.recall.251b47', 'Recall = {0} ÷ ({0} + {1}) = {2}', '再現率 = {0} ÷ ({0} + {1}) = {2}', tp, fn, frac(tp, P)), TF('t.f1-2-2.20a2ee', 'F1 = 2 × {0} ÷ (2 × {0} + {1} + {2}) = {3}', 'F1 = 2 × {0} ÷ (2 × {0} + {1} + {2}) = {3}', tp, fp, fn, frac(2 * tp, 2 * tp + fp + fn))],
            blocks: [heat, table([T('t.measure.d4fd0a', 'Measure', '指標'), T('t.formula.720f58', 'Formula', '式'), T('t.value.8dce17', 'Value', '値')], rows)], answer: T('t.precision.3dd4db', 'Precision', '適合率') + ' ' + S0(prec, 4) + ', ' + T('t.recall.3f7e1f', 'Recall', '再現率') + ' ' + S0(rec, 4) + ', F1 ' + S0(f1, 4) + ', ' + T('t.accuracy.12a3a4', 'Accuracy', '正解率') + ' ' + S0((tp + tn) / tot, 4),
            table: { head: [T('t.measure.d4fd0a', 'Measure', '指標'), T('t.formula.720f58', 'Formula', '式'), T('t.value.8dce17', 'Value', '値')], rows, title: T('t.confusion-matrix.b5baa4', 'Confusion matrix', '混同行列') } };
        }
        const per = M.map((r, i) => { const tp = r[i], act = r.reduce((s, x) => s + x, 0), pred = M.reduce((s, rr) => s + rr[i], 0); const p = pred ? tp / pred : 0, rc = act ? tp / act : 0; return { tp, act, pred, p, rc, f: p + rc ? 2 * p * rc / (p + rc) : 0 }; });
        const acc = per.reduce((s, x) => s + x.tp, 0) / tot, mac = (k) => per.reduce((s, x) => s + x[k], 0) / n, wt = (k) => per.reduce((s, x) => s + x[k] * x.act, 0) / tot;
        const rows = per.map((x, i) => [nm(i), frac(x.tp, x.pred), frac(x.tp, x.act), S(x.f, 4), String(x.act)]);
        rows.push([T('t.macro-average.6f2a6b', 'Macro average', 'マクロ平均'), S(mac('p'), 4), S(mac('rc'), 4), S(mac('f'), 4), String(tot)], [T('t.weighted-average.c74e4e', 'Weighted average', '重み付き平均'), S(wt('p'), 4), S(wt('rc'), 4), S(wt('f'), 4), String(tot)]);
        return { ans: TF('t.accuracy.9aef15', 'Accuracy {0}', '正解率 {0}', frac(per.reduce((s, x) => s + x.tp, 0), tot)), sub: TF('t.macro-f1.82869a', '(macro F1 {0})', '（マクロ F1 {0}）', S0(mac('f'), 4)), blocks: [heat, table([T('t.class.41ff35', 'Class', 'クラス'), T('t.precision.3dd4db', 'Precision', '適合率'), T('t.recall.3f7e1f', 'Recall', '再現率'), 'F1', T('t.count.66e129', 'Count', '件数')], rows)],
          answer: TF('t.accuracy.9aef15', 'Accuracy {0}', '正解率 {0}', S0(acc, 4)) + ' ' + TF('t.macro-f1.82869a', '(macro F1 {0})', '（マクロ F1 {0}）', S0(mac('f'), 4)), table: { head: [T('t.class.41ff35', 'Class', 'クラス'), T('t.precision.3dd4db', 'Precision', '適合率'), T('t.recall.3f7e1f', 'Recall', '再現率'), 'F1', T('t.count.66e129', 'Count', '件数')], rows, title: T('t.confusion-matrix.b5baa4', 'Confusion matrix', '混同行列') } };
      } },
    { k: 'roc', label: 'ROC, AUC',
      fields: [['x', T('t.score-and-actual-1-positive.b75391', 'Score and actual (1 positive, 0 negative) a line', '1 行に スコア と 実際（1 陽性、0 陰性）'), '0.95 1\n0.88 1\n0.80 0\n0.74 1\n0.66 1\n0.52 0\n0.47 1\n0.33 0\n0.21 0\n0.10 0', { multi: true, rows: 5 }], ['t', T('t.threshold-optional.6f7567', 'Threshold (optional)', 'しきい値（なくてもよい）'), '0.5', {}]],
      ex: [[T('t.ten-cases.97721d', 'Ten cases', '10 件'), { x: '0.95 1\n0.88 1\n0.80 0\n0.74 1\n0.66 1\n0.52 0\n0.47 1\n0.33 0\n0.21 0\n0.10 0', t: '0.5' }], [T('t.ties.5c3ec2', 'Ties', '同じスコア'), { x: '0.9 1\n0.7 1\n0.7 0\n0.5 1\n0.5 0\n0.5 0\n0.2 0', t: '0.6' }], [T('t.perfect.241f20', 'Perfect', '完全'), { x: '0.9 1\n0.8 1\n0.3 0\n0.1 0', t: '' }]],
      hint: T('t.lower-the-threshold-step-by.4c8710', 'Lower the threshold step by step: each step gives a point (false positive rate, true positive rate). AUC is the area under that curve: 1 is perfect, 0.5 is guessing. It equals the probability that a random positive scores higher than a random negative (ties half) — checked here by counting every pair.', 'しきい値を順に下げると、各段階で点（偽陽性率、真陽性率）ができます。AUC はその曲線の下の面積で、1 なら完全、0.5 ならあてずっぽうと同じ。ランダムな陽性がランダムな陰性より高いスコアになる確率（同点は半分）に等しく、ここではすべての組を数えて確かめます。'),
      input: (v) => H.oneLine(v.x).slice(0, 60),
      compute: async (v) => {
        const data = H.lines(v.x, 20000).map((l, i) => { const p = l.split(/[\s;\t]+/).filter(Boolean); if (p.length < 2) throw SetErr('t.line-a-score-and-1-or-0.2d7b2a', 'Line {0}: a score and 1 or 0', '{0} 行目：スコアと 1 か 0', i + 1); const y = /^(1|yes|pos|\+|true|y)$/i.test(p[1]) ? 1 : /^(0|no|neg|-|false|n)$/i.test(p[1]) ? 0 : null; if (y === null) throw SetErr('t.line-the-actual-class-is-1.d5fa97', 'Line {0}: the actual class is 1 or 0', '{0} 行目：実際のクラスは 1 か 0 です', i + 1); return { s: Number(numIn(p[0], T('t.score.489f48', 'Score', 'スコア'))), y }; });
        if (!data.length) return null;
        const r = rocOf(data);
        if (!r.P || !r.N) throw SetErr('t.both-positives-and-negatives.da955d', 'Both positives and negatives are needed', '陽性と陰性の両方が要ります');
        // every positive–negative pair (ties half)
        let pairs = 0, win = 0; const pos = data.filter((d) => d.y).map((d) => d.s), neg = data.filter((d) => !d.y).map((d) => d.s);
        if (pos.length * neg.length <= 2e7) { for (const a of pos) for (const b of neg) { pairs++; win += a > b ? 1 : a === b ? 0.5 : 0; } }
        const notes = [];
        if (pairs) notes.push(Math.abs(win / pairs - r.auc) < 1e-12 ? TF('t.checked-by-counting-all.3b6d1f', 'Checked by counting all {0} positive–negative pairs: {1} ÷ {0}', '陽性と陰性のすべての組 {0} 個を数えて確かめました：{1} ÷ {0}', S(pairs), S(win)) : 'CHECK FAILED');
        if (opt(v.t)) { const t = Number(numIn(v.t, T('t.threshold.c51f7b', 'Threshold', 'しきい値'))); const tp = pos.filter((x) => x >= t).length, fp = neg.filter((x) => x >= t).length; notes.push(TF('t.at-score-positive-tpr-fpr-tp.a0eb9b', 'At {0} (score ≥ {0} positive): TPR {1}, FPR {2} (TP {3}, FP {4})', 'しきい値 {0}（スコア ≥ {0} を陽性）：真陽性率 {1}、偽陽性率 {2}（TP {3}、FP {4}）', S(t), frac(tp, r.P), frac(fp, r.N), tp, fp)); }
        const rows = r.th.slice(0, 200).map(([t, tp, fp]) => [S(t), String(tp), String(fp), frac(tp, r.P), frac(fp, r.N)]);
        const aucT = pairs && Math.abs(win / pairs - r.auc) < 1e-12 ? frac(Math.round(2 * win), 2 * pairs) : S(r.auc, 6);
        return { ans: 'AUC = ' + aucT, sub: TF('t.positives-negatives.87cb28', '({0} positives, {1} negatives)', '（陽性 {0}、陰性 {1}）', r.P, r.N), note: notes.join(' · '),
          blocks: [chart([{ pts: [[0, 0], [1, 1]], c: 5, dash: true }, { pts: r.pts, c: 2, marks: r.pts.length <= 40 }], { x0: 0, x1: 1, y0: 0, y1: 1, h: 240, fill: r.pts.concat([[1, 0]]), xl: T('t.false-positive-rate.a1e785', 'false positive rate', '偽陽性率'), yl: T('t.true-positive-rate.c919df', 'true positive rate', '真陽性率'), aria: 'ROC' }),
            table([T('t.threshold.c51f7b', 'Threshold', 'しきい値'), 'TP', 'FP', T('t.tpr.41d18e', 'TPR', '真陽性率'), T('t.fpr.8bfd4e', 'FPR', '偽陽性率')], rows)], answer: 'AUC = ' + S(r.auc, 6) };
      } },
    { k: 'reg', label: T('t.regression-errors.d478a1', 'Regression errors', '回帰の誤差'),
      fields: [['y', T('t.actual-values.cda092', 'Actual values', '実際の値'), '12 15 9 20 17 11', {}], ['p', T('t.predicted-values.c64ac9', 'Predicted values', '予測値'), '11 16 10 18 17 13', {}]],
      ex: [[T('t.sales-forecast.77c5a0', 'Sales forecast', '売上予測'), { y: '12 15 9 20 17 11', p: '11 16 10 18 17 13' }], [T('t.perfect.241f20', 'Perfect', '完全'), { y: '1 2 3', p: '1 2 3' }], [T('t.worse-than-the-mean.e097f5', 'Worse than the mean', '平均より悪い'), { y: '5 6 7', p: '9 2 10' }]],
      hint: T('t.mae-mean-y-mse-mean-y-rmse.5f5f5d', 'MAE = mean |y − ŷ|; MSE = mean (y − ŷ)²; RMSE = √MSE (in the units of y, big errors weigh more); MAPE = mean |y − ŷ| ÷ |y|; R² = 1 − Σ(y − ŷ)² ÷ Σ(y − ȳ)² (1 is perfect, 0 is no better than the mean, below 0 worse).', 'MAE = |y − ŷ| の平均、MSE = (y − ŷ)² の平均、RMSE = √MSE（y と同じ単位で、大きな誤差を重く見る）、MAPE = |y − ŷ| ÷ |y| の平均、決定係数 R² = 1 − Σ(y − ŷ)² ÷ Σ(y − ȳ)²（1 なら完全、0 なら平均と同じ、負なら平均より悪い）。'),
      input: (v) => v.y + ' | ' + v.p,
      compute: async (v, ctx) => {
        const y = nums(v.y, T('t.actual.7bb2ee', 'Actual', '実際'), 100000), p = nums(v.p, T('t.predicted.a49225', 'Predicted', '予測'), 100000);
        if (!y.length || !p.length) return null;
        if (y.length !== p.length) throw SetErr('t.as-many-predicted-values-as.f012ea', 'As many predicted values as actual ones ({0} and {1})', '予測値を実際の値と同じ数にしてください（{0} と {1}）', y.length, p.length);
        const n = y.length, e = y.map((x, i) => x - p[i]), mae = e.reduce((s, x) => s + Math.abs(x), 0) / n, mse = e.reduce((s, x) => s + x * x, 0) / n, mean = y.reduce((s, x) => s + x, 0) / n;
        const sst = y.reduce((s, x) => s + (x - mean) ** 2, 0), sse = e.reduce((s, x) => s + x * x, 0), r2 = sst ? 1 - sse / sst : NaN, mape = y.every((x) => x !== 0) ? e.reduce((s, x, i) => s + Math.abs(x / y[i]), 0) / n : null;
        const rm = await eng('sqrt(' + mse + ')');
        if (ctx.stale()) return null;
        const rows = y.slice(0, 200).map((x, i) => [String(i + 1), S(x), S(p[i]), S(e[i]), S(e[i] * e[i])]);
        const lo = Math.min(...y, ...p), hi = Math.max(...y, ...p);
        return { ans: 'RMSE = ' + (rm ? show(rm.v, rm.approx) : S(Math.sqrt(mse))), sub: '(MAE = ' + S(mae) + ', R² = ' + (Number.isNaN(r2) ? '—' : S(r2, 6)) + ')', note: 'MSE = ' + S(mse) + (mape !== null ? ' · MAPE = ' + pc(mape) : ''),
          steps: [TF('t.errors-y.777287', 'Errors y − ŷ: {0}', '誤差 y − ŷ：{0}', e.slice(0, 12).map((x) => S(x)).join(LJ()) + (n > 12 ? ' …' : '')), TF('t.mse-rmse.533777', 'MSE = {0} ÷ {1} = {2}; RMSE = √{2} = {3}', 'MSE = {0} ÷ {1} = {2}、RMSE = √{2} = {3}', S(sse), n, S0(mse), S(Math.sqrt(mse))), TF('t.r-1.110e65', 'R² = 1 − {0} ÷ {1} = {2}', 'R² = 1 − {0} ÷ {1} = {2}', S(sse), S(sst), S(r2, 6))],
          blocks: [chart([{ pts: [[lo, lo], [hi, hi]], c: 5, dash: true }, { pts: y.slice(0, 2000).map((x, i) => [x, p[i]]), c: 2, marks: true, noline: true }], { pad: true, xl: T('t.actual.50f461', 'actual', '実際'), yl: T('t.predicted.29660b', 'predicted', '予測'), aria: T('t.actual-and-predicted.114712', 'Actual and predicted', '実際と予測') }), table(['#', 'y', 'ŷ', 'y − ŷ', '(y − ŷ)²'], rows)],
          answer: 'RMSE ' + S(Math.sqrt(mse)) + ', MAE ' + S(mae) + ', R² ' + S(r2, 6) };
      } },
    { k: 'scale', label: T('t.standardize-normalize.7679cb', 'Standardize, normalize', '標準化・正規化'),
      fields: [['x', T('t.values.b1564f', 'Values', '値'), '62 75 48 90 81 55', {}], ['sd', T('t.standard-deviation.fd746f', 'Standard deviation', '標準偏差'), 'pop', { pick: [['pop', T('t.population-n.d3d2a9', 'Population (÷ n)', '母集団（÷ n）')], ['smp', T('t.sample-n-1.411f91', 'Sample (÷ (n − 1))', '標本（÷ (n − 1)）')]] }]],
      ex: [[T('t.test-scores.d3108d', 'Test scores', 'テストの点'), { x: '62 75 48 90 81 55', sd: 'pop' }], [T('t.sizes.96de48', 'Sizes', 'サイズ'), { x: '1.2 3.4 2.2 5.0 0.8', sd: 'smp' }]],
      hint: T('t.standardization-z-x-mean.edcc50', 'Standardization z = (x − mean) ÷ σ: mean 0, standard deviation 1 (compares different units). Min-max normalization x′ = (x − min) ÷ (max − min): from 0 to 1. Use the same mean, σ, min and max for new data as for the training data.', '標準化 z = (x − 平均) ÷ σ：平均 0、標準偏差 1（単位の違う量を比べる）。正規化（min-max）x′ = (x − 最小) ÷ (最大 − 最小)：0〜1 に。新しいデータにも学習データと同じ平均・σ・最小・最大を使います。'),
      input: (v) => H.oneLine(v.x),
      compute: async (v) => {
        const x = nums(v.x, T('t.values.b1564f', 'Values', '値'), 100000);
        if (x.length < 2) return null;
        const n = x.length, m = x.reduce((s, a) => s + a, 0) / n, ss = x.reduce((s, a) => s + (a - m) ** 2, 0), sd = Math.sqrt(ss / (v.sd === 'smp' ? n - 1 : n)), mn = Math.min(...x), mx = Math.max(...x);
        if (!sd) throw SetErr('t.all-the-values-are-the-same.a86508', 'All the values are the same', '値がすべて同じです');
        const rows = x.slice(0, 500).map((a, i) => [String(i + 1), S(a), S((a - m) / sd, 6), mx > mn ? S((a - mn) / (mx - mn), 6) : '—']);
        return { ans: TF('t.mean.d62e54', 'Mean {0}, σ {1}', '平均 {0}、σ {1}', S(m), S(sd)), sub: TF('t.min-max.c89761', '(min {0}, max {1})', '（最小 {0}、最大 {1}）', S(mn), S(mx)), steps: [TF('t.z-of.a52598', 'z of {0} = ({0} − {1}) ÷ {2} = {3}', '{0} の z = ({0} − {1}) ÷ {2} = {3}', S(x[0]), S(m), S(sd), S((x[0] - m) / sd, 6)), TF('t.x-of.7dce95', 'x′ of {0} = ({0} − {1}) ÷ ({2} − {1}) = {3}', '{0} の x′ = ({0} − {1}) ÷ ({2} − {1}) = {3}', S(x[0]), S(mn), S(mx), S((x[0] - mn) / (mx - mn), 6))],
          blocks: [table(['#', 'x', 'z', T('t.min-max.a53196', 'min-max', 'min-max')], rows)], answer: TF('t.mean.d62e54', 'Mean {0}, σ {1}', '平均 {0}、σ {1}', S(m), S(sd)), table: { head: ['#', 'x', 'z', 'min-max'], rows, title: T('t.standardize-normalize.7679cb', 'Standardize, normalize', '標準化・正規化') } };
      } },
    { k: 'km', label: 'k-means',
      fields: [['p', T('t.points-x-y-one-a-line.af2809', 'Points x y, one a line', '点 x y（1 行に 1 つ）'), '1 2\n1.5 1.8\n5 8\n8 8\n1 0.6\n9 11\n8 2\n10 2\n9 3', { multi: true, rows: 5 }], ['k', 'k', '3', { mode: 'numeric' }], ['c', T('t.first-centres-x-y-x-y-empty.764027', 'First centres (x y; x y …; empty: the farthest points)', '最初の中心（x y; x y …、空なら互いに遠い点）'), '', {}]],
      ex: [[T('t.nine-points.2f09d5', 'Nine points', '9 点'), { p: '1 2\n1.5 1.8\n5 8\n8 8\n1 0.6\n9 11\n8 2\n10 2\n9 3', k: '3', c: '' }], [T('t.centres-given.9f2252', 'Centres given', '中心を指定'), { p: '2 3\n3 3\n2 4\n8 7\n9 8\n8 9', k: '2', c: '2 3; 3 3' }]],
      hint: T('t.1-put-each-point-to-its.afe3f9', '1. Put each point to its nearest centre. 2. Move each centre to the mean of its points. Repeat until nothing changes. The total squared distance (SSE) never grows; the result depends on the first centres (empty: the first point, then each time the point farthest from those chosen).', '1. 各点をいちばん近い中心のクラスタに入れる。2. 各中心をそのクラスタの点の平均に動かす。変わらなくなるまで繰り返します。距離の 2 乗の合計（SSE）は増えません。結果は最初の中心によって変わります（空なら最初の点、次からは選んだ中心からいちばん遠い点）。'),
      input: (v) => 'k = ' + v.k + '; ' + H.oneLine(v.p).slice(0, 60),
      compute: async (v) => {
        const P = H.lines(v.p, 5000).map((l, i) => { const a = H.numList(l, T('t.point.f79a28', 'Point', '点'), 2); if (a.length !== 2) throw SetErr('t.line-x-and-y.026c8d', 'Line {0}: x and y', '{0} 行目：x と y', i + 1); return a; });
        if (!P.length) return null;
        const k = Number(numIn(v.k, 'k', { int: true, min: 1, max: 10 }));
        if (k > P.length) throw SetErr('t.k-must-not-be-more-than-the.072368', 'k must not be more than the points ({0})', 'k は点の数（{0}）以下です', P.length);
        const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
        // the first centres: given, or the first point and then each time the point farthest from the centres so far
        let C;
        if (opt(v.c)) C = String(v.c).split(';').map((s) => H.numList(s, T('t.centre.16e544', 'Centre', '中心'), 2));
        else { C = [P[0].slice()]; while (C.length < k) { let b = 0, bd = -1; P.forEach((p, i) => { const d = Math.min(...C.map((c) => d2(p, c))); if (d > bd) { bd = d; b = i; } }); C.push(P[b].slice()); } }
        if (C.length !== k || C.some((c) => c.length !== 2)) throw SetErr('t.centres-of-x-y.8fd5e7', '{0} centres of x y', 'x y の中心を {0} 個', k);
        let lab = [], it = 0; const hist = [];
        for (; it < 100; it++) {
          const nl = P.map((p) => { let b = 0; for (let j = 1; j < k; j++) if (d2(p, C[j]) < d2(p, C[b])) b = j; return b; });
          const sse = P.reduce((s, p, i) => s + d2(p, C[nl[i]]), 0);
          hist.push([it + 1, C.map((c) => '(' + S0(c[0], 4) + LJ() + S0(c[1], 4) + ')').join(' '), S(sse)]);
          if (nl.every((x, i) => x === lab[i])) break;
          lab = nl;
          C = C.map((c, j) => { const m = P.filter((p, i) => lab[i] === j); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] : c; });
        }
        const sse = P.reduce((s, p, i) => s + d2(p, C[lab[i]]), 0);
        const ok = P.every((p, i) => C.every((c) => d2(p, c) >= d2(p, C[lab[i]]) - 1e-12));
        return { ans: TF('t.clusters-sse.65bdd0', '{0} clusters, SSE {1}', 'クラスタ {0} 個、SSE {1}', k, S(sse)), sub: TF('t.settled-after-rounds.456dd8', '(settled after {0} rounds)', '（{0} 回で収束）', hist.length), note: (ok ? T('t.each-point-is-nearest-to-its.14f547', 'Each point is nearest to its own centre', '各点は自分の中心にいちばん近いことを確かめました') : 'CHECK FAILED') + ' · ' + C.map((c, j) => TF('t.cluster-points.1bcc89', 'cluster {0}: ({1}) {2} points', 'クラスタ {0}：({1}) {2} 点', j + 1, S0(c[0], 5) + LJ() + S0(c[1], 5), lab.filter((x) => x === j).length)).join(' · '),
          blocks: [chart([{ pts: P, marks: true, noline: true, cls: lab }, { pts: C, marks: true, noline: true, cls: C.map((z, j) => j), big: true, r: 7 }], { pad: true, aria: 'k-means' }), table([T('t.round.ec7b59', 'Round', '回'), T('t.centres.db9272', 'Centres', '中心'), 'SSE'], hist)],
          answer: 'k-means k = ' + k + ': ' + C.map((c) => '(' + S0(c[0], 5) + LJ() + S0(c[1], 5) + ')').join(' ') + ', SSE ' + S(sse) };
      } },
    { k: 'gd', label: T('t.gradient-descent.618300', 'Gradient descent', '勾配降下法'),
      fields: [['f', 'f(x)', '(x − 3)^2', { signs: [['^', '^'], ['( )', T('t.brackets.19ab36', 'Brackets', 'かっこ')], ['x', 'x']] }], ['x0', T('t.start-x.05331b', 'Start x₀', '初期値 x₀'), '0', {}], ['eta', T('t.learning-rate.92bc06', 'Learning rate η', '学習率 η'), '0.1', {}], ['n', T('t.steps.cdde4f', 'Steps', 'ステップ数'), '20', { mode: 'numeric' }]],
      ex: [[T('t.a-parabola.44b7a3', 'A parabola', '放物線'), { f: '(x − 3)^2', x0: '0', eta: '0.1', n: '20' }], [T('t.too-large.9881fe', 'Too large η', 'η が大きすぎる'), { f: '(x − 3)^2', x0: '0', eta: '1.1', n: '10' }], [T('t.two-valleys.6a13ca', 'Two valleys', '谷が 2 つ'), { f: 'x^4 − 3x^2 + x', x0: '2', eta: '0.05', n: '30' }]],
      hint: T('t.x-x-f-x-a-step-downhill.f2558e', 'xₙ₊₁ = xₙ − η·f′(xₙ): a step downhill against the slope. A small η is slow; a large one overshoots and can diverge (for (x − 3)², η > 1). It finds a nearby minimum, not always the lowest one. The derivative is worked out by the engine.', 'xₙ₊₁ = xₙ − η・f′(xₙ)：傾きと逆向きに坂を下ります。η が小さいと遅く、大きいと行き過ぎて発散することがあります（(x − 3)² なら η > 1）。近くの極小値を見つけるもので、いつも最小値とは限りません。導関数はエンジンで求めます。'),
      input: (v) => 'f = ' + v.f + ', x0 = ' + v.x0 + ', η = ' + v.eta,
      compute: async (v, ctx) => {
        if (!opt(v.f) || !opt(v.x0) || !opt(v.eta)) return null;
        const f = fxParse(v.f), x0 = Number(numIn(v.x0, 'x₀')), eta = Number(numIn(v.eta, 'η', { min: 0 })), n = Number(numIn(v.n || '20', T('t.steps.cdde4f', 'Steps', 'ステップ数'), { int: true, min: 1, max: 1000 }));
        const src = A.toInternal(String(v.f)).replace(/[−–]/g, '-').replace(/[×·]/g, '*');
        const dr = await A.Bridge.send('calc', { expr: 'diff(' + src + ';x)', opts: Object.assign(A.engineOpts(), { approx: 'exact', base: 10, units: 'none' }), timeout: 3000 });
        if (ctx.stale()) return null;
        let df = null, dText = '';
        if (dr && dr.ok && dr.result && !(dr.messages || []).some((m) => m.type === 'error')) { dText = dr.result; try { df = fxParse(A.toInternal(dText)); } catch (e) { df = null; } }
        const numD = (x) => { const h = 1e-6 * Math.max(1, Math.abs(x)); return (f(x + h) - f(x - h)) / (2 * h); };
        const D = df || numD;
        let x = x0; const rows = [], path = [[x, f(x)]]; let div = false;
        for (let k = 0; k < n; k++) {
          const g = D(x), nx = x - eta * g;
          if (k < 60) rows.push([String(k), SN(x), SN(f(x)), SN(g), SN(nx)]);
          x = nx; path.push([x, f(x)]);
          if (!Number.isFinite(x) || Math.abs(x) > 1e9) { div = true; break; }
        }
        // growing steps and a growing f: it diverges
        if (!div && path.length > 3) { const L = path.length; if (path[L - 1][1] > path[0][1] && Math.abs(path[L - 1][0] - path[L - 2][0]) > Math.abs(path[1][0] - path[0][0])) div = true; }
        const xs = path.map((p) => p[0]).filter(Number.isFinite), lo = Math.min(...xs, x0) - 1, hi = Math.max(...xs, x0) + 1, curve = [];
        for (let i = 0; i <= 80; i++) { const t = lo + (hi - lo) * i / 80, y = f(t); if (Number.isFinite(y)) curve.push([t, y]); }
        const ys = curve.map((p) => p[1]);
        const steps = [TF('t.f-x.a3b720', 'f′(x) = {0}', 'f′(x) = {0}', dText || T('t.by-a-small-difference.a4569e', '(by a small difference)', '（小さな差で）')), TF('t.x.371510', 'x₁ = {0} − {1} × {2} = {3}', 'x₁ = {0} − {1} × {2} = {3}', SN(x0), SN(eta), SP(D(x0)), SN(x0 - eta * D(x0)))];
        return { ans: div ? T('t.diverges.6846bc', 'Diverges', '発散') : 'x ≈ ' + SN(x).replace(/^≈ /, ''), sub: div ? TF('t.is-too-large.62cf50', '(η = {0} is too large)', '（η = {0} は大きすぎる）', S(eta)) : TF('t.f-x-after-steps.97391b', '(f(x) ≈ {0} after {1} steps)', '（{1} ステップ後 f(x) ≈ {0}）', SN(f(x)).replace(/^≈ /, ''), path.length - 1), note: !div ? TF('t.slope-there-f.29edf1', 'Slope there f′ = {0}', 'そこでの傾き f′ = {0}', S(D(x), 4)) : '', steps,
          blocks: [chart([{ pts: curve, c: 2 }, { pts: path.filter((p) => Number.isFinite(p[1]) && p[0] >= lo && p[0] <= hi).slice(0, 200), c: 6, marks: true }], { y0: Math.min(...ys), y1: Math.min(Math.max(...ys), Math.min(...ys) + 4 * (Math.max(...path.slice(0, 3).map((p) => p[1]).filter(Number.isFinite)) - Math.min(...ys) + 1)), xl: 'x', yl: 'f(x)', aria: T('t.the-steps-on-f.b7b5d9', 'The steps on f', 'f の上のステップ') }),
            table(['n', 'xₙ', 'f(xₙ)', 'f′(xₙ)', 'xₙ₊₁'], rows)], answer: T('t.gradient-descent.618300', 'Gradient descent', '勾配降下法') + ': ' + (div ? T('t.diverges.6846bc', 'Diverges', '発散') : 'x ≈ ' + SN(x).replace(/^≈ /, '')) };
      } },
    { k: 'perc', label: T('t.perceptron.e3618f', 'Perceptron', 'パーセプトロン'),
      fields: [['d', T('t.data-x-x-and-the-class-1-or.30799e', 'Data: x₁ x₂ and the class (1 or 0) a line', 'データ：1 行に x₁ x₂ とクラス（1 か 0）'), '0 0 0\n0 1 0\n1 0 0\n1 1 1', { multi: true, rows: 4 }], ['eta', T('t.learning-rate.92bc06', 'Learning rate η', '学習率 η'), '0.5', {}], ['w', T('t.first-weights-w-w-b.48eb44', 'First weights w₁ w₂ b', '最初の重み w₁ w₂ b'), '0 0 0', {}]],
      ex: [['AND', { d: '0 0 0\n0 1 0\n1 0 0\n1 1 1', eta: '0.5', w: '0 0 0' }], ['OR', { d: '0 0 0\n0 1 1\n1 0 1\n1 1 1', eta: '0.5', w: '0 0 0' }], [T('t.xor-fails.2c92eb', 'XOR (fails)', 'XOR（失敗）'), { d: '0 0 0\n0 1 1\n1 0 1\n1 1 0', eta: '0.5', w: '0 0 0' }], [T('t.points.4b2a6a', 'Points', '点'), { d: '1 3 1\n2 4 1\n3 3 1\n4 1 0\n5 2 0\n6 1 0', eta: '0.1', w: '0 0 0' }]],
      hint: T('t.output-1-when-w-x-w-x-b-0.389f08', 'Output ŷ = 1 when w₁x₁ + w₂x₂ + b > 0, else 0. For each wrong answer: w ← w + η(y − ŷ)x, b ← b + η(y − ŷ). Repeat the data until a round has no error. It always ends when a straight line can separate the two classes (AND, OR), never for XOR.', '出力 ŷ は w₁x₁ + w₂x₂ + b > 0 なら 1、そうでなければ 0。間違えるたびに w ← w + η(y − ŷ)x、b ← b + η(y − ŷ)。誤りのない回が来るまでデータを繰り返します。2 つのクラスを直線で分けられるとき（AND、OR）は必ず終わり、XOR では終わりません。'),
      input: (v) => H.oneLine(v.d),
      compute: async (v) => {
        const D = H.lines(v.d, 500).map((l, i) => { const a = H.numList(l, T('t.data.e5e429', 'Data', 'データ'), 3); if (a.length !== 3) throw SetErr('t.line-x-x-and-the-class.502868', 'Line {0}: x₁ x₂ and the class', '{0} 行目：x₁ x₂ とクラス', i + 1); const y = a[2] === -1 ? 0 : a[2]; if (y !== 0 && y !== 1) throw SetErr('t.line-the-class-is-1-or-0.59dbce', 'Line {0}: the class is 1 or 0', '{0} 行目：クラスは 1 か 0 です', i + 1); return [a[0], a[1], y]; });
        if (!D.length) return null;
        const eta = Number(numIn(v.eta, 'η', { min: 0 }));
        let w = opt(v.w) ? H.numList(v.w, T('t.weights.c4f103', 'Weights', '重み'), 3) : [0, 0, 0];
        if (w.length !== 3) throw SetErr('t.three-numbers-w-w-b.1c6dd1', 'Three numbers: w₁ w₂ b', 'w₁ w₂ b の 3 つの数です');
        w = w.slice();
        const rows = [], MAXE = 50; let ep = 0, done = false;
        const out = (p) => (w[0] * p[0] + w[1] * p[1] + w[2] > 1e-12 ? 1 : 0);
        for (; ep < MAXE && !done; ep++) {
          let err = 0;
          D.forEach((p, i) => { const yh = out(p), d = p[2] - yh; if (d) { err++; w = [w[0] + eta * d * p[0], w[1] + eta * d * p[1], w[2] + eta * d]; } if (rows.length < 120) rows.push({ cells: [String(ep + 1), String(i + 1), S(p[0]) + LJ() + S(p[1]), String(p[2]), String(yh), d ? w.map((x) => S0(x, 6)).join(LJ()) : '—'], cls: d ? 'it-ml-upd' : '' }); });
          if (!err) done = true;
        }
        const ok = D.every((p) => out(p) === p[2]);
        // the points and the line w₁x + w₂y + b = 0
        const xs = D.map((p) => p[0]), ys = D.map((p) => p[1]), x0 = Math.min(...xs) - 0.5, x1 = Math.max(...xs) + 0.5, ya = Math.min(...ys) - 0.5, yb = Math.max(...ys) + 0.5;
        const line = [];
        if (Math.abs(w[1]) > 1e-12) { for (const x of [x0, x1]) line.push([x, -(w[0] * x + w[2]) / w[1]]); } else if (Math.abs(w[0]) > 1e-12) { const x = -w[2] / w[0]; line.push([x, ya], [x, yb]); }
        return { ans: done ? TF('t.learned-in-rounds-w-w-b.eb82a3', 'Learned in {0} rounds: w₁ = {1}, w₂ = {2}, b = {3}', '{0} 回で学習：w₁ = {1}、w₂ = {2}、b = {3}', ep, S0(w[0], 6), S0(w[1], 6), S0(w[2], 6)) : TF('t.not-learned-in-rounds.b8e8d4', 'Not learned in {0} rounds', '{0} 回で学習できません', MAXE), sub: done ? '' : T('t.no-straight-line-separates.af6df9', '(no straight line separates the classes)', '（クラスを分ける直線がない）'),
          note: done ? (ok ? T('t.every-point-is-now-on-its.e5414d', 'Every point is now on its side of the line', 'すべての点が直線の正しい側にあることを確かめました') : 'CHECK FAILED') : '',
          blocks: [chart([{ pts: D.map((p) => [p[0], p[1]]), marks: true, noline: true, cls: D.map((p) => p[2]), r: 5 }].concat(line.length ? [{ pts: line, c: 6 }] : []), { x0, x1, y0: ya, y1: yb, aria: T('t.points-and-the-line.648d71', 'Points and the line', '点と直線') }),
            table([T('t.round.ec7b59', 'Round', '回'), '#', 'x', 'y', 'ŷ', T('t.new-w-w-b.8755a6', 'New w₁ w₂ b', '新しい w₁ w₂ b')], rows)], answer: T('t.perceptron.e3618f', 'Perceptron', 'パーセプトロン') + ': ' + (done ? 'w₁ w₂ b = (' + w.map((x) => S0(x, 6)).join(LJ()) + ')' : TF('t.not-learned-in-rounds.b8e8d4', 'Not learned in {0} rounds', '{0} 回で学習できません', MAXE)) };
      } },
    { k: 'cv', label: T('t.cross-validation.bf2b60', 'Cross-validation', '交差検証'),
      fields: [['n', T('t.samples.0fb594', 'Samples', 'データ数'), '100', { mode: 'numeric' }], ['k', T('t.folds-k.243bf0', 'Folds k', '分割数 k'), '5', { mode: 'numeric' }], ['s', T('t.score-of-each-fold-optional.8abcc7', 'Score of each fold (optional)', '各回のスコア（なくてもよい）'), '0.82 0.79 0.85 0.80 0.84', {}]],
      ex: [['5-fold', { n: '100', k: '5', s: '0.82 0.79 0.85 0.80 0.84' }], [T('t.uneven-103-in-4.fca908', 'Uneven (103 in 4)', '割り切れない（103 を 4 つ）'), { n: '103', k: '4', s: '' }], [T('t.leave-one-out.21b52a', 'Leave-one-out', '1 つ抜き'), { n: '8', k: '8', s: '' }]],
      hint: T('t.the-data-is-cut-into-k-parts.e489d6', 'The data is cut into k parts; each part is the test data once and the training data k − 1 times. The k scores give the mean and their spread: an estimate of how the model does on data it has not seen. k = n is leave-one-out.', 'データを k 個に分け、それぞれを 1 回ずつテストデータ、残りの k − 1 個を学習データにします。k 個のスコアの平均とばらつきで、まだ見ていないデータでの性能を見積もります。k = n なら 1 つ抜き（leave-one-out）。'),
      input: (v) => 'n = ' + v.n + ', k = ' + v.k,
      compute: async (v) => {
        if (!opt(v.n) || !opt(v.k)) return null;
        const n = Number(numIn(v.n, T('t.samples.0fb594', 'Samples', 'データ数'), { int: true, min: 2, max: 1e9 })), k = Number(numIn(v.k, 'k', { int: true, min: 2, max: Math.min(n, 50) }));
        const sz = Array.from({ length: k }, (z, i) => Math.floor(n / k) + (i < n % k ? 1 : 0));
        const W = 300, rowH = 18, Hh = k * rowH + 24, s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-cv', role: 'img', 'aria-label': T('t.folds.2d8b81', 'Folds', '分割') });
        let acc = 0; const L = 54, span = W - L - 6;
        for (let i = 0; i < k; i++) { s.append(svg('text', { x: 2, y: 16 + i * rowH + 12, class: 'it-ch-t' }, TF('t.round.e0e5b2', 'Round {0}', '{0} 回目', i + 1))); let x = 0; for (let j = 0; j < k; j++) { const w = sz[j] / n * span; s.append(svg('rect', { x: L + x, y: 16 + i * rowH, width: Math.max(1, w - 1), height: rowH - 4, class: 'it-cv-c' + (i === j ? ' test' : '') })); x += w; } }
        s.append(svg('text', { x: L, y: 11, class: 'it-ch-t' }, T('t.test.a94a8f', 'test', 'テスト') + ' ■  ' + T('t.training.0a2b98', 'training', '学習') + ' □'));
        void acc;
        const notes = [TF('t.test-training-each-round.3ecb37', 'Test {0}, training {1} each round', '毎回 テスト {0}、学習 {1}', Array.from(new Set(sz)).join(' / '), Array.from(new Set(sz.map((x) => n - x))).join(' / '))];
        let ans = TF('t.folds-of.c08806', '{0} folds of {1}', '{1} 件を {0} 分割', k, Array.from(new Set(sz)).join(' / ')), answer = ans;
        if (opt(v.s)) {
          const sc = nums(v.s, T('t.scores.126cb9', 'Scores', 'スコア'), 50);
          if (sc.length !== k) throw SetErr('t.scores-are-needed.5eb28e', '{0} scores are needed', 'スコアは {0} 個です', k);
          const m = sc.reduce((a, b) => a + b, 0) / k, sd = Math.sqrt(sc.reduce((a, b) => a + (b - m) ** 2, 0) / (k - 1));
          ans = TF('t.mean-score.c404fa', 'Mean score {0} ± {1}', '平均スコア {0} ± {1}', S(m), S(sd, 4)); answer = ans;
          notes.push(T('t.the-sample-standard.ba6af6', '± the sample standard deviation of the k scores', '± は k 個のスコアの標本標準偏差'));
        }
        return { ans, note: notes.join(' · '), blocks: [el('div', { class: 'it-tw' }, s)], answer };
      } },
    { k: 'act', label: T('t.activations-softmax.f71513', 'Activations, softmax', '活性化関数・ソフトマックス'),
      fields: [['x', T('t.values-logits.bfbcba', 'Values (logits)', '値（ロジット）'), '2.0 1.0 0.1', {}], ['t', T('t.temperature-t.8ad65f', 'Temperature T', '温度 T'), '0.5', {}]],
      ex: [[T('t.three-logits-t-0-5.a85c4a', 'Three logits, T = 0.5', 'ロジット 3 つ、T = 0.5'), { x: '2.0 1.0 0.1', t: '0.5' }], ['T = 1', { x: '2.0 1.0 0.1', t: '1' }], [T('t.hot-t-5.13b5b1', 'Hot T = 5', '高温 T = 5'), { x: '2.0 1.0 0.1', t: '5' }], [T('t.negatives.0a60e2', 'Negatives', '負の値'), { x: '-3 -1 0 1 3', t: '1' }]],
      hint: T('t.sigmoid-1-1-e-x-gives-0-to-1.6bf24b', 'Sigmoid 1 ÷ (1 + e^(−x)) gives 0 to 1; tanh gives −1 to 1; ReLU max(0, x). Softmax pᵢ = e^(xᵢ/T) ÷ Σ e^(xⱼ/T) turns values into probabilities adding up to 1. The temperature T: small makes the largest win (sharper), large makes them even (flatter) — as in the setting of language models.', 'シグモイド 1 ÷ (1 + e^(−x)) は 0〜1、tanh は −1〜1、ReLU は max(0, x)。ソフトマックス pᵢ = e^(xᵢ/T) ÷ Σ e^(xⱼ/T) は合計 1 の確率に変えます。温度 T：小さいと最大のものが勝ち（鋭く）、大きいと均等に（平らに）なります（言語モデルの設定と同じ）。'),
      input: (v) => v.x + ', T = ' + v.t,
      compute: async (v, ctx) => {
        const x = nums(v.x, T('t.values.b1564f', 'Values', '値'), 50);
        if (!x.length) return null;
        const t = opt(v.t) ? Number(numIn(v.t, 'T', { min: 1e-6 })) : 1;
        const sm = (T0) => { const m = Math.max(...x.map((a) => a / T0)), e = x.map((a) => Math.exp(a / T0 - m)), s = e.reduce((p, q) => p + q, 0); return e.map((q) => q / s); };
        const p1 = sm(1), pt = sm(t);
        const chk = await eng('exp(' + x[0] + '/' + t + ')/(' + x.map((a) => 'exp(' + a + '/' + t + ')').join('+') + ')');
        if (ctx.stale()) return null;
        const rows = x.map((a, i) => [S(a), S(1 / (1 + Math.exp(-a)), 6), S(Math.tanh(a), 6), S(Math.max(0, a)), S(p1[i], 6), S(pt[i], 6)]);
        const top = pt.indexOf(Math.max(...pt));
        const W = 300, bw = Math.min(40, (W - 40) / x.length / 2.2), Hh = 140, s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': 'softmax' });
        x.forEach((a, i) => { const cx = 30 + (i + 0.5) * (W - 40) / x.length; s.append(svg('rect', { x: cx - bw - 1, y: 120 - p1[i] * 100, width: bw, height: p1[i] * 100, class: 'it-ml-b1' }), svg('rect', { x: cx + 1, y: 120 - pt[i] * 100, width: bw, height: pt[i] * 100, class: 'it-ml-b2' }), svg('text', { x: cx, y: 134, 'text-anchor': 'middle', class: 'it-ch-t' }, S0(a, 3))); });
        s.append(svg('text', { x: 30, y: 12, class: 'it-ch-t' }, '■ T = 1   ■ T = ' + S0(t, 4)));
        return { ans: TF('t.softmax-at-t.d6774d', 'softmax at T = {0}: {1}', 'T = {0} のソフトマックス：{1}', S(t), pt.map((q) => S0(q, 4)).join(LJ())), sub: TF('t.the-largest-with.d09900', '(the largest: {0} with {1})', '（最大：{0} で {1}）', S(x[top]), pc(pt[top], 4)),
          note: chk ? (Math.abs(Number(chk.v) - pt[0]) < 1e-9 ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : 'CHECK FAILED') : '',
          steps: [TF('t.e-x-t.fa0046', 'Σ e^(xⱼ/T) = {0}', 'Σ e^(xⱼ/T) = {0}', x.map((a) => 'e^(' + S0(a, 4) + '/' + S0(t, 4) + ')').join(' + ')), TF('t.p-e.5f03af', 'p₁ = e^({0}/{1}) ÷ Σ = {2}', 'p₁ = e^({0}/{1}) ÷ Σ = {2}', S0(x[0], 4), S0(t, 4), S(pt[0], 6))],
          blocks: [el('div', { class: 'it-tw' }, s), table(['x', T('t.sigmoid.e8e7e7', 'sigmoid', 'シグモイド'), 'tanh', 'ReLU', 'softmax T = 1', 'softmax T = ' + S0(t, 4)], rows)], answer: 'softmax(T=' + S0(t, 4) + ') = ' + pt.map((q) => S0(q, 6)).join(LJ()) };
      } },
    { k: 'imp', label: T('t.entropy-gini.ab7e04', 'Entropy, Gini', 'エントロピー・ジニ'),
      fields: [['p', T('t.counts-of-each-class-in-the.2827e2', 'Counts of each class in the node', 'ノードの各クラスの件数'), '9 5', {}], ['c', T('t.after-a-split-the-counts-of.92cc45', 'After a split: the counts of each child, one a line', '分割後：各子ノードの件数（1 行に 1 つ）'), '6 1\n3 4', { multi: true, rows: 3 }]],
      ex: [[T('t.a-split.23107a', 'A split', '分割'), { p: '9 5', c: '6 1\n3 4' }], [T('t.pure-children.fba812', 'Pure children', '純粋な子'), { p: '4 4', c: '4 0\n0 4' }], [T('t.three-classes.e9c7a0', 'Three classes', '3 クラス'), { p: '10 6 4', c: '8 1 1\n2 5 3' }]],
      hint: T('t.entropy-h-p-log-p-0-when.52bd69', 'Entropy H = −Σ pᵢ log₂ pᵢ (0 when pure, 1 for two equal classes); Gini G = 1 − Σ pᵢ². A split is worth what it lowers: information gain = H(parent) − Σ (nⱼ/n) H(childⱼ), the same for Gini. A decision tree picks the split with the largest gain.', 'エントロピー H = −Σ pᵢ log₂ pᵢ（純粋なら 0、2 クラスが半々なら 1）、ジニ不純度 G = 1 − Σ pᵢ²。分割の価値は下げた量です：情報利得 = H(親) − Σ (nⱼ/n) H(子ⱼ)、ジニも同じ。決定木は利得がいちばん大きい分割を選びます。'),
      input: (v) => v.p + ' → ' + H.oneLine(v.c),
      compute: async (v, ctx) => {
        const p = nums(v.p, T('t.counts.35ecb6', 'Counts', '件数'), 20);
        if (!p.length) return null;
        if (p.some((x) => !(Number.isInteger(x) && x >= 0))) throw SetErr('t.the-counts-must-be-whole.2efd1a', 'The counts must be whole numbers 0 or more', '件数は 0 以上の整数です');
        const Hn = (c) => { const n = c.reduce((a, b) => a + b, 0); return n ? -c.reduce((s, x) => s + (x ? x / n * Math.log2(x / n) : 0), 0) : 0; };
        const Gn = (c) => { const n = c.reduce((a, b) => a + b, 0); return n ? 1 - c.reduce((s, x) => s + (x / n) ** 2, 0) : 0; };
        const n = p.reduce((a, b) => a + b, 0);
        if (!n) throw SetErr('t.all-the-counts-are-0.37e8b4', 'All the counts are 0', '件数がすべて 0 です');
        const steps = [TF('t.h.6f1e2e', 'H = {0} = {1}', 'H = {0} = {1}', p.map((x) => '−(' + x + '/' + n + ')log₂(' + x + '/' + n + ')').join(' '), S(Hn(p), 6)), TF('t.g-1.07d72d', 'G = 1 − ({0}) = {1}', 'G = 1 − ({0}) = {1}', p.map((x) => '(' + x + '/' + n + ')²').join(' + '), S(Gn(p), 6))];
        const chk = await eng('-(' + p.filter((x) => x).map((x) => '(' + x + '/' + n + ')*log2(' + x + '/' + n + ')').join('+') + ')');
        if (ctx.stale()) return null;
        const notes = [chk ? (Math.abs(Number(chk.v) - Hn(p)) < 1e-9 ? T('t.checked-by-the-engine.7c0f60', 'Checked by the engine', 'エンジンで確かめました') : 'CHECK FAILED') : ''];
        const rows = [[T('t.parent.23d692', 'Parent', '親'), p.join(' '), String(n), S(Hn(p), 6), S(Gn(p), 6)]];
        let ans = TF('t.entropy-gini.295bbd', 'Entropy {0}, Gini {1}', 'エントロピー {0}、ジニ {1}', S(Hn(p), 6), S(Gn(p), 6)), answer = ans;
        if (opt(v.c)) {
          const C = H.lines(v.c, 10).map((l) => nums(l, T('t.counts.35ecb6', 'Counts', '件数'), 20));
          if (C.some((c) => c.length !== p.length)) throw SetErr('t.each-child-needs-counts.28dd45', 'Each child needs {0} counts', '各子ノードの件数は {0} 個です', p.length);
          const sum = p.map((z, i) => C.reduce((s, c) => s + c[i], 0));
          if (sum.some((x, i) => x !== p[i])) throw SetErr('t.the-children-add-up-to-not.499f68', 'The children add up to {0}, not {1}', '子ノードの合計が {0} で、{1} になりません', sum.join(' '), p.join(' '));
          let wh = 0, wg = 0;
          C.forEach((c, j) => { const m = c.reduce((a, b) => a + b, 0); wh += m / n * Hn(c); wg += m / n * Gn(c); rows.push([TF('t.child.829397', 'Child {0}', '子 {0}', j + 1), c.join(' '), String(m), S(Hn(c), 6), S(Gn(c), 6)]); });
          steps.push(TF('t.after-the-split.7a4f99', 'After the split: {0} = {1}', '分割後：{0} = {1}', C.map((c) => { const m = c.reduce((a, b) => a + b, 0); return '(' + m + '/' + n + ')×' + S0(Hn(c), 4); }).join(' + '), S(wh, 6)), TF('t.information-gain.5176a6', 'Information gain = {0} − {1} = {2}', '情報利得 = {0} − {1} = {2}', S(Hn(p), 6), S(wh, 6), S(Hn(p) - wh, 6)));
          ans = TF('t.information-gain.5922cc', 'Information gain {0}', '情報利得 {0}', S(Hn(p) - wh, 6)); answer = ans + ', Gini ' + S(Gn(p) - wg, 6);
          notes.push(TF('t.gini-lowered-by.a9dec9', 'Gini lowered by {0} ({1} → {2})', 'ジニの減少 {0}（{1} → {2}）', S(Gn(p) - wg, 6), S(Gn(p), 6), S(wg, 6)));
        }
        return { ans, note: notes.filter(Boolean).join(' · '), steps, blocks: [table(['', T('t.counts.35ecb6', 'Counts', '件数'), 'n', T('t.entropy.4608f7', 'Entropy', 'エントロピー'), T('t.gini.4dd1fa', 'Gini', 'ジニ')], rows)], answer };
      } }
  ];
  Q.add('ml', (arg) => H.modeTool('ml', T('t.ai-and-machine-learning.1743b5', 'AI and machine learning', 'AI・機械学習'), MODES(), arg));
})();
