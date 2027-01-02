  // ---------------------------------------------------------- catalogs
  const catalogs = {};
  // ((2.3.0, NG-856) a list asked for by two parts at once (the names offered and the converter) is read once: the second reading took the place of the one that the names offered are made
  // of, whose units then had no text, and typing stopped with an error until the app was started again. The reading under way is kept beside the lists, and is emptied with them)
  function loadCatalog(kind) {
    if (catalogs[kind]) return Promise.resolve(catalogs[kind]);
    const way = '?' + kind;
    if (!catalogs[way]) {
      const mine = catalogs[way] = readCatalog(kind).then((items) => { if (catalogs[way] === mine) { delete catalogs[way]; catalogs[kind] = items; } return items; }, (e) => { if (catalogs[way] === mine) delete catalogs[way]; throw e; }); // await-ok: kept only while this reading is the one under way
    }
    return catalogs[way];
  }
  // (UL-1) the units whose name in the engine's list is not read as that unit where it is typed: ch is the chain or the PS and gr the grain or the gram (spellings.ts, EITHER), and the inner names of
  // the atomic units are no names at all. Until 2.3.0 "Convert" and "Insert" of the list put these into the field. All units of the list are asked in tests/engine/listed-names.cjs
  const TYPED_AS = {
    ch: 'chain', gr: 'grain', sqdeg: 'deg²' /* (5 °² is the square of 5°) */, Ha_p_e: 'Ha/e_unit', Ha_p_bohr: 'Ha/bohr_unit', planck_p_Ha: 'planck_unit/Ha', planck_p_e_sqbohr: 'planck_unit/(e_unit·bohr_unit²)', bohr_Ha_p_planck: 'bohr_unit·Ha/planck_unit',
    planck_p_bohr: 'planck_unit/bohr_unit', Ha_p_e_bohr: 'Ha/(e_unit·bohr_unit)', electron_sqc: 'electron_unit·c²', electron_c: 'electron_unit·c', planck_p_electron_sqc: 'planck_unit/(electron_unit·c²)',
    e_planck_p_electron: 'e_unit·planck_unit/electron_unit'
  };
  // ((2.6.0, SCREENS 32, L35) what the functions do in the language of the page, and in Japanese the constants and categories the engine names in English: catalog-de.js …, read with the first
  // list (not at the start); without it the English stays)
  const ownLists = QalcCore.async.once(() => new Promise((res, rej) => {
    const f = 'catalog-' + LANG + '.js', put = () => { const q = (window.QCATALOG || {})[LANG]; if (!q) { rej(new Error(f)); return; } Object.assign(CATEGORY_JA, q.categories); res(q); };
    if ((window.QCATALOG || {})[LANG]) { put(); return; } // (there already)
    const sc = document.createElement('script'); sc.src = f; sc.onload = put;
    sc.onerror = () => { sc.remove(); rej(new Error(f)); }; document.head.append(sc);
  }));
  async function readCatalog(kind) {
    const r = await Bridge.send('catalog', { kind });
    if (!r.ok) throw new Error(r.error || 'catalog');
    const words = LANG !== 'en' && kind !== 'units' && await ownLists().catch(() => null) || { functions: {}, variables: {} };
    const hidden = HIDDEN_ITEMS[kind] || [];
    const items = r.items.filter((it) => hidden.indexOf(it.name) < 0);
    // ((2.2.0, D-053, the owner's phone of 12-15) the functions the engine hides but computes, shown all the same: libqalculate marks
    // only montecarlo hidden (<hidden>true</hidden> in functions.xml), so "monte" found nothing; the engine's catalog leaves the hidden
    // out (bridge/qalc-engine.cc, not changed). Its entry as the engine would give it (functions.xml of libqalculate 5.13.2)
    if (kind === 'functions') for (const it of SHOWN_HIDDEN) if (!items.some((x) => x.name === it.name)) items.push(Object.assign({}, it));
    // Japanese names: shown beside the English title and used by the search
    const names = !JA ? {} : kind === 'functions' ? Object.assign({}, FUNC_JA, FUNC_JA_MORE) : kind === 'variables' ? Object.assign({}, words.variables || {}, VAR_JA) : JA_NAMES;
    items.forEach((it, i) => { it._i = i; }); // the engine's order: the common units of a category come first
    if (kind === 'units') { addPrefixed(items); await addCurrencies(items); }
    for (const it of items) {
      it._cat = it.category || tr('t.other.6e6a6f', 'Other', 'その他');
      it._top = it._cat.split('/')[0];
      it.typed = (kind === 'units' && own(TYPED_AS, it.name)) || it.abbr || it.name; // (what is typed for a unit of the list)
      it._ja = own(names, it.name) || (kind === 'units' && own(names, it.abbr)) || (JA && it.made) || '';
      // the Japanese units have English titles and descriptions in the engine
      it._enName = it.title || ''; // (the engine's: under the description of an opened row and on its card)
      const jt = JA && kind === 'units' ? own(JA_UNIT_TEXT, it.name) : undefined;
      if (jt) { it.title = jt[0]; it.description = jt[1]; }
      // ((2.3.0, NG-623) the usual units by their names in the language of the page (km Kilomètre); the search still finds the English)
      const enText = it.description || ''; // (found by the English too)
      const mine = kind === 'functions' && own(words.functions, it.name); if (mine) it.description = QC.inFormat(LANG, mine, enText);
      const nt = !JA && kind === 'units' ? own(UNIT_NAMES, it.name) || own(UNIT_NAMES, it.abbr) || it.made : undefined, en = it.title;
      if (nt) it.title = nt;
      const ja = JA ? it._ja + ' ' + it._cat.split('/').map((c) => own(CATEGORY_JA, c) || '').join(' ')
        : it._cat.split('/').map((c) => own(CATEGORIES, c) || '').join(' ');
      if (nt) it._en = en; // (the row shows both, as for the functions: the name in the language of the page first, the engine's after it)
      it._own = nt || localName(kind, it); // ((2.3.0) found by the name shown)
      it._q = ''; it._words = [it.name, it.abbr, it.display, it.title, nt ? en : '', it.description, enText, it._cat, ja, it._own].join(' '); // (_q: made alike when a search first looks at it)
    }
    items.sort((a, b) => (a.title || a.name).localeCompare(b.title || b.name));
    return items;
  }
  // (1.16.2) The money of the region in the list of units, also when the engine keeps it out: the engine hides the
  // currencies that only the second source of rates has (the New Taiwan dollar, the pesos of Argentina, Chile and
  // Colombia…), though it converts them. Without it a phone in Taiwan opened the converter on EUR → USD, with no TWD to
  // choose (the converter, the list of units and its search). A currency the engine cannot convert stays out.
  // ((2.3.1, D-180, the owner's request of 12-25) those of South America, Asia and Europe on every phone. The engine converts each of these with the rates it comes with
  // (tests/engine/listed-units-231.cjs), so that it is not asked for them; it has none for Bhutan (BTN). Left out: the pounds that are the British one under another code
  // (FKP, GIP, GGP), and the lev and the kuna, which the euro has replaced)
  const CURRENCY_TITLES = {
    ARS: 'Argentine Peso', BOB: 'Bolivian Boliviano', CLP: 'Chilean Peso', COP: 'Colombian Peso', GYD: 'Guyanese Dollar', PEN: 'Peruvian Sol',
    PYG: 'Paraguayan Guarani', SRD: 'Surinamese Dollar', UYU: 'Uruguayan Peso', VES: 'Venezuelan Bolívar', AED: 'United Arab Emirates Dirham', AFN: 'Afghan Afghani',
    AMD: 'Armenian Dram', AZN: 'Azerbaijani Manat', BDT: 'Bangladeshi Taka', BHD: 'Bahraini Dinar', BND: 'Brunei Dollar', GEL: 'Georgian Lari',
    IQD: 'Iraqi Dinar', IRR: 'Iranian Rial', JOD: 'Jordanian Dinar', KGS: 'Kyrgyz Som', KHR: 'Cambodian Riel', KPW: 'North Korean Won',
    KWD: 'Kuwaiti Dinar', KZT: 'Kazakhstani Tenge', LAK: 'Laotian Kip', LBP: 'Lebanese Pound', LKR: 'Sri Lankan Rupee', MMK: 'Myanmar Kyat',
    MNT: 'Mongolian Tugrik', MOP: 'Macanese Pataca', MVR: 'Maldivian Rufiyaa', NPR: 'Nepalese Rupee', OMR: 'Omani Rial', PKR: 'Pakistani Rupee',
    QAR: 'Qatari Riyal', SAR: 'Saudi Riyal', SYP: 'Syrian Pound', TJS: 'Tajikistani Somoni', TMT: 'Turkmenistani Manat', TWD: 'New Taiwan Dollar',
    UZS: 'Uzbekistani Som', VND: 'Vietnamese Dong', YER: 'Yemeni Rial', ALL: 'Albanian Lek', BAM: 'Bosnian Convertible Mark', BYN: 'Belarusian Ruble',
    MDL: 'Moldovan Leu', MKD: 'Macedonian Denar', RSD: 'Serbian Dinar', RUB: 'Russian Ruble', UAH: 'Ukrainian Hryvnia',
    // (Africa, North and Central America, the Caribbean and Oceania: the owner's request of 12-27. Not here, for the rates have none: BTN, SHP, SSP, WST, XCG, ZWG)
    AOA: 'Angolan Kwanza', AWG: 'Aruban Florin', BBD: 'Barbadian Dollar', BIF: 'Burundian Franc', BMD: 'Bermudian Dollar', BSD: 'Bahamian Dollar', BWP: 'Botswanan Pula',
    BZD: 'Belize Dollar', CDF: 'Congolese Franc', CRC: 'Costa Rican Colón', CUP: 'Cuban Peso', CVE: 'Cape Verdean Escudo', DJF: 'Djiboutian Franc', DOP: 'Dominican Peso',
    DZD: 'Algerian Dinar', EGP: 'Egyptian Pound', ERN: 'Eritrean Nakfa', ETB: 'Ethiopian Birr', FJD: 'Fijian Dollar', FKP: 'Falkland Islands Pound', GHS: 'Ghanaian Cedi',
    GIP: 'Gibraltar Pound', GMD: 'Gambian Dalasi', GNF: 'Guinean Franc', GTQ: 'Guatemalan Quetzal', HNL: 'Honduran Lempira', HTG: 'Haitian Gourde', JMD: 'Jamaican Dollar',
    KES: 'Kenyan Shilling', KMF: 'Comorian Franc', KYD: 'Cayman Islands Dollar', LRD: 'Liberian Dollar', LSL: 'Lesotho Loti', LYD: 'Libyan Dinar', MAD: 'Moroccan Dirham',
    MGA: 'Malagasy Ariary', MRU: 'Mauritanian Ouguiya', MUR: 'Mauritian Rupee', MWK: 'Malawian Kwacha', MZN: 'Mozambican Metical', NAD: 'Namibian Dollar', NGN: 'Nigerian Naira',
    NIO: 'Nicaraguan Córdoba', PAB: 'Panamanian Balboa', PGK: 'Papua New Guinean Kina', RWF: 'Rwandan Franc', SBD: 'Solomon Islands Dollar', SCR: 'Seychellois Rupee', SDG: 'Sudanese Pound',
    SLE: 'Sierra Leonean Leone', SOS: 'Somali Shilling', STN: 'São Tomé and Príncipe Dobra', SZL: 'Eswatini Lilangeni', TND: 'Tunisian Dinar', TOP: 'Tongan Paʻanga',
    TTD: 'Trinidad and Tobago Dollar', TZS: 'Tanzanian Shilling', UGX: 'Ugandan Shilling', VUV: 'Vanuatu Vatu', XAF: 'Central African CFA Franc', XCD: 'East Caribbean Dollar',
    XOF: 'West African CFA Franc', XPF: 'CFP Franc', ZMW: 'Zambian Kwacha'
  };
  // ((2.3.1, D-180, the owner's request of 12-25: units easy to find) everyday units that the engine reads (hPa, mg, kW, mA) but does not list, so that nobody could choose them: each with the
  // name of its unit and of its prefix, in the language of the page. All of them converted by tests/engine/listed-units-231.cjs
  const PREFIXED = 'mg μg kL μL ms μs ns kHz MHz GHz hPa kPa MPa mbar kN mN MJ GJ kW MW GW mW keV MeV GeV mA μA kA mV kV kohm Mohm μF nF pF mH μH mSv μSv kBq MBq mGy mmol mT μT'.split(' ');
  const PREFIX_EN = { p: 'Pico', n: 'Nano', μ: 'Micro', m: 'Milli', h: 'Hecto', k: 'Kilo', M: 'Mega', G: 'Giga' }, PREFIX_OWN = JA ? { p: 'ピコ', n: 'ナノ', μ: 'マイクロ', m: 'ミリ', h: 'ヘクト', k: 'キロ', M: 'メガ', G: 'ギガ' } : I18N.prefixes || {};
  function addPrefixed(items) {
    PREFIXED.forEach((t, k) => {
      const p = t[0], b = items.find((it) => it.abbr === t.slice(1));
      if (!b || items.some((it) => it.abbr === t)) return;
      const base = JA ? (own(JA_NAMES, b.name) || '').split(' ')[0] : own(UNIT_NAMES, b.name) || '';
      items.push(Object.assign({}, b, { name: t, abbr: t, display: p + b.display, title: PREFIX_EN[p] + b.title.toLowerCase(), made: base && PREFIX_OWN[p] ? PREFIX_OWN[p] + base.toLowerCase() : '', _i: b._i + (k + 1) / 100 }));
    });
  }
  async function addCurrencies(items) {
    const mine = regionCurrency(), has = (c) => items.some((it) => it.name === c || it.abbr === c), first = items.length;
    const put = (c) => items.push({ name: c, abbr: c, display: c, title: own(CURRENCY_TITLES, c) || '', category: 'Currency', description: '', currency: true, local: false,
      composite: false, insert: true, _i: c === mine ? -1 : first + items.length });
    for (const c of Object.keys(CURRENCY_TITLES)) if (!has(c)) put(c);
    if (/^[A-Z]{3}$/.test(mine) && !has(mine) && (await fxRateText(mine, mine === 'USD' ? 'EUR' : 'USD'))) put(mine);
  }
  const CATALOG_TITLE = { functions: tr('t.functions.2b961d', 'Functions', '関数の一覧'), units: tr('t.units-and-currencies.561e69', 'Units and currencies', '単位・通貨の一覧'), variables: tr('t.variables-and-constants.1f644d', 'Variables and constants', '変数・定数の一覧') };
  // titles and descriptions of the traditional Japanese units in Japanese (the engine has them in English)
  const JA_UNIT_TEXT = {
    '坪': ['坪（つぼ・tsubo）', '面積。1 坪 = 1 間 × 1 間 = 400/121 m²（約 3.3058 m²）'],
    '反': ['反（たん）', '面積。1 反 = 300 坪（約 991.74 m²）'],
    '寸': ['寸（すん）', '長さ。1 寸 = 1/10 尺（約 3.0303 cm）'],
    '尺': ['尺（しゃく）', '長さ。1 尺 = 10/33 m（約 30.303 cm）'],
    '間': ['間（けん）', '長さ。1 間 = 6 尺（約 1.8182 m）'],
    '里': ['里（り）', '長さ。1 里 = 36 町 = 2160 間（約 3.9273 km）'],
    '合': ['合（ごう）', '体積。1 合 = 1/10 升（約 180.39 mL）'],
    '升': ['升（しょう）', '体積。1 升 = 2401/1331 L（約 1.8039 L）'],
    '匁': ['匁（もんめ）', '質量。1 匁 = 3.75 g'],
    '貫': ['貫（かん）', '質量。1 貫 = 1000 匁 = 3.75 kg']
  };
  // not available in this build (no gnuplot, no files or commands from expressions)
  const HIDDEN_ITEMS = { functions: ['plot', 'command', 'load', 'export'], variables: ['uptime'], units: ['pouce'] }; // (pouce: the word is the inch of 25.4 mm (spellings.ts); the engine's by that name is the old one of 27.07 mm, 1/12 pied_du_roi)
  const SHOWN_HIDDEN = [{ name: 'montecarlo', title: 'Monte Carlo Integration', category: 'Calculus', description: '',
    syntax: 'montecarlo(Function, Lower limit, Upper limit, Number of samples, [Variable of integration=undefined])', local: false }];
  const CATEGORY_JA = {
    'Plane Angle': '角度（平面角）', 'Electric Current': '電流', 'Electric Charge': '電気量', 'Substance Concentration': '濃度', 'Catalytic Activity': '触媒活性', 'Luminous Intensity': '光度', 'Luminance': '輝度', 'Luminous Flux': '光束',
    'Illuminance': '照度', 'Cooking': '料理の計量', 'Imperial Capacity': '英国の容量', 'U.S. Capacity': '米国の容量', 'Magnetic Field Strength': '磁界の強さ', 'Power': '仕事率・電力', 'Absorbed Dose': '吸収線量', 'Dose Equivalent': '線量当量',
    'Exposure': '照射線量', 'Absorbed Dose Rate': '吸収線量率', 'Angular Velocity': '角速度・回転数', 'Electric Potential': '電圧', 'Capacitance': '静電容量', 'Electric Resistance': '電気抵抗', 'Electric Conductance': 'コンダクタンス', 'Electric Field Strength': '電界の強さ',
    'Radiant Intensity': '放射強度', 'Irradiance': '放射照度', 'Magnetic Flux': '磁束', 'Magnetic Flux Density': '磁束密度', 'Inductance': 'インダクタンス',
    'Currency': '通貨', 'Length': '長さ', 'Area': '面積', 'Volume': '体積', 'Mass': '質量', 'Time': '時間',
    'Speed': '速さ', 'Velocity': '速さ', 'Temperature': '温度', 'Energy': 'エネルギー', 'Pressure': '圧力', 'Force': '力',
    'Information': '情報量', 'Angle': '角度', 'Acceleration': '加速度', 'Density': '密度', 'Electricity': '電気',
    'Magnetism': '磁気', 'Light': '光', 'Radioactivity': '放射線', 'Ratio': '比', 'Frequency': '周波数',
    'Fuel Consumption': '燃費', 'Fuel Economy': '燃費', 'Mechanics': '力学', 'Thermodynamics': '熱力学',
    'Algebra': '代数', 'Calculus': '微積分', 'Combinatorics': '組合せ', 'Complex Numbers': '複素数',
    'Date & Time': '日付・時刻', 'Economics': '経済', 'Exponents & Logarithms': '指数・対数', 'Geometry': '幾何',
    'Logical': '論理', 'Matrices & Vectors': '行列・ベクトル', 'Miscellaneous': 'その他', 'Number Theory': '数論',
    'Statistics': '統計', 'Trigonometry': '三角関数', 'Special Functions': '特殊関数', 'Step Functions': 'ステップ関数',
    'Utilities': 'ユーティリティ', 'Unit Conversion': '単位変換', 'Data Sets': 'データセット', 'Physics': '物理',
    'Constants': '定数', 'Large Numbers': '大きな数', 'Small Numbers': '小さな数', 'Unknowns': '未知数',
    'User variables': 'ユーザー定義', 'User functions': 'ユーザー定義', 'Temporary': '一時的',
    'Japanese Units': '日本の単位', 'Typography': '活字', 'Substance': '物質量', 'Basic Constants': '基本の定数',
    'Physical Constants': '物理定数', 'Special Numbers': '特別な数', 'Traditional Numbers': '昔からの数え方'
  };
  // the categories in the other languages (categories in i18n-es.js …): shown in the lists and found by the search
  const CATEGORIES = I18N.categories || {}, UNIT_NAMES = I18N.units || {}, FUNC_NAMES = I18N.functions || {}; // (functions: 2.3.0, those without a hint of their arguments)
  // a category of the engine in the language of the user interface (English when there is no name for it)
  const catName = (c) => (JA ? own(CATEGORY_JA, c) : own(CATEGORIES, c)) || c;
  // Japanese names of units and currencies, by the engine's name or abbreviation of the unit:
  // the first word is shown beside the English title, all words are found by the search
  const JA_NAMES = {
    JPY: '円 日本円 エン', USD: 'ドル 米ドル アメリカドル', EUR: 'ユーロ', GBP: 'ポンド 英ポンド イギリス', CNY: '元 人民元 中国',
    KRW: 'ウォン 韓国ウォン 韓国', TWD: '台湾ドル 新台湾ドル 台湾元', HKD: '香港ドル', AUD: '豪ドル オーストラリアドル', CAD: 'カナダドル',
    CHF: 'スイスフラン', BTC: 'ビットコイン', PEN: 'ペルー・ソル ソル', BRL: 'ブラジル・レアル レアル', INR: 'インド・ルピー ルピー',
    THB: 'タイ・バーツ バーツ', VND: 'ベトナム・ドン ドン', PHP: 'フィリピン・ペソ ペソ', MXN: 'メキシコ・ペソ ペソ', SGD: 'シンガポールドル',
    NZD: 'ニュージーランドドル', RUB: 'ロシア・ルーブル ルーブル', IDR: 'インドネシア・ルピア ルピア', MYR: 'マレーシア・リンギット リンギット',
    SEK: 'スウェーデン・クローナ クローナ', NOK: 'ノルウェー・クローネ クローネ', DKK: 'デンマーク・クローネ クローネ', CZK: 'チェコ・コルナ コルナ',
    PLN: 'ポーランド・ズロチ ズロチ', HUF: 'ハンガリー・フォリント フォリント', TRY: 'トルコ・リラ リラ', ILS: 'イスラエル・シェケル シェケル', ZAR: '南アフリカ・ランド ランド',
    ARS: 'アルゼンチン・ペソ ペソ', BOB: 'ボリビアーノ ボリビア', CLP: 'チリ・ペソ ペソ', COP: 'コロンビア・ペソ ペソ', GYD: 'ガイアナ・ドル', PYG: 'グアラニー パラグアイ',
    SRD: 'スリナム・ドル', UYU: 'ウルグアイ・ペソ ペソ', VES: 'ベネズエラ・ボリバル ボリバル', AED: 'ディルハム アラブ首長国連邦 UAE ドバイ', AFN: 'アフガニ アフガニスタン', AMD: 'アルメニア・ドラム ドラム',
    AZN: 'アゼルバイジャン・マナト マナト', BDT: 'タカ バングラデシュ', BHD: 'バーレーン・ディナール ディナール', BND: 'ブルネイ・ドル', GEL: 'ラリ ジョージア グルジア', IQD: 'イラク・ディナール ディナール',
    IRR: 'イラン・リアル リアル', JOD: 'ヨルダン・ディナール ディナール', KGS: 'キルギス・ソム ソム', KHR: 'リエル カンボジア', KPW: '北朝鮮ウォン', KWD: 'クウェート・ディナール ディナール',
    KZT: 'テンゲ カザフスタン', LAK: 'キープ ラオス', LBP: 'レバノン・ポンド ポンド', LKR: 'スリランカ・ルピー ルピー', MMK: 'チャット ミャンマー', MNT: 'トゥグルグ トグログ モンゴル',
    MOP: 'パタカ マカオ', MVR: 'ルフィヤ モルディブ', NPR: 'ネパール・ルピー ルピー', OMR: 'オマーン・リアル リアル', PKR: 'パキスタン・ルピー ルピー', QAR: 'カタール・リヤル リヤル リアル',
    SAR: 'サウジアラビア・リヤル リヤル リアル', SYP: 'シリア・ポンド ポンド', TJS: 'ソモニ タジキスタン', TMT: 'トルクメニスタン・マナト マナト', UZS: 'ウズベキスタン・スム スム', YER: 'イエメン・リアル リアル',
    AOA: 'アンゴラ・クワンザ クワンザ', AWG: 'アルバ・フロリン フロリン', BBD: 'バルバドス・ドル', BIF: 'ブルンジ・フラン フラン', BMD: 'バミューダ・ドル', BSD: 'バハマ・ドル', BWP: 'ボツワナ・プラ プラ', BZD: 'ベリーズ・ドル', CDF: 'コンゴ・フラン フラン',
    CRC: 'コスタリカ・コロン コロン', CUP: 'キューバ・ペソ ペソ', CVE: 'カーボベルデ・エスクード エスクード', DJF: 'ジブチ・フラン フラン', DOP: 'ドミニカ・ペソ ペソ', DZD: 'アルジェリア・ディナール ディナール', EGP: 'エジプト・ポンド ポンド', ERN: 'エリトリア・ナクファ ナクファ',
    ETB: 'エチオピア・ブル ブル', FJD: 'フィジー・ドル', FKP: 'フォークランド諸島ポンド ポンド', GHS: 'ガーナ・セディ セディ', GIP: 'ジブラルタル・ポンド ポンド', GMD: 'ガンビア・ダラシ ダラシ', GNF: 'ギニア・フラン フラン', GTQ: 'グアテマラ・ケツァル ケツァル',
    HNL: 'ホンジュラス・レンピラ レンピラ', HTG: 'ハイチ・グールド グールド', JMD: 'ジャマイカ・ドル', KES: 'ケニア・シリング シリング', KMF: 'コモロ・フラン フラン', KYD: 'ケイマン諸島ドル', LRD: 'リベリア・ドル', LSL: 'レソト・ロティ ロティ', LYD: 'リビア・ディナール ディナール',
    MAD: 'モロッコ・ディルハム ディルハム', MGA: 'マダガスカル・アリアリ アリアリ', MRU: 'モーリタニア・ウギア ウギア', MUR: 'モーリシャス・ルピー ルピー', MWK: 'マラウイ・クワチャ クワチャ', MZN: 'モザンビーク・メティカル メティカル', NAD: 'ナミビア・ドル', NGN: 'ナイジェリア・ナイラ ナイラ',
    NIO: 'ニカラグア・コルドバ コルドバ', PAB: 'パナマ・バルボア バルボア', PGK: 'パプアニューギニア・キナ キナ', RWF: 'ルワンダ・フラン フラン', SBD: 'ソロモン諸島ドル', SCR: 'セーシェル・ルピー ルピー', SDG: 'スーダン・ポンド ポンド', SLE: 'シエラレオネ・レオン レオン',
    SOS: 'ソマリア・シリング シリング', STN: 'サントメ・プリンシペ・ドブラ ドブラ', SZL: 'エスワティニ・リランゲニ リランゲニ スワジランド', TND: 'チュニジア・ディナール ディナール', TOP: 'トンガ・パアンガ パアンガ', TTD: 'トリニダード・トバゴ・ドル', TZS: 'タンザニア・シリング シリング',
    UGX: 'ウガンダ・シリング シリング', VUV: 'バヌアツ・バツ バツ', XAF: '中央アフリカCFAフラン CFAフラン セーファーフラン', XCD: '東カリブ・ドル', XOF: '西アフリカCFAフラン CFAフラン セーファーフラン', XPF: 'CFPフラン 太平洋フラン', ZMW: 'ザンビア・クワチャ クワチャ',
    ALL: 'レク アルバニア', BAM: '兌換マルク ボスニア・ヘルツェゴビナ ボスニア', BYN: 'ベラルーシ・ルーブル ルーブル', MDL: 'モルドバ・レウ レウ', MKD: 'デナル 北マケドニア マケドニア', RSD: 'セルビア・ディナール ディナール',
    UAH: 'フリヴニャ ウクライナ',
    m: 'メートル', km_c: 'キロメートル', cm_c: 'センチメートル', mm_c: 'ミリメートル', um_c: 'マイクロメートル', nm_c: 'ナノメートル',
    in: 'インチ', ft: 'フィート', yd: 'ヤード', mi: 'マイル', nmi: '海里', au: '天文単位', ly: '光年', pc: 'パーセク',
    sqm: '平方メートル 平米 へいべい', sqkm: '平方キロメートル', a: 'アール', ha: 'ヘクタール', acre: 'エーカー', sqft: '平方フィート',
    cum: '立方メートル', L: 'リットル', ml_c: 'ミリリットル', dl_c: 'デシリットル', cucm: '立方センチメートル cc', gal: 'ガロン',
    cup: 'カップ', tsp: '小さじ', tbsp: '大さじ', bbl: 'バレル',
    g: 'グラム', kg_c: 'キログラム', t: 'トン', lb: 'ポンド', oz: 'オンス', carat: 'カラット',
    s: '秒', min: '分', h: '時間', d: '日', week: '週', month: '月', year: '年',
    m_p_s: 'メートル毎秒 秒速', km_p_h: 'キロメートル毎時 時速', mph: 'マイル毎時', knot: 'ノット',
    oC: '摂氏 セルシウス度', oF: '華氏', K: 'ケルビン',
    J: 'ジュール', kJ_c: 'キロジュール', cal: 'カロリー', kcal_c: 'キロカロリー', W_h: 'ワット時', kW_h: 'キロワット時', eV: '電子ボルト',
    W: 'ワット', hp: '馬力', N: 'ニュートン', Pa: 'パスカル', bar: 'バール', atm: '気圧', mmHg: '水銀柱ミリメートル',
    V: 'ボルト', A: 'アンペア', ohm: 'オーム', F: 'ファラド', C: 'クーロン', Hz: 'ヘルツ', T: 'テスラ',
    bit: 'ビット', B: 'バイト', kbyte_c: 'キロバイト', Mbyte_c: 'メガバイト', Gbyte_c: 'ギガバイト', Tbyte_c: 'テラバイト',
    rad: 'ラジアン', deg: '度', gra: 'グラード', rpm: '回転毎分', lx: 'ルクス', lm: 'ルーメン', cd: 'カンデラ', mol: 'モル',
    Bq: 'ベクレル', Sv: 'シーベルト', Gy: 'グレイ', dB: 'デシベル', km_p_l: 'キロメートル毎リットル 燃費', pt: 'ポイント',
    // (1.16.0, the review of 11-24, T6: the units of the converter that were shown with their English names)
    dm_c: 'デシメートル', micron: 'ミクロン', 'Å': 'オングストローム', US_in: '米国測量インチ', hand: 'ハンド', US_ft: '米国測量フィート', li: 'リンク',
    rd: 'ロッド', fathom: 'ファゾム 尋', ch: 'チェーン', fur: 'ハロン ファーロング', US_mi: '米国測量マイル', thou: 'ミル（1/1000インチ）', light_second: '光秒',
    light_minute: '光分', light_hour: '光時',
    hg_c: 'ヘクトグラム', gr: 'グレーン', pwt: 'ペニーウェイト', oz_t: 'トロイオンス', lb_t: 'トロイポンド', dr: 'ドラム', cwt: 'ショートハンドレッドウェイト',
    l_cwt: 'ロングハンドレッドウェイト', s_ton: 'ショートトン 米トン', l_ton: 'ロングトン 英トン', stone: 'ストーン', u: '統一原子質量単位', Da: 'ダルトン',
    kDa_c: 'キロダルトン', slug: 'スラグ',
    cl_c: 'センチリットル', cuin: '立方インチ', UK_fl_oz: '英液量オンス', UK_gi: '英ジル', UK_pt: '英パイント', UK_qt: '英クォート', UK_gal: '英ガロン',
    UK_bu: '英ブッシェル', fl_oz: '米液量オンス', gi: '米ジル', liq_pt: '米液量パイント', liq_qt: '米液量クォート', dry_pt: '米乾量パイント', dry_qt: '米乾量クォート',
    pk: '米ペック', bu: '米ブッシェル', acre_ft: 'エーカーフィート', US_teaspoon: '米小さじ', US_tablespoon: '米大さじ', cup_US: '米カップ',
    decare: 'デカール（10アール）', rood: 'ルード', sqin: '平方インチ', sqmi: '平方マイル', oR: 'ランキン度',
    mpg: 'マイル毎ガロン', nautical_mile_p_h: '海里毎時', min_p_km: 'ペース（1kmあたりの分）', min_p_mile: 'ペース（1マイルあたりの分）', fortnight: '2週間',
    RON: 'ルーマニア・レウ', ISK: 'アイスランド・クローナ', eurocent: 'ユーロセント', US_cent: 'セント（米ドル）',
    cal_IT: '国際カロリー', Calorie: '大カロリー（キロカロリー）', gTNT: 'TNT火薬グラム', tTNT: 'TNT火薬トン', Btu: '英熱量単位', therm: 'サーム', erg: 'エルグ',
    ft_lbf: 'フィート重量ポンド', PS: '仏馬力', dBm: 'ミリワット基準のデシベル', dBW: 'ワット基準のデシベル',
    arcmin: '分（角度）', arcsec: '秒（角度）', turn: '回転', tex_point: 'TeXポイント', pica: 'パイカ', twip: 'トゥイップ', ata_point: 'アメリカンポイント',
    cd_p_sqm: 'カンデラ毎平方メートル 輝度', fc: 'フートカンデラ', W_p_sr: 'ワット毎ステラジアン', W_p_sqm: 'ワット毎平方メートル',
    A_p_m: 'アンペア毎メートル', Oe: 'エルステッド', Wb: 'ウェーバ', Mx: 'マクスウェル', gauss: 'ガウス',
    nibble: 'ニブル', word: 'ワード（16ビット）', Pbyte_c: 'ペタバイト', Ebyte_c: 'エクサバイト', Kibyte_c: 'キビバイト', Mibyte_c: 'メビバイト',
    Gibyte_c: 'ギビバイト', Tibyte_c: 'テビバイト', kbit_c: 'キロビット', Mbit_c: 'メガビット', Gbit_c: 'ギガビット', Tbit_c: 'テラビット', Pbit_c: 'ペタビット',
    Kibit_c: 'キビビット', Mibit_c: 'メビビット', Gibit_c: 'ギビビット',
    S: 'ジーメンス', V_p_m: 'ボルト毎メートル', N_p_C: 'ニュートン毎クーロン', H: 'ヘンリー',
    mol_p_cum: 'モル毎立方メートル', mol_p_cudm: 'モル毎立方デシメートル', kat: 'カタール', mol_p_L: 'モル毎リットル', molar: 'モーラー（mol/L）',
    Ci: 'キュリー', rem_radioactivity: 'レム', mrem_c: 'ミリレム', C_p_kg: 'クーロン毎キログラム', R: 'レントゲン', Gy_p_s: 'グレイ毎秒', mrem_p_h: 'ミリレム毎時',
    dyn: 'ダイン', lbf: '重量ポンド', ozf: '重量オンス', pond: '重量グラム', kpond_c: '重量キログラム', kpond_p_sqcm: '重量キログラム毎平方センチメートル',
    psi: '重量ポンド毎平方インチ', ksi: '重量キロポンド毎平方インチ', Torr: 'トル', inHg: '水銀柱インチ', mTorr_c: 'ミリトル', mWC: '水柱メートル',
    mmWC_c: '水柱ミリメートル', cmWC_c: '水柱センチメートル', inWC: '水柱インチ', bel: 'ベル'
  };
  // functions and variables (constants): the first word is shown, all words are found by the search
  // ((2.3.0, docs/function-names-230, D-165 ③) the names of the functions that had only the engine's English one. Apart from FUNC_JA, whose keys are also the words that
  // a pasted note takes for mathematics (notePasteRead): time, title, message and select are words of a pay slip or a memo
  const FUNC_JA_MORE = {
    slice: 'ベクトルの一部を取り出す', combine: 'ベクトルをつなぐ', matrix2vector: '行列をベクトルに変換', replacePart: '行列の一部を置き換える', elements: '行列・ベクトルの要素の個数 要素数', flip: '順序を逆にする 反転',
    circshift: '巡回シフト', intersect: '共通部分（積集合）', setdiff: '差集合', isMember: '要素に含まれるかどうか', isSubset: '部分集合かどうか', union: '和集合', multifactorial: '多重階乗', lxor: '論理の排他的論理和',
    bitset: 'ビットを設定', bitget: 'ビットを取り出す', setbits: '複数のビットを設定', bitrot: 'ビットの回転（循環シフト）', popCount: '1のビットの個数', integerDigits: '整数の各桁', digitGet: '指定した桁の数字を取り出す',
    digitSet: '指定した桁の数字を変える', punit: '多項式の単元部（符号）', primpart: '多項式の原始部分', pcontent: '多項式の内容（係数の最大公約数） 容量', lcoeff: '最高次の係数', tcoeff: '最低次の係数', ldegree: '多項式の最低次数',
    lowerEndpoint: '区間の下端', upperEndpoint: '区間の上端', midpoint: '区間の中点', errorPart: '不確かさの大きさを取り出す', allroots: 'n乗根をすべて求める', powertower: 'テトレーション（べき乗の塔）',
    cis: 'cis関数（複素数の指数関数）', radtodef: 'ラジアンを今の角度の単位に変換', deftorad: '今の角度の単位をラジアンに変換', airy: 'エアリー関数', bessely: 'ベッセル関数（第2種）', erfi: '虚誤差関数', erfinv: '逆誤差関数',
    randpoisson: '乱数（ポアソン分布）', randuniform: '乱数（一様分布）', randexp: '乱数（指数分布）', randrayleigh: '乱数（レイリー分布）', datetime: '日付と時刻を作る', timevalue: '日時の時刻の部分（時間の数）',
    yearfrac: '2つの日付の間の年数', time: '今の時刻', ymd: '2つの日付の差（年・月・日）', nextlunarphase: '次にその月の位相になる日時', addTime: '時間を加える', bijective: 'A〜Z の 26 進数（全単射記数法）', bcd: '二進化十進数（BCD）',
    float: '浮動小数点数として読む（IEEE754）', floatBits: '浮動小数点数のビット列（IEEE754）', floatParts: '浮動小数点数の符号・指数・仮数（IEEE754）', floatValue: '浮動小数点数で表せる一番近い値（IEEE754）',
    floatError: '浮動小数点数にしたときの誤差（IEEE754）', qFormat: '固定小数点数の変換（Q形式）', qError: '固定小数点数にしたときの誤差（Q形式）', string: '文字列に変換', characters: '1文字ずつのベクトルに分ける', replace: '式の中の値を置き換える',
    process: 'ベクトルの各要素に式を当てはめる', processm: '行列の各要素に式を当てはめる', csum: '要素を順に集計（式を指定）', function: '式に値を入れて計算', select: '条件に合う要素を選ぶ', find: '条件に合う要素の位置', title: '関数・単位・変数の名称',
    isNumber: '数かどうか', isReal: '実数かどうか', isRational: '有理数かどうか', isInteger: '整数かどうか', representsNumber: '数を表す式かどうか', representsReal: '実数を表す式かどうか',
    representsRational: '有理数を表す式かどうか', representsInteger: '整数を表す式かどうか', error: 'エラーを表示', warning: '警告を表示', message: 'メッセージを表示', foreach: '要素ごとの繰り返し', while: '条件が成り立つ間の繰り返し',
    register: 'RPNスタックの値を取り出す', stack: 'RPNスタック全体のベクトル', Li: '多重対数関数（ポリログ） ポリログ', Shi: '双曲線正弦積分', Chi: '双曲線余弦積分', betainc: '正則化された不完全ベータ関数',
    betaincinv: '正則化された不完全ベータ関数の逆関数', latex: 'LaTeXの式を読む', setxor: '対称差（集合）', hyperfactorial: '超階乗（ハイパー階乗）', superfactorial: '上階乗（スーパー階乗）', multiples: '範囲内の倍数',
    digitalRoot: '数字根', subtract: '引き算', kronecker: 'クロネッカーのデルタ', logit: 'ロジット変換', probit: 'プロビット関数', sigmoid: 'シグモイド関数', ramp: 'ランプ関数', rectangular: '矩形関数',
    triangular: '三角形関数（三角パルス）', sqrtpi: 'x×πの平方根', sech: '双曲線正割', csch: '双曲線余割', coth: '双曲線余接', arcsec: '逆正割', arccsc: '逆余割', arccot: '逆余接', arsech: '逆双曲線正割',
    arcsch: '逆双曲線余割', arcoth: '逆双曲線余接', raid: 'RAIDの使える容量', ramlatency: 'メモリー（RAM）の遅延時間', dof: '被写界深度', awg: '電線の断面積（AWG番号から）', awgd: '電線の直径（AWG番号から）',
    drillbit: 'ドリルの番手と直径（米国の規格）', decile: '十分位数', iqr: '四分位範囲', trimmean: 'トリム平均（刈り込み平均） 調整平均', winsormean: 'ウィンザー化平均', weighmean: '加重平均', meandev: '平均偏差（平均絶対偏差）',
    poolvar: '合併分散（プールした分散）', quadraticfit: '2次関数の当てはめ（回帰）', cubicfit: '3次関数の当てはめ（回帰）', ttest: 't検定のt値（対応なし）', pttest: 't検定のt値（対応あり）', expondist: '指数分布',
    expinv: '指数分布の逆累積分布関数', logistic: 'ロジスティック分布', normdistinv: '正規分布の逆累積分布関数', pareto: 'パレート分布', rayleigh: 'レイリー分布', rayleightail: 'レイリー分布の裾（下限を指定）', gammadist: 'ガンマ分布',
    chisqdistinv: 'カイ二乗分布の逆累積分布関数', weibulldist: 'ワイブル分布', wblinv: 'ワイブル分布の逆累積分布関数', betadist: 'ベータ分布', tdistinv: 't分布の逆累積分布関数', fdist: 'F分布', fdistinv: 'F分布の逆累積分布関数',
    cauchydist: 'コーシー分布', linearfunction: '2点を通る直線の式', triangle_perimeter: '三角形の周の長さ', cylinder_sa: '円柱の表面積', cone_sa: '円錐の表面積', square_perimeter: '正方形の周の長さ',
    cube_sa: '立方体の表面積', rect_perimeter: '長方形の周の長さ', rectprism: '直方体の体積', rectprism_sa: '直方体の表面積', triangleprism: '三角柱の体積', tetrahedron: '正四面体の体積',
    tetrahedron_sa: '正四面体の表面積', tetrahedron_height: '正四面体の高さ', sqpyramid: '正四角錐の体積（辺がすべて等しい）', sqpyramid_sa: '正四角錐の表面積（辺がすべて等しい）', sqpyramid_height: '正四角錐の高さ（辺がすべて等しい）',
    parallelogram: '平行四辺形の面積', parallelogram_perimeter: '平行四辺形の周の長さ', syd: '減価償却費（級数法）', sln: '減価償却費（定額法）', zero_coupon: '割引債（ゼロクーポン債）の価格', tbillyield: '米国短期国債の利回り',
    tbillprice: '米国短期国債の価格（額面100あたり）', tbilleq: '米国短期国債の債券換算利回り', ispmt: '元金均等の利息（指定した期）', g_duration: '目標額に達するまでの期間数', ppmt: '返済額のうちの元金分', ipmt: '返済額のうちの利息分',
    continuous: '連続複利の元利合計', intrate: '証券の利率（満期まで全額投資）', dollarfr: '小数のドル価格を分数の表記にする', dollarde: '分数の表記のドル価格を小数にする', received: '満期に受け取る金額（割引証券）', disc: '証券の割引率',
    accrintm: '経過利息（満期に一括で利払い）', accrint: '経過利息（定期的に利払い）', coupnum: '満期までの利払いの回数', pricedisc: '割引証券の価格（額面100あたり）', pricemat: '満期に利払いの証券の価格（額面100あたり）',
    level_coupon: '固定利付債の価格', elasticity: '需要の価格弾力性', atom: '元素のデータ', planet: '惑星のデータ'
  };
  const FUNC_JA = {
    solve: '方程式を解く', multisolve: '連立方程式を解く', solve2: '2元連立方程式を解く', dsolve: '微分方程式を解く',
    newtonsolve: 'ニュートン法で解く', secantsolve: '割線法で解く', sum: '総和 シグマ', product: '総乗',
    diff: '微分', integrate: '積分', limit: '極限', taylor: 'テイラー展開 テイラー級数 マクローリン展開', extremum: '極値', romberg: '数値積分（ロンバーグ法）', montecarlo: '数値積分（モンテカルロ法）',
    sqrt: '平方根 ルート', cbrt: '立方根', root: 'n乗根', sq: '2乗', exp: '指数関数', ln: '自然対数', log: '対数（底を指定）',
    log2: '2を底とする対数', log10: '常用対数', exp2: '2のべき乗', exp10: '10のべき乗',
    sin: '正弦 サイン', cos: '余弦 コサイン', tan: '正接 タンジェント', arcsin: '逆正弦 アークサイン', arccos: '逆余弦 アークコサイン',
    arctan: '逆正接 アークタンジェント', sinh: '双曲線正弦', cosh: '双曲線余弦', tanh: '双曲線正接', arsinh: '逆双曲線正弦',
    arcosh: '逆双曲線余弦', artanh: '逆双曲線正接', atan2: '逆正接（2引数）', sec: '正割', csc: '余割', cot: '余接', sinc: 'sinc関数',
    factorial: '階乗', factorial2: '二重階乗', binomial: '二項係数', perm: '順列', comb: '組合せ', derangements: '完全順列',
    re: '実部', im: '虚部', arg: '偏角', conj: '共役複素数', abs: '絶対値',
    gcd: '最大公約数', lcm: '最小公倍数', divisors: '約数', factor: '因数分解 素因数分解', fibonacci: 'フィボナッチ数',
    totient: 'オイラーのトーシェント関数', bernoulli: 'ベルヌーイ数', digitSum: '各桁の和', sgn: '符号', rem: '余り（剰余）', mod: '剰余（mod）',
    powmod: 'べき剰余', parallel: '並列和（並列抵抗）', numerator: '分子', denominator: '分母', div: '整数の割り算（商）', neg: '符号反転',
    even: '偶数かどうか', odd: '奇数かどうか', isprime: '素数かどうか', primes: '素数の一覧', nextprime: '次の素数', prevprime: '前の素数',
    nthprime: 'n番目の素数', primePi: '素数の個数', round: '四捨五入 丸め', floor: '切り捨て', ceil: '切り上げ', trunc: '0の方向へ切り捨て',
    int: '整数部分', frac: '小数部分', clip: '範囲に収める', base: '進数を指定して読む', bin: '2 進数として読む', oct: '8 進数として読む',
    dec: '10 進数として読む', hex: '16 進数として読む', roman: 'ローマ数字として読む', coeff: '係数', degree: '多項式の次数',
    det: '行列式', inv: '逆行列', transpose: '転置行列', identity: '単位行列', rank: '順位', rk: '行列の階数（ランク）', adj: '余因子行列',
    cofactor: '余因子', rref: '行簡約階段形', dot: '内積', cross: '外積', norm: 'ノルム（長さ）', magnitude: '大きさ', vector: 'ベクトルを作る',
    matrix: '行列を作る', rows: '行数', columns: '列数', element: '要素を取り出す', dimension: '要素数', sort: '並べ替え', unique: '重複を除く',
    count: '出現回数', trace: 'トレース（対角成分の和） 跡', permanent: 'パーマネント', kron: 'クロネッカー積', multiply: '要素ごとの積（アダマール積）',
    divide: '要素ごとの商', pow: '要素ごとのべき乗', row: '行を取り出す', column: '列を取り出す', part: '行列の一部を取り出す',
    horzcat: '行列を横につなぐ', vertcat: '行列を縦につなぐ', reshape: '行列の形を変える', triple_product: 'スカラー三重積',
    genvector: 'ベクトルを生成', colon: '等間隔の数のベクトル', entrywise: '要素ごとに関数を適用',
    multilimit: '多変数の極限', Si: '正弦積分', Ci: '余弦積分', Ei: '指数積分', li: '対数積分', erfc: '相補誤差関数',
    digamma: 'ディガンマ関数', igamma: '不完全ガンマ関数（上側）', gammainc: '不完全ガンマ関数（下側）',
    fresnels: 'フレネル積分S', fresnelc: 'フレネル積分C',
    total: '合計', mean: '平均', median: '中央値', mode: '最頻値', min: '最小値', max: '最大値', range: '範囲（最大と最小の差）',
    number: 'データの個数', stdev: '標準偏差（標本）', stdevp: '標準偏差（母集団）', var: '分散（標本）', varp: '分散（母集団）',
    stderr: '標準誤差', percentile: 'パーセンタイル', quartile: '四分位数', harmmean: '調和平均', geomean: '幾何平均',
    rms: '二乗平均平方根', cov: '共分散', pearson: '相関係数（ピアソン）', spearman: '順位相関係数（スピアマン）',
    normdist: '正規分布', binomdist: '二項分布', poisson: 'ポアソン分布', tdist: 't分布', chisqdist: 'カイ二乗分布',
    rand: '乱数', randnorm: '正規乱数', randbetween: '整数の乱数（範囲を指定）', linearfit: '直線の当てはめ（回帰）',
    date: '日付を作る', days: '日数の差', weekday: '曜日', week: '週番号', month: '月', day: '日', year: '年', yearday: '年内の通算日',
    timestamp: 'UNIX時刻にする', stamptodate: 'UNIX時刻を日付にする', addDays: '日数を加える', addMonths: '月数を加える', addYears: '年数を加える',
    daysInMonth: 'その月の日数', lunarphase: '月の位相（月齢）',
    pmt: 'ローンの返済額', fv: '将来価値', pv: '現在価値', compound: '複利', rate: '投資の利率', nper: '投資の期間数',
    effect: '実効年利率', nominal: '名目年利率',
    hypot: '斜辺の長さ', circle: '円の面積', circumference: '円周', sphere: '球の体積', sphere_sa: '球の表面積', cylinder: '円柱の体積',
    cone: '円錐の体積', cube: '立方体の体積', rect: '長方形の面積', square: '正方形の面積', triangle: '三角形の面積', trapezoid: '台形の面積',
    pyramid: '角錐の体積',
    gamma: 'ガンマ関数', beta: 'ベータ関数', zeta: 'ゼータ関数', erf: '誤差関数', besselj: 'ベッセル関数（第1種）', lambertw: 'ランベルトのW関数',
    heaviside: 'ヘビサイドの階段関数', dirac: 'ディラックのデルタ関数',
    if: '条件で分ける', for: '繰り返し', xor: 'ビットごとの排他的論理和', shift: 'ビットシフト', bitcmp: 'ビット反転',
    uncertainty: '不確かさ（誤差）', interval: '区間', len: '文字数', char: '文字コードから文字', code: '文字コード', concatenate: '文字列の連結',
    bmi: 'BMI（体格指数）', geodistance: '2地点間の距離（緯度・経度）', save: '変数・関数として保存', nounit: '単位を取り除く'
  };
  const VAR_JA = {
    pi: '円周率 パイ', e: '自然対数の底 ネイピア数', i: '虚数単位', golden: '黄金比', euler: 'オイラーの定数', tau: 'タウ（2π）',
    pythagoras: 'ピタゴラスの定数（√2）', catalan: 'カタランの定数', apery: 'アペリーの定数',
    c: '光速', planck: 'プランク定数', planck2pi: '換算プランク定数（ディラック定数）', newtonian_constant: '万有引力定数',
    standard_gravity: '標準重力加速度', avogadro: 'アボガドロ定数', boltzmann: 'ボルツマン定数', gas_constant: '気体定数',
    faraday: 'ファラデー定数', stefan: 'シュテファン＝ボルツマン定数', elementary_charge: '電気素量', electric_constant: '真空の誘電率',
    magnetic_constant: '真空の透磁率', coulombs_constant: 'クーロン定数', fine_structure: '微細構造定数', rydberg: 'リュードベリ定数',
    bohr_radius: 'ボーア半径', electron_mass: '電子の質量', proton_mass: '陽子の質量', neutron_mass: '中性子の質量',
    atomic_mass_constant: '原子質量定数',
    today: '今日', yesterday: '昨日', tomorrow: '明日', now: '現在の日時',
    ans: '直前の答え', ans2: '2つ前の答え', ans3: '3つ前の答え', ans4: '4つ前の答え', ans5: '5つ前の答え',
    plus_infinity: '正の無限大', minus_infinity: '負の無限大', undefined: '未定義', true: '真', false: '偽',
    percent: 'パーセント（百分率）', permille: 'パーミル（千分率）', ppm: '百万分率', ppb: '十億分率',
    hundred: '百', thousand: '千', million: '百万', billion: '十億', trillion: '一兆', dozen: 'ダース（12）', gross: 'グロス（144）',
    googol: 'グーゴル（10の100乗）', x: '未知数', y: '未知数', z: '未知数', n: '未知数（整数）', precision: '有効桁数'
  };
  function openCatalog(kind, cat) {
    const p = panel('cat-' + kind, CATALOG_TITLE[kind], (p) => {
      const search = el('input', { class: 'search', type: 'search', placeholder: tr('t.search-name-description.278c60', 'Search (name, description)', '検索（名前・説明）'), autocomplete: 'off' });
      const cats = el('div', { class: 'cats' });
      const count = el('div', { class: 'count' });
      const list = el('div');
      p.body.append(listTabs(kind), search, QC.ui.band(cats, [tr('t.all-categories.060be0', 'All categories', '全分類'), tr('t.close.bbfa77', 'Close', '閉じる')]), count, list);
      p.state = { cat: kind === 'units' ? 'Currency' : '', q: '' };
      const rows = () => {
        const items = catalogs[kind] || [];
        const q = toolNorm(p.state.q);
        const shown = items.filter((it) => (!p.state.cat || it._top === p.state.cat) && (!q || (it._q || (it._q = toolNorm(it._words))).indexOf(q) >= 0));
        // best matches first: the name itself, then names and titles that start with or contain
        // the words, then what was only found in a description or a category (the sort is stable)
        if (q) {
          const rank = (it) => {
            const name = toolNorm(it.name), abbr = toolNorm(it.abbr), title = toolNorm(it.title), ja = toolNorm(it._ja || it._own);
            if (name === q || abbr === q || ja === q || (it._ja && ja.split(' ').indexOf(q) >= 0)) return 0; // (Japanese: other names after a space; elsewhere a word of the name: Monat is month, not the days in it)
            if (name.indexOf(q) === 0 || title.indexOf(q) === 0 || ja.indexOf(q) >= 0) return 1;
            return title.indexOf(q) >= 0 || name.indexOf(q) >= 0 ? 2 : 3;
          };
          const ranks = new Map(shown.map((it) => [it, rank(it)]));
          shown.sort((x, y) => ranks.get(x) - ranks.get(y));
        }
        count.textContent = (shown.length === 1 ? trf('t.item.08db3d', '{0} item', '{0} 件', 1) : trf('t.items.026a1b', '{0} items', '{0} 件', shown.length));
        const frag = document.createDocumentFragment();
        for (const it of shown.slice(0, 400)) frag.append(catalogRow(kind, it));
        if (shown.length > 400) frag.append(el('div', { class: 'card muted', text: tr('t.showing-the-first-400-items.2ce42d', 'Showing the first 400 items. Search to narrow them down.', '先頭の 400 件を表示しています。検索で絞り込んでください。') }));
        for (const b of cats.children) {
          const on = b.dataset.cat === p.state.cat;
          b.classList.toggle('on', on);
          // the row of categories scrolls sideways: keep the chosen one in view
          if (on) {
            const cr = cats.getBoundingClientRect(), br = b.getBoundingClientRect();
            if (br.left < cr.left || br.right > cr.right) cats.scrollLeft += br.left - cr.left - (cr.width - br.width) / 2;
          }
        }
        return frag;
      };
      // a search looks in all the categories (the units start with the currencies, and "more…" opens
      // one category); a category can then be chosen to narrow the results down
      search.addEventListener('input', debounce(() => {
        if (!p.state.q.trim() && search.value.trim()) p.state.cat = '';
        p.state.q = search.value;
        render();
      }, 150));
      // show one category from the start (the "more…" key of the Calculus and Matrix key pages)
      p.setCategory = (c) => {
        p.state.cat = c; p.state.q = ''; search.value = '';
        p.body.scrollTop = 0;
        if (catalogs[kind]) render();
      };
      // (NG-656: also what fails while the rows are made, at first or for a category or a search, says so with "Try again")
      const load = () => QC.listing(list, { failed: (e) => tr('t.could-not-load-the-list.ebf4dd', 'Could not load the list (', '一覧を読み込めませんでした（') + e.message + tr('t.x.e7064f', ')', '）'), again: tr('t.try-again.042c86', 'Try again', 'もう一度読み込む') }, () => loadCatalog(kind), (items) => {
        cats.textContent = '';
        const tops = Array.from(new Set(items.map((i) => i._top))).sort((a, b) => a.localeCompare(b));
        if (p.state.cat && tops.indexOf(p.state.cat) < 0) p.state.cat = '';
        cats.append(el('button', { 'data-cat': '', text: tr('t.all.6a7208', 'All', 'すべて'), onclick: () => { p.state.cat = ''; render(); } }));
        for (const t of tops) cats.append(el('button', { 'data-cat': t, text: catName(t), onclick: () => { p.state.cat = t; render(); } }));
        return rows();
      });
      const render = () => { try { list.replaceChildren(rows()); } catch (e) { load(); } };
      load();
    });
    if (cat) p.setCategory(cat);
    return p;
  }
  // ((2.3.0, D-122, proposal 3) the name of an item in the user's language, '' when there is none: in Japanese its name of the tables above; in the
  // other languages, for a function that has a hint of its arguments (about 60), the first words of the hint, which is translated:
  // "Größter gemeinsamer Teiler", "Kombinationen" (what comes after a colon, in brackets or as a formula left out; not those whose first words
  // say nothing without the rest)
  const NO_HINT_NAME = ['atan2', 'normdistinv', 'isprime'];
  function localName(kind, it) {
    if (JA) return it._ja ? it._ja.split(' ')[0] : '';
    if (kind !== 'functions' || LANG === 'en') return '';
    const n = own(FUNC_NAMES, it.name);
    if (n) return n;
    const h = NO_HINT_NAME.includes(it.name) ? null : own(HINT_NAMES, own(ARG_ALIAS, it.name) || it.name);
    return h ? h[1].split(/\s*(?:[(（:：√]|n! =)/)[0].trim() : '';
  }
  function catalogRow(kind, it) {
    const acts = el('div', { class: 'acts' });
    // ((2.3.0, D-122, proposal 3) the name in the user's language first and bold, the engine's English one after it, smaller)
    // ((2.6.0, SCREENS 32) the name in the language of the page alone: with the English beside it a row was three lines of two languages (D-122 had both). The search still finds the English, and an opened row and the card say it)
    const own1 = it._own || '', en = own1 || it._en || it.title || it.name;
    // ((2.3.0, NG-636) the same button on every row says which row it is of: "Insert: sin")
    // (by its own name, the same in every language: the title of the engine is English, and two functions are called "Elements")
    const named = (what) => what + tr('t.x.ceca32', ': ', '：') + named.of;
    named.of = kind === 'units' && it.abbr || it.name;
    const row = el('div', { class: 'item' }, el('div', { class: 'row1' },
      // ((2.2.1, fix/random-walk-221, RW-14) lang: the engine's names are English: broken with a hyphen where they must (in Chinese "Complementar/y" had none);
      // the name in the user's language in his
      el('div', { class: 't', lang: own1 ? LANG : 'en' }, ...(own1 && own1 !== en && en.indexOf(own1) < 0 ? [own1 + ' ', el('span', { class: 'ja', lang: 'en', text: en })] : [own1 || en])), acts));
    // ((1.18.0, ⑥) 📖: the card of the function (its own, or one made from the list), of converting units, of the constant)
    acts.append(el('button', { class: 'btn learn-btn', text: '📖', title: tr('t.the-math-of-this.657902', 'The math of this', 'この計算の数学'), 'aria-label': trf('t.the-math-of-this.94e06d', 'The math of this: {0}', 'この計算の数学：{0}', named.of), onclick: (e) => {
      e.stopPropagation();
      if (kind === 'functions' && FN_CARD[it.name]) openCard(FN_CARD[it.name]);
      else if (kind === 'units') openCard('units');
      else openAutoCard(kind, it);
    } }));
    if (kind === 'functions') {
      row.append(el('div', { class: 'n', text: syntaxText(it) }));
      acts.append(el('button', { class: 'btn primary', text: tr('t.insert.95802d', 'Insert', '挿入'), 'aria-label': named(tr('t.insert.95802d', 'Insert', '挿入')), onclick: (e) => { e.stopPropagation(); const t = functionTemplate(it); useItem(t[0], t[1]); } }));
    } else if (kind === 'units') {
      // "abbr" is the text the engine has checked to be read as this unit (km, km/h, kW·h, $, °C);
      // the internal names of composite units (km_c, km_p_h) are not shown
      const text = it.typed;
      const names = it.composite || text === it.name ? text : text + '  (' + it.name + ')';
      row.append(el('div', { class: 'n', text: names + (it.display && it.display !== text ? '  ' + it.display : '') }));
      acts.append(el('button', { class: 'btn', text: tr('t.convert.3f15ce', 'Convert', '変換'), 'aria-label': named(tr('t.convert.3f15ce', 'Convert', '変換')), onclick: (e) => { e.stopPropagation(); useItem(' to ' + text, 0); } }));
      if (it.insert !== false) acts.append(el('button', { class: 'btn primary', text: tr('t.insert.95802d', 'Insert', '挿入'), 'aria-label': named(tr('t.insert.95802d', 'Insert', '挿入')), onclick: (e) => { e.stopPropagation(); useItem(text, 0); } }));
    } else {
      row.append(el('div', { class: 'n', text: it.name + (it.display && it.display !== it.name ? '  (' + it.display + ')' : '') + (it.value ? '  = ' + it.value : '') }));
      acts.append(el('button', { class: 'btn primary', text: tr('t.insert.95802d', 'Insert', '挿入'), 'aria-label': named(tr('t.insert.95802d', 'Insert', '挿入')), onclick: (e) => { e.stopPropagation(); useItem(it.name, 0); } }));
    }
    row.append(el('div', { class: 'c', text: it._cat.split('/').map(catName).join(' / ') }));
    if (it.description) row.append(el('div', { class: 'd', text: it.description }));
    if (own1 && it._enName && it._enName !== own1) row.append(el('div', { class: 'e', lang: 'en', text: it._enName }));
    row.addEventListener('click', () => row.classList.toggle('expanded'));
    return row;
  }
  // the arguments in the engine's line of a function: "date(Year, [Month=1])" → Year, [Month=1]
  function syntaxArgs(it) {
    const m = /\((.*)\)$/.exec(it.syntax || ''), parts = [];
    let d = 0, cur = '';
    for (const c of m ? m[1] : '') { if (c === '[' || c === '(') d++; else if (c === ']' || c === ')') d--; if (c === ',' && d === 0) { parts.push(cur.trim()); cur = ''; } else cur += c; }
    return m ? parts.concat(cur.trim()) : parts;
  }
  // ((2.3.0, the owner's yes of 12-24 16:57) how a function is written, with the names of its arguments in the language of the page and the separator that is typed there
  // (";" with a decimal comma). What the engine takes when an argument is left out stays ("=1"), but not "undefined": it finds the variable itself
  const argSep = () => (commaMode ? '; ' : ', ');
  function syntaxText(it) {
    const one = (s) => {
      if (s[0] !== '[') return argName(s);
      const [, name, was] = /** @type {RegExpExecArray} */ (/^\[(.*?)(?:=(.*))?\]$/.exec(s) || ['', s, '']);
      return '[' + argName(name) + (was && was !== 'undefined' ? '=' + (/^-?\d+\.\d+$/.test(was) ? decSign(was) : was).replace(/^-(?=[\di])/, '−').replace('infinity', '∞') : '') + ']';
    };
    return it.syntax ? it.syntax.replace(/\(.*$/, '') + '(' + syntaxArgs(it).map(one)
      .join(argSep()) + ')' : it.name + '()';
  }
  // A function from the list: name(□, □) with a box for each needed argument when it has two or more
  // (the syntax "log(x, [base=e])" tells which are needed), else name() with the caret inside.
  function functionTemplate(it) {
    const n = syntaxArgs(it).filter((x) => x && x[0] !== '[' && x !== '…').length;
    return n >= 2 ? [it.name + '(' + Array(n).fill('□').join(', ') + ')', 0] : [it.name + '()', 1];
  }
  function useItem(text, back) {
    while (panelStack.length) closePanel();
    insert(text, back, false);
    focusExpr();
  }

  // ======================================================== suggestions
  // A row of chips under the input field (#suggest):
  //  - While a name is typed with the phone's keyboard: the functions, variables and units whose
  //    name begins with the letters typed, or whose title has a word that does ("pound" finds lb).
  //    On the Japanese screen a Japanese name finds them too (積分 finds integrate).
  //  - After "to" (the → key): what the value can be converted to. When the expression has a unit,
  //    the other units of its category in the unit list (5 km to … m, mi, ft); otherwise other ways
  //    to write a number (fraction, hex, factors).
  // Tapping a chip writes the name; a function gets its parentheses with the caret between them.
  const sugEl = $('#suggest');
  let sugData = null, sugLoading = null; const sugGen = QalcCore.async.latest('suggest');
  // the units of a category that are used most come first; the rest follow in the engine's order
  const COMMON_UNITS = {
    'Length': ['m', 'km', 'cm', 'mm', 'mi', 'ft', 'in', 'yd', 'nmi'],
    'Mass': ['kg', 'g', 'mg', 'lb', 'oz', 't'],
    'Temperature': ['°C', '°F', 'K'],
    'Speed': ['km/h', 'm/s', 'mph', 'knot'],
    'Area': ['m²', 'km²', 'ha', 'acre', 'ft²'],
    'Volume': ['L', 'mL', 'm³', 'cm³'],
    'Time': ['s', 'min', 'h', 'd', 'week', 'month'],
    'Currency': JA ? ['JPY', 'USD', 'EUR', 'GBP', 'CNY', 'KRW', 'AUD', 'CAD', 'CHF'] : I18N.currencies || ['USD', 'EUR', 'JPY', 'GBP', 'CNY', 'CAD', 'AUD', 'CHF', 'KRW'],
    'Information': ['B', 'kB', 'MB', 'GB', 'TB', 'bit', 'KiB', 'MiB', 'GiB'],
    'Energy': ['J', 'kJ', 'cal', 'kcal', 'kW⋅h', 'W⋅h', 'eV', 'Btu'],
    'Energy/Power': ['W', 'kW', 'hp', 'PS'],
    'Force/Pressure': ['hPa', 'Pa', 'kPa', 'MPa', 'bar', 'atm', 'psi', 'mmHg', 'Torr'],
    'Time/Frequency': ['Hz', 'kHz', 'MHz', 'GHz'], 'Force': ['N', 'kN', 'kgf', 'lbf'],
    'Angle/Plane Angle': ['rad', 'deg', 'gra', 'arcmin', 'arcsec']
  };
  // the traditional Japanese units have a category of their own in the unit list; what they measure:
  const JP_UNIT_CATEGORY = { '坪': 'Area', '反': 'Area', '寸': 'Length', '尺': 'Length', '間': 'Length', '里': 'Length', '合': 'Volume', '升': 'Volume', '匁': 'Mass', '貫': 'Mass' };
  // after "to" when the expression has no unit: other ways to write a number
  const NUMBER_FORMS = [
    ['fraction', tr('t.fraction.ca3ad4', 'fraction', '分数')], ['hex', tr('t.hexadecimal.c3c370', 'hexadecimal', '16 進数')], ['bin', tr('t.binary.7e57cf', 'binary', '2 進数')], ['oct', tr('t.octal.8eb277', 'octal', '8 進数')],
    ['factors', tr('t.prime-factors.d0ffd5', 'prime factors', '素因数分解')], ['sci', tr('t.scientific-notation.54bc7d', 'scientific notation', '指数表記')], ['roman', tr('t.roman-numerals.36ae8a', 'Roman numerals', 'ローマ数字')]
  ];
  // How a unit is written in an expression: the spelling the engine has checked (abbr), but the
  // code of a currency (USD, not $) and °C, °F as they are shown (not oC, oF).
  function unitText(it) {
    if (it.currency) return it.name;
    if (it.display && it.display[0] === '°' && it.display.length === 2) return it.display;
    return it.typed;
  }
  function loadSugData() {
    if (!sugLoading) {
      sugLoading = Promise.all([loadCatalog('functions'), loadCatalog('variables'), loadCatalog('units')]).then(buildSugData)
        .catch(() => { sugLoading = null; });
    }
    return sugLoading;
  }
  function buildSugData() {
    const units = catalogs.units.slice().sort((a, b) => a._i - b._i);
    const byText = new Map(), byTitle = new Map(), byCat = new Map();
    for (const it of units) {
      it._text = unitText(it);
      it._conv = own(JP_UNIT_CATEGORY, it.name) || it._cat;
      if (!byText.has(it._text)) byText.set(it._text, it);
      if (!byCat.has(it._conv)) byCat.set(it._conv, []);
      byCat.get(it._conv).push(it);
    }
    for (const it of units) {
      for (const k of [it.abbr, it.name, it.display]) if (k && !byText.has(k)) byText.set(k, it);
      const t = String(it.title || '').toLowerCase();
      if (t && !byTitle.has(t)) byTitle.set(t, it);
    }
    for (const [cat, list] of byCat) {
      const common = own(COMMON_UNITS, cat) || [];
      // on the Japanese screen the Japanese units follow the common ones
      const pos = (it) => { const i = common.indexOf(it._text); return i >= 0 ? i : JA && it._cat === 'Japanese Units' ? 100 : 1000; };
      list.sort((a, b) => pos(a) - pos(b) || a._i - b._i);
    }
    const names = new Set();
    for (const it of catalogs.functions) names.add(it.name);
    for (const it of catalogs.variables) names.add(it.name);
    sugData = { byText, byTitle, byCat, names };
  }
  // The place of the caret: the name being typed there (word, from start), whether it follows
  // "to" (conv), and the expression before that "to" (src). null: nothing is offered here.
  function sugContext() {
    const v = exprEl.value, s = exprEl.selectionStart;
    if (s === undefined || s === null || s !== exprEl.selectionEnd) return null;
    if (/^[\p{L}\p{N}_]/u.test(v.slice(s))) return null; // in the middle of a name or a number
    const before = v.slice(0, s);
    // ((2.2.0, fix/review7-stats-input, A12: ChatGPT's review of 12-21) the letters, digits and _ before the caret found once from the end, and
    // the name in them (from its first letter): the regular expression on the whole text tried again from each letter of a long run that
    // ends in an operator (a1a1…+ of 16,000 characters: 0.06 s at each change of the field)
    let w = before.length;
    while (w > 0) { const c = /[\uDC00-\uDFFF]/.test(before[w - 1]) && w > 1 ? before.slice(w - 2, w) : before[w - 1]; if (!/^[\p{L}\p{N}_]$/u.test(c)) break; w -= c.length; }
    const m = /[\p{L}_][\p{L}\p{N}_]*$/u.exec(before.slice(w));
    const word = m ? m[0] : '';
    const head = before.slice(0, before.length - word.length);
    const to = /(?:^|\s)(?:to|→|->)\s+$/i.exec(head);
    return { word, start: s - word.length, end: s, conv: !!to, src: to ? head.slice(0, to.index) : '' };
  }
  function lookupUnit(tok) {
    const d = sugData;
    let it = d.byText.get(tok);
    if (it) return it;
    if (d.names.has(tok)) return null; // a function or a variable ("sin" is not s·in)
    const low = tok.toLowerCase();
    it = d.byTitle.get(low) || (low.length > 3 && low.slice(-1) === 's' ? d.byTitle.get(low.slice(0, -1)) : undefined); // meter, miles
    if (it) return it;
    // an SI prefix that the unit list does not have with this unit: kPa, mg, GHz, μs
    if (tok.length > 1 && 'kMGmcµμn'.indexOf(tok[0]) >= 0) {
      it = d.byText.get(tok.slice(1));
      if (it && !it.currency && it._cat !== 'Japanese Units') { prefixed.add(it); return it; }
    }
    return null;
  }
  const prefixed = new Set(); // units found with a prefix in the expression being looked at (kPa: Pa) // cache-ok: work (the expression being read)
  // the units written in an expression (a name followed by "(" is a function)
  function unitsIn(src) {
    const found = [];
    prefixed.clear();
    const re = /°[CFR]|[\p{L}$€£¥₩₿][\p{L}\p{N}_²³⋅·]*(?:\/[\p{L}][\p{L}\p{N}²³]*)?/gu;
    let m;
    while ((m = re.exec(src))) {
      const tok = m[0];
      if (src[m.index + tok.length] === '(') continue;
      const it = lookupUnit(tok);
      if (it) { found.push(it); continue; }
      if (tok.indexOf('/') > 0) for (const part of tok.split('/')) { const u = lookupUnit(part); if (u) found.push(u); }
    }
    return found;
  }
  function unitNote(it) { return (JA && it._ja ? it._ja.split(' ')[0] : it.title) || ''; }
  // ((2.2.1, fix/letter-notice-221) the letters of the expressions of a function, a graph or a table of values that are read as units, constants or prefixes
  // (QalcCore.write.letters, from the tree, S4): a sentence for each. vars: the letters that are variables there; calls: only in the functions that take a variable
  Bridge.letterNotes = async (exprs, vars, calls) => {
    const seen = new Map();
    for (const e of exprs) { const n = QalcCore.tree.parse(String(e || '')); if (n.k !== 'other' && n.k !== 'refused') for (const r of QalcCore.write.letters(n, vars, calls)) seen.set(r.c, r.as); }
    if (!seen.size) return [];
    try { if (!sugData) await loadSugData(); } catch (e) { }
    return Array.from(seen).slice(0, 5).map(([c, as]) => {
      if (as === 'prefix') return trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', c, c === 'k' ? '1000' : '1000000');
      const it = as === 'unit' ? sugData && sugData.byText.get(own({ l: 'L', o: 'B' }, c) || c) : (catalogs.variables || []).find((x) => x.name === c || x.abbr === c || x.name === own({ G: 'newtonian_constant' }, c)), name = it ? unitNote(it) || it.name : c;
      return as === 'unit' ? trf('t.was-taken-as-the-unit-for-an.702cc2', '"{0}" was taken as the unit {1}; for an unknown, use x, y or z', '「{0}」は単位の「{1}」として計算しました。未知数には x、y、z を使ってください', c, name)
        : trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', c, name);
    });
  };
  // ((2.6.0, L05) no answer because of a unit where only a number can be: 2^kWh2, sin(5 kg), which was an answer (= sin(5 kg)). last: the answer, in which such a function is left as it was
  Bridge.unitWhy = (expr, last) => { if (!QalcCore.unitwhy) return ''; // (qalc-tex.js not read: said without its reason)
    const said = (x) => { const h = Bridge.rowNamed(x), v = h ? QalcCore.answer.lastForm(String(h.result)) : definedVars.values.get(x); return v && String(v).length < 300 ? String(v) : ''; }, of = (x) => { const v = said(x); return v ? QalcCore.tree.parse(v) : null; }; // (of ans, #n and a name)
    const t = Bridge.typedOf(String(expr || '')), n = QalcCore.tree.parse(t), u = n.k === 'refused' || n.k === 'other' ? null : QalcCore.unitwhy.unitForNumber(n, of); if (!u || (u.of && u.of !== 'exp' && !QalcCore.answer.hasCall(last))) return '';
    const word = t.slice(u.a, u.b).replace(/^\((.*)\)$/, '$1').trim(), v = said(word), at = clip(toDisplay(v ? word + ' = ' + v : word), 24);
    return u.of ? trf('t.could-not-calculate-needs-a.a92a18', 'Could not calculate: {0} needs a plain number, and {1} has a unit', '計算できませんでした（{0} には数だけを入れます。{1} には単位が付いています）', u.of, at)
      : trf('t.could-not-calculate-the.722e6b', 'Could not calculate: the exponent has a unit ({0}). An exponent is a plain number', '計算できませんでした（指数に単位が付いています：{0}。指数は単位の無い数にしてください）', at);
  };
  // ((2.6.0, L02) a variable that takes the name of something people know, c := 5: what the name is no more, and until when; said once, when it is first given a value. Of x = 5 nothing is said: x is an unknown of
  // the engine, no one's unit (until then: "A global unit or variable was deactivated …")
  Bridge.hides = async (r, expr) => {
    const d = /^save\(/.test(String(r.parsed)) ? QalcCore.names.defines(Bridge.typedOf(String(expr || ''))) : null; if (!d || d.args !== null) return '';
    const as = QalcCore.vars.meantBefore(d.name), other = !as && Array.from(d.name).length > 1 && QalcCore.vars.isEngineWord(d.name); // (other: phi, tau; named where the page has their names)
    const quiet = () => { r.messages = (r.messages || []).filter((m) => !QalcCore.answer.isNote(m, 'taken')); };
    if (!other) quiet();
    if (!(as || other) || definedVars.has(d.name)) return '';
    const v = clip(toDisplay(QalcCore.answer.firstForm(String(r.result || ''))), 24), small = (t) => (LANG === 'en' && !/\./.test(t) ? t.toLowerCase() : t);
    try { if (!sugData) await loadSugData(); } catch (e) { }
    if (as === 'unit') { const it = sugData && lookupUnit(own({ l: 'L' }, d.name) || d.name); return trf('t.is-until-you-delete-it-not.fdcfca', '{0} is {1} until you delete it, not the unit {2}', '{0} は、削除するまで単位の「{2}」ではなく {1} になります', d.name, v, it ? small(unitNote(it) || it.name) : d.name); }
    const it = other && (JA || LANG === 'en') ? (catalogs.variables || []).find((x) => x.name === d.name && unitNote(x).toLowerCase() !== d.name.toLowerCase()) : null;
    if (other) { if (!it) return ''; quiet(); }
    return trf('t.is-until-you-delete-it-not.b02047', '{0} is {1} until you delete it, not {2}', '{0} は、削除するまで「{2}」ではなく {1} になります', d.name, v, it ? small(unitNote(it)) : d.name === 'c' ? tr('t.the-speed-of-light.ae581f', 'the speed of light', '光の速さ') : tr('t.the-gravitational-constant.97093c', 'the gravitational constant', '万有引力定数'));
  };
  // (a word read as something else, gm as g, kmh as km/h, cost as cos(t): said once for each, after =, QalcCore.words; D-145, D-184)
  Bridge.wordNotes = async (expr, typed) => {
    const e = Bridge.typedOf(String(expr || '')), out = [];
    let told = QalcCore.localwords ? QalcCore.localwords.toldOf(typed || e, argSep() === '; ') : []; // (5 ans in French, 5 Mo in German: words of every day that are another thing, each with its sentence in words-*.js; 2.3.1)
    if (!told.length && !/[A-Za-z]{2}|KΩ|[¢$]/.test(e) && !definedVars.size) return out; // (nothing that may be told)
    const n = QalcCore.tree.parse(e);
    if (n.k === 'other' || n.k === 'refused') return out;
    // ((feature/next-15) a cent that may be one of another currency: 5 cents in Canada, 2 EUR + 5 cent. The sentence of words-*.js speaks of euros: not where money is of another country, nor for 5 Euro 50 Cent)
    const mine = regionCurrency(), aCent = (w) => /^cents?$/i.test(w.word), cents = QalcCore.words.centsOf(n, e, told.some(aCent) ? 'EUR' : mine), elsewhere = mine !== 'EUR' && QalcCore.mixed.CENTS.has(mine);
    told = told.filter((w) => !aCent(w) || (cents.includes(w.word) && !elsewhere));
    for (const w of cents) if (!told.some((x) => x.word === w)) out.push(trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', w, argSep() === '; ' ? '0,01 USD' : '0.01 USD'));
    for (const w of QalcCore.words.dollarsOf(n, e, mine, typed || e)) out.push(trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', w, 'USD')); // (5 dollars in Canada)
    // (元 in the Chinese of Taiwan: the TWD, one of several countries' 元; not 美元, 日元)
    if (LANG === 'zh-TW' && /(?<![美日歐])元/.test(typed || '') && /TWD/.test(e)) out.push(trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', '元', 'TWD'));
    // ((2.3.0, NG-369, D-170) 2 m/s after m = 5 kg is 2 × m a second: said)
    for (const u of QalcCore.words.ownAsUnits(n, e).slice(0, 2)) out.push(trf('t.is-your-variable-here-for.1e4ebe', '{0} is your variable here. For the unit, type {1}', '{0} はあなたの変数です。単位なら {1} と書いてください', u.name, u.unit));
    for (const f of QalcCore.words.ownAsFunctions(n).slice(0, 2)) out.push(trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', f, clip(toDisplay(definedVars.values.get(f) || f), 24))); // (sin 30 after sin := 3)
    for (const w of told.slice(0, 2)) out.push(w.say);
    // ((LT-6, feature/next-14) 12 and 10 is 1, 12 & 10 is 8, and 12 xor 10 is 6: the value stays, how it was read is said)
    const truth = QalcCore.words.truthOfNumbers(n);
    if (truth) out.push(trf('t.asks-what-is-true-here-1-or.5f57bd', '“{0}” asks what is true here: 1 or 0. For the bits, type {1}', '「{0}」は真か偽かを 1 か 0 で答えます。ビットごとの計算は {1} と書いてください', truth, truth === 'and' ? '&' : '|'));
    for (const w of QalcCore.words.wordsOf(n, e).filter((x) => !told.some((y) => y.word === x.word)).slice(0, 3)) out.push(trf('t.was-read-as.6acf5d', '"{0}" was read as {1}', '「{0}」を {1} と読みました', w.word, w.read));
    return out;
  };
  // after "to", before anything is typed
  function conversionChips(src) {
    const found = unitsIn(src);
    if (!found.length) return NUMBER_FORMS.map(([text, note]) => ({ kind: 'k', text, note }));
    const cats = new Set(found.map((it) => it._conv));
    if (cats.size !== 1) return []; // km and h: what the whole expression measures is not known here
    const out = [];
    for (const it of sugData.byCat.get(found[0]._conv) || []) {
      if (found.indexOf(it) >= 0 && !prefixed.has(it)) continue; // the unit it already has
      out.push({ kind: 'u', text: it._text, note: unitNote(it) });
      if (out.length >= 16) break;
    }
    return out;
  }
  // Names for the letters typed. After "to" only what a value can be converted to: units (those of
  // category cat, if the expression has a unit and any of them fits) and the ways to write a number.
  function nameChips(word, conv, cat) {
    const w = word.toLowerCase(), ascii = /^[\x20-\x7e]+$/.test(word), out = [];
    if (!conv) {
      // a variable or a unit that is already written in full (pi, kg): nothing to offer
      const d = sugData;
      const isUnit = d.byText.has(word), isFunc = catalogs.functions.some((it) => it.name === word);
      if (!isFunc && (isUnit || catalogs.variables.some((it) => it.name === word))) return [];
    }
    const rank = (text, title, ja) => {
      if (text === word) return 0;
      if (text.indexOf(word) === 0) return 1;
      if (text.toLowerCase().indexOf(w) === 0) return 2;
      if (!ascii) {
        if (!ja || ja.indexOf(word) < 0) return -1;
        const names = ja.split(' ');
        return names.indexOf(word) >= 0 ? 3 : names.some((x) => x.indexOf(word) === 0) ? 3.5 : 4;
      }
      return w.length >= 4 && title && title.toLowerCase().split(/[^a-z0-9]+/).some((x) => x.indexOf(w) === 0) ? 4 : -1;
    };
    const add = (kind, order, it, text, note) => {
      const r = rank(text, it.title, it._ja);
      if (r < 0 || (r === 0 && kind !== 'f')) return; // not found, or already written in full
      out.push({ kind, text, note, r, order, i: it._i || 0 });
    };
    if (conv) {
      const full = sugData.byText.get(word), only = cat || (full ? full._conv : ''); // a unit written in full (m²) offers only longer names of its own kind, not m²·A
      for (const it of catalogs.units) if (!only || it._conv === only) add('u', 1, it, it._text, unitNote(it));
      if (only && !out.length && !full) return nameChips(word, conv, '');
      for (const [text, note] of NUMBER_FORMS) add('k', 0, { title: '' }, text, note);
    } else {
      for (const it of catalogs.functions) add('f', 1, it, it.name, unitNote(it));
      for (const it of catalogs.variables) add('v', 2, it, it.name, unitNote(it));
      for (const it of catalogs.units) if (it.insert !== false) add('u', 3, it, it._text, unitNote(it));
      // ((2.2.0, D-054 S2) the symbols by their names in the language (integral, せきぶん → ∫; le → ≤): what their keys type (core, 16 ms)
      for (const k of QalcCore.symbols.candidates(word, document.documentElement.lang, 2)) out.push({ kind: 's', text: k.label, note: k.title, r: 1.5, order: 0, i: 0, ins: k.ins, back: k.back });
    }
    out.sort((a, b) => a.r - b.r || a.order - b.order || a.text.length - b.text.length || a.i - b.i);
    const seen = new Set();
    return out.filter((c) => !seen.has(c.kind + c.text) && seen.add(c.kind + c.text)).slice(0, 8);
  }
  // ((2.5.0) the user's own variables and functions whose name begins with the letters typed, each with what it is: price = 1,250, f() = x² + 1. The first of the row, from one letter on)
  function ownChips(word) {
    const w = word.toLowerCase(), of = (/** @type {string} */ n) => n !== word && n.toLowerCase().startsWith(w), out = [];
    const note = (/** @type {any} */ t) => (t === undefined || t === null || t === '' ? '' : '= ' + clip(answerDisplay(String(t)), 18));
    for (const n of definedVars) if (of(n)) out.push({ kind: 'v', text: n, note: note(definedVars.values.get(n)) });
    for (const n of new Set([...definedVars.funcs, ...tempFuncs.entries().map(([k]) => k)])) if (n.toLowerCase().startsWith(w)) out.push({ kind: 'f', text: n, note: note((tempFuncs.get(n) || definedVars.made.get('function:' + n) || {}).expr) });
    return out.sort((a, b) => a.text.length - b.text.length || (a.text < b.text ? -1 : 1)).slice(0, 5);
  }
  // the one category of the units in an expression, or '' (no unit, or units of several categories)
  function unitCategory(src) {
    const cats = new Set(unitsIn(src).map((it) => it._conv));
    return cats.size === 1 ? cats.values().next().value : '';
  }
  function showSuggest(chips, cx) {
    sugEl.textContent = '';
    for (const c of chips) {
      const b = tapButton({ class: 'sug', 'aria-label': c.text + (c.note ? tr('t.x.d3bc9a', ', ', '、') + c.note : '') }, () => applySuggest(c, cx));
      b.append(el('b', { text: c.kind === 'f' ? c.text + '()' : c.text }));
      if (c.note) b.append(el('small', { text: c.note }));
      sugEl.append(b);
    }
    sugEl.hidden = !chips.length;
    sugEl.scrollLeft = 0;
  }
  // writes the chosen name in place of the letters typed
  function applySuggest(c, cx) {
    const v = exprEl.value;
    if (v.slice(cx.start, cx.end) !== cx.word) return; // the expression changed in the meantime
    let text = c.text, pos = cx.start + text.length;
    if (c.kind === 's') { text = toDisplay(c.ins); pos = cx.start + text.length - c.back; } // ((2.2.0, S2) a symbol: what its key types (QRF-48: as the number format, comb(; ))
    if (c.kind === 'f') {
      if (v[cx.end] !== '(') text += '()';
      pos += 1; // between the parentheses
    }
    if (cx.end === v.length && pos < cx.start + text.length) { // ((NG-658) a function, at the end: put in as its key does. In the textbook input its caret came after the brackets, and 3 typed then gave sin()3)
      exprEl.value = v.slice(0, cx.start); exprEl.setSelectionRange(cx.start, cx.start);
      exprChanged();
      insert(text, cx.start + text.length - pos);
    } else {
      exprEl.value = v.slice(0, cx.start) + text + v.slice(cx.end);
      exprEl.setSelectionRange(pos, pos);
      exprChanged();
    }
    showSuggest([]);
    focusExpr();
  }
  // ---- (1.16.0, feature/arg-hints, the owner's request of 11-23 11:16) the arguments of a function while it is typed:
  // after a name of ARG_FUNCS and "(", a row where the suggestions are (above the keys) shows its arguments (the one
  // the caret is in, bold), what it does and an example; ✕ hides it for this call; the setting "arg_hints" turns it
  // off. It only reads the field (the caret and the text before it): nothing is typed, and the row takes no focus.
  // The words of the arguments; the functions: [arguments ('?' optional, '…' more of the same), what it does, example]
  const ARG_WORDS = () => ({
    angle: tr('t.angle.11a921', 'angle', '角度'),
    value: tr('t.value.f32b67', 'value', '値'),
    base: tr('t.base.1405df', 'base', '底'),
    exponent: tr('t.exponent.69cc84', 'exponent', '指数'),
    decimals: tr('t.decimals.80dafc', 'decimals', '小数の桁数'),
    dividend: tr('t.number.53b0a1', 'number', '割られる数'),
    divisor: tr('t.divisor.d1f6db', 'divisor', '割る数'),
    term: tr('t.term.2a4c3b', 'term', '項の式'),
    factorx: tr('t.factor.7a7bc4', 'factor', '因数の式'),
    from: tr('t.from.0b1e95', 'from', '始め'),
    to: tr('t.to.4374aa', 'to', '終わり'),
    variable: tr('t.variable.b46d01', 'variable', '変数'),
    expr: tr('t.expression.ec9814', 'expression', '式'),
    order: tr('t.order.cce55e', 'order', '階数'),
    lower: tr('t.lower-limit.77362a', 'lower limit', '下端'),
    upper: tr('t.upper-limit.118441', 'upper limit', '上端'),
    approach: tr('t.value-approached.ffefbd', 'value approached', '近づける値'),
    direction: tr('t.direction.57077e', 'direction', '向き'),
    equation: tr('t.equation.eba01c', 'equation', '方程式'),
    center: tr('t.center.305047', 'center', '中心'),
    degree: tr('t.degree.7955b9', 'degree', '次数'),
    matrix: tr('t.matrix.bf2f74', 'matrix', '行列'),
    vector1: tr('t.vector-1.12e3ed', 'vector 1', 'ベクトル 1'),
    vector2: tr('t.vector-2.0441ed', 'vector 2', 'ベクトル 2'),
    data: tr('t.data.a17c9a', 'data', 'データ'),
    mean: tr('t.mean.a442d2', 'mean μ', '平均 μ'),
    sd: tr('t.standard-deviation.ded2b4', 'standard deviation σ', '標準偏差 σ'),
    cumulative: tr('t.cumulative-1.fed3d3', 'cumulative (1)', '累積（1）'),
    prob: tr('t.probability-p.6636e6', 'probability P', '確率 P'),
    successes: tr('t.successes-k.56c2cd', 'successes k', '成功の回数 k'),
    trials: tr('t.trials-n.92e729', 'trials n', '試行の回数 n'),
    p: tr('t.probability-p.6784c0', 'probability p', '確率 p'),
    rate: tr('t.mean-number.ee481a', 'mean number λ', '平均の回数 λ'),
    dfv: tr('t.degrees-of-freedom.7cf5fb', 'degrees of freedom ν', '自由度 ν'),
    dfk: tr('t.degrees-of-freedom-k.321473', 'degrees of freedom k', '自由度 k'),
    percent: tr('t.percent.56b249', 'percent', 'パーセント'),
    sidea: tr('t.side-a.3f8dcd', 'side a', '辺 a'),
    sideb: tr('t.side-b.bf75bb', 'side b', '辺 b'),
  });
  // ((2.2.1, M4-1, the owner's decision of 12-22) the example of a function of angles is written for the unit set (a: 'rad', 'deg' or
  // 'gra'), as = gives it: "atan(1) = π/4" in radians, 45 in degrees; in a limit or a series the angle has its unit, rad
  const ARG_FUNCS = (a, by = (rad, deg, gra) => (a === 'deg' ? deg : a === 'gra' ? gra : rad), R = (t) => QalcCore.angles.radians(t, a)) => ({
    sin: ['angle', tr('t.sine-of-an-angle-radians-or.482eab', 'Sine of an angle (radians or degrees: the chip at the top)', '角度の正弦（ラジアンか度かは上のボタンのとおり）'), by('sin(π/6) = 1/2', 'sin(30) = 1/2', 'sin(100/3) = 1/2')],
    cos: ['angle', tr('t.cosine-of-an-angle.07e822', 'Cosine of an angle', '角度の余弦'), by('cos(π/3) = 1/2', 'cos(60) = 1/2', 'cos(200/3) = 1/2')],
    tan: ['angle', tr('t.tangent-of-an-angle.1ff5ab', 'Tangent of an angle', '角度の正接'), by('tan(π/4) = 1', 'tan(45) = 1', 'tan(50) = 1')],
    asin: ['value', tr('t.the-angle-whose-sine-is-the.97e3e2', 'The angle whose sine is the value', '正弦がその値になる角度'), 'asin(1/2) = ' + by('π/6', '30', '100/3')],
    acos: ['value', tr('t.the-angle-whose-cosine-is.f6909a', 'The angle whose cosine is the value', '余弦がその値になる角度'), 'acos(1/2) = ' + by('π/3', '60', '200/3')],
    atan: ['value', tr('t.the-angle-whose-tangent-is.91d096', 'The angle whose tangent is the value', '正接がその値になる角度'), 'atan(1) = ' + by('π/4', '45', '50')],
    atan2: ['y x', tr('t.the-angle-of-the-point-x-y.53d013', 'The angle of the point (x, y) from the x axis', '点 (x, y) の x 軸からの角度'), 'atan2(1, 1) = ' + by('π/4', '45', '50')],
    sinh: ['value', tr('t.hyperbolic-sine.6cd3a7', 'Hyperbolic sine', '双曲線正弦'), 'sinh(0) = 0'],
    cosh: ['value', tr('t.hyperbolic-cosine.1f8503', 'Hyperbolic cosine', '双曲線余弦'), 'cosh(0) = 1'],
    tanh: ['value', tr('t.hyperbolic-tangent.919737', 'Hyperbolic tangent', '双曲線正接'), 'tanh(0) = 0'],
    ln: ['value', tr('t.natural-logarithm-base-e.b8d93d', 'Natural logarithm (base e)', '自然対数（底は e）'), 'ln(e^2) = 2'],
    log: ['value base?', tr('t.logarithm-in-a-base-e-when.c571e6', 'Logarithm in a base (e when left out)', '底を決めた対数（省くと底は e）'), 'log(8, 2) = 3'],
    log10: ['value', tr('t.common-logarithm-base-10.f827ff', 'Common logarithm (base 10)', '常用対数（底は 10）'), 'log10(1000) = 3'],
    log2: ['value', tr('t.logarithm-in-base-2.4d0cde', 'Logarithm in base 2', '底が 2 の対数'), 'log2(8) = 3'],
    exp: ['exponent', tr('t.e-to-the-power-of-the.3b4c59', 'e to the power of the exponent', 'e の指数乗'), 'exp(1) = e'],
    sqrt: ['value', tr('t.square-root.47a327', 'Square root', '平方根'), 'sqrt(16) = 4'],
    cbrt: ['value', tr('t.cube-root-also-of-a-negative.273b47', 'Cube root (also of a negative number)', '立方根（負の数も）'), 'cbrt(−27) = −3'],
    root: ['value n', tr('t.the-n-th-root.93a2b7', 'The n-th root', 'n 乗根'), 'root(32, 5) = 2'],
    abs: ['value', tr('t.absolute-value-distance-from.a7b44f', 'Absolute value (distance from 0)', '絶対値（0 からの距離）'), 'abs(−3) = 3'],
    round: ['value decimals?', tr('t.rounds-to-that-many-decimals.eeb2af', 'Rounds to that many decimals (0 when left out)', 'その桁数の小数に四捨五入（省くと整数）'), 'round(3.14159, 2) = 3.14'],
    floor: ['value', tr('t.rounds-down-to-a-whole.6cd434', 'Rounds down to a whole number', '小さいほうの整数に切り捨て'), 'floor(2.7) = 2'],
    ceil: ['value', tr('t.rounds-up-to-a-whole-number.5762bf', 'Rounds up to a whole number', '大きいほうの整数に切り上げ'), 'ceil(2.1) = 3'],
    trunc: ['value', tr('t.drops-the-decimals-toward-0.7bbe2c', 'Drops the decimals (toward 0)', '小数を切り捨て（0 の向きへ）'), 'trunc(−2.7) = −2'],
    mod: ['dividend divisor', tr('t.remainder-of-a-division-with.3f2ce3', 'Remainder of a division (with the sign of the divisor)', '割り算の余り（符号は割る数と同じ）'), 'mod(17, 5) = 2'],
    rem: ['dividend divisor', tr('t.remainder-of-a-division-with.2a047b', 'Remainder of a division (with the sign of the number)', '割り算の余り（符号は割られる数と同じ）'), 'rem(−7, 3) = −1'],
    gcd: ['a b …', tr('t.greatest-common-divisor.220220', 'Greatest common divisor', '最大公約数'), 'gcd(12, 18) = 6'],
    lcm: ['a b …', tr('t.least-common-multiple.7c1091', 'Least common multiple', '最小公倍数'), 'lcm(4, 6) = 12'],
    comb: ['n k', tr('t.combinations-ways-to-choose.c102e4', 'Combinations: ways to choose k of n (nCk)', '組合せ：n 個から k 個を選ぶ数（nCk）'), 'comb(5, 2) = 10'],
    binomial: ['n k', tr('t.binomial-coefficient-n.3b3549', 'Binomial coefficient (n choose k)', '二項係数（nCk）'), 'binomial(5, 2) = 10'],
    perm: ['n k', tr('t.permutations-ways-to-line-up.d4a12f', 'Permutations: ways to line up k of n (nPk)', '順列：n 個から k 個を並べる数（nPk）'), 'perm(5, 2) = 20'],
    factorial: ['n', tr('t.factorial-n-1-2-n.47ab9e', 'Factorial n! = 1 × 2 × … × n', '階乗 n! = 1 × 2 × … × n'), 'factorial(5) = 120'],
    sum: ['term from to variable?', tr('t.sum-of-the-term-with-the.e5f1ea', 'Sum of the term with the variable from … to … (x when left out)', '変数を始めから終わりまで変えた項の和（変数を省くと x）'), 'sum(x^2, 1, 10) = 385'],
    product: ['factorx from to variable?', tr('t.product-of-the-factor-with.c3fe27', 'Product of the factor with the variable from … to …', '変数を始めから終わりまで変えた因数の積'), 'product(x, 1, 5) = 120'],
    diff: ['expr variable? order?', tr('t.derivative-the-order-2-for.0893a2', 'Derivative (the order: 2 for the second derivative)', '導関数（階数を 2 にすると 2 階微分）'), 'diff(x^3, x) = 3x²'],
    integrate: ['expr lower? upper? variable?', tr('t.integral-with-the-limits-a.edc4d3', 'Integral: with the limits a number, without them a function + C', '積分：上下端があれば定積分、なければ不定積分（+ C）'), 'integrate(x^2, 0, 1) = 1/3'],
    limit: ['expr approach variable? direction?', tr('t.limit-as-the-variable.275fbf', 'Limit as the variable approaches the value (direction 1: from above, −1: from below)', '変数を値に近づけたときの極限（向き 1 は上から、−1 は下から）'), R('limit(sin(x)/x, 0)') + ' = 1'],
    solve: ['equation variable?', tr('t.solves-an-equation-for-x.101e6a', 'Solves an equation (for x when the variable is left out)', '方程式を解く（変数を省くと x について）'), 'solve(2x + 1 = 7) = 3'],
    dsolve: ['equation', tr('t.solves-a-differential.288bb4', 'Solves a differential equation in y and x', 'y と x の微分方程式を解く'), 'dsolve(diff(y, x) = 2y) = C e^(2x)'],
    factor: ['value', tr('t.factors-a-number-into-primes.a73499', 'Factors a number into primes, or a polynomial', '数を素因数に、多項式を因数に分解'), 'factor(x^2 − 1) = (x + 1)(x − 1)'],
    taylor: ['expr variable? center? degree?', tr('t.taylor-polynomial-x-0-and-5.6eb618', 'Taylor polynomial (x, 0 and 5 when left out)', 'テイラー多項式（省くと x、中心 0、次数 5）'), R('taylor(sin(x), x, 0, 5)') + ' = x − x³/6 + x⁵/120'],
    det: ['matrix', tr('t.determinant-of-a-square.c1e486', 'Determinant of a square matrix', '正方行列の行列式'), 'det([1, 2; 3, 4]) = −2'],
    inverse: ['matrix', tr('t.inverse-of-a-square-matrix.08604d', 'Inverse of a square matrix', '正方行列の逆行列'), 'inverse([1, 2; 3, 4]) = [−2, 1; 3/2, −1/2]'],
    transpose: ['matrix', tr('t.rows-and-columns-swapped.7d4d77', 'Rows and columns swapped', '行と列を入れ替えた行列'), 'transpose([1, 2; 3, 4]) = [1, 3; 2, 4]'],
    dot: ['vector1 vector2', tr('t.dot-product-of-two-vectors.43b7e2', 'Dot product of two vectors', '2 つのベクトルの内積'), 'dot([1, 2, 3], [4, 5, 6]) = 32'],
    cross: ['vector1 vector2', tr('t.cross-product-of-two-3d.51b61b', 'Cross product of two 3D vectors', '2 つの 3 次元ベクトルの外積'), 'cross([1, 0, 0], [0, 1, 0]) = [0, 0, 1]'],
    mean: ['data', tr('t.mean-average-of-the-data.a9e23e', 'Mean (average) of the data', 'データの平均'), 'mean([1, 2, 3, 4]) = 2.5'],
    median: ['data', tr('t.median-the-middle-value.33f873', 'Median: the middle value', '中央値：真ん中の値'), 'median([3, 1, 2]) = 2'],
    stdev: ['data', tr('t.standard-deviation-of-a.35d6e0', 'Standard deviation of a sample (divided by n − 1)', '標本の標準偏差（n − 1 で割る）'), 'stdev([2, 4, 4, 4, 5, 5, 7, 9]) ≈ 2.138'],
    var: ['data', tr('t.variance-of-a-sample-divided.fb53bb', 'Variance of a sample (divided by n − 1)', '標本の分散（n − 1 で割る）'), 'var([1, 2, 3, 4]) = 5/3'],
    min: ['data', tr('t.the-smallest-value.db5226', 'The smallest value', 'いちばん小さい値'), 'min([3, 1, 2]) = 1'],
    max: ['data', tr('t.the-largest-value.eacbe5', 'The largest value', 'いちばん大きい値'), 'max([3, 1, 2]) = 3'],
    percentile: ['data percent', tr('t.the-value-below-which-that.acd1b5', 'The value below which that percent of the data lies', 'データを小さい順に並べて、下からその割合（%）の位置にある値'), 'percentile([1, 2, 3, 4, 5], 50) = 3'],
    normdist: ['value mean? sd? cumulative?', tr('t.normal-distribution-the.99d353', 'Normal distribution: the density, or P(X ≤ x) with 1 at the end', '正規分布：密度、最後を 1 にすると P(X ≤ x)'), 'normdist(1.96, 0, 1, 1) ≈ 0.975'],
    normdistinv: ['prob mean? sd?', tr('t.the-x-with-p-x-x-p-in-a.d58064', 'The x with P(X ≤ x) = P in a normal distribution', '正規分布で P(X ≤ x) = P となる x'), 'normdistinv(0.975) ≈ 1.96'],
    binomdist: ['successes trials p cumulative?', tr('t.binomial-distribution-p-x-k.01c46f', 'Binomial distribution: P(X = k), or P(X ≤ k) with 1 at the end', '二項分布：P(X = k)、最後を 1 にすると P(X ≤ k)'), 'binomdist(3, 10, 0.5) ≈ 0.117'],
    poisson: ['value rate cumulative?', tr('t.poisson-distribution-p-x-k.684acc', 'Poisson distribution: P(X = k), or P(X ≤ k) with 1 at the end', 'ポアソン分布：P(X = k)、最後を 1 にすると P(X ≤ k)'), 'poisson(2, 3) ≈ 0.224'],
    tdist: ['value dfv cumulative?', tr('t.student-s-t-distribution-the.0cf151', 'Student’s t distribution: the density, or P(X ≤ x) with 1 at the end', 't 分布：密度、最後を 1 にすると P(X ≤ x)'), 'tdist(2, 10, 1) ≈ 0.963'],
    chisqdist: ['value dfk cumulative?', tr('t.distribution-the-density-or.d645c7', 'χ² distribution: the density, or P(X ≤ x) with 1 at the end', 'χ² 分布：密度、最後を 1 にすると P(X ≤ x)'), 'chisqdist(7.81, 3, 1) ≈ 0.950'],
    hypot: ['sidea sideb', tr('t.the-hypotenuse-a-b.948ee5', 'The hypotenuse √(a² + b²)', '斜辺 √(a² + b²)'), 'hypot(3, 4) = 5'],
    isprime: ['n', tr('t.1-when-the-number-is-prime.04c3ad', '1 when the number is prime, else 0', '素数なら 1、そうでなければ 0'), 'isprime(97) = 1'],
  });
  const HINT_NAMES = ARG_FUNCS('rad'); // ((2.3.0) localName)
  const ARG_ALIAS = {'arcsin': 'asin', 'arccos': 'acos', 'arctan': 'atan', 'inv': 'inverse'};
  const ahEl = $('#arghint');
  let ahHidden = ''; // the call whose hint was closed with ✕ ("name@position of its parenthesis")
  let ahOpen = ''; // ((2.0.0) on a small screen: the call whose hint was opened (▾)
  // the function call the caret is in: { name, open (the index of its "("), arg (which argument, from 0) } or null
  function argContext() {
    const v = exprEl.value, s = exprEl.selectionStart;
    if (s === undefined || s === null || s !== exprEl.selectionEnd || s > 2000) return null;
    const sep = argSep().trim();
    let depth = 0, commas = 0;
    for (let i = s - 1; i >= 0; i--) {
      const c = v[i];
      if (c === ')' || c === ']') depth++;
      else if (c === '[') { if (depth) depth--; else commas = 0; } // (inside a vector: the argument it is)
      else if (c === '(') {
        if (depth) { depth--; continue; }
        const m = /([\p{L}_][\p{L}\p{N}_]*)\s*$/u.exec(v.slice(Math.max(0, i - 40), i));
        if (!m) { commas = 0; continue; } // (a plain parenthesis: the call around it)
        return { name: m[1], open: i, arg: commas };
      } else if (c === sep && !depth) commas++;
    }
    return null;
  }
  function updateArgHint() {
    if (!ahEl) return;
    const { arg_hints: hints, angle } = S;
    const cx = hints === false || CF.id || histSel ? null : argContext();
    const F = cx ? ARG_FUNCS(angle) : null;
    const key = cx ? (own(F, cx.name) ? cx.name : own(ARG_ALIAS, cx.name) ? ARG_ALIAS[cx.name] : '') : '';
    const id = cx ? cx.name + '@' + cx.open : '';
    if (ahHidden && id !== ahHidden) ahHidden = ''; // (closed for that call only: once the caret leaves it, it shows again)
    if (!key || id === ahHidden) { if (!ahEl.hidden) { ahEl.hidden = true; ahEl.textContent = ''; } return; }
    const [args, desc, ex] = F[key], W = ARG_WORDS();
    const parts = args.split(' '), more = parts[parts.length - 1] === '…';
    const at = more && cx.arg >= parts.length - 1 ? parts.length - 2 : cx.arg;
    const sig = el('div', { class: 'ah-sig' }, el('span', { class: 'ah-name', text: cx.name }), '(');
    parts.forEach((p, i) => {
      if (i) sig.append(argSep());
      const opt = /\?$/.test(p), w = p.replace(/\?$/, ''), word = p === '…' ? '…' : own(W, w) ? W[w] : w;
      const t = opt ? '[' + word + ']' : word;
      sig.append(i === at ? el('b', { text: t }) : t);
    });
    sig.append(')');
    const close = tapButton({ class: 'ah-x', type: 'button', text: '✕', 'aria-label': tr('t.close-the-hint.3fd09a', 'Close the hint', 'ヒントを閉じる') }, () => { ahHidden = id; ahEl.hidden = true; ahEl.textContent = ''; });
    ahEl.textContent = '';
    // ((2.0.0, the review of 12-07 15:52, 17) on a small screen (or with large text) the hint is one line, its description and example
    // opened with a tap on it (▾), so that the history keeps its answers (at 320 × 640 it left 12 px)
    const small = window.innerHeight < 720 || textScale() > 1.15, open = !small || ahOpen === id;
    const moreB = small ? tapButton({ class: 'ah-more', type: 'button', text: open ? '▴' : '▾', 'aria-expanded': String(open), 'aria-label': open ? tr('t.less.526cb7', 'Less', '閉じる') : tr('t.more-about-it.615e06', 'More about it', '説明を開く') }, () => { ahOpen = open ? '' : id; updateArgHint(); }) : null;
    ahEl.classList.toggle('ah-small', small && !open);
    ahEl.append(el('div', { class: 'ah-top' }, sig, moreB || '', close));
    if (open) ahEl.append(el('div', { class: 'ah-desc', text: desc }), el('div', { class: 'ah-ex', text: tr('t.e-g.ceb8a4', 'e.g. ', '例：') + toDisplay(ex) }));
    if (small && !open) sig.addEventListener('click', () => { ahOpen = id; updateArgHint(); });
    ahEl.hidden = false;
  }
  // (a touch on the row keeps the caret in the field)
  if (ahEl) ahEl.addEventListener('pointerdown', (e) => { if (!e.target.closest('.ah-x')) e.preventDefault(); });
  onScreen(5, () => { if (ahEl && !ahEl.hidden) updateArgHint(); });
  // typed: the last change was typed with the phone's keyboard. The on-screen keys write whole
  // names, so for them only the conversions after "to" are offered.
  function updateSuggest(typed) {
    const seq = sugGen.next();
    updateArgHint(); // (1.16.0: the arguments of the function the caret is in)
    const ask = QC.ends.asked(); if (ask) { showSuggest(...ask); return; } // (I1)
    const cx = sugContext();
    if (!cx || /^to$/i.test(cx.word) || (!cx.conv && (!typed || !cx.word))) { showSuggest([]); return; }
    const mine = cx.conv ? [] : ownChips(cx.word);
    if (!cx.conv && cx.word.length < 2) { showSuggest(mine, cx); return; }
    if (!sugData) {
      showSuggest(mine, cx);
      if (engineReady) loadSugData().then(() => { if (sugGen.current(seq) && sugData) updateSuggest(typed); });
      return;
    }
    const chips = cx.word ? nameChips(cx.word, cx.conv, cx.conv ? unitCategory(cx.src) : '') : conversionChips(cx.src);
    // ((NG-657) letters that are factors before the word: 2πsi, xsq, anssi had no suggestions)
    const own = !chips.length && !cx.conv && QalcCore.typed.factorsFirst(cx.word);
    if (own) { cx.start += own; cx.word = cx.word.slice(own); chips.push(...nameChips(cx.word, false, '')); }
    showSuggest(mine.concat(chips.filter((c) => !mine.some((m) => m.text === c.text && m.kind === c.kind))).slice(0, 10), cx);
  }
