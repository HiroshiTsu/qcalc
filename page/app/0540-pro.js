  // ----------------------------------------------------------------- Pro
  // ((2.2.0, refactor/parts-cross-220) moved as it was from 0060: only this part uses it)
  // ((1.17.0, item 8) the line of the Pro panel and of the Pro sheet while the trial is left)
  const TRY3D_LINE = () => tr('t.the-3d-graphs-can-be-tried.548cb7', 'The 3D graphs can be tried once for free: ⟳ 3D in a graph, or “View in 3D” of the shapes', '3D グラフは 1 回無料で試せます（グラフの「⟳ 3D」や、図形の「3D で見る」から）');
  // The Pro sheet (1.12.0): what a locked feature does, the price and "Buy" on one sheet, so that the
  // purchase needs no other screen; "About QCalc Pro" shows everything. what: the title (the feature
  // is a Pro feature), key: the feature (PRO_INFO) or one of the fixed Pro features.
  // Until 1.11.0 the sheet had only the title and "About QCalc Pro".
  const TERMS_READY = false; // the terms of use (A7) are a draft until a lawyer has read them: not shown
  async function proPrompt(what, key) {
    if (sheetResolve) closeSheet(null);
    const info = PRO_INFO()[key] || PRO_FIXED().find((f) => f[3] === key);
    const sh = $('#sheet');
    sh.textContent = '';
    sh.append(el('div', { class: 'stitle', text: what }));
    // (feature/ratings) what the feature looks like: a photo of it from the user manual, when the manual has one, and
    // one line of what it gives
    const shot = PRO_PHOTO[key], line = PRO_LINE()[key];
    if (shot) sh.append(el('figure', { class: 'pro-shot' }, el('img', { src: 'pro/' + PRO_PHOTO_LANG() + '/' + shot + '.webp', alt: '', width: 540, decoding: 'async' })));
    if (line) sh.append(el('div', { class: 'pro-line', text: line }));
    if (info) sh.append(el('div', { class: 'pro-feat pro-sheet-feat' }, proIco(key, info[0]),
      el('div', {}, el('div', { class: 'n', text: info[1] }), el('div', { class: 'muted', text: info[2] }),
        // (1.12.0, H) how the feature is used: its section of the user manual
        tapButton({ class: 'linkish pro-how', text: tr('t.how-to-use.dc0faa', 'How to use ›', '使い方 ›'), 'aria-label': tr('t.how-to-use.dc0faa', 'How to use ›', '使い方 ›') + ' ' + info[1] }, () => { closeSheet(null); openManual(PRO_HELP[key] || 'pro'); }))));
    if (try3dLeft()) sh.append(el('div', { class: 'pro-try', text: TRY3D_LINE() })); // ((1.17.0, item 8) the 3D graphs can still be tried once)
    if (key === 'cad' && trycadLeft()) sh.append(el('div', { class: 'pro-try', text: tr('t.the-cad-tool-can-be-tried.1a3013', 'The CAD tool can be tried once for free: Tools → CAD drawings and models', 'CAD の道具は 1 回無料で試せます（道具 → CAD の図面とモデル）') }));
    sh.append(el('div', { class: 'pro-sheet-note', text: tr('t.one-purchase-unlocks-every.edff85', 'One purchase unlocks every Pro feature, also those of later updates. No subscription, no ads.', '1 回の購入で、すべての Pro 機能が使えます（今後増える機能も）。サブスクリプションも広告もありません。') }));
    const done = (k) => closeSheet(k);
    if (PRO.state === 'pending') sh.append(el('div', { class: 'form-hint', text: tr('t.your-payment-is-being.e41b73', 'Your payment is being processed. QCalc Pro will be unlocked when it is complete.', '支払いの手続き中です。完了すると QCalc Pro が使えるようになります。') }));
    else sh.append(el('button', { class: 'accent pro-buy', text: PRO.price ? trf('t.buy-qcalc-pro.315e5a', 'Buy QCalc Pro ({0})', 'QCalc Pro を購入（{0}）', PRO.price) : tr('t.buy-qcalc-pro.ddd9ca', 'Buy QCalc Pro', 'QCalc Pro を購入'), onclick: () => done('buy') }));
    sh.append(el('button', { text: tr('t.restore-a-purchase.afc612', 'Restore a purchase', '購入を復元'), onclick: () => done('restore') })); // bought before, on another device or after reinstalling
    sh.append(el('button', { text: tr('t.about-qcalc-pro.bc5f07', 'About QCalc Pro', 'QCalc Pro について'), onclick: () => done('pro') }));
    if (TERMS_READY) sh.append(termsNotice());
    sh.append(el('button', { text: tr('t.not-now.e45714', 'Not now', 'あとで'), onclick: () => done(null) }));
    const k = await new Promise((resolve) => {
      sheetResolve = resolve;
      $('#scrim').classList.add('show', 'over-panels');
      sh.classList.add('open');
      sh.inert = false;
    });
    REVIEW.proAt = clock.now(); // (In-App Review: not within a minute after the Pro sheet) // await-ok: the time the Pro sheet was shown
    if (k === 'buy') buyPro();
    else if (k === 'restore') restorePro();
    else if (k === 'pro') openPro();
  }
  // "By buying, you agree to the terms of use" with a link to them (shown when TERMS_READY)
  function termsNotice() {
    const [a, b] = trf('t.by-buying-qcalc-pro-you.9fc091', 'By buying QCalc Pro, you agree to the {0}.', 'QCalc Pro を購入すると、{0}に同意したものとみなします。', '\u0000').split('\u0000');
    return el('div', { class: 'form-hint terms-notice' }, a,
      tapButton({ class: 'linkish', text: tr('t.terms-of-use.f137c5', 'terms of use', '利用規約') }, () => { closeSheet(null); openTerms(); }), b || '');
  }
  // The terms of use (a draft in design/terms-draft/ until a lawyer has read them; then on the site
  // beside the privacy policy, docs/terms.html, English first and the other languages below)
  const TERMS_URL = 'https://hiroshitsu.github.io/qcalc/terms.html' + (LANG === 'en' ? '' : '#' + LANG);
  function openTerms() { openUrl(TERMS_URL); }
  // The note of the tools whose results may be used for money or safety (1.12.0, A7): always the
  // same short line in the same place, under the results, with what the result assumes. The terms
  // of use (draft) say the same: the app is a tool for learning and everyday reference, not for
  // trade or certification under the Measurement Act, design or construction, tax returns, medicine
  // or decisions about safety.
  function cautionLine(premise) {
    return el('div', { class: 'caution', role: 'note' }, el('span', { class: 'caution-i', 'aria-hidden': 'true', text: 'ⓘ' }),
      el('span', { class: 'caution-t', text: joinSentences(tr('t.for-reference-only-not-for.d8ce5d', 'For reference only (not for trade, certification, design, construction or tax).', '参考値です（取引・証明、設計・施工、税務には使えません）。'), premise) }));
  }
  // two sentences: with a space, but none after a full stop of Japanese or Chinese (。)
  function joinSentences(a, b) {
    if (!b) return a;
    return a + (/[。．！？]$/.test(a) ? '' : ' ') + b;
  }
  // the Pro features that are not tools: icon, name, what it gives, key of the prompt
  const PRO_FIXED = () => [
    ['✨', tr('t.6-luxury-themes.a24c0f', '6 luxury themes', '高級テーマ 6 種'), tr('t.the-look-of-the-whole.428f1c', 'The look of the whole calculator: black and gold, silver, navy, rose gold, retro or carbon', '電卓全体の見た目を、ブラック＆ゴールド・シルバー・ネイビー・ローズゴールド・レトロ・カーボンから選べます'), 'skins'],
    ['🎯', tr('t.high-precision.4bcbb8', 'High precision', '高精度'), tr('t.up-to-200000-significant.632cad', 'Up to 200000 significant digits (free: up to 1000)', '有効桁数は最大 200000 桁（無料版は 1000 桁まで）'), 'precision'],
    ['🧊', tr('t.3d-graphs.5708db', '3D graphs', '3D グラフ'), tr('t.surfaces-z-f-x-y-and-solids.e2badd', 'Surfaces z = f(x, y) and solids that you can turn with a finger, also a solid of revolution growing in 3D', '指で回せる曲面 z = f(x, y) と立体（回転体が 3D でできていく様子も）'), '3d'],
    ['🎨', tr('t.color-themes.2042c3', 'Color themes', '配色テーマ'), tr('t.seven-colors-for-the-keys.ef7621', 'Seven colors for the keys and the highlights, in the light and the dark theme', 'キーや強調表示を 7 色から選べます（ライト・ダークの両方）'), 'themes'],
    ['📤', tr('t.export-the-history.651d0c', 'Export the history', '履歴の書き出し'), tr('t.save-the-history-as-a-csv.9ca18b', 'Save the history as a CSV file that spreadsheets can open, and read it back', '履歴を CSV ファイルに保存（表計算ソフトで開けます）・読み込み'), 'export']
  ];
  // (feature/ratings) The photos of the Pro sheet: parts of the photos of the user manual, cut by manual/pro-photos.js
  // into app/assets/pro/<language>/<name>.webp (about 50 KB a language; the manual inside the app has no photos).
  // The features whose screen the manual shows; the others (high precision, colour themes, tables as CSV files)
  // have only their line until the manual has a photo of them.
  const PRO_PHOTO = { '3d': 'graph3d', share_pro: 'graph3d', tank_heads: 'tank', profile: 'profile', stl: 'stl', notes: 'notes', export: 'history' };
  const PRO_PHOTO_LANG = () => (['ja', 'en', 'de', 'es', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id'].indexOf(LANG) >= 0 ? LANG : 'en'); // ((2.0.0, group 6) ten languages)
  // one line of what each Pro feature gives, under its photo (PRO_INFO and PRO_FIXED say what it is)
  const PRO_LINE = () => ({
    precision: tr('t.or-2-to-tens-of-thousands-of.dc083d', 'π or √2 to tens of thousands of digits', 'π や √2 を何万桁でも計算できます'),
    '3d': tr('t.turn-it-with-a-finger-and.31cca8', 'Turn it with a finger and see it from every side', '指で回して、どの向きからでも見られます'),
    themes: tr('t.the-keys-and-the-highlights.4904a4', 'The keys and the highlights in the color you like', 'キーと強調の色を、好きな色にできます'),
    skins: tr('t.a-calculator-that-looks-the.c61967', 'A calculator that looks the way you like, with the keys where they were', 'キーの並びはそのままに、好みの見た目の電卓に'),
    export: tr('t.open-the-whole-history-in-a.b1e9d5', 'Open the whole history in a spreadsheet', '履歴をまとめて表計算ソフトで開けます'),
    tables: tr('t.use-the-loan-and-savings.694251', 'Use the loan and savings tables in a spreadsheet', 'ローンや積立の表を、表計算ソフトで使えます'),
    tank_heads: tr('t.tanks-with-heads-too-the.3ab90d', 'Tanks with heads too: the amount of liquid from its level', '鏡板の付いたタンクでも、液面の高さから液量が分かります'),
    profile: tr('t.volume-weight-and-surface.3e578f', 'Volume, weight and surface from the diameters you measured', '測った直径から、体積・重さ・表面積が分かります'),
    stl: tr('t.print-the-solids-you-made-on.ae1b7e', 'Print the solids you made with a 3D printer', '作った立体を 3D プリンターで印刷できます'),
    share_pro: tr('t.send-the-turning-3d-graph-as.a7af2c', 'Send the rotating 3D graph as a GIF', '回る 3D グラフを GIF で送れます'),
    notes: tr('t.keep-several-memos-and-save.fb010c', 'Keep several notes and save them as files', 'メモをいくつも作って、ファイルに保存できます'),
    sliders3d: tr('t.move-the-letters-of-a-3d.6d837a', 'Move the letters of a 3D graph with sliders, and watch it change', '3D グラフの文字をスライダーで動かして、形の変わり方を見られます'),
    stats_fit: tr('t.fit-a-curve-of-degree-2-to-4.4a09cd', 'Fit a curve of degree 2 to 4, exponential, power or logarithmic to your data, with its graph', 'データに 2〜4 次・指数・累乗・対数の曲線を当てはめ、グラフで見られます'),
    physics_own: tr('t.keep-your-own-formulas-in.cdf277', 'Keep your own formulas in the list of physics formulas', '自分の公式を、物理の公式の一覧に保存できます'),
    practice_print: tr('t.print-practice-problems-and.5c5fb4', 'Print practice problems and their answers for a class, or save them as a PDF', '練習問題と答えを授業用に印刷できます（PDF にも保存できます）'),
    trading: tr('t.see-the-price-of-a-margin.e32b64', 'See the price of a margin call before it comes, and size a trade to the loss you allow', '追証になる株価を前もって知り、許す損失に合わせて株数を決められます'),
    notes_table: tr('t.lists-with-a-column-worked.4b2447', 'Lists with a column worked out (amount = qty × price), totals and averages, and CSV files', '列を式で計算する表（金額 = 数量 × 単価）と合計・平均、CSV の読み書き'),
    cad: tr('t.open-the-drawings-and-3d.a3a789', 'Open the drawings and 3D models of your work, and measure them', '仕事の図面や 3D モデルを開いて、寸法や体積を測れます'),
    rpn: tr('t.calculate-with-enter-and-a.d3dfdc', 'Calculate with ENTER and a stack, as on the calculators of engineers', 'エンジニアの電卓のように、ENTER とスタックで計算できます'), // ((1.22.0, 7) found by the full suite of 12-06: no line until then)
    // ((2.0.0, the owner's choice of 12-07 23:58) the two features made Pro before 2.0.0 is out
    ar_work: tr('t.measure-a-room-or-a-parcel.bd8b8b', 'Measure a room or a parcel with the camera: its area, or its size, volume and weight', 'カメラで部屋や荷物を測れます：床の面積、箱の大きさ・体積・重さ'),
    prac_many: tr('t.work-out-a-whole-list-of.322374', 'Work out a whole list of addresses, networks or times in one go', 'アドレス・ネットワーク・時刻の一覧を、まとめて計算できます')
  });
  // the features that PRO_GATES can make Pro: icon, name, what it gives
  const PRO_INFO = () => ({
    enclosed: ['〰', tr('t.area-enclosed-by-curves.fc5cf7', 'Area enclosed by curves', '曲線で囲まれた面積'), tr('t.the-area-between-two-or-more.b74f5d', 'The area between two or more curves in the 2D graph', '2D グラフで、2 本以上の曲線に囲まれた部分の面積')],
    tanks: ['🛢', tr('t.tanks.ffdb1d', 'Tanks', '容器'), tr('t.the-volume-of-liquid-at-a.e5681a', 'The volume of liquid at a level in horizontal and vertical tanks', '横置き・縦置きのタンクで、液面の高さから液の量')],
    revolution: ['⟳', tr('t.solids-of-revolution.df876b', 'Solids of revolution', '回転体'), tr('t.turn-a-region-of-the-2d.52f9d0', 'Turn a region of the 2D graph around an axis: volume and surface', '2D グラフの部分を軸のまわりに回した体積と表面積')],
    regions: ['▦', tr('t.volumes-of-regions.4d81ee', 'Volumes of regions', '領域の体積'), tr('t.volumes-over-regions-of-the.62e873', 'Volumes over regions of the plane', '平面の領域の上の体積')],
    sections: ['📏', tr('t.volume-from-measured-values.19beec', 'Volume from measured values', '測った値から体積'), tr('t.cross-sections-or-a-grid-of.205271', 'Cross sections or a grid of heights (earthwork, ponds)', '断面積の表や、格子の点の高さから（土量・池など）')],
    history_tools: ['🕘', tr('t.history-tools.f74313', 'History tools', '履歴の道具'), tr('t.search-pin-notes-and-the-sum.6572c4', 'Search, pin, notes, and the sum of lines', '検索・固定・メモ・選んだ行の合計')],
    memkeys: ['M+', tr('t.memory-keys.644439', 'Memory keys', 'メモリーキー'), 'M+ M− MR MC'],
    rpn: ['⏎', tr('t.rpn.a2bd7b', 'RPN', 'RPN'), tr('t.enter-and-a-stack-of-numbers.fe8c27', 'ENTER and a stack of numbers (X, Y, Z, T …), x↔y, Drop and undo; each step a line of the history', 'ENTER と数のスタック（X・Y・Z・T …）、x↔y・ドロップ・取り消し。1 回ごとに履歴の行')],
    prog: ['⌗', tr('t.programmer-keys-bits.8af075', 'Programmer keys (bits)', 'プログラマー向けのキー（ビット）'), tr('t.and-or-xor-not-shifts-the.edd8f0', 'AND, OR, XOR, NOT, shifts; the answer in 16, 10, 8 and 2 with its bits', 'AND・OR・XOR・NOT・シフト。答えを 16・10・8・2 進とビットで')],
    cross_sections: ['◪', tr('t.cross-sections.4c3692 (solids)', 'Cross sections', '断面の立体'), tr('t.squares-triangles-or-half.0bb7bd', 'Squares, triangles or half discs on a base region', '底面の上に正方形・三角形・半円を立てた立体')],
    rev_lines: ['☰', tr('t.lines-of-the-method-and.0cc9c2', 'Lines of the method and Pappus', '方法の線とパップスの定理'), tr('t.disks-or-shells-drawn-in-the.32a89f', 'Disks or shells drawn in the graph; V = 2π d A', 'グラフに円板・殻の線、V = 2π d A')],
    everyday: ['🏷', tr('t.everyday-tools.d37ced', 'Everyday tools', '日常の計算'), tr('t.price-and-tax-loan-savings.ef5cb1', 'Price and tax, loan, savings, dates and times', '値段と税、ローン、積立、日付と時間')],
    tables: ['📄', tr('t.tables-as-csv-files.04c2e4', 'Tables as CSV files', '表の CSV 保存'), tr('t.save-the-tables-of-a-loan-or.e4cefb', 'Save the tables of a loan or of savings as CSV files for a spreadsheet (showing them stays free)', 'ローンや積立の表を、表計算ソフト用の CSV ファイルに保存（表を見るのは無料）')],
    convert: ['⇄', tr('t.convert-units-and-currencies.7e4c55', 'Convert units and currencies', '単位・通貨の換算'), tr('t.two-boxes-that-convert-both.51b913', 'Two boxes that convert both ways', '両方向に換算できる 2 つの欄')],
    quick: ['⌂', tr('t.widget-tile-and-shortcuts.b45da4', 'Widget, tile and shortcuts', 'ウィジェット・タイル・ショートカット'), tr('t.open-qcalc-from-the-home.6bab01', 'Open QCalc from the home screen and the quick settings', 'ホーム画面やクイック設定から QCalc を開く')],
    stats: ['📊', tr('t.statistics.2086b2', 'Statistics', '統計'), tr('t.mean-median-standard.16b406', 'Mean, median, standard deviation; regression for two columns', '平均・中央値・標準偏差、2 列なら回帰')],
    tank_heads: ['🛢', tr('t.tank-heads-and-quick.ee09cf', 'Tank heads and quick-reference tables', 'タンクの鏡板と早見表'), tr('t.hemispherical-semi.7b27a1', 'Hemispherical, semi-elliptical and dished heads; the amount for each height and the height for each amount', '半球・半楕円・皿形の鏡板、高さごとの液量と液量ごとの高さの表')],
    profile: ['🏺', tr('t.solid-from-a-profile.6abbc0', 'Solid from a profile', '輪郭から回転体'), tr('t.volume-capacity-weight-and.3d60c5', 'Volume, capacity, weight and surface from positions and diameters (turned parts, pottery)', '位置と直径から体積・容量・重さ・表面積（旋盤の部品・陶芸）')],
    stl: ['🖨', tr('t.stl-files-for-3d-printers.81b9aa', 'STL files for 3D printers', 'STL ファイル（3D プリンター）'), tr('t.solids-of-revolution-solids.569cc9', 'Solids of revolution, solids with cross sections and solids from a profile, saved as closed meshes in millimeters', '回転体・断面の立体・輪郭から回転体を、閉じた立体の面（mm）として保存')],
    notes: ['📝', tr('t.more-calculation-notes-saved.4df2b9', 'More calculation notes, saved as files', '計算メモの 2 つ目以降と書き出し'), tr('t.several-memos-of.e533fc', 'Several calculation notes, and saving them as text or CSV (the first one is free)', '計算メモをいくつも作り、テキストや CSV で保存（1 つ目のメモは無料）')],
    share_pro: ['🎞', tr('t.gif-and-pictures-at-full.cc3895', 'GIF and pictures at full resolution', 'GIF と高解像度の画像'), tr('t.the-3d-graph-and-a-slider.5544d2', 'The 3D graph and a moving slider as an animated picture (GIF), and pictures of the graphs at full resolution', '3D グラフやスライダーの動きを動く画像（GIF）で、グラフの画像を高い解像度で共有')],
    sliders3d: ['🎛', tr('t.sliders-in-3d.0b4d8f', 'Sliders in 3D', '3D のスライダー'), tr('t.change-a-letter-such-as-a-in.57eff2', 'Change a letter such as a in a sin(x) cos(y) with a slider in the 3D graph (in 2D it is free)', '3D グラフで a sin(x) cos(y) の a などをスライダーで動かす（2D は無料）')],
    notes_table: ['▦', tr('t.table-mode-of-the.0473ca', 'Table mode of the calculation notes', '計算メモの表'), tr('t.columns-with-names-and-a.db1ba0', 'Columns with names and a formula (amount = qty × price), the total and the average of each column with units, CSV files imported and saved', '名前と式のある列（金額 = 数量 × 単価）、列ごとの単位つきの合計と平均、CSV の読み込みと保存')],
    trading: ['🛡', tr('t.margin-and-position-sizing.1d40ce', 'Margin and position sizing', '信用取引と建玉の計算'), tr('t.the-maintenance-ratio-and.c77ead', 'The maintenance ratio and the margin-call price, the shares from a stop with risk:reward, the interest and lending fee by the day', '委託保証金維持率と追証の株価、損切りからの株数とリスクリワード、金利・貸株料の日割り')],
    stats_fit: ['📈', tr('t.regression-curves.e4a160', 'Regression curves', '回帰曲線'), tr('t.for-two-columns-choose-a.b1b688', 'For two columns, choose a polynomial of degree 2 to 4, an exponential, a power or a logarithmic curve: its formula, R², prediction and graph (the straight line stays free)', '2 列のデータで、2〜4 次の多項式・指数・累乗・対数の曲線を選び、式・決定係数・予測・グラフを出す（直線は無料）')],
    physics_own: ['⚛', tr('t.your-own-physics-formulas.4b4a92', 'Your own physics formulas', '自分の物理の公式'), tr('t.save-the-formulas-you-write.447df0', 'Save the formulas you write (F = m a) in the list of physics formulas; using one once is free', '自分で書いた公式（F = m a など）を物理の公式の一覧に保存できます（1 回使うだけなら無料）')],
    cad: ['🗂', tr('t.cad-drawings-and-models.90db13', 'CAD drawings and models', 'CAD の図面とモデル'), tr('t.open-dxf-svg-stl-obj-and-ply.1c52cc', 'Open DXF, SVG, STL, OBJ and PLY files; cut them and measure distances, diameters, areas, volume and weight', 'DXF・SVG・STL・OBJ・PLY を開き、断面を見て、距離・直径・面積・体積・重さを測る')],
    prac_many: ['📋', tr('t.many-lines-at-once-in-the.e33c55', 'Many lines at once in the practical calculations', '実務の計算をまとめて'), tr('t.more-than-10-addresses.6d1c9d', 'More than 10 addresses, networks or times worked out in one go in the IT calculations for work (up to 10 lines are free)', 'IT の実務の計算で、アドレス・ネットワーク・時刻を 11 行以上まとめて計算（10 行までは無料）')],
    ar_work: ['📐', tr('t.ar-measuring-of-floors-and.2a7314', 'AR measuring of floors and boxes', '床と箱の AR 計測'), tr('t.the-area-of-a-floor-and-the.d19693', 'The area of a floor, and the width, depth and height of a box with its volume and weight, measured with the camera', 'カメラで、床の面積と、箱の幅・奥行き・高さ（体積・重さも）を測る')],
    practice_print: ['🖨', tr('t.practice-sheets-for-a-class.3e8373', 'Practice sheets for a class', '授業用の練習プリント'), tr('t.10-problems-of-the-unit-and.44ca0c', '10 problems of the unit and level you choose, with room to work, and their answers on a page of their own; Android\'s printing can also save them as a PDF', '選んだ単元と難しさの 10 問を、解く場所つきで印刷します。答えは別のページです。Android の印刷で PDF にも保存できます')],
  });
  // the Pro features (the Pro panel): the fixed ones, the tools set to 'pro', and those still to come
  // ((1.17.0, item 8 of the list, the owner's choice of 11-29 00:30) the Pro features in the order of those most people use:
  // the 3D graphs first, high precision last (it was first)
  const PRO_ORDER = ['3d', 'skins', 'notes', 'notes_table', 'trading', 'stats_fit', 'physics_own', 'practice_print', 'themes', 'export', 'tables', 'tank_heads', 'profile', 'stl', 'cad', 'ar_work', 'prac_many', 'share_pro', 'sliders3d', 'rpn', 'precision']; // ((1.22.0, 7) RPN before high precision, which stays last)
  function proFeatures() {
    const info = PRO_INFO();
    const gated = Object.keys(PRO_GATES).filter((k) => PRO_GATES[k] === 'pro' && info[k]).map((k) => info[k].concat([k]));
    const at = (f) => { const i = PRO_ORDER.indexOf(f[3]); return i < 0 ? PRO_ORDER.length : i; };
    return PRO_FIXED().concat(gated).map((f, i) => [f, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).map((x) => x[0]).concat([
      ['✨', tr('t.future-pro-features.fb7e94', 'Future Pro features', '今後の Pro 機能'), tr('t.the-pro-features-of-later.52af81', 'The Pro features of later updates, at no extra cost', '今後のアップデートで増える Pro 機能も、追加料金なしで使えます'), 'future']]);
  }
  // The small pictures of the Pro features (1.12.0, 要判断 14: B, the line pictures, as the author decided):
  // drawn in the accent colour with lines, the same on every phone, in the light and the dark theme. A
  // feature without one keeps its symbol.
  const PRO_SVG = {
    precision: '<circle cx="10" cy="10" r="6.5"/><path d="M15 15l5.5 5.5"/><path d="M7.5 8.5v3M10 8.5v3M12.5 8.5v3"/>',
    '3d': '<path d="M3 15c3-4 6-4 9 0s6 4 9 0"/><path d="M3 10c3-4 6-4 9 0s6 4 9 0"/><path d="M6.5 8.3v9.4M12 10v9.6M17.5 8.3v9.4"/>',
    themes: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 1.8-1 1.3-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 7 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
    export: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M12.5 10v7M9.8 14.5l2.7 2.7 2.7-2.7"/>',
    tables: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15"/>',
    tank_heads: '<path d="M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7z"/><path d="M2.6 13.5h18.8"/>',
    profile: '<path d="M9 3h6M10 3c0 3-4 5-4 10s2 8 6 8 6-3 6-8-4-7-4-10"/><path d="M12 2v20" stroke-dasharray="2 2"/>',
    stl: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    cad: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><circle cx="12" cy="12" r="3"/><path d="M3.5 21h17M3.5 20v2M20.5 20v2M7 9h0M17 15h0"/>',
    share_pro: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.2l5 2.8-5 2.8z"/><path d="M3 8.5h2M3 15.5h2M19 8.5h2M19 15.5h2"/>',
    notes: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
    future: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
    notes_table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M10 4.5v15"/><path d="M13.5 12h4M15.5 10v4" />',
    trading: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M8.5 14l2.5-2.5 2 2 3-3.5"/>',
    stats_fit: '<path d="M3.5 3.5v17h17"/><circle cx="7.5" cy="15" r="1.1"/><circle cx="11" cy="12.5" r="1.1"/><circle cx="14.5" cy="12" r="1.1"/><circle cx="18" cy="7" r="1.1"/><path d="M5.5 17c4-6 8-5 13.5-12"/>',
    physics_own: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
    practice_print: '<path d="M7 8.5v-5h10v5"/><rect x="3.5" y="8.5" width="17" height="8" rx="2"/><path d="M7 13.5h10v7H7z"/><path d="M9.5 16.5h5M9.5 18.5h3"/>'
  };
  // the picture of a feature: its line picture, or its symbol
  function proIco(key, sym) {
    const d = PRO_SVG[key], s = el('span', { class: 'ico', 'aria-hidden': 'true' });
    if (d) s.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
    else s.textContent = sym;
    return s;
  }
  // what stays free (the Pro panel): the calculator itself and the tools that are not Pro
  function freeFeatures() {
    const info = PRO_INFO();
    return [tr('t.the-calculator-exact-results.cbf36b', 'The calculator: exact results, units, currencies, matrices, calculus', '計算：厳密な結果、単位、通貨、行列、微分と積分'),
      tr('t.2d-graphs-areas-and-lengths.8aacb4', '2D graphs, areas and lengths', '2D グラフ、面積と長さ'),
      tr('t.shapes-areas-and-volumes.16f624', 'Shapes: areas and volumes', '図形：面積と体積')].concat(Object.keys(PRO_GATES).filter((k) => PRO_GATES[k] !== 'pro' && info[k]).map((k) => info[k][1]));
  }
  function openPro() {
    const p = panel('pro', 'QCalc Pro', (p) => { p.refresh = () => { p.body.textContent = ''; fillPro(p.body); }; });
    p.refresh();
    // the price and the purchases again (a purchase may have been made outside the app)
    if (window.QalcNative && QalcNative.refreshPro) QalcNative.refreshPro();
    return p;
  }
  // ((feature/retention-2612, the owner's request of 12-16) what QCalc Pro adds, in pictures: the photos of the Pro features that the app has
  // already (pro/<language>/*.webp, also shown by proPrompt), each with its line, in a strip at the top of the panel. Only before it is
  // bought, and only in this panel, which the user opened: nothing is pushed elsewhere
  const PRO_STRIP = [['3d', 'graph3d'], ['export', 'history'], ['notes', 'notes'], ['profile', 'profile'], ['tank_heads', 'tank'], ['stl', 'stl']];
  function proStrip() {
    const names = {};
    for (const f of proFeatures()) names[f[3]] = f[1];
    const strip = el('div', { class: 'pro-strip', role: 'list', 'aria-label': tr('t.what-qcalc-pro-adds.bc3b45', 'What QCalc Pro adds', 'QCalc Pro でできること') });
    // ((ChatGPT's proposal of 12-16, adopted) high precision, the strength of QCalc, first: it has no photo, so its digits (π, written
    // here, not worked out) stand for it; its name and line are those of the list below)
    const hp = PRO_FIXED().find((f) => f[3] === 'precision');
    if (hp) strip.append(el('figure', { class: 'pro-strip-item pro-strip-digits', role: 'listitem' },
      el('div', { class: 'pro-digits', 'aria-hidden': 'true' }, el('div', { class: 'pro-digits-n', text: '200 000' }),
        el('div', { class: 'mono pro-digits-pi', text: 'π = 3.14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651…' })),
      el('figcaption', {}, el('b', { text: hp[1] }), el('span', { text: hp[2] }))));
    for (const [key, shot] of PRO_STRIP) {
      const name = names[key] || '', line = PRO_LINE()[key] || name;
      strip.append(el('figure', { class: 'pro-strip-item', role: 'listitem' }, el('img', { src: 'pro/' + PRO_PHOTO_LANG() + '/' + shot + '.webp', alt: name || line, width: 540, decoding: 'async' }),
        el('figcaption', {}, el('b', { text: name }), el('span', { text: line }))));
    }
    return strip;
  }
  function fillPro(body) {
    if (!hasPro()) body.append(proStrip()); // ((QCalc実装2's review of 12-19, R-3) hasPro(): a build that locks nothing never sells
    const card = el('div', { class: 'card pro-state' });
    if (PRO.pro) {
      card.append(el('div', { class: 'pro-title', text: tr('t.qcalc-pro-is-unlocked.47141c', '✓ QCalc Pro is unlocked', '✓ QCalc Pro が使えます') }),
        el('div', { class: 'muted', text: PRO.legacy
          ? tr('t.it-is-free-for-you-because.0d49fc', 'It is free for you, because you were using QCalc before QCalc Pro existed. Thank you!', 'QCalc Pro が始まる前から QCalc を使っていただいているので、無料で使えます。ありがとうございます！')
          : PRO.billing === 'debug' ? tr('t.unlocked-in-this-test-build.a0e07c', 'Unlocked in this test build.', 'このテスト版では最初から使えます。')
            : tr('t.thank-you-for-your-purchase.9e6674', 'Thank you for your purchase!', 'ご購入ありがとうございます！') }),
        tapButton({ class: 'linkish pro-how', text: tr('t.how-to-use-the-pro-features.eda99e', 'How to use the Pro features ›', 'Pro の機能の使い方 ›') }, () => openManual('pro-features')));
    } else {
      card.append(el('div', { class: 'pro-title', text: tr('t.unlock-all-features-with-a.04cbae', 'Unlock all features with a one-time purchase', '1 回の購入で、すべての機能が使えます') }),
        el('div', { class: 'muted', text: tr('t.no-subscription-and-no-ads.1be37a', 'No subscription and no ads. The purchase belongs to your Google account, so it also works on your other devices.', 'サブスクリプションも広告もありません。購入は Google アカウントに記録されるので、ほかの端末でも使えます。') }));
      if (PRO.state === 'pending') card.append(el('div', { class: 'form-hint', text: tr('t.your-payment-is-being.e41b73', 'Your payment is being processed. QCalc Pro will be unlocked when it is complete.', '支払いの手続き中です。完了すると QCalc Pro が使えるようになります。') }));
      card.append(el('button', { class: 'btn primary pro-buy', text: PRO.price ? trf('t.buy-qcalc-pro.315e5a', 'Buy QCalc Pro ({0})', 'QCalc Pro を購入（{0}）', PRO.price) : tr('t.buy-qcalc-pro.ddd9ca', 'Buy QCalc Pro', 'QCalc Pro を購入'), onclick: buyPro }),
        el('button', { class: 'btn pro-restore', text: tr('t.restore-a-purchase.afc612', 'Restore a purchase', '購入を復元'), onclick: restorePro }));
    }
    body.append(card);
    const list = el('div', { class: 'card' });
    for (const [ico, name, desc, key] of proFeatures()) {
      // (1.12.0, H) the section of the user manual about the feature
      list.append(el('div', { class: 'pro-feat' }, proIco(key, ico),
        el('div', {}, el('div', { class: 'n', text: name }), el('div', { class: 'muted', text: desc }),
          // ((1.17.0, item 8) the 3D view can be tried once for free, while it has not been)
          ...(key === '3d' && try3dLeft() ? [el('div', { class: 'pro-try', text: TRY3D_LINE() })] : []),
          // ((1.19.0, the owner's request of 12-02 21:33, 2) the six themes in small, and Settings at Theme from them)
          ...(key === 'skins' ? [tapButton({ class: 'pro-swatches', 'aria-label': tr('t.see-the-themes.406530', 'See the themes', 'テーマを見る') }, () => openThemes()).appendChild(
            el('span', { class: 'pro-sw-row' }, ...SKINS().map(([id]) => skinFace(id)))).parentNode] : []),
          tapButton({ class: 'linkish pro-how', text: tr('t.how-to-use.dc0faa', 'How to use ›', '使い方 ›'), 'aria-label': tr('t.how-to-use.dc0faa', 'How to use ›', '使い方 ›') + ' ' + name }, () => openManual(PRO_HELP[key] || 'pro')))));
    }
    body.append(list, el('div', { class: 'form-hint', text: tr('t.everything-else-in-qcalc.122ee2', 'Everything else in QCalc stays free.', 'そのほかの機能は、すべて無料のまま使えます。') }));
    // what is free, so that what the purchase adds is clear (1.12.0)
    const free = el('ul', { class: 'free-list' });
    for (const t of freeFeatures()) free.append(el('li', { text: t }));
    body.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.free.75f527', 'Free', '無料で使えるもの') }), free);
    if (TERMS_READY && !PRO.pro) body.append(termsNotice());
    if (PRO.billing === 'debug') {
      // test builds: see the app as without Pro
      const box = el('input', { type: 'checkbox' });
      box.checked = !!PRO.pro;
      box.addEventListener('change', () => {
        if (window.QalcNative && QalcNative.setTestPro) QalcNative.setTestPro(box.checked);
        else if (window.QalcDev && QalcDev.setTestPro) QalcDev.setTestPro(box.checked);
      });
      // (feature/3d-view) WebGL 2 for every 3D view on or off, and the time of each 3D drawing in a corner; before the
      // switch of Pro, which stays the last one
      const flag = (k, label, def) => {
        const b = el('input', { type: 'checkbox' });
        try { const v = localStorage.getItem('qalc.dev.' + k); b.checked = v === null ? def : v === 'true'; } catch (e) { b.checked = def; }
        b.addEventListener('change', () => { try { localStorage.setItem('qalc.dev.' + k, String(b.checked)); } catch (e) { } }); // storage-ok: the developer's switches, this browser only
        return el('label', { class: 'setting' }, el('div', { class: 'lbl' }, el('div', { text: label })), b);
      };
      body.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.test-build.8d191f', 'Test build', 'テスト版') }),
        flag('gl3d', tr('t.3d-with-webgl-2.2824e6', '3D with WebGL 2', '3D を WebGL 2 で描く'), true),
        flag('ms3d', tr('t.show-the-time-of-each-3d.f07f4c', 'Show the time of each 3D drawing (for testing)', '3D の描画時間を表示する（テスト用）'), false),
        el('label', { class: 'setting' }, el('div', { class: 'lbl' }, el('div', { text: tr('t.pro-unlocked-for-testing.302d62', 'Pro unlocked (for testing)', 'Pro を有効にする（テスト用）') })), box));
      // (feature/ratings) the free trial of 3D again, and Google Play's review sheet now (its conditions ignored)
      const R = reviewRec(), why = reviewWhy(), inst = installTime();
      const state = el('div', { class: 'form-hint dev-review' });
      state.textContent = trf('t.trial-of-3d-review-sheet.d3af0d', 'Trial of 3D: {0}. Review sheet: installed {1} days ago, used on {2} days ({5} successes), last asked {3}; now: {4}',
        '3D のお試し：{0}。レビュー：入れて {1} 日、使った日 {2} 日（うまくいった回数 {5}）、最後に出した日 {3}、今：{4}',
        store.get('qalc.try3d', '') ? tr('t.used.192a56', 'used', '使用済み') : tr('t.not-used.487f8b', 'not used', '未使用'),
        Math.floor((clock.now() - (inst || R.first || clock.now())) / DAY_MS), Array.isArray(R.useDays) ? R.useDays.length : 0,
        (R.asked || []).length ? QalcCore.clock.localDay(new Date(R.asked[R.asked.length - 1])) : '—', why || tr('t.it-may-be-asked-for.556048', 'it may be asked for', '出せる'), Number(R.good) || 0);
      body.append(
        el('button', { class: 'btn dev-try3d', text: tr('t.give-the-free-trial-of-3d.0207fc', 'Give the free trial of 3D again', '3D のお試しを元に戻す'), onclick: () => {
          store.del('qalc.try3d'); TRY3D.used = false; TRY3D.on = false;
          toast(tr('t.the-free-trial-of-3d-can-be.1255e7', 'The free trial of 3D can be used again', '3D のお試しをもう一度使えるようにしました'), 2500);
          if (panels.pro && panels.pro.refresh) panels.pro.refresh();
        } }),
        el('button', { class: 'btn dev-review-now', text: tr('t.ask-for-the-review-sheet-now.957fe4', 'Ask for the review sheet now (conditions ignored)', 'レビューのシートを今出す（条件を無視）'), onclick: () => {
          const api = reviewApi();
          if (!api) { REVIEW.test = true; reviewDone({ state: 'none' }); return; }
          REVIEW.test = true;
          askReview(api, 'test');
        } }), state);
    }
  }
  function buyPro() {
    if (window.QalcNative && QalcNative.buyPro) QalcNative.buyPro();
    else if (window.QalcDev && QalcDev.buyPro) QalcDev.buyPro();
  }
  function restorePro() {
    toast(tr('t.checking-your-purchases.d15d92', 'Checking your purchases…', '購入を確認しています…'), 1500);
    if (window.QalcNative && QalcNative.restorePro) QalcNative.restorePro();
    else if (window.QalcDev && QalcDev.restorePro) QalcDev.restorePro();
  }
  // the app reports a change: unlocked, a price, a pending payment or a message
  function proChanged(ev) {
    const before = hasPro();
    PRO = readPro();
    applyTheme();
    if (panels.settings && panels.settings.inputs && panels.settings.inputs.precision) panels.settings.inputs.precision.max = maxPrecision();
    if (!before && hasPro()) toast(tr('t.qcalc-pro-is-unlocked-thank.225fc5', 'QCalc Pro is unlocked. Thank you!', 'QCalc Pro が使えるようになりました。ありがとうございます！'), 8000,
      [tr('t.how-to-use-the-pro-features.021889', 'How to use the Pro features', 'Pro の機能の使い方'), () => openManual('pro-features')]);
    else if (ev && typeof ev.message === 'string' && ev.message) toast(localMessage(ev.message), 4500);
    if (panels.pro && panels.pro.refresh) panels.pro.refresh();
    if (before !== hasPro() && exprEl.value.trim()) exprChanged(); // the precision may be different
  }

