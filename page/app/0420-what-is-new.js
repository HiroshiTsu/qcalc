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
  const NEWS_VERSION = '2.1';
  let newsShown = false; // ((1.21.0) the card of what is new came in this run of the app: the card that suggests "Export data…" waits)
  // (1.16.0) the card of what is new: the list of variables, the hints of the arguments, and more statistics (each row
  // with Try it: the list (k := 2 first when there is nothing in it), a function typed with its hint, the statistics
  // tool on its distributions, on one column (histogram) and on two (the curves))
  // ((2.1.0, feature/stats-input-guard) the table there before kept as the table of before ("↶ Previous table" in the statistics)
  const statsWith = (o) => {
    const s = store.get('qalc.stats', null) || {}, was = { cols: s.cols, rows: s.rows };
    if (o.rows && statTableOk(was) && was.rows.some((r) => r.some((c) => c.trim()))) s.prev = was;
    store.set('qalc.stats', Object.assign(s, o));
    openStatsTool();
  };
  // (1.16.0, 11-24: first the tools of stocks and investing, and the notes with "#3" and tables: Try it opens "Stock profit
  // and loss", and the notes (as a table with QCalc Pro))
  // (1.17.1: the expression kept after =, more room, the lines selected, money, the tools, a history file, Cancel; in the manual)
  const NEWS = () => [
    // ((2.1.0, D-030, the owner's decision of 12-13 15:26) the textbook input stays off at first; here Try it turns it on at once
    ['✏️', tr('Textbook input (MathLive): fractions, powers and roots typed as in a textbook with the keys of QCalc. Off at first: Try it turns it on (Settings › Input to turn it off)',
      '教科書入力（MathLive）：分数・べき乗・根号を、QCalc のキーで教科書の形のまま入力。初めはオフです。「試す」でオンにします（設定 › 操作でオフ）'), () => tryTextbook()],
    // (Try it: an integral whose exact form only Giac finds: 1/1260 beside the engine's decimal)
    ['∫', tr('Symbolic calculations (free, with Giac): Laplace transforms, eigenvalues and eigenvectors, partial fractions, and exact forms of integrals, sums and limits; an answer that does not pass its check is not shown',
      '記号計算（無料、Giac）：ラプラス変換、固有値・固有ベクトル、部分分数分解、積分・和・極限の厳密な形。検算で合わない答えは出しません'),
      async () => { if (kept) releaseKept('clear'); setExpr('integrate(x^4 (1 − x)^5, 0, 1)'); focusExpr(); await commit(); }],
    ['📊', tr('Statistics: an example is tried without replacing your table, a CSV file or pasted values are checked before they are read, and the smallest or the largest value can be used alone',
      '統計：例を試しても自分の表はそのまま。CSV や貼り付けは読み込む前に確かめます。最小値・最大値をそれぞれ使えます'), () => openStatsTool()]
  ].filter(Boolean);
  // ((2.1.0, D-030) the textbook input turned on from the card (as the Bits page from the card of 1.22)
  function tryTextbook() {
    if (!S.textbook) { S.textbook = true; settingsChanged(); }
    toast(tr('The textbook input is on (Settings › Input to turn it off)', '教科書入力をオンにしました（設定 › 操作でオフにできます）'), 4000);
    focusExpr();
  }
  // the card is the last thing in the history, just above the field (it covers nothing); it goes
  // with the first calculation, its ×, or a "Try it"
  function closeNews() { if (newsCard) { newsCard.remove(); newsCard = null; } }
  function showNews() {
    // not on an empty history (the first screen with its examples stays whole): shown when there is one
    if (!usedBefore || !history.length || store.get('qalc.news', '') === NEWS_VERSION) return;
    store.set('qalc.news', NEWS_VERSION); // once: also when it is not closed
    newsShown = true;
    const card = el('div', { class: 'news-card', role: 'region', 'aria-label': tr('What is new', '新しい機能') });
    card.append(el('div', { class: 'news-t' }, el('span', { text: tr('New in this version', 'この版の新しい機能') }),
      el('button', { class: 'icon-btn news-x', type: 'button', 'aria-label': tr('Close', '閉じる'), text: '×', onclick: () => closeNews() })));
    for (const [ico, text, run, btn] of NEWS()) {
      card.append(el('div', { class: 'news-row' }, el('span', { class: 'ico', text: ico, 'aria-hidden': 'true' }), el('span', { class: 'news-x-t', text }),
        el('button', { class: 'btn news-try', type: 'button', text: btn || tr('Try it', '試す'), 'aria-label': (btn || tr('Try it', '試す')) + ': ' + text, onclick: () => { closeNews(); run(); } })));
    }
    // (1.12.0, H) everything new, step by step: the section of the user manual
    card.append(el('div', { class: 'news-more' }, tapButton({ class: 'linkish', text: tr('What is new in 2.1 (user manual) ›', '2.1 の新しい機能（説明書）›') }, () => openManual('new-2-1'))));
    newsCard = card;
    histEl.append(card);
    // its title and × in sight, also when the history is short (memory keys, a small screen)
    histEl.scrollTop = Math.max(0, card.offsetTop - histEl.offsetTop - 4);
    pinHistHere(); // ((1.16.5) the app's own scroll: its title in sight, also when the card is higher than the history)
  }
