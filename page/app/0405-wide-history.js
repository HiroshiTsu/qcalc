  // ------------------------------------------- the wide history (2.4.0, K-4, D-236)
  // 🕘 opens the history over the whole screen: the script qc-wide.js, which takes from the page what it needs here. Its other places in the page: 0150 (🕘 and the menu of ⋯, a line brought into
  // sight), 0080 (the keys), 0570 (back), and what puts something into the field or a box, which closes it first (exprChanged, insertResult, openForm, kmSet)
  QC.back.all = drawAllOlder; // (2.6.0, H2: the line to show may be one of the older ones)
  QC.wide.start({ el, box: histEl, bar: hsBar, input: hsInput, select: hsSel, lines: () => history, filtered: histFiltered, filter: filterHistory, clear: closeHistSearch, all: drawAllOlder,
    unselect: closeHistSelect, unkeep: () => { if (kept) releaseKept('clear'); }, focus: focusExpr, now: () => clock.now(),
    say: { back: tr('t.back-to-the-calculator.e381e8', 'Back to the calculator', '電卓に戻る'), menu: tr('t.history-menu.957d3d', 'History menu', '履歴のメニュー'), hint: tr('t.expression-answer-or-note.4daa68', 'Expression, answer or note', '式・答え・メモを検索'),
      search: tr('t.search.f54fbc', 'Search…', '検索…'), today: tr('t.today.24345a', 'Today', '今日'), yesterday: tr('t.yesterday.da2483', 'Yesterday', '昨日') } });
