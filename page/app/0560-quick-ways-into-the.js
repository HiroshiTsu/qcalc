  // ------------------------------------------- quick ways into the app (1.12.0, C3)
  // The widget on the home screen, the tile of the quick settings and the shortcuts of the app's
  // icon (Widget.java, QuickTile.java, Quick.java) open the app at a new calculation, Tools or
  // Convert: the app calls window.qalcOpen. The page gives the widget the newest line of the history
  // as shown (number format) and the texts of the widget and the shortcuts in the app's language.
  // In a browser there is none of this; the test page can stand in for the app (QalcDev).
  function quickApi() {
    if (window.QalcNative && QalcNative.pinWidget) return QalcNative;
    if (window.QalcDev && QalcDev.pinWidget) return QalcDev;
    return null;
  }
  function quickLabels() {
    return {
      calc: tr('Calculate', '計算'), tools: tr('Tools', '道具'), convert: tr('Convert', '換算'),
      empty: tr('No calculation yet', 'まだ計算していません'), newCalc: tr('New calculation', '新しい計算'),
      convertLong: tr('Convert units and currencies', '単位・通貨の換算')
    };
  }
  let widgetSent = null;
  function syncWidget() {
    const q = quickApi();
    if (!q || !q.setWidget) return;
    const h = history.length ? history[history.length - 1] : null;
    const expr = h ? toDisplay(h.expr || '') : '', res = h && h.result ? displayResult(h) : '';
    if (expr + '\n' + res === widgetSent) return;
    widgetSent = expr + '\n' + res;
    try { q.setWidget(expr.slice(0, 200), res.slice(0, 200)); } catch (e) { }
  }
  // once the page has started (the language is known, and the app makes the shortcuts with these texts)
  function syncQuick() {
    const q = quickApi();
    try { if (q && q.setQuickLabels) q.setQuickLabels(JSON.stringify(quickLabels())); } catch (e) { }
    syncWidget();
  }
  // the row at the end of Tools (in the app only), also found by its words in the search
  function quickRow() {
    return tapButton({ class: 'tool-row quick-row', 'data-tool': 'quick' }, () => openQuickSheet())
      .appendChild(el('span', { class: 'ico', text: '⌂', 'aria-hidden': 'true' })).parentNode
      .appendChild(el('span', { class: 'tool-t' }, el('span', { class: 'n', text: tr('Open QCalc quickly', 'QCalc をすぐ開く') }),
        el('span', { class: 'd', text: tr('A widget on the home screen, a tile in the quick settings', 'ホーム画面のウィジェット、クイック設定のタイル') }))).parentNode;
  }
  const QUICK_WORDS = ['widget', 'tile', 'home screen', 'shortcut', 'quick settings', 'ウィジェット', 'タイル', 'ホーム画面', 'ショートカット', 'クイック設定',
    'kachel', 'startbildschirm', 'schnelleinstellungen', 'icono', 'pantalla de inicio', 'ajustes rápidos', 'tuile', 'écran d’accueil', 'réglages rapides',
    '위젯', '타일', '홈 화면', '빠른 설정', '小工具', '圖塊', '主畫面', '快速設定'];
  function quickMatches(q) {
    const w = String(q || '').trim().toLowerCase().replace(/'/g, '’');
    if (!quickApi() || w.length < 2) return false;
    return QUICK_WORDS.some((x) => x.indexOf(w) === 0 || w.indexOf(x) >= 0) || tr('Open QCalc quickly', 'QCalc をすぐ開く').toLowerCase().indexOf(w) >= 0;
  }
  // the app opens a place: whatever is open is closed first (a sheet, the menu, panels, a form)
  window.qalcOpen = function (what) {
    if (!varPopEl.hidden) closeVarPop();
    if ($('#sheet').classList.contains('open')) closeSheet(null);
    closeHistSelect(); closeHistSearch();
    if ($('#drawer').classList.contains('open')) closeDrawer();
    for (let i = 0; i < 20 && panelStack.length; i++) closePanel();
    if (what === 'tools') openTools();
    else if (what === 'convert') openConverter();
    else { if (CF.id) closeForm(); focusExpr(); }
    return true;
  };
  // "Open QCalc quickly" (at the end of Tools): the widget, the tile, and what the icon offers
  async function openQuickSheet() {
    const q = quickApi();
    if (!q || !proGate('quick')) return;
    if (sheetResolve) closeSheet(null);
    const sh = $('#sheet');
    sh.textContent = '';
    const item = (key, label, note, cls) => el('button', { class: 'quick-item ' + (cls || ''), 'data-quick': key, onclick: () => closeSheet(key) },
      el('span', { class: 'n', text: label }), el('span', { class: 'd', text: note }));
    sh.append(el('div', { class: 'stitle', text: tr('Open QCalc quickly', 'QCalc をすぐ開く') }),
      item('widget', tr('Put a widget on the home screen', 'ホーム画面にウィジェットを置く'), tr('The last result, with buttons for Calculate, Tools and Convert', '最後の結果と、「計算」「道具」「換算」のボタン'), 'accent'),
      item('tile', tr('Add a tile to the quick settings', 'クイック設定にタイルを足す'), tr('Opens QCalc from the panel you pull down from the top of the screen', '画面の上から下ろすパネルから開けます')),
      el('div', { class: 'pro-sheet-note quick-icon', text: tr('Touch and hold the QCalc icon to choose New calculation, Tools or Convert.', 'QCalc のアイコンを長押しすると、「新しい計算」「道具」「換算」を選べます。') }),
      el('button', { text: tr('Close', '閉じる'), onclick: () => closeSheet(null) }));
    const k = await new Promise((resolve) => {
      sheetResolve = resolve;
      $('#scrim').classList.add('show', 'over-panels');
      sh.classList.add('open');
      sh.inert = false;
    });
    if (k === 'widget') {
      let r = 'failed';
      try { r = String(q.pinWidget()); } catch (e) { }
      if (r !== 'asked') quickSteps('widget');
    } else if (k === 'tile') {
      let r = 'unsupported';
      try { if (q.addTile) r = String(q.addTile()); } catch (e) { }
      if (r !== 'asked') quickSteps('tile');
    }
  }
  // how to do it by hand, when the system cannot ask (older Android, some home screens)
  function quickSteps(what) {
    const steps = what === 'tile' ? [
      tr('Pull down from the top of the screen twice, so that all the quick settings are shown.', '画面の上から 2 回下ろして、クイック設定をすべて出します。'),
      tr('Tap ✎ (Edit).', '✎（編集）をタップします。'),
      tr('Find the QCalc tile and drag it up among the tiles in use.', '「QCalc」のタイルを探して、上の並びまで指で動かします。')
    ] : [
      tr('Touch and hold an empty place on the home screen.', 'ホーム画面の何もないところを長押しします。'),
      tr('Choose “Widgets”.', '「ウィジェット」を選びます。'),
      tr('Find QCalc, then touch and hold the widget and drag it to where you want it.', '「QCalc」を探して、ウィジェットを長押ししたまま置きたい場所まで動かします。')
    ];
    if (sheetResolve) closeSheet(null);
    const sh = $('#sheet');
    sh.textContent = '';
    sh.append(el('div', { class: 'stitle', text: what === 'tile' ? tr('How to add the tile', 'タイルの足し方') : tr('How to put the widget on the home screen', 'ウィジェットの置き方') }),
      el('ol', { class: 'quick-steps' }, ...steps.map((t) => el('li', { text: t }))),
      el('div', { class: 'pro-sheet-note', text: tr('The names can differ a little from phone to phone.', '名前は機種によって少し違うことがあります。') }),
      el('button', { text: tr('Close', '閉じる'), onclick: () => closeSheet(null) }));
    sheetResolve = () => { };
    $('#scrim').classList.add('show', 'over-panels');
    sh.classList.add('open');
    sh.inert = false;
  }
  // the answer to "Add a tile" (Android 13 and later): 2 added, 1 already there, 0 not added, else a failure
  function quickAnswer(ev) {
    if (ev.what !== 'tile') return;
    const r = Number(ev.result);
    if (r === 2) toast(tr('The tile was added to the quick settings', 'クイック設定にタイルを足しました'), 2500);
    else if (r === 1) toast(tr('The tile is already in the quick settings', 'タイルはもうクイック設定にあります'), 2500);
    else if (r !== 0) quickSteps('tile');
  }
  function fileSaved(ev) {
    let what = savingWhat; savingWhat = '';
    // ((1.21.0) the data file of "Export data…": also when the page was loaded again while Android's save screen was open)
    if (!what && clock.now() - Number(store.get('qalc.backup.saving', 0)) < 600000) what = 'backup';
    if (what === 'backup') {
      store.del('qalc.backup.saving');
      if (ev.ok) backupSaved();
      else if (!ev.cancelled) toast(localMessage(ev.error) || tr('Could not save the file', 'ファイルを保存できませんでした'), 3500);
      return;
    }
    if (ev.ok) reviewMoment('tool');
    if (ev.ok) toast(what === 'table' ? tr('Table saved', '表を保存しました') : what === 'stl' ? tr('STL file saved', 'STL ファイルを保存しました') : what === 'notes' ? tr('Memo saved', 'メモを保存しました') : tr('History exported', '履歴を書き出しました'), 2000);
    else if (!ev.cancelled) toast(localMessage(ev.error) || tr('Could not save the file', 'ファイルを保存できませんでした'), 3500);
  }

