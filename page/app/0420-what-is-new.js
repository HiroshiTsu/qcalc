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
  const NEWS_VERSION = '2.2';
  let newsShown = false; // ((1.21.0) the card of what is new came in this run of the app: the card that suggests "Export data…" waits)
  // (1.16.0) the card of what is new: the list of variables, the hints of the arguments, and more statistics (each row
  // with Try it: the list (k := 2 first when there is nothing in it), a function typed with its hint, the statistics
  // tool on its distributions, on one column (histogram) and on two (the curves))
  // (1.16.0, 11-24: first the tools of stocks and investing, and the notes with "#3" and tables: Try it opens "Stock profit
  // and loss", and the notes (as a table with QCalc Pro))
  // (1.17.1: the expression kept after =, more room, the lines selected, money, the tools, a history file, Cancel; in the manual)
  const NEWS = () => [
    // ((2.2.0, D-054 S1) Try it: the signs typed in the field, not yet worked out: the answer and how each was read under it)
    ['α', tr('t.signs-of-mathematics-as.7aef04', 'Signs of mathematics as textbooks write them: ≦ ≧, ₅C₂, log₂ 8, ∜16; α, β and θ are letters (the constants by name: fine_structure); how each was read is shown under the answer',
      '教科書の数学の記号：≦ ≧、₅C₂、log₂ 8、∜16。α・β・θ は文字（定数は名前で：fine_structure）。どう読んだかを答えの下に出します'),
      () => { if (kept) releaseKept('clear'); setExpr('₅C₂ + log₂ 8 + α'); focusExpr(); }],
    ['÷', tr('t.readings-shown-where.e32b3c', 'Readings shown where calculators differ: log without a base is the natural logarithm (log₁₀ or lg for the common one), 6÷2 (1+2) with a space after the division is worked out from the left, 0⁰ is left with why, and ≈ stops a calculation with why',
      '電卓で読み方が分かれる式は読み方を表示：底のない log は自然対数（常用対数は log₁₀ か lg）、割り算のあとに空白を入れた 6÷2 (1+2) は左から計算、0⁰ は理由つきでそのまま、≈ は理由を出して止めます'),
      () => { if (kept) releaseKept('clear'); setExpr('6÷2 (1+2)'); focusExpr(); }],
    // ((2.2.0, D-054 S4) the symbol keys and the dictionary: Try it shows the page ≦∈α, as a tap on its tab (no name of another part))
    ['≦∈α', tr('t.symbol-keys-and-a-dictionary.652677', 'Symbol keys and a dictionary of symbols: the page ≦∈α has the signs by field (touch and hold one to pin it), a name typed (leq, alpha) offers its sign, and 📖 Learn › Symbols has a card for each of 183 signs',
      '記号のキーと記号の辞典：ページ ≦∈α に分野ごとの記号（長押しで留める）。名前（leq・alpha）を打つと記号が候補に。📖 学ぶの「記号」に 183 個の記号のカード'),
      () => { const t = document.getElementById('tab-sym'); if (t) t.click(); }]
  ].filter(Boolean);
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
    ['📊', tr('t.statistics-an-example-is.fe6a73', 'Statistics: an example is tried without replacing your table, a CSV file or pasted values are checked before they are read, and the smallest or the largest value can be used alone',
      '統計：例を試しても自分の表はそのまま。CSV や貼り付けは読み込む前に確かめます。最小値・最大値をそれぞれ使えます'), () => openStatsTool()]
  ];
  // whether the card last seen (qalc.news: "2.0", "1.22", or "" from before the cards) is older than version w ("2.1"), by its numbers
  const newsOlder = (v, w) => {
    const a = String(v || '').split('.').map(Number), b = w.split('.').map(Number);
    for (let i = 0; i < 2; i++) { const x = a[i] || 0, y = b[i] || 0; if (x !== y) return x < y; }
    return false;
  };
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
    if (!usedBefore || !history.length || seen === NEWS_VERSION) return;
    store.set('qalc.news', NEWS_VERSION); // once: also when it is not closed
    newsShown = true;
    const card = el('div', { class: 'news-card', role: 'region', 'aria-label': tr('t.what-is-new.d5afe7', 'What is new', '新しい機能') });
    card.append(el('div', { class: 'news-t' }, el('span', { text: tr('t.new-in-this-version.7c260d', 'New in this version', 'この版の新しい機能') }),
      el('button', { class: 'icon-btn news-x', type: 'button', 'aria-label': tr('t.close.bbfa77', 'Close', '閉じる'), text: '×', onclick: () => closeNews() })));
    const rows = (list) => {
      for (const [ico, text, run, btn] of list) {
        card.append(el('div', { class: 'news-row' }, el('span', { class: 'ico', text: ico, 'aria-hidden': 'true' }), el('span', { class: 'news-x-t', text }),
          el('button', { class: 'btn news-try', type: 'button', text: btn || tr('t.try-it.7ddd66', 'Try it', '試す'), 'aria-label': (btn || tr('t.try-it.7ddd66', 'Try it', '試す')) + ': ' + text, onclick: () => { closeNews(); run(); } })));
      }
    };
    rows(NEWS());
    // (1.12.0, H) everything new, step by step: the section of the user manual
    card.append(el('div', { class: 'news-more' }, tapButton({ class: 'linkish', text: tr('t.what-is-new-in-2-2-user.d21376', 'What is new in 2.2 (user manual) ›', '2.2 の新しい機能（説明書）›') }, () => openManual('new-2-2'))));
    // ((2.2.0, D-061 ②) the card of 2.1 not seen: its rows and its link too, under a line of their own
    if (newsOlder(seen, '2.1')) {
      card.append(el('div', { class: 'news-sub', text: tr('t.also-new-in-2-1.a2113d', 'Also new in 2.1', '2.1 の新しい機能も') }));
      rows(NEWS_21());
      card.append(el('div', { class: 'news-more' }, tapButton({ class: 'linkish', text: tr('t.what-is-new-in-2-1-user.2f3909', 'What is new in 2.1 (user manual) ›', '2.1 の新しい機能（説明書）›') }, () => openManual('new-2-1'))));
    }
    newsCard = card;
    histEl.append(card);
    // its title and × in sight, also when the history is short (memory keys, a small screen)
    histEl.scrollTop = Math.max(0, card.offsetTop - histEl.offsetTop - 4);
    pinHistHere(); // ((1.16.5) the app's own scroll: its title in sight, also when the card is higher than the history)
  }
