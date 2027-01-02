  // the names of the calculations of the tools of group 3 as their tools show them (the same words: the same translations)
  const IT_MODE_NAMES = {
    'algo.big': () => tr('t.o-and-time.e88a54', 'O( ) and time', '計算量と時間'),
    'algo.trace': () => tr('t.pseudo-language-trace-fe.5cab70', 'Pseudo-language trace (FE)', '擬似言語のトレース'),
    'mgmt.game2': () => tr('t.two-player-games-non-zero.139c48', 'Two-player games (non-zero-sum)', '2 人ゲーム（非ゼロ和）'),
    'algo.bst': () => tr('t.binary-search-tree.a88a9c', 'Binary search tree', '2 分探索木'),
    'algo.hash': () => tr('t.hashing.53e49a', 'Hashing', 'ハッシュ'),
    'algo.heap': () => tr('t.heap.977169', 'Heap', 'ヒープ'),
    'algo.knap': () => tr('t.knapsack-dp.b92046', 'Knapsack (DP)', 'ナップサック（DP）'),
    'algo.mst': () => tr('t.minimum-spanning-tree.c0342f', 'Minimum spanning tree', '最小全域木'),
    'algo.search': () => tr('t.searching.98cc36', 'Searching', '探索'),
    'algo.sort': () => tr('t.sorting.378e9e', 'Sorting', '整列（ソート）'),
    'circuit.adder': () => tr('t.adders.c41f09', 'Adders', '加算器'),
    'circuit.ff': () => tr('t.flip-flops.0316ed', 'Flip-flops', 'フリップフロップ'),
    'circuit.gates': () => tr('t.gates.c63ff6', 'Gates', 'ゲート'),
    'circuit.pred': () => tr('t.and.bb6396', '∀ and ∃', '∀ と ∃（述語論理）'),
    'coding.cd': () => tr('t.check-digits.1e230f', 'Check digits', 'チェックディジット'),
    'coding.crc': () => 'CRC',
    'coding.ham': () => tr('t.hamming-7-4.002e17', 'Hamming (7,4)', 'ハミング符号 (7,4)'),
    'coding.huff': () => tr('t.huffman-code.ee3a2d', 'Huffman code', 'ハフマン符号'),
    'coding.info': () => tr('t.information-and-entropy.c092ce', 'Information and entropy', '情報量とエントロピー'),
    'coding.parity': () => tr('t.parity.73fe3c', 'Parity', 'パリティ'),
    'emb.adc': () => tr('t.a-d-d-a-converters.e82638', 'A/D, D/A converters', 'A/D・D/A 変換'),
    'emb.baud': () => tr('t.baud-rate-error.8d4a7e', 'Baud rate error', 'ボーレート誤差'),
    'emb.db': () => 'dB, dBm',
    'emb.dft': () => tr('t.dft-fft.894fef', 'DFT, FFT', 'DFT・FFT'),
    'emb.filt': () => tr('t.moving-average-iir.5c0f4d', 'Moving average, IIR', '移動平均・IIR'),
    'emb.ovf': () => tr('t.integer-overflow.3a26a4', 'Integer overflow', '整数のあふれ'),
    'emb.pid': () => tr('t.pid-response.defb42', 'PID response', 'PID の応答'),
    'emb.q': () => tr('t.q-format-fixed-point.c0abdb', 'Q format (fixed point)', 'Q 形式（固定小数点）'),
    'emb.samp': () => tr('t.sampling-aliasing.126cc9', 'Sampling, aliasing', '標本化・エイリアス'),
    'emb.timer': () => tr('t.timer-prescaler.6a13a2', 'Timer prescaler', 'タイマーの分周'),
    'gfx.bez': () => tr('t.b-zier.9ddc91', 'Bézier', 'ベジェ'),
    'gfx.lerp': () => 'lerp',
    'gfx.pl': () => tr('t.point-and-line.5f499c', 'Point and line', '点と直線'),
    'gfx.quat': () => tr('t.quaternion.0afc04', 'Quaternion', 'クォータニオン'),
    'gfx.vec': () => tr('t.vectors.c4d8fa', 'Vectors', 'ベクトル'),
    'gfx.xf2': () => tr('t.2d-transform.9f9762', '2D transform', '2D の変換'),
    'gfx.xf3': () => tr('t.3d-transform.f988e5', '3D transform', '3D の変換'),
    'linalg.cos': () => tr('t.cosine-similarity.57484e', 'Cosine similarity', 'コサイン類似度'),
    'linalg.eig': () => tr('t.eigenvalues.79c996', 'Eigenvalues', '固有値'),
    'linalg.gauss': () => tr('t.gauss-jordan.e9379d', 'Gauss–Jordan', '掃き出し法'),
    'linalg.integ': () => tr('t.trapezoid-simpson.ee0524', 'Trapezoid, Simpson', '台形・シンプソン'),
    'linalg.interp': () => tr('t.interpolation.6a9858', 'Interpolation', '補間'),
    'linalg.mat': () => tr('t.determinant-inverse.4fceb8', 'Determinant, inverse', '行列式・逆行列'),
    'linalg.root': () => tr('t.bisection-newton.d911f8', 'Bisection, Newton', '二分法・ニュートン法'),
    'mgmt.bep': () => tr('t.break-even-point.2c8738', 'Break-even point', '損益分岐点'),
    'mgmt.dep': () => tr('t.depreciation.599edd', 'Depreciation', '減価償却'),
    'mgmt.eoq': () => tr('t.order-quantity-order-point.40ec51', 'Order quantity, order point', '経済的発注量・発注点'),
    'mgmt.evm': () => 'EVM',
    'mgmt.fp': () => tr('t.function-points.d4679a', 'Function points', 'ファンクションポイント'),
    'mgmt.game': () => tr('t.zero-sum-games.508b12', 'Zero-sum games', 'ゲーム理論'),
    'mgmt.lp': () => tr('t.linear-programming.9926c8', 'Linear programming', '線形計画法'),
    'mgmt.npv': () => 'NPV, IRR',
    'mgmt.three': () => tr('t.three-point-estimate.b36e91', 'Three-point estimate', '三点見積り'),
    'mgmt.tree': () => tr('t.decision-tree.14e5c3', 'Decision tree', 'デシジョンツリー'),
    'ml.act': () => tr('t.activations-softmax.f71513', 'Activations, softmax', '活性化関数・ソフトマックス'),
    'ml.conf': () => tr('t.confusion-matrix.b5baa4', 'Confusion matrix', '混同行列'),
    'ml.gd': () => tr('t.gradient-descent.618300', 'Gradient descent', '勾配降下法'),
    'ml.imp': () => tr('t.entropy-gini.ab7e04', 'Entropy, Gini', 'エントロピー・ジニ'),
    'ml.km': () => 'k-means',
    'ml.perc': () => tr('t.perceptron.e3618f', 'Perceptron', 'パーセプトロン'),
    'ml.reg': () => tr('t.regression-errors.d478a1', 'Regression errors', '回帰の誤差'),
    'ml.roc': () => 'ROC, AUC',
    'ntheory.dh': () => 'Diffie–Hellman',
    'ntheory.gcd': () => tr('t.euclid-s-algorithm.f10e70', 'Euclid’s algorithm', 'ユークリッドの互除法'),
    'ntheory.hash': () => tr('t.hashing-the-ideas.06021d', 'Hashing: the ideas', 'ハッシュの考え方'),
    'ntheory.mod': () => tr('t.modular-arithmetic.e07561', 'Modular arithmetic', '合同算術（mod）'),
    'ntheory.pow': () => tr('t.power-mod-n.eb01c1', 'Power mod n', 'べき乗の mod'),
    'ntheory.prime': () => tr('t.primes-and-factors.b8b292', 'Primes and factors', '素数判定・素因数分解'),
    'ntheory.rsa': () => tr('t.rsa-small.c368f8', 'RSA (small)', 'RSA（小さな数）'),
    'numrep.abs': () => tr('t.absolute-and-relative-error.cf024c', 'Absolute and relative error', '絶対誤差・相対誤差'),
    'numrep.base': () => tr('t.bases-2-36.300418', 'Bases 2–36', '基数変換'),
    'numrep.compl': () => tr('t.complements.79aab5', 'Complements', '補数'),
    'numrep.err': () => tr('t.errors-of-floating-point.47f356', 'Errors of floating point', '浮動小数点の誤差'),
    'numrep.ieee': () => 'IEEE 754',
    'prac.backup': () => tr('t.backup-time.81557a', 'Backup time', 'バックアップ時間'),
    'prac.hash': () => 'CRC-32, SHA',
    'prac.mask': () => tr('t.bit-masks.fcf1da', 'Bit masks', 'ビットマスク'),
    'prac.mmc': () => tr('t.servers-needed-m-m-c.737f90', 'Servers needed (M/M/c)', '必要な台数（M/M/c）'),
    'prac.size': () => tr('t.kb-and-kib.90bcd0', 'KB and KiB', 'KB と KiB'),
    'prac.sla': () => tr('t.sla-and-downtime.dd28cb', 'SLA and downtime', 'SLA と停止時間'),
    'prac.text': () => tr('t.text-as-bytes.3538ca', 'Text as bytes', '文字とバイト'),
    'prac.v4a': () => tr('t.ipv4-aggregate.877acb', 'IPv4: aggregate', 'IPv4：集約'),
    'prac.v4c': () => tr('t.ipv4-which-network.4c9810', 'IPv4: which network', 'IPv4：どのネットワーク'),
    'prac.v4s': () => tr('t.ipv4-split-vlsm.d66df5', 'IPv4: split, VLSM', 'IPv4：分割・VLSM'),
    'prac.v6': () => 'IPv6',
    'prob.bayes': () => tr('t.bayes.2c67b1', 'Bayes', 'ベイズ'),
    'prob.chi': () => tr('t.test.fd088d', 'χ² test', 'χ² 検定'),
    'prob.corr': () => tr('t.correlation-and-r.655696', 'Correlation and R²', '相関と決定係数'),
    'prob.exp': () => tr('t.expected-value.7afd56', 'Expected value', '期待値'),
    'prob.markov': () => tr('t.markov-chain.316be9', 'Markov chain', 'マルコフ連鎖'),
    'prob.mc': () => tr('t.monte-carlo.3085f5', 'Monte Carlo', 'モンテカルロ法'),
    'prob.xr': () => tr('t.x-r-control-chart.cf3325', 'x̄-R control chart', 'x̄-R 管理図'),
    'prob.z': () => tr('t.z-test-and-power.74ee8b', 'z-test and power', 'z 検定と検出力'),
    'syntax.bnf': () => 'BNF',
    'syntax.rpn': () => tr('t.reverse-polish-rpn.ac8351', 'Reverse Polish (RPN)', '逆ポーランド記法'),
    'syntax.tree': () => tr('t.syntax-tree-and-orders.4bf806', 'Syntax tree and orders', '構文木となぞる順'),
    'sysperf.cache': () => tr('t.cache-access-time.ec6902', 'Cache access time', 'キャッシュの実効アクセス時間'),
    'sysperf.cpu': () => tr('t.cpi-mips-clock.a68aa6', 'CPI, MIPS, clock', 'CPI・MIPS・クロック'),
    'sysperf.disk': () => tr('t.disk-access-time.c62972', 'Disk access time', 'ディスクのアクセス時間'),
    'sysperf.erl': () => tr('t.erlang-b-c.987534', 'Erlang B, C', 'アーラン B・C'),
    'sysperf.ipv4': () => tr('t.ipv4-subnet.dc8dfe', 'IPv4 subnet', 'IPv4 サブネット'),
    'sysperf.mm1': () => 'M/M/1',
    'sysperf.mtbf': () => 'MTBF, MTTR',
    'sysperf.raid': () => 'RAID',
    'sysperf.rel': () => tr('t.availability-of-systems.3f6e79', 'Availability of systems', 'システムの稼働率'),
    'sysperf.util': () => tr('t.line-utilization.838b2a', 'Line utilization', '回線利用率'),
    'sysperf.xfer': () => tr('t.transfer-time.4efc2f', 'Transfer time', '伝送時間'),
    'testd.cov': () => tr('t.coverage-of-a-decision.c16d99', 'Coverage of a decision', '判定の網羅'),
    'testd.dt': () => tr('t.decision-table.09bd2b', 'Decision table', 'デシジョンテーブル'),
    'testd.ep': () => tr('t.equivalence-classes.9c7dfe', 'Equivalence classes, boundaries', '同値分割・境界値'),
    'testd.pw': () => tr('t.pairwise.25b6ab', 'Pairwise', 'ペアワイズ')
  };
  const PR_FIELD = { bin: 'num', cmp: 'num', prob: 'prob', avl: 'sys', net: 'net', que: 'sys' };
  // the name of a calculation of a tool ("sysperf.mm1"): its mode's name as the tool shows it, or the tool's name
  function itGoName(g) {
    const [id, m] = g.split('.');
    if (m && IT_MODE_NAMES[g]) return IT_MODE_NAMES[g]();
    const t = TOOLS.find((x) => x[0] === id);
    return t ? t[3] : g;
  }
  function itGo(g) {
    const [id, m] = g.split('.');
    return openIT(id, m ? { state: { m } } : undefined);
  }
  // the fields drawn into a box (the panel, or the tab of Learn); q: words to look for
  function itIndexInto(box, q, only) {
    box.textContent = '';
    let n = 0;
    for (const F of IT_FIELDS()) {
      const goes = F.go.map((g) => [g, itGoName(g)]), cards = F.cards.map((c) => cardOf(c)).filter(Boolean), prs = F.pr.map((u) => PR_IT_UNITS().find((x) => x[0] === u)).filter(Boolean);
      if (q && toolNorm([F.t, F.one].concat(goes.map((x) => x[1]), cards.map((c) => c.t), prs.map((x) => x[1])).join(' ')).indexOf(q) < 0) continue;
      n++;
      const sec = el('section', { class: 'itx-f', 'data-field': F.id, id: 'itx-' + F.id });
      const tools = el('div', { class: 'itx-chips' });
      for (const [g, name] of goes) tools.append(tapButton({ class: 'area-chip itx-go', 'data-go': g, text: name }, () => itGo(g)));
      sec.append(el('h3', { class: 'itx-h', text: F.t }), el('div', { class: 'itx-one', text: F.one }), tools);
      if (cards.length || prs.length) {
        const more = el('div', { class: 'itx-chips itx-more' });
        for (const c of cards) more.append(tapButton({ class: 'area-chip itx-card', 'data-card': c.id, text: '📖 ' + c.t }, () => openCard(c.id)));
        for (const [u, name] of prs) more.append(tapButton({ class: 'area-chip itx-pr', 'data-pr': u, text: '✏️ ' + name }, () => openPracticeTool(u)));
        sec.append(more);
      }
      box.append(sec);
    }
    if (!n) box.append(el('div', { class: 'form-hint', text: tr('t.nothing-found.fed1f5', 'Nothing found', '見つかりません') }));
    if (only) { const s = box.querySelector('[data-field="' + only + '"]'); if (s) setTimeout(() => { s.scrollIntoView({ block: 'start' }); s.classList.add('itx-on'); }, 60); }
    return n;
  }
  function openITIndex(field) {
    const p = panel('itindex', tr('t.it-math.45cfe5', 'IT math', 'IT の数学'), (p) => {
      const search = el('input', { class: 'search', type: 'search', autocomplete: 'off', placeholder: tr('t.search-subnet-bayes-huffman.b6f88d', 'Search (subnet, Bayes, Huffman…)', '検索（サブネット・ベイズ・ハフマン…）'), 'aria-label': tr('t.search-the-fields.1997a6', 'Search the fields', '分野を検索') });
      const box = el('div', { class: 'itx-list' });
      p.draw = (only) => itIndexInto(box, toolNorm(search.value), only);
      search.addEventListener('input', debounce(() => p.draw(), 120));
      p.body.append(el('div', { class: 'form-hint itx-intro', text: tr('t.the-fields-of-computing-each.151a42', 'The fields of computing, each with its tools (the calculation opens at once), the cards of its math and its practice problems. Everything here is free.', '情報の分野ごとに、道具（その計算がすぐ開く）、数学のカード、練習問題をまとめました。ここにあるものはすべて無料です。') }), search, box);
    });
    for (const x of p.body.querySelectorAll('.itx-on')) x.classList.remove('itx-on');
    p.draw(field || null);
    return p;
  }
  // ---- the page printed for a class (QCalc Pro): 10 problems with room to work, and the answers on a page of their own
  let prLastPrint = '';
  function prPrintPage(u, lv, list) {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const unit = (PR_UNITS().concat(PR_IT_UNITS()).find((x) => x[0] === u) || [])[1], level = (PR_LEVELS().find((x) => x[0] === lv) || [])[1];
    const title = trf('t.qcalc-practice.aeb6e3', 'QCalc practice: {0} ({1})', 'QCalc 練習問題：{0}（{1}）', unit, level);
    const q = list.map((P) => { const a = prAsk(P); return '<li><div class="w">' + esc(a.what) + '</div><div class="m">' + esc(P.raw ? a.math : toDisplay(a.math)) + '</div></li>'; }).join('');
    const ans = list.map((P) => '<li>' + esc(toDisplay(prAnswer(P))) + '</li>').join('');
    return { title, html: '<!doctype html><html lang="' + esc(document.documentElement.lang || 'en') + '"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>'
      + 'body{font-family:sans-serif;margin:16mm 18mm;color:#000}h1{font-size:17pt;margin:0 0 4mm}.who{font-size:11pt;margin:0 0 8mm}'
      + 'ol{padding-left:8mm}ol.q li{margin:0 0 20mm;page-break-inside:avoid}.w{font-size:10pt;color:#444}.m{font-size:15pt;margin-top:1mm}'
      + '.ans{page-break-before:always}.ans h2{font-size:15pt}.ans li{font-size:13pt;margin:0 0 3mm}.foot{font-size:9pt;color:#666;margin-top:6mm}'
      + '</style></head><body><h1>' + esc(title) + '</h1><p class="who">' + esc(tr('t.name-date.1d6b05', 'Name: ______________________   Date: ____________', '名前：＿＿＿＿＿＿＿＿＿＿　日付：＿＿＿＿＿＿')) + '</p><ol class="q">' + q
      + '</ol><section class="ans"><h2>' + esc(trf('t.answers.fbd74c', 'Answers: {0}', '答え：{0}', title)) + '</h2><ol>' + ans + '</ol><p class="foot">' + esc(tr('t.made-with-qcalc-every-answer.150a8a', 'Made with QCalc; every answer was worked out with its calculation engine', 'QCalc で作りました。答えは計算エンジンで確かめています')) + '</p></section></body></html>' };
  }
  async function prPrint(u, lv) {
    if (!proGate('practice_print')) return;
    const list = [], seen = new Set();
    for (let i = 0; list.length < 10 && i < 200; i++) { const P = prMake(u, lv, Math.random); if (!seen.has(P.expr)) { seen.add(P.expr); list.push(P); } }
    const { title, html } = prPrintPage(u, lv, list);
    prLastPrint = html;
    reviewMoment('tool');
    if (window.QalcNative && QalcNative.printHtml) { QalcNative.printHtml(title, html); return; }
    toast(tr('t.printing-works-in-the-app.73532f', 'Printing works in the app (Android: print, or save as PDF)', '印刷はアプリで使えます（Android の印刷、または PDF に保存）'), 2600);
  }
  function openPracticeTool(unit) {
    // (2.0.0, item 27: a unit of IT math chosen from the index)
    const existed = !!panels.practice;
    if (unit && prIsIT(unit)) store.persist('qalc.tool.practice', Object.assign({}, store.get('qalc.tool.practice', null) || {}, { u: unit }));
    const p = panel('practice', tr('t.practice-problems.deb54a', 'Practice problems', '練習問題'), (p) => {
      const saved = store.get('qalc.tool.practice', null) || {};
      const st = { u: ['lin', 'quad', 'diff'].indexOf(saved.u) >= 0 || prIsIT(saved.u) ? saved.u : 'lin', lv: [1, 2, 3].indexOf(saved.lv) >= 0 ? saved.lv : 1 };
      const save = () => store.persist('qalc.tool.practice', st);
      let P = null, served = 0, tried = false, right = 0, done = 0; const prGen = QalcCore.async.latest('practice');
      const seg = (items, get, set, label) => {
        const box = el('span', { class: 'seg mini', role: 'group', 'aria-label': label });
        const draw = () => { for (const b of box.children) { const on = String(get()) === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); } };
        for (const [v, name] of items) box.append(tapButton({ 'data-v': String(v), text: name }, () => { set(v); draw(); save(); next(); }));
        draw();
        return box;
      };
      const unitSeg = seg(PR_UNITS(), () => st.u, (v) => { st.u = v; }, tr('t.topic.7e13bd', 'Topic', '単元'));
      const itSeg = seg(PR_IT_UNITS(), () => st.u, (v) => { st.u = v; }, tr('t.it-math.45cfe5', 'IT math', 'IT の数学'));
      const levelSeg = seg(PR_LEVELS(), () => st.lv, (v) => { st.lv = v; }, tr('t.difficulty.7945d3', 'Difficulty', '難しさ'));
      const badge = el('div', { class: 'pr-badge', hidden: true, text: tr('t.a-problem-you-got-wrong-once.740609', 'A problem you got wrong, once more', 'まちがえた問題をもう一度') });
      const what = el('div', { class: 'pr-what' }), math = el('div', { class: 'pr-math' });
      const inp = el('input', { type: 'text', 'data-bk': 'ceq', inputmode: 'text', autocapitalize: 'off', 'data-fk': 'x', autocomplete: 'off', spellcheck: 'false', class: 'pr-in', 'aria-label': tr('t.your-answer.3ae5ff', 'Your answer', 'あなたの答え') });
      const bCheck = tapButton({ class: 'btn pr-check', 'data-fk-do': '', text: tr('t.check.4b5e84', 'Check', '答え合わせ') }, () => check());
      const bNext = tapButton({ class: 'btn pr-next', text: tr('t.next-problem.2012be', 'Next problem', '次の問題') }, () => next());
      const res = el('div', { class: 'pr-res', 'aria-live': 'polite' });
      const hint = el('div', { class: 'pr-hint', hidden: true });
      const bSteps = tapButton({ class: 'btn pr-steps', text: tr('t.steps.cdde4f', 'Steps', '途中式'), hidden: true }, () => { if (!P) return; if (prIsIT(P.u)) { if (P.tool) openIT(P.tool[0], { state: P.tool[1] }); return; } openSteps({ expr: prSteps(P), result: 'x', base: 10, msgs: [], angle: 'rad' }); });
      const bShow = tapButton({ class: 'btn pr-show', text: tr('t.show-the-answer.6e94c9', 'Show the answer', '答えを見る'), hidden: true }, () => { if (P) { res.textContent = ''; res.append(el('div', { class: 'pr-ans', text: toDisplay(prAnswer(P)) })); bShow.hidden = true; showHow(P); } });
      const score = el('div', { class: 'pr-score' });
      const bRedo = tapButton({ class: 'area-chip pr-redo', hidden: true }, () => next(true));
      // ((1.18.0, 11-30 06:43) the card of the topic, at any time; once answered, the same problem done at once in the input field)
      const bCard = tapButton({ class: 'btn pr-card-btn', text: '📖', title: tr('t.the-math-of-this.657902', 'The math of this', 'この計算の数学'), 'aria-label': tr('t.the-math-of-this.657902', 'The math of this', 'この計算の数学') }, () => (PR_CARD[st.u] ? openCard(PR_CARD[st.u]) : openITIndex(PR_FIELD[st.u])));
      const howBox = el('div', { class: 'pr-how', hidden: true });
      const showHow = (Pn) => { howBox.textContent = ''; howBox.append(howRow(prHow(Pn), prIsIT(Pn.u) ? '' : keyWhere(Pn.u === 'diff' ? 'd/dx' : 'solve'), PR_CARD[Pn.u])); howBox.hidden = false; };
      const bPrint = tapButton({ class: 'btn pr-print', text: tr('t.print-10-problems-and-their.41643f', 'Print 10 problems and their answers', '10 問と答えを印刷') + (PRO_GATES.practice_print === 'pro' && !hasPro() ? '  ⭐ Pro' : '') }, () => prPrint(st.u, st.lv));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
      inp.addEventListener('input', () => inp.removeAttribute('aria-invalid'));
      function drawScore() {
        const n = prRedo().length;
        score.textContent = trf('t.right-the-first-time-of.d77dfd', 'Right the first time: {0} of {1}', '1 回目で正解：{1} 問中 {0} 問', right, done) + (n ? tr('t.x.d3dacf', ' · ', '・') + trf('t.to-try-again.af7b09', 'to try again: {0}', 'もう一度出す問題：{0} 問', n) : '');
        bRedo.hidden = !n;
        bRedo.textContent = trf('t.try-the-ones-i-got-wrong.8c0547', 'Try the ones I got wrong ({0})', 'まちがえた問題を解く（{0}）', n);
      }
      function next(redo) {
        const my = prGen.next();
        const l = prRedo(), mine = l.filter((x) => x.u === st.u && x.lv === st.lv);
        served++;
        if (redo && l.length) { P = mine[0] || l[0]; st.u = P.u; st.lv = P.lv; save(); }
        else P = mine.length && served % 3 === 0 ? mine[0] : prMake(st.u, st.lv, Math.random);
        P.redo = l.some((x) => x.expr === P.expr);
        for (const box of [unitSeg, itSeg, levelSeg]) for (const b of box.children) { const on = b.dataset.v === String(box === levelSeg ? st.lv : st.u); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
        tried = false;
        const a = prAsk(P);
        what.textContent = a.what;
        math.textContent = P.raw ? a.math : toDisplay(a.math);
        badge.hidden = !P.redo;
        inp.value = ''; inp.removeAttribute('aria-invalid');
        inp.placeholder = P.ask === 'b' ? (P.base === 2 ? tr('t.binary-digits-e-g-1011-0101.c28e83', 'binary digits, e.g. 1011 0101', '2 進数（例：1011 0101）') : tr('t.hexadecimal-digits-e-g-3f2a.87be56', 'hexadecimal digits, e.g. 3F2A', '16 進数（例：3F2A）')) : P.ask === 'n' ? tr('t.a-number-e-g-0-72-or-5-36.23403e', 'a number, e.g. 0.72 or 5/36', '数（例：0.72、5/36）') : P.ask === 'fx' ? tr('t.e-g-3x-2-2x.ca8b9e', 'e.g. 3x^2 − 2x', '例：3x^2 − 2x') : P.ask === 'fa' ? tr('t.a-number-e-g-3-4.4c6c63', 'a number, e.g. 3/4', '数（例：3/4）') : toDisplay(tr('t.e-g-3-or-2-1-2-for-two.933b1f', 'e.g. 3, or 2, −1/2 for two', '例：3（2 つなら 2, −1/2）'));
        res.textContent = ''; hint.hidden = true; hint.textContent = ''; bSteps.hidden = true; bShow.hidden = true; howBox.hidden = true; howBox.textContent = '';
        drawScore();
        return my;
      }
      async function check() {
        if (!P) return;
        const my = prGen.now(), Pn = P;
        res.textContent = tr('t.checking.820d60', 'Checking…', '確かめています…');
        let r;
        try { r = await prJudge(Pn, inp.value); } catch (e) { r = { msg: tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした') }; }
        if (!prGen.current(my)) return;
        res.textContent = '';
        if (r.empty) { res.append(el('div', { class: 'pr-msg', text: tr('t.type-your-answer-first.a68172', 'Type your answer first', '先に答えを入れてください') })); inp.focus(); return; }
        if (r.msg) { inp.setAttribute('aria-invalid', 'true'); res.append(el('div', { class: 'pr-msg', text: r.msg })); return; }
        if (!tried) { tried = true; done++; if (r.ok) right++; }
        if (r.ok) {
          if (Pn.redo) prRedoDel(Pn);
          res.append(el('div', { class: 'pr-ok', text: '✓ ' + tr('t.right.879fee', 'Right!', '正解です！') + '　' + toDisplay(prAnswer(Pn)) }));
          hint.hidden = true; bShow.hidden = true; bSteps.hidden = prIsIT(Pn.u) && !Pn.tool;
          showHow(Pn);
          drawScore();
          reviewMoment('tool');
          return;
        }
        prRedoAdd(Pn); Pn.redo = true;
        res.append(el('div', { class: 'pr-bad', text: '✗ ' + (r.some ? tr('t.one-of-them-is-right-there.54281e', 'One of them is right: there is another solution', '1 つは合っています。もう 1 つの解があります') : tr('t.not-quite-try-again.3cb0ed', 'Not quite: try again', 'ちがいます。もう一度考えてみましょう')) }));
        bSteps.hidden = prIsIT(Pn.u) && !Pn.tool; bShow.hidden = false;
        drawScore();
        const h = await prHint(Pn);
        if (!prGen.current(my) || !h) return;
        hint.textContent = '';
        hint.append(el('div', { class: 'pr-hint-h', text: prIsIT(Pn.u) ? tr('t.hint.2284d0', 'Hint', 'ヒント') : tr('t.hint-the-first-line-of-the.1789a4', 'Hint: the first line of the steps', 'ヒント：途中式の最初の 1 行') }), el('div', { class: 'st-why', text: h.why }), el('div', { class: 'pr-hint-m', text: toDisplay(h.text) }));
        hint.hidden = false;
      }
      p.body.append(
        el('div', { class: 'geo-size tool-choice pr-choice' }, el('span', { class: 'geo-lbl', text: tr('t.topic.7e13bd', 'Topic', '単元') }), unitSeg),
        el('div', { class: 'geo-size tool-choice pr-choice pr-it' }, el('span', { class: 'geo-lbl', text: tr('t.it-math.45cfe5', 'IT math', 'IT の数学') }), itSeg),
        el('div', { class: 'geo-size tool-choice pr-choice' }, el('span', { class: 'geo-lbl', text: tr('t.difficulty.7945d3', 'Difficulty', '難しさ') }), levelSeg),
        el('div', { class: 'pr-card' }, badge, what, math, inp, el('div', { class: 'tool-acts pr-acts' }, bCheck, bNext, bCard), res, hint, el('div', { class: 'tool-acts pr-acts2' }, bSteps, bShow), howBox),
        el('div', { class: 'pr-foot' }, score, bRedo),
        el('div', { class: 'tool-acts pr-print-row' }, bPrint),
        el('div', { class: 'form-hint', text: tr('t.the-answers-are-whole.5fd89b', 'The answers are whole numbers or fractions (1/2); two solutions as 2, 3. The engine checks whether your answer is the same value. The problems you get wrong are kept on this device only and asked again later.', '答えは整数か分数（1/2 など）で入れます。解が 2 つなら「2, 3」のように。あなたの答えが同じ値かどうかを、エンジンが確かめます。まちがえた問題はこの端末にだけ残して、あとでもう一度出します。') }));
      p.next = next;
      p.pick = (u) => { st.u = u; save(); next(); };
      next();
    });
    if (existed && unit && prIsIT(unit) && p.pick) p.pick(unit);
    return p;
  }
  if (window.QalcDev && !window.QalcNative) window.QalcAR = { open: () => openAR(), state: (st) => loadAR().then((Q) => Q.force(st)), result: (ev) => loadAR().then((Q) => Q.result(Object.assign({ event: 'armeasure' }, ev))) };
  if (window.QalcDev && !window.QalcNative) window.QalcCad = { open: (arg) => openCAD(arg), load: (name, bytes) => loadCAD().then((Q) => Q.load(name, bytes)) };
  if (window.QalcDev && !window.QalcNative) window.QalcPractice = { units: () => PR_UNITS().concat(PR_IT_UNITS()).map((x) => x[0]), itIndex: (f) => openITIndex(f), learn: () => openLearn(), open: (u) => openPracticeTool(u), make: (u, lv, seed) => prMake(u, lv, prRng(seed)), judge: (P, t) => prJudge(P, t), hint: (P) => prHint(P), answer: (P) => prAnswer(P), ask: (P) => prAsk(P), steps: (P) => prSteps(P), page: (u, lv, list) => prPrintPage(u, lv, list), lastPrint: () => prLastPrint, redo: () => prRedo() };
  const LEARN_CARDS = () => [
    { id: 'order', lv: 'jh', t: tr('t.order-of-operations.6d40b0', 'Order of operations', '計算の順序'), one: tr('t.parentheses-first-then.28f4ee', 'Parentheses first, then powers, then × and ÷, then + and − from left to right.', 'かっこ → 累乗 → × と ÷ → + と − の順に、左から計算します。'), life: tr('t.three-cakes-at-300-and-a.0e28b5', 'Three cakes at 300 and a drink at 150: 3 × 300 + 150 = 1050.', 'ケーキ 300 円を 3 個と飲み物 150 円：3 × 300 + 150 = 1050 円。'), f: '2 + 3 × 4 = 2 + 12 = 14', ex: ['2 + 3 × 4', '(2 + 3) × 4', '6 / 2 × 3'], err: tr('t.working-from-left-to-right.b20974', 'Working from left to right only: 2 + 3 × 4 is 14, not 20.', '左から順に計算してしまう：2 + 3 × 4 は 20 ではなく 14。'), rel: ['neg', 'pow', 'frac'] },
    { id: 'neg', lv: 'jh', t: tr('t.negative-numbers.0b247e', 'Negative numbers', '正負の数'), one: tr('t.a-number-below-0-minus-times.5b0fbd', 'A number below 0. Minus times minus is plus.', '0 より小さい数。マイナス × マイナスはプラスです。'), life: tr('t.3-c-at-noon-and-8-degrees.deab6c', '3 °C at noon and 8 degrees colder at night: 3 − 8 = −5 °C.', '昼 3 °C、夜は 8 度下がる：3 − 8 = −5 °C。'), f: '(−3) × (−4) = 12,   −2² = −(2²) = −4', ex: ['-3 - 5', '(-3) × (-4)', '-2^2'], err: tr('t.2-is-4-the-square-comes.c6c619', '−2² is −4: the square comes before the minus. (−2)² is 4.', '−2² は −4（2 乗が先）。(−2)² は 4。'), rel: ['order', 'abs', 'pow'] },
    { id: 'frac', lv: 'jh', t: tr('t.fractions.9f62f4 (numbers)', 'Fractions', '分数'), one: tr('t.a-part-of-a-whole-the-top.601a30', 'A part of a whole: the top counts the parts, the bottom says into how many the whole is cut.', '全体を何等分したうちのいくつか。上が個数、下が分け方です。'), life: tr('t.a-pizza-in-8-slices-you-eat.b442a0', 'A pizza in 8 slices, you eat 3: 3/8 of it.', '8 切れのピザを 3 切れ食べた：3/8。'), f: 'a/b + c/d = (ad + bc) / (bd)', ex: ['1/3 + 1/6', '(2/3) / (4/9)', '3/8 × 40'], err: tr('t.adding-the-tops-and-the.97d2a2', 'Adding the tops and the bottoms: 1/2 + 1/3 is 5/6, not 2/5.', '分子どうし・分母どうしを足す：1/2 + 1/3 は 2/5 ではなく 5/6。'), rel: ['gcd', 'percent', 'order'] },
    { id: 'percent', lv: 'jh', t: tr('t.percent.bf5539', 'Percent (%)', 'パーセント（%）'), one: tr('t.per-hundred-15-is-15-100-0.b85c3e', 'Per hundred: 15% is 15/100 = 0.15.', '100 あたりいくつか。15% は 15/100 = 0.15。'), life: tr('t.30-off-2000-2000-1-0-3-1400.2dde54', '30% off 2000: 2000 × (1 − 0.3) = 1400.', '2000 円の 3 割引：2000 × (1 − 0.3) = 1400 円。'), f: 'x% = x / 100,   A + B% = A × (1 + B/100)', ex: ['200 × 15%', '50 + 10%', '2000 × (1 - 30%)'], err: tr('t.20-off-and-then-20-more-is.798d65', '20% off and then 20% more is not the first price: 100 → 80 → 96.', '20% 引いてから 20% 足しても元に戻らない：100 → 80 → 96。'), rel: ['frac', 'price', 'pnl'] },
    { id: 'pow', lv: 'jh', t: tr('t.powers.236656', 'Powers', '累乗'), one: tr('t.a-is-a-multiplied-by-itself.960a5b', 'aⁿ is a multiplied by itself n times.', 'aⁿ は a を n 回かけた数です。'), life: tr('t.a-sheet-folded-10-times-is-2.96800d', 'A sheet folded 10 times is 2¹⁰ = 1024 sheets thick.', '紙を 10 回折ると 2¹⁰ = 1024 枚分の厚さ。'), f: 'aᵐ × aⁿ = aᵐ⁺ⁿ,   a⁰ = 1,   a⁻ⁿ = 1 / aⁿ', ex: ['2^10', '10^(-3)', '2^0.5'], err: tr('t.2-is-2-2-2-8-not-2-3-6.370567', '2³ is 2 × 2 × 2 = 8, not 2 × 3 = 6.', '2³ は 2 × 3 = 6 ではなく 2 × 2 × 2 = 8。'), rel: ['sqrt', 'sci', 'log'], g: ['2^x', -3, 3] },
    { id: 'sqrt', lv: 'jh', t: tr('t.square-root.f1b6e7', 'Square root (√)', '平方根（√）'), one: tr('t.a-is-the-number-not-negative.fbf747', '√a is the number (not negative) whose square is a.', '√a は 2 乗すると a になる数（負でないほう）です。'), life: tr('t.a-square-room-of-50-m-has.d3d526', 'A square room of 50 m² has sides of √50 ≈ 7.07 m.', '50 m² の正方形の部屋の 1 辺は √50 ≈ 7.07 m。'), f: '(√a)² = a,   √(ab) = √a × √b  (a, b ≥ 0)', ex: ['sqrt(2)', 'sqrt(144)', 'sqrt(8)'], err: tr('t.a-b-is-not-a-b-9-16-5-but-3.8151ff', '√(a + b) is not √a + √b: √(9 + 16) = 5, but 3 + 4 = 7.', '√(a + b) ≠ √a + √b：√(9 + 16) = 5 だが 3 + 4 = 7。'), rel: ['pow', 'pythag', 'cbrt'], g: ['sqrt(x)', 0, 9] },
    { id: 'cbrt', lv: 'jh', t: tr('t.cube-root.27e7f5', 'Cube root (∛)', '立方根（∛）'), one: tr('t.a-is-the-number-whose-cube.1d0780', '∛a is the number whose cube is a; negative numbers have one too.', '∛a は 3 乗すると a になる数。負の数にもあります。'), life: tr('t.a-cube-that-holds-1-l-1000.ad44d9', 'A cube that holds 1 L (1000 cm³) has sides of ∛1000 = 10 cm.', '1 L（1000 cm³）入る立方体の 1 辺は ∛1000 = 10 cm。'), f: '(∛a)³ = a,   ∛(−8) = −2', ex: ['cbrt(27)', 'cbrt(-8)', 'cbrt(1000)'], err: tr('t.8-1-3-can-be-a-complex.a35d8e', '(−8)^(1/3) can be a complex number on calculators; ∛ gives the real −2.', '(−8)^(1/3) は電卓では複素数になることがある。∛ なら実数の −2。'), rel: ['sqrt', 'pow', 'solids'], g: ['cbrt(x)', -8, 8] },
    { id: 'pi', lv: 'jh', t: tr('t.pi.878839', 'Pi (π)', '円周率（π）'), one: tr('t.the-length-around-a-circle.3a1ea8', 'The circumference of a circle divided by its diameter: always 3.14159…', '円周 ÷ 直径。どの円でも 3.14159… です。'), life: tr('t.a-bicycle-wheel-70-cm-wide.126596', 'A bicycle wheel 70 cm in diameter moves π × 70 ≈ 220 cm in one turn.', '直径 70 cm の自転車の車輪は 1 回転で π × 70 ≈ 220 cm 進む。'), f: 'C = 2πr,   S = πr²', ex: ['pi', '2 × pi × 5', 'pi × 5^2'], err: tr('t.using-the-diameter-for-r-the.6bc64a', 'Using the diameter for r: the area of a circle of diameter 10 is π × 5², not π × 10².', '直径を r に使う：直径 10 の円の面積は π × 10² ではなく π × 5²。'), rel: ['flat', 'rad', 'solids'] },
    { id: 'abs', lv: 'jh', t: tr('t.absolute-value-x.4104d0', 'Absolute value |x|', '絶対値 |x|'), one: tr('t.how-far-a-number-is-from-0.6ca987', 'How far a number is from 0, without its sign.', '0 からの距離。符号をとった大きさです。'), life: tr('t.from-3-c-to-7-c-is-7-3-10.5ac2c0', 'From −3 °C to 7 °C is |7 − (−3)| = 10 degrees.', '−3 °C から 7 °C までは |7 − (−3)| = 10 度。'), f: '|x| = x (x ≥ 0),  −x (x < 0)', ex: ['abs(-7)', 'abs(3 - 10)', 'abs(3 + 4i)'], err: tr('t.a-b-is-not-always-a-b-3-5-2.fd611a', '|a + b| is not always |a| + |b|: |3 + (−5)| = 2, but 3 + 5 = 8.', '|a + b| はいつも |a| + |b| ではない：|3 + (−5)| = 2、3 + 5 = 8。'), rel: ['neg', 'complex'], g: ['abs(x)', -5, 5] },
    { id: 'round', lv: 'jh', t: tr('t.rounding-and-significant.870349', 'Rounding and significant digits', '四捨五入と有効数字'), one: tr('t.keep-the-digits-that-mean.fc3980', 'Keep the digits that mean something; 5 and up rounds up.', '意味のある桁だけ残します。5 以上は切り上げます。'), life: tr('t.a-ruler-marked-in-mm-12-3-cm.fad918', 'A ruler marked in mm: 12.3 cm has 3 significant digits.', 'mm 目盛りの定規で 12.3 cm と読めば有効数字 3 桁。'), f: 'round(2.5) = 3,   trunc(−2.7) = −2', ex: ['round(2.5)', 'round(3.14159 × 100) / 100', 'trunc(-2.7)'], err: tr('t.rounding-in-the-middle-of-a.b06e28', 'Rounding in the middle of a calculation: keep all digits and round the answer.', '途中で丸める：途中はすべての桁で計算し、答えだけ丸めます。'), rel: ['sci', 'frac'] },
    { id: 'gcd', lv: 'jh', t: tr('t.greatest-common-divisor-and.e5c818', 'Greatest common divisor and least common multiple', '最大公約数と最小公倍数'), one: tr('t.the-largest-number-dividing.7c347a', 'The largest number dividing both, and the smallest number both divide.', '両方を割り切る最大の数と、両方で割り切れる最小の数です。'), life: tr('t.buses-every-12-and-18.601d2e', 'Buses every 12 and 18 minutes leave together again after lcm = 36 minutes.', '12 分おきと 18 分おきのバスは、最小公倍数の 36 分後にまた同時に出る。'), f: 'gcd(a, b) × lcm(a, b) = a × b', ex: ['gcd(12, 18)', 'lcm(12, 18)', 'gcd(84, 126)'], err: tr('t.mixing-them-up-the-lcm-is.ba6bf4', 'Mixing them up: the lcm is never smaller than the numbers, the gcd never larger.', '取り違える：最小公倍数は元の数より小さくならず、最大公約数は大きくならない。'), rel: ['factors', 'frac', 'mod'] },
    { id: 'factors', lv: 'jh', t: tr('t.prime-factorization.4a9ea4', 'Prime factorization', '素因数分解'), one: tr('t.every-whole-number-above-1.5da793', 'Every whole number above 1 is a product of primes in only one way.', '1 より大きい整数は、素数のかけ算でただ 1 通りに表せます。'), life: tr('t.360-2-3-5-so-360-has-3-1-2-1.238bff', '360 = 2³ × 3² × 5: so 360 has (3+1)(2+1)(1+1) = 24 divisors.', '360 = 2³ × 3² × 5：約数は (3+1)(2+1)(1+1) = 24 個。'), f: '360 = 2³ × 3² × 5', ex: ['360 to factors', 'isprime(97)', '1001 to factors'], err: tr('t.1-is-not-a-prime-2-is-the.e20e51', '1 is not a prime; 2 is the only even prime.', '1 は素数ではない。偶数の素数は 2 だけ。'), rel: ['gcd', 'mod'] },
    { id: 'mod', lv: 'jh', t: tr('t.remainder-mod.af1b20', 'Remainder (mod)', '余り（mod）'), one: tr('t.what-is-left-after-dividing.7aaed4', 'What is left after dividing whole numbers.', '整数どうしで割ったときの残りです。'), life: tr('t.100-days-after-a-monday-100.59fd78', '100 days after a Monday: 100 mod 7 = 2, so a Wednesday.', '月曜の 100 日後：100 mod 7 = 2 なので水曜日。'), f: 'a = b × q + r,   0 ≤ r < b', ex: ['mod(17, 5)', 'mod(100, 7)', 'mod(-7, 3)'], err: tr('t.with-negative-numbers-mod-7.aacb63', 'With negative numbers: mod(−7, 3) is 2 here (−7 = 3 × (−3) + 2), not −1.', '負の数：ここでは mod(−7, 3) は −1 ではなく 2（−7 = 3 × (−3) + 2）。'), rel: ['gcd', 'date'] },
    { id: 'eqlin', lv: 'jh', t: tr('t.linear-equations.80538f', 'Linear equations', '一次方程式'), one: tr('t.find-the-x-that-makes-both.678061', 'Find the x that makes both sides equal; do the same thing to both sides.', '両辺が等しくなる x を求めます。両辺に同じことをします。'), life: tr('t.a-taxi-500-to-start-and-100.c619c4', 'A taxi: 500 to start and 100 per km; 1700 paid: 500 + 100x = 1700, x = 12 km.', 'タクシー：初乗り 500 円、1 km 100 円で 1700 円：500 + 100x = 1700、x = 12 km。'), f: 'ax + b = c  →  x = (c − b) / a', ex: ['solve(500 + 100x = 1700)', 'solve(3(x - 2) = x + 4)'], err: tr('t.not-changing-the-sign-when-a.7fa215', 'Not changing the sign when a term moves to the other side.', '移項するときに符号を変え忘れる。'), rel: ['system', 'quad', 'practice'] },
    { id: 'system', lv: 'jh', t: tr('t.systems-of-equations.7ff8ce', 'Systems of equations', '連立方程式'), one: tr('t.two-unknowns-need-two.479eb5', 'Two unknowns need two equations; remove one unknown to find the other.', '未知数が 2 つなら式も 2 つ。1 つを消してもう 1 つを求めます。'), life: tr('t.10-tickets-adults-800-and.1999f9', '10 tickets, adults 800 and children 500, 6500 in all: x + y = 10, 800x + 500y = 6500.', '大人 800 円、子ども 500 円で 10 枚 6500 円：x + y = 10、800x + 500y = 6500。'), f: 'x + y = 10,  800x + 500y = 6500  →  x = 5, y = 5', ex: ['multisolve([x + y = 10, 800x + 500y = 6500], [x, y])', 'multisolve([x + y = 10, x - y = 2], [x, y])'], err: tr('t.checking-only-one-equation.99253a', 'Checking only one equation: put the answer into both.', '片方の式だけで確かめる：答えは両方の式に入れて確かめます。'), rel: ['eqlin', 'matrix'] },
    { id: 'graph', lv: 'jh', t: tr('t.functions-and-graphs.30eb4b', 'Functions and graphs', '関数とグラフ'), one: tr('t.y-f-x-gives-one-y-for-each-x.6a8ac5', 'y = f(x) gives one y for each x; the points (x, y) draw the graph.', 'y = f(x) は x ごとに y が 1 つ決まる式。点 (x, y) を集めるとグラフになります。'), life: tr('t.a-phone-plan-1000-a-month.5afa38', 'A phone plan: 1000 a month plus 200 per GB: y = 200x + 1000, a straight line.', 'スマホ料金：月 1000 円 + 1 GB 200 円：y = 200x + 1000 は直線。'), f: 'y = ax + b  (a: slope, b: where it meets the y axis)', ex: ['200 × 3 + 1000', 'solve(200x + 1000 = 2400)'], err: tr('t.mixing-up-x-and-y-when.d949e7', 'Mixing up x and y when reading a point (3, 7): x = 3 across, y = 7 up.', '点 (3, 7) の読み違い：横が x = 3、縦が y = 7。'), rel: ['eqlin', 'quad', 'graph3d'], g: ['2x + 1', -4, 4] },
    { id: 'pythag', lv: 'jh', t: tr('t.pythagorean-theorem.82cb01', 'Pythagorean theorem', '三平方の定理'), one: tr('t.in-a-right-triangle-a-b-c.6a123b', 'In a right triangle, a² + b² = c², with c the longest side.', '直角三角形では a² + b² = c²（c は斜辺）。'), life: tr('t.a-tv-88-cm-wide-and-50-cm.acd5e6', 'A TV 88 cm wide and 50 cm high: the diagonal is √(88² + 50²) ≈ 101 cm (40 inches).', '幅 88 cm、高さ 50 cm のテレビの対角線は √(88² + 50²) ≈ 101 cm（40 型）。'), f: 'c = √(a² + b²)', ex: ['sqrt(3^2 + 4^2)', 'hypot(88, 50)', 'sqrt(13^2 - 5^2)'], err: tr('t.it-holds-only-with-a-right.a103c0', 'It holds only with a right angle, and c must be the side opposite it.', '直角があるときだけ。c は直角の向かいの辺。'), rel: ['sqrt', 'sin', 'flat'] },
    { id: 'units', lv: 'jh', t: tr('t.converting-units.6720fd', 'Converting units', '単位の換算'), one: tr('t.multiply-by-a-factor-that.7fa273', 'Multiply by a factor that equals 1 (1 km = 1000 m); temperatures also add an offset.', '1 に等しい比（1 km = 1000 m）をかけます。温度はずれも足します。'), life: tr('t.a-5-km-run-is-about-3-11.12760f', 'A 5 km run is about 3.11 miles; 100 °F is about 37.8 °C.', '5 km 走は約 3.11 マイル。100 °F は約 37.8 °C。'), f: '°C = (°F − 32) × 5/9,   1 mi = 1.609344 km', ex: ['5 km to mi', '100 °F to °C', '1 kWh to J'], err: tr('t.f-to-c-is-not-only-a-factor.ff4b69', '°F to °C is not only a factor: (100 − 32) × 5/9, not 100 × 5/9.', '°F → °C は比だけではない：100 × 5/9 ではなく (100 − 32) × 5/9。'), rel: ['sci', 'physics'], tool: 'convert' },
    { id: 'expand', lv: 'jh', t: tr('t.expanding-and-factoring.bcb997', 'Expanding and factoring', '展開と因数分解'), one: tr('t.expanding-opens-the.a9bef2', 'Expanding opens the parentheses; factoring writes a sum as a product again.', '展開はかっこを外すこと、因数分解は和をかけ算の形に戻すことです。'), life: tr('t.98-102-100-2-100-2-10000-4.3846ff', '98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = 9996, in your head.', '98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = 9996（暗算できる）。'), f: '(a + b)(a − b) = a² − b²,   (a + b)² = a² + 2ab + b²', ex: ['98 × 102', '(x^2 - 1) to factors', '(x^2 + 5x + 6) to factors'], err: tr('t.a-b-is-not-a-b-the-middle.47df5a', '(a + b)² is not a² + b²: the middle term 2ab is forgotten.', '(a + b)² を a² + b² としてしまう（2ab を忘れる）。'), rel: ['quad', 'factors'] },
    { id: 'flat', lv: 'jh', t: tr('t.areas-of-flat-shapes.4f4123', 'Areas of flat shapes', '平面図形の面積'), one: tr('t.how-many-unit-squares-cover.fb93f0', 'How many unit squares cover a shape: a triangle is half of a rectangle.', '単位の正方形が何個分か。三角形は長方形の半分です。'), life: tr('t.a-room-3-6-m-2-7-m-is-9-72-m.29dca0', 'A room 3.6 m × 2.7 m is 9.72 m², about 6 tatami mats.', '3.6 m × 2.7 m の部屋は 9.72 m²、約 6 畳。'), f: tr('t.triangle-base-height.c1c204', 'triangle ½ × base × height, trapezoid ½(a + b)h, circle πr²', '三角形 ½ × 底辺 × 高さ、台形 ½(a + b)h、円 πr²'), ex: ['3.6 × 2.7', '1/2 × 6 × 4', 'pi × 3^2'], err: tr('t.using-a-slanted-side-instead.ff9a34', 'Using a slanted side instead of the height in ½ × base × height.', '½ × 底辺 × 高さ で、高さの代わりに斜めの辺を使う。'), rel: ['pi', 'pythag', 'solids'], tool: 'flat' },
    { id: 'solids', lv: 'jh', t: tr('t.volumes-of-solids.5218f2', 'Volumes of solids', '立体の体積'), one: tr('t.a-prism-is-base-height-a.dfc5ee', 'A prism is base × height; a cone or pyramid is a third of that.', '柱体は 底面積 × 高さ、錐体はその 1/3 です。'), life: tr('t.a-cup-8-cm-wide-and-10-cm.2e577c', 'A cup 8 cm wide and 10 cm high holds π × 4² × 10 ≈ 503 mL.', '直径 8 cm、高さ 10 cm のコップは π × 4² × 10 ≈ 503 mL。'), f: tr('t.cylinder-r-h-cone-r-h-sphere.4062dc', 'cylinder πr²h, cone ⅓πr²h, sphere ⁴⁄₃πr³', '円柱 πr²h、円錐 ⅓πr²h、球 ⁴⁄₃πr³'), ex: ['pi × 4^2 × 10', '1/3 × pi × 3^2 × 4', '4/3 × pi × 2^3'], err: tr('t.forgetting-the-of-a-cone-or.534b1e', 'Forgetting the ⅓ of a cone, or using the diameter as r.', '錐体の ⅓ を忘れる、直径を r に使う。'), rel: ['flat', 'pi', 'tanks'], tool: 'solids' },
    { id: 'sin', lv: 'hs', t: tr('t.sine-sin.14379e', 'Sine (sin)', 'サイン（sin）'), one: tr('t.in-a-right-triangle-the-side.7635ca', 'In a right triangle, the side opposite the angle divided by the longest side; on a circle, the height.', '直角三角形で 向かいの辺 ÷ 斜辺。円の上では点の高さです。'), life: tr('t.a-ramp-4-m-long-at-5-it.b40a8f', 'A ramp 4 m long at 5°: it rises 4 × sin 5° ≈ 0.35 m.', '長さ 4 m、5° のスロープは 4 × sin 5° ≈ 0.35 m 上がる。'), f: 'sin θ = a / c,   sin²θ + cos²θ = 1', ex: ['sin(30°)', '4 × sin(5°)', 'sin(pi/6 rad)'], err: tr('t.degrees-and-radians-sin-30.89d35b', 'Degrees and radians: sin(30) in radians is −0.988, not 0.5; write 30°.', '度とラジアン：ラジアンの sin(30) は 0.5 ではなく −0.988。30° と書きます。'), rel: ['cos', 'tan', 'rad'], g: ['sin(x)', -7, 7] },
    { id: 'cos', lv: 'hs', t: tr('t.cosine-cos.f0d78b', 'Cosine (cos)', 'コサイン（cos）'), one: tr('t.the-side-next-to-the-angle.8209c4', 'The side next to the angle divided by the longest side; on a circle, the distance across.', '隣の辺 ÷ 斜辺。円の上では点の横の位置です。'), life: tr('t.a-ladder-5-m-long-at-70.eccc06', 'A ladder 5 m long at 70° stands cos 70° × 5 ≈ 1.7 m from the wall.', '長さ 5 m のはしごを 70° に立てると、壁から 5 × cos 70° ≈ 1.7 m。'), f: 'cos θ = b / c,   c² = a² + b² − 2ab cos C', ex: ['cos(60°)', '5 × cos(70°)', 'cos(0°)'], err: tr('t.cos-60-is-1-2-and-sin-60-is.6e566a', 'cos 60° is 1/2 and sin 60° is √3/2: not the other way round.', 'cos 60° は 1/2、sin 60° は √3/2（逆にしない）。'), rel: ['sin', 'tan', 'pythag'], g: ['cos(x)', -7, 7] },
    { id: 'tan', lv: 'hs', t: tr('t.tangent-tan.671732', 'Tangent (tan)', 'タンジェント（tan）'), one: tr('t.the-opposite-side-divided-by.21466f', 'The opposite side divided by the side next to the angle: the steepness of a slope.', '向かいの辺 ÷ 隣の辺。坂の傾きの大きさです。'), life: tr('t.you-stand-20-m-from-a-tree.1424b3', 'You stand 20 m from a tree and look up at 35°: it is 20 × tan 35° ≈ 14 m tall.', '木から 20 m 離れて 35° 見上げると、高さは 20 × tan 35° ≈ 14 m。'), f: 'tan θ = sin θ / cos θ', ex: ['tan(45°)', '20 × tan(35°)', 'tan(60°)'], err: tr('t.tan-90-has-no-value-the.dbbf23', 'tan 90° has no value: the slope is straight up.', 'tan 90° の値は定義されない（真上を向いている）。'), rel: ['sin', 'cos', 'asin'], g: ['tan(x)', -4.5, 4.5] },
    { id: 'asin', lv: 'hs', t: tr('t.inverse-trigonometric.386d3c', 'Inverse trigonometric functions', '逆三角関数'), one: tr('t.they-give-the-angle-back.4868b2', 'They give the angle back: asin(0.5) is 30°.', '値から角度を求めます：asin(0.5) は 30°。'), life: tr('t.a-road-rises-1-m-every-10-m.47799b', 'A road rises 1 m every 10 m: its angle is atan(0.1) ≈ 5.7°.', '10 m 進んで 1 m 上がる道の角度は atan(0.1) ≈ 5.7°。'), f: 'θ = asin(a / c) = atan(a / b)', ex: ['asin(0.5) to deg', 'atan(0.1) to deg', 'acos(0.5) to deg'], err: tr('t.asin-only-takes-values-from.6da5e9', 'asin only takes values from −1 to 1; sin⁻¹ means asin, not 1/sin.', 'asin は −1 〜 1 だけ。sin⁻¹ は asin のことで 1/sin ではない。'), rel: ['sin', 'tan', 'rad'], g: ['atan(x)', -6, 6] },
    { id: 'rad', lv: 'hs', t: tr('t.degrees-and-radians.55d7ce', 'Degrees and radians', '度とラジアン'), one: tr('t.a-full-turn-is-360-or-2.731527', 'A full turn is 360° or 2π radians; a radian is the angle of an arc as long as the radius.', '1 回転は 360°、つまり 2π ラジアン。半径と同じ長さの弧の角が 1 ラジアン。'), life: tr('t.calculus-derivatives-of-sin.48acbb', 'Calculus (derivatives of sin and cos) uses radians: the setting RAD.', '微分・積分（sin や cos の微分）はラジアンで考えます：設定の RAD。'), f: '180° = π rad,   x° = x × π / 180 rad', ex: ['30° to rad', 'pi rad to deg', '1 rad to deg'], err: tr('t.leaving-the-setting-in.c10ebc', 'Leaving the setting in degrees for calculus: diff(sin(x)) gets a factor π/180.', '度のまま微分する：diff(sin(x)) に π/180 が付く。'), rel: ['sin', 'pi', 'diff'] },
    { id: 'log', lv: 'hs', t: tr('t.logarithm-log.00a53b', 'Logarithm (log₁₀)', '常用対数（log₁₀）'), one: tr('t.log-x-asks-10-to-which-power.f6e8a3', 'log₁₀ x asks: 10 to which power is x? It counts the digits.', 'log₁₀ x は「10 を何乗すると x か」。桁数を数えます。'), life: tr('t.earthquakes-and-sound-10.98a999', 'Earthquakes and sound: 10 times stronger is +1 magnitude, +10 dB.', '地震や音：10 倍強いとマグニチュード +1、+10 dB。'), f: '10ˣ = y  ⇔  x = log₁₀ y,   log(ab) = log a + log b', ex: ['log10(1000)', 'log10(2)', 'log10(2^30)'], err: tr('t.log-a-b-is-not-log-a-log-b.5f4e6d', 'log(a + b) is not log a + log b; only a product splits into a sum.', 'log(a + b) は log a + log b ではない。和になるのは積のとき。'), rel: ['ln', 'pow', 'sci'], g: ['log10(x)', 0.05, 10] },
    { id: 'ln', lv: 'hs', t: tr('t.natural-logarithm-ln-and-e.49315f', 'Natural logarithm (ln) and e', '自然対数（ln）と e'), one: tr('t.ln-x-asks-e-2-71828-to-which.43c9cf', 'ln x asks: e (2.71828…) to which power is x?', 'ln x は「e（2.71828…）を何乗すると x か」。'), life: tr('t.money-doubles-at-7-a-year-in.58c3d4', 'Money doubles at 7% a year in ln 2 / ln 1.07 ≈ 10.2 years.', '年 7% で増えるお金が 2 倍になるのは ln 2 / ln 1.07 ≈ 10.2 年。'), f: 'eˣ = y  ⇔  x = ln y,   (ln x)′ = 1 / x', ex: ['ln(e^2)', 'ln(2) / ln(1.07)', 'e'], err: tr('t.ln-of-0-or-of-a-negative.52d788', 'ln of 0 or of a negative number has no real value.', '0 や負の数の ln は、実数では定義されない。'), rel: ['log', 'exp', 'savings'], g: ['ln(x)', 0.05, 10] },
    { id: 'exp', lv: 'hs', t: tr('t.exponential-function-e.af3341', 'Exponential function (eˣ)', '指数関数（eˣ）'), one: tr('t.growth-that-is-proportional.ff45b5', 'Growth that is proportional to what is there: it doubles again and again.', '今ある量に比例して増える変化。倍々で増えます。'), life: tr('t.bacteria-doubling-every-hour.c6e6c0', 'Bacteria doubling every hour: 100 become 100 × 2¹⁰ = 102400 in 10 hours.', '1 時間で 2 倍になる細菌：100 個が 10 時間で 100 × 2¹⁰ = 102400 個。'), f: '(eˣ)′ = eˣ,   eᵃ × eᵇ = eᵃ⁺ᵇ', ex: ['exp(1)', '100 × 2^10', 'exp(ln(5))'], err: tr('t.e-a-b-is-e-e-not-e-e.4e0499', 'e^(a + b) is eᵃ × eᵇ, not eᵃ + eᵇ.', 'e^(a + b) は eᵃ + eᵇ ではなく eᵃ × eᵇ。'), rel: ['ln', 'pow', 'dsolve'], g: ['exp(x)', -3, 2.5] },
    { id: 'fact', lv: 'hs', t: tr('t.factorial-n.0e0fba', 'Factorial (n!)', '階乗（n!）'), one: tr('t.n-n-n-1-1-the-number-of-ways.ee159c', 'n! = n × (n − 1) × … × 1: the number of ways to line up n things.', 'n! = n × (n − 1) × … × 1。n 個を並べる並べ方の数です。'), life: tr('t.5-runners-can-finish-in-5.b12b9a', '5 runners can finish in 5! = 120 orders.', '5 人のゴールの順番は 5! = 120 通り。'), f: 'n! = n × (n − 1)!,   0! = 1', ex: ['5!', '10!', '0!'], err: tr('t.0-is-1-not-0-there-is-one.d09f74', '0! is 1, not 0 (there is one way to line up nothing).', '0! は 0 ではなく 1（何も並べない並べ方が 1 通り）。'), rel: ['comb', 'prod'] },
    { id: 'comb', lv: 'hs', t: tr('t.permutations-and.59ca4b', 'Permutations and combinations', '順列と組合せ'), one: tr('t.npr-counts-ordered-choices.1f18a1', 'nPr counts ordered choices of r from n; nCr counts choices where the order does not matter.', 'nPr は n 個から r 個を並べる数、nCr は選ぶだけの数です。'), life: tr('t.a-lottery-of-6-numbers-from.b4506c', 'A lottery of 6 numbers from 43: 43C6 = 6096454 tickets to cover them all.', '43 個から 6 個選ぶくじ：43C6 = 6096454 通り。'), f: 'nPr = n! / (n − r)!,   nCr = n! / (r! (n − r)!)', ex: ['perm(5, 2)', 'comb(5, 2)', 'comb(43, 6)'], err: tr('t.using-npr-when-the-order.a02b8c', 'Using nPr when the order does not matter: choosing 2 of 5 is 10, not 20.', '順番が関係ないのに nPr を使う：5 人から 2 人選ぶのは 20 ではなく 10。'), rel: ['fact', 'stats'] },
    { id: 'quad', lv: 'hs', t: tr('t.quadratic-equations.960916', 'Quadratic equations', '二次方程式'), one: tr('t.ax-bx-c-0-has-two-solutions.da7e10', 'ax² + bx + c = 0 has two solutions, one, or none in the real numbers, as the discriminant says.', 'ax² + bx + c = 0 の実数解は 2 つ・1 つ・なし。判別式で分かります。'), life: tr('t.a-ball-thrown-up-at-20-m-s.8eb612', 'A ball thrown up at 20 m/s is at 15 m when 5t² − 20t + 15 = 0: t = 1 s and 3 s.', '秒速 20 m で投げ上げたボールが 15 m の高さ：5t² − 20t + 15 = 0、t = 1 秒と 3 秒。'), f: 'x = (−b ± √(b² − 4ac)) / (2a)', ex: ['solve(x^2 - 5x + 6 = 0)', 'solve(5x^2 - 20x + 15 = 0)', 'solve(x^2 - 2x - 1 = 0)'], err: tr('t.dividing-both-sides-by-x-the.b1f789', 'Dividing both sides by x: the solution x = 0 is lost.', '両辺を x で割る：x = 0 の解がなくなる。'), rel: ['eqlin', 'expand', 'complex', 'graph'], g: ['x^2 - 5x + 6', -1, 6] },
    { id: 'complex', lv: 'hs', t: tr('t.complex-numbers-i.b6bafe', 'Complex numbers (i)', '複素数（i）'), one: tr('t.i-is-a-number-with-i-1-a-bi.a23493', 'i is a number with i² = −1; a + bi are points of a plane.', 'i は i² = −1 となる数。a + bi は平面上の点です。'), life: tr('t.alternating-current-in.0239f8', 'Alternating current in electronics is calculated with complex numbers.', '電気回路の交流は複素数で計算します。'), f: 'i² = −1,   |a + bi| = √(a² + b²)', ex: ['i^2', '(1 + 2i)(3 - i)', 'sqrt(-4)'], err: tr('t.a-b-ab-does-not-hold-for.ba8505', '√a × √b = √(ab) does not hold for negative a and b: √−1 × √−1 = −1.', 'a, b が負のとき √a × √b = √(ab) は成り立たない：√−1 × √−1 = −1。'), rel: ['quad', 'abs'] },
    { id: 'seq', lv: 'hs', t: tr('t.sums-of-sequences.56981a', 'Sums of sequences (Σ)', '数列の和（Σ）'), one: tr('t.adds-up-the-terms-of-a.6fe0db', 'Σ adds up the terms of a sequence from a first to a last index.', 'Σ は数列の項を、初めから終わりまで足し合わせる記号です。'), life: tr('t.saving-100-more-each-day-100.94a855', 'Saving 100 more each day: 100 + 200 + … + 3000 = 46500 in a month.', '毎日 100 円ずつ増やして貯金：100 + 200 + … + 3000 = 46500 円。'), f: 'Σₖ₌₁ⁿ k = n(n + 1) / 2,   Σₖ₌₀ⁿ⁻¹ rᵏ = (rⁿ − 1) / (r − 1)', ex: ['sum(x, 1, 100)', 'sum(100x, 1, 30)', 'sum(2^x, 0, 10)'], err: tr('t.counting-the-terms-wrong.01ea29', 'Counting the terms wrong: from 0 to 10 there are 11 terms.', '項の数え間違い：0 から 10 までは 11 項。'), rel: ['prod', 'int', 'savings'] },
    { id: 'diff', lv: 'hs', t: tr('t.derivatives.c69b8c', 'Derivatives', '微分'), one: tr('t.the-slope-of-a-curve-at-a.d48a23', 'The slope of a curve at a point: how fast y changes when x changes.', '曲線のある点での傾き。x が変わると y がどれだけ速く変わるかです。'), life: tr('t.the-derivative-of-the.733ec9', 'The derivative of the distance traveled is the speed.', '進んだ距離を微分すると速さになります。'), f: 'f′(x) = lim (h→0) (f(x + h) − f(x)) / h,   (xⁿ)′ = n xⁿ⁻¹', ex: ['diff(x^3)', 'diff(x^3, x, 1, 2)', 'diff(e^(2x))'], err: tr('t.the-derivative-of-a-product.efd8da', 'The derivative of a product is not the product of the derivatives: (fg)′ = f′g + fg′.', '積の微分は微分の積ではない：(fg)′ = f′g + fg′。'), rel: ['int', 'limit', 'taylor', 'partial'], g: ['x^3 - 3x', -2.5, 2.5] },
    { id: 'int', lv: 'hs', t: tr('t.integrals.58ee21', 'Integrals', '積分'), one: tr('t.the-area-under-a-curve-added.5bb49d', 'The area under a curve, added up from thin strips; the reverse of the derivative.', '曲線の下の面積を細い短冊で足し合わせたもの。微分の逆です。'), life: tr('t.speed-over-time-integrated.435427', 'Speed over time integrated gives the distance traveled.', '速さを時間で積分すると進んだ距離になります。'), f: '∫ₐᵇ f(x) dx = F(b) − F(a),   F′ = f', ex: ['integrate(x^2, 0, 3)', 'integrate(2x)', 'integrate(1/x, 1, e)'], err: tr('t.an-area-below-the-x-axis.31eccd', 'An area below the x axis counts as negative.', 'x 軸より下の面積はマイナスとして数えられる。'), rel: ['diff', 'area2d', 'revolution'], g: ['x^2', 0, 3] },
    { id: 'sci', lv: 'hs', t: tr('t.scientific-notation-10.9a0b43', 'Scientific notation (×10ⁿ)', '指数表記（×10ⁿ）'), one: tr('t.a-number-as-a-10-with-1-a-10.0998bf', 'A number as a × 10ⁿ with 1 ≤ a < 10: very large and very small numbers fit.', 'a × 10ⁿ（1 ≤ a < 10）の形。とても大きい数・小さい数も書けます。'), life: tr('t.the-earth-weighs-5-97-10-kg.75361e', 'The Earth weighs 5.97 × 10²⁴ kg; a virus is about 1 × 10⁻⁷ m.', '地球の質量は 5.97 × 10²⁴ kg、ウイルスは約 1 × 10⁻⁷ m。'), f: 'aEn = a × 10ⁿ,   (a × 10ᵐ)(b × 10ⁿ) = ab × 10ᵐ⁺ⁿ', ex: ['6.02E23 × 2', '5.97E24 / 7.35E22', '1.5E-3 × 1000'], err: tr('t.e-is-10-not-e-2-718-2e3-is.c6bd9c', 'E is ×10, not e (2.718…): 2E3 is 2000.', 'E は ×10 のことで e（2.718…）ではない：2E3 は 2000。'), rel: ['pow', 'log', 'round'] },
    { id: 'base', lv: 'hs', t: tr('t.number-bases-binary-hex.bd3a4c', 'Number bases (binary, hex)', '進数（2 進・16 進）'), one: tr('t.the-same-number-in-other.6b5c50', 'The same number in other digits: binary uses 0 and 1, hexadecimal 0–9 and A–F.', '同じ数を別の数字で書く方法。2 進は 0 と 1、16 進は 0〜9 と A〜F。'), life: tr('t.colors-on-screens-ff8800-is.d56ba5', 'Colors on screens: #FF8800 is red 255, green 136, blue 0.', '画面の色：#FF8800 は 赤 255、緑 136、青 0。'), f: '1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11', ex: ['255 to hex', '0b1011', '0x88'], err: tr('t.reading-10-as-ten-in-binary.4666e6', 'Reading 10₂ as ten: in binary it is two.', '2 進の 10 を十と読む：2 進では 2。'), rel: ['pow', 'mod'] },
    { id: 'vec', lv: 'hs', t: tr('t.vectors.c4d8fa', 'Vectors', 'ベクトル'), one: tr('t.an-arrow-with-a-size-and-a.6b1f06', 'An arrow with a size and a direction; the dot product tells how much two arrows point the same way.', '大きさと向きをもつ矢印。内積は 2 本の向きのそろい具合です。'), life: tr('t.work-force-displacement.4d91d7', 'Work = force · displacement: pulling a cart at an angle does less work.', '仕事 = 力 · 変位：斜めに引くと仕事は小さくなる。'), f: 'a · b = |a||b| cos θ = a₁b₁ + a₂b₂', ex: ['dot([1, 2], [3, 4])', 'cross([1, 0, 0], [0, 1, 0])', 'sqrt(dot([3, 4], [3, 4]))'], err: tr('t.the-dot-product-is-a-number.3581ab', 'The dot product is a number, the cross product a vector.', '内積は数、外積はベクトル。'), rel: ['matrix', 'cos', 'physics'] },
    { id: 'stats', lv: 'hs', t: tr('t.statistics-mean-and-standard.36dac0', 'Statistics: mean and standard deviation', '統計：平均と標準偏差'), one: tr('t.the-mean-is-the-balance.13b03c', 'The mean is the balance point of the data; the standard deviation says how spread out they are.', '平均はデータのつり合う点、標準偏差は散らばりの大きさです。'), life: tr('t.two-classes-both-average-60.6db663', 'Two classes both average 60, but one has scores from 30 to 90: a larger standard deviation.', 'どちらのクラスも平均 60 点でも、30〜90 点に散らばる方が標準偏差は大きい。'), f: 'x̄ = Σx / n,   s = √(Σ(x − x̄)² / (n − 1))', ex: ['mean(2, 4, 4, 4, 5, 5, 7, 9)', 'stdev(2, 4, 4, 4, 5, 5, 7, 9)', 'median(3, 1, 4, 1, 5)'], err: tr('t.dividing-by-n-or-by-n-1-the.9e437e', 'Dividing by n or by n − 1: the sample standard deviation divides by n − 1.', 'n で割るか n − 1 で割るか：標本の標準偏差は n − 1 で割る。'), rel: ['comb', 'graph'], tool: 'stats' },
    { id: 'physics', lv: 'hs', t: tr('t.physics-formulas-and-units.2e1c81', 'Physics formulas and units', '物理の公式と単位'), one: tr('t.a-formula-links-quantities.da9d36', 'A formula links quantities; the units must work out too (N = kg·m/s²).', '公式は量どうしの関係。単位もつじつまが合います（N = kg·m/s²）。'), life: tr('t.a-60-kg-person-weighs-60-9-8.2c944a', 'A 60 kg person weighs 60 × 9.8 = 588 N on Earth.', '60 kg の人にはたらく重力は 60 × 9.8 = 588 N。'), f: 'F = ma,   v² − v₀² = 2ax', ex: ['60 kg × 9.8 m/s^2 to N', '72 km/h to m/s', '(1/2) × 2 kg × (3 m/s)^2 to J'], err: tr('t.mass-in-grams-use-kilograms.2a503f', 'Mass in grams: use kilograms in F = ma.', '質量をグラムのまま使う：F = ma ではキログラム。'), rel: ['units', 'sci', 'vec'], tool: 'physics' },
    { id: 'practice', lv: 'jh', t: tr('t.is-my-answer-the-same-value.aa4a11', 'Is my answer the same value?', '答えは同じ値？'), one: tr('t.different-looking-answers.871369', 'Different-looking answers can be equal: 6/4, 3/2 and 1.5 are one number.', '見た目が違っても同じ値の答えがあります：6/4、3/2、1.5 は同じ数。'), life: tr('t.two-expressions-are-the-same.69b47b', 'Two expressions are the same function when they agree at every x: 2(x + 1) and 2x + 2.', '2 つの式がどの x でも同じ値なら同じ関数：2(x + 1) と 2x + 2。'), f: '6/4 = 3/2 = 1.5', ex: ['6/4 - 3/2', '2(3 + 1) - (2 × 3 + 2)'], err: tr('t.rounding-0-333-is-not-1-3.c9a860', 'Rounding: 0.333 is not 1/3.', '丸めた答え：0.333 は 1/3 ではない。'), rel: ['eqlin', 'quad', 'diff'], tool: 'practice' },
    { id: 'limit', lv: 'uni', t: tr('t.limits.61a0ae', 'Limits', '極限'), one: tr('t.the-value-an-expression.a66a41', 'The value an expression comes near to as x comes near to a point, or grows without end.', 'x がある値に近づく（または限りなく大きくなる）とき、式が近づく値です。'), life: tr('t.interest-added-more-and-more.7af7d5', 'Interest added more and more often: (1 + 1/n)ⁿ comes near to e = 2.718…', '利息をつける回数を増やすと (1 + 1/n)ⁿ は e = 2.718… に近づく。'), f: 'lim (x→∞) (1 + 1/x)ˣ = e', ex: ['limit((1 + 1/x)^x, ∞)', 'limit((x^2 - 1)/(x - 1), 1)', 'limit(1/x, ∞)'], err: tr('t.putting-the-point-in-when-it.8d6631', 'Putting the point in when it gives 0/0: the limit can still exist (here 2).', '0/0 になるのにそのまま代入する：それでも極限はある（ここでは 2）。'), rel: ['diff', 'seq', 'ln'], g: ['(x^2 - 1)/(x - 1)', -2, 4] },
    { id: 'taylor', lv: 'uni', t: tr('t.taylor-series.6f2ca4', 'Taylor series', 'テイラー展開'), one: tr('t.a-smooth-function-written-as.18326e', 'A smooth function written as a polynomial near a point, from its derivatives.', 'なめらかな関数を、ある点の近くで導関数から作る多項式で表すことです。'), life: tr('t.calculators-work-out-sin-and.ae2673', 'Calculators work out sin and eˣ with such polynomials; sin x ≈ x for small angles.', '電卓は sin や eˣ をこうした多項式で計算する。小さい角では sin x ≈ x。'), f: 'f(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + …', ex: ['taylor(e^x, x, 0, 4)', 'taylor(ln(1 + x), x, 0, 3)'], err: tr('t.using-a-few-terms-far-from.8171af', 'Using a few terms far from the point: the error grows quickly.', '点から遠いところで少ない項を使う：誤差が急に大きくなる。'), rel: ['diff', 'exp', 'sin'], g: ['exp(x)', -2, 2] },
    { id: 'prod', lv: 'uni', t: tr('t.products-of-sequences.b17d19', 'Products of sequences (Π)', '数列の積（Π）'), one: tr('t.multiplies-the-terms-of-a.1dd055', 'Π multiplies the terms of a sequence, as Σ adds them.', 'Σ が足すように、Π は数列の項をかけ合わせます。'), life: tr('t.growth-of-3-5-and-2-in-three.71bc5c', 'Growth of 3%, 5% and 2% in three years: 1.03 × 1.05 × 1.02 ≈ 1.103, +10.3% in all.', '3 年で 3%・5%・2% の成長：1.03 × 1.05 × 1.02 ≈ 1.103、全体で +10.3%。'), f: 'Πₖ₌₁ⁿ k = n!', ex: ['product(x, 1, 5)', '1.03 × 1.05 × 1.02', 'product(2x - 1, 1, 4)'], err: tr('t.adding-the-percentages-3-5-2.be8bf8', 'Adding the percentages (3 + 5 + 2 = 10%) instead of multiplying the factors.', '割合を足してしまう（3 + 5 + 2 = 10%）：かけ算で重ねます。'), rel: ['seq', 'fact', 'savings'] },
    { id: 'dsolve', lv: 'uni', t: tr('t.differential-equations.82d34c', 'Differential equations', '微分方程式'), one: tr('t.an-equation-for-a-function.d008fd', 'An equation for a function and its derivatives: it says how something changes.', '関数とその導関数の関係式。ものの変わり方を表します。'), life: tr('t.coffee-cools-faster-when.404043', 'Coffee cools faster when hotter: dT/dt = −k(T − 20).', 'コーヒーは熱いほど速く冷める：dT/dt = −k(T − 20)。'), f: 'y′ = ky  →  y = C eᵏˣ', ex: ['dsolve(diff(y, x) = y)', 'dsolve(diff(y, x) = 2x)'], err: tr('t.forgetting-the-constant-c.abb49e', 'Forgetting the constant C: many functions fit until a starting value is given.', '定数 C を忘れる：初めの値が決まるまで、答えはたくさんある。'), rel: ['exp', 'diff', 'int'] },
    { id: 'matrix', lv: 'uni', t: tr('t.matrices.cff7d0', 'Matrices', '行列'), one: tr('t.a-table-of-numbers.987d44', 'A table of numbers; multiplying a matrix by a vector moves, turns or stretches it.', '数を表に並べたもの。行列とベクトルのかけ算で移動・回転・拡大ができます。'), life: tr('t.game-graphics-turn-every.4572be', 'Game graphics turn every point of a 3D model with a matrix.', 'ゲームの画面は 3D の点を行列で回して描いています。'), f: '(AB)ᵢⱼ = Σₖ AᵢₖBₖⱼ', ex: ['[1, 2; 3, 4] × [5; 6]', 'transpose([1, 2; 3, 4])', '[1, 2; 3, 4] × [1, 0; 0, 1]'], err: tr('t.order-matters-ab-is-usually.16cc5d', 'Order matters: AB is usually not BA.', '順番が大事：AB と BA はふつう違う。'), rel: ['det', 'inverse', 'system', 'vec'] },
    { id: 'det', lv: 'uni', t: tr('t.determinant.41aa45', 'Determinant', '行列式'), one: tr('t.a-number-of-a-square-matrix.8e0a2d', 'A number of a square matrix: how much it stretches areas; 0 means it squashes flat.', '正方行列の値。面積を何倍にするかを表し、0 なら押しつぶします。'), life: tr('t.a-system-of-equations-has.4062a1', 'A system of equations has exactly one solution when the determinant is not 0.', '連立方程式の解がただ 1 つになるのは、行列式が 0 でないとき。'), f: 'det [a, b; c, d] = ad − bc', ex: ['det([1, 2; 3, 4])', 'det([2, 0, 0; 0, 3, 0; 0, 0, 4])', 'det([1, 2; 2, 4])'], err: tr('t.det-a-b-is-not-det-a-det-b.553b98', 'det(A + B) is not det A + det B.', 'det(A + B) は det A + det B ではない。'), rel: ['matrix', 'inverse', 'eigen'] },
    { id: 'inverse', lv: 'uni', t: tr('t.inverse-matrix.a6def2', 'Inverse matrix', '逆行列'), one: tr('t.the-matrix-that-undoes-a-a-a.e644c8', 'The matrix that undoes A: A⁻¹A = I; it exists when det A ≠ 0.', 'A を元に戻す行列：A⁻¹A = I。det A ≠ 0 のときだけあります。'), life: tr('t.solving-ax-b-at-once-x-a-b.2c955d', 'Solving Ax = b at once: x = A⁻¹b.', '連立方程式 Ax = b を一度に解く：x = A⁻¹b。'), f: '[a, b; c, d]⁻¹ = 1/(ad − bc) [d, −b; −c, a]', ex: ['inverse([1, 2; 3, 4])', 'inverse([2, 0; 0, 4])', 'inverse([1, 2; 3, 4]) × [5; 6]'], err: tr('t.taking-1-over-each-element.a1eda1', 'Taking 1 over each element: that is not the inverse.', '要素ごとに逆数をとる：それは逆行列ではない。'), rel: ['det', 'matrix', 'system'] },
    { id: 'eigen', lv: 'uni', t: tr('t.eigenvalues.79c996', 'Eigenvalues', '固有値'), one: tr('t.numbers-with-av-v-directions.642777', 'Numbers λ with Av = λv: directions the matrix only stretches.', 'Av = λv となる λ。行列が向きを変えずに伸ばすだけの方向です。'), life: tr('t.vibrations-of-a-bridge-and.48085b', 'Vibrations of a bridge and Google’s first ranking of pages come from eigenvalues.', '橋の揺れ方や、ウェブページの順位付けに使われます。'), f: 'det(A − λI) = 0', ex: ['solve(det([2, 1; 1, 2] - x × identity(2)) = 0)', 'solve(det([4, 1; 2, 3] - x × identity(2)) = 0)'], err: tr('t.forgetting-the-on-every.67d75c', 'Forgetting the λ on every diagonal element of A − λI.', 'A − λI で対角のすべてから λ を引き忘れる。'), rel: ['det', 'matrix'] },
    { id: 'partial', lv: 'uni', t: tr('t.partial-derivatives.be6a5c', 'Partial derivatives', '偏微分'), one: tr('t.for-a-function-of-several.4fc04e', 'For a function of several variables: the derivative with respect to one, the others held constant.', '文字が複数ある関数を、1 つの文字で微分（ほかは止めて考える）。'), life: tr('t.how-the-area-of-a-box-s-base.75c264', 'How the area of a box’s base x·y changes with x alone: ∂(xy)/∂x = y.', '箱の底面積 x·y が x だけで変わる速さ：∂(xy)/∂x = y。'), f: '∂f/∂y,   ∂(x²y)/∂y = x²', ex: ['diff(x^2 y, y)', 'diff(x^2 y, x)'], err: tr('t.treating-the-other-letters.f896b6', 'Treating the other variables as 0 instead of as constants.', 'ほかの文字を定数ではなく 0 として扱う。'), rel: ['diff', 'graph3d'] },
    { id: 'graph3d', lv: 'uni', t: tr('t.surfaces-z-f-x-y.d99acb', 'Surfaces z = f(x, y)', '曲面 z = f(x, y)'), one: tr('t.a-height-for-every-point-x-y.2f3991', 'A height for every point (x, y): a landscape you can turn around.', '点 (x, y) ごとの高さ。回して見られる地形のような面です。'), life: tr('t.a-map-of-heights-or-the-cost.6889e6', 'A map of heights, or the cost of a product as two prices change.', '地図の標高や、2 つの値段で決まる費用のグラフ。'), f: 'z = x² + y²  (a bowl)', ex: ['3^2 + 4^2'], err: tr('t.reading-it-from-one-side.67652b', 'Reading it from one side only: turn it to see its shape.', '一方向からだけ見る：回して形を確かめます。'), rel: ['graph', 'partial'] },
    { id: 'area2d', lv: 'uni', t: tr('t.area-between-curves-and-arc.b262e3', 'Area between curves and arc length', '曲線間の面積と曲線の長さ'), one: tr('t.integrate-the-top-curve.8b7626', 'Integrate the top curve minus the bottom one; a length adds up tiny straight pieces.', '上の曲線 − 下の曲線を積分します。長さは小さな直線を足し合わせます。'), life: tr('t.the-area-of-a-curved-garden.1d860e', 'The area of a curved garden bed, or the length of a cable that sags.', '曲がった花壇の面積や、たるんだケーブルの長さ。'), f: 'S = ∫ₐᵇ (f − g) dx,   L = ∫ₐᵇ √(1 + f′²) dx', ex: ['integrate(x - x^2, 0, 1)', 'integrate(sqrt(1 + (2x)^2), 0, 1)'], err: tr('t.not-finding-where-the-curves.a40404', 'Not finding where the curves cross: the top and bottom can swap.', '交点を求めない：上と下が入れ替わることがある。'), rel: ['int', 'revolution'], g: ['x - x^2', -0.2, 1.2], tool: 'area2d' },
    { id: 'revolution', lv: 'uni', t: tr('t.solids-of-revolution.df876b', 'Solids of revolution', '回転体の体積'), one: tr('t.a-curve-turned-around-an.4cf569', 'A curve turned around an axis makes a solid; add up thin discs of area πy².', '曲線を軸のまわりに回してできる立体。面積 πy² の薄い円板を足します。'), life: tr('t.vases-bottles-and-turned.6eec3a', 'Vases, bottles and turned parts on a lathe.', '花瓶やびん、旋盤で削った部品。'), f: 'V = π ∫ₐᵇ f(x)² dx', ex: ['pi × integrate(x, 0, 4)', 'pi × integrate((sqrt(4 - x^2))^2, -2, 2)'], err: tr('t.forgetting-to-square-f-x-or.22246b', 'Forgetting to square f(x), or the π.', 'f(x) の 2 乗や π を忘れる。'), rel: ['int', 'solids', 'profile'], g: ['sqrt(x)', 0, 4], tool: 'revolution' },
    { id: 'price', lv: 'work', t: tr('t.discount-and-tax.cc34e2', 'Discount and tax', '割引と税'), one: tr('t.a-discount-multiplies-by-1-d.00d9bc', 'A discount multiplies by (1 − d), a tax by (1 + t), one after the other.', '割引は (1 − d) 倍、税は (1 + t) 倍。順にかけます。'), life: tr('t.2980-with-20-off-and-10-tax.b009bf', '2980 with 20% off and 10% tax: 2980 × 0.8 × 1.1 = 2622.4.', '2980 円の 2 割引に消費税 10%：2980 × 0.8 × 1.1 = 2622.4 円。'), f: 'P × (1 − d) × (1 + t)', ex: ['2980 × 0.8 × 1.1', '1100 / 1.1'], err: tr('t.taking-the-tax-off-by.028d05', 'Taking the tax off by subtracting 10%: 1100 − 10% = 990, but the price before tax is 1100 / 1.1 = 1000.', '税抜きを 10% 引きで出す：1100 − 10% = 990 だが、税抜きは 1100 / 1.1 = 1000。'), rel: ['percent', 'unitprice'], tool: 'price' },
    { id: 'unitprice', lv: 'work', t: tr('t.unit-price.3c6c77', 'Unit price', '単価'), one: tr('t.price-divided-by-amount.db82fc', 'Price divided by amount: compare per 100 g or per liter.', '値段 ÷ 量。100 g あたりや 1 L あたりで比べます。'), life: tr('t.500-g-for-398-or-1-2-kg-for.d27af1', '500 g for 398 or 1.2 kg for 898: 79.6 and 74.8 per 100 g; the big pack is cheaper.', '500 g 398 円と 1.2 kg 898 円：100 g あたり 79.6 円と 74.8 円で大袋が安い。'), f: tr('t.unit-price-price-amount.c9ec2f', 'unit price = price / amount', '単価 = 値段 ÷ 量'), ex: ['398 / 500 × 100', '898 / 1200 × 100'], err: tr('t.comparing-grams-with.b0a727', 'Comparing grams with kilograms without converting.', 'g と kg をそろえずに比べる。'), rel: ['price', 'frac'], tool: 'unitprice' },
    { id: 'split', lv: 'work', t: tr('t.splitting-a-bill.d4d455', 'Splitting a bill', '割り勘'), one: tr('t.total-divided-by-people.ed1961', 'Total divided by people; rounding up leaves a little over.', '合計 ÷ 人数。切り上げると少し余ります。'), life: tr('t.12800-for-6-people-2133-3-so.10ec3c', '12800 for 6 people: 2133.3…, so 2200 each leaves 400 over.', '12800 円を 6 人で：2133.3… なので 1 人 2200 円だと 400 円余る。'), f: 'ceil(total / n / 100) × 100', ex: ['12800 / 6', 'ceil(12800 / 6 / 100) × 100', '2200 × 6 - 12800'], err: tr('t.rounding-each-share-down-the.2afdc6', 'Rounding each share down: the total is then short.', '1 人分を切り捨てる：合計が足りなくなる。'), rel: ['round', 'mod'], tool: 'split' },
    { id: 'loan', lv: 'work', t: tr('t.loans-equal-monthly-payments.f4dde0', 'Loans: equal monthly payments', 'ローン（元利均等返済）'), one: tr('t.each-payment-is-the-same-at.84cc2e', 'Each payment is the same; at first most of it is interest, later most is the loan itself.', '毎月の返済額は同じ。初めは利息が多く、後になるほど元金が多くなります。'), life: tr('t.30-million-at-1-a-year-over.26de98', '30 million at 1% a year over 35 years: about 84686 a month.', '3000 万円を年 1%、35 年で借りると月約 84686 円。'), f: 'M = P r (1 + r)ⁿ / ((1 + r)ⁿ − 1),  r = year rate / 12', ex: ['30000000 × (0.01/12) × (1 + 0.01/12)^420 / ((1 + 0.01/12)^420 - 1)'], err: tr('t.using-the-yearly-rate-as-the.909812', 'Using the annual rate as the monthly one: divide it by 12.', '年利をそのまま月利に使う：12 で割ります。'), rel: ['savings', 'pow', 'seq'], tool: 'loan' },
    { id: 'savings', lv: 'work', t: tr('t.saving-and-compound-interest.2d22d1', 'Saving and compound interest', '積立と複利'), one: tr('t.interest-earns-interest-the.3ed2fa', 'Interest earns interest: the money grows by a factor (1 + r) each period.', '利息にも利息がつきます。毎期 (1 + r) 倍に増えます。'), life: tr('t.1-million-at-5-for-20-years.be02d3', '1 million at 5% for 20 years becomes 1000000 × 1.05²⁰ ≈ 2.65 million.', '100 万円を年 5% で 20 年：1000000 × 1.05²⁰ ≈ 265 万円。'), f: 'A = P (1 + r)ⁿ,   monthly a: A = a((1 + r)ⁿ − 1) / r', ex: ['1000000 × 1.05^20', '10000 × ((1 + 0.03/12)^240 - 1) / (0.03/12)', '72 / 6'], err: tr('t.simple-and-compound-interest.7a7acd', 'Simple and compound interest differ more and more with time: 5% for 20 years is ×2.65, not ×2.', '単利と複利の差は年とともに広がる：5% で 20 年は 2 倍ではなく 2.65 倍。'), rel: ['pow', 'ln', 'loan', 'yield'], tool: 'savings' },
    { id: 'date', lv: 'work', t: tr('t.days-between-dates.2b8286', 'Days between dates', '日付の計算'), one: tr('t.count-days-across-months-of.35f45a', 'Count days across months of different lengths and leap years; the weekday repeats every 7 days.', '長さの違う月やうるう年をまたいで日数を数えます。曜日は 7 日ごとにくり返します。'), life: tr('t.from-1-april-to-30-june.8fe68f', 'From 1 April to 30 June there are 90 days; 90 mod 7 = 6.', '4 月 1 日から 6 月 30 日までは 90 日。90 mod 7 = 6。'), f: tr('t.leap-year-divisible-by-4-not.42e355', 'leap year: divisible by 4, not by 100 unless by 400', 'うるう年：4 で割り切れ、100 で割り切れない（400 で割り切れれば例外）'), ex: ['30 + 31 + 30 - 1', 'mod(90, 7)'], err: tr('t.counting-both-the-first-and.be2002', 'Counting both the first and the last day, or neither: say which you mean.', '初日と最終日の両方を数えるか、どちらも数えないか：どちらかを決めます。'), rel: ['mod', 'time'], tool: 'date' },
    { id: 'time', lv: 'work', t: tr('t.hours-and-minutes.6ae1f9', 'Hours and minutes', '時間の計算'), one: tr('t.time-counts-in-60s-1-h-60.003e38', 'Time counts in 60s: 1 h = 60 min, 1 min = 60 s.', '時間は 60 で繰り上がります：1 時間 = 60 分、1 分 = 60 秒。'), life: tr('t.work-from-9-15-to-17-45-with.f1632e', 'Work from 9:15 to 17:45 with a 1 h break: 7.5 h, which is 7 h 30 min.', '9:15 から 17:45、休憩 1 時間：7.5 時間 = 7 時間 30 分。'), f: 'h + m/60 + s/3600', ex: ['(17 + 45/60) - (9 + 15/60) - 1', '7.5 h to min', '100 min to h'], err: tr('t.1-5-hours-is-1-h-30-min-not.61a43e', '1.5 hours is 1 h 30 min, not 1 h 50 min.', '1.5 時間は 1 時間 50 分ではなく 1 時間 30 分。'), rel: ['date', 'units'], tool: 'time' },
    { id: 'pnl', lv: 'work', t: tr('t.profit-and-loss-of-a-stock.981066', 'Profit and loss of a stock', '株の損益'), one: tr('t.sell-price-buy-price-shares.f643fc', '(sell price − buy price) × shares − fees; tax is taken from a gain.', '（売値 − 買値）× 株数 − 手数料。利益には税がかかります。'), life: tr('t.100-shares-bought-at-1500.c125da', '100 shares bought at 1500, sold at 1680, 220 fees: 17780 before tax.', '1500 円で 100 株買い 1680 円で売る、手数料 220 円：税引前 17780 円。'), f: '(S − B) × n − fees', ex: ['(1680 - 1500) × 100 - 220', '17780 × (1 - 0.20315)'], err: tr('t.forgetting-the-fees-and-the.c999a4', 'Forgetting the fees and the tax when comparing with a bank account.', '預金と比べるときに手数料と税を忘れる。'), rel: ['avgcost', 'percent', 'yield'], tool: 'pnl' },
    { id: 'avgcost', lv: 'work', t: tr('t.average-cost.8b719d', 'Average cost', '平均取得単価'), one: tr('t.a-weighted-mean-the-total.1aca64', 'A weighted mean: the total paid divided by the total shares.', '加重平均：払った合計 ÷ 株数の合計です。'), life: tr('t.100-at-1200-and-300-at-1000.e724bd', '100 at 1200 and 300 at 1000: (120000 + 300000) / 400 = 1050.', '1200 円で 100 株、1000 円で 300 株：(120000 + 300000) / 400 = 1050 円。'), f: 'Σ(pᵢ nᵢ) / Σ nᵢ', ex: ['(1200 × 100 + 1000 × 300) / 400', '(1200 + 1000) / 2'], err: tr('t.taking-the-plain-mean-of-the.c77a1e', 'Taking the plain mean of the prices (1100) without the numbers of shares.', '株数を考えずに値段の平均（1100）をとる。'), rel: ['stats', 'pnl'], tool: 'avgcost' },
    { id: 'margin', lv: 'work', t: tr('t.margin-maintenance-ratio.75d12a', 'Margin: maintenance ratio', '信用取引の維持率'), one: tr('t.your-money-deposit-plus-the.c406d0', 'Your money (deposit plus the profit or loss) divided by the size of the position.', '自分のお金（保証金 + 評価損益）÷ 建玉の大きさ。'), life: tr('t.1-million-deposit-3-million.fd8f4f', '1 million deposit, 3 million position, −400000: (1000000 − 400000) / 3000000 = 20%.', '保証金 100 万円で 300 万円の建玉、評価損 40 万円：(1000000 − 400000) / 3000000 = 20%。'), f: '(deposit + P/L) / position', ex: ['(1000000 - 400000) / 3000000 to %'], err: tr('t.leverage-works-both-ways-a.aad17f', 'Leverage works both ways: a 10% fall with ×3 is −30% of your money.', 'てこは両方向にはたらく：3 倍で 10% 下がると自分のお金の −30%。'), rel: ['possize', 'carry', 'percent'], tool: 'margin' },
    { id: 'possize', lv: 'work', t: tr('t.position-size-from-a-stop.65a900', 'Position size from a stop', '損切りから株数'), one: tr('t.shares-the-money-you-accept.db409b', 'Shares = the money you accept to lose ÷ the loss per share at the stop.', '株数 = 許せる損失 ÷ 損切りでの 1 株あたりの損。'), life: tr('t.risk-20000-buy-at-2500-stop.369962', 'Risk 20000, buy at 2500, stop at 2400: 20000 / 100 = 200 shares.', '損失 2 万円まで、2500 円で買い 2400 円で損切り：20000 / 100 = 200 株。'), f: 'n = R / (entry − stop)', ex: ['20000 / (2500 - 2400)', '(2800 - 2500) / (2500 - 2400)'], err: tr('t.forgetting-that-a-gap-down.149bee', 'Forgetting that a gap down can pass the stop: the loss can be larger.', '窓を開けて下がると損切りを飛び越えることがある：損は大きくなりうる。'), rel: ['margin', 'pnl'], tool: 'possize' },
    { id: 'yield', lv: 'work', t: tr('t.yield-per-pbr-and-growth.fc2254', 'Yield, PER, PBR and growth', '利回り・PER・PBR・成長率'), one: tr('t.ratios-that-compare-a-price.3281f6', 'Ratios that compare a price with what it earns or owns; growth over years is a geometric mean.', '株価を利益や資産と比べる比。何年もの成長率は相乗平均で出します。'), life: tr('t.a-price-of-2000-with-a.0ef1bf', 'A price of 2000 with a dividend of 60: 3% yield; 100 to 150 in 5 years: about 8.4% a year.', '株価 2000 円で配当 60 円：利回り 3%。5 年で 100 → 150 は年約 8.4%。'), f: 'yield = D / P,   PER = P / EPS,   CAGR = (end / start)^(1/n) − 1', ex: ['60 / 2000 to %', '(150 / 100)^(1/5) - 1', '2000 / 125'], err: tr('t.averaging-yearly-growth.9629ec', 'Taking the plain average of annual growth rates: +50% then −50% is −25%, not 0.', '年ごとの成長率をそのまま平均する：+50% のあと −50% は 0 ではなく −25%。'), rel: ['savings', 'pnl', 'prod'], tool: 'yield' },
    { id: 'carry', lv: 'work', t: tr('t.interest-by-the-day.970884', 'Interest by the day', '日割りの金利'), one: tr('t.amount-yearly-rate-days-365.e3a019', 'Amount × annual rate × days / 365.', '金額 × 年率 × 日数 / 365。'), life: tr('t.3-million-on-margin-at-2-8.237c63', '3 million on margin at 2.8% for 45 days: 3000000 × 0.028 × 45 / 365 ≈ 10356.', '300 万円の信用買い、年 2.8% で 45 日：3000000 × 0.028 × 45 / 365 ≈ 10356 円。'), f: 'A × r × d / 365', ex: ['3000000 × 0.028 × 45 / 365'], err: tr('t.counting-the-days-wrong.c0c0cb', 'Counting the days wrong: brokers often count both the start and the settlement day.', '日数の数え間違い：証券会社は受渡日を含めて数えることが多い。'), rel: ['margin', 'date', 'percent'], tool: 'carry' },
    { id: 'fxstock', lv: 'work', t: tr('t.foreign-stocks-and-exchange.a982e8', 'Foreign stocks and exchange rates', '外国株と為替'), one: tr('t.your-return-combines-the.fa1384', 'Your return combines the stock and the currency: (1 + a)(1 + b) − 1.', 'リターンは株と為替のかけ算：(1 + a)(1 + b) − 1。'), life: tr('t.the-stock-10-and-the-dollar.53d058', 'The stock +10% and the dollar −5% against your money: 1.1 × 0.95 − 1 = +4.5%.', '株が +10%、ドルが −5%：1.1 × 0.95 − 1 = +4.5%。'), f: 'value = price × shares × rate', ex: ['1.1 × 0.95 - 1', '185.5 × 20 × 150'], err: tr('t.adding-the-two-changes-10-5.6c9767', 'Adding the two changes (10% − 5% = 5%) instead of multiplying them.', '2 つの変化を足す（10% − 5% = 5%）：かけ算で重ねます。'), rel: ['prod', 'units', 'pnl'], tool: 'fxstock' },
    { id: 'tanks', lv: 'work', t: tr('t.liquid-in-a-tank.19b962', 'Liquid in a tank', '容器の液量'), one: tr('t.in-a-lying-cylinder-the.efb149', 'In a lying cylinder the liquid’s cross-section is a segment of a circle; times the length gives the volume.', '横置きの円柱では液の断面は弓形。長さをかけると体積です。'), life: tr('t.a-tank-1-m-wide-and-2-m-long.033571', 'A tank 1 m wide and 2 m long, filled 0.25 m high, holds about 0.31 m³ (307 L).', '直径 1 m、長さ 2 m のタンクに高さ 0.25 m：約 0.31 m³（307 L）。'), f: 'V = L (r² acos((r − h)/r) − (r − h)√(2rh − h²))', ex: ['pi × 0.5^2 × 2', 'pi × 0.5^2 × 2 / 2'], err: tr('t.taking-the-level-as-a-share.a03283', 'Taking the level as a share of the volume: half the height is half full only in the middle.', '液面の高さの割合を体積の割合とする：高さ半分で半分になるのは真ん中だけ。'), rel: ['solids', 'int', 'sections'], tool: 'tanks' },
    { id: 'sections', lv: 'work', t: tr('t.volume-from-measured.ef3e99', 'Volume from measured sections', '測った断面から体積'), one: tr('t.areas-measured-at-steps.dd40c5', 'Areas measured at steps along a length, added like an integral (trapezoid or Simpson).', '長さ方向に一定間隔で測った断面積を、積分のように足し合わせます（台形・シンプソン）。'), life: tr('t.earth-for-a-road-sections-of.1e1430', 'Earth for a road: sections of 12, 15 and 11 m² every 20 m: about 20 × (12 + 2 × 15 + 11) / 2 = 530 m³.', '道路の土量：20 m ごとに 12・15・11 m²：約 20 × (12 + 2 × 15 + 11) / 2 = 530 m³。'), f: 'V ≈ h (A₀/2 + A₁ + … + Aₙ/2)', ex: ['20 × (12 + 2 × 15 + 11) / 2', '20 / 3 × (12 + 4 × 15 + 11)'], err: tr('t.steps-that-are-too-wide-for.3f052c', 'Steps that are too wide for a shape that changes quickly: measure more often.', '形が急に変わるのに間隔が広すぎる：もっと細かく測ります。'), rel: ['int', 'tanks', 'profile'], tool: 'sections' },
    { id: 'profile', lv: 'work', t: tr('t.solid-from-a-measured.e975c2', 'Solid from a measured profile', '輪郭から回転体'), one: tr('t.diameters-measured-along-an.d19378', 'Diameters measured along an axis; each step is a frustum of a cone.', '軸に沿って測った直径。各区間を円錐台として足します。'), life: tr('t.a-vase-diameters-8-12-and-6.fdb804', 'A vase: diameters 8, 12 and 6 cm every 10 cm hold about 1.6 L.', '花瓶：10 cm ごとに直径 8・12・6 cm で約 1.6 L。'), f: 'V = π h (d₁² + d₁d₂ + d₂²) / 12', ex: ['pi × 10 × (8^2 + 8 × 12 + 12^2) / 12 + pi × 10 × (12^2 + 12 × 6 + 6^2) / 12'], err: tr('t.using-the-radius-in-a.cca4cb', 'Using the radius in a formula written for the diameter (or the other way).', '直径の式に半径を入れる（またはその逆）。'), rel: ['revolution', 'solids', 'sections'], tool: 'profile' },
    { id: 'memo', lv: 'work', t: tr('t.names-and-totals-in.f01f13', 'Names and totals in calculation notes', '計算メモの名前と合計'), one: tr('t.a-name-holds-a-value-rent.daada9', 'A name holds a value (rent = 85000) and later lines use it; a total adds the lines above.', '名前に値を入れ（家賃 = 85000）、下の行で使います。合計は上の行を足します。'), life: tr('t.rent-electricity-and-water.2ba707', 'Rent, electricity and water, then the total and × 12 for a year.', '家賃・電気・水道、合計、× 12 で 1 年分。'), f: 'total = Σ lines,   ans = the line above', ex: ['85000 + 6200 + 3100', '(85000 + 6200 + 3100) × 12'], err: tr('t.changing-a-value-and.f0f1aa', 'Changing a value and forgetting that the lines below follow it: here they do.', '値を変えたとき下の行も変わることを忘れる（このメモでは自動で変わります）。'), rel: ['order', 'stats'], tool: 'memo' }
  ];
  // the functions of the list that have a card of their own
  const FN_CARD = {'sqrt': 'sqrt', 'root': 'sqrt', 'cbrt': 'cbrt', 'abs': 'abs', 'round': 'round', 'trunc': 'round', 'floor': 'round', 'ceil': 'round', 'gcd': 'gcd', 'lcm': 'gcd', 'isprime': 'factors', 'nextprime': 'factors', 'prevprime': 'factors', 'mod': 'mod', 'rem': 'mod', 'solve': 'eqlin', 'multisolve': 'system', 'solve2': 'system', 'hypot': 'pythag', 'sin': 'sin', 'cos': 'cos', 'tan': 'tan', 'asin': 'asin', 'acos': 'asin', 'atan': 'asin', 'arcsin': 'asin', 'arccos': 'asin', 'arctan': 'asin', 'atan2': 'asin', 'deg': 'rad', 'rad': 'rad', 'log10': 'log', 'log2': 'log', 'log': 'log', 'ln': 'ln', 'exp': 'exp', 'factorial': 'fact', 'gamma': 'fact', 'comb': 'comb', 'perm': 'comb', 'binomial': 'comb', 're': 'complex', 'im': 'complex', 'arg': 'complex', 'conj': 'complex', 'sum': 'seq', 'diff': 'diff', 'deriv': 'diff', 'integrate': 'int', 'dot': 'vec', 'cross': 'vec', 'norm': 'vec', 'magnitude': 'vec', 'mean': 'stats', 'stdev': 'stats', 'median': 'stats', 'var': 'stats', 'variance': 'stats', 'stdevs': 'stats', 'limit': 'limit', 'taylor': 'taylor', 'product': 'prod', 'dsolve': 'dsolve', 'transpose': 'matrix', 'identity': 'matrix', 'matrix': 'matrix', 'det': 'det', 'inverse': 'inverse', 'inv': 'inverse', 'eigenvalues': 'eigen', 'eigenvectors': 'eigen', 'days': 'date', 'weekday': 'date'};
  // ---- (1.18.0, ⑥) "The math of this calculation": the request of 11-29 19:44 (the owner: "I often do not understand the
  // math of the calculations the calculator does") and the owner's choice of 11-30 ("Learn" in the menu ☰). A card for every
  // calculation QCalc does: 72 written by hand (the keys, the forms and every tool), each with what it is in one sentence, an
  // example from everyday life, the formula and a small graph, examples worked out by the engine (a tap puts one into the
  // input field), a mistake often made and the calculations it leads to; and for the other functions of the engine a card
  // made from the list (its name, how it is written, an example the engine worked out, a small graph). "📖 Learn" in the menu:
  // the cards by level (junior high, high school, university, work) with a search; a card also opens from a key touched and
  // held (sin, √, ∫ …), from 📖 in the lists, and from "?" of a tool (with its user manual one tap further). Free.
  const LEARN_LEVELS = () => [['jh', tr('t.junior-high.8a156c', 'Junior high', '中学')], ['hs', tr('t.high-school.381bfc', 'High school', '高校')], ['uni', tr('t.university.715432', 'University', '大学')], ['work', tr('t.work-and-life.a806cc', 'Work and life', '仕事')], ['it', tr('t.it-math.45cfe5', 'IT math', 'IT の数学')], ['app', tr('t.using-qcalc.64c556', 'Using QCalc', 'QCalc を使いこなす')], ['sym', tr('t.symbols.22ad66', 'Symbols', '記号')]]; // ((2.2.0, D-054 S3) the dictionary of symbols
  // the section of the user manual of a tool ("?") → its card; and the section of each card for "How to use"
  const SECTION_CARD = { 'graph-2d': 'graph', 'graph-3d': 'graph3d', 'volume-3d': 'graph3d', 'shapes-3d': 'solids', solid: 'revolution', 'area-length': 'area2d', tanks: 'tanks',
    shapes: 'flat', notes: 'memo', stats: 'stats', convert: 'units', currencies: 'units', physics: 'physics', practice: 'practice', price: 'price', percent: 'percent',
    'unit-price': 'unitprice', split: 'split', loan: 'loan', savings: 'savings', dates: 'date', times: 'time', pnl: 'pnl', 'avg-cost': 'avgcost', margin: 'margin',
    'position-size': 'possize', yield: 'yield', carry: 'carry', 'fx-stock': 'fxstock', profile: 'profile', measured: 'sections' };
  const CARD_SECTION = { diff: 'calculus', int: 'calculus', limit: 'calculus', seq: 'calculus', prod: 'calculus', dsolve: 'calculus', taylor: 'calculus', partial: 'calculus',
    eqlin: 'equations', system: 'equations', quad: 'equations', matrix: 'matrices', det: 'matrices', inverse: 'matrices', eigen: 'matrices', solids: 'shapes' };
  for (const [s, c] of Object.entries(SECTION_CARD)) if (!(c in CARD_SECTION)) CARD_SECTION[c] = s;
  const cardOf = (id) => LEARN_CARDS().find((c) => c.id === id) || APP_CARDS().find((c) => c.id === id) || null;
  const levelName = (lv) => (LEARN_LEVELS().find((l) => l[0] === lv) || [])[1] || '';
  function openLearn() {
    const p = panel('learn', tr('t.learn-the-math-of-each.acd350', 'Learn: the math of each calculation', '学ぶ：計算の数学'), (p) => {
      const saved = store.get('qalc.learn', null) || {};
      let lv = ['jh', 'hs', 'uni', 'work', 'it', 'app', 'sym'].indexOf(saved.lv) >= 0 ? saved.lv : 'jh';
      const search = el('input', { class: 'search', type: 'search', autocomplete: 'off', placeholder: tr('t.search-the-cards-sin-loan.68257c', 'Search the cards (sin, loan, area…)', 'カードを検索（sin・ローン・面積…）'), 'aria-label': tr('t.search-the-cards.a7b5de', 'Search the cards', 'カードを検索') });
      const seg = el('div', { class: 'seg learn-seg', role: 'group', 'aria-label': tr('t.school-level.19bc92', 'School level', '段階') });
      const count = el('div', { class: 'count' });
      const list = el('div', { class: 'learn-list' });
      const draw = () => {
        const q = toolNorm(search.value);
        for (const b of seg.children) { const on = !q && b.dataset.lv === lv; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
        // (2.0.0, item 27) the tab of IT math: the fields with their tools, cards and practice problems
        if (!q && lv === 'sym') { symDictInto(list, count); return; } // ((2.2.0, D-054 S3) the dictionary of symbols
        if (!q && lv === 'it') { list.textContent = ''; count.textContent = trf('t.fields.7d2ecf', '{0} fields', '{0} 分野', itIndexInto(list, '')); return; }
        const cards = LEARN_CARDS().concat(APP_CARDS()).filter((c) => (q ? toolNorm([c.id, c.t, c.one, c.life || '', c.f || '', c.where || ''].join(' ')).indexOf(q) >= 0 : c.lv === lv));
        if (q) { const at = (c) => { const t = toolNorm(c.t); return t === q ? 0 : t.startsWith(q) ? 1 : t.includes(q) ? 2 : 3; }; cards.sort((x, y) => at(x) - at(y)); } // (the card called so first)
        count.textContent = trf('t.cards.4b2e60', '{0} cards', '{0} 枚', cards.length);
        list.textContent = '';
        for (const c of cards) {
          const b = tapButton({ class: 'learn-row', 'data-card': c.id }, () => openCard(c.id));
          b.append(el('span', { class: 'learn-t' }, c.t, ...(c.pro ? [el('span', { class: 'lc-pro', text: 'Pro' })] : [])), el('span', { class: 'learn-one', text: (q ? levelName(c.lv) + tr('t.x.d3dacf', ' · ', '・') : '') + c.one }));
          list.append(b);
        }
      };
      for (const [k, name] of LEARN_LEVELS()) seg.append(tapButton({ 'data-lv': k, text: name }, () => { lv = k; search.value = ''; store.persist('qalc.learn', { lv }); draw(); }));
      search.addEventListener('input', debounce(draw, 120));
      p.body.append(search, seg, count, list, el('div', { class: 'form-hint learn-hint', text: tr('t.a-card-also-opens-when-you.78941a', 'A card also opens when you touch and hold a key (sin, √, ∫ …), from 📖 in the lists, and from "?" in a tool.', 'キー（sin・√・∫ など）の長押し、一覧の 📖、道具の「？」からもカードが開きます。') }));
      draw();
    });
    return p;
  }
  // a small graph of f(x) from a to b (the engine's values, in radians); false when there is not enough to draw
  async function cardGraph(box, fx, a, b) {
    const r = await Bridge.send('plot', { exprs: [fx], min: String(a), max: String(b), steps: 160, var: 'x', opts: engineOpts.shown({ angle: 'rad' }), timeout: 3000 });
    if (!r.ok || !Array.isArray(r.series) || !r.series[0]) return false;
    const s = r.series[0], ys = s.y.filter((y) => y !== null && isFinite(y)).sort((p, q) => p - q);
    if (ys.length < 10) return false;
    let y0 = ys[Math.floor(ys.length * 0.03)], y1 = ys[Math.ceil(ys.length * 0.97) - 1];
    if (!(y1 > y0)) { y0 -= 1; y1 += 1; }
    const pad = (y1 - y0) * 0.1; y0 -= pad; y1 += pad;
    const c = el('canvas', { class: 'lc-graph', 'aria-hidden': 'true' });
    box.textContent = ''; // await-ok: the engine answers in order: the newest graph's answer comes last
    box.append(c);
    const paint = () => {
    const W = c.clientWidth || 300, H = 130, dpr = window.devicePixelRatio || 1;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    g.scale(dpr, dpr);
    const X = (x) => (x - a) / (b - a) * W, Y = (y) => H - (y - y0) / (y1 - y0) * H;
    g.strokeStyle = cs.getPropertyValue('--line').trim() || '#ccc'; g.lineWidth = 1;
    g.beginPath();
    if (a < 0 && b > 0) { g.moveTo(X(0), 0); g.lineTo(X(0), H); }
    if (y0 < 0 && y1 > 0) { g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); }
    g.stroke();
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
    box.append(el('div', { class: 'lc-graph-cap', text: 'y = ' + prettyExpr(toDisplay(fx)) + tr('t.x-from.e24053', '  (x from ', '（x は ') + toDisplay(String(a)).replace('-', '−') + tr('t.to.3a59c4', ' to ', ' 〜 ') + toDisplay(String(b)).replace('-', '−') + tr('t.x.e7064f', ')', '）') }));
    return true;
  }
  // an example row: the expression and the engine's answer (as the calculator works it out); a tap puts it into the input field
  // ((2.2.0, QRF-49 of ChatGPT's review) sent: the expression for the engine when it is not the one shown and put into the field (the
  // slider of Σ: sum(k^2, k, 1, n) in the field, which engineForm sends as sum(\k^2, 1, n, \k))
  // ((2.2.1, fix/symdict-angle-221, SD-1) o.rad: worked out in radians whatever the settings, and said (o.note); o.put: what the field gets)
  function cardExample(list, expr, live, sent, o = {}) {
    const val = el('span', { class: 'lc-ex-v', text: tr('t.calculating.c57377', 'Calculating…', '計算中…') });
    const row = tapButton({ class: 'lc-ex', 'data-ex': expr }, () => useExample(toDisplay(o.put ? o.put() : expr)));
    // shown with the real minus sign (−); the input field gets the expression as it is
    const shown = prettyExpr(toDisplay(expr)).replace(/(^|[\s(])-(?=[\s\d(\p{L}])/gu, '$1−') + (o.note || '');
    row.append(el('span', { class: 'lc-ex-e', text: shown }), val);
    list.append(row);
    return Bridge.send('calc', { expr: sent || expr, opts: engineOpts.shown({ mixed_units: false }, o.rad ? { angle: 'rad' } : {}), timeout: 4000 }).then((r) => { // shown-only: an example on a card
      if (!live()) return false;
      const k = kindOf(r);
      if (!came(r) || (k.kind === 'novalue' && k.why === 'error')) { row.remove(); return false; }
      val.textContent = '';
      showResult(val, resultText(r));
      row.dataset.res = r.result;
      row.setAttribute('aria-label', shown + ' ' + resultText(r) + tr('t.put-it-into-the-input-field.0833d2', ': put it into the input field', '：入力欄に入れる'));
      return true;
    });
  }
  const cardSection = (title, ...kids) => el('section', { class: 'lc-sec' }, el('h3', { class: 'lc-h', text: title }), ...kids);
  // ---- ((2.2.0, D-054 S3) the dictionary of symbols, the level "Symbols" of Learn: the symbol of the day, practice with cards (§7), the
  // fields of the ledger with their overviews and symbols, a card for each symbol (core/src/symbols.ts; the texts and examples in
  // app/assets/symdict/<lang>.js from manual/symbols/dict.json, loaded when the dictionary is first opened, not at the start; English
  // where the language has none yet)
  const symDictLoad = QalcCore.async.once(() => new Promise((res, rej) => {
    const one = (l) => {
      const sc = document.createElement('script');
      sc.src = 'symdict/' + l + '.js';
      sc.onload = () => (window.QCSymDict && window.QCSymDict[l] ? res(window.QCSymDict[l]) : rej(new Error('symdict ' + l)));
      sc.onerror = () => (l === 'en' ? rej(new Error('symdict')) : one('en'));
      document.head.append(sc);
    };
    one(document.documentElement.lang || 'en');
  }));
  // (fix/symdict-practice, SY-1) each symbol of the ledger once: a record kept with a symbol twice ("I knew it" after all were learned,
  // before the fix) is counted as it should be, never over the 183
  const symLearned = () => { const v = store.get('qalc.symlearned', []); return Array.isArray(v) ? Array.from(new Set(v.filter((x) => typeof x === 'string' && QalcCore.symbols.symbolById(x)))) : []; };
  function symDictInto(list, count) {
    const sy = QalcCore.symbols, lang = document.documentElement.lang;
    count.textContent = trf('t.symbols.59f7fb', '{0} symbols', '{0} 個の記号', sy.SYMBOLS.length);
    // (another level chosen in the meantime: the list is not this one's any more, QC.listing)
    QC.listing(list, { wait: tr('t.loading.33ce41', 'Loading…', '読み込み中…'), failed: tr('t.the-dictionary-could-not-be.776108', 'The dictionary could not be opened', '辞典を開けませんでした'), again: tr('t.try-again.042c86', 'Try again', 'もう一度読み込む') }, symDictLoad, (D) => {
      const made = [];
      // the symbol of the day: one of the symbols QCalc computes with, a new one each day (the same all day). (fix/symdict-practice, SY-2)
      // the day of the phone, not of UTC (in Japan it changed at 9 in the morning): the number of the local date
      const d0 = clock.date(), today = Math.floor(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate()) / 86400000); // num-ok: index
      const days = sy.SYMBOLS.filter((s) => s.kind !== 'notation'), s0 = days[today % days.length];
      const day = tapButton({ class: 'sd-day' }, () => openSymCard(s0.id));
      day.append(el('span', { class: 'sd-day-t', text: tr('t.symbol-of-the-day.275a01', 'Symbol of the day', '今日の記号') }), el('span', { class: 'sd-big', text: s0.chars[0] }),
        el('span', { class: 'sd-day-n', text: sy.textIn(s0.name, lang) + ' — ' + (D.s[s0.id] || [''])[0] }));
      const done = symLearned();
      made.push(day, tapButton({ class: 'btn sd-practice', text: tr('t.practice-with-cards.f77c0c', 'Practice with cards', 'カードで練習') + ' (' + done.length + ' / ' + sy.SYMBOLS.length + ')' }, () => openSymPractice()));
      for (const f of sy.FIELDS) {
        const syms = sy.SYMBOLS.filter((s) => s.field === f);
        if (!syms.length) continue;
        const row = el('div', { class: 'sd-syms' });
        for (const s of syms) row.append(tapButton({ class: 'sd-sym' + (done.includes(s.id) ? ' learned' : ''), text: s.chars[0], 'aria-label': sy.textIn(s.name, lang) }, () => openSymCard(s.id)));
        made.push(el('section', { class: 'sd-field' }, el('h3', { class: 'lc-h', text: sy.fieldName(f, lang) }), el('p', { class: 'sd-over', text: D.f[f] || '' }), row));
      }
      return made;
    });
  }
  // an example of a symbol: worked out as the field sends it (readSymbols) by cardExample, shown as typed in the dictionary; a tap puts it into
  // the field (as the engine reads it). One of an angle says "(in radians)" and is worked out in them ((2.2.1, SD-1, the owner's decision of
  // 12-22) until then in the unit of the settings: sin(π/6) (in radians) ≈ 0.0091 in degrees); in another unit the field gets the form with the
  // same answer: sin(π/6 rad), arcsin(1) to rad
  function symExample(list, input, angle) {
    const expr = input, note = angle ? tr('t.in-radians.49f82a', ' (in radians)', '（ラジアンで）') : '';
    const inRad = () => QalcCore.angles.radians(expr, engineOpts.shown().angle, true);
    cardExample(list, expr, () => list.isConnected, undefined, angle ? { rad: true, note, put: inRad } : {});
    const e = list.lastElementChild && list.lastElementChild.querySelector('.lc-ex-e');
    if (e) e.textContent = prettyExpr(toDisplay(input)) + note;
  }
  // (§7) the slider of ∫ and Σ: the upper bound moved, the answer worked out again (cardExample, the newest only) and the area or the bars drawn
  function symSlider(id) {
    const isInt = id === 'integral', c = el('canvas', { class: 'sd-canvas', 'aria-hidden': 'true' }), out = el('div', { class: 'sd-slide-v' });
    const range = el('input', { type: 'range', min: '1', max: '10', step: '1', value: '3', 'aria-label': isInt ? tr('t.the-upper-bound-b.d0b8ee', 'The upper bound b', '上端 b') : tr('t.the-last-n.15c560', 'The last n', '最後の n') });
    const cardGen = QalcCore.async.latest('cardExample');
    const draw = () => {
      // ((QRF-49) Σ: QCalc's form sum(k^2, k, 1, n) shown and put into the field, the engine's order sum(\k^2, 1, n, \k) sent, as engineForm
      // sends what is typed in the field (the engine had said "k is not a valid variable", and the row was not shown))
      const n = range.valueAsNumber, expr = isInt ? 'integrate(x^2, 0, ' + range.value + ')' : 'sum(k^2, k, 1, ' + range.value + ')', g0 = cardGen.next();
      out.textContent = '';
      cardExample(out, expr, () => cardGen.current(g0), isInt ? undefined : 'sum(\\k^2, 1, ' + range.value + ', \\k)'); // (the answer of the newest position only)
      paint(n); onSize(c, () => paint(n));
    };
    const paint = (n) => {
      const W = c.clientWidth || 280, H = 110, dpr = window.devicePixelRatio || 1, g = c.getContext('2d'), col = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#2563eb';
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); g.scale(dpr, dpr); g.fillStyle = col; g.strokeStyle = col; // num-ok: draw
      const X = (x) => W * x / 10, Y = (y) => H - H * y / 100; // num-ok: draw
      if (isInt) {
        g.globalAlpha = 0.35; g.beginPath(); g.moveTo(0, H);
        for (let i = 0; i <= 50; i++) { const x = n * i / 50; g.lineTo(X(x), Y(x * x)); } // num-ok: draw
        g.lineTo(X(n), H); g.closePath(); g.fill(); g.globalAlpha = 1; g.lineWidth = 2; g.beginPath();
        for (let i = 0; i <= 50; i++) { const x = i / 5; if (i) g.lineTo(X(x), Y(x * x)); else g.moveTo(0, H); } // num-ok: draw
        g.stroke();
      } else for (let k = 1; k <= 10; k++) { g.globalAlpha = k <= n ? 0.65 : 0.12; g.fillRect(X(k - 1) + 2, Y(k * k), W / 10 - 4, H - Y(k * k)); } // num-ok: draw
    };
    range.addEventListener('input', draw);
    requestAnimationFrame(draw);
    return el('div', { class: 'sd-slide' }, el('div', { class: 'form-hint', text: isInt ? tr('t.move-the-slider-the-area.8c62dc', 'Move the slider: the area under y = x² from 0 to b', 'スライダーを動かすと、y = x² の 0 から b までの面積') : tr('t.move-the-slider-1-2-n.363725', 'Move the slider: 1² + 2² + … + n² stacked', 'スライダーを動かすと、1² + 2² + … + n² が積み上がる') }), c, range, out);
  }
  // the card of a symbol: its characters, reading, kind (with why for a sign only for writing), summary, trap, examples, related symbols
  function openSymCard(id) {
    const sy = QalcCore.symbols, s = sy.symbolById(id), lang = document.documentElement.lang;
    if (!s) return null;
    return panel('symcard-' + id, s.chars[0] + '  ' + sy.textIn(s.name, lang), (p) => { // (a panel for each symbol: panel() keeps one by its id)
      symDictLoad().then((D) => {
        const [sum, trap, rel, ex] = D.s[id] || ['', '', [], []];
        const kind = s.kind === 'compute' ? tr('t.qcalc-computes-with-it.1fe87d', 'QCalc computes with it', 'QCalc で計算できます') : s.kind === 'split'
          ? tr('t.read-differently-in.f1c76b', 'Read differently in different countries or fields: QCalc takes one reading and says how it read it', '国や分野によって読み方が違う記号です。QCalc は読み方を 1 つに決め、どう読んだかを表示します')
          : tr('t.a-sign-for-writing.a21644', 'A symbol for writing: ', '書くための記号：') + (s.why ? sy.textIn(s.why, lang) : '');
        p.body.append(el('div', { class: 'sd-head' }, el('span', { class: 'sd-big', text: s.chars.join(' ') }),
          el('div', {}, el('div', { class: 'sd-read', text: trf('t.read.d39098', 'Read: {0}', '読み：{0}', sy.textIn(s.reading, lang)) }), el('div', { class: 'sd-kind', text: kind }))),
        el('p', { class: 'sd-sum', text: sum }));
        if (trap) p.body.append(el('p', { class: 'sd-trap', text: '⚠ ' + trap }));
        if (ex.length) { const l = el('div', {}); p.body.append(cardSection(tr('t.examples.eb01bf', 'Examples', '例'), l)); for (const [x, , a] of ex) symExample(l, x, a); }
        if (id === 'integral' || id === 'sum') p.body.append(symSlider(id));
        if (rel.length) p.body.append(cardSection(tr('t.related.917df9', 'Related', '関連'), el('div', { class: 'sd-syms' }, ...rel.map((r) => { const t = sy.symbolById(r); return tapButton({ class: 'sd-sym', text: t.chars[0], 'aria-label': sy.textIn(t.name, lang) }, () => openSymCard(r)); }))));
        // pinned to "My symbols" of the page of symbols (only a symbol with a key)
        if (sy.used([], id).length) {
          const label = () => (sy.pinned(store.get('qalc.sympins', []), id).includes(id) ? tr('t.pin-to-my-symbols.15d2c9', 'Pin to My symbols', '「よく使う記号」に留める') : tr('t.unpin-from-my-symbols.1cf7bc', 'Unpin from My symbols', '「よく使う記号」から外す'));
          const pin = tapButton({ class: 'btn', text: label() }, () => { store.persist('qalc.sympins', sy.pinned(store.get('qalc.sympins', []), id)); pin.textContent = label(); });
          p.body.append(pin);
        }
      });
    });
  }
  // (§7) practice with cards: a symbol, then its name and summary; "I knew it" marks it learned (qalc.symlearned), "Again" shows another.
  // (fix/symdict-practice, SY-1) a symbol is marked once; when all are learned, said, with Practice them again and Start over (Undo)
  function openSymPractice() {
    const sy = QalcCore.symbols, lang = document.documentElement.lang;
    return panel('sympractice', tr('t.practice-with-cards.f77c0c', 'Practice with cards', 'カードで練習'), (p) => {
      symDictLoad().then((D) => {
        const card = el('div', { class: 'sd-card' }), info = el('div', { class: 'count' });
        let again = false; // (all learned, and "Practice them again" chosen)
        const next = () => {
          const done = symLearned(), left = sy.SYMBOLS.filter((s) => !done.includes(s.id)), from = left.length ? left : sy.SYMBOLS;
          info.textContent = trf('t.learned-of.e3e402', 'Learned: {0} of {1}', '覚えた記号：{1} 個のうち {0} 個', done.length, sy.SYMBOLS.length);
          card.textContent = '';
          if (!left.length && !again) {
            const over = () => {
              store.persist('qalc.symlearned', []); next();
              toast.undo(tr('t.the-record-of-the-symbols.d662d8', 'The record of the symbols learned was cleared', '覚えた記号の記録を消しました'), 8000, { before: done, put: () => { store.persist('qalc.symlearned', Array.from(new Set(done.concat(symLearned())))); next(); } }); // (those learned since stay)
            };
            card.append(el('p', { class: 'sd-all', text: trf('t.you-know-all-symbols.73c87e', 'You know all {0} symbols', '{0} 個の記号を全部覚えました', sy.SYMBOLS.length) }),
              el('div', { class: 'sd-marks' }, tapButton({ class: 'btn', text: tr('t.start-over.51dd91', 'Start over', '最初から') }, over),
                tapButton({ class: 'btn primary', text: tr('t.practice-them-again.2bbd2f', 'Practice them again', 'もう一度練習する') }, () => { again = true; next(); })));
            return;
          }
          const s = from[Math.floor(Math.random() * from.length)]; // num-ok: index
          const back = el('div', { class: 'sd-back' }, el('div', { class: 'sd-read', text: sy.textIn(s.name, lang) + ' — ' + sy.textIn(s.reading, lang) }), el('p', { text: (D.s[s.id] || [''])[0] }));
          const marks = el('div', { class: 'sd-marks' }, tapButton({ class: 'btn', text: tr('t.again.fcd761', 'Again', 'もう一度') }, next),
            tapButton({ class: 'btn primary', text: tr('t.i-knew-it.fcc281', 'I knew it', 'わかった') }, () => { const d = symLearned(); store.persist('qalc.symlearned', d.includes(s.id) ? d : d.concat([s.id])); next(); }));
          const show = tapButton({ class: 'btn primary', text: tr('t.show.d97d1e', 'Show', '答えを見る') }, () => { back.hidden = false; marks.hidden = false; show.hidden = true; });
          back.hidden = true; marks.hidden = true;
          card.append(el('div', { class: 'sd-big sd-front', text: s.chars[0] }), back, show, marks);
        };
        p.body.append(info, card);
        next();
      });
    });
  }
  // a handwritten card; sec: the section of the manual it was opened for ("?" of a tool)
  function openCard(id, sec) {
    const c = cardOf(id);
    if (!c) return null;
    QC.now.way('card', id);
    if (c.lv === 'app') return openAppCard(c);
    const p = panel('card-' + id, c.t, (p) => {
      const exList = el('div', { class: 'lc-exs' });
      const graphBox = el('div', { class: 'lc-graph-box' });
      const rel = el('div', { class: 'lc-rel' });
      for (const r of c.rel) { const o = cardOf(r); if (o) rel.append(tapButton({ class: 'area-chip lc-chip', 'data-card': r, text: o.t }, () => openCard(r))); }
      p.acts = el('div', { class: 'tool-acts lc-acts' });
      p.body.append(...[el('div', { class: 'lc-top' }, el('span', { class: 'lc-lv', text: levelName(c.lv) })), el('div', { class: 'lc-one', text: c.one }),
        cardSection(tr('t.from-everyday-life.afc762', 'From everyday life', '身近な例'), el('div', { class: 'lc-text', text: c.life })),
        cardSection(tr('t.the-formula.ee14e6', 'The formula', '式'), el('div', { class: 'lc-f', text: c.f }), graphBox),
        cardSection(tr('t.try-it-worked-out-by-the.8cbaad', 'Try it (worked out by the engine; a tap puts it into the input field)', '試してみる（エンジンで計算。タップで入力欄へ）'), exList),
        cardSection(tr('t.a-mistake-often-made.d67a00', 'Common mistake', 'よくある間違い'), el('div', { class: 'lc-text', text: c.err })),
        c.rel.length ? cardSection(tr('t.related-calculations.50d2d0', 'Related calculations', 'つながる計算'), rel) : null,
        // ((1.18.0, 11-30 06:43) the same calculation in the input field at once, and the key that types it)
        (() => { const hw = cardHow(c); return hw ? el('section', { class: 'lc-sec lc-how' }, hw) : null; })(), p.acts].filter(Boolean));
      const live = () => panelStack.indexOf(p) >= 0 || p.node.isConnected;
      for (const e of c.ex) cardExample(exList, e, live);
      if (c.g) cardGraph(graphBox, c.g[0], c.g[1], c.g[2]).then((ok) => { if (!ok) graphBox.remove(); });
      else graphBox.remove();
    });
    // (each time: "Open the tool" unless it was opened from the tool; "How to use" with the section it was opened for)
    p.acts.textContent = '';
    const section = sec || CARD_SECTION[id];
    const T = c.tool && !sec ? TOOLS.find((t) => t[0] === c.tool) : null;
    if (T) p.acts.append(tapButton({ class: 'btn lc-tool', text: trf('t.open.1145e1', 'Open {0}', '{0} を開く', T[3]) }, () => T[6]()));
    // ((1.18.0, 11-30 06:43) the other way from the "?" of a tool: the graph of its function, or the form that does it)
    else if (!c.tool && c.g) p.acts.append(tapButton({ class: 'btn lc-plot', text: tr('t.see-it-in-the-graph.07df93', 'See it in the graph', 'グラフで見る') }, () => openPlotWith([S.angle === 'rad' ? c.g[0] : c.g[0].replace(/\b(sin|cos|tan)\(x\)/g, '$1(x rad)')], { range: [c.g[1], c.g[2]] })));
    if (!c.tool && CARD_FORM[id] && !sec) p.acts.append(tapButton({ class: 'btn lc-form', text: tr('t.open-the-form.5ec377', 'Open the form', 'フォームで打つ') }, () => { while (panelStack.length) closePanel(); openForm(CARD_FORM[id][0], Object.assign({}, CARD_FORM[id][1] || {})); }));
    if (section) p.acts.append(tapButton({ class: 'btn lc-manual', text: tr('t.how-to-use-user-manual.a24f22', 'How to use (user manual)', '使い方（説明書）') }, () => openManual(section)));
    return p;
  }
  // a card made from the list (a function of the engine without a card of its own; a constant)
  const autoArgs = (it) => (it.syntax ? syntaxArgs(it).filter((x) => x && x[0] !== '[' && x !== '…').length : 1);
  function openAutoCard(kind, it) {
    const id = (kind === 'variables' ? 'var-' : 'fn-') + it.name;
    const p = panel('card-' + id, it._own || it.title || it.name, (p) => {
      const exList = el('div', { class: 'lc-exs' }), graphBox = el('div', { class: 'lc-graph-box' });
      const live = () => panelStack.indexOf(p) >= 0 || p.node.isConnected;
      p.body.append(...[el('div', { class: 'lc-top' }, el('span', { class: 'lc-lv', text: it._cat ? it._cat.split('/').map(catName).join(' / ') : '' })),
        it.description ? el('div', { class: 'lc-one', text: it.description }) : null,
        it._own && it._enName && it._enName !== it._own ? el('div', { class: 'lc-en', lang: 'en', text: it._enName }) : null,
        cardSection(kind === 'variables' ? tr('t.its-name-and-value.4a1424', 'Its name and value', '名前と値') : tr('t.how-it-is-written.13b5e6', 'How it is written', '書き方'), el('div', { class: 'lc-f', text: kind === 'variables' ? it.name + (it.value ? ' = ' + it.value : '') : syntaxText(it) })),
        cardSection(tr('t.example-worked-out-by-the.db2037', 'Example worked out by the engine (a tap puts it into the input field)', 'エンジンで計算した例（タップで入力欄へ）'), exList, graphBox),
        el('div', { class: 'form-hint lc-auto-note', text: tr('t.a-card-made-from-the-list-of.fd26af', 'A card made from the list of the engine; the cards written by hand are in Learn.', 'エンジンの一覧から作ったカードです。手で書いたカードは「学ぶ」にあります。') })].filter(Boolean));
      if (kind === 'variables') { cardExample(exList, it.name, live); graphBox.remove(); return; }
      // (the first arguments that give a number: 2, 1.5, 0.5 …; one argument: its graph too)
      const n = autoArgs(it), sets = n <= 1 ? [['2'], ['1.5'], ['0.5'], ['3'], ['10']] : n === 2 ? [['2', '3'], ['3', '2'], ['1', '2'], ['5', '2']] : [Array.from({ length: n }, (_, i) => String(i + 1)), Array.from({ length: n }, () => '2')];
      (async () => {
        for (const s of sets) {
          if (!live()) return;
          const e = it.name + '(' + s.join(', ') + ')';
          const r = await Bridge.send('calc', { expr: e, opts: engineOpts.shown({ mixed_units: false }), timeout: 2500 }); // shown-only: only whether the example works
          const k = kindOf(r);
          if (k.kind === 'value' && !/\b[a-z]{2,}\(/.test(k.text.replace(/[√∛]/g, ''))) { await cardExample(exList, e, live); break; }
        }
        if (!exList.children.length) exList.append(el('div', { class: 'lc-text muted', text: tr('t.no-example-could-be-worked.16b5d9', 'No example could be worked out with plain numbers', '数だけの例は計算できませんでした') }));
        if (n === 1 && exList.querySelector('.lc-ex')) { if (!(await cardGraph(graphBox, it.name + '(x)', -5, 5))) graphBox.remove(); } else graphBox.remove();
      })();
    });
    return p;
  }
  // ---- (1.18.0, the owner's request of 11-30 06:43: the study features as a way into all of QCalc, each joined to the others)
  // "In QCalc, type it like this": the same calculation done at once in the input field, in one line (a tap puts it there), with the
  // key that types it and the card of its math: in the steps (①), the physics formulas (②), Learn by moving (③), the practice problems
  // once answered (⑤) and at the end of each card (⑥). Every expression is checked with the engine (test link118).
  function keyWhere(label) {
    for (const [id, tab] of PAGE_TABS) {
      const k = (PAGES[id] || []).find((x) => x[0] === label);
      if (k) return trf('t.key-on-the-page.fe15ff', 'Key: {1} on the page "{0}"', 'キー：「{0}」のページの {1}', tab, (k[1] && k[1].label) || (label === 'a/b' ? '□/□' : label));
    }
    if (TOOLBAR.some((x) => x[0] === label)) return trf('t.key-in-the-row-above-the.b0a724', 'Key: {0} in the row above the keys', 'キー：キーの上の列の {0}', label);
    return '';
  }
  const howShown = (expr) => prettyExpr(toDisplay(expr)).replace(/(^|[\s(])-(?=[\s\d(\p{L}])/gu, '$1−');
  function howGo(expr) { if (sheetResolve) closeSheet(null); useExample(toDisplay(expr)); }
  function howRow(expr, hint, card) {
    const shown = howShown(expr);
    const box = el('div', { class: 'how-row' }, el('div', { class: 'how-t', text: tr('t.in-qcalc-type-it-like-this-a.30d224', 'In QCalc, type it like this (a tap puts it into the input field)', 'QCalc での入力例（タップで入力欄へ）') }),
      tapButton({ class: 'how-ex', 'data-how': expr, text: shown, 'aria-label': shown + tr('t.put-it-into-the-input-field.0833d2', ': put it into the input field', '：入力欄に入れる') }, () => howGo(expr)));
    if (hint) box.append(el('div', { class: 'how-k', text: hint }));
    const o = card ? cardOf(card) : null;
    if (o) box.append(tapButton({ class: 'area-chip how-card', 'data-card': card, text: '📖 ' + o.t, 'aria-label': trf('t.the-math-of-this.94e06d', 'The math of this: {0}', 'この計算の数学：{0}', o.t) }, () => { if (sheetResolve) closeSheet(null); openCard(card); }));
    return box;
  }
  // the card of the math of a line of the history (its first function with a card, an equation, a conversion, a unit, a sign)
  function cardForLine(h) {
    const s = String((h && h.expr) || '');
    if (!s.trim()) return null;
    const sq = /x\s*(?:\^\s*\(?2\b|²)/.test(s);
    for (const m of s.matchAll(/([A-Za-z_][A-Za-z0-9_]*)\s*\(/g)) {
      const c = FN_CARD[m[1]];
      if (c) return c === 'eqlin' && sq ? 'quad' : c;
    }
    if (/(?:^|[^<>!=≤≥:])=(?!=)/.test(s)) return sq ? 'quad' : 'eqlin';
    if (/\bto\s+factors\b/.test(s)) return 'factors';
    if (/\bto\s+(?:hex|bin|oct|binary|octal|hexadecimal|base\b)/.test(s)) return 'base';
    if (/\bto\s+%/.test(s) || /%/.test(s)) return 'percent';
    if (/\bto\b|→/.test(s) || (h && (h.units || h.mismatch))) return 'units';
    if (/√/.test(s)) return 'sqrt';
    if (/∛/.test(s)) return 'cbrt';
    if (/!/.test(s)) return 'fact';
    if (/\[/.test(s)) return 'matrix';
    if (/\^|[²³]/.test(s)) return 'pow';
    if (/π|\bpi\b/.test(s)) return 'pi';
    if (/\d\s*E\s*[−-]?\d/.test(s)) return 'sci';
    if (/\d\s*\/\s*\d/.test(s)) return 'frac';
    if (/[+−-]/.test(s) && /[×*÷]/.test(s)) return 'order';
    return null;
  }
  // the keys of a card (touch and hold opens it), the form that does its calculation
  const cardKeys = (id) => Object.keys(KEY_CARD).filter((k) => KEY_CARD[k] === id);
  const CARD_FORM = { diff: ['diff'], partial: ['diff', { v: 'y' }], int: ['int'], limit: ['lim'], seq: ['sum'], prod: ['prod'], dsolve: ['dsolve'], taylor: ['taylor'],
    eqlin: ['solve'], quad: ['solve'], matrix: ['mat'], det: ['mat', { op: 'det' }], inverse: ['mat', { op: 'inv' }] };
  // the line of a card: the expression (its first example, or another for a few), and the key that types it
  const CARD_HOW = { graph: ['2x + 1', () => tr('t.then-above-the-input-field.872790', 'Then 📈 above the input field draws it', 'このあと入力欄の上の 📈 で描けます')], graph3d: ['x^2 + y^2', () => tr('t.then-above-the-input-field.c60636', 'Then 📈 above the input field draws it in 3D', 'このあと入力欄の上の 📈 で 3D に描けます')] };
  function cardHow(c) {
    const o = CARD_HOW[c.id], e = o ? o[0] : c.ex[0];
    if (!e) return null;
    const k = cardKeys(c.id)[0];
    const hint = o ? o[1]() : k ? keyWhere(k) : c.tool ? '' : /[A-Za-z]{2,}\s*\(/.test(e) ? tr('t.type-the-name-with-or-put-it.2bd77f', 'Type the name with ⌨, or put it in from the lists', '名前は ⌨ で入力するか、「一覧」から選びます') : tr('t.all-with-the-keys-of-the.0285db', 'All with the keys of the page "123"', '「123」のページのキーで入力できます');
    return howRow(e, hint, null);
  }
  // ③: the line of each lesson, from the values of its sliders, the key and the card
  const lsE = (v) => engineNum(Number(Number(v).toFixed(6)));
  const lsS = (v) => (Number(v) < 0 ? ' − ' + lsE(-v) : ' + ' + lsE(v));
  // (an expression of a lesson or of practice, written in radians, for the angle setting as it is now)
  const ownText = (t) => QalcCore.angles.radians(t, S.angle);
  const LESSON_HOW = {
    quad: { card: 'quad', key: 'solve', how: (v) => 'solve(' + lsE(v.a) + ' × (x' + lsS(-v.p) + ')^2' + lsS(v.q) + ' = 0)' },
    sine: { card: 'sin', key: 'π', how: (v) => '2π / ' + lsE(v.w) },
    tangent: { card: 'diff', key: 'd/dx', how: (v) => 'diff(x^3 − 3x, x, 1, ' + lsE(v.a) + ')' },
    riemann: { card: 'int', key: '∫ₐᵇ', how: () => 'integrate(x^2, 0, 2)' },
    taylor: { card: 'taylor', key: 'taylor', how: (v) => ownText('taylor(sin(x), x, 0, ' + (2 * Math.max(0, Math.round(v.n)) + 1) + ')') },
    throw: { card: 'physics', key: 'sin', how: (v) => '(' + lsE(v.v) + ' m/s)^2 × sin(2 × ' + lsE(v.q) + '°) / (9.8 m/s^2)' },
    osc: { card: 'sin', key: 'π', how: (v) => '2π / ' + lsE(v.w) }
  };
  // the formulas of a lesson with the values of its sliders put in (kept as one's own graph)
  function lessonFill(d, v) {
    const names = Object.keys(d.sl);
    // (a letter after a digit too: 3a is 3 × a; a negative value in parentheses, + (−2) written − 2 unless a power follows)
    return sampleExprs(d).map((t) => t.replace(/(?<![\p{L}_])([A-Za-z])(?![\p{L}\p{N}_])/gu, (L, _l, at, all) => {
      if (names.indexOf(L) < 0 || v[L] === undefined || !isFinite(v[L])) return L;
      const n = Number(Number(v[L]).toFixed(6)), prev = all.slice(0, at).trimEnd().slice(-1);
      const t1 = n < 0 ? '(−' + engineNum(-n) + ')' : engineNum(n);
      return /[\d)]/.test(prev) ? '× ' + t1 : t1;
    }).replace(/\+ \(−([\d.E]+)\)(?!\s*\^)/g, '− $1').replace(/− \(−([\d.E]+)\)(?!\s*\^)/g, '+ $1'));
  }
  // ⑤: the same problem done at once
  // (its expressions are written in radians, as their answers are: sin(3x) ′ = 3 cos(3x) with every angle setting)
  const prHow = (P) => (prIsIT(P.u) ? P.how : ownText(P.ask === 'x' ? 'solve(' + P.expr + ')' : P.ask === 'fx' ? 'diff(' + P.expr + ')' : 'diff(' + P.expr + ', x, 1, ' + P.a + ')'));
  const PR_CARD = { lin: 'eqlin', quad: 'quad', diff: 'diff' };
  // ④: the line of the units, tapped: the card of converting units, the conversion with the value, or "to" typed after it
  async function unitSheet() {
    const src = unitEl._src;
    if (unitEl.hidden || !src) return;
    const o = cardOf('units');
    const a = await sheet(unitEl.textContent, [['card', '📖 ' + trf('t.the-math-of-this.94e06d', 'The math of this: {0}', 'この計算の数学：{0}', o ? o.t : '')], ['convert', tr('t.convert.5b50b1', 'Convert…', 'ほかの単位に換算…')],
      ['to', tr('t.type-to-and-a-unit-after-it.ccb8c3', 'Type "to" and a unit after it (→)', '後ろに「to 単位」と入力（→）')]]);
    if (a === 'card') openCard('units');
    else if (a === 'convert') convertWith(src);
    else if (a === 'to' && src.expr) QC.turn.put(() => { setExpr(toDisplay(String(src.expr)) + ' to '); focusExpr(); }, '→');
  }
  // ---- (1.18.0, the owner's request of 11-30 06:43, 3) Learn → "Using QCalc": cards of QCalc's own features: what it does in one
  // line, where it is, Try it (the feature opened, or an example put in) and its section of the manual. The features of QCalc Pro
  // have a small mark "Pro" and nothing more.
  const newestLine = () => (history.length ? history[history.length - 1] : null);
  function openToolId(id) { const T = TOOLS.find((t) => t[0] === id); if (T) T[6](); }
  QC.now.io.tool = (id) => openToolId(id); QC.now.io.card = (id) => openCard(id); // (opened again after the page's process was gone: qc-gone.js)
  function open3dTry() {
    if (!open3dOk(tr('t.3d-graphs-are-a-qcalc-pro.ee2039', '3D graphs are a QCalc Pro feature', '3D グラフは QCalc Pro の機能です'))) return;
    const built = !!panels.plot;
    store.persist('qalc.plot.mode', '3d');
    openPlot();
    if (built && P.setMode) P.setMode('3d');
  }
  const needLine = () => toast(tr('t.calculate-something-first.1d77d6', 'Calculate something first: each line of the history gets a number', '先に何か計算してください（履歴の行に番号が付きます）'), 2200);
  const APP_CARDS = () => [
    { id: 'app-next', t: tr('t.next-steps-under-an-answer.a007f7', 'Next steps under an answer', '答えの下の「次の操作」'), one: tr('t.under-the-newest-answer-one.e8df64', 'Under the newest answer, one tap draws it, differentiates it, factors it or converts it.', '最新の答えの下から、ワンタップでグラフ・微分・因数分解・換算ができます。'),
      where: tr('t.the-row-of-buttons-under-the.ed50f2', 'The row of buttons under the newest answer', '最新の答えの下のボタンの列'), sec: 'results', run: () => { useExample(toDisplay('x^2 − 2x')); commit(); } },
    { id: 'app-refs', t: tr('t.line-numbers-12.7b2864', 'Line numbers: #12', '行の番号：#12'), one: tr('t.use-the-answer-of-a-line-by.3df225', 'Use the answer of a line by its number (#12 × 1.1); change that line and the lines that use it are worked out again.', '行の答えを番号で使えます（#12 × 1.1）。その行を直すと、使っている行も計算し直されます。'),
      where: tr('t.the-number-before-each-line.266741', 'The number before each line of the history; ⋯ of a line → Insert #12', '履歴の各行の前の番号。行の ⋯ →「#12 を式に入れる」'), sec: 'hist-refs', run: () => { const h = newestLine(); if (!h) { needLine(); return; } useExample('#' + h.n + ' × 2'); } },
    { id: 'app-select', t: tr('t.adding-up-lines.46fa22', 'Adding up lines', '行を選んで合計'), one: tr('t.select-lines-for-their-sum.d128f9', 'Select lines for their sum and average, then send them to the statistics, a graph or the calculation notes.', '行を選ぶと合計と平均が出ます。統計・グラフ・計算メモにも送れます。'),
      where: tr('t.of-a-line-select-or-the-menu.8f86cf', '⋯ of a line → Select; or the menu of the history 🕘', '行の ⋯ →「選ぶ（合計・平均）」、または履歴のメニュー 🕘'), sec: 'select-sum', run: () => { if (!history.length) { needLine(); return; } openHistSelect(); } },
    { id: 'app-edit', t: tr('t.editing-a-line-in-place.b172e5', 'Editing a line in place', '履歴の行をその場で直す'), one: tr('t.change-the-expression-of-a.5505c4', 'Change the expression of a line of the history; = puts the new answer in its place.', '履歴の行の式を直して ＝ を押すと、その場所の答えが新しくなります。'),
      where: tr('t.tap-the-expression-of-a-line.47ecaf', 'Tap the expression of a line (Cancel, Back or AC stops)', '行の式をタップ（やめる・戻る・AC で中止）'), sec: 'edit-line', run: () => { const h = newestLine(); if (!h) { needLine(); return; } startHistEdit(h); } },
    { id: 'app-pins', t: tr('t.pins-notes-and-search.34556c', 'Pins, notes and search', 'ピン・メモ・検索'), one: tr('t.pin-a-line-at-the-top-give.07655f', 'Pin a line at the top, give it a short note, and find lines by a word or a number.', '行を上に固定したり、ひとことメモを付けたり、言葉や数で行を探したりできます。'),
      where: tr('t.of-a-line-pin-at-the-top-add.bdb08c', '⋯ of a line (☆ Pin at the top, Add a short note); Search the history in 🕘', '行の ⋯（☆ 上に固定・ひとことメモ）、🕘 の「履歴を検索」'), sec: 'pins-notes', run: () => { if (!history.length) { needLine(); return; } openHistSearch(); } },
    { id: 'app-notes', t: tr('t.calculation-notes.3f9344', 'Calculation notes', '計算メモ'), one: tr('t.a-memo-with-one-calculation.01c011', 'A memo with one calculation on each line; give a value a name and use it in the lines below.', '1 行に 1 つの計算を書くメモ。値に名前を付けて、下の行で使えます。'),
      where: tr('t.tools-calculation-notes.4c9628', 'Tools → Calculation notes', '道具 → 計算メモ'), sec: 'notes', run: () => openNotesTool() },
    { id: 'app-table', pro: true, t: tr('t.table-mode-of-the-notes.283fb4', 'Table mode of the notes', '計算メモの表'), one: tr('t.columns-with-names-a-column.30e344', 'Columns with names, a column worked out by a formula (Amount = Qty × Price), and the total and average of each column.', '名前のある列、式で計算する列（金額 = 数量 × 単価）、列ごとの合計と平均。'),
      where: tr('t.calculation-notes-table.60a1cc', 'Calculation notes → Table', '計算メモ →「表」'), sec: 'notes-table', run: () => openNotesTool() },
    { id: 'app-graph', t: tr('t.2d-graph.95acd2', '2D graph', '2D グラフ'), one: tr('t.graphs-of-y-f-x-several-at.02d614', 'Graphs of y = f(x): several at once; drag to move, pinch to zoom, tap for the coordinates of a point.', 'y = f(x) のグラフを何本でも一度に。指で動かし、2 本指で拡大、タップで点の座標。'),
      where: tr('t.menu-graph-or-above-the.e63e81', 'Menu → Graph, or 📈 above the input field', 'メニュー → グラフ、または入力欄の上の 📈'), sec: 'graph-2d', run: () => openPlotWith(['x^2 − 2x']) },
    { id: 'app-3d', pro: true, t: tr('t.3d-graph.ed15f4', '3D graph', '3D グラフ'), one: tr('t.surfaces-z-f-x-y-and-solids.5b82a2', 'Surfaces z = f(x, y) and solids in 3D, turned with a finger.', 'z = f(x, y) の曲面や立体を 3D で。指で回せます。'),
      where: tr('t.graph-3d-z-f-x-y.5ab918', 'Graph → 3D z = f(x, y)', 'グラフ →「3D z = f(x, y)」'), sec: 'graph-3d', run: () => open3dTry() },
    { id: 'app-convert', t: tr('t.units-and-currencies.561e69', 'Units and currencies', '単位と通貨の換算'), one: tr('t.convert-lengths-weights.233323', 'Convert lengths, weights, temperatures, currencies and more; in the input field too: 5 km to mi.', '長さ・重さ・温度・通貨などを換算。入力欄でも 5 km to mi のように入力できます。'),
      where: tr('t.tools-convert-units-and.3bd635', 'Tools → Convert units and currencies; → in the row above the keys', '道具 →「単位・通貨の換算」、キーの上の列の →'), sec: 'convert', run: () => openConverter() },
    { id: 'app-invest', t: tr('t.stocks-and-investing.93f54d', 'Stocks and investing', '株と投資の道具'), one: tr('t.the-profit-and-loss-of-a.5124b8', 'The profit and loss of a stock with its tax, the average cost, margin, position size, yield and foreign stocks.', '株の損益と税、平均取得単価、信用取引、建玉の大きさ、利回り、外国株。'),
      where: tr('t.tools-stocks-and-investing.993918', 'Tools → Stocks and investing', '道具 →「株・投資」'), sec: 'invest', run: () => openToolId('pnl') },
    { id: 'app-vars', t: tr('t.your-variables-and-functions.b7027d', 'Your variables and functions', '自分の変数と関数'), one: tr('t.set-k-2-or-f-x-x-2-1-once.7af85d', 'Set k := 2 or f(x) := x^2 + 1 once and use them in every calculation.', 'k := 2 や f(x) := x^2 + 1 を一度決めると、どの計算でも使えます。'),
      where: tr('t.type-in-the-input-field.2fe685', 'Type := in the input field; Variables above the input field', '入力欄で := と入力。入力欄の上の「変数」'), sec: 'variables', run: () => { useExample('k := 2'); } },
    { id: 'app-csv', pro: true, t: tr('t.the-history-as-a-csv-file.ad4b3e', 'The history as a CSV file', '履歴の CSV ファイル'), one: tr('t.save-the-history-for-a.1fc299', 'Save the history for a spreadsheet, and read a saved file back with its ★ and notes.', '履歴を表計算ソフト用に保存し、保存したファイルを ★ やメモごと読み込めます。'),
      where: tr('t.export-the-history-csv-file.456686', '🕘 → Export the history (CSV file)', '🕘 →「履歴を書き出す（CSV ファイル）」'), sec: 'export', run: () => exportHistory() },
    { id: 'app-keys', t: tr('t.more-room-hide-the-keys.a013bd', 'More room: hide the keys', 'キーを隠して広く'), one: tr('t.fold-the-keys-away-to-read.8544fc', 'Fold the keys away to read more of the history; a tap on the input field brings them back.', 'キーをたたむと履歴が広く見えます。入力欄をタップすると戻ります。'),
      where: tr('t.at-the-right-end-of-the-tabs.b55682', '⌄ at the right end of the tabs, or a swipe down on the tabs', 'タブの右端の ⌄、またはタブの上で下へスワイプ'), sec: 'key-pages', run: () => QC.fold.set(true) },
    { id: 'app-stats', t: tr('t.statistics.2086b2', 'Statistics', '統計'), one: tr('t.mean-median-standard.9a5626', 'Mean, median, standard deviation and quartiles with a histogram; regression for two columns.', '平均・中央値・標準偏差・四分位数とヒストグラム。2 列なら回帰。'),
      where: tr('t.tools-statistics.0434a3', 'Tools → Statistics', '道具 → 統計'), sec: 'stats', run: () => openStatsTool() },
    { id: 'app-shapes', t: tr('t.shapes-and-tanks.931752', 'Shapes and tanks', '図形と容器'), one: tr('t.areas-volumes-and-the-liquid.f68143', 'Areas, volumes and the liquid in a tank at a given level, with a picture.', '面積・体積や、液面の高さからの液量を、図つきで。'),
      where: tr('t.tools-flat-shapes-tanks.578057', 'Tools → Flat shapes; Tanks: liquid and level', '道具 →「平面の図形」「容器の液量」'), sec: 'shapes', run: () => openToolId('flat') },
    { id: 'app-exact', t: tr('t.exact-answers-and-digits.cf65f6', 'Exact answers and digits', '正確な答えと桁数'), one: tr('t.fractions-and-roots-stay.e533a2', 'Fractions and roots stay exact (1/3, √2), ≈ gives the decimal; the chips at the top set the precision and the form.', '分数や √ は正確なまま（1/3、√2）、≈ は小数。上のチップで桁数や表し方を決めます。'),
      where: tr('t.the-chips-at-the-top-of-the.44073a', 'The chips at the top of the screen: the angle, exact or approximate, the base, the digits', '画面の上のチップ：角度・正確か近似か・進数・桁数'), sec: 'results', run: () => { useExample('1/3 + 1/6'); commit(); } }
  ].map((c) => Object.assign(c, { lv: 'app' }));
  function openAppCard(c) {
    return panel('card-' + c.id, c.t, (p) => {
      p.body.append(el('div', { class: 'lc-top' }, ...[el('span', { class: 'lc-lv', text: levelName('app') }), c.pro ? el('span', { class: 'lc-pro', text: 'Pro' }) : null].filter(Boolean)),
        el('div', { class: 'lc-one', text: c.one }),
        cardSection(tr('t.where-it-is.cd3bb6', 'Where it is', 'どこにあるか'), el('div', { class: 'lc-text', text: c.where })),
        el('div', { class: 'tool-acts lc-acts' }, tapButton({ class: 'btn lc-try', text: tr('t.try-it.7ddd66', 'Try it', '試す') }, () => { while (panelStack.length) closePanel(); c.run(); }),
          tapButton({ class: 'btn lc-manual', text: tr('t.how-to-use-user-manual.a24f22', 'How to use (user manual)', '使い方（説明書）') }, () => openManual(c.sec))));
    });
  }
  if (window.QalcDev && !window.QalcNative) window.QalcLearn = { it: (id, arg) => openIT(id, arg), plotPx: (x, y) => { if (!P.view || !P.canvas) return null; const r = P.canvas.getBoundingClientRect(), v = P.view; return [r.left + (x - v.x0) / (v.x1 - v.x0) * r.width, r.top + (v.y1 - y) / (v.y1 - v.y0) * r.height]; }, cards: () => LEARN_CARDS(), app: () => APP_CARDS(), keyCard: KEY_CARD, fnCard: FN_CARD, sectionCard: SECTION_CARD, cardSection: CARD_SECTION, open: (id, sec) => openCard(id, sec),
    // ((1.18.0, 11-30 06:43) the lines "In QCalc, type it like this" and the links, for the test link118)
    lessonHow: LESSON_HOW, lessonFill: (id, v) => lessonFill(LESSONS2D.find((d) => d.id === id), v), lessons: () => LESSONS2D.map((d) => ({ id: d.id, sl: d.sl, f: d.f.length })), cardForLine: (h) => cardForLine(h), cardHow: (id) => { const c = cardOf(id); const b = c && c.ex ? cardHow(c) : null; return b ? b.querySelector('.how-ex').dataset.how : null; }, prHow: (P) => prHow(P), keyWhere: (k) => keyWhere(k),
    calc: (expr, o) => Bridge.send('calc', { expr, opts: engineOpts.shown(o || {}), timeout: 8000 }) }; // shown-only: the test page only
  // (the test page only, dev.js: the formulas and their calculation, for the test that puts every answer back into its formula)
  // ((2.1.0, fix/test-waits) the test server's page only: whether = or a step of RPN is being worked out, so that the tests wait for the
  // answer, not for a time (fixed waits failed with the engine under qemu, slower than a phone)
  if (window.QalcDev && !window.QalcNative) window.QalcBusy = () => committing || QC.turn.busy();
  if (window.QalcDev && !window.QalcNative) window.QalcPhysics = { list: () => PHYS(), solve: (F, find, vals) => physSolve(F, find, vals) };
  // your saved formulas (QCalc Pro): [{ name, eq }]
  function ownFormulas() {
    const l = store.kept('qalc.physics.own', []);
    return Array.isArray(l) ? l.filter((o) => o && typeof o.eq === 'string' && typeof o.name === 'string') : [];
  }
  // the area and the solid of revolution of a 2D graph, opened from "Tools"
  function openAreaTool() {
    openPlot();
    if (P.setMode) P.setMode('2d');
    const U = P.areaUI;
    if (U && !U.areaOpen) setAreaOpen(true);
    return U;
  }
  // 1.12.0 (B0a): the 2D graph with "Make a solid" open (not "Area and length")
  function openRevolutionTool() {
    openPlot();
    if (P.setMode) P.setMode('2d');
    const U = P.areaUI;
    if (U && U.rev && U.rev.box.hidden) U.rev.open();
    return U;
  }
  // ---- ((2.5.0, T-5, D-244 no. 12) a word no tool is found for (BMI, 電気代, 偏差値): calculations that can be typed, as examples. A tap puts one in the input
  // field, nothing is worked out. Where a tool has the word by chance (steps: Karnaugh maps), under it, only for a word of the list itself. A price that differs by the country and the time is a □ (left to be typed: the caret is there)
  // [id, name, what it is, the expression, the words it is found by, in the 10 languages (a word of Latin letters as a whole word)]
  const TYPED_FORMS = () => [
    ['bmi', tr('t.bmi-body-mass-index.690752', 'BMI (body mass index)', 'BMI（体格指数）'), tr('t.weight-kg-height-m.facdf6', 'weight (kg) ÷ height (m)²', '体重（kg）÷ 身長（m）の 2 乗'), '60 / 1.70^2',
      'bmi|body mass|体格指数|肥満度|ボディマス|körpermasse|masa corporal|masse corporelle|massa corporea|massa corporal|massa tubuh|체질량|비만도|身體質量|體重指數'],
    ['elec', tr('t.electricity-cost.4d78ea', 'Electricity cost', '電気代'), tr('t.power-kw-hours-price-of-1.9f2548', 'power (kW) × hours × price of 1 kWh (it is on your bill)', '消費電力（kW）× 時間 × 1 kWh の単価（検針票にあります）'), '1.2 × 3 × □',
      'electric bill|electricity|power bill|energy cost|電気代|電気料金|電力料金|光熱費|stromkosten|strompreis|stromrechnung|electricidad|recibo de la luz|factura de la luz|électricité|bolletta|elettricità|luce|conta de luz|eletricidade|energia elétrica|listrik|전기 요금|전기요금|전기세|電費'],
    ['tscore', tr('t.t-score-mean-50-standard.664cb5', 'T-score (mean 50, standard deviation 10)', '偏差値'), tr('t.50-10-score-mean-standard.085587', '50 + 10 × (score − mean) ÷ standard deviation', '50 + 10 ×（点数 − 平均点）÷ 標準偏差'), '50 + 10 × (72 − 60) / 12',
      't-score|t score|standard score|偏差値|t-wert|puntuación t|puntuación típica|score t|punteggio t|escore t|skor t|t점수|표준점수|偏差值|t分數'],
    ['ideal', tr('t.weight-for-a-bmi-of-22.0a407e', 'Weight for a BMI of 22', '標準体重（BMI 22）'), tr('t.22-height-m.a40317', '22 × height (m)²', '22 × 身長（m）の 2 乗'), '22 × 1.70^2',
      'ideal weight|normal weight|healthy weight|標準体重|適正体重|理想体重|idealgewicht|normalgewicht|peso ideal|poids idéal|peso ideale|berat ideal|berat badan ideal|표준 체중|표준체중|적정 체중|標準體重|理想體重'],
    ['speed', tr('t.average-speed.ad989e', 'Average speed', '平均の速さ'), tr('t.distance-time.b5606e', 'distance ÷ time', '道のり ÷ 時間'), '120 km / 1.5 h to km/h',
      'average speed|平均の速さ|平均速度|平均時速|時速|durchschnittsgeschwindigkeit|velocidad media|velocidad promedio|vitesse moyenne|velocità media|velocidade média|kecepatan rata-rata|평균 속력|평균 속도|평균속도|평균속력|平均速率'],
    ['fuel', tr('t.fuel-cost-of-a-trip.06acc1', 'Fuel cost of a trip', 'ガソリン代'), tr('t.distance-distance-per-liter.d98451', 'distance ÷ distance per liter × price of 1 liter', '走る距離 ÷ 1 L で走る距離 × 1 L の値段'), '150 / 15 × □',
      'fuel cost|gas cost|gas mileage|petrol|gasoline|ガソリン|燃料代|spritkosten|benzinkosten|tankkosten|gasolina|combustible|essence|carburant|benzina|carburante|combustível|bensin|biaya bahan bakar|기름값|주유비|유류비|휘발유|油錢|油費|加油'],
    ['burn', tr('t.calories-burned.a4b131', 'Calories burned', '消費カロリー'), tr('t.mets-weight-kg-hours-walking.195e58', 'METs × weight (kg) × hours (walking: about 3 METs)', 'METs × 体重（kg）× 時間（歩く：約 3 METs）'), '3 × 60 × 0.5',
      'calories burned|burn calories|exercise calories|mets|消費カロリー|カロリー消費|運動カロリー|kalorienverbrauch|calorías quemadas|calories brûlées|calorie bruciate|calorias gastas|calorias queimadas|kalori terbakar|칼로리 소모|소모 칼로리|칼로리소모|소비 칼로리|消耗熱量|卡路里消耗|消耗卡路里'],
    ['steps', tr('t.distance-from-steps.1ca419', 'Distance from steps', '歩数から距離'), tr('t.steps-length-of-a-step.d385ee', 'steps × length of a step', '歩数 × 歩幅'), '8000 × 0.7 m to km',
      'steps|step count|歩数|歩幅|万歩計|schritte|pasos|nombre de pas|passi|passos|langkah|걸음|보폭|만보|步數|步幅'],
    ['paint', tr('t.paint-needed.bfdbdf', 'Paint needed', 'ペンキの量'), tr('t.area-m-area-painted-by-1.9472b4', 'area (m²) ÷ area painted by 1 liter × coats', '塗る面積（m²）÷ 1 L で塗れる面積 × 塗る回数'), '40 / 6 × 2',
      'paint|ペンキ|塗料|塗装|wandfarbe|streichen|pintura|peinture|vernice|tinta de parede|tinteggiare|cat tembok|페인트|도료|油漆'],
    ['gpa', tr('t.weighted-average-of-grades.98daf9', 'Weighted average of grades (GPA)', '成績の加重平均（GPA）'), tr('t.grade-credits-added-up.b51c2a', '(grade × credits, added up) ÷ credits in all', '（評価 × 単位数 の合計）÷ 単位数の合計'), '(4 × 2 + 3 × 3) / (2 + 3)',
      'gpa|grade point|weighted average|加重平均|評定平均|notendurchschnitt|promedio ponderado|moyenne pondérée|media ponderata|média ponderada|ipk|rata-rata tertimbang|학점|가중 평균|가중평균|學分|加權平均|績點']
  ];
  Bridge.typedForms = (q, matches, tools) => {
    const said = toolNorm(q).replace(/['’]/g, ' '), at = (w) => (/^[\p{Script=Latin}\d\s-]+$/u.test(w) ? (' ' + said + ' ').includes(' ' + w + ' ') : said.includes(w));
    const hit = TYPED_FORMS().filter(([, name, note, , words]) => (tools ? words.split('|').some((w) => toolNorm(w) === toolNorm(q)) : matches(['', '', '', name, note, words], q) || words.split('|').some((w) => at(toolNorm(w)))));
    if (!hit.length) return null;
    return el('div', { class: 'card typed-forms' }, el('div', { class: 'form-hint', text: tr('t.it-can-be-typed-a-tap-puts.9bb38b', 'It can be typed. A tap puts this in the input field; change the numbers to yours:', '式で計算できます。押すと入力欄に入るので、数を自分の値に変えてください：') }),
      ...hit.slice(0, 4).map(([id, name, note, expr]) => tapButton({ class: 'ex-row', 'data-form': id }, () => useExample(expr.replace(/□$/, '')))
        .appendChild(el('span', { class: 'ex-note', text: name })).parentNode.appendChild(el('span', { class: 'mono ex-expr', text: toDisplay(expr) })).parentNode.appendChild(el('span', { class: 'ex-note', text: note })).parentNode));
  };
