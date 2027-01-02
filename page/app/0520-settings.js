  // ------------------------------------------------------------ settings
  // ((2.2.0, refactor/parts-cross-220) moved as it was from 0050 (NUMFMT_SAMPLE) and 0060 (ANGLE_LABEL, APPROX_LABEL): only this part uses it)
  const NUMFMT_SAMPLE = { dot: '1,234.5', comma: '1.234,5', space: '1 234,5' };
  const ANGLE_LABEL = { rad: 'RAD', deg: 'DEG', gra: 'GRA' };
  const APPROX_LABEL = { auto: tr('t.auto.50c3f1', 'AUTO', '自動'), exact: tr('t.exact.2f0113', 'EXACT', '厳密'), approx: tr('t.approx.a56972', 'APPROX', '近似') };
  // color themes (QCalc Pro): the colors of the keys and the highlights (style.css)
  const THEMES = [['blue', tr('t.blue.7d44bc', 'Blue', 'ブルー')], ['green', tr('t.green.933bf2', 'Green', 'グリーン')], ['teal', tr('t.teal.df0ad3', 'Teal', 'ティール')],
    ['purple', tr('t.purple.32576f', 'Purple', 'パープル')], ['rose', tr('t.rose.51ad0e', 'Rose', 'ローズ')], ['orange', tr('t.orange.09fb6a', 'Orange', 'オレンジ')], ['graphite', tr('t.graphite.220c98', 'Graphite', 'グラファイト')]];
  // ((2.6.0, L74) the colors of the wallpaper: offered where the phone gives them, Android 12 and later)
  try { if (S.theme === 'wall' || JSON.parse(window.QalcNative.appInfo()).wall) THEMES.push(['wall', tr('t.wallpaper-colors.1d2af8', 'Wallpaper colors', '壁紙の色')]); } catch (e) { /* quiet-ok: a browser has none */ }
  const SETTINGS = [
    [tr('t.language.89b86a', 'Language', '言語'), [
      ['lang', LANG_TITLE, [['auto', langAutoLabel()]].concat(LANG_NAMES), langAutoNote()]
    ]],
    [tr('t.calculation.dc6751', 'Calculation', '計算'), [
      ['angle', tr('t.angle-unit.df6eaf', 'Angle unit', '角度の単位'), [['rad', tr('t.radians.3a32fc', 'Radians', 'ラジアン')], ['deg', tr('t.degrees.f36756', 'Degrees', '度')], ['gra', tr('t.gradians.481387', 'Gradians', 'グラード')]]],
      ['approx', tr('t.exact-or-approximate.121b69', 'Exact or approximate', '厳密計算と近似'), [['auto', tr('t.automatic-exact-and.969c0c', 'Automatic (exact and approximate)', '自動（厳密値と近似値）')], ['exact', tr('t.always-exact.73c8dc', 'Always exact', '常に厳密')], ['approx', tr('t.always-approximate-decimals.17ecc9', 'Always approximate (decimals)', '常に近似（小数）')]],
        tr('t.automatic-also-shows-an.f3cf2b', 'Automatic also shows an approximate value for results with √2, π and the like', '自動では √2 や π を含む結果に近似値も並べて表示します')],
      ['structuring', tr('t.simplification.de02a7', 'Simplification', '式の整理'), [['simplify', tr('t.simplify.965a00', 'Simplify', '簡約')], ['factorize', tr('t.factorize.e2f2cd', 'Factorize', '因数分解')], ['expand', tr('t.expand.9869e5', 'Expand', '展開')]]],
      ['complex', tr('t.complex-number-form.a70320', 'Complex number form', '複素数の形式'), [['rect', 'a + bi'], ['exp', tr('t.exponential.345334', 'Exponential', '指数形式')], ['polar', tr('t.polar.b64fba', 'Polar', '極形式')], ['cis', tr('t.cis.e64915', 'cis', 'cis 形式')]]],
      ['units', tr('t.automatic-unit-conversion.f83372', 'Automatic unit conversion', '単位の自動変換'), [['optimal', tr('t.best-unit.b1ca14', 'Best unit', '最適な単位')], ['si', tr('t.best-si-unit.36db1d', 'Best SI unit', 'SI 単位で最適')], ['base', tr('t.base-units.22cbd0', 'Base units', '基本単位')], ['none', tr('t.none.6eef66', 'None', 'しない')]]],
      ['mixed_units', tr('t.mixed-units-3-ft-2-in-and.e94754', 'Mixed units (3 ft + 2 in and the like)', '複合単位で表示（3 ft + 2 in など）'), 'bool'],
      // (1.18.0, ④) the quantity and the SI base units of an answer with units, one line under it
      ['show_units', tr('t.check-the-units-of-the.b3ef0e', 'Check the units of the answer', '答えの単位を確かめる'), 'bool',
        tr('t.one-small-line-under-the.36b94f', 'One small line under the answer being typed and the answer kept after =: what it is (force) and the answer in the SI base units (49 kg·m/s²). You are told about a sum whose units do not match (1 m + 1 s) even when this is off',
          '入力中の答えと ＝ のあとの答えの下に、何の量か（力）と、SI の基本単位で表した答え（49 kg·m/s²）を 1 行で表示します。単位の合わない足し算（1 m + 1 s など）は、オフでも知らせます')],
      ['time_limit', tr('t.time-limit-seconds.08e1ba', 'Time limit (seconds)', '計算の制限時間（秒）'), 'number',
        tr('t.1-to-3600-seconds-default-20.32bea8', '1 to 3600 seconds (default 20). A calculation with = is stopped after this time; tap "Calculating…" to stop it sooner',
          '1〜3600 秒（既定 20）。「=」の計算がこの時間を過ぎると中止します。「計算中…」をタップすれば途中でも止められます')]
    ]],
    [tr('t.display.574ff9', 'Display', '表示'), [
      ['numfmt', tr('t.number-format.ebe7cb', 'Number format', '数の書き方'), [['auto', trf('t.automatic-as-in-your-region.1025af', 'Automatic: as in your region ({0})', '自動：地域の書き方（{0}）', NUMFMT_SAMPLE[localeFormat(deviceLocale())])],
        ['dot', NUMFMT_SAMPLE.dot], ['comma', NUMFMT_SAMPLE.comma], ['space', NUMFMT_SAMPLE.space]],
        tr('t.the-decimal-sign-of-the.6c8668', 'The decimal sign of the numbers you type and see. With 1,5 the arguments are separated by ";": max(1,5; 2)', '入力・表示する数の小数点。1,5 の書き方では、引数を「;」で区切ります：max(1,5; 2)')],
      ['fraction', tr('t.fractions.9f62f4', 'Fractions', '分数の表示'), [['auto', tr('t.automatic.ac9041', 'Automatic', '自動')], ['decimal', tr('t.decimal.e4c3a2', 'Decimal', '小数')], ['exact', tr('t.decimal-when-exact.56c078', 'Decimal (when exact)', '小数（厳密なときだけ）')], ['fraction', tr('t.fraction.e3037e', 'Fraction', '分数')], ['combined', tr('t.mixed-fraction.8cecb6', 'Mixed fraction', '帯分数')]]],
      ['precision', tr('t.precision-significant-digits.3886ba', 'Precision (significant digits)', '有効桁数'), 'number', proOffered()
        ? tr('t.2-to-200000-digits-default.630d5a', '2 to 200000 digits (default 15; above 1000 with QCalc Pro). Higher values take longer to calculate', '計算の精度（2〜200000桁、既定 15。1000 桁を超えるには QCalc Pro）。大きくするほど計算に時間がかかります')
        : tr('t.2-to-200000-digits-default.b2c997', '2 to 200000 digits (default 15). Higher values take longer to calculate', '計算の精度（2〜200000桁、既定 15）。大きくするほど計算に時間がかかります')],
      ['max_decimals', tr('t.maximum-decimal-places.80453b', 'Maximum decimal places', '小数点以下の最大桁数'), [['-1', tr('t.no-limit.10850b', 'No limit', '制限なし')], ['0', '0'], ['2', '2'], ['4', '4'], ['6', '6'], ['8', '8'], ['10', '10']]],
      ['base', tr('t.number-base-of-results.aa7eca', 'Number base of results', '結果の進数'), [['10', tr('t.decimal.e4c3a2 (base)', 'Decimal', '10 進数')], ['16', tr('t.hexadecimal.54b1a9', 'Hexadecimal', '16 進数')], ['2', tr('t.binary.66639f', 'Binary', '2 進数')], ['8', tr('t.octal.10500e', 'Octal', '8 進数')], ['12', tr('t.duodecimal.731769', 'Duodecimal', '12 進数')], ['-1', tr('t.roman-numerals.36ae8a', 'Roman numerals', 'ローマ数字')]]],
      ['notation', tr('t.exponential-notation.bc599a', 'Exponential notation', '指数表記'), [['auto', tr('t.automatic.ac9041', 'Automatic', '自動')], ['sci', tr('t.scientific-exponent-from.75012b', 'Scientific (exponent from about 1000)', '科学表記（1000 以上などで指数）')], ['eng', tr('t.engineering-exponent-a.bcc5c0', 'Engineering (exponent a multiple of 3)', '工学表記（指数は 3 の倍数）')], ['pure', tr('t.always.a91bcc', 'Always', '常に指数表記')], ['none', tr('t.never-all-digits.6b8edd', 'Never (all digits)', '使わない（全桁を表示）')]],
        tr('t.never-shows-all-digits-of.70d839', '"Never" shows all digits of large integers too', '「使わない」にすると大きな整数も全桁を表示します')],
      ['grouping', tr('t.digit-grouping-1-000.ce93f5', 'Digit grouping (1,000)', '3桁ごとに区切る'), 'bool'],
      ['math_view', tr('t.math-notation-for.633e78', 'Math notation for expressions and results', '式と結果を数式の形で表示'), 'bool',
        tr('t.fractions-powers-roots.074945', 'Fractions, powers, roots, integrals and the like: the expression above the input field, and results', '分数・べき乗・根号・積分などを、入力欄の上の式と結果に使います')],
      // ((1.19.0) the themes: tiles, the recommended first (QCalc Pro; Standard free))
      ['skin', tr('t.theme.a797e3', 'Theme', 'テーマ'), 'skin', tr('t.the-look-of-the-whole.67a561', 'The look of the whole calculator: the keys, their places and the calculations stay the same', '電卓全体の見た目です。キーの並びと計算は変わりません')],
      // ((2.5.0, D-242, K-9) the small letters above the keys with a theme: applyKeyHints, 0580)
      ['key_hints', tr('t.small-letters-above-the-keys.422d10', 'Small letters above the keys', 'キーの上の小さい文字'), 'bool',
        tr('t.what-touching-and-holding-a.f31f65', 'What touching and holding a key does: Learn, a/b (a fraction), y z t (letters). Shown only with a theme, on a screen that is high enough. When this is off, holding a key still does the same',
          'キーの長押しで何ができるか（学ぶ・a/b は分数・y z t は文字）を表示します。出るのは、テーマを使っていて、画面の高さが足りるときだけです。オフにしても、長押しの働きは変わりません')],
      ['appearance', tr('t.light-or-dark.a17b3a', 'Light or dark', 'ライト／ダーク'), [['system', tr('t.same-as-the-phone.95fc49', 'Same as the phone', '端末の設定と同じ')], ['light', tr('t.light.a36ef8', 'Light', 'ライト')], ['dark', tr('t.dark.ae1ef0', 'Dark', 'ダーク')]],
        tr('t.with-a-theme-other-than.61ea96', 'With a theme other than Standard, the colors of the theme are used', '標準以外のテーマを選んでいる間は、テーマの色を使います')],
      // (1.16.2, Z2) the history and the input field apart, each also with two fingers ("Custom (120%)" then)
      ['text_size_h', tr('t.text-size-history.77bfe7', 'Text size: history', '文字の大きさ：履歴'), 'textsize', tr('t.also-with-two-fingers-on-the.e38ed2', 'Also with two fingers on the history', '履歴の上で 2 本指でも変えられます')],
      ['text_size', tr('t.text-size-input-field-and.162768', 'Text size: input field and result', '文字の大きさ：入力欄・結果'), 'textsize', tr('t.also-with-two-fingers-on-the.51c27c', 'Also with two fingers on the input field', '入力欄の上で 2 本指でも変えられます')],
      // (1.16.3, F1) the wrapping of the history, the input field and "View whole"
      ['wrap', tr('t.wrap.c3447e', 'Wrap', '折り返し'), 'wrap', tr('t.after-a-number-of-characters.040986', '"After a number of characters": as many digits wide; it can be longer than the screen, and what goes past the right edge scrolls sideways. A matrix is not wrapped: it gets smaller or scrolls sideways',
        '「文字数で折り返す」は、数字の幅でその文字数のところで折り返します。画面の幅より長くすることもできます。はみ出た分は横にスクロールします。行列は折り返さず、小さくするか横にスクロールします')],
      // ((1.22.0, 4) the mark of the pictures shared: on at first, for everyone)
      ['share_mark', tr('t.a-small-qcalc-in-the-corner.4fc551', 'A small "QCalc" in the corner of the pictures you share', '共有する画像の隅に小さく「QCalc」を入れる'), 'bool',
        tr('t.graphs-tables-and-answers.a389bf', 'Graphs, tables and answers shared or saved as pictures. No address or link is put in them', 'グラフ・表・答えを画像で共有・保存するときに入ります。URL やリンクは入れません')],
      // ((2.0.0) the signs of logic and sets in the tools of IT and computing
      // ((2.1.0, feature/ar-filament, D-026) the drawing of the AR screen, and its frames per second (under "More settings")
      ['ar_filament', tr('t.ar-measuring-draw-the-camera.89c680', 'AR measuring: draw the camera picture with Filament', 'AR 計測：カメラの映像を Filament で描く'), 'bool',
        tr('t.off-drawn-with-opengl-es-2-0.aef599', 'Off: drawn with OpenGL ES 2.0 as in versions up to 2.0.1. The measuring is the same either way', 'オフにすると、2.0.1 までと同じく OpenGL ES 2.0 で描きます。測り方はどちらも同じです')],
      ['ar_fps', tr('t.ar-measuring-show-the-frames.259ad6', 'AR measuring: show the frames per second', 'AR 計測：1 秒あたりのコマ数（FPS）を表示'), 'bool',
        tr('t.in-the-label-in-the-corner.e37e77', 'In the label in the corner of the AR screen: the frames drawn per second, the camera frames per second (in brackets) and the time of one frame', 'AR の画面の隅のラベルに、1 秒あたりの描画回数・カメラの映像のコマ数（かっこの中）・1 コマの時間を表示します')],
      // ((2.1.0, feature/filament-viewer, D-027) the realistic view: Vulkan or OpenGL ES, and its frames per second (under "More settings")
      ['real_vulkan', tr('t.realistic-view-draw-with.4fdc37', 'Realistic view: draw with Vulkan', 'リアル表示：Vulkan で描く'), 'bool',
        tr('t.off-drawn-with-opengl-es-a.095b49', 'Off: drawn with OpenGL ES. A phone without Vulkan always draws with OpenGL ES', 'オフにすると OpenGL ES で描きます。Vulkan に対応していない端末では、いつも OpenGL ES で描きます')],
      ['real_fps', tr('t.realistic-view-show-the.28a7a5', 'Realistic view: show the frames per second', 'リアル表示：1 秒あたりのコマ数（FPS）を表示'), 'bool',
        tr('t.in-the-label-in-the-corner.63ebeb', 'In the label in the corner of the realistic view, and under the 3D view after it is closed: the frames drawn per second and the time it took to open', 'リアル表示の隅のラベルと、閉じた後の 3D の表示の下に、1 秒あたりの描画回数と、開くまでの時間を表示します')],
      ['it_sym', tr('t.signs-of-logic-and-sets-it.ea6307', 'Logic and set symbols (IT tools)', '論理・集合の記号（IT の道具）'), [['exam', tr('t.x-y-x-y-x-the-it-exams-of.9d9700', 'X・Y, X＋Y, X̄, Ā (the IT exams of Japan)', 'X・Y、X＋Y、X̄、Ā（情報処理技術者試験）')], ['math', tr('t.p-q-p-q-p-a-mathematics.b04db3', 'p ∧ q, p ∨ q, ¬p, Aᶜ (mathematics)', 'p ∧ q、p ∨ q、¬p、Aᶜ（数学）')]],
        tr('t.how-the-tools-of-it-write.652dc5', 'How the IT tools write AND, OR, NOT and the complement. Both ways are understood when typed', 'IT の道具での AND・OR・NOT・補集合の書き方です。入力はどちらでも読めます')],
      ['theme', tr('t.color-theme.eb1abc', 'Color theme', '配色テーマ'), THEMES, tr('t.the-color-of-the-keys-and.b81b27', 'The color of the keys and the highlights of the Standard theme, in the light and the dark look', 'テーマが「標準」のときの、キーや強調表示の色（ライト・ダークの両方）')]
    ]],
    // (1.12.0, D7: "Digits of the tools" was here; feature/screen-digits: a row of "Digits shown by each tool")
    [tr('t.input.b568d4', 'Input', '操作'), [
      ['preview', tr('t.show-the-result-while-typing.9ff20d', 'Show the result while typing', '入力中に結果を表示'), 'bool'],
      // (1.17.1, the owner's request of 11-29 14:28) as a calculator: the expression and its answer stay after =
      ['keep_eq', tr('t.after-keep-the-expression-in.930460', 'After =, keep the expression in the field with its answer', '＝ のあと、入力欄に式と答えを残す'), 'bool',
        tr('t.a-number-or-a-function-typed.815308', 'A number or a function typed then starts a new calculation, an operator continues from the answer (ans); ⌫ or a tap on the expression changes it. Off: the field is emptied after =, as in versions up to 1.17.0',
          '続けて数字や関数を入力すると新しい計算になり、演算子を入力すると答え（ans）から計算を続けます。⌫ を押すか式をタップすると、式を直せます。オフにすると、1.17.0 までと同じように、＝ のあと入力欄が空になります')],
      // ((1.20.0) the natural display (light): boxes in the field, the notation above it with the caret)
      ['natural', tr('t.natural-display-fractions.4a10d3', 'Natural display: fractions, roots and powers in boxes', '自然表示：分数・根号・べき乗を箱で入力'), 'bool',
        tr('t.x-e-and-x-make-a-box-to-fill.e8d93a', 'xʸ, √, ∛, eˣ and |x| make a box □ to fill in (a fraction: hold ÷). Above the field the expression is drawn as written, with the caret and the box it is in; ◀ ▶ go from box to box',
          'xʸ・√・∛・eˣ・|x| で、埋める箱 □ ができます（分数は ÷ の長押し）。入力欄の上に、式を書いたとおりの形で、カーソルと今の箱を表示します。◀ ▶ で箱から箱へ動きます')],
      // ((2.1.0, feature/mathlive, B-4 PoC-1) the textbook input: MathLive's math-field above the field, typed with QCalc's keys
      ['textbook', tr('t.textbook-input-mathlive.e9593f', 'Textbook input (MathLive): fractions, powers and roots typed as in a textbook', '教科書入力（MathLive）：分数・べき乗・根号を教科書の形で入力'), 'bool',
        tr('t.above-the-field-the.85b67c', 'Above the field the expression is typed in its textbook form with the keys (a fraction: hold ÷; ◀ ▶ move in it); the field under it shows what is worked out. Used instead of the natural display',
          '入力欄の上で、式を教科書の形のままキーで入力します（分数は ÷ の長押し、◀ ▶ で中を動きます）。下の入力欄に、計算する式を表示します。自然表示の代わりに使います')],
      // (1.17.1, the owner's request of 11-29 16:03 (C④)) the keys out of the way while older lines are read
      ['fold_scroll', tr('t.hide-the-keys-when-scrolling.236ae8', 'Hide the keys when scrolling back the history', 'さかのぼるとキーを隠す'), 'bool',
        tr('t.more-than-a-screen-above-the.d0682c', 'When you scroll more than a screen above the newest answer with a finger, the keys fold away (as with ⌄). They come back at the end of the history, or with a tap on the field, ⌃ or an answer put into the field. Not in landscape or with two columns',
          '指で履歴を 1 画面以上さかのぼると、キーを隠します（⌄ と同じ）。いちばん下まで戻る、入力欄をタップ、「キーを出す」、履歴の答えを入力欄に入れると戻ります。横向きや 2 列の画面では隠しません')],
      // ((2.6.0, D-276) the row over the field: qc-offers.js)
      ['offers', tr('t.buttons-for-what-is-being.9d7a83', 'Buttons for what is being typed', '打っている式に合わせたボタン'), 'bool',
        tr('t.over-the-field-units-and.36d136', 'Over the field: units and large numbers after a number, x² and = beside an x, nCr and mod on the Functions page', '入力欄の上に出します：数の後に単位や大きな数、x の後に x² や ＝、「関数」のページで nCr や mod など')],
      // ((2.3.1, D-196) back to the digits after a key of a function: makeKey, 0080)
      ['key_back', tr('t.go-back-to-123-after-a.f2ea5b', 'Go back to 123 after a function key (sin, ln …)', '関数のキー（sin・ln など）の後に「123」に戻る'), 'bool',
        tr('t.on-the-functions-and.dcb7b3', 'On the Functions and Calculus pages, after a key that opens a bracket: the digits come next. Not in landscape, nor with two pages of keys side by side', '「関数」と「解析」のページで、かっこが開くキーを押したとき、次に入力する数字のページに戻ります。横向きや、2 ページ並ぶ画面では変わりません')],
      ['auto_ans', tr('t.an-operator-in-an-empty.5845c7', 'An operator in an empty field continues from ans', '空欄で演算子を押すと ans から続ける'), 'bool'],
      ['haptics', tr('t.vibrate-when-a-key-is.386a5c', 'Vibrate when a key is pressed', 'キーを押したときに振動'), 'bool'],
      ['memkeys', tr('t.show-the-memory-keys-m-m-mr.fb70f5', 'Show the memory keys (M+ M− MR MC)', 'メモリーキー（M+ M− MR MC）を表示'), 'bool'],
      // ((1.22.0, 7) RPN: ENTER and a stack (QCalc Pro as proposed to the owner)
      ['rpn', tr('t.rpn-numbers-onto-a-stack.28b596', 'RPN: numbers onto a stack with ENTER (QCalc Pro)', 'RPN：ENTER で数をスタックに（QCalc Pro）'), 'bool',
        tr('t.becomes-enter-x-take-the.ef8155', '= becomes ENTER; + − × ÷ xʸ take the last two numbers, a function the last one. The stack (X, Y, Z, T …) is shown above the field, with x↔y, Drop and ↶. Each step is a line of the history', '= キーが ENTER になります。+ − × ÷ xʸ は最後の 2 つの数、関数は最後の数を計算します。スタック（X・Y・Z・T …）と、x↔y・ドロップ・↶ を、入力欄の上に表示します。計算は 1 回ごとに履歴の行になります')],
      // ((1.22.0, 6) the programmer's page of keys, a fifth tab: off at first, so that the four tabs keep their room; (2.2.0, D-054 S2) the
      // sixth tab since the page of symbols ≦∈α: its text says so, its ID kept, fix/key-page-count)
      ['prog_keys', tr('t.show-the-bits-page-of-keys.3178ec', 'Show the Bits page of keys (for programmers)', 'ビットのページ（プログラマー向けのキー）を表示'), 'bool',
        tr('t.a-fifth-tab-and-or-xor-not.9877e8', 'A sixth tab: AND, OR, XOR, NOT, shifts and A–F; the answer in base 16, 10, 8 and 2 with its bits, in 8 to 64 bits, signed or not', '6 つ目のタブに、AND・OR・XOR・NOT・シフトと A〜F のキーを表示します。答えは 16・10・8・2 進とビットの並びで表示します（8〜64 ビット、符号あり・なし）')],
      ['next_steps', tr('t.suggest-the-next-steps-under.906370', 'Suggest the next steps under the newest answer', '次の操作の候補を表示'), 'bool',
        tr('t.buttons-under-the-newest.146155', 'Buttons under the newest answer for what is often done next: details, graph, factor, derivative and the like', 'いちばん新しい答えの下に、次によく使う操作（詳しく・グラフ・因数分解・微分など）のボタンを表示します')],
      // ((2.2.0, D-054 ⑥ S2) the replacement of what is typed with the keyboard; kept in its own storage key, not in S
      ['qalc.symreplace', tr('t.replace-with-as-you-type.73a4fa', 'Replace <= >= != -> with ≤ ≥ ≠ → as you type', '入力した <= >= != -> を ≤ ≥ ≠ → に置き換える'), 'store',
        tr('t.with-the-keyboard-of-the.89c14e', 'With the keyboard of the phone. 5!=120 stays a factorial and =', 'スマホのキーボードで入力したときの設定です。5!=120 は、階乗と = のまま変わりません')],
      ['arg_hints', tr('t.show-the-arguments-of-a.b658ab', 'Show the arguments of a function while typing', '関数の引数のヒントを表示'), 'bool',
        tr('t.after-a-function-name-and.29f340', 'After a function name and "(", above the keys: its arguments (the one being typed in bold), what it does and an example', '関数の名前と「(」を入力すると、キーの上に引数（入力中の引数は太字）・説明・例を表示します')]
    ]],
    // 1.12.0: updating the rates was an item of the menu until 1.11.0
    [tr('t.exchange-rates.f7600c', 'Exchange rates', '為替レート'), [
      ['auto_rates', tr('t.update-exchange-rates.bd38d9', 'Update exchange rates automatically (when the app is opened; not while roaming or in Data Saver)', '為替レートを自動更新（アプリを開いたとき。海外ローミング中とデータセーバー中は除く）'), 'bool'],
      ['rates_now', tr('t.update-exchange-rates-now.2e182b', 'Update exchange rates now', '為替レートを今すぐ更新'), 'link']
    ]]
  ];
  // the settings that most people never change are under "More settings" (1.12.0), closed at first
  const ADV_SETTINGS = ['qalc.symreplace', 'structuring', 'complex', 'units', 'mixed_units', 'show_units', 'time_limit', 'max_decimals', 'base', 'notation', 'grouping', 'math_view', 'share_mark', 'auto_ans', 'haptics', 'memkeys', 'prog_keys', 'rpn', 'ar_filament', 'ar_fps', 'real_vulkan', 'real_fps'];
  // the settings that are numbers: smallest, largest (now, and with QCalc Pro) and default value
  const NUMBER_RANGE = {
    precision: { min: 2, max: maxPrecision, limit: MAX_PRECISION, def: DEFAULTS.precision },
    time_limit: { min: MIN_TIME_LIMIT, max: () => MAX_TIME_LIMIT, limit: MAX_TIME_LIMIT, def: DEFAULT_TIME_LIMIT }
  };
  /** ((2.5.1, D-250, the owner on 12-30: "if the settings could be searched") a box at the top of the settings: only the rows with every word typed stay, by their name, what is said under it, their choices and the title over them; those of "More settings" too @param {HTMLElement} body @param {HTMLDetailsElement} adv */
  function settingsSearch(body, adv) {
    const box = /** @type {HTMLInputElement} */ (el('input', { class: 'search settings-search', type: 'search', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search', placeholder: tr('t.search-the-settings.b88602', 'Search the settings', '設定を検索'), 'aria-label': tr('t.search-the-settings.b88602', 'Search the settings', '設定を検索') }));
    const none = el('div', { class: 'form-hint', role: 'status' }); let open = adv.open, was = false;
    const filter = () => {
      const words = toolNorm(box.value).split(' ').filter(Boolean), on = words.length > 0; let found = 0;
      if (on && !was) open = adv.open;
      for (const part of [body, adv]) {
        let title = null, hits = 0;
        for (const x of Array.from(part.children)) {
          if (x === box || x === none || x === adv || x.tagName === 'SUMMARY') continue;
          if (x.classList.contains('section-title')) { title = x; x.classList.toggle('s-off', on); continue; }
          const text = on ? toolNorm((title ? title.textContent + ' ' : '') + Array.from(x.querySelectorAll('div, option, button, p, span')).concat([x]).filter((n) => !n.children.length).map((n) => n.textContent).join(' ')) : '', yes = words.every((w) => text.includes(w));
          x.classList.toggle('s-off', !yes);
          if (yes) { hits++; if (title) title.classList.remove('s-off'); }
        }
        found += hits;
        if (part === adv) { adv.classList.toggle('s-off', on && !hits); adv.open = on ? true : was ? open : adv.open; }
      }
      was = on; none.textContent = on && !found ? tr('t.nothing-found-try-another.86b0c2', 'Nothing found. Try another word.', '見つかりません。ほかの言葉で探してください。') : '';
    };
    box.addEventListener('input', filter);
    body.prepend(box, none);
    return () => { if (box.value) { box.value = ''; filter(); } };
  }
  function openSettings() {
    const p = panel('settings', tr('t.settings.c7f73b', 'Settings', '設定'), (p) => {
      const adv = el('details', { class: 'adv-settings' }, el('summary', { text: tr('t.more-settings.bd657c', 'More settings', '詳しい設定') }));
      for (const [group, rows] of SETTINGS) {
        const main = rows.filter((r) => ADV_SETTINGS.indexOf(r[0]) < 0), more = rows.filter((r) => ADV_SETTINGS.indexOf(r[0]) >= 0);
        for (const [part, list] of [[p.body, main], [adv, more]]) {
        if (!list.length) continue;
        part.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: group }));
        for (const [key, label, type, sub] of list) {
          let input;
          if (type === 'link') {
            const when = el('div', { class: 's' });
            p.ratesWhen = () => { when.textContent = tr('t.last-updated.1133d9', 'Last updated: ', '最終更新：') + fmtTime(ratesTime); };
            p.ratesWhen();
            part.append(tapButton({ class: 'setting setting-link' }, () => openRates()).appendChild(el('div', { class: 'lbl' }, el('div', { text: label }), when)).parentNode
              .appendChild(el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' })).parentNode);
            continue;
          }
          if (type === 'skin') {
            // ((1.19.0) the themes: a tile each, a small calculator in its theme, for everyone to see; choosing one of A–F needs
            // QCalc Pro (the Pro sheet then, and nothing changes); the recommended one first, Standard (free) last)
            const box = el('div', { class: 'skin-grid', role: 'radiogroup', 'aria-label': label });
            const opts = [];
            const face = skinFace;
            const list = SKINS().map(([id, name]) => [id, name]).concat([['standard', tr('t.standard.2dfa66', 'Standard', '標準')]]);
            const mark = () => { const cur = activeSkin() || 'standard'; for (const o of opts) o.setAttribute('aria-checked', String(o.dataset.id === cur)); };
            for (const [id, name] of list) {
              const rec = id === 'black', pro = id !== 'standard';
              const o = tapButton({ class: 'skin-opt', role: 'radio', 'data-id': id, 'aria-label': name + (rec ? tr('t.recommended.5e8124', ' (recommended)', '（おすすめ）') : '') + (pro && !hasPro() ? ' (QCalc Pro)' : '') }, () => {
                if (pro && !hasPro()) { proPrompt(tr('t.themes-are-a-qcalc-pro.334864', 'Themes are a QCalc Pro feature', 'テーマは QCalc Pro の機能です'), 'skins'); return; }
                S.skin = id; settingsChanged(); mark();
              });
              o.append(face(id), el('span', { class: 'st-name', text: name }));
              if (rec) o.append(el('span', { class: 'st-badge', text: tr('t.recommended.9ef937', 'Recommended', 'おすすめ') }));
              if (id === 'standard') o.append(el('span', { class: 'st-note', text: tr('t.light-or-dark-as-set-below.70e17a', 'Light or dark as set below', '下のライト／ダークに合わせる') }));
              opts.push(o); box.append(o);
            }
            mark();
            p.skinMark = mark;
            input = box;
            input._box = box;
          } else if (type === 'store') { // ((2.2.0, S2) a switch kept in its own storage key (the row's key), on at first
            input = el('input', { type: 'checkbox' });
            input.checked = store.get(key, true) !== false;
            input.addEventListener('change', () => store.persist(key, input.checked));
          } else if (type === 'bool') {
            input = el('input', { type: 'checkbox' });
            input.checked = !!S[key];
            input.addEventListener('change', () => {
              if (key === 'rpn' && input.checked && !proGate('rpn')) { input.checked = false; return; } // ((1.22.0, 7) RPN: QCalc Pro)
              S[key] = input.checked; settingsChanged();
            });
          } else if (type === 'number') {
            const R = NUMBER_RANGE[key];
            input = el('input', { type: 'text', 'data-bk': 'count', min: R.min, max: R.max(), inputmode: 'numeric' });
            input.value = S[key];
            input.addEventListener('change', () => {
              const v = parseInt(input.value, 10);
              let n = Number.isNaN(v) ? R.def : Math.max(R.min, Math.min(R.limit, v));
              const locked = key === 'precision' && n > maxPrecision();
              if (locked) n = maxPrecision();
              S[key] = n; input.value = n; settingsChanged();
              if (p.precisionBack) p.precisionBack();
              if (locked) proPrompt(tr('t.a-precision-above-1000.e130b7', 'A precision above 1000 digits is a QCalc Pro feature', '1000 桁を超える有効桁数は QCalc Pro の機能です'), 'precision');
            });
          } else if (type === 'wrap') {
            // (1.16.3, F1) at the right edge, after N characters (20 to 500, 80 at first), or never
            const sel = el('select', { 'aria-label': label });
            const optChars = el('option', { value: 'chars' });
            sel.append(el('option', { value: 'edge', text: tr('t.at-the-right-edge.933d0e', 'At the right edge', '右端で折り返す') }), optChars, el('option', { value: 'none', text: tr('t.never-scroll-sideways.534d1f', 'Never (scroll sideways)', '折り返さない（横にスクロール）') }));
            const num = el('input', { type: 'text', 'data-bk': 'count', class: 'wrap-n', min: String(WRAP_MIN), max: String(WRAP_MAX), step: '1', inputmode: 'numeric', 'aria-label': tr('t.characters-in-a-line.f9b8be', 'Characters per line', '1 行の文字数') });
            const nrow = el('label', { class: 'wrap-row' }, el('span', { text: tr('t.characters-in-a-line.f9b8be', 'Characters per line', '1 行の文字数') }), num, el('span', { class: 'wrap-u', text: trf('t.to.4e5835', '({0} to {1})', '（{0}〜{1}）', WRAP_MIN, WRAP_MAX) }));
            const show = () => { sel.value = wrapMode(); num.value = String(wrapChars()); optChars.textContent = trf('t.after-characters.f0ff09', 'After {0} characters', '{0} 文字で折り返す', wrapChars()); nrow.hidden = sel.value !== 'chars'; };
            sel.addEventListener('change', () => { S.wrap = sel.value; settingsChanged(); show(); });
            num.addEventListener('change', () => {
              const v = parseInt(num.value, 10);
              S.wrap_chars = Number.isNaN(v) ? WRAP_DEF : Math.max(WRAP_MIN, Math.min(WRAP_MAX, v));
              settingsChanged(); show();
            });
            show();
            (p.textShows = p.textShows || []).push(show);
            input = sel;
            input._box = el('div', { class: 'wrap-box' }, sel, nrow);
          } else if (type === 'textsize') {
            // (1.16.2, Z3) the size as a slider in %, with marks for the four sizes, and "Back to normal"
            const w = key === 'text_size_h' ? 'h' : 'e', ck = w === 'h' ? 'text_custom_h' : 'text_custom';
            const lo = Math.round(TEXT_MIN * 100), hi = Math.floor(textMax() * 100);
            const val = el('span', { class: 'ts-val', 'aria-hidden': 'true' });
            input = el('input', { type: 'range', class: 'ts-range', min: String(lo), max: String(hi), step: '1', 'aria-label': label });
            const marks = el('div', { class: 'ts-marks', 'aria-hidden': 'true' });
            for (const [k, name] of [['small', tr('t.small.c74fd9', 'Small', '小さめ')], ['normal', tr('t.normal.45e118', 'Normal', '標準')], ['large', tr('t.large.738fd1', 'Large', '大きめ')], ['xlarge', tr('t.extra-large.05128f', 'Extra large', '特大')]]) {
              const v = Math.round(TEXT_SCALE[k] * 100);
              if (v <= hi) marks.append(el('span', { style: 'left:' + ((v - lo) / (hi - lo) * 100).toFixed(2) + '%', text: name }));
            }
            const reset = el('button', { class: 'btn ts-reset', type: 'button', text: tr('t.back-to-normal.c7aa44', 'Back to normal', '標準に戻す') });
            const show = () => { const f = textFactor(S[key], S[ck]), n = Math.round(f * 100); input.value = String(n); val.textContent = n + QC.PCT; input.setAttribute('aria-valuetext', n + QC.PCT); reset.hidden = n === 100; };
            input.addEventListener('input', () => { setTextFactor(w, Number(input.value) / 100); applyTextSize(); show(); });
            input.addEventListener('change', () => { settingsChanged(); show(); });
            reset.addEventListener('click', (e) => { e.preventDefault(); setTextFactor(w, 1); settingsChanged(); show(); });
            show();
            (p.textShows = p.textShows || []).push(show);
            input._box = el('div', { class: 'ts-box' }, el('div', { class: 'ts-row' }, input, val), marks, reset);
          } else {
            input = el('select');
            for (const [v, t] of type) input.append(el('option', { value: v, text: t }));
            input.value = String(own(S, key));
            input.addEventListener('change', () => {
              const v = input.value;
              if (key === 'theme' && v !== 'blue' && !hasPro()) {
                input.value = 'blue'; S.theme = 'blue'; settingsChanged();
                proPrompt(tr('t.color-themes-are-a-qcalc-pro.fa5c79', 'Color themes are a QCalc Pro feature', '配色テーマは QCalc Pro の機能です'), 'themes');
                return;
              }
              S[key] = (key === 'base' || key === 'max_decimals') ? Number(v) : v;
              settingsChanged();
            });
          }
          const name = el('div', { text: label });
          if (key === 'theme' || key === 'precision' || key === 'skin') name.dataset.pro = '';
          // the precision: "Back to the default (10)" beside it, only while it is not 10 (feature/screen-digits)
          let back = null;
          if (key === 'precision') {
            back = el('button', { class: 'btn precision-back', type: 'button', text: trf('t.back-to-the-default.a9252c', 'Back to the default ({0})', '初期値（{0}）に戻す', DEFAULTS.precision) });
            back.addEventListener('click', (e) => {
              e.preventDefault();
              S.precision = DEFAULTS.precision; input.value = String(S.precision); settingsChanged();
              p.precisionBack();
            });
            p.precisionBack = () => { back.hidden = Number(S.precision) === DEFAULTS.precision; if (p.digitsList) p.digitsList(); }; // num-ok: count
            p.precisionBack();
          }
          part.append(el(input._box ? 'div' : 'label', { 'data-key': key, class: 'setting' + (input._box ? (type === 'wrap' ? ' setting-wrap' : type === 'skin' ? ' setting-skin' : ' setting-ts') : '') },
            el('div', { class: 'lbl' }, name, sub ? el('div', { class: 's', text: sub }) : null), back ? el('div', { class: 'precision-box' }, input, back) : input._box || input));
          // ((2.3.0, NG-631) the name of a setting is its label alone; what it does is its description, read after it (until then the
          // name was both, up to 170 characters before the value was said)
          if (sub && input.setAttribute) { const d = part.lastChild.querySelector('.lbl > .s'); d.id = 'set-d-' + key; input.setAttribute('aria-label', label); input.setAttribute('aria-describedby', d.id); }
          (p.inputs = p.inputs || {})[key] = input;
        }
        }
      }
      // ((1.18.0, the owner's request of 11-30 07:12) the last row of More settings: Reset everything…)
      const resetRow = tapButton({ class: 'setting reset-all-row' }, () => resetSheet());
      resetRow.append(el('div', { class: 'lbl' }, tr('t.reset-everything.b42caa', 'Reset everything…', 'すべてリセット…'), el('div', { class: 's', text: tr('t.history-notes-variables.3857d9', 'History, notes, variables, settings, study records: you choose; QCalc Pro stays', '履歴・計算メモ・変数・設定・勉強の記録から選べます。QCalc Pro の購入は消えません') })),
        el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' }));
      // ((1.21.0, the owner's answers of 12-03 21:40) Data: all of it in one file, and back from one (free); when it was last written)
      const lastOut = Number(store.get('qalc.backup.last', 0)) || 0;
      const outRow = tapButton({ class: 'setting backup-out-row' }, () => backupExport());
      outRow.append(el('div', { class: 'lbl' }, tr('t.export-data.7a9ba0', 'Export data…', 'データを書き出す…'), el('div', { class: 's', text: tr('t.history-notes-variables-and.4c3f44', 'History, notes, variables and functions, settings, study records in one file: before you reinstall QCalc or change phones', '履歴・計算メモ・変数と関数・設定・勉強の記録を、1 つのファイルに保存します。アプリの入れ直しや機種変更の前に使います') }),
        lastOut ? el('div', { class: 's backup-last', text: trf('t.last-exported.6f4bdb', 'Last exported: {0}', '最後に書き出した日時：{0}', fmtTime(lastOut / 1000)) }) : null),
        el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' }));
      const inRow = tapButton({ class: 'setting backup-in-row' }, () => backupImportPick());
      inRow.append(el('div', { class: 'lbl' }, tr('t.read-data.c46933', 'Import data…', 'データを読み込む…'), el('div', { class: 's', text: tr('t.from-a-file-made-with-export.582e3f', 'From a file made with "Export data…": what you choose replaces what is here now', '「データを書き出す…」で作ったファイルを読み込みます。選んだものは今のデータと置き換わります') })),
        el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' }));
      // ((2.1.0, feature/data-guide, B-10 J6-04) what each file is for: the JSON file all of it, the CSV file the history for a spreadsheet
      const dataHint = el('div', { class: 'form-hint backup-hint', text: tr('t.export-data-writes-one-file.eb06cf', 'Export data… writes one file (JSON) that brings everything back: the history with the values kept from the tools, the notes, the variables and functions, and the settings with the digits shown. Use it to reinstall QCalc or to change phones. The history as a CSV file (🕘 → Export the history) is for a spreadsheet: the history only.',
        '「データを書き出す…」は、すべてを戻せる 1 つのファイル（JSON）を作ります（道具から残した値を含む履歴、計算メモ、変数と関数、表示桁数を含む設定）。入れ直しや機種変更に使います。履歴の CSV ファイル（🕘 →「履歴を書き出す」）は表計算ソフトで使うためのもので、履歴だけです。') });
      adv.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.data.e5e429', 'Data', 'データ') }), outRow, inRow, dataHint);
      adv.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.reset.44c57a', 'Reset', 'リセット') }), resetRow);
      p.body.append(adv); p.searchAnew = settingsSearch(p.body, adv);
      // the digits shown by each tool (feature/screen-digits): the list, each opening its sheet, and "All back to
      // the recommended"; the calculator, the forms and the notes use "Precision" above
      const digitsList = el('div', { class: 'digits-list' });
      p.digitsList = () => {
        digitsList.textContent = '';
        digitsList.append(el('div', { class: 'setting digits-main' }, el('div', { class: 'lbl' }, tr('t.calculator-forms-and-notes.028b3d', 'Calculator, forms and notes', '計算の画面・式の画面・計算メモ'),
          el('div', { class: 's', text: trf('t.precision-significant-digits.86117a', '"Precision (significant digits)" above: {0}', '上の「有効桁数」：{0} 桁', Math.min(Number(S.precision) || 10, maxPrecision())) })))); // num-ok: count
        for (const [key, name] of DIGIT_SCREENS()) {
          // (a small mark when the screen does not use its default: "changed")
          const nm = el('div', { text: name });
          if (digitsIsChanged(key)) nm.append(el('span', { class: 'digits-changed', text: tr('t.changed.37c6c5', 'changed', '変更あり') }));
          digitsList.append(tapButton({ class: 'setting digits-link', 'data-digits': key }, () => digitsSheet(key)).appendChild(el('div', { class: 'lbl' }, nm, el('div', { class: 's', text: digitsNow(key) }))).parentNode
            .appendChild(el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' })).parentNode);
        }
      };
      p.digitsList();
      p.body.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.digits-shown-by-each-tool.e6a452', 'Digits shown by each tool', '画面ごとの表示桁数') }), digitsList,
        el('button', { class: 'btn digits-all', text: tr('t.all-back-to-the-default.c32323', 'All back to the default (recommended)', 'すべて初期値（おすすめ）に戻す'), onclick: async () => { // await-ok(1): a reset the user confirmed in the sheet
          // every tool, and the calculator's "Precision" (10) and "Maximum decimal places" (no limit)
          if (!(await confirmSheet(tr('t.put-the-digits-of-every-tool.f1f566', 'Reset the digits of every tool, the precision and the maximum decimal places to their defaults?', 'すべての画面の表示桁数と、有効桁数・小数点以下の最大桁数を初期値に戻しますか？'), tr('t.reset.44c57a', 'Reset', '戻す')))) return;
          digitsClearAll();
          S.precision = DEFAULTS.precision; S.max_decimals = DEFAULTS.max_decimals; settingsChanged();
          for (const k of ['precision', 'max_decimals']) if (p.inputs && p.inputs[k]) p.inputs[k].value = String(S[k]);
          if (p.precisionBack) p.precisionBack();
          p.digitsList();
          toast(trf('t.every-tool-shows-its-default.c1f630', 'Every tool shows its default digits; precision {0}, no limit on decimal places', 'すべての画面を初期値の桁に戻しました（有効桁数 {0}、小数点以下は制限なし）', DEFAULTS.precision), 2200);
        } }));
      // ((2.1.0, feature/tech-status, the owner's request of 12-13 03:02) what QCalc is built with, and what this phone lets it use
      p.body.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.this-phone.04c04f', 'This phone', 'この端末') }),
        tapButton({ class: 'setting setting-link tech-row-link' }, () => openTech()).appendChild(el('div', { class: 'lbl' }, el('div', { text: tr('t.technologies-in-use.c5bef2', 'Technologies in use', '使っている技術') }),
          el('div', { class: 's', text: tr('t.the-calculation-engine-the.6df8ed', 'The calculation engine, the 3D drawing (WebGL, Vulkan), AR and more: in use, available or not', '計算エンジン、3D の描画（WebGL・Vulkan）、AR など：使用中か、使えるか') }))).parentNode
          .appendChild(el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' })).parentNode);
      p.body.append(el('div', { class: 'section-title', text: '' }),
        el('button', { class: 'btn', text: tr('t.reset-all-settings.7262c7', 'Reset all settings', '設定を初期値に戻す'), onclick: async () => { // await-ok(1): a reset the user confirmed in the sheet
          if (!(await confirmSheet(tr('t.reset-the-settings-and-the.39f53b', 'Reset the settings and the digits shown by each tool to their defaults?', '設定と画面ごとの表示桁数を初期値に戻しますか？'), tr('t.reset.44c57a', 'Reset', '戻す')))) return;
          S = Object.assign({}, DEFAULTS, { lang: LANG_AUTO ? 'auto' : LANG }); touched.clear(); store.del('qalc.touched'); lastSaved = Object.assign({}, S); settingsChanged(); // the language stays (1.15.0: and nothing counts as changed)
          digitsClearAll(); // (feature/screen-digits: the digits of each tool too, and the shared digits of D7)
          for (const k of Object.keys(p.inputs)) { const i = p.inputs[k]; if (i.type === 'checkbox') i.checked = !!S[k]; else i.value = String(S[k]); }
          // ((2.2.1, fix/reset-replace-221, RS-2) a setting with a key of its own (type 'store': qalc.symreplace) goes back too, and its box says so;
          // until then its box went off while the setting stayed as it was)
          for (const [, rows] of SETTINGS) for (const r of rows) if (r[2] === 'store') { store.del(r[0]); p.inputs[r[0]].checked = true; }
          for (const f of p.textShows || []) f(); // ((1.16.3) the sliders of the text sizes and the wrapping as they are now)
          if (p.precisionBack) p.precisionBack();
          if (p.digitsList) p.digitsList();
          if (p.skinMark) p.skinMark(); // ((1.19.0) the theme chosen, also after QCalc Pro was bought)
        } }));
    });
    p.searchAnew(); // (opened again: every setting, not the word of last time)
    return p;
  }
  function settingsChanged() {
    unitTurn();
    saveSettings();
    if (S.lang !== (LANG_AUTO ? 'auto' : LANG)) { setLanguage(S.lang); return; }
    // another number format: the expression being typed is written again in it, the keys and the
    // history follow (what is saved is in the engine's form and does not change)
    const field = toInternal(exprEl.value), wasNF = NF, typed = store.formBefore(), undoAgain = exprEl.undoTexts(toInternal, toDisplay);
    applyNumFmt();
    if (!!$('#memrow') && $('#memrow').hidden === !!S.memkeys) buildKeypad(); // the memory keys shown or hidden
    else if (rpnKeys !== !!S.rpn) buildKeypad(); // ((1.22.0, 7) = or ENTER
    else if (!!$('#tab-prog') !== !!S.prog_keys) { if (!S.prog_keys && page === 'prog') page = 'num'; if (!S.prog_keys && page2 === 'prog') page2 = 'fn'; buildKeypad(); } // ((1.22.0, 6) the tab Bits
    else if (naturalRow !== !!S.natural) buildKeypad(); // ((1.20.0) the row above the keys of the natural display, or the usual one)
    if (!!S.textbook !== !!ML.el) mlSetup(); // ((2.1.0, feature/mathlive) the textbook input on or off
    rpnPaint();
    if (NF !== wasNF) {
      numFmtTools(wasNF); // ((2.1.0, B-10 A03) the boxes of the tools too
      if (statsFmtTo) statsFmtTo(wasNF); // ((2.1.0, B-10 R6-01) and the table of the statistics
      store.formAfter(typed); // ((2.2.1, stage 3, K4) and the notes, the forms, the graphs' boxes and ranges, the converter, the solid's k
      exprEl.value = toDisplay(field);
      undoAgain();
      buildKeypad();
      renderHistory(false);
      draw();
    }
    updateChips();
    applyTextSize();
    applyTheme();
    if (keptStale()) releaseKept('edit', false); // ((1.18.0, 11-30 07:28) the kept line back in the history; exprChanged in releaseKept)
    else exprChanged();
    if (CF.id) formChanged();
    if (mathShown !== S.math_view || groupShown !== S.grouping || wrapShown !== wrapMode() + wrapChars()) { mathShown = S.math_view; groupShown = S.grouping; wrapShown = wrapMode() + wrapChars(); renderHistory(false); }
    refreshSteps(); // (1.15.0: "Suggest the next steps")
    // ((2.2.1, WW-5) a graph made with other settings (the angle unit, complex numbers, units) is drawn again now, open or not
    if (P.fresh) { P.fresh(); Q3.fresh(); } // (not read yet, at the start: no graph either)
  }
  let mathShown = S.math_view, groupShown = S.grouping; // (1.15.0: the groups of digits are made when shown, groupText)
  let wrapShown = wrapMode() + wrapChars(); // (1.16.3, F1: the history drawn again when the wrapping changes)
  // ((2.3.0, D-122, proposal 4) the chips of the approximation and the base only when they are not what they are at first. One that was shown stays
  // until the app is started again, so that it does not go away under the finger that taps through its values. The angle and the digits always, in one
  // chip that opens the list (D-169, the owner's yes of 12-24 14:56: "RAD" alone did not say that the digits are in it); the digits alone in Simple
  // and Convert, which have no angles
  const chipShown = { approx: false, base: false };
  function chipNeeded(k, is) { chipShown[k] = chipShown[k] || !is; $('#chip-' + k).hidden = !chipShown[k]; }
  function updateChips() {
    const s = S, colon = tr('t.x.ceca32', ': ', '：');
    for (const k of ['approx', 'base']) chipNeeded(k, String(s[k]) === String(DEFAULTS[k]));
    const q = $('#chip-angle'), unit = ANGLE_LABEL[s.angle] || 'RAD', sig = trf('t.precision-significant-digits.6b2d7a', 'Precision: {0} significant digits', '有効桁数 {0} 桁', s.precision);
    q.replaceChildren(...(KM.alt() ? [] : [el('span', { class: 'chip-unit', text: unit })]), el('span', { class: 'chip-dig', text: trf('t.dig.3a45cd', '{0} dig', '{0}桁', s.precision) }), el('span', { class: 'mode-more', text: '▾' }));
    q.setAttribute('aria-label', (KM.alt() ? '' : q.title + colon + unit + ' · ') + sig);
    $('#chip-approx').textContent = APPROX_LABEL[s.approx] || APPROX_LABEL.auto;
    $('#chip-base').textContent = BASE_LABEL[String(s.base)] || String(s.base);
    // ((2.3.0, NG-634) "Auto" and "Dec" alone did not say of what: the name says it)
    for (const id of ['approx', 'base']) { const c = $('#chip-' + id); c.setAttribute('aria-label', c.title + colon + c.textContent); }
    fitBar();
  }
  // (1.15.0) the bar at the top on a narrow phone: with the four chips the
  // choice of the keys and the space inside and between the chips get narrower in steps; the words of the chips are never cut
  // ((1.20.0) snug: narrower gaps first, so that the chips and ☰ keep their 48 dp to touch)
  // ((2.2.1, CA06) and last, when even the smallest chips do not fit (320 px): the chips scroll sideways between ☰ and
  // 🕘, which keep their places (🕘 was cut by the edge of the screen)
  // ((2.3.0) the title is the choice of the keys (0086): it is never hidden. Its letters get smaller first, then a small picture stands for its name; the
  // chips keep 48 px to touch (the two last steps until 2.2.1, 36 and 32 px wide, are gone): when they do not fit they scroll sideways
  const BAR_STEPS = ['modesmall', 'snug', 'modeicon', 'tight', 'chipscroll'];
  function fitBar() {
    const bar = $('.bar');
    if (!bar || QC.start.building) return;
    bar.classList.remove(...BAR_STEPS);
    for (const c of BAR_STEPS) { if (bar.scrollWidth <= bar.clientWidth) break; bar.classList.add(c); }
  }
  window.addEventListener('resize', () => fitBar());
  // ((2.2.1, CA06) and when the chips change size by themselves (the text made larger after the start, a font that came late): 🕘 was
  // pushed off a screen of 360 px with the text at 200 %, the bar fitted before the text grew. Once a frame at most
  const barFit = { frame: 0 }, barChips = $('.bar .chips');
  if (barChips && typeof ResizeObserver === 'function') new ResizeObserver(() => { if (!barFit.frame) barFit.frame = requestAnimationFrame(() => { barFit.frame = 0; fitBar(); }); }).observe(barChips);
  // ((2.2.1, CA06, found by QCalc実装 in stage 2) the field, the notation, the preview and the note under them as high as the screen leaves
  // above the keys: when the history has no room left (320 × 640, text 200 %, a long expression) they pushed the keys down, and the
  // bottom row (0, =) went off the screen. Then the field's area is as high as there is room for, and scrolls; else nothing is set (its
  // height is its content's, and what shows above it, the names to choose, is not cut). Only when the keys are under it (one column)
  const entryBox = $('.entry'), keysEl = $('#keypad');
  // ((2.2.1, NG-150, the owner's phone 12-24 09:58) worked out from the screen as it is with nothing set, each time: until then the room was read off
  // the field as already cut, so that a cut once made (the phone's keyboard open: a low screen) was never let go, and each opening cut more, down to
  // a strip of 13 px with no field in it. Never lower than a line of the expression (ENTRY_LEAST): what is typed stays in sight
  const ENTRY_LEAST = 64, NAMES_LEAST = 48;
  // ((2.3.0, NG-654) on a low screen (320 × 568) the history had 21 px left while 1/2+3 was typed: less than a line. While it has less than HIST_LEAST, what the
  // place of the expression shows twice goes, one after the other: the expression in its second form (the field's text under the notation, or the notation
  // above the field), the fraction of an answer that has its decimal (or a smaller one), the row of ⤢ and ↶ above the field (beside it then), the third line of a message, which scrolls, and the space around. Worked out with nothing set, each time.
  // ((2.6.0) the row over the field goes first: no screen shows less of what is typed for it)
  const HIST_LEAST = 48, LOW_STEPS = ['low-offers', 'low-field', 'low-answer', 'low-row', 'low-msg', 'low-tight'];
  const row = entryBox && /** @type {HTMLElement} */ (entryBox.querySelector('.parsed-row'));
  function fitEntry() {
    if (!entryBox || !keysEl || !keysEl.offsetParent) return;
    const was = entryBox.style.maxHeight, at = entryBox.scrollTop, wide = [exprEl, /** @type {HTMLElement} */ (exprEl.parentNode)], left = wide.map((x) => x.scrollLeft);
    const hid = entryBox.classList.contains('low-field'), ans = entryBox.classList.contains('low-answer');
    entryBox.style.maxHeight = ''; entryBox.classList.remove(...LOW_STEPS); if (hid) autosize(); // (the field, worked out while it was out of sight, had the height of a column of letters)
    if (ans && !kept) fitMatrices(previewEl); // ((2.3.0, NG-859) and a notation fitted while it was out of sight went past the edge)
    // (beside it only when it leaves the field more than half: ⤢ and ↶, not "Next box" on a narrow screen too)
    const besideRow = (most = 0.45) => { if (row.offsetWidth > entryBox.clientWidth * most) entryBox.classList.remove('low-row'); else entryBox.style.setProperty('--row', (row.offsetWidth + 6) + 'px'); };
    if (!entryBox.classList.contains('kept') && exprEl.value.trim() && histEl.offsetParent) for (const c of LOW_STEPS) {
      if (histEl.clientHeight >= HIST_LEAST) break;
      entryBox.classList.add(c);
      if (c === 'low-row' && row) besideRow();
      // ((2.4.0) and a little wider, ⤢ and ↶ at 320 px with the text at 200 %, where all of the steps leave the history less than a line: 13 px)
      if (c === 'low-tight' && row && histEl.clientHeight < HIST_LEAST && !entryBox.classList.contains('low-row')) { entryBox.classList.add('low-row'); besideRow(0.55); }
    }
    // ((2.4.0, K-3) and while nothing is typed, on every screen: "Variables 1" beside the empty field, which is one row high)
    else if (!kept && !exprEl.value.trim() && row && row.offsetHeight && !entryBox.matches('.natural, .textbook')) { entryBox.classList.add('low-row'); besideRow(); }
    if (kept && histEl.offsetParent && histEl.clientHeight < HIST_LEAST && previewEl.classList.contains('kept-math')) entryBox.classList.add('low-answer'); // ((2.3.2, SC-7) an answer of three large lines pushed the last line of its message, what to type instead, under the keys)
    if (hid && !entryBox.classList.contains('kept')) caretDown();
    const beside = entryBox.classList.contains('low-row') && !entryBox.matches('.natural');
    if (beside) wide.forEach((x, i) => { if (x.scrollLeft !== left[i]) x.scrollLeft = left[i]; }); // (measured wider, it had moved to the right end)
    if (beside !== !!fitEntry.beside) { fitEntry.beside = beside; requestAnimationFrame(caretKept); } // (the field is narrower or wider)
    const e = entryBox.getBoundingClientRect(), k = keysEl.getBoundingClientRect();
    const over = k.top < e.bottom - 1 ? 0 : k.bottom - window.innerHeight; // (two columns: the keys are beside it)
    const cut = over > 0.5 && e.height > ENTRY_LEAST;
    if (cut) entryBox.style.maxHeight = Math.max(ENTRY_LEAST, Math.floor(e.height - over)) + 'px';
    entryBox.classList.toggle('capped', cut);
    // ((2.2.2, NG-152) the names to choose stay at its bottom while it is cut, where a line of the expression has room above them: they were under the cut, out of sight)
    const names = $('#suggest'), low = cut && !names.hidden && names.offsetParent ? names.offsetHeight : 0;
    entryBox.classList.toggle('names', low > 0 && entryBox.clientHeight - low >= NAMES_LEAST);
    if (cut) entryBox.scrollTop = at;
    if (cut && entryBox.style.maxHeight !== was) fieldInSight();
  }
  fitEntry.beside = false; // (the row of ⤢ is beside the field)
  // (the part of the cut area that is shown: the field, or the notation that stands for it)
  function fieldInSight() {
    const f = ['#mlfield', entryBox.classList.contains('nat-same') || entryBox.matches('.natural.low-field.math-caret:not(.math-wide), .natural.low-tight.math-caret') ? '#mathview' : '#expr'].map((q) => $(q)).find((x) => x && x.offsetParent);
    if (!f) return;
    const b = entryBox.getBoundingClientRect(), r = f.getBoundingClientRect(), end = b.bottom - (entryBox.classList.contains('names') ? $('#suggest').offsetHeight : 0);
    if (r.bottom > end) entryBox.scrollTop += Math.min(r.bottom - end, r.top - b.top); else if (r.top < b.top) entryBox.scrollTop -= b.top - r.top;
  }
  if (entryBox && keysEl && typeof ResizeObserver === 'function') { const o = new ResizeObserver(() => fitEntry()); o.observe(entryBox); o.observe(keysEl); if (row) o.observe(row); }
  onScreen(7, fitEntry);
  // (1.15.0) the precision chosen at the top: 10, 15, 20, 30, 50, 100 or another; the expression being typed is worked out
  // again at once, the history stays as it is; above 1000 digits it is QCalc Pro, as in the settings
  async function setPrecisionNow(n) {
    if (!Number.isFinite(n)) return;
    n = Math.max(NUMBER_RANGE.precision.min, Math.min(MAX_PRECISION, Math.round(n)));
    if (n > maxPrecision()) { proPrompt(tr('t.a-precision-above-1000.e130b7', 'A precision above 1000 digits is a QCalc Pro feature', '1000 桁を超える有効桁数は QCalc Pro の機能です'), 'precision'); return; }
    S.precision = n;
    settingsChanged();
    const sp = panels.settings;
    if (sp && sp.inputs && sp.inputs.precision) { sp.inputs.precision.value = String(n); if (sp.precisionBack) sp.precisionBack(); }
    toast(trf('t.precision-digits.f75622', 'Precision: {0} digits', '有効桁数：{0} 桁', n), 1400);
  }
  const PREC_CHOICES = [10, 15, 20, 30, 50, 100];
  async function precisionOther(cur) {
    const v = await promptSheet(tr('t.precision-significant-digits.3886ba', 'Precision (significant digits)', '有効桁数'), String(cur), trf('t.to.2e6026', '{0} to {1}', '{0}〜{1}', 2, hasPro() ? MAX_PRECISION : FREE_MAX_PRECISION), null, true);
    if (v === null) return;
    const n = parseInt(String(v).replace(/[^\d]/g, ''), 10);
    if (Number.isFinite(n)) await setPrecisionNow(n);
  }
  function cycle(key, values) {
    const i = values.indexOf(String(S[key]));
    const nv = values[(i + 1) % values.length];
    S[key] = (key === 'base') ? Number(nv) : nv;
    settingsChanged();
    if (panels.settings && panels.settings.inputs) panels.settings.inputs[key].value = String(S[key]);
  }
  for (const id of ['#chip-angle', '#chip-approx', '#chip-base']) $(id).addEventListener('pointerdown', (e) => e.preventDefault());
  // ((2.3.0, D-165, the owner's choice of 12-24) DEG opens a list: the units of the angles, and under them the form of the answer, its base and its digits, whose chips are not at
  // the top while they are what they are at first (chipNeeded). Each is two taps: DEG, then the value. (Until then a tap on DEG was the next unit; in Simple and Convert no angles)
  const ANGLE_WORD = { rad: tr('t.radians.75a9c8', 'radians', 'ラジアン'), deg: tr('t.degrees.a63788', 'degrees', '度'), gra: tr('t.gradians.252ace', 'gradians', 'グラード') };
  const quickNow = (k) => String(S[k]);
  function quickSheet() {
    if (sheetResolve) closeSheet(null);
    const sh = $('#sheet'), prec = Number(quickNow('precision')); // num-ok: count
    const pick = (k, v) => { closeSheet(null); if (k === 'precision') setPrecisionNow(Number(v)); else setQuick(k, v); }; // num-ok: count
    const row = (k, title, list, more) => el('div', { class: 'quick-set' }, el('div', { class: 'quick-t', 'aria-hidden': 'true', text: title }),
      el('div', { class: 'quick-row', role: 'radiogroup', 'aria-label': title }, ...list.map(([v, text, word, said]) => el('button', { type: 'button', role: 'radio', class: quickNow(k) === v ? 'on' : '', 'aria-checked': String(quickNow(k) === v), 'aria-label': said || null, 'data-key': k + ':' + v, onclick: () => pick(k, v) },
        el('span', { text }), word ? el('small', { text: word }) : null)), ...(more ? [more] : [])));
    const names = [...['#chip-angle', '#chip-approx', '#chip-base'].map((id) => $(id).title), tr('t.precision-significant-digits.3886ba', 'Precision (significant digits)', '有効桁数')].slice(KM.alt() ? 1 : 0), name = (i) => names[names.length - 4 + i];
    sh.textContent = '';
    sh.append(el('div', { class: 'stitle quick-head', text: names[0], 'data-name': names.join(' · ') }),
      ...(KM.alt() ? [] : [row('angle', name(0), ['rad', 'deg', 'gra'].map((v) => [v, ANGLE_LABEL[v], ANGLE_WORD[v]]))]),
      row('approx', name(1), ['auto', 'exact', 'approx'].map((v) => [v, APPROX_LABEL[v], '', APPROX_LABEL[v] + ' · ' + APPROX_WORDS[v]])),
      row('base', name(2), ['10', '16', '2', '8'].map((v) => [v, BASE_LABEL[v]])),
      row('precision', name(3), PREC_CHOICES.map((n) => [String(n), String(n), '', trf('t.digits.bce715', '{0} digits', '{0} 桁', n)]),
        el('button', { type: 'button', 'data-key': 'precision:other', class: PREC_CHOICES.indexOf(prec) < 0 ? 'on' : '', onclick: () => { closeSheet(null); if (kept) releaseKept('edit'); precisionOther(prec); } },
          el('span', { text: (PREC_CHOICES.indexOf(prec) < 0 ? prec + ' · ' : '') + tr('t.other.10cf91', 'Other…', 'その他…') }))),
      el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), 'data-key': 'cancel', onclick: () => closeSheet(null) }));
    sheetResolve = () => { };
    $('#scrim').classList.add('show', 'over-panels');
    sh.classList.add('open'); sh.inert = false;
  }
  const APPROX_WORDS = { auto: tr('t.exact-and-approximate-values.fa64ba', 'Exact and approximate values, automatically', '厳密値と近似値を自動で表示'), exact: tr('t.always-exact.73c8dc', 'Always exact', '常に厳密に計算'), approx: tr('t.always-approximate-decimals.17ecc9', 'Always approximate (decimals)', '常に近似（小数）で計算') };
  function setQuick(k, v) {
    if (quickNow(k) === v) return;
    cycle(k, [quickNow(k), v]);
    if (k === 'angle') toast(tr('t.angle.063113', 'Angle: ', '角度：') + ANGLE_WORD[v], 1200);
    else toast(k === 'approx' ? APPROX_WORDS[v] : trf('t.results-in.f12e82', 'Results in {0}', '結果を {0}で表示', BASE_NAME[v]), 1400);
  }
  $('#chip-angle').setAttribute('aria-haspopup', 'dialog');
  $('#chip-angle').addEventListener('click', () => { vibrate(); quickSheet(); });
  $('#chip-approx').addEventListener('click', () => { vibrate(); cycle('approx', ['auto', 'exact', 'approx']); toast(APPROX_WORDS[S.approx], 1400); });
  $('#chip-base').addEventListener('click', () => { vibrate(); cycle('base', ['10', '16', '2', '8']); toast(trf('t.results-in.f12e82', 'Results in {0}', '結果を {0}で表示', BASE_NAME[String(S.base)]), 1200); });

  function saveSettings() {
    if (kept && S.keep_eq === false) releaseKept('clear');
    for (const k of Object.keys(DEFAULTS)) if (k !== 'lang' && S[k] !== lastSaved[k]) touched.add(k);
    lastSaved = Object.assign({}, S);
    store.persist('qalc.settings', S);
    if (touched.size) store.persist('qalc.touched', Array.from(touched));
  }
