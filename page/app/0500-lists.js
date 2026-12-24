  // ---------------------------------------------------------------- lists
  // "Lists" (1.12.0): the functions, the units and currencies, the constants and the user's own
  // variables and functions, as four tabs above each of the four lists; the last tab used opens.
  const LIST_TABS = [['functions', tr('t.functions.2b961d', 'Functions', '関数')], ['units', tr('t.units.127482', 'Units', '単位・通貨')], ['variables', tr('t.constants.0f386d', 'Constants', '定数')], ['defs', tr('t.my-own.95060c', 'My own', '自分の定義')]];
  function listTabs(active) {
    return el('div', { class: 'seg list-tabs', role: 'tablist', 'aria-label': tr('t.lists.57c950', 'Lists', '一覧') },
      ...LIST_TABS.map(([k, label]) => tapButton({ class: k === active ? 'on' : '', role: 'tab', 'aria-selected': String(k === active), text: label }, () => {
        if (k === active) return;
        closePanel();
        openLists(k);
      })));
  }
  function openLists(kind) {
    const k = kind || store.get('qalc.lists.tab', 'functions');
    const tab = LIST_TABS.some((t) => t[0] === k) ? k : 'functions';
    store.persist('qalc.lists.tab', tab);
    return tab === 'defs' ? openDefs() : openCatalog(tab);
  }

