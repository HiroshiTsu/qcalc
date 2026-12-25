  // ---------------------------------------------------------- conversion (1.12.0, C2)
  // Two boxes, each with a unit: what is typed in one is converted into the other (both ways), with
  // ⇄ to swap them, the kinds of units as chips (the common ones; every kind of the engine under
  // "Other kinds"), the pairs used last, and the result as a row (tap: field, history, copy). All the
  // units of the engine, also the Japanese ones (尺, 坪, 升 …); currencies with the rates of the app
  // (when they were last updated is shown; they work offline); fuel economy (km/L, L/100 km, mpg).
  // ((2.3.0, NG-748) the ratios with every digit (a mile over a gallon, by their definitions), and each as the engine reads it (fuelAsk): the answer was
  // kept in the history as "36.19 mpg (US)", which the engine read as siemens, and "6.5 L/100 km" as 0.065 L·km: #n gave another quantity)
  const FUEL = [['km/L', 'km/L', 1, 'km/L'], ['L/100km', 'L/100 km', 0, 'L/(100 km)'], ['mpgUS', 'mpg (US)', 1.609344 / 3.785411784, 'mi/gal'], ['mpgUK', 'mpg (UK)', 1.609344 / 4.54609, 'mi/UK_gal']];
  /** @param {string} v the value, a number or in parentheses @param {string} a @param {string} b @returns {string} */
  const fuelAsk = (v, a, b) => {
    const u = (n) => FUEL.find((f) => f[0] === n)[3], from = a === 'L/100km' ? `100 km / (${v} L)` : `${v} ${u(a)}`;
    return QalcCore.vars.unitsKept(a === b ? `${v} ${u(a)}` : b === 'L/100km' ? `1 / (${from}) to L/(100 km)` : `(${from}) to ${u(b)}`);
  };
  const fuelTo = (x, u) => (u === 'L/100km' ? 100 / x : x * FUEL.find((f) => f[0] === u)[2]); // to km/L
  const fuelFrom = (k, u) => (u === 'L/100km' ? 100 / k : k / FUEL.find((f) => f[0] === u)[2]);
  // (feature/screen-digits: the currency of the device's region, as for the money tools; until this, of the language)
  const MY_CURRENCY = regionCurrency();
  const CONV_KINDS = () => [
    ['Length', tr('t.length.3bade3', 'Length', '長さ'), ['km'], ['mi']], ['Mass', tr('t.weight.69c0b8', 'Weight', '重さ'), ['kg'], ['lb']], ['Volume', tr('t.volume.3b18e8', 'Volume', '体積'), ['L'], ['gal']],
    ['Area', tr('t.area.2745de', 'Area', '面積'), ['m^2', 'm²'], JA ? ['坪'] : ['ft^2', 'ft²']], ['Temperature', tr('t.temperature.0a9062', 'Temperature', '温度'), ['oC', '°C'], ['oF', '°F']],
    ['Speed', tr('t.speed.2d2cb0', 'Speed', '速さ'), ['km/h', 'kph'], ['mph']], ['Time', tr('t.time.6c82e6', 'Time', '時間'), ['h'], ['min']],
    ['fuel', tr('t.fuel-economy.dc1bcc', 'Fuel economy', '燃費'), ['km/L'], ['L/100km']], ['Currency', tr('t.currency.e070de', 'Currency', '通貨'), [MY_CURRENCY], [MY_CURRENCY === 'USD' ? 'EUR' : 'USD']]
  ];
  const KIND_ALIASES = { Speed: ['Speed', 'Velocity'], Mass: ['Mass', 'Weight'] };
  const JP_UNIT_KIND = { 坪: 'Area', 反: 'Area', 畝: 'Area', 町歩: 'Area', 歩: 'Area', 寸: 'Length', 尺: 'Length', 間: 'Length', 丈: 'Length', 里: 'Length', 町: 'Length',
    合: 'Volume', 升: 'Volume', 斗: 'Volume', 石: 'Volume', 勺: 'Volume', 匁: 'Mass', 貫: 'Mass', 斤: 'Mass', 両: 'Mass' };
  /** The kind of a unit in the converter: 坪 is an area, though the engine has it with the Japanese units @param {any} it @returns {string} */
  const unitKind = (it) => it._kind || JP_UNIT_KIND[it.name] || JP_UNIT_KIND[it.abbr] || Object.keys(KIND_ALIASES).find((k) => KIND_ALIASES[k].indexOf(it._top) >= 0) || it._top;
  const FUEL_UNITS = FUEL.map(([n, label]) => ({ name: n, abbr: label, title: '', _kind: 'fuel', _cat: 'fuel', _i: 0 }));
  // every unit to choose from; those of a kind, in the engine's order: the common ones first (a mile of the Japanese units with their kind)
  const convUnits = (kind) => (kind === 'fuel' ? FUEL_UNITS : (catalogs.units || []).filter((it) => (!kind || unitKind(it) === kind || it._top === kind) && !CONV_HIDE.has(it.name) && it._cat !== 'Volume/Fuel Economy').sort((x, y) => x._i - y._i));
  // ((2.3.0, NG-749) °C and °F as they are written, not oC and oF, the engine's names; Ω, not ohm)
  const unitShort = (it) => (/^[A-Z]{3}$/.test(it.name) && it.currency ? it.name : { eurocent: '¢ EUR', US_cent: '¢ USD' }[it.name] || (it.display && /[°Ω]/.test(it.display) ? it.display : it.abbr) || it.name);
  /** The name to show: キロメートル, ペルー・ソル, Sol peruano @param {any} it @returns {string} */
  const unitName = (it) => (JA && it._ja ? it._ja.split(' ')[0] : it.title) || '';
  /** What a unit measures, in words: pressure (not force, the kind it is in) @param {any} it */
  const unitMeasures = (it) => { const g = unitGroup(it); return g.includes('/') ? catName(g.split('/').pop()) : unitKindName(unitKind(it)); };
  const unitKindName = (kind) => (CONV_KINDS().find((k) => k[0] === kind) || [])[1] || catName(kind);
  // what can be converted into each other has one text here: a kind of the engine holds several (force and pressure, energy and power), all volumes are one (L, gal, cups)
  const unitGroup = (it) => (/^Volume\/(?:Cooking|Imperial Capacity|U\.S\. Capacity)$/.test(it._cat) ? 'Volume' : it._cat === 'Japanese Units' ? unitKind(it) : it._cat);
  /** The unit to put beside another when none was chosen, or one that it cannot be converted into: the usual ones first (PS: W, not J) @param {any} it @param {any[]} [of] the units to take it from */
  const unitBeside = (it, of) => {
    const list = (of || convUnits(unitKind(it))).filter((u) => u.name !== it.name && unitGroup(u) === unitGroup(it)), usual = own(COMMON_UNITS, unitGroup(it)) || [];
    return usual.map((s) => list.find((u) => (u.currency ? u.name : unitShort(u)) === s)).find(Boolean) || list[0] || it;
  };

  // ((2.3.1, D-180, the owner's requests of 12-25: currencies and units easy to find) choosing a unit, or one of the 86 currencies: a screen of its own in the place of the phone's long list. A box to
  // search in (the name or the sign, of every kind; for money also the country: Germany finds the euro, for every country goes with its currency), those chosen last, the usual ones, then all of the kind:
  // the units by what they measure, the currencies by part of the world
  const unitPick = { places: null, signs: new Map() }; // cache-ok: work (the names of the countries, and the signs, do not change while the app is open)
  /** What is typed and what it is looked for in, made alike: m² as m2, μ as u, no accents, small letters, hiragana as katakana, nothing between words @param {string} t */
  const plainText = (t) => String(t || '').normalize('NFKD').replace(/(?![\u3099\u309A])\p{M}/gu, '').normalize('NFC').toLowerCase().replace(/[μµ]/g, 'u').replace(/Ω|ω/g, 'ohm').replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).replace(/[\s・⋅·.'’/^_°()（）-]/g, '');
  /** The countries of each currency, in the language of the page and in English (none where the phone does not know their names) @returns {Map<string, string[]>} */
  const currencyPlaces = () => {
    if (unitPick.places) return unitPick.places;
    const names = [LANG, 'en'].map((l) => { try { return new Intl.DisplayNames([l], { type: 'region', fallback: 'none' }); } catch (e) { return null; } }), out = new Map();
    for (const [region, code] of Object.entries(REGION_CURRENCY)) { if (!out.has(code)) out.set(code, []); for (const n of names) { const w = n && n.of(region); if (w) out.get(code).push(w); } }
    return (unitPick.places = out);
  };
  /** $, ₫, ₹: the sign of a currency @param {string} code @returns {string} */
  const currencySign = (code) => {
    if (!unitPick.signs.has(code)) { let s = ''; try { s = new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' }).formatToParts(0).filter((x) => x.type === 'currency').map((x) => x.value).join(''); } catch (e) { s = ''; } unitPick.signs.set(code, s); }
    return unitPick.signs.get(code);
  };
  /** The flag: the first two letters of a code are those of its country (PEN: PE), the euro has that of the EU @param {any} it */
  const unitFlag = (it) => (!it.currency || /^X/.test(it.name) ? '' : it.name === 'BTC' ? '₿' : String.fromCodePoint(...Array.from({ eurocent: 'EU', US_cent: 'US' }[it.name] || it.name.slice(0, 2), (c) => 0x1F1E6 + c.charCodeAt(0) - 65)));
  /** The usual ones of a kind: for money that of the region first @param {string} kind @param {any[]} list */
  const usualUnits = (kind, list) => (kind === 'Currency' ? [MY_CURRENCY].concat(COMMON_UNITS.Currency).map((c) => list.find((it) => it.name === c)) : [].concat(...Array.from(new Set(list.map(unitGroup)), (g) => own(COMMON_UNITS, g) || [])).map((s) => list.find((it) => unitShort(it) === s)))
    .filter((it, i, all) => it && all.indexOf(it) === i);
  /** The units chosen last, by their names (nothing but names: what is kept may be of another version) @returns {string[]} */
  const lastUnits = () => { const l = store.get('qalc.units.recent', []); return Array.isArray(l) ? l.filter((n) => typeof n === 'string') : []; };
  /** What is shown of a kind, in parts: [what the part is, its name, its units] @returns {[string, string, any[]][]} */
  const unitParts = (kind) => {
    const list = convUnits(kind), last = lastUnits().map((n) => list.find((it) => it.name === n)).filter(Boolean).slice(0, 5), byCode = (x, y) => (unitShort(x) < unitShort(y) ? -1 : 1);
    /** @type {[string, string, any[]][]} */
    const parts = [['last', tr('t.used-last.49defc', 'Used last', '最近使った'), last]];
    if (list.length > 8) parts.push(['usual', tr('t.often-used.b4b8d1', 'Often used', 'よく使う'), usualUnits(kind, list)]);
    if (kind === 'Currency') {
      const A = CURRENCY_AREAS, of = (codes) => list.filter((it) => codes.includes(it.name)).sort(byCode);
      parts.push(['asia', tr('t.asia-and-the-middle-east.ba09bc', 'Asia and the Middle East', 'アジア・中東'), of(A.asia)], ['europe', tr('t.europe.576347', 'Europe', 'ヨーロッパ'), of(A.europe)], ['south', tr('t.south-america.b1ffb4', 'South America', '南米'), of(A.south)],
        ['other', tr('t.other-currencies.1aba38', 'Other currencies', 'その他の通貨'), list.filter((it) => !A.asia.includes(it.name) && !A.europe.includes(it.name) && !A.south.includes(it.name)).sort(byCode)]);
    } else for (const c of Array.from(new Set(list.map((it) => (it._cat === 'Japanese Units' ? 'Japanese Units' : it._cat))))) parts.push([c, catName(c.split('/').pop()), list.filter((it) => it._cat === c)]);
    return parts.filter((p) => p[2].length);
  };
  /** The units that what is typed fits, those of the kind first, each with its kind or the country it was found by, when that is not plain @param {string} kind @param {string} typed @param {boolean} only @returns {[any, string][]} */
  const unitFind = (kind, typed, only) => {
    const q = plainText(typed), usual = [MY_CURRENCY].concat(COMMON_UNITS.Currency), found = [];
    if (!q && !typed.trim()) return [];
    for (const it of only ? convUnits(kind) : convUnits('').concat(FUEL_UNITS)) {
      const code = plainText(unitShort(it)), codes = [code, plainText(it.abbr), plainText(it.name)], names = [unitName(it), it._en, it.title].concat(it._ja ? it._ja.split(' ') : []).filter(Boolean);
      const whole = names.map(plainText), words = whole.concat(...names.map((n) => n.split(/[\s・（）()-]+/).map(plainText))).filter(Boolean), places = it.currency ? currencyPlaces().get(it.name) || [] : [];
      const begins = q && places.find((p) => plainText(p).startsWith(q)), has = q && places.find((p) => plainText(p).includes(q)), mine = unitKind(it) === kind, often = usual.includes(it.name);
      const rank = unitShort(it) === typed.trim() ? 0 : it.currency && currencySign(it.name) === typed.trim() ? 0.5 : !q ? -1 : codes.includes(q) ? 0.5 : words.includes(q) ? 1 : codes.some((c) => c.startsWith(q)) ? 2 : words.some((w) => w.startsWith(q)) ? 3 : begins ? 4
        : whole.some((w) => w.includes(q)) ? (often ? 3 : 5) : has || q && (plainText(unitMeasures(it)) === q || plainText(unitKindName(unitKind(it))) === q) ? 6 : -1; // (圧力: the units of pressure)
      if (rank >= 0) found.push({ it, rank: rank + (mine ? 0 : rank <= 1 ? 0.9 : 2.5), by: !mine ? unitMeasures(it) : rank === 4 ? begins : rank === 6 ? has || '' : '', at: often ? usual.indexOf(it.name) : 99 });
    }
    return found.sort((x, y) => x.rank - y.rank || x.at - y.at || unitShort(x.it).length - unitShort(y.it).length || x.it._i - y.it._i).slice(0, 60).map((f) => [f.it, f.by]);
  };
  /** Opens the screen; done gets what is tapped (Back: nothing) @param {{kind: string, now: string, only?: boolean}} o the kind, the one chosen now; only: no unit of another kind is found @param {(it: any) => void} done */
  function pickUnit(o, done) {
    const money = o.kind === 'Currency';
    const p = panel(money ? 'pick-currency' : 'pick-unit', money ? tr('t.choose-a-currency.be859f', 'Choose a currency', '通貨を選ぶ') : tr('t.choose-a-unit.57dcff', 'Choose a unit', '単位を選ぶ'), (p) => {
      const search = el('input', { class: 'search', type: 'search', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search',
        placeholder: money ? tr('t.search-country-name-or-code.2ad3fe', 'Search: country, name or code', '検索（国・通貨の名前・記号）') : tr('t.search-all-units-name-or.5b1cb5', 'Search all units: name or sign', '全部の単位から検索（名前・記号）') });
      const cats = el('div', { class: 'cats', role: 'group', 'aria-label': tr('t.go-to-a-part-of-the-list.d7f11e', 'Go to a part of the list', '一覧の場所へ移動') }), list = el('div', { class: 'cur-list' });
      p.body.append(el('div', { class: 'cur-head' }, search, cats), list);
      const row = ([it, by]) => { const on = it.name === p.o.now; return el('button', { class: 'cur-row' + (on ? ' on' : ''), 'data-code': it.name, 'aria-current': on ? 'true' : null, onclick: () => { vibrate(); p.choose(it); } },
        ...(it.currency ? [el('span', { class: 'cur-flag', 'aria-hidden': 'true', text: unitFlag(it) })] : []), el('b', { text: unitShort(it) }), el('span', { class: 'cur-name' }, unitName(it), by ? el('small', { text: by }) : null)); };
      p.render = () => {
        const typed = search.value.trim();
        list.textContent = '';
        if (typed) {
          const found = unitFind(p.o.kind, typed, !!p.o.only);
          cats.hidden = true;
          list.append(found.length ? el('div', { class: 'cur-rows' }, ...found.map(row)) : el('div', { class: 'count', role: 'status', text: tr('t.nothing-found-try-another.86b0c2', 'Nothing found. Try another word.', '見つかりません。別の言葉で検索してください。') }));
          return;
        }
        const parts = unitParts(p.o.kind), go = parts.filter(([id]) => id !== 'last' && id !== 'usual');
        cats.hidden = go.length < 2;
        cats.replaceChildren(...go.map(([id, name]) => el('button', { 'data-part': id, text: name, onclick: () => { const at = Array.from(list.children).find((x) => x instanceof HTMLElement && x.dataset.part === id); if (at) p.body.scrollTop += at.getBoundingClientRect().top - cats.getBoundingClientRect().bottom; } })));
        list.append(...parts.map(([id, name, its]) => el('section', { class: 'cur-part', 'data-part': id }, el('h2', { text: name }), el('div', { class: 'cur-rows' }, ...its.map((it) => row([it, '']))))));
      };
      search.addEventListener('input', () => { p.render(); p.body.scrollTop = 0; });
      search.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); const b = list.querySelector('.cur-row'); if (search.value.trim() && b instanceof HTMLElement) b.click(); }); // (the first found)
      p.search = search;
    });
    p.o = o; p.search.value = ''; p.render(); p.body.scrollTop = 0;
    p.choose = (it) => {
      store.persist('qalc.units.recent', [it.name].concat(lastUnits().filter((c) => c !== it.name)).slice(0, 30));
      closePanel(); done(it);
    };
  }
