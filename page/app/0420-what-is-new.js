  // ------------------------------------------------------- what is new
  // On the first start of a new version, a card with what is new, once (1.12.0): to those who used
  // an earlier version, each with "Try it". Closed, it does not come again.
  // (1.14.0: a card again, as what is seen changes much: the 3D drawn by the GPU with see-through, and the free trial of
  // 3D for those without QCalc Pro while it is left; 1.13.0 had none. 1.15.0: 1.14.0 went to the selected testers only on 11-23, before the fix of See-through, so the card
  // has both: the results easier to read, with the precision of the settings to set them back, a line of the history
  // edited in place (Try it: the newest line), and the 3D)
  // (1.17.1, item 16 of the list for 1.17, the owner's choice of 11-29: a card again, with Try it; 1.17.0 went to no one, so the card
  // has what is new in both: the expression kept after = (the owner's request of 11-29 14:28), the ⋯ of the lines selected, the next
  // steps of money, Keep in the history and Copy of the tools, a history file read back)
  // (1.18.0, the owner's request of 11-29 19:40: a calculator to study math and physics with: a card with Try it for each part
  // (④ the check with units, ③ Learn by moving, ② the physics formulas, ① the steps, ⑤ the practice problems, ⑥ Learn))
  // (1.19.0, the owner's request of 12-02 21:33, 3: the themes first, with a button that opens Settings at Theme)
  // (1.20.0, the owner's answer of 12-03 11:10, 2: the natural display stays off at first, and the card brings it in with Try it; then
  // the keys 48 dp high on short screens and sideways)
  // (1.21.0, the owner's answers of 12-03 21:40: all the data in one file (Export: the save screen at once), and what Google's backup takes)
  // (1.22.0, the owner's request of 12-05: the steps of fractions, polynomials and integrals; the table of values and Copy as LaTeX; the
  // programmer keys; RPN (Pro); the pictures shared, with the small "QCalc" now a setting for everyone; three more languages. The natural
  // display on at first is for new phones only, so it is not on the card, which is for those who used an earlier version)
  // (2.0.0, group 6) the card of 2.0, for those who used 1.21.1 or earlier: 1.22.0 went to no one, so the card has the new things of 2.0
  // (IT and computing, CAD, AR measuring, the ruler and measuring on the graphs) and the main ones of 1.22 (the steps and the table of
  // values, the programmer keys and RPN, the three languages). The natural display on at first is for new phones only: not on the card
  // ((2.1.0, D-030) the card of 2.1, for those who used 2.0 or earlier: the textbook input (off at first; Try it turns it on there and
  // then, Settings › Input turns it off), the symbolic calculations with Giac, and the statistics that keep your table
  // ((2.2.0, D-054 S1, D-058) the card of 2.2, for those who used 2.1 or earlier: the signs of the textbooks (≦, ₅C₂, log₂, Greek letters
  // as letters) and the readings shown where calculators differ (log, 6 ÷ 2 (1 + 2), 0⁰, ≈). The other new things of 2.2 join it as
  // they come into integration/2.2.0 (handoff/integration/feature-symbols-d054.md)
  // ((2.2.1, NG-322, the reviewer's decision of 12-23 22:41) the card of 2.2.1, for those who used 2.2.0 or earlier: one row, the readings that were
  // corrected. The notes, the tables and the graphs keep only their text, so their values change when they are opened, and nothing said why. For one who
  // did not see the card of 2.2 its rows are under it, as they were
  // ((2.3.0, docs/230) the card of 2.3, for those who used 2.2.1 or earlier: the button at the top left, the wheel and the number buttons of the history (D-173, D-174), the graphs of work and daily life, the keys for formulas, the list of DEG, the answers that were
  // corrected; the rest in the manual (the link under them). For one who did not see the card of 2.2.1 its row is under it, as it was: most go from 2.2.0 to 2.3)
  // ((2.4.0, D-236, D-237) the card of 2.4, for those who used 2.3.1 or earlier: ↶, a line of the history edited, its menu, the wide history, the answers that were corrected)
  // ((2.5.0, D-245) the card of 2.5: the keys hidden on every screen, the fraction after a number, f(x) = …, the decimal alone, the last number)
  // ((2.5.1, D-250) the card of 2.5.1, short: what is under a key held is not seen by itself; the rest in the manual, first line of "New in 2.5")
  // ((2.6.0) the card of 2.6: what comes up by itself while one types (a), a number tapped (b), AC (c), the keys of a field (d), a regular expression made from an example (e); the rest in the manual)
  const NEWS_VERSION = '2.6.0';
  let newsShown = false; // ((1.21.0) the card of what is new came in this run of the app: the card that suggests "Export data…" waits)
  // (1.16.0) the card of what is new: the list of variables, the hints of the arguments, and more statistics (each row
  // with Try it: the list (k := 2 first when there is nothing in it), a function typed with its hint, the statistics
  // tool on its distributions, on one column (histogram) and on two (the curves))
  // (1.16.0, 11-24: first the tools of stocks and investing, and the notes with "#3" and tables: Try it opens "Stock profit
  // and loss", and the notes (as a table with QCalc Pro))
  // (1.17.1: the expression kept after =, more room, the lines selected, money, the tools, a history file, Cancel; in the manual)
  // ((K-6 of the reviewer's second review, 12-20) each row one thing, short; the details in the manual (the link under them); the IDs kept)
  // ((2.5.0) as those of 2.4: each row stands alone. The fifth is the button of the last number, not the message over a graph: the button comes up in front of everyone who types
  // three digits, and its use is not seen from it; the message says itself what it is when it comes)
  const NEWS_26 = () => {
    const put = (e) => { if (kept) releaseKept('clear'); setExpr(e); focusExpr(); };
    return [
      ['x²', tr('t.as-you-type-buttons-for-what.52f584', 'As you type, buttons for what may come next appear above the field: units after 120, x² after x', '式を打つと、次に使いそうなボタンが入力欄の上に並びます。120 の後なら単位、x の後なら x² です'), () => put('120')],
      ['35', tr('t.tap-a-number-in-an.1a8453', 'Tap a number in an expression and type: only that number is replaced. In 120 + 35, tap 35 and type 50', '式の中の数をタップすると、その数だけを打ち直せます。120 + 35 の 35 をタップして、50 と打ってみてください'), () => put('120 + 35')],
      // (begun at once, so that AC is the next key; the time limit ends it when nothing is pressed)
      ['AC', tr('t.a-long-calculation-press-ac.05ba94', 'A long calculation? Press AC while it says “Calculating…” and it stops. The expression stays', '計算が長いときは、「計算中…」の間に AC を押すと止まります。打った式は残ります'), async () => { put('sum(1/x^3, 1, 9000000)'); await commit(); }],
      ['000', tr('t.tap-a-box-in-a-tool-and-the.40d949', 'Tap a box in a tool and the keys that fit it appear: 000 for a price, % for a rate, kg and g for an amount', '道具の欄をタップすると、その欄に合うキーが出ます。金額なら 円・万・億、割合なら %、量なら g・kg です'), () => QC.now.io.tool('unitprice')],
      ['.*', tr('t.need-a-regular-expression.12c060', 'Need a regular expression? Give an example such as AB-0123 and answer a few questions. QCalc writes the expression', '「AB-0123」のような例を入れて質問に答えると、同じ形の文字を探す式（正規表現）ができます'), () => openIT('regex', { state: { build: true, first: true } })]
    ];
  };
  const NEWS_251 = () => [
    ['🔍', tr('t.touch-and-hold-x-f-x-is.c66c25', 'Touch and hold x: f(x) = is there to tap, and 🔍 beside it finds any symbol by its name, such as root or angle', 'x を長押しすると、f(x) = と 🔍 が出ます。🔍 では、どの記号も「ルート」「角度」のような名前で探せます'), () => QC.signFind()],
    ['=', tr('t.type-x-2-then-touch-and-hold.582088', 'Type x^2, then touch and hold the blue =: the = of an equation goes in, and you go on with 4', 'x^2 と打って青い ＝ を長押しすると、方程式の = が入ります。続けて 4 を打てます'), () => { if (kept) releaseKept('clear'); setExpr('x^2'); focusExpr(); }],
    ['⚙', tr('t.settings-has-a-search-box-at.9d0ebe', 'Settings has a search box at the top: type a word, such as dark', '設定の一番上に検索の欄ができました。「文字」「ダーク」のような言葉で探せます'), () => { const t = /** @type {HTMLElement|null} */ (document.querySelector('[data-menu=settings]')); if (t) t.click(); }]
  ];
  const NEWS_25 = () => {
    const put = (e) => { if (kept) releaseKept('clear'); setExpr(e); focusExpr(); };
    return [
      // K-8: the keys hidden (as with a finger: the button above them; ⌄ is on every screen, its word "Hide" is not on the scientific one)
      ['⌨', tr('t.more-room-on-every-screen.5afe96', 'More room on every screen: tap ⌄ at the right, just above the keys, to put them away. “Show the keys” brings them back', 'どの画面でも、キーのすぐ上の右端の ⌄ を押すと、キーが隠れて画面を広く使えます。「キーを出す」で戻ります'),
        () => { const b = document.getElementById('kb-fold'); if (b) b.click(); }],
      // the group "input", 1, 2 and 4, and K-5
      ['÷', tr('t.type-12-then-touch-and-hold.a05277', 'Type 12, then touch and hold ÷: 12 becomes the top of a fraction, and you go on with the bottom', '12 と打って ÷ を長押しすると、12 が分子に入った分数になります。続けて分母を打てます'), () => put('12')],
      ['f', tr('t.type-f-x-x-2-1-to-define-the.f69a7f', 'Type f(x) = x^2 + 1 to define the function f. Then f(3) is 10', 'f(x) = x^2 + 1 と打つと、関数 f を決められます。続けて f(3) と打つと 10 です'), () => put('f(x) = x^2 + 1')],
      ['%', tr('t.an-expression-typed-with.68596a', 'An expression typed with decimals or % is answered with a decimal alone: 1980 + 8% = 2138.4', '小数や % で打った式は、答えも小数だけで出ます：1980 + 8% = 2138.4'), () => put('1980 + 8%')],
      ['12', tr('t.a-slip-in-a-long-number-last.b3a999', 'A slip in a long number? “Last number” selects it with one tap, and what you type takes its place', '長い数を打ち間違えたら「最後の数を選ぶ」を押します。その数だけが選ばれ、打ち直すと入れ替わります'), () => put('250 + 12345')]
    ];
  };
  // ((2.4.0) each row stands alone, with the thing it is about before it: one that does not go into 2.4.0 goes away with its line here, its texts, its line in the notes of
  // Google Play and its paragraph in the manual (handoff/integration/release-240.md). The newest line: what is tapped is on the screen, so that each does the same as a finger)
  const NEWS_24 = () => {
    const line = (what) => { if (kept) releaseKept('clear'); const l = histEl.querySelectorAll('.h-item:not(.h-tool)' + what), x = /** @type {HTMLElement|null} */ (l[l.length - 1] || null); if (x) x.click(); };
    return [
      // K-1, ↶: three steps typed, to be taken back
      ['↶', tr('t.pressed-the-wrong-key-takes.614c0a', 'Pressed the wrong key? ↶ takes back one key at a time, and ↷ puts it back', '打ち間違えても、↶ を押すと、キー 1 つ分ずつ元に戻せます。戻しすぎたら ↷ でやり直せます'),
        async () => { if (kept) releaseKept('clear'); for (const e of ['120', '120 × ', '120 × 35']) { setExpr(e); await null; } focusExpr(); }],
      // K-1, the line edited
      ['✎', tr('t.tap-an-expression-in-the.3e6ae7', 'Tap an expression in the history to correct it, then press Replace: the answer is updated in its place', '履歴の式をタップして直し、「置き換える」を押すと、その場で答えが新しくなります'), () => line(' .h-expr')],
      // K-4
      ['🕘', tr('t.the-clock-button-opens-the.73d0a3', 'The clock button opens the history on the whole screen, day by day. Search for an expression, an answer or a note', '時計のボタンを押すと、履歴が画面いっぱいに、日付ごとに開きます。式・答え・メモの言葉で探せます'),
        () => { const t = document.getElementById('btn-hist'); if (t) t.click(); }],
      // K-2
      ['⋯', tr('t.what-you-use-most-is-now-at.a8038d', 'What you use most is now at the top of the ⋯ menu of a line: edit, copy, select, pin, delete', '行の ⋯ のメニューは、編集・コピー・選ぶ・固定・削除など、よく使うものがいちばん上に並びます'), () => line(' .h-more')],
      // the answers that were corrected (G-1)
      ['✓', tr('t.corrected-answers-mean-1e9-2.c10458', 'Corrected answers: mean([1E9 2]) is 500000001', '答えの誤りを直しました：mean([1E9 2]) は 500000001'), () => { if (kept) releaseKept('clear'); setExpr('mean([1E9 2])'); focusExpr(); }]
    ];
  };
  // ((D-225, docs/news-231-65) one card for who comes from 2.3.0: what is most of use first; the examples are those that the language reads. put: the example in the field, its answer in the preview)
  const NEWS_231 = () => {
    const put = (e) => () => { if (kept) releaseKept('clear'); setExpr(e); focusExpr(); }, said = tr('t.8-hours-at-15-an-hour.abc075', '8 hours at $15 an hour', '時給1200円で8時間');
    return [
      ['Aa', trf('t.type-a-calculation-the-way.ddea3f', 'Type a calculation the way you would say it: {0}', '話すように書いて計算できます：{0}', said), put(said.replace(/’/g, "'"))],
      ['💱', tr('t.148-currencies-from-every.0307a3', '148 currencies, from every part of the world. Search for currencies and units by country, name or symbol', '148 の通貨：世界のほとんどの国の通貨を選べます。通貨と単位は、国・名前・記号で検索できます'), () => QC.findCurrency()],
      ['?', tr('t.when-an-expression-can-mean.70b057', 'When an expression can mean two things, QCalc asks which one: 6:2 (6:02 or 6 ÷ 2)', '読み方が 2 つある式は、どちらの意味かを聞きます：6:2（6:02 か 6 ÷ 2）'), put('6:2')],
      ['kW', tr('t.answers-keep-the-units-you.52c6b2', 'Answers keep the units you typed: 1500 W × 3 h = 4.5 kW·h', '答えが、入力した単位のまま出ます：1500 W × 3 h = 4.5 kW·h'), put('1500 W × 3 h')],
      // ((D-196) Try it: the page Functions, where sin is)
      ['sin', tr('t.after-a-key-such-as-sin-on.f6828e', 'After a key such as sin on the Functions page, the digits (123) come back by themselves: sin 30 takes fewer taps. Settings › Input turns it off', '「関数」のページで sin などを押すと、数字のページ（123）に自動で戻ります。sin 30 を打つ回数が減ります。設定 › 操作でオフにできます'),
        () => { if (kept) releaseKept('clear'); setExpr(''); setPage('fn'); focusExpr(); }],
      ['⅓', tr('t.1-3-now-shows-the-fraction.edba3c', '1 ÷ 3 now shows the fraction too: 1/3 ≈ 0.333…', '1 ÷ 3 の答えに、分数も出ます：1/3 ≈ 0.333…'), put('1 ÷ 3')],
      ['✓', tr('t.corrected-answers-5-ft-in-cm.63316a', 'Corrected answers: 5 ft in cm is 152.4 cm, and 300 km / 100 kmh is 3 h', '答えの誤りを直しました：5 ft in cm は 152.4 cm、300 km / 100 kmh は 3 h'), put('5 ft in cm')],
      ...(JA ? [['※', '「擬似言語のトレース」が、基本情報技術者試験の公開問題の書き方（の商、の余り、を出力する、など）を読めるようになりました', () => openIT('algo', { state: { m: 'trace' } })]] : [])
    ];
  };
  const NEWS_23 = () => [
    // (Try it: the list of the three screens, as a tap on the button at the top left)
    ['▾', tr('t.the-button-at-the-top-left.070001', 'The button at the top left changes the screen: Simple (large keys), Scientific or Conversion. More of the history is visible', '左上のボタンで画面を選べます：かんたん（大きいキー）、関数電卓、換算。履歴が前より広く見えます'),
      () => { const t = document.getElementById('mode-btn'); if (t) t.click(); }],
    // ((D-173, D-174) Try it: the oldest line in sight, and its number tapped: #1 in the field)
    ['↕', tr('t.turn-the-wheel-at-the-right.8aa966', 'Turn the wheel at the right edge of the history with a finger to move quickly through a long history. The line numbers (#5) are now buttons that are easy to tap', '履歴の右端のドラムを指で回すと、長い履歴を速く動かせます。番号（#5）は押しやすいボタンになりました'),
      () => { if (kept) releaseKept('clear'); setExpr(''); histEl.scrollTop = 0; const n = /** @type {HTMLElement|null} */ (histEl.querySelector('.h-no:not([disabled])')); if (n) n.click(); }],
    // (Try it: the first card of the row under the 2D graph, monthly savings)
    ['📈', tr('t.graphs-for-work-and-daily.7c5887', 'Graphs for work and daily life: monthly savings, a loan, the break-even point, the stopping distance of a car. Move the sliders to your own numbers', '仕事とくらしのグラフ：毎月の積立、ローンの残高、何個で黒字か、車が止まる距離。スライダーを自分の数に合わせられます'),
      () => { openPlot(); const t = /** @type {HTMLElement|null} */ (document.querySelector('.graph-cards .sample')); if (t) t.click(); }],
    ['√', tr('t.formulas-are-typed-with-the.aeff96', 'Formulas are typed with the calculator’s own keys everywhere, in the graphs, the tools and the notes too: ^, =, √, ∫ and more', 'グラフ・道具・計算メモなど、どの式の欄も、電卓と同じキーで入力できます：^、=、√、∫ など'),
      () => { const t = /** @type {HTMLElement|null} */ (document.querySelector('[data-menu=plot]')); if (t) t.click(); }],
    ['DEG', tr('t.the-button-with-the-angle.2099b9', 'The button with the angle and the digits (RAD, 15 dig) opens one list: the angle unit, exact or approximate, the base and the digits', '上の「RAD・15桁 ▾」を押すと、角度の単位、厳密・近似、進数、桁数を 1 つの一覧で選べます'),
      () => { const t = document.getElementById('chip-angle'); if (t) t.click(); }],
    ['✓', tr('t.some-answers-were-corrected.5aea24', 'Some answers were corrected: ∫x² dx where x = 2 is 8/3 + C, not 4x + C. The answers in the history stay as they are, so please work out important ones again', '答えを直した所があります：∫x² dx where x = 2 は 8/3 + C（前は 4x + C）。履歴の答えはそのままなので、大事な答えは、もう一度計算してお確かめください'),
      () => { if (kept) releaseKept('clear'); setExpr('∫x² dx where x = 2'); focusExpr(); }]
  ];
  const NEWS_221 = () => [
    ['✓', tr('t.the-way-expressions-are-read.a1b6c0', 'The way expressions are read, and their answers, were corrected: sin^2 x is (sin x)², 50%² is 0.25, 3²! is 9!. The answers in the history stay as they are. Calculation notes, tables and graphs are worked out with the new reading, so their values may change. Please work out important answers again to check them',
      '式の読み方と答えを直しました：sin^2 x は (sin x)²、50%² は 0.25、3²! は 9!。履歴の答えはそのままです。計算メモ・表・グラフは新しい読み方で計算するので、値が変わることがあります。大事な答えは、もう一度計算してお確かめください'),
      () => { if (kept) releaseKept('clear'); setExpr('sin^2 30°'); focusExpr(); }]
  ];
  const NEWS_22 = () => [
    // ((2.2.0, D-054 S1) Try it: the signs typed in the field, not yet worked out: the answer and how each was read under it)
    ['α', tr('t.signs-of-mathematics-as.7aef04', 'Signs written as in textbooks work: ≦ ≧, ₅C₂, log₂ 8, ∜16',
      '教科書の書き方の記号を計算：≦ ≧、₅C₂、log₂ 8、∜16'),
      () => { if (kept) releaseKept('clear'); setExpr('₅C₂ + log₂ 8 + α'); focusExpr(); }],
    ['÷', tr('t.readings-shown-where.e32b3c', 'Where calculators differ, the way the expression was read is shown under the answer: log, 6 ÷ 2(1 + 2), 0⁰, ≈',
      '電卓で読み方が分かれる式は、読み方を答えの下に表示：log、6 ÷ 2(1 + 2)、0⁰、≈'),
      () => { if (kept) releaseKept('clear'); setExpr('6÷2 (1+2)'); focusExpr(); }],
    // ((2.2.0, D-054 S4) the symbol keys and the dictionary: Try it shows the page ≦∈α, as a tap on its tab (no name of another part))
    ['≦∈α', tr('t.symbol-keys-and-a-dictionary.652677', 'Symbol keys by field (≦∈α), and 📖 Learn › Symbols explains 183 signs',
      '分野ごとの記号のキー（≦∈α）と、📖 学ぶの「記号」で 183 個の記号の説明'),
      () => { const t = document.getElementById('tab-sym'); if (t) t.click(); }]
  ];
  // ((2.2.0, D-061 ②, the owner's decision of 12-20 05:3x) the rows of the card of 2.1, as they were (c0b1698c), under the rows of 2.2 for
  // one who did not see that card (2.0 or earlier, or a phone from before the cards: qalc.news older than 2.1), with its link. Try it of ∫
  // works the integral out (=), as on the card of 2.1: Giac's exact form 1/1260 comes with = only. (commit, a name of another part, is paid
  // for by statsWith moved to the statistics tool, 0470: the names a part takes may not go up, parts.md)
  const NEWS_21 = () => [
    ['✏️', tr('t.textbook-input-mathlive.75afa6', 'Textbook input (MathLive): fractions, powers and roots typed as in a textbook with the keys of QCalc. Off at first: Try it turns it on (Settings › Input to turn it off)',
      '教科書入力（MathLive）：分数・べき乗・根号を、QCalc のキーで教科書の形のまま入力。初めはオフです。「試す」でオンにします（設定 › 操作でオフ）'), () => tryTextbook()],
    ['∫', tr('t.symbolic-calculations-free.3a1545', 'Symbolic calculations (free, with Giac): Laplace transforms, eigenvalues and eigenvectors, partial fractions, and exact forms of integrals, sums and limits; an answer that does not pass its check is not shown',
      '記号計算（無料、Giac）：ラプラス変換、固有値・固有ベクトル、部分分数分解、積分・和・極限の厳密な形。検算で合わない答えは出しません'),
      async () => { if (kept) releaseKept('clear'); setExpr('integrate(x^4 (1 − x)^5, 0, 1)'); focusExpr(); await commit(); }],
    ['📊', tr('t.statistics-an-example-is.fe6a73', 'Statistics: you can try an example without replacing your table, a CSV file or pasted values are checked before they are read, and the smallest or the largest value can be used on its own',
      '統計：例を試しても自分の表はそのまま。CSV や貼り付けは読み込む前に確かめます。最小値・最大値をそれぞれ使えます'), () => openStatsTool()]
  ];
  // whether the card last seen (qalc.news: "2.0", "1.22", or "" from before the cards) is older than version w ("2.1", "2.2.1"), by its numbers
  const newsOlder = (v, w) => {
    const a = String(v || '').split('.').map(Number), b = w.split('.').map(Number);
    for (let i = 0; i < 3; i++) { const x = a[i] || 0, y = b[i] || 0; if (x !== y) return x < y; }
    return false;
  };
  // ((2.3.1) the cards, the newest first: that of the version, and under it, each under its title, those that were not seen (qalc.news older than v): 2.2.1 for who comes from 2.2, 2.2 and
  // 2.1 with them for who comes from 2.0 (D-061 ②). more: the link under the rows, the section of the manual with everything new. A new version is one line here)
  const CARDS = () => [
    { v: '2.6', rows: NEWS_26(), long: true, more: [tr('t.what-is-new-in-2-6-user.3e3eee', 'What is new in 2.6 (user manual) ›', '2.6 の新しい機能（説明書）›'), 'new-2-6'] },
    { v: '2.5.1', title: tr('t.also-new-in-2-5-1.535dec', 'Also new in 2.5.1', '2.5.1 の新しい機能も'), rows: NEWS_251(), long: true },
    { v: '2.5', title: tr('t.also-new-in-2-5.9c2dca', 'Also new in 2.5', '2.5 の新しい機能も'), rows: NEWS_25(), long: true, more: [tr('t.what-is-new-in-2-5-user.1aaf7e', 'What is new in 2.5 (user manual) ›', '2.5 の新しい機能（説明書）›'), 'new-2-5'] },
    { v: '2.4', title: tr('t.also-new-in-2-4.c77ff3', 'Also new in 2.4', '2.4 の新しい機能も'), rows: NEWS_24(), long: true, more: [tr('t.what-is-new-in-2-4-user.c6b26d', 'What is new in 2.4 (user manual) ›', '2.4 の新しい機能（説明書）›'), 'new-2-4'] },
    { v: '2.3.1', title: tr('t.also-new-in-2-3-1.2946db', 'Also new in 2.3.1', '2.3.1 の新しい機能も'), rows: NEWS_231(), long: true, more: [tr('t.what-is-new-in-2-3-1-user.dce172', 'What is new in 2.3.1 (user manual) ›', '2.3.1 の新しい機能（説明書）›'), 'new-2-3-1'] },
    { v: '2.3', title: tr('t.also-new-in-2-3.1d6be1', 'Also new in 2.3', '2.3 の新しい機能も'), rows: NEWS_23(), long: true, more: [tr('t.what-is-new-in-2-3-user.7b682e', 'What is new in 2.3 (user manual) ›', '2.3 の新しい機能（説明書）›'), 'new-2-3'] },
    { v: '2.2.1', title: tr('t.also-new-in-2-2-1.6ef636', 'Also new in 2.2.1', '2.2.1 の新しい機能も'), rows: NEWS_221(), long: true },
    { v: '2.2', title: tr('t.also-new-in-2-2.b33a49', 'Also new in 2.2', '2.2 の新しい機能も'), rows: NEWS_22(), more: [tr('t.what-is-new-in-2-2-user.d21376', 'What is new in 2.2 (user manual) ›', '2.2 の新しい機能（説明書）›'), 'new-2-2'] },
    { v: '2.1', title: tr('t.also-new-in-2-1.a2113d', 'Also new in 2.1', '2.1 の新しい機能も'), rows: NEWS_21(), more: [tr('t.what-is-new-in-2-1-user.2f3909', 'What is new in 2.1 (user manual) ›', '2.1 の新しい機能（説明書）›'), 'new-2-1'] }
  ];
  // ((2.1.0, D-030) the textbook input turned on from the card (as the Bits page from the card of 1.22)
  function tryTextbook() {
    if (!S.textbook) { S.textbook = true; settingsChanged(); }
    toast(tr('t.the-textbook-input-is-on.bee664', 'The textbook input is on (Settings › Input to turn it off)', '教科書入力をオンにしました（設定 › 操作でオフにできます）'), 4000);
    focusExpr();
  }
  // the card is the last thing in the history, just above the field (it covers nothing); it goes
  // with the first calculation, its ×, or a "Try it"
  function closeNews() { if (newsCard) { newsCard.remove(); newsCard = null; } }
  function showNews() {
    // not on an empty history (the first screen with its examples stays whole): shown when there is one
    const seen = store.get('qalc.news', '');
    // (a new phone: nothing of an earlier version was seen on it, so the card does not come at its second start either, when it has a history)
    if (!usedBefore && !seen && store.kept('qalc.notes', null) === null) { store.persist('qalc.news', NEWS_VERSION); return; }
    if (!usedBefore || !history.length || !newsOlder(seen, NEWS_VERSION)) return;
    store.persist('qalc.news', NEWS_VERSION); // once: also when it is not closed
    newsShown = true;
    const card = el('div', { class: 'news-card', role: 'region', 'aria-label': tr('t.what-is-new.d5afe7', 'What is new', '新しい機能') });
    card.append(el('div', { class: 'news-t' }, el('span', { text: tr('t.new-in-this-version.7c260d', 'New in this version', 'この版の新しい機能') }),
      el('button', { class: 'icon-btn news-x', type: 'button', 'aria-label': tr('t.close.bbfa77', 'Close', '閉じる'), text: '×', onclick: () => closeNews() })));
    const rows = (list, long) => { // (long: the button under the text, which has the whole width: all of it is seen on a phone 360 px wide)
      for (const [ico, text, run, btn] of list) {
        card.append(el('div', { class: 'news-row' + (long ? ' news-long' : '') }, el('span', { class: 'ico', text: ico, 'aria-hidden': 'true' }), el('span', { class: 'news-x-t', text }),
          el('button', { class: 'btn news-try', type: 'button', text: btn || tr('t.try-it.7ddd66', 'Try it', '試す'), 'aria-label': (btn || tr('t.try-it.7ddd66', 'Try it', '試す')) + ': ' + text, onclick: () => { closeNews(); run(); } })));
      }
    };
    CARDS().forEach((c, i) => {
      if (i && !newsOlder(seen, c.v)) return;
      if (c.title) card.append(el('div', { class: 'news-sub', text: c.title }));
      rows(c.rows, !!c.long);
      if (c.more) { const [text, sec] = c.more; card.append(el('div', { class: 'news-more' }, tapButton({ class: 'linkish', text }, () => openManual(sec)))); }
    });
    newsCard = card;
    histEl.append(card);
    // its title and × in sight, also when the history is short (memory keys, a small screen)
    histEl.scrollTop = Math.max(0, card.offsetTop - histEl.offsetTop - 4);
    pinHistHere(); // ((1.16.5) the app's own scroll: its title in sight, also when the card is higher than the history)
  }
