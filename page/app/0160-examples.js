  // ---------------------------------------------------------- examples
  // Expressions to try: tapping one puts it into the input field (the preview then shows the result).
  // They are written as the on-screen keys write them (×, −, π); a phone keyboard's * and - work too.
  // (1.17.0) options for the next = only (an example of the first screen)
  // ((1.17.1, the review of 1.17.0, LOW) with the expression they belong to: an example tapped while another calculation ran
  // (commit returns at once) left them for the next calculation, which came out in decimals once)
  let nextOpts = null;
  function takeNextOpts(raw) { const o = nextOpts && nextOpts.raw === raw ? nextOpts.opts : {}; nextOpts = null; return o; }
  // ((1.17.0, item 3 of the list, the owner's choice of 11-29 00:30) the examples of the first screen, by language: a price with a
  // discount or a tip, a conversion of units of that country, a loan (the tool, opened with its values) and a graph; a tap
  // works the expression out at once (with its next steps), opens the tool or draws the graph. Until then 60 mph to km/h,
  // 100 USD to JPY, solve(x^2 − 5x + 6 = 0) and diff(x^3), put into the field only
  const STARTERS = () => {
    const L = { ja: ['1980 − 10%', tr('t.1980-yen-10-off.1b2b8e', '1980 yen, 10% off', '1980 円の 10% 引き'), '30 坪 to m²', tr('t.30-tsubo-in-square-metres.a085ea', '30 tsubo in square meters', '30 坪を平方メートルに'), [tr('t.loan-30-000-000-35-years.40485d', 'Loan 30,000,000 · 35 years', 'ローン 3000 万円・35 年'), { amount: '30000000', rate: '1', years: '35', method: 'equal' }]],
      en: ['48 + 20%', tr('t.48-and-a-tip-of-20.76815b', '48 and a tip of 20%', '48 に 20% のチップ'), '60 mph to km/h', '', [tr('t.loan-300-000-30-years.c6b8ca', 'Loan 300,000 · 30 years', 'ローン 30 万・30 年'), { amount: '300000', rate: '6', years: '30', method: 'equal' }]],
      'zh-TW': ['1980 − 10%', '', '30 坪 to m²', '', [tr('t.loan-10-000-000-30-years.deda98', 'Loan 10,000,000 · 30 years', 'ローン 1000 万・30 年'), { amount: '10000000', rate: '2', years: '30', method: 'equal' }]],
      ko: ['35000 − 10%', '', '100 km to mi', '', [tr('t.loan-300-000-000-30-years.f733fb', 'Loan 300,000,000 · 30 years', 'ローン 3 億・30 年'), { amount: '300000000', rate: '4', years: '30', method: 'equal' }]],
      // ((1.22.0) a tip of 10 % in Brazil, a price in rupiah)
      'pt-BR': ['80 + 10%', '', '100 km to mi', '', [tr('t.loan-300-000-30-years.c6b8ca', 'Loan 300,000 · 30 years', 'ローン 30 万・30 年'), { amount: '300000', rate: '10', years: '30', method: 'equal' }]],
      id: ['150000 − 10%', '', '100 km to mi', '', [tr('t.loan-500-000-000-20-years.bd2eac', 'Loan 500,000,000 · 20 years', 'ローン 5 億・20 年'), { amount: '500000000', rate: '8', years: '20', method: 'equal' }]] }[LANG]
      || ['80 − 15%', '', '100 km to mi', '', [tr('t.loan-200-000-25-years.0171a4', 'Loan 200,000 · 25 years', 'ローン 20 万・25 年'), { amount: '200000', rate: '3.5', years: '25', method: 'equal' }]];
    // ((feature/retention-2612, the owner's request of 12-16) three, each showing what QCalc does best: a fraction kept exact, a price with
    // a percentage of the language, a graph. The unit and the loan of each language (L[2] to L[4]) stay in "Examples and tips")
    return [{ expr: '1/3 + 1/4', say: tr('t.fractions-stay-exact.56d693', 'Fractions stay exact', '分数のまま正確に') }, { expr: L[0], say: L[1] }, { graph: 'x^2 − 2x', label: '📈 y = x² − 2x' },
      { more: true, expr: L[2], say: L[3] }, { more: true, tool: 'loan', label: L[4][0], vals: L[4][1] }];
  };
  function runStarter(x) {
    // (a price and a percentage as a decimal, as money is read: 48 + 20% = 57.6, not 288/5 = 57.6)
    if (x.expr) { if (QC.turn.wait(() => runStarter(x), x.expr)) return; setExpr(x.expr); nextOpts = /%/.test(x.expr) ? { raw: exprEl.value.trim(), opts: { fraction: 'decimal' } } : null; commit(); return; }
    if (x.tool === 'loan') { toolWith('loan', Object.assign({}, x.vals, { amount: decSign(x.vals.amount), rate: decSign(x.vals.rate) }), openLoanTool); return; }
    if (x.graph) openPlotWith(x.graph);
  }
  // [title, [[expression, note], ...]]; a few expressions differ by language (the currencies)
  // ((2.2.1, M4-1, the owner's decision of 12-22) an angle in them has its unit, rad or °: a new phone starts in degrees, and
  // ∫x² sin x was ≈ 0.4249 there, not π² − 4 (tests/ui/test-degree221.js works all of them out in both units)
  // (written in radians, and for every angle setting. ((NG-422) read when the examples are opened: at the start of the app it took 19 ms, 110 ms on a slow phone))
  const inRadians = (t, note) => Object.defineProperty(['', note], 0, { get: () => QalcCore.angles.radians(t, ''), enumerable: true });
  const EXAMPLES = [
    [tr('t.basics.5fcebe', 'Basics', '基本の計算'), [
      ['1/3 + 1/4', tr('t.fractions-stay-fractions-the.d517f4', 'Fractions stay fractions (the decimal is shown too)', '分数は分数のまま計算（小数も並べて表示）')],
      ['2^10', tr('t.powers-x-key.9d3425', 'Powers (xʸ key)', 'べき乗（xʸ キー）')],
      ['√(2) × √(8)', tr('t.square-roots-key-the-result.392a3f', 'Square roots (√ key). The result is exactly 4', '平方根（√ キー）。結果は厳密に 4')],
      ['20!', tr('t.factorial-functions-n.80648e', 'Factorial (Functions → n!)', '階乗（fn → n!）')],
      ['2400 × 15%', tr('t.percent.ac556c', 'Percent', 'パーセント')],
      ['sin(30°)', tr('t.with-the-angle-is-in-degrees.41c5ed', 'With °, the angle is in degrees even in RAD mode', '角度に ° を付けると、設定が RAD でも度で計算')],
      ['e^(i × π)', tr('t.complex-numbers-i-is-the.9cc87a', 'Complex numbers (i is the imaginary unit)', '複素数（i は虚数単位）')],
      ['(3 + 4i) × (1 − 2i)', tr('t.complex-arithmetic-abs.622a8f', 'Complex arithmetic (abs: absolute value, arg: argument)', '複素数の計算（abs は絶対値、arg は偏角）')],
      ['1000000 / 7 to fraction', tr('t.show-the-result-as-a.6db8af', 'Show the result as a fraction', '結果を分数で表示')]
    ]],
    [tr('t.unit-conversion.b9589c', 'Unit conversion', '単位の変換'), [
      ['5 km to mi', tr('t.length-type-to-with-the-key.fedf13', 'Length. Type "to" with the → key', '長さ。「to」は → キーで入力')],
      ['170 cm to ft', tr('t.height-in-feet-and-inches.6906e1', 'Height in feet and inches', '身長をフィートとインチで')],
      ['60 mph to km/h', tr('t.speed.2d2cb0', 'Speed', '速さ')],
      ['100 °F to °C', tr('t.temperature.0a9062', 'Temperature', '温度')],
      ['30 坪 to m²', tr('t.traditional-japanese-units.4e5dbf', 'Traditional Japanese units: tsubo to square meters (see "Japanese Units" in the unit list)', '坪を平方メートルに（単位の一覧に「日本の単位」があります）')],
      ['1.5 h + 45 min', tr('t.arithmetic-with-units.4db2ee', 'Arithmetic with units', '単位の付いた値どうしの計算')],
      ['80 kg × 9.8 m/s² to N', tr('t.calculate-with-units-and.09a5b5', 'Calculate with units and show the result in another unit', '単位をつけたまま計算して、別の単位で表示')],
      ['500 GB / (20 MB/s) to h', tr('t.estimate-a-duration.04cd8c', 'Estimate a duration', '時間の見積もり')]
    ]],
    [tr('t.currency-conversion.3bde41', 'Currency conversion', '通貨の換算'), [
      [tr('t.100-usd-to-eur.ebd3b9', '100 USD to EUR', '100 USD to JPY'), tr('t.dollars-to-euros-get-the.50b3f7', 'Dollars to euros (get the latest rates with "Update exchange rates")', 'ドルを円に（レートは「為替レートの更新」で最新に）')],
      [tr('t.50-eur-to-gbp.4cbd49', '50 EUR to GBP', '50 EUR to JPY'), tr('t.euros-to-pounds.f2cda1', 'Euros to pounds', 'ユーロを円に')],
      ['10000 JPY to USD', tr('t.yen-to-dollars.d4a765', 'Yen to dollars', '円をドルに')],
      [tr('t.1-btc-to-usd.aaa14c', '1 BTC to USD', '1 BTC to JPY'), tr('t.bitcoin.42bd6b', 'Bitcoin', 'ビットコイン')]
    ]],
    [tr('t.equations.45de97', 'Equations', '方程式'), [
      ['solve(x^2 − 5x + 6 = 0)', tr('t.solve-an-equation.b54fa5', 'Solve an equation', '方程式を解く')],
      ['x^2 = 16', tr('t.an-equation-typed-as-it-is.02982c', 'An equation typed as it is gets solved too', '等式をそのまま入力しても解ける')],
      ['multisolve([x + y = 5, x − y = 1], [x, y])', tr('t.simultaneous-equations.741673', 'Simultaneous equations', '連立方程式')],
      ['3x + 2 > 11', tr('t.inequalities.e564d5', 'Inequalities', '不等式')]
    ]],
    [tr('t.derivatives.c69b8c', 'Derivatives', '微分'), [
      ['diff(x^3 + 2x)', tr('t.derivative-calculus-keys-d.a58d57', 'Derivative (Calculus keys → d/dx)', '微分（「解析」のキー → d/dx）')],
      ['diff(x^2 × ln(x))', tr('t.product-rule-the-result-is.e1c413', 'Product rule. The result is shown as an expression', '積の微分。結果は式のまま表示')],
      ['diff(x^5, x, 2)', tr('t.second-derivative-the-third.b080c7', 'Second derivative (the third argument is the order; d²/dx² key)', '2 階微分（3 つ目が階数。d²/dx² キー）')],
      ['diff(x^2 × y^3, y)', tr('t.partial-derivative-with.0e2857', 'Partial derivative with respect to y (∂/∂y key)', '偏微分（y で微分。∂/∂y キー）')],
      ['diff(x^3, x, 1, 2)', tr('t.the-derivative-at-x-2-the.5645d4', 'The derivative at x = 2 (the fourth argument is the value of x)', 'x = 2 での微分係数（4 つ目が x の値）')],
      ['extremum(x^3 − 3x)', tr('t.the-x-of-the-extrema.802776', 'The x of the extrema (extremum, in the list of more…)', '極値をとる x（「ほか…」の一覧の extremum）')]
    ]],
    [tr('t.integrals.58ee21', 'Integrals', '積分'), [
      ['integrate(1/x)', tr('t.indefinite-integral-key-c-is.898273', 'Indefinite integral (∫ key). C is the constant of integration', '不定積分（∫ キー）。C は積分定数')],
      inRadians('integrate(x^2 × sin(x), 0, π)', tr('t.definite-integral-key-lower.d393d6', 'Definite integral (∫ₐᵇ key): lower limit, then upper limit', '定積分（∫ₐᵇ キー）。下端、上端の順')),
      ['integrate(e^(−x^2), −∞, ∞)', tr('t.improper-integral-key-the.eeba53', 'Improper integral (∞ key): the Gaussian integral', '広義積分（∞ キー）。ガウス積分')],
      ['integrate(integrate(x × y, 0, 1, x), 0, 2, y)', tr('t.double-integral-the-fourth.9b5345', 'Double integral (the fourth argument is the variable)', '重積分（4 つ目が積分する変数）')],
      ['integrate(√(1 − x^2), −1, 1)', tr('t.area-of-a-half-circle-the.a1d17b', 'Area of a half circle. The result is exactly π/2', '半円の面積。結果は厳密に π/2')],
      inRadians('romberg(sin(x)/x, 1, 2)', tr('t.numerical-integration.5396ff', 'Numerical integration (Romberg method)', '数値積分（ロンバーグ法）'))
    ]],
    [tr('t.limits-series-and.683f6b', 'Limits, series and differential equations', '極限・級数・微分方程式'), [
      inRadians('limit(sin(x)/x, 0)', tr('t.limit-lim-key.5ce86a', 'Limit (lim key)', '極限（lim キー）')),
      ['limit((1 + 1/x)^x, ∞)', tr('t.limit-at-infinity.55d3df', 'Limit at infinity', '無限大での極限')],
      ['limit(1/x, 0, x, 1)', tr('t.limit-from-the-right-the.810000', 'Limit from the right (the last 1 means from the right, −1 from the left)', '右からの極限（最後の 1 が右側、−1 が左側）')],
      ['sum(x^2, 1, 10)', tr('t.sum-key-from-x-1-to-10.bd193e', 'Sum (Σ key) from x = 1 to 10', '総和（Σ キー）。x = 1 から 10 まで')],
      ['product(x, 1, 5)', tr('t.product-key.e54fba', 'Product (Π key)', '総乗（Π キー）')],
      ['dsolve(diff(y, x) = −2y, 5)', tr('t.differential-equation-y-2y.b790a7', 'Differential equation y′ = −2y with y(0) = 5 (dsolve key)', '微分方程式 y′ = −2y、y(0) = 5（dsolve キー）')],
      inRadians('newtonsolve(cos(x) = x, 1)', tr('t.numerical-solution-newton-s.cdd7dc', "Numerical solution (Newton's method, starting at 1)", '方程式の数値解（ニュートン法、初期値 1）'))
    ]],
    [tr('t.matrices.cff7d0', 'Matrices', '行列'), [
      ['[1, 2; 3, 4] × [5, 6; 7, 8]', tr('t.matrix-product-type-matrices.fcaffd', 'Matrix product. Type matrices with the Matrix keys (";" ends a row)', '行列の積。「行列」のキーで入力（; が行の区切り）')],
      ['[1, 2; 3, 4]^−1', tr('t.inverse-a-key.459c3a', 'Inverse (A⁻¹ key)', '逆行列（A⁻¹ キー）')],
      ['det([1, 2, 3; 4, 5, 6; 7, 8, 10])', tr('t.determinant-det-key.5b4935', 'Determinant (det key)', '行列式（det キー）')],
      ['transpose([1, 2, 3; 4, 5, 6])', tr('t.transpose-a-key.b4b4e1', 'Transpose (Aᵀ key)', '転置行列（Aᵀ キー）')],
      ['[2, 1; 1, 3]^−1 × [3; 5]', tr('t.solve-the-linear-system-a-x.207b37', 'Solve the linear system A x = b', '連立一次方程式 A x = b を解く')],
      ['rref([2, 1, 3; 1, 3, 5])', tr('t.reduced-row-echelon-form.308ff5', 'Reduced row echelon form', '行基本変形（行簡約階段形）')],
      ['rk([1, 2; 2, 4])', tr('t.rank-trace-gives-the-trace.6cdb58', 'Rank (trace gives the trace)', '階数（ランク）。trace はトレース')],
      ['solve(det([2, 1; 1, 2] − x × identity(2)) = 0)', tr('t.eigenvalues-solve-the.c2538e', 'Eigenvalues (solve the characteristic equation)', '固有値（固有方程式を解く）')]
    ]],
    [tr('t.vectors.c4d8fa', 'Vectors', 'ベクトル'), [
      ['dot([1, 2, 3], [4, 5, 6])', tr('t.dot-product.537d02', 'Dot product', '内積')],
      ['cross([1, 0, 0], [0, 1, 0])', tr('t.cross-product.761b09', 'Cross product', '外積')],
      ['norm([3, 4])', tr('t.length-norm.c83e6d', 'Length (norm)', '長さ（ノルム）')],
      ['[1, 2, 3] + 2 × [4, 5, 6]', tr('t.sum-and-scalar-multiple.05568d', 'Sum and scalar multiple', '和とスカラー倍')]
    ]],
    [tr('t.number-bases-and-integers.4a5c76', 'Number bases and integers', '進数・整数'), [
      ['255 to hex', tr('t.to-hexadecimal-to-bin-and-to.a1392a', 'To hexadecimal (to bin and to oct too)', '16 進数に（to bin、to oct も）')],
      ['0xFF + 0b1010', tr('t.mix-hexadecimal-and-binary.afcf47', 'Mix hexadecimal and binary', '16 進数と 2 進数をまぜて計算')],
      ['2026 to roman', tr('t.roman-numerals.36ae8a', 'Roman numerals', 'ローマ数字')],
      ['factor(360)', tr('t.prime-factorization.4a9ea4', 'Prime factorization', '素因数分解')],
      ['gcd(84, 36)', tr('t.greatest-common-divisor-lcm.aa6c21', 'Greatest common divisor (lcm: least common multiple)', '最大公約数（lcm は最小公倍数）')]
    ]],
    [tr('t.dates.842b7b', 'Dates', '日付'), [
      ['today + 100 days', tr('t.the-date-100-days-from-today.6548de', 'The date 100 days from today', '100 日後の日付')],
      ['days(today, "2027-01-01")', tr('t.days-between-two-dates.02bf91', 'Days between two dates', '2 つの日付の間の日数')],
      ['"2026-12-25" − 3 weeks', tr('t.subtract-a-period-from-a.418986', 'Subtract a period from a date', '日付から期間を引く')]
    ]],
    [tr('t.statistics-uncertainty-and.84792b', 'Statistics, uncertainty and constants', '統計・誤差・定数'), [
      ['mean(3, 5, 8, 12)', tr('t.mean-median-median-stdev.16e211', 'Mean (median: median, stdev: standard deviation)', '平均（median は中央値、stdev は標準偏差）')],
      ['(5 ± 0.2) m × (3 ± 0.1) m', tr('t.propagation-of-uncertainty.bbcfb8', 'Propagation of uncertainty', '誤差（不確かさ）の伝わり方')],
      ['1 g × c^2 to kWh', tr('t.physical-constants-c-is-the.d31002', 'Physical constants (c is the speed of light)', '物理定数（c は光速）')],
      ['planck × 500 THz to eV', tr('t.with-the-planck-constant.8b75d4', 'With the Planck constant', 'プランク定数を使った計算')],
      ['gamma(1/2)', tr('t.gamma-function-special.1f3ee5', 'Gamma function (special functions such as zeta, erf and besselj too)', 'ガンマ関数（zeta、erf、besselj などの特殊関数も使えます）')]
    ]]
  ];
  const TIPS = [
    tr('t.the-result-is-shown-below.634cc4', 'The result is shown below while you type. Press = to confirm it and keep it in the history.', '入力している間に結果が下に表示されます。= を押すと確定して、履歴に残ります。'),
    tr('t.tap-a-result-in-the-history.443fd0', 'Tap a result in the history to insert it, tap an expression to edit it again, or touch and hold to copy or delete.', '履歴の結果をタップすると式に挿入、式をタップするともう一度編集、長押しでコピーや削除ができます。'),
    tr('t.the-key-types-to-conversion.6c5a84', 'The → key types "to" (conversion of units, currencies and number bases). Example: 5 km → mi', '→ キーは「to」（単位・通貨・進数の変換）です。例：5 km → mi'),
    tr('t.after-the-units-you-can.e638f4', 'After →, the units you can convert to are suggested below the input field (number formats such as hex when there is no unit): tap one to type it. With the phone keyboard, the names of functions, units and constants are suggested while you type them.', '→ の後には、変換先の候補（同じ種類の単位。単位がなければ 16 進数などの表し方）が入力欄の下に出ます。タップすると入力されます。スマホのキーボードで入力しているときは、関数・単位・定数の名前の候補も出ます。'),
    tr('t.switch-the-keys-with-the.fd6fdb', 'Switch the keys with the tabs 123, Functions, Calculus and Matrix. The ⌨ key opens the phone keyboard.', 'キーは「123」「関数」「解析」「行列」のタブで切り替えます。⌨ キーでスマホのキーボードも使えます。'),
    tr('t.touch-and-hold-the-x-key-for.ecdcc1', 'Touch and hold the x key for other letters: y, z, t, n, a, b, c, k, θ.', 'x キーを長押しすると、ほかの文字（y・z・t・n・a・b・c・k・θ）を選べます。'),
    tr('t.a-fraction-the-key-on-the.53efc2', 'A fraction: the □/□ key on the Functions page, or touch and hold ÷. Type the numerator, "Next box ▶", then the denominator. Selected text becomes the numerator. Results such as 1/6 are shown as fractions.', '分数は「関数」ページの □/□ キーか、÷ キーの長押しで入力します。分子を入れて「次の欄 ▶」、分母を入れます。選んだ部分は分子になります。1/6 のような結果も分数の形で表示します。'),
    tr('t.the-solve-key-opens-a-form.03177d', 'The solve key opens a form for an equation (left side = right side); "+ Add an equation" makes a system of equations.', 'solve キーで方程式を入力する画面（左辺 = 右辺）が開きます。「＋ 式を追加」で連立方程式になります。'),
    tr('t.above-the-input-field-draws.c50eab', '📈 above the input field draws the graph of what is typed: an expression in x (2D) or in x and y (3D), an equation such as y = 2x + 1, x² + y² = 4 or z = x y, or a matrix of numbers with 2 or 3 columns (points). Long-pressing a line of the history offers the same.', '入力欄の上の 📈 で、入力した式のグラフを描けます。x の式は 2D、x と y の式は 3D、y = 2x + 1、x² + y² = 4、z = x y のような方程式、2 列か 3 列の数の行列（点）も描けます。履歴の行を長押ししても同じことができます。'),
    tr('t.in-the-graph-area-finds-the.4c6644', 'In the graph, "Area" finds the area between a function and the x axis or between two functions (the crossing points are offered as ranges), and "Length" the length of a curve or the perimeter between two functions. "Example" draws a circle or an ellipse.', 'グラフの「面積を求める」で、関数と x 軸の間や 2 つの関数の間の面積（交点の間の範囲を選べます）、「長さ・周」で曲線の長さや 2 つの関数に囲まれた部分の周の長さが求められます。「図形の例」で円や楕円を描けます。'),
    tr('t.3d-among-the-round-buttons.74f1db', '⟳ 3D among the round buttons of a 2D graph turns the shaded region around the x axis and shows the solid in 3D at once, with its volume (QCalc Pro; without it, the solid and its volume in the 2D graph). Back in 2D (← Back to 2D), tap the line of the y axis (or the x axis) to turn around it; with y = k or x = k, drag its line. The region mirrored on the other side shows the cut through the solid. ↶ Undo in the message takes a change back.', '2D グラフの右の丸いボタン「⟳ 3D」を押すと、色の付いた部分を x 軸のまわりに回した立体が 3D で表示され、体積も分かります（QCalc Pro。無料版では、2D のグラフに立体の形と体積を表示します）。「← 2D に戻る」で 2D に戻り、y 軸（または x 軸）の線をタップすると、その軸のまわりに回します。y = k・x = k は線をドラッグして動かせます。軸の反対側に薄く映った形が、立体を軸で切った形です。変更した後は、メッセージの「↶ 元に戻す」で戻せます。'),
    tr('t.make-a-solid-cross-sections.94add0', '"Make a solid ▾" → "Cross sections": squares □, equilateral triangles △ or half discs ◠ stand across x on the shaded region (more shapes under "More shapes ▾"); the volume V = ∫ A(s(x)) dx, s being the width of the region.', '「立体にする ▾」→「断面の立体」では、色の付いた部分の上に、x 軸に垂直に正方形 □・正三角形 △・半円 ◠ を立てた立体の体積 V = ∫ A(s(x)) dx を求めます（s は底面の幅。ほかの形は「詳しく：ほかの形 ▾」）。'),
    tr('t.in-make-a-solid-show-the.e574ec', 'In "Make a solid", "Show the method with lines" draws the thin disks or rings (across the axis) or the shells (along the axis) that the volume adds up, n of them. When the region is on one side of the axis, the theorem of Pappus and Guldinus is shown too: V = 2π d A (A the area, d the distance of its center from the axis). In the 3D view the slider "Angle" turns the solid from 0° to 360° (180°: cut in half); ▶ turns it again.', '「立体にする」の「方法を線で見せる」では、体積を足し合わせる薄い円板・穴のあいた円板（軸に垂直）か、殻（軸に平行）を n 本の線で描きます。領域が軸の片側にあるときは、パップス・ギュルダンの定理 V = 2π d A（A は面積、d は重心から軸までの距離）も表示します。3D で見るときは「角度」のスライダーで 0° から 360° まで回せます（180° で半分に切った形）。▶ でもう一度回ります。'),
    tr('t.in-the-3d-graph-volume-and.e36325', 'In the 3D graph, "Volume and surface" shows the volume under the surface that is drawn (or between two surfaces) and the surface area as soon as it is opened, over the rectangle or over a disk x² + y² ≤ R². For a solid made in the 2D graph (⟳ 3D), in "Solid from a profile" or in "Shapes" (⟳ 3D), it shows the values found there. Under "Example" at the bottom, every solid of "Shapes" can be drawn in 3D with its values ("Change the numbers" opens "Shapes").', '3D グラフの「体積・表面積」を開くと、いま描いている曲面の下（曲面が 2 つならその間）の体積と表面積が表示されます。範囲は長方形か円 x² + y² ≤ R² です。2D グラフ（⟳ 3D）や「輪郭から回転体」、「図形」（⟳ 3D）で作った立体では、そこで求めた値を表示します。下の「図形の例」では、「図形」のすべての立体を、その値のまま 3D で描けます（「数を変える」で「図形」が開きます）。'),
    tr('t.its-region-enclosed-finds-by.b7d82a', 'Its region "Enclosed" finds by itself the part where one surface is above the other (or above z = 0), bounded by where they meet, as for z = x² + y² and z = 4 (8π): the region is described (x² + y² ≤ 4) and outlined on the floor, and several parts are given one by one.',
      '範囲の「囲まれた部分」は、一方の曲面がもう一方より上にある部分（または z = 0 より上の部分）を、交線から自動で見つけます。例：z = x² + y² と z = 4 なら 8π。範囲を式（x² + y² ≤ 4）で示して床に輪郭を描き、部分が複数あれば部分ごとに求めます。'),
    tr('t.its-region-custom-takes-a.fb8670', 'Its region "Custom" takes a region you type: a rectangle a ≤ x ≤ b, c ≤ y ≤ d, a disk with a center, a ring, a sector (in degrees or radians), the region between two curves (g₁(x) ≤ y ≤ g₂(x) or h₁(y) ≤ x ≤ h₂(y)), or inequalities joined by "and" (x²/4 + y² ≤ 1 and y ≥ 0). The iterated integral is shown and can be put into the input field. "Volume" counts the parts below as positive, "Integral" as negative (sin x over [0, 2π] × [0, 1]: 4 and 0).', '範囲の「指定」では、範囲を式で入れられます：長方形 a ≤ x ≤ b・c ≤ y ≤ d、中心のある円、環、扇形（度でもラジアンでも）、2 本の曲線ではさむ範囲（g₁(x) ≤ y ≤ g₂(x) または h₁(y) ≤ x ≤ h₂(y)）、「かつ」でつないだ不等式（x²/4 + y² ≤ 1 かつ y ≥ 0）。累次積分の式を示し、入力欄に入れることもできます。「体積」は下の部分もプラス、「積分の値」はマイナスとして数えます（sin x、[0, 2π] × [0, 1] なら 4 と 0）。'),
    tr('t.1-1-in-the-graph-makes-one.c8c1ed', '1:1 in the graph makes one unit as long on every axis, so a circle or a sphere looks round. In 3D it turns on by itself when the ranges are about the same.', 'グラフの「1:1」で、どの軸も 1 目盛りの長さがそろい、円や球が丸く見えます。3D では範囲の長さが近いときに自動でオンになります。'),
    tr('t.calculus-under-a-2d-graph.ad7e76', '"Calculus" under a 2D graph draws f′ and ∫f, the tangent at x = a, and marks zeros and extrema; in 3D, "Partial derivatives" draws ∂f/∂x and ∂f/∂y.', '2D グラフの「微分・接線・極値」で f′ と ∫f、x = a での接線を描き、零点と極値に印を付けます。3D の「偏微分」では ∂f/∂x と ∂f/∂y を描きます。'),
    tr('t.in-the-forms-draws-the-graph.720462', '📈 in the forms draws the graph that goes with them: a derivative with its tangent, the area of an integral, the lines or planes of a linear system with its solution, the rows of a matrix as points.', '入力フォームの 📈 で、その計算に合うグラフを描きます。微分なら接線、定積分なら面積、連立方程式なら直線や平面と解の点、行列なら各行の点です。'),
    tr('t.calculus-has-keys-for.9edec5', 'Calculus has keys for derivatives, integrals, limits, sums and differential equations; Matrix has keys to type matrices and for determinants, inverses and more. "more…" opens the list of the functions of that field.', '「解析」には微分・積分・極限・総和・微分方程式、「行列」には行列の入力と行列式・逆行列などのキーがあります。「ほか…」でその分野の関数の一覧が開きます。'),
    tr('t.the-calculus-keys-d-dx-lim.427072', 'The calculus keys (d/dx, ∫, lim, Σ …) open a form with boxes where the mathematics is written: the limits above and below ∫, the variable under lim. Tap a box (or "Next box ▶") and type with the keys; the result is shown at once. "Insert" puts the expression into the input field.', '解析のキー（d/dx、∫、lim、Σ など）を押すと、数式の形に欄が並んだ入力フォームが開きます（∫ の上下に上端・下端、lim の下に変数など）。欄をタップするか「次の欄 ▶」で選んでキーで入力すると、結果がすぐに表示されます。「式に入れる」で入力欄に入ります。'),
    tr('t.an-empty-box-of-a-form.7e99e5', 'An empty box of a form becomes □ in the input field: it is selected, so the next key types over it, and "Next box ▶" goes to the next □.', 'フォームで空のままの欄は、入力欄では □ になります。□ は選ばれた状態なので、そのままキーを押すと置き換わります。「次の欄 ▶」で次の □ に移ります。'),
    tr('t.above-the-input-field-the.3950d5', 'Above the input field the expression is shown in math notation (fractions, powers, roots, integrals), so you can check what you typed. It can be turned off in the settings.', '入力欄の上に、式が数式の形（分数・べき乗・根号・積分など）で表示されるので、入力した内容を確かめられます。設定で表示しないこともできます。'),
    tr('t.touch-and-hold-a-result-with.f64d2e', 'Touch and hold a result with x (x³ − 3x), or tap its ⋯, to differentiate or integrate it, draw its graph or put in a value for x.', 'x を含む結果（x³ − 3x など）を長押しするか ⋯ をタップすると、微分・積分・グラフ・x への値の代入ができます。'),
    tr('t.type-the-of-an-equation-with.a4829b', 'Type the "=" of an equation with the = of the key page ≦∈α, or with the a=b key when the natural display is off (the large = key calculates). Example: solve(x^2 = 16)', '方程式の「=」は、キーのページ ≦∈α の = で入力します。自然表示がオフのときは a=b キーでも入ります（大きい = キーは計算の確定です）。例：solve(x^2 = 16)'),
    tr('t.language-in-the-menu-or-the.1adb9a', 'Language (in the menu or the settings): "Same as device" follows the language of the phone, also when it is changed; if QCalc does not support that language, it is shown in English. A language chosen in the list stays when the phone\'s language changes.', '言語（メニューか設定）：「端末の設定に合わせる」にすると、スマホの言語に合わせて変わります。スマホの言語に QCalc が対応していないときは、英語で表示します。一覧から選んだ言語は、スマホの言語を変えても変わりません。'),
    tr('t.tools-statistics-values-one.839e4d', 'Tools → Statistics: values one per row (or pasted from a spreadsheet) give the mean, median, standard deviations and quartiles; with two columns x and y, the regression line, r and R², and the points with the line in a graph.', '道具 →「統計」：値を 1 行に 1 つ入力すると（表計算ソフトから貼り付けもできます）、平均・中央値・標準偏差・四分位数を表示します。x と y の 2 列なら、回帰直線・相関係数・決定係数と、点と直線のグラフを表示します。'),
    tr('t.in-the-app-tools-open-qcalc.9a33b4', 'In the app: Tools → "Open QCalc quickly" puts a widget with the last result on the home screen or adds a tile to the quick settings. Touch and hold the QCalc icon for New calculation, Tools and Convert.', 'アプリでは「道具」→「QCalc をすぐ開く」で、最後の結果が見えるウィジェットをホーム画面に置いたり、クイック設定にタイルを足したりできます。QCalc のアイコンを長押しすると「新しい計算」「道具」「換算」を選べます。'),
    tr('t.with-a-decimal-comma.7ae6fe', 'With a decimal comma (Settings → Number format: 1.234,5 or 1 234,5, or automatically in such a region) type 1,5 and separate the arguments with ";": max(1,5; 2). In a matrix the elements are separated by spaces: [1,5 2; 3 4]. The history stays as it was when the setting is changed.', '小数点を「,」にした場合（設定 →「数の書き方」で 1.234,5 か 1 234,5、または自動でその地域）は、1,5 のように入れ、引数は「;」で区切ります：max(1,5; 2)。行列の要素は空白で区切ります：[1,5 2; 3 4]。設定を変えても履歴はそのままです。'),
    tr('t.type-a-matrix-as-1-2-3-4.240d66', 'Type a matrix as [1, 2; 3, 4]: "," between the elements and ";" between the rows. Matrix results are shown as tables in the history.', '行列は [1, 2; 3, 4] のように、要素を「,」、行を「;」で区切って入力します。結果の行列は履歴に表の形で表示されます。'),
    tr('t.the-key-of-the-matrix-page.4235be', 'The ▦ key of the Matrix page opens a grid of cells: set the rows and columns with + and −, type the elements and choose what to calculate (determinant, inverse, transpose, rank, eigenvalues, linear system). det, Aᵀ and A⁻¹ open it too when the input field is empty. Touch and hold a matrix result to edit it there.', '「行列」ページの ▦ キーで、行列を表の形で入力する画面が開きます。行と列の数を + と − で決めて要素を入れ、計算（行列式・逆行列・転置・階数・固有値・連立方程式）を選びます。入力欄が空のときは det・Aᵀ・A⁻¹ のキーでも開きます。結果の行列を長押しすると、その画面で編集できます。'),
    tr('t.tap-rad-auto-and-dec-at-the.563a27', 'Tap RAD, AUTO and DEC at the top to switch the angle unit, exact or approximate results, and the number base of results.', '上の「RAD」「自動」「10 進」をタップすると、角度の単位、厳密・近似、結果の進数が切り替わります。'),
    tr('t.find-functions-units-and.75d72e', 'Find functions, units and constants in "Lists" in the menu (search by name or description, for example "integral", "mile" or "speed of light").', '関数・単位・定数は、メニューの「一覧」から日本語でも探せます（例：「積分」「マイル」「光速」）。'),
    tr('t.the-at-the-top-right-is-the.79924c', 'The 🕘 at the top right is the menu of the history (export, clear). The ⋯ at the left of a result is the menu of that result, the same as touching and holding it.', '右上の 🕘 は履歴のメニュー（書き出し・消去）です。結果の左の ⋯ は、その結果のメニューです（長押しと同じ）。'),
    tr('t.draw-graphs-with-graph-in.5dac2a', 'Draw graphs with "Graph" in the menu: 2D graphs of y = f(x) and 3D graphs of z = f(x, y). Expressions with derivatives or integrals such as diff(x^3 − 3x) can be drawn as they are.', 'グラフはメニューの「グラフ」から。y = f(x) の 2D と、z = f(x, y) の 3D が描けます。diff(x^3 − 3x) のように、微分や積分の式もそのまま描けます。'),
    tr('t.an-expression-cleared-with.06cb4e', 'An expression cleared with AC comes back with "Undo", which appears right after.', 'AC で消した式は、すぐ後に出る「元に戻す」で戻せます。'),
    tr('t.the-solids-in-tools-include.2911db', 'The solids in "Tools" include a frustum of a cone, a hemisphere, a spherical cap, an ellipsoid, prisms and a pipe, and "Tanks: liquid and level" gives the amount of liquid in a horizontal or vertical tank, a sphere or a cone with its point down from the height of the liquid (with how full it is), and the height for an amount (1000 L). Round sizes can be typed as diameters; volumes can be shown in L, mL, m³, cm³, US gal or ft³, and a material (water, concrete, iron…) gives the weight.',
      '「道具」の「立体の図形」には円錐台・半球・球欠・楕円体・角柱・パイプもあります。「容器の液量」では、横置き・縦置きの円筒、球形、下向きの円錐のタンクについて、液面の高さから液量（満杯に対する割合も）、液量（1000 L など）から高さを求められます。丸い形の大きさは直径でも入力できます。体積は L・mL・m³・cm³・US gal・ft³ で表示でき、材料（水・コンクリート・鉄など）を選ぶと重さも分かります。'),
    tr('t.areas-lengths-and-volumes-of.5b0f4f', 'Areas, lengths and volumes of shapes: "Tools" in the menu. Search for what you want to do (for example "tank" or "volume") or choose a tool from its group, type the sizes, and the results appear at once. Tap a result to put its expression into the input field, keep it in the history or copy it. In a graph, "Area and length" shades the area, and its edges can be dragged.', '図形の面積・長さ・体積は、メニューの「道具」で求められます。やりたいこと（例：「タンク」「体積」）で探すか、まとまりから道具を選び、大きさを入力すると、すぐに結果が表示されます。結果をタップすると、式を入力欄に入れる・履歴に残す・コピーができます。グラフでは「面積・長さ」で面積に色が付き、両端をドラッグして範囲を変えられます。'),
    tr('t.in-area-and-length-of-a-2d.cb5277', 'In "Area and length" of a 2D graph, the switch shows the area or the length (the perimeter between two functions), calculated again whenever the range changes. "Make a solid ▾" turns the shaded region once around the x axis, the y axis, y = k or x = k: the volume, the curved surfaces and the surface with the end faces, exact when possible, with the formula used (thin disks, rings or cylinders) and a 3D view. Where the region is on both sides of the axis, the overlap counts once.', '2D グラフの「面積・長さ」では、切り替えで面積か長さ（2 つの関数の間なら周の長さ）を求め、範囲を変えると計算し直します。「立体にする ▾」では、色の付いた部分を x 軸・y 軸・y = k・x = k のまわりに 1 回転させた立体の体積、曲面の面積、端の面を含む表面積を求めます（できるときは厳密な値）。使った式（薄い円板・穴のあいた円板・薄い円筒を重ねる方法）も示し、3D でも見られます。領域が軸の両側にあるときは、重なる部分を 1 回だけ数えます。'),
    tr('t.volume-from-measured-values.16d4b8', '"Volume from measured values" in "Tools": a table of cross sections (the average end area method and Simpson’s rule, with the reason when Simpson’s rule cannot be used) or the heights at the corners of a grid (the method of point heights, V = ab/4 (Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄)). A table can be pasted from a spreadsheet; the volume is given in m³ and L.', '「道具」の「測った値から体積」では、断面積の表から平均断面法とシンプソンの公式（使えないときは理由も）、格子の角の高さから点高法（V = ab/4 (Σh₁ + 2Σh₂ + 3Σh₃ + 4Σh₄)）で体積を求めます。表は表計算ソフトから貼り付けられ、結果は m³ と L で表示します。'),
    tr('t.below-a-graph-there-is-a-row.d25544', 'Below a graph there is a row of samples (a heart, waves, a doughnut, a ripple …): tap one to draw it, then change its functions and ranges as you like.', 'グラフの下にサンプル（ハート、波、ドーナツ、波紋など）が並んでいます。タップすると描けるので、式や範囲を変えて試せます。'),
    tr('t.in-a-form-and-undo-and-redo.73a9de', 'In a form, ↶ and ↷ undo and redo, and ⋯ clears all boxes. A form closed without being used keeps its boxes. The matrix form keeps its matrix for the next calculation, takes a table pasted from a spreadsheet, and its ⋯ menu inserts or deletes a row or a column.', 'フォームでは ↶ ↷ で「元に戻す」「やり直す」、⋯ で「すべての欄を消去」ができます。フォームを使わずに閉じても、入れた内容は次に開いたときに残っています。行列の画面は入れた行列を次の計算まで覚えていて、表計算ソフトの表を貼り付けでまとめて入れられ、⋯ から行や列の挿入・削除もできます。')
  ];
  function useExample(text) {
    while (panelStack.length) closePanel();
    QC.turn.put(() => { setExpr(text); focusExpr(); }, text);
  }
  function openExamples(at) {
    const p = panel('examples', tr('t.examples-and-tips.8ac652', 'Examples and tips', '使い方と例'), (p) => {
      // (1.12.0, H) the user manual, first
      p.body.append(el('div', { class: 'card manual-card' },
        tapButton({ class: 'btn manual-btn', text: '📖 ' + tr('t.user-manual.91222f', 'User manual', '取扱説明書') }, () => openManual('')),
        el('div', { class: 'muted', text: tr('t.every-feature-step-by-step.71b4c2', 'Every feature step by step, on the web and as a PDF', 'すべての機能を手順つきで（Web と PDF）') })));
      p.body.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.examples-tap-one-to-put-it.e6c0a7', 'Examples (tap one to put it in the input field)', '式の例（タップすると入力欄に入ります）') }));
      // ((feature/retention-2612) the examples of the first screen that are not there any more (3 are): the unit of the country and the
      // loan of the language, as they were (the loan opens its tool with its values)
      const own = el('div', { class: 'card ex-group' }, el('div', { class: 'ex-title', text: tr('t.everyday-examples.7af4a7', 'Everyday examples', '身近な例') }));
      for (const x of STARTERS().filter((x) => x.more)) {
        own.append(x.expr ? el('button', { class: 'ex-row', onclick: () => useExample(x.expr) }, el('span', { class: 'mono ex-expr', text: toDisplay(x.expr) }), el('span', { class: 'ex-note', text: x.say || '' }))
          : el('button', { class: 'ex-row ex-open', onclick: () => runStarter(x) }, el('span', { class: 'ex-expr', text: x.label }), el('span', { class: 'ex-note', text: tr('t.opens-the-loan-tool-with.45368a', 'Opens the loan tool with these values', 'この値でローンの計算を開きます') })));
      }
      p.body.append(own);
      for (const [group, rows] of EXAMPLES) {
        const box = el('div', { class: 'card ex-group' }, el('div', { class: 'ex-title', text: group }));
        for (const [text, note] of rows) {
          box.append(el('button', { class: 'ex-row', onclick: () => useExample(text) },
            el('span', { class: 'mono ex-expr', text: toDisplay(text) }), el('span', { class: 'ex-note', text: note })));
        }
        p.body.append(box);
      }
      p.body.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.tips.4cf1b5', 'Tips', '使い方のヒント') }),
        el('div', { class: 'card tips-card' }, el('ul', { class: 'tips' }, ...TIPS.map((t) => el('li', { text: t })))),
        el('div', { class: 'form-hint', text: tr('t.expressions-are-written-as.006dc3', 'Expressions are written as in Qalculate!. The functions, units and currencies are in "Lists" in the menu.', '式の書き方は Qalculate! と同じです。使える関数・単位・通貨は、メニューの「一覧」にあります。') }));
    });
    // (the note shown when the manual cannot be opened offline leads here)
    if (at === 'tips') { const t = p.body.querySelector('.tips-card'); if (t) setTimeout(() => t.scrollIntoView({ block: 'start' }), 250); }
    return p;
  }

