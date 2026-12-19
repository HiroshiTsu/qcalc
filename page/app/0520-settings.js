  // ------------------------------------------------------------ settings
  // color themes (QCalc Pro): the colors of the keys and the highlights (style.css)
  const THEMES = [['blue', tr('Blue', 'ブルー')], ['green', tr('Green', 'グリーン')], ['teal', tr('Teal', 'ティール')],
    ['purple', tr('Purple', 'パープル')], ['rose', tr('Rose', 'ローズ')], ['orange', tr('Orange', 'オレンジ')], ['graphite', tr('Graphite', 'グラファイト')]];
  const SETTINGS = [
    [tr('Language', '言語'), [
      ['lang', LANG_TITLE, [['auto', langAutoLabel()]].concat(LANG_NAMES), langAutoNote()]
    ]],
    [tr('Calculation', '計算'), [
      ['angle', tr('Angle unit', '角度の単位'), [['rad', tr('Radians', 'ラジアン')], ['deg', tr('Degrees', '度')], ['gra', tr('Gradians', 'グラード')]]],
      ['approx', tr('Exact or approximate', '厳密計算と近似'), [['auto', tr('Automatic (exact and approximate)', '自動（厳密値と近似値）')], ['exact', tr('Always exact', '常に厳密')], ['approx', tr('Always approximate (decimals)', '常に近似（小数）')]],
        tr('Automatic also shows an approximate value for results with √2, π and the like', '自動では √2 や π を含む結果に近似値も並べて表示します')],
      ['structuring', tr('Simplification', '式の整理'), [['simplify', tr('Simplify', '簡約')], ['factorize', tr('Factorize', '因数分解')], ['expand', tr('Expand', '展開')]]],
      ['complex', tr('Complex number form', '複素数の形式'), [['rect', 'a + bi'], ['exp', tr('Exponential', '指数形式')], ['polar', tr('Polar', '極形式')], ['cis', tr('cis', 'cis 形式')]]],
      ['units', tr('Automatic unit conversion', '単位の自動変換'), [['optimal', tr('Best unit', '最適な単位')], ['si', tr('Best SI unit', 'SI 単位で最適')], ['base', tr('Base units', '基本単位')], ['none', tr('None', 'しない')]]],
      ['mixed_units', tr('Mixed units (3 ft + 2 in and the like)', '複合単位で表示（3 ft + 2 in など）'), 'bool'],
      // (1.18.0, ④) the quantity and the SI base units of an answer with units, one line under it
      ['show_units', tr('Check the units of the answer', '答えの単位を確かめる'), 'bool',
        tr('One small line under the answer being typed and the answer kept after =: what it is (force) and the answer in the SI base units (49 kg·m/s²). A sum whose units do not match (1 m + 1 s) is said even when this is off',
          '入力中の答えと ＝ のあとの答えの下に、何の量か（力）と SI の基本の単位で表した答え（49 kg·m/s²）を 1 行で出します。単位の合わない足し算（1 m + 1 s など）は、オフでも知らせます')],
      ['time_limit', tr('Time limit (seconds)', '計算の制限時間（秒）'), 'number',
        tr('1 to 3600 seconds (default 20). A calculation with = is stopped after this time; tap "Calculating…" to stop it sooner',
          '1〜3600 秒（既定 20）。「=」の計算がこの時間を過ぎると中止します。「計算中…」をタップすれば途中でも止められます')]
    ]],
    [tr('Display', '表示'), [
      ['numfmt', tr('Number format', '数の書き方'), [['auto', trf('Automatic: as in your region ({0})', '自動：地域の書き方（{0}）', NUMFMT_SAMPLE[localeFormat(deviceLocale())])],
        ['dot', NUMFMT_SAMPLE.dot], ['comma', NUMFMT_SAMPLE.comma], ['space', NUMFMT_SAMPLE.space]],
        tr('The decimal sign of the numbers you type and see. With 1,5 the arguments are separated by ";": max(1,5; 2)', '入力・表示する数の小数点。1,5 の書き方では、引数を「;」で区切ります：max(1,5; 2)')],
      ['fraction', tr('Fractions', '分数の表示'), [['auto', tr('Automatic', '自動')], ['decimal', tr('Decimal', '小数')], ['exact', tr('Decimal (when exact)', '小数（厳密なときだけ）')], ['fraction', tr('Fraction', '分数')], ['combined', tr('Mixed fraction', '帯分数')]]],
      ['precision', tr('Precision (significant digits)', '有効桁数'), 'number', proOffered()
        ? tr('2 to 200000 digits (default 15; above 1000 with QCalc Pro). Higher values take longer to calculate', '計算の精度（2〜200000桁、既定 15。1000 桁を超えるには QCalc Pro）。大きくするほど計算に時間がかかります')
        : tr('2 to 200000 digits (default 15). Higher values take longer to calculate', '計算の精度（2〜200000桁、既定 15）。大きくするほど計算に時間がかかります')],
      ['max_decimals', tr('Maximum decimal places', '小数点以下の最大桁数'), [['-1', tr('No limit', '制限なし')], ['0', '0'], ['2', '2'], ['4', '4'], ['6', '6'], ['8', '8'], ['10', '10']]],
      ['base', tr('Number base of results', '結果の進数'), [['10', tr('Decimal', '10進数')], ['16', tr('Hexadecimal', '16進数')], ['2', tr('Binary', '2進数')], ['8', tr('Octal', '8進数')], ['12', tr('Duodecimal', '12進数')], ['-1', tr('Roman numerals', 'ローマ数字')]]],
      ['notation', tr('Exponential notation', '指数表記'), [['auto', tr('Automatic', '自動')], ['sci', tr('Scientific (exponent from about 1000)', '科学表記（1000 以上などで指数）')], ['eng', tr('Engineering (exponent a multiple of 3)', '工学表記（指数は 3 の倍数）')], ['pure', tr('Always', '常に指数表記')], ['none', tr('Never (all digits)', '使わない（全桁を表示）')]],
        tr('"Never" shows all digits of large integers too', '「使わない」にすると大きな整数も全桁を表示します')],
      ['grouping', tr('Digit grouping (1,000)', '3桁ごとに区切る'), 'bool'],
      ['math_view', tr('Math notation for expressions and results', '式と結果を数式の形で表示'), 'bool',
        tr('Fractions, powers, roots, integrals and the like: the expression above the input field, and results', '分数・べき乗・根号・積分などを、入力欄の上の式と結果に使います')],
      // ((1.19.0) the themes: tiles, the recommended first (QCalc Pro; Standard free))
      ['skin', tr('Theme', 'テーマ'), 'skin', tr('The look of the whole calculator: the keys, their places and the calculations stay the same', '電卓全体の見た目です。キーの並びと計算は変わりません')],
      ['appearance', tr('Light or dark', 'ライト／ダーク'), [['system', tr('Same as the phone', '端末の設定と同じ')], ['light', tr('Light', 'ライト')], ['dark', tr('Dark', 'ダーク')]],
        tr('With a theme other than Standard, the colors of the theme are used', '標準以外のテーマを選んでいる間は、テーマの色を使います')],
      // (1.16.2, Z2) the history and the input field apart, each also with two fingers ("Custom (120%)" then)
      ['text_size_h', tr('Text size: history', '文字の大きさ：履歴'), 'textsize', tr('Also with two fingers on the history', '履歴の上で 2 本指でも変えられます')],
      ['text_size', tr('Text size: input field and result', '文字の大きさ：入力欄・結果'), 'textsize', tr('Also with two fingers on the input field', '入力欄の上で 2 本指でも変えられます')],
      // (1.16.3, F1) the wrapping of the history, the input field and "View whole"
      ['wrap', tr('Wrap', '折り返し'), 'wrap', tr('"After a number of characters": as many digits wide; it can be longer than the screen, and what goes past the right edge scrolls sideways. A matrix is not wrapped: it gets smaller or scrolls sideways',
        '「文字数で折り返す」は、数字の幅でその文字数のところで折り返します。右端より長くできます。はみ出た分は横にスクロールします。行列は折り返さず、小さくするか横にスクロールします')],
      // ((1.22.0, 4) the mark of the pictures shared: on at first, for everyone)
      ['share_mark', tr('A small "QCalc" in the corner of the pictures you share', '共有する画像の隅に小さく「QCalc」を入れる'), 'bool',
        tr('Graphs, tables and answers shared or saved as pictures. No address or link is put in them', 'グラフ・表・答えを画像で共有・保存するときです。URL やリンクは入れません')],
      // ((2.0.0) the signs of logic and sets in the tools of IT and computing
      // ((2.1.0, feature/ar-filament, D-026) the drawing of the AR screen, and its frames per second (under "More settings")
      ['ar_filament', tr('AR measuring: draw the camera picture with Filament', 'AR 計測：カメラの絵を Filament で描く'), 'bool',
        tr('Off: drawn with OpenGL ES 2.0 as up to version 2.0.1. The measuring is the same either way', 'オフにすると、2.0.1 までと同じく OpenGL ES 2.0 で描きます。測り方はどちらも同じです')],
      ['ar_fps', tr('AR measuring: show the frames per second', 'AR 計測：1 秒あたりのコマ数（FPS）を出す'), 'bool',
        tr('In the label in the corner of the AR screen: the pictures drawn in a second, the camera pictures in a second (in brackets) and the time of a frame', 'AR の画面の隅のラベルに、1 秒に描いた絵の数・カメラの絵の数（かっこの中）・1 コマの時間を出します')],
      // ((2.1.0, feature/filament-viewer, D-027) the realistic view: Vulkan or OpenGL ES, and its frames per second (under "More settings")
      ['real_vulkan', tr('Realistic view: draw with Vulkan', 'リアル表示：Vulkan で描く'), 'bool',
        tr('Off: drawn with OpenGL ES. A phone without Vulkan always draws with OpenGL ES', 'オフにすると OpenGL ES で描きます。Vulkan のない端末は、いつも OpenGL ES で描きます')],
      ['real_fps', tr('Realistic view: show the frames per second', 'リアル表示：1 秒あたりのコマ数（FPS）を出す'), 'bool',
        tr('In the label in the corner of the realistic view, and under the 3D view after it is closed: the pictures drawn in a second and the time it took to open', 'リアル表示の隅のラベルと、閉じた後の 3D の表示の下に、1 秒に描いた絵の数と開くまでの時間を出します')],
      ['it_sym', tr('Signs of logic and sets (IT tools)', '論理・集合の記号（IT の道具）'), [['exam', tr('X・Y, X＋Y, X̄, Ā (the IT exams of Japan)', 'X・Y、X＋Y、X̄、Ā（情報処理技術者試験）')], ['math', tr('p ∧ q, p ∨ q, ¬p, Aᶜ (mathematics)', 'p ∧ q、p ∨ q、¬p、Aᶜ（数学）')]],
        tr('How the tools of IT write AND, OR, NOT and the complement. Both are understood when typed', 'IT の道具での AND・OR・NOT・補集合の書き方です。入力はどちらでも読めます')],
      ['theme', tr('Color theme', '配色テーマ'), THEMES, tr('The color of the keys and the highlights of the Standard theme, in the light and the dark look', 'テーマが「標準」のときの、キーや強調表示の色（ライト・ダークの両方）')]
    ]],
    // (1.12.0, D7: "Digits of the tools" was here; feature/screen-digits: a row of "Digits shown by each tool")
    [tr('Input', '操作'), [
      ['preview', tr('Show the result while typing', '入力中に結果を表示'), 'bool'],
      // (1.17.1, the owner's request of 11-29 14:28) as a calculator: the expression and its answer stay after =
      ['keep_eq', tr('After =, keep the expression in the field with its answer', '＝ のあと、入力欄に式と答えを残す'), 'bool',
        tr('A number or a function typed then starts a new calculation, an operator goes on from the answer (ans); ⌫ or a tap on the expression changes it. Off: the field is emptied after =, as up to 1.17.0',
          '続けて数字や関数を打つと新しい計算、演算子を打つと答え（ans）から続けます。⌫ や式のタップで直せます。オフにすると、1.17.0 までのように ＝ のあと入力欄を空にします')],
      // ((1.20.0) the natural display (light): boxes in the field, the notation above it with the caret)
      ['natural', tr('Natural display: fractions, roots and powers in boxes', '自然表示：分数・根号・べき乗を箱で入力'), 'bool',
        tr('xʸ, √, ∛, eˣ and |x| make a box □ to fill in (a fraction: hold ÷). Above the field the expression is drawn as written, with the caret and the box it is in; ◀ ▶ go from box to box',
          'xʸ・√・∛・eˣ・|x| で、埋める箱 □ ができます（分数は ÷ の長押し）。入力欄の上に、式を書いたとおりの形で、カーソルと今の箱を出します。◀ ▶ で箱から箱へ動きます')],
      // ((2.1.0, feature/mathlive, B-4 PoC-1) the textbook input: MathLive's math-field above the field, typed with QCalc's keys
      ['textbook', tr('Textbook input (MathLive): fractions, powers and roots typed as in a textbook', '教科書入力（MathLive）：分数・べき乗・根号を教科書の形で入力'), 'bool',
        tr('Above the field the expression is typed in its textbook form with the keys (a fraction: hold ÷; ◀ ▶ move in it); the field under it shows what is worked out. Used instead of the natural display',
          '入力欄の上で、式を教科書の形のままキーで入れます（分数は ÷ の長押し、◀ ▶ で中を動きます）。下の入力欄に、計算する式を出します。自然表示の代わりに使います')],
      // (1.17.1, the owner's request of 11-29 16:03 (C④)) the keys out of the way while older lines are read
      ['fold_scroll', tr('Hide the keys when scrolling back the history', 'さかのぼるとキーを隠す'), 'bool',
        tr('More than a screen above the newest answer with a finger: the keys fold away (as with ⌄). Back at the end, a tap on the field, ⌃ or an answer put into the field brings them back. Not in landscape or with two columns',
          '指で履歴を 1 画面以上さかのぼると、キーを隠します（⌄ と同じ）。いちばん下まで戻る、入力欄をタップ、⌃、履歴の答えを入力欄に入れると戻ります。横向きや 2 列の画面では隠しません')],
      ['auto_ans', tr('An operator in an empty field continues from ans', '空欄で演算子を押すと ans から続ける'), 'bool'],
      ['haptics', tr('Vibrate when a key is pressed', 'キーを押したときに振動'), 'bool'],
      ['memkeys', tr('Show the memory keys (M+ M− MR MC)', 'メモリーキー（M+ M− MR MC）を出す'), 'bool'],
      // ((1.22.0, 7) RPN: ENTER and a stack (QCalc Pro as proposed to the owner)
      ['rpn', tr('RPN: numbers onto a stack with ENTER (QCalc Pro)', 'RPN：ENTER で数をスタックに（QCalc Pro）'), 'bool',
        tr('= becomes ENTER; + − × ÷ xʸ take the last two numbers, a function the last one. The stack (X, Y, Z, T …) is shown above the field, with x↔y, Drop and ↶. Each step is a line of the history', '= が ENTER に。+ − × ÷ xʸ は最後の 2 つの数に、関数は最後の数に。スタック（X・Y・Z・T …）を入力欄の上に、x↔y・ドロップ・↶ と出します。1 回ごとに履歴の行になります')],
      // ((1.22.0, 6) the programmer's page of keys, a fifth tab: off at first, so that the four tabs keep their room)
      ['prog_keys', tr('Show the Bits page of keys (for programmers)', 'ビットのページ（プログラマー向けのキー）を出す'), 'bool',
        tr('A fifth tab: AND, OR, XOR, NOT, shifts and A–F; the answer in 16, 10, 8 and 2 with its bits, in 8 to 64 bits, signed or not', '5 つ目のタブ：AND・OR・XOR・NOT・シフトと A〜F。答えを 16・10・8・2 進とビットの並びで（8〜64 ビット、符号あり・なし）')],
      ['next_steps', tr('Suggest the next steps under the newest answer', '次の操作の候補を出す'), 'bool',
        tr('Buttons under the newest answer for what is often done next: details, graph, factor, derivative and the like', 'いちばん新しい答えの下に、次によく使う操作（詳しく・グラフ・因数分解・微分など）のボタンを出します')],
      ['arg_hints', tr('Show the arguments of a function while typing', '関数の引数のヒントを出す'), 'bool',
        tr('After a function name and "(", above the keys: its arguments (the one being typed in bold), what it does and an example', '関数の名前と「(」のあとに、キーの上に引数（入力中の引数は太字）・説明・例を出します')]
    ]],
    // 1.12.0: updating the rates was an item of the menu until 1.11.0
    [tr('Exchange rates', '為替レート'), [
      ['auto_rates', tr('Update exchange rates automatically (when the app is opened; not while roaming or in Data Saver)', '為替レートを自動更新（アプリを開いたとき。海外ローミング中とデータセーバー中は除く）'), 'bool'],
      ['rates_now', tr('Update exchange rates now', '為替レートを今すぐ更新'), 'link']
    ]]
  ];
  // the settings that most people never change are under "More settings" (1.12.0), closed at first
  const ADV_SETTINGS = ['structuring', 'complex', 'units', 'mixed_units', 'show_units', 'time_limit', 'max_decimals', 'base', 'notation', 'grouping', 'math_view', 'share_mark', 'auto_ans', 'haptics', 'memkeys', 'prog_keys', 'rpn', 'ar_filament', 'ar_fps', 'real_vulkan', 'real_fps'];
  // the settings that are numbers: smallest, largest (now, and with QCalc Pro) and default value
  const NUMBER_RANGE = {
    precision: { min: 2, max: maxPrecision, limit: MAX_PRECISION, def: DEFAULTS.precision },
    time_limit: { min: MIN_TIME_LIMIT, max: () => MAX_TIME_LIMIT, limit: MAX_TIME_LIMIT, def: DEFAULT_TIME_LIMIT }
  };
  function openSettings() {
    const p = panel('settings', tr('Settings', '設定'), (p) => {
      const adv = el('details', { class: 'adv-settings' }, el('summary', { text: tr('More settings', '詳しい設定') }));
      for (const [group, rows] of SETTINGS) {
        const main = rows.filter((r) => ADV_SETTINGS.indexOf(r[0]) < 0), more = rows.filter((r) => ADV_SETTINGS.indexOf(r[0]) >= 0);
        for (const [part, list] of [[p.body, main], [adv, more]]) {
        if (!list.length) continue;
        part.append(el('div', { class: 'section-title', text: group }));
        for (const [key, label, type, sub] of list) {
          let input;
          if (type === 'link') {
            const when = el('div', { class: 's' });
            p.ratesWhen = () => { when.textContent = tr('Last updated: ', '最終更新：') + fmtTime(ratesTime); };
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
            const list = SKINS().map(([id, name]) => [id, name]).concat([['standard', tr('Standard', '標準')]]);
            const mark = () => { const cur = activeSkin() || 'standard'; for (const o of opts) o.setAttribute('aria-checked', String(o.dataset.id === cur)); };
            for (const [id, name] of list) {
              const rec = id === 'black', pro = id !== 'standard';
              const o = tapButton({ class: 'skin-opt', role: 'radio', 'data-id': id, 'aria-label': name + (rec ? tr(' (recommended)', '（おすすめ）') : '') + (pro && !hasPro() ? ' (QCalc Pro)' : '') }, () => {
                if (pro && !hasPro()) { proPrompt(tr('Themes are a QCalc Pro feature', 'テーマは QCalc Pro の機能です'), 'skins'); return; }
                S.skin = id; settingsChanged(); mark();
              });
              o.append(face(id), el('span', { class: 'st-name', text: name }));
              if (rec) o.append(el('span', { class: 'st-badge', text: tr('Recommended', 'おすすめ') }));
              if (id === 'standard') o.append(el('span', { class: 'st-note', text: tr('Light or dark as set below', '下のライト／ダークに合わせる') }));
              opts.push(o); box.append(o);
            }
            mark();
            p.skinMark = mark;
            input = box;
            input._box = box;
          } else if (type === 'bool') {
            input = el('input', { type: 'checkbox' });
            input.checked = !!S[key];
            input.addEventListener('change', () => {
              if (key === 'rpn' && input.checked && !proGate('rpn')) { input.checked = false; return; } // ((1.22.0, 7) RPN: QCalc Pro)
              S[key] = input.checked; settingsChanged();
            });
          } else if (type === 'number') {
            const R = NUMBER_RANGE[key];
            input = el('input', { type: 'number', min: R.min, max: R.max(), inputmode: 'numeric' });
            input.value = S[key];
            input.addEventListener('change', () => {
              const v = parseInt(input.value, 10);
              let n = Number.isNaN(v) ? R.def : Math.max(R.min, Math.min(R.limit, v));
              const locked = key === 'precision' && n > maxPrecision();
              if (locked) n = maxPrecision();
              S[key] = n; input.value = n; settingsChanged();
              if (p.precisionBack) p.precisionBack();
              if (locked) proPrompt(tr('A precision above 1000 digits is a QCalc Pro feature', '1000 桁を超える有効桁数は QCalc Pro の機能です'), 'precision');
            });
          } else if (type === 'wrap') {
            // (1.16.3, F1) at the right edge, after N characters (20 to 500, 80 at first), or never
            const sel = el('select', { 'aria-label': label });
            const optChars = el('option', { value: 'chars' });
            sel.append(el('option', { value: 'edge', text: tr('At the right edge', '右端で折り返す') }), optChars, el('option', { value: 'none', text: tr('Never (scroll sideways)', '折り返さない（横にスクロール）') }));
            const num = el('input', { type: 'number', class: 'wrap-n', min: String(WRAP_MIN), max: String(WRAP_MAX), step: '1', inputmode: 'numeric', 'aria-label': tr('Characters in a line', '1 行の文字数') });
            const nrow = el('label', { class: 'wrap-row' }, el('span', { text: tr('Characters in a line', '1 行の文字数') }), num, el('span', { class: 'wrap-u', text: trf('({0} to {1})', '（{0}〜{1}）', WRAP_MIN, WRAP_MAX) }));
            const show = () => { sel.value = wrapMode(); num.value = String(wrapChars()); optChars.textContent = trf('After {0} characters', '{0} 文字で折り返す', wrapChars()); nrow.hidden = sel.value !== 'chars'; };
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
            for (const [k, name] of [['small', tr('Small', '小さめ')], ['normal', tr('Normal', '標準')], ['large', tr('Large', '大きめ')], ['xlarge', tr('Extra large', '特大')]]) {
              const v = Math.round(TEXT_SCALE[k] * 100);
              if (v <= hi) marks.append(el('span', { style: 'left:' + ((v - lo) / (hi - lo) * 100).toFixed(2) + '%', text: name }));
            }
            const reset = el('button', { class: 'btn ts-reset', type: 'button', text: tr('Back to normal', '標準に戻す') });
            const show = () => { const f = textFactor(S[key], S[ck]), n = Math.round(f * 100); input.value = String(n); val.textContent = n + '%'; input.setAttribute('aria-valuetext', n + '%'); reset.hidden = n === 100; };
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
                proPrompt(tr('Color themes are a QCalc Pro feature', '配色テーマは QCalc Pro の機能です'), 'themes');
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
            back = el('button', { class: 'btn precision-back', type: 'button', text: trf('Back to the default ({0})', '初期値（{0}）に戻す', DEFAULTS.precision) });
            back.addEventListener('click', (e) => {
              e.preventDefault();
              S.precision = DEFAULTS.precision; input.value = String(S.precision); settingsChanged();
              p.precisionBack();
            });
            p.precisionBack = () => { back.hidden = Number(S.precision) === DEFAULTS.precision; if (p.digitsList) p.digitsList(); };
            p.precisionBack();
          }
          part.append(el(input._box ? 'div' : 'label', { class: 'setting' + (input._box ? (type === 'wrap' ? ' setting-wrap' : type === 'skin' ? ' setting-skin' : ' setting-ts') : '') },
            el('div', { class: 'lbl' }, name, sub ? el('div', { class: 's', text: sub }) : null), back ? el('div', { class: 'precision-box' }, input, back) : input._box || input));
          (p.inputs = p.inputs || {})[key] = input;
        }
        }
      }
      // ((1.18.0, the owner's request of 11-30 07:12) the last row of More settings: Reset everything…)
      const resetRow = tapButton({ class: 'setting reset-all-row' }, () => resetSheet());
      resetRow.append(el('div', { class: 'lbl' }, tr('Reset everything…', 'すべてリセット…'), el('div', { class: 's', text: tr('History, notes, variables, settings, study records: you choose; QCalc Pro stays', '履歴・計算メモ・変数・設定・勉強の記録から選べます。QCalc Pro はそのまま') })),
        el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' }));
      // ((1.21.0, the owner's answers of 12-03 21:40) Data: all of it in one file, and back from one (free); when it was last written)
      const lastOut = Number(store.get('qalc.backup.last', 0)) || 0;
      const outRow = tapButton({ class: 'setting backup-out-row' }, () => backupExport());
      outRow.append(el('div', { class: 'lbl' }, tr('Export data…', 'データを書き出す…'), el('div', { class: 's', text: tr('History, notes, variables and functions, settings, study records in one file: before you reinstall QCalc or change phones', '履歴・計算メモ・変数と関数・設定・勉強の記録を 1 つのファイルに。入れ直しや機種変更の前に') }),
        lastOut ? el('div', { class: 's backup-last', text: trf('Last exported: {0}', '最後に書き出した日時：{0}', fmtTime(lastOut / 1000)) }) : null),
        el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' }));
      const inRow = tapButton({ class: 'setting backup-in-row' }, () => backupImportPick());
      inRow.append(el('div', { class: 'lbl' }, tr('Read data…', 'データを読み込む…'), el('div', { class: 's', text: tr('From a file made with "Export data…": what you choose replaces what is here', '「データを書き出す…」で作ったファイルから。選んだものは今のデータと置き換わります') })),
        el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' }));
      // ((2.1.0, feature/data-guide, B-10 J6-04) what each file is for: the JSON file all of it, the CSV file the history for a spreadsheet
      const dataHint = el('div', { class: 'form-hint backup-hint', text: tr('Export data… writes one file (JSON) that brings everything back: the history with the values kept from the tools, the notes, the variables and functions, and the settings with the digits shown. Use it to reinstall QCalc or to change phones. The history as a CSV file (🕘 → Export the history) is for a spreadsheet: the history only.',
        '「データを書き出す…」は、すべてを戻せる 1 つのファイル（JSON）を作ります（道具から残した値を含む履歴、計算メモ、変数と関数、表示桁数を含む設定）。入れ直しや機種変更に使います。履歴の CSV ファイル（🕘 →「履歴を書き出す」）は表計算ソフトで使うためのもので、履歴だけです。') });
      adv.append(el('div', { class: 'section-title', text: tr('Data', 'データ') }), outRow, inRow, dataHint);
      adv.append(el('div', { class: 'section-title', text: tr('Reset', 'リセット') }), resetRow);
      p.body.append(adv);
      // the digits shown by each tool (feature/screen-digits): the list, each opening its sheet, and "All back to
      // the recommended"; the calculator, the forms and the notes use "Precision" above
      const digitsList = el('div', { class: 'digits-list' });
      p.digitsList = () => {
        digitsList.textContent = '';
        digitsList.append(el('div', { class: 'setting digits-main' }, el('div', { class: 'lbl' }, tr('Calculator, forms and notes', '計算の画面・式の画面・計算メモ'),
          el('div', { class: 's', text: trf('"Precision (significant digits)" above: {0}', '上の「有効桁数」：{0} 桁', Math.min(Number(S.precision) || 10, maxPrecision())) }))));
        for (const [key, name] of DIGIT_SCREENS()) {
          // (a small mark when the screen does not use its default: "changed")
          const nm = el('div', { text: name });
          if (digitsIsChanged(key)) nm.append(el('span', { class: 'digits-changed', text: tr('changed', '変更あり') }));
          digitsList.append(tapButton({ class: 'setting digits-link', 'data-digits': key }, () => digitsSheet(key)).appendChild(el('div', { class: 'lbl' }, nm, el('div', { class: 's', text: digitsNow(key) }))).parentNode
            .appendChild(el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' })).parentNode);
        }
      };
      p.digitsList();
      p.body.append(el('div', { class: 'section-title', text: tr('Digits shown by each tool', '画面ごとの表示桁数') }), digitsList,
        el('button', { class: 'btn digits-all', text: tr('All back to the default (recommended)', 'すべて初期値（おすすめ）に戻す'), onclick: async () => {
          // every tool, and the calculator's "Precision" (10) and "Maximum decimal places" (no limit)
          if (!(await confirmSheet(tr('Put the digits of every tool, the precision and the maximum decimal places back to their defaults?', 'すべての画面の表示桁数と、有効桁数・小数点以下の最大桁数を初期値に戻しますか？'), tr('Reset', '戻す')))) return;
          digitsClearAll();
          S.precision = DEFAULTS.precision; S.max_decimals = DEFAULTS.max_decimals; settingsChanged();
          for (const k of ['precision', 'max_decimals']) if (p.inputs && p.inputs[k]) p.inputs[k].value = String(S[k]);
          if (p.precisionBack) p.precisionBack();
          p.digitsList();
          toast(trf('Every tool shows its default digits; precision {0}, no limit on decimal places', 'すべての画面を初期値の桁に戻しました（有効桁数 {0}、小数点以下は制限なし）', DEFAULTS.precision), 2200);
        } }));
      // ((2.1.0, feature/tech-status, the owner's request of 12-13 03:02) what QCalc is built with, and what this phone lets it use
      p.body.append(el('div', { class: 'section-title', text: tr('This phone', 'この端末') }),
        tapButton({ class: 'setting setting-link tech-row-link' }, () => openTech()).appendChild(el('div', { class: 'lbl' }, el('div', { text: tr('Technologies in use', '使っている技術') }),
          el('div', { class: 's', text: tr('The calculation engine, the 3D drawing (WebGL, Vulkan), AR and more: in use, available or not', '計算エンジン、3D の描画（WebGL・Vulkan）、AR など：使用中か、使えるか') }))).parentNode
          .appendChild(el('span', { class: 'chev', text: '›', 'aria-hidden': 'true' })).parentNode);
      p.body.append(el('div', { class: 'section-title', text: '' }),
        el('button', { class: 'btn', text: tr('Reset all settings', '設定を初期値に戻す'), onclick: async () => {
          if (!(await confirmSheet(tr('Reset the settings and the digits shown by each tool to their defaults?', '設定と画面ごとの表示桁数を初期値に戻しますか？'), tr('Reset', '戻す')))) return;
          S = Object.assign({}, DEFAULTS, { lang: LANG_AUTO ? 'auto' : LANG }); touched.clear(); store.del('qalc.touched'); lastSaved = Object.assign({}, S); settingsChanged(); // the language stays (1.15.0: and nothing counts as changed)
          digitsClearAll(); // (feature/screen-digits: the digits of each tool too, and the shared digits of D7)
          for (const k of Object.keys(p.inputs)) { const i = p.inputs[k]; if (i.type === 'checkbox') i.checked = !!S[k]; else i.value = String(S[k]); }
          for (const f of p.textShows || []) f(); // ((1.16.3) the sliders of the text sizes and the wrapping as they are now)
          if (p.precisionBack) p.precisionBack();
          if (p.digitsList) p.digitsList();
          if (p.skinMark) p.skinMark(); // ((1.19.0) the theme chosen, also after QCalc Pro was bought)
        } }));
    });
    return p;
  }
  function settingsChanged() {
    saveSettings();
    if (S.lang !== (LANG_AUTO ? 'auto' : LANG)) { setLanguage(S.lang); return; }
    // another number format: the expression being typed is written again in it, the keys and the
    // history follow (what is saved is in the engine's form and does not change)
    const field = toInternal(exprEl.value), wasNF = NF;
    applyNumFmt();
    if (!!$('#memrow') && $('#memrow').hidden === !!S.memkeys) buildKeypad(); // the memory keys shown or hidden
    else if (rpnKeys !== !!S.rpn) buildKeypad(); // ((1.22.0, 7) = or ENTER
    else if (!!$('#tab-prog') !== !!S.prog_keys) { if (!S.prog_keys && page === 'prog') page = 'num'; if (!S.prog_keys && page2 === 'prog') page2 = 'fn'; buildKeypad(); } // ((1.22.0, 6) the tab Bits
    else if (naturalRow !== !!S.natural) buildKeypad(); // ((1.20.0) the row above the keys of the natural display, or the usual one)
    if (!!S.textbook !== !!ML.el) mlSetup(); // ((2.1.0, feature/mathlive) the textbook input on or off
    if (!history.length && !!histEl.querySelector('.empty-nat') !== !!S.natural) renderHistory(false); // ((1.22.0) the line on the natural display)
    rpnPaint();
    if (NF !== wasNF) {
      numFmtTools(wasNF); // ((2.1.0, B-10 A03) the boxes of the tools too
      if (statsFmtTo) statsFmtTo(wasNF); // ((2.1.0, B-10 R6-01) and the table of the statistics
      exprEl.value = toDisplay(field);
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
  }
  let mathShown = S.math_view, groupShown = S.grouping; // (1.15.0: the groups of digits are made when shown, groupText)
  let wrapShown = wrapMode() + wrapChars(); // (1.16.3, F1: the history drawn again when the wrapping changes)
  function updateChips() {
    $('#chip-angle').textContent = ANGLE_LABEL[S.angle] || 'RAD';
    $('#chip-approx').textContent = APPROX_LABEL[S.approx] || APPROX_LABEL.auto;
    $('#chip-base').textContent = BASE_LABEL[String(S.base)] || String(S.base);
    // (1.15.0) the precision at once: "15 dig" (short in every language), said "Precision: 15 significant digits"
    const pc = $('#chip-prec');
    pc.textContent = trf('{0} dig', '{0}桁', S.precision);
    pc.setAttribute('aria-label', trf('Precision: {0} significant digits', '有効桁数 {0} 桁', S.precision));
    fitBar();
  }
  // (1.15.0) the bar at the top on a narrow phone: with the four chips the title "QCalc" gives way first, then the chips
  // get narrower in steps (less space inside and between them, then a smaller letter); the words of the chips are never cut
  // ((1.20.0) snug: narrower gaps first, so that the chips and ☰ keep their 48 dp to touch)
  const BAR_STEPS = ['notitle', 'snug', 'tight', 'tighter', 'tightest'];
  function fitBar() {
    const bar = $('.bar');
    if (!bar) return;
    bar.classList.remove(...BAR_STEPS);
    const title = bar.querySelector('.title');
    if (title && title.scrollWidth > title.clientWidth) bar.classList.add('notitle'); // "Q…" is not shown: the space stays empty
    for (const c of BAR_STEPS) { if (bar.scrollWidth <= bar.clientWidth) break; bar.classList.add(c); }
  }
  window.addEventListener('resize', () => fitBar());
  // (1.15.0) the precision chosen at the top: 10, 15, 20, 30, 50, 100 or another; the expression being typed is worked out
  // again at once, the history stays as it is; above 1000 digits it is QCalc Pro, as in the settings
  async function setPrecisionNow(n) {
    if (!Number.isFinite(n)) return;
    n = Math.max(NUMBER_RANGE.precision.min, Math.min(MAX_PRECISION, Math.round(n)));
    if (n > maxPrecision()) { proPrompt(tr('A precision above 1000 digits is a QCalc Pro feature', '1000 桁を超える有効桁数は QCalc Pro の機能です'), 'precision'); return; }
    S.precision = n;
    settingsChanged();
    const sp = panels.settings;
    if (sp && sp.inputs && sp.inputs.precision) { sp.inputs.precision.value = String(n); if (sp.precisionBack) sp.precisionBack(); }
    toast(trf('Precision: {0} digits', '有効桁数：{0} 桁', n), 1400);
  }
  const PREC_CHOICES = [10, 15, 20, 30, 50, 100];
  async function precisionSheet() {
    const cur = Number(S.precision);
    const k = await sheet(tr('Precision (significant digits)', '有効桁数'), PREC_CHOICES.map((n) => [String(n), (n === cur ? '✓ ' : '') + trf('{0} digits', '{0} 桁', n)])
      .concat([['other', (PREC_CHOICES.indexOf(cur) < 0 ? '✓ ' + trf('{0} digits', '{0} 桁', cur) + ' · ' : '') + tr('Other…', 'その他…')]]));
    if (!k) return;
    if (k === 'other') {
      const v = await promptSheet(tr('Precision (significant digits)', '有効桁数'), String(cur), trf('{0} to {1}', '{0}〜{1}', 2, hasPro() ? MAX_PRECISION : FREE_MAX_PRECISION), null, true);
      if (v === null) return;
      const n = parseInt(String(v).replace(/[^\d]/g, ''), 10);
      if (Number.isFinite(n)) await setPrecisionNow(n);
      return;
    }
    await setPrecisionNow(Number(k));
  }
  function cycle(key, values) {
    const i = values.indexOf(String(S[key]));
    const nv = values[(i + 1) % values.length];
    S[key] = (key === 'base') ? Number(nv) : nv;
    settingsChanged();
    if (panels.settings && panels.settings.inputs) panels.settings.inputs[key].value = String(S[key]);
  }
  for (const id of ['#chip-angle', '#chip-approx', '#chip-base', '#chip-prec']) $(id).addEventListener('pointerdown', (e) => e.preventDefault());
  // ((1.18.0, 11-30 07:28) a line kept after =: back into the history, its expression left in the field to be worked out with the new digits;
  // the sheet would empty the field)
  $('#chip-prec').addEventListener('click', () => { vibrate(); if (kept) releaseKept('edit'); precisionSheet(); });
  $('#chip-angle').addEventListener('click', () => { vibrate(); cycle('angle', ['rad', 'deg', 'gra']); toast(tr('Angle: ', '角度：') + { rad: tr('radians', 'ラジアン'), deg: tr('degrees', '度'), gra: tr('gradians', 'グラード') }[S.angle], 1200); });
  $('#chip-approx').addEventListener('click', () => { vibrate(); cycle('approx', ['auto', 'exact', 'approx']); toast({ auto: tr('Exact and approximate values, automatically', '厳密値と近似値を自動で表示'), exact: tr('Always exact', '常に厳密に計算'), approx: tr('Always approximate (decimals)', '常に近似（小数）で計算') }[S.approx], 1400); });
  $('#chip-base').addEventListener('click', () => { vibrate(); cycle('base', ['10', '16', '2', '8']); toast(trf('Results in {0}', '結果を {0}で表示', BASE_NAME[String(S.base)]), 1200); });

