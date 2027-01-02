  // ------------------------------------------------- display digits per screen (feature/screen-digits)
  // Each tool keeps its own number of digits (qalc.digits.<screen>): "Recommended" (automatic: a digit or
  // two more than is usually needed, nothing added to values that are exact), n significant digits, or n
  // decimals, with the trailing zeros kept (2.50, the default when digits are chosen) or dropped (2.5). The
  // shapes tool (with the tanks), "Solid from a profile" and the graph share one setting instead, that of 1.12.0
  // (D7, S.digits: digitsGroupRows), with its kinds of quantity, the 3D picture, the rounding and the tables
  // saved as CSV; it is opened in the same way (⋯ "Digits shown…", and the list in the settings). The
  // calculator, the forms and the notes keep the setting "Precision".
  // The engine works with 12 digits more than are shown (4 near the limit of its precision; numeric integration
  // 4, 24 at most), and the result is rounded on its digits as a string (never through a JavaScript number).
  // Limits: the shown digits are at most the precision of the engine − 4 (996 without QCalc Pro); 20 for the
  // values found by numeric integration (30 digits and more take much longer and are no more certain); 12 for
  // the values worked out in JavaScript (a double has about 16 digits: 4 are kept in reserve).
  const DIGITS_GUARD = 4, ENGINE_GUARD = 12, JS_DIGITS = 12, INT_DIGITS = 20, INT_PRECISION = 24;
  // [key, title, kind] of the list: kind 'js' (calculated in JavaScript), 'engine', or 'group' (the shared digits)
  const DIGIT_SCREENS = () => [
    ['price', tr('t.price-discount-and-tax.5d36b8', 'Price: discount and tax', '値段：割引と税'), 'js'],
    ['percent', tr('t.percentages.8c2dd5', 'Percentages', '割合'), 'js'],
    ['unitprice', tr('t.unit-price-which-is-cheaper.5580c5', 'Unit price: which is cheaper', '単価の比較'), 'js'],
    ['split', tr('t.split-the-bill.44f815', 'Split the bill', '割り勘'), 'js'],
    ['loan', tr('t.loan.36c71e', 'Loan', 'ローン'), 'js'],
    ['savings', tr('t.savings-and-compound.b04ce3', 'Savings and compound interest', '積立と複利'), 'js'],
    ['pnl', tr('t.stock-profit-and-loss.806fd9', 'Stock profit and loss', '株の損益と税'), 'js'],
    ['avgcost', tr('t.average-cost.8b719d', 'Average cost', '平均取得単価'), 'js'],
    ['margin', tr('t.margin-maintenance-ratio.75d12a', 'Margin: maintenance ratio', '信用取引：維持率と追証'), 'js'],
    ['possize', tr('t.position-size-from-a-stop.65a900', 'Position size from a stop', '損切りから株数'), 'js'],
    ['yield', tr('t.yield-per-pbr-growth.00136d', 'Yield, PER, PBR, growth', '利回り・PER・PBR・複利'), 'js'],
    ['carry', tr('t.margin-interest-and-lending.738625', 'Margin interest and lending fee', '金利・貸株料（日割り）'), 'js'],
    ['fxstock', tr('t.foreign-stocks-in-your-money.633222', 'Foreign stocks in your money', '外国株を自国通貨で'), 'js'],
    ['stats', tr('t.statistics.2086b2', 'Statistics', '統計'), 'js'],
    ['convert', tr('t.convert-units-and-currencies.7e4c55', 'Convert units and currencies', '単位・通貨の換算'), 'engine'],
    ['sections', tr('t.volume-from-measured-values.19beec', 'Volume from measured values', '測った値から体積'), 'engine'],
    ['solids', tr('t.shapes-tanks-solids-and-the.9c2c27', 'Shapes, tanks, solids and the graph (shared)', '図形・容器・立体・グラフ（共通）'), 'group']
  ];
  // the places that use the shared digits, and what their numbers are: 'integral' (the graph: numeric
  // integration, and its exact values), 'engine' (the answers of the engine), 'js' (worked out in JavaScript);
  // "solid" is "Make a solid" of the graph
  const DIGIT_GROUP = { solids: 'engine', graph: 'integral', solid: 'integral', shapes: 'engine', profile: 'js' };
  const inGroup = (key) => Object.prototype.hasOwnProperty.call(DIGIT_GROUP, key);
  const digitScreen = (key) => (inGroup(key) ? ['solids', DIGIT_SCREENS().find((s) => s[0] === 'solids')[1], DIGIT_GROUP[key]] : DIGIT_SCREENS().find((s) => s[0] === key) || [key, key, 'engine']);
  // what is chosen: null (recommended) or { m: 'sig' | 'dec', n, zeros, round } (for the shared digits, of a kind
  // of quantity when each has its own)
  function digitsChosen(key, kind) {
    if (inGroup(key)) {
      const d = digits(), k = d.per && kind && d.kinds[kind] ? d.kinds[kind] : d;
      if (k.mode !== 'dec' && k.mode !== 'sig') return null;
      return { m: k.mode, n: k.n, zeros: d.zeros, round: d.round };
    }
    const d = store.get('qalc.digits.' + key, null);
    if (!d || (d.m !== 'sig' && d.m !== 'dec') || !(d.n >= 0)) return null;
    return { m: d.m, n: Math.min(Math.round(d.n), digitsMax(key, d.m)), zeros: d.zeros !== false, round: 'half' };
  }
  // true when a screen does not use its default (the mark "changed")
  const digitsIsChanged = (key) => (inGroup(key) ? digitsGroupChanged() : !!digitsChosen(key));
  // the most digits that can be chosen (significant digits; decimals for 'dec')
  function digitsMax(key, m) {
    if (digitScreen(key)[2] === 'js' && !inGroup(key)) return JS_DIGITS;
    return Math.max(2, maxPrecision() - DIGITS_GUARD);
  }
  const DIGITS_MIN = { sig: 1, dec: 0 };
  // The money of the device's region (not of the language: a Japanese text on a phone in Germany counts in
  // euros), and its decimals as Intl gives them (0 for the yen, 2 for the dollar, 3 for the Kuwaiti dinar;
  // the Taiwan dollar is written without decimals in practice). Until this the decimals came from the
  // language (MONEY_DEC: 0 for Japanese, Korean, Chinese, otherwise 2). (Bulgaria: the euro since January 2026.)
  const REGION_CURRENCY = (() => {
    const m = {};
    ('AD:EUR AE:AED AF:AFN AG:XCD AI:XCD AL:ALL AM:AMD AO:AOA AR:ARS AS:USD AT:EUR AU:AUD AW:AWG AX:EUR AZ:AZN BA:BAM BB:BBD BD:BDT ' +
     'BE:EUR BF:XOF BG:EUR BH:BHD BI:BIF BJ:XOF BL:EUR BM:BMD BN:BND BO:BOB BQ:USD BR:BRL BS:BSD BT:BTN BW:BWP BY:BYN BZ:BZD CA:CAD ' +
     'CC:AUD CD:CDF CF:XAF CG:XAF CH:CHF CI:XOF CK:NZD CL:CLP CM:XAF CN:CNY CO:COP CR:CRC CU:CUP CV:CVE CW:ANG CX:AUD CY:EUR CZ:CZK ' +
     'DE:EUR DJ:DJF DK:DKK DM:XCD DO:DOP DZ:DZD EC:USD EE:EUR EG:EGP ER:ERN ES:EUR ET:ETB FI:EUR FJ:FJD FK:FKP FM:USD FO:DKK FR:EUR ' +
     'GA:XAF GB:GBP GD:XCD GE:GEL GF:EUR GG:GBP GH:GHS GI:GIP GL:DKK GM:GMD GN:GNF GP:EUR GQ:XAF GR:EUR GT:GTQ GU:USD GW:XOF GY:GYD ' +
     'HK:HKD HN:HNL HR:EUR HT:HTG HU:HUF ID:IDR IE:EUR IL:ILS IM:GBP IN:INR IQ:IQD IR:IRR IS:ISK IT:EUR JE:GBP JM:JMD JO:JOD JP:JPY ' +
     'KE:KES KG:KGS KH:KHR KI:AUD KM:KMF KN:XCD KP:KPW KR:KRW KW:KWD KY:KYD KZ:KZT LA:LAK LB:LBP LC:XCD LI:CHF LK:LKR LR:LRD LS:LSL ' +
     'LT:EUR LU:EUR LV:EUR LY:LYD MA:MAD MC:EUR MD:MDL ME:EUR MF:EUR MG:MGA MH:USD MK:MKD ML:XOF MM:MMK MN:MNT MO:MOP MP:USD MQ:EUR ' +
     'MR:MRU MS:XCD MT:EUR MU:MUR MV:MVR MW:MWK MX:MXN MY:MYR MZ:MZN NA:NAD NC:XPF NE:XOF NF:AUD NG:NGN NI:NIO NL:EUR NO:NOK NP:NPR ' +
     'NR:AUD NU:NZD NZ:NZD OM:OMR PA:PAB PE:PEN PF:XPF PG:PGK PH:PHP PK:PKR PL:PLN PM:EUR PN:NZD PR:USD PS:ILS PT:EUR PW:USD PY:PYG ' +
     'QA:QAR RE:EUR RO:RON RS:RSD RU:RUB RW:RWF SA:SAR SB:SBD SC:SCR SD:SDG SE:SEK SG:SGD SH:SHP SI:EUR SK:EUR SL:SLE SM:EUR SN:XOF ' +
     'SO:SOS SR:SRD SS:SSP ST:STN SV:USD SX:ANG SY:SYP SZ:SZL TC:USD TD:XAF TG:XOF TH:THB TJ:TJS TK:NZD TL:USD TM:TMT TN:TND TO:TOP ' +
     'TR:TRY TT:TTD TV:AUD TW:TWD TZ:TZS UA:UAH UG:UGX UM:USD US:USD UY:UYU UZ:UZS VA:EUR VC:XCD VE:VES VG:USD VI:USD VN:VND VU:VUV ' +
     'WF:XPF WS:WST XK:EUR YE:YER YT:EUR ZA:ZAR ZM:ZMW ZW:USD').split(' ').forEach((p) => { m[p.slice(0, 2)] = p.slice(3); });
    return m;
  })();
  // the country of the device's first locale ("es-MX": MX; "" when it names none: "es", "es-419"): the one reader of it, for the money and the tax
  function deviceRegion() {
    const m = String(deviceLocale() || '').match(/[-_]([A-Za-z]{2})(?=$|[-_])/g);
    return (m && m.map((x) => x.slice(1).toUpperCase()).find((r) => REGION_CURRENCY[r])) || '';
  }
  // the currency of the region: from the device's first locale ("de-DE" → EUR); a locale without a region
  // ("en") falls back on the language (ja JPY, ko KRW, zh-TW TWD, otherwise USD)
  function regionCurrency() {
    const reg = deviceRegion();
    if (reg) return REGION_CURRENCY[reg];
    const lang = String(deviceLocale() || '').toLowerCase();
    return /^ja/.test(lang) ? 'JPY' : /^ko/.test(lang) ? 'KRW' : /^zh.*(tw|hant)/.test(lang) ? 'TWD' : /^pt/.test(lang) ? 'BRL' : /^(id|in)\b/.test(lang) ? 'IDR' : /^it/.test(lang) ? 'EUR'
      : { ja: 'JPY', ko: 'KRW', 'zh-TW': 'TWD', 'pt-BR': 'BRL', id: 'IDR', it: 'EUR' }[LANG] || 'USD';
  }
  // the decimals of a currency (its smallest unit): Intl's, the Taiwan dollar 0
  function currencyDecimals(c) {
    if (c === 'TWD') return 0;
    try { const d = new Intl.NumberFormat('en', { style: 'currency', currency: c }).resolvedOptions().maximumFractionDigits; return d >= 0 && d <= 4 ? d : 2; } catch (e) { return 2; }
  }
  let moneyCur = null; QC.give.mine = regionCurrency;
  const MONEY = () => { if (!moneyCur) { const c = regionCurrency(); moneyCur = { cur: c, dec: currencyDecimals(c) }; } return moneyCur; };
  Object.assign(QC, { moneyCode: () => MONEY().cur, today: () => QalcCore.clock.localDay(clock.date()) }); // (the keys of a box for a sum, and for a date: qc-keys.js)
  // ---- rounding on the digits of a number written in decimal
  // s: "−1234.5678", "1.25E−7", "1.2345e+21", "12,345.6" (groups with ","); m 'sig' (n significant digits) or
  // 'dec' (n decimals); minDec: at least this many decimals (when the digits are there); zeros: the zeros at
  // the end kept and added up to n (2.50, 1.000000000), else none (2.5, 1: also those that rounding leaves);
  // noPad: none added (a value whose digits are not all known: the graph's sums), those of rounding kept;
  // how: 'half' (half up), 'down' (towards 0) or 'up' (away from 0), on the digits themselves. Returns a plain
  // number in the engine's form ("-" sign, "." point, no groups), with "E" only when it is very large or very
  // small, or null.
  function roundDigits(s, m, n, zeros, minDec, noPad, how) {
    const t = String(s).trim().replace(/−/g, '-').replace(/,/g, '').replace(/×\s*10\^/, 'E');
    const x = t.match(/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/);
    if (!x || (!x[2] && !x[3])) return null;
    const neg = x[1] === '-';
    let digits = (x[2] || '') + (x[3] || ''), point = (x[2] || '').length + (x[4] ? Number(x[4]) : 0);
    const zero = () => (zeros && !noPad && m === 'dec' && n > 0 ? '0.' + '0'.repeat(n) : '0');
    // without the zeros in front (the point moves with them)
    const lead = digits.match(/^0*/)[0].length;
    if (lead === digits.length) return zero();
    digits = digits.slice(lead); point -= lead;
    // how many digits are kept
    let keep = m === 'sig' ? n : point + n;
    if (m === 'sig' && minDec > 0) keep = Math.max(keep, point + minDec);
    if (keep < 0) {
      // (nothing left but a 1 at the last place kept, when rounded up)
      if (how !== 'up' || m !== 'dec') return zero();
      digits = '1'; point = 1 - n;
    } else if (keep < digits.length) {
      const rest = digits.slice(keep);
      const up = how === 'down' ? false : how === 'up' ? /[1-9]/.test(rest) : rest.charCodeAt(0) >= 53; // "5" to "9": up
      const d = digits.slice(0, keep).split('');
      if (up) {
        let i = d.length - 1;
        while (i >= 0 && d[i] === '9') { d[i] = '0'; i--; }
        if (i < 0) { d.unshift('1'); point++; if (m === 'sig' && d.length > n) d.pop(); } else d[i] = String(Number(d[i]) + 1);
      }
      digits = d.join('');
      if (!digits.replace(/0/g, '')) return zero();
    } else if (zeros && !noPad) {
      // the zeros asked for (only for values not known to be exact: the caller decides)
      const want = m === 'sig' ? Math.max(n, minDec > 0 ? point + minDec : 0) : point + n;
      if (want > digits.length) digits += '0'.repeat(want - digits.length);
    }
    // written out: plain up to 21 digits before the point and 20 zeros after it, else with E
    let out;
    if (point > 21 || point < -20) {
      let mant = digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '');
      if (!zeros) mant = mant.replace(/\.\d+$/, QalcCore.numbers.cutPoint);
      out = mant + 'E' + (point - 1);
    } else {
      let int, frac;
      if (point <= 0) { int = '0'; frac = '0'.repeat(-point) + digits; } else if (point >= digits.length) { int = digits + '0'.repeat(point - digits.length); frac = ''; } else { int = digits.slice(0, point); frac = digits.slice(point); }
      if (!zeros) frac = QalcCore.numbers.cutZeros(frac);
      out = int + (frac ? '.' + frac : '');
    }
    return (neg && /[1-9]/.test(out.replace(/E.*/, '')) ? '-' : '') + out;
  }
  // a JavaScript number as the digits it has (16 significant digits, without the zeros at their end that
  // toPrecision adds: 1 is "1", not "1.000000000000000"; then rounded as a string)
  const jsDigits = (v) => (Object.is(v, -0) ? '0' : Number(v).toPrecision(16).replace(/\.\d+(?=e|$)/, QalcCore.numbers.cutPoint));
  // a plain number (engine form) grouped in the number format: 1,234.5 / 1.234,5 / 1 234,5
  function groupedNum(s) {
    if (s === null || s === undefined) return '';
    const neg = s[0] === '-';
    let t = neg ? s.slice(1) : s, exp = '';
    const e = t.indexOf('E');
    if (e >= 0) { exp = ' × 10^' + t.slice(e + 1).replace('-', '−'); t = t.slice(0, e); }
    let [i, f] = t.split('.');
    // ((fix/pilot-price-split-reading, 12-15) the groups in linear time when the whole part is digits only: the look-ahead of the regular
    // expression takes the square of the length (60,000 digits: 2.3 s; an exact amount of 200,000 digits stopped the screen)
    i = /^\d+$/.test(i) ? QalcCore.numbers.groupThree(i, NF.group) : i.replace(GROUP3, NF.group);
    return (neg ? '−' : '') + i + (f ? NF.dec + f : '') + exp;
  }
  // What is used for a value: the choice of the screen (with its kind of quantity, for the shared digits), or
  // the recommended rule (auto: { m, n, zeros, minDec }; recommended: no trailing zeros, but for money, the
  // price per unit and statistics). type: what the value is ('js', 'engine', 'integral'; else the screen's):
  // the digits worked out in JavaScript are 12 at most.
  function digitsRule(key, auto, kind, type) {
    const c = digitsChosen(key, kind);
    if (!c) return Object.assign({ zeros: false, round: 'half' }, auto || digitsAuto(key, kind));
    const t = type || digitScreen(key)[2], cap = t === 'js' ? JS_DIGITS : Math.max(2, maxPrecision() - DIGITS_GUARD);
    return { m: c.m, n: Math.min(c.n, cap), zeros: c.zeros, round: c.round, chosen: true, capped: c.n > cap };
  }
  // ((2.3.1, T-01) a value (a decimal text) rounded by a rule of digitsRule: the one place where the rule is put to use. least (true): a recommended rule
  // of decimals for a price (not for an amount of money, which ends at its smallest unit) shows at least SMALL_SIG significant digits below 1: an
  // average cost of 0.00010667 was "0.00". No zeros are added for them
  // (r: the rule, or [the screen, its recommended rule] for the rule of that screen)
  function ruleDigits(t, r, how) {
    if (Array.isArray(r)) r = digitsRule(r[0], r[1], null, 'js');
    const p = roundDigits(t, r.m, r.n, r.zeros, r.minDec, false, how || r.round);
    if (!r.least || r.m !== 'dec' || p === null) return p;
    const q = roundDigits(t, 'sig', SMALL_SIG, false, 0, false, how || r.round);
    return /^-?0\.\d/.test(q) && q.length - q.indexOf('.') - 1 > r.n || /E-/.test(q) ? q : p;
  }
  // ((2.1.0, feature/rounded-values, B-10 I-04) the numbers that fmtDigits showed since the start of a calculation of a tool (digitsMark),
  // with the values they were rounded from: a row of the tool tapped says its value before rounding and offers to copy either
  let digitsSeen = [];
  const digitsMark = () => { digitsSeen = []; return digitsSeen; };
  // a JavaScript value shown with the digits of a screen (tools that calculate in JavaScript): with digits
  // chosen, the trailing zeros as set (2.50 or 2.5); recommended, as the screen's rule says
  // ((2.1.0, feature/rounded-values, B-10 I-04: ChatGPT's fourth review, D-036) small: a % or a ratio worked out by dividing (not money):
  // with the recommended digits, a value that is not 0 is not rounded to 0 but shown with SMALL_SIG significant digits (× 10^ when it
  // is very small), as the statistics do (R4-03): 1 of 10,000,000 was "0 %", it is "0.00001 %". Money keeps its smallest unit (a profit of
  // 0.0000001 is 0 yen), and digits chosen are kept. Each number shown is noted with its value (digitsSeen, for shownBefore)
  const SMALL_SIG = 3;
  const leastWhy = () => trf('t.prices-below-1-at-least.9d7651', '; prices below 1: at least {0} significant digits', '（1 より小さい株価・単価は有効 {0} 桁以上）', SMALL_SIG);
  // ((2.2.0, fix/review7-stats-input, A16) v may also be a decimal worked out exactly, { m, e }, or a quotient { n, d }: shown by fmtDigitsDec)
  function fmtDigits(key, v, auto, kind, small) {
    if (v && typeof v === 'object') return fmtDigitsDec(key, v, auto, kind, small);
    if (!isFinite(v)) return '';
    const r = digitsRule(key, auto, kind, 'js');
    // ((2.3.1, T-14) no more decimals than a JavaScript number has digits (15 in all): the mean of 1e-10, 1 and 1e10 was 3,333,333,333.666667000000, its last
    // six zeros made up)
    const most = v === 0 || r.m !== 'dec' ? r.n : Math.max(0, 14 - Math.floor(Math.log10(Math.abs(v))));
    const p = ruleDigits(jsDigits(v), most < r.n && r.zeros ? Object.assign({}, r, { n: most }) : r);
    const tiny = !!small && !r.chosen && v !== 0 && p !== null && !/[1-9]/.test(p);
    const out = tiny ? statNum(v, SMALL_SIG) : groupedNum(p);
    if (digitsSeen.length < 4000) digitsSeen.push({ s: out, v, n: tiny ? Number(v.toPrecision(SMALL_SIG)) : Number(p) });
    return out;
  }
  // ((fix/pilot-price-split-reading, 12-15) a decimal worked out exactly (the engine's form: "13580246791358023", "1469.06") shown with the
  // digits of a screen as fmtDigits shows a JavaScript number, and noted the same way (digitsSeen); every digit is kept (fmtDigits goes
  // through the 16 digits of a Number: a price of 17 digits was shown with its last ones wrong, P2 of pilot-price-split.md)
  // ((2.2.0, D-060【３】 continued, refactor/tools-decimal) x: a decimal text, an exact decimal { m, e }, or a quotient { n, d } of two (d
  // not 0), worked out with BigInt to the digits needed (decQuotText: at least 25 significant digits, the last one marking a remainder, so
  // that rounding it is the exact rounding of n / d); auto, kind and small as fmtDigits: a % or a ratio that is not 0 and rounds to 0 is
  // shown with SMALL_SIG significant digits. The value noted for "before rounding" is the decimal, or a quotient that does not end to 20
  // significant digits (a JavaScript number gave 15)
  function fmtDigitsDec(key, x, auto, kind, small) {
    let t = x, cut = false;
    if (typeof x !== 'string') {
      if (x.d) {
        const mag = (d) => (d.m < 0n ? -d.m : d.m).toString().length + d.e, n = Math.max(0, mag(x.d) - mag(x.n) + 1) + 25;
        t = QalcCore.numbers.decQuotText(x.n, x.d, n);
        cut = t.length - t.indexOf('.') - 1 > n; // (a remainder: the digit after the n decimals)
        if (!cut) t = t.replace(/\.\d+$/, QalcCore.numbers.cutPoint); // (a quotient that ends, without the zeros after it: 0.125)
      } else t = decText(x);
    }
    const r = digitsRule(key, auto, kind, 'js');
    const p = ruleDigits(t, r);
    if (p === null) return '';
    const tiny = !!small && !r.chosen && p !== null && !/[1-9]/.test(p) && /[1-9]/.test(t);
    const p3 = tiny ? roundDigits(t, 'sig', SMALL_SIG, false, 0, false, 'half') : null;
    const out = tiny ? decSmall(p3) : groupedNum(p);
    // ((fix/pilot-price-split-reading, QRF-02) the value and the number shown noted as decimals (texts), not as JavaScript numbers
    // ((2.2.0, QRF-33) and a quotient as its two decimals (q), for the history: rowExact keeps it as an expression, exactly)
    if (digitsSeen.length < 4000) digitsSeen.push({ s: out, v: cut ? roundDigits(t, 'sig', 20, false, 0, true, 'half') : t, n: tiny ? p3 : p, q: typeof x !== 'string' && x.d ? { n: decText(x.n), d: decText(x.d) } : null });
    return out;
  }
  // a decimal of a few significant digits (roundDigits) shown as statNum shows a JavaScript number: "0.00001", "1.23 × 10^−7" below 10^−6
  function decSmall(p) {
    // (the point in a group of its own: \d*\.?\d* took a time growing with the square of a run of digits, tests/perf/regex-scan.cjs)
    const x = /^(-?)(\d*)(?:\.(\d*))?(?:E([+-]?\d+))?$/.exec(p);
    if (!x) return p;
    const all = x[2] + (x[3] || ''), lead = all.match(/^0*/)[0].length, digits = QalcCore.numbers.cutZeros(all.slice(lead));
    if (!digits) return '0';
    const e = x[2].length - lead - 1 + (x[4] ? Number(x[4]) : 0); // (the value is d.ddd × 10^e) // num-ok: count
    // (written in the engine's form, then grouped in the number format by groupedNum)
    const plain = e < -6 ? digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '')
      : e < 0 ? '0.' + '0'.repeat(-e - 1) + digits : digits.length > e + 1 ? digits.slice(0, e + 1) + '.' + digits.slice(e + 1) : digits + '0'.repeat(e + 1 - digits.length);
    return groupedNum((x[1] ? '-' : '') + plain) + (e < -6 ? ' × 10^−' + String(-e) : '');
  }
  // the text of a row ("+33.333 %", "1,234.57 USD") with its first number as it was before rounding (15 significant digits: the tools
  // work out in JavaScript, about 15 are right; "+33.3333333333333 %"), or null: the number was not rounded, it was not shown by
  // fmtDigits, or two values were shown the same
  // ((2.2.0, fix/result-rounding, QRF-27) the text of a row with its first number as value (a decimal worked out exactly) when the number
  // shown is not that value, or null: as shownBefore, with the value of the row given instead of looked up by the text shown. undefined
  // when the text is not a plain number first (none, or one shown as m × 10^e): shownBefore then, as before
  function shownBeforeValue(text, value) {
    const t = String(text || ''), at = /^(?:[=≈]\s*)?\+?(?:1 : )?/.exec(t)[0].length, rest = t.slice(at);
    const m = /^-?[\d.,'\u202f\u00a0 ]*\d/.exec(rest);
    if (!m || /^\s*×\s*10\^/.test(rest.slice(m[0].length)) || !QalcCore.numbers.parseDec(String(value))) return undefined;
    if (!QalcCore.result.isShownRounded(toInternal(m[0]).replace(/[\s\u202f\u00a0']/g, '').replace(/,/g, ''), value)) return null;
    return t.slice(0, at) + groupedNum(value) + rest.slice(m[0].length);
  }
  // ((2.2.0, fix/before-note-220, the owner's decision of 12-20) how: an object told how the value before rounding was worked out:
  // how.js true for a JavaScript number (its sheet says "Worked out in JavaScript (about 15 significant digits)"), left unset for a decimal
  function shownBefore(text, seen, how) {
    const t = String(text || ''), at = /^(?:[=≈]\s*)?\+?(?:1 : )?/.exec(t)[0].length, rest = t.slice(at); // ("1 : 2.5": risk to reward)
    const hits = (seen || []).filter((e) => e.s && rest.indexOf(e.s) === 0 && !/^(?:\d|[.,'\u202f\u00a0 ]\d| × 10\^)/.test(rest.slice(e.s.length)));
    if (!hits.length || hits.some((e) => e.v !== hits[0].v)) return null;
    // ((fix/pilot-price-split-reading, QRF-02) a value worked out exactly (fmtDigitsDec: a decimal text): the value before rounding is
    // that decimal with every digit, and there is none when the number shown is the same number
    if (typeof hits[0].v === 'string') {
      if (QalcCore.numbers.decEq(hits[0].v, hits[0].n)) return null;
      return t.slice(0, at) + groupedNum(hits[0].v) + rest.slice(hits[0].s.length);
    }
    const full = roundDigits(jsDigits(hits[0].v), 'sig', 15, false);
    if (full === null || Number(full) === hits[0].n) return null;
    if (how) how.js = true;
    return t.slice(0, at) + groupedNum(full) + rest.slice(hits[0].s.length);
  }
  // a number put in a row by other means (a number of shares, a price worked out exactly), noted as shown as it is: a number of fmtDigits
  // written the same is then not taken for it (two values shown the same: neither has a value before rounding)
  const seenExact = (s, v) => { if (digitsSeen.length < 4000) digitsSeen.push({ s, v, n: v }); return s; };
  // a number of a row of a tool written as the engine's answers are: groups of three only with "Digit grouping" (the
  // rows of the heads of tanks, and the rows above the 3D graph while the level is dragged, as in 1.12.0: D6P)
  const rowDigits = (key, v, kind) => { const t = fmtDigits(key, v, null, kind); return S.grouping ? t : t.split(NF.group).join(''); };
  // the decimals of the numbers typed (the statistics: 12.3 and 14.1 have 1)
  // ((2.1.0, fix/stats-numbers, B-10 R4-03) with an exponent: the decimals of the mantissa minus the exponent (1e-3: 3, 2.5e-3: 4, 1.25e1: 1),
  // DECIMALS_MAX at most (the rule of the IT tools too, claude-dev2.md R3-05, R4-11); until then the exponent was dropped, 1e-3 had 0, and
  // the sum of 1e-3 and 2e-3 was shown 0, the mean 0.00 (0.003 and 0.00150 for 0.001 and 0.002)
  const DECIMALS_MAX = 20;
  const decimalsOf = (t) => {
    const m = /^(.*?)[eE]\s*([+\-−]?\d+)$/.exec(String(t).trim()), s = (m ? m[1] : String(t)).trim(), ex = m ? Number(m[2].replace('−', '-')) : 0;
    const i = Math.max(s.lastIndexOf('.'), commaMode ? s.lastIndexOf(',') : -1);
    return Math.min(DECIMALS_MAX, Math.max(0, (i < 0 ? 0 : s.length - i - 1) - ex));
  };
  // The precision the engine works with for a screen: 12 more than are shown (with n decimals: the size of
  // the value, when it is known, + n + 12), as much as the engine can near its limit (at least 4 more); the
  // graph's values 4 more, 24 at most. For the shared digits with each kind on its own and no kind given:
  // what the kind that needs the most needs.
  function digitsPrecision(key, auto, size, kind) {
    const type = digitScreen(key)[2];
    const mag = size > 0 && isFinite(size) ? Math.max(1, Math.floor(Math.log10(size)) + 1) : 8;
    const need = (r) => (r.m === 'dec' ? mag + r.n : Math.max(r.n, r.minDec ? r.minDec + 1 : 0));
    let n = need(digitsRule(key, auto, kind));
    if (inGroup(key) && !kind && digits().per) for (const [k] of DIG_KINDS()) n = Math.max(n, need(digitsRule(key, null, k)));
    const p = type === 'integral' ? Math.min(n + DIGITS_GUARD, INT_PRECISION) : n + ENGINE_GUARD;
    return Math.max(6, Math.min(p, maxPrecision()));
  }
  // the digits shown for a screen (the graph: 20 at most)
  function shownRule(key, auto, kind) {
    const r = digitsRule(key, auto, kind);
    if (digitScreen(key)[2] === 'integral' && r.m === 'sig' && r.n > INT_DIGITS) return Object.assign({}, r, { n: INT_DIGITS, capped: true });
    return r;
  }
  // A text of the engine (or made here) with its approximate numbers rounded for a screen: "8π ≈ 25.13274123",
  // "≈ 0.3333333333", "12.566370614 m²". The numbers after the first "≈" are rounded (with digits chosen and the
  // zeros kept, the engine's approximations get them up to the digits chosen; the graph's sums made here keep
  // only the digits that can be trusted); a text without "≈" keeps the numbers that are not longer than the
  // digits shown (an exact 0.25 stays as it is; zeros are not added). approx: the engine marked the answer as
  // approximate without writing "≈" (it is added when shown): the whole text is rounded as after "≈".
  function digitsText(key, text, auto, kind, noPad, approx) {
    if (!text) return text;
    const r = shownRule(key, auto, kind), integral = digitScreen(key)[2] === 'integral';
    const s = String(text);
    let at = s.indexOf('≈');
    const head = at >= 0 ? s.slice(0, at + 1) : '', tail = at >= 0 ? s.slice(at + 1) : s;
    if (at < 0 && approx) at = 0;
    const re = /0x[\dA-F]+(?:\.[\dA-F]+)?|(\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:E[−+-]?\d+)?/g; // ((2.2.1, HX-1) a hexadecimal number whole)
    const out = tail.replace(re, (num, intPart, off, all) => {
      if (num[1] === 'x') return num; // (not decimal digits: 0xA.5E3B was made 0xA.5000B)
      if (at < 0 && num.indexOf('.') < 0 && num.indexOf('E') < 0) return num; // an integer of an exact text
      if (/[\p{L}_^]/u.test(all[off - 1] || '') && !/[×·]/.test(all[off - 1])) return num; // a power or a name (x^2.5, a2)
      const sign = /[−-]$/.test(all.slice(0, off)) ? '-' : '';
      const rounded = roundDigits(sign + num, r.m, r.n, at >= 0 && r.zeros, r.minDec, at < 0 || integral || !!noPad, r.round);
      if (rounded === null) return num;
      const plain = rounded.replace(/^-/, '');
      if (at < 0 && plain.replace(/\D/g, '').replace(/^0+/, '').length >= num.replace(/\D/g, '').replace(/^0+/, '').length) return num;
      const grouped = /,/.test(num) ? plain.replace(/^(\d+)/, (i) => i.replace(GROUP3, ',')) : plain;
      return grouped.replace('-', '−').replace(/E-/, 'E−');
    });
    return head + out;
  }
  // ((2.3.0, NG-746) an exact value with more digits than the screen shows is rounded there: "≈", not "=" (a rectangle of 1.901 × 2.189 was
  // "= 4.16129" for 4.161289). roundedResult: an answer of the engine, its approx set; roundedSigns: a text with its own signs, "= 6 +
  // 1/3 m³ = 6.33333 m³" (t before the rounding, d after it: digitsText changes the numbers only, so the parts are the same)
  function roundedResult(key, r, kind) {
    const result = digitsText(key, r.result, null, kind, false, !!r.approx);
    return Object.assign({}, r, { result, approx: r.approx || (result !== r.result && result.indexOf('≈') < 0) });
  }
  function roundedSigns(t, d) {
    if (t === d || t.indexOf('= ') !== 0) return d;
    const parts = (s) => s.split(/(?= [=≈] )/), was = parts(t), now = parts(d);
    return now.map((x, i) => (x === was[i] ? x : x.replace(/^( ?)= /, '$1≈ '))).join('');
  }
  // the recommended rule of a screen (of a kind of quantity, for the shared digits), and the line that says what
  // it is now and why
  function digitsAuto(key, kind) {
    const M = MONEY();
    if (inGroup(key)) {
      if (kind === 'pct') return { m: 'dec', n: 1, why: tr('t.with-1-decimal.a00a9c', '% with 1 decimal', '% は小数点以下 1 桁') };
      // (the graph's values, "Make a solid" too: the same screen, the same digits; the owner, 11-21 10:03)
      if (key === 'graph' || key === 'solid') return { m: 'sig', n: 8, minDec: 5, why: tr('t.the-area-the-length-make-a.7b2835', 'the area, the length, "Make a solid" and the 3D values of the graph: 8 significant digits (at least 5 decimals, never more than the estimated error allows)', 'グラフの面積・長さ・立体にする・3D の値は有効 8 桁（小数は 5 桁以上。誤差の見積もりで確かな桁まで）') };
      if (key === 'solids') return { m: 'sig', n: 6, why: tr('t.6-significant-digits-after.714141', '6 significant digits after "≈" (shapes, tanks, solids from a profile); the area, the length, "Make a solid" and the 3D values of the graph: 8 (at least 5 decimals, never more than the estimated error allows); % with 1 decimal; the 3D picture: 3', '「≈」の後ろは有効 6 桁（図形・容器・輪郭から回転体）、グラフの面積・長さ・立体にする・3D の値は有効 8 桁（小数は 5 桁以上。誤差の見積もりで確かな桁まで）、% は小数点以下 1 桁、3D の絵の中は有効 3 桁') };
      return { m: 'sig', n: 6, why: tr('t.6-significant-digits-after.566ba2', '6 significant digits after "≈"', '「≈」の後ろは有効 6 桁') };
    }
    switch (key) {
      case 'price': case 'split': case 'loan': case 'savings':
        return { m: 'dec', n: M.dec, zeros: true, why: trf('t.decimals-the-smallest-unit.0659e9', '{0} decimals: the smallest unit of {1} (the calculation is exact in it)', '小数 {0} 桁：{1} の最小の単位（計算はこの単位で正確）', M.dec, M.cur) };
      case 'unitprice': return { m: 'dec', n: M.dec + 1, zeros: true, why: trf('t.decimals-one-more-than-the.d93601', '{0} decimals: one more than the smallest unit of {1} (two more below 1)', '小数 {0} 桁：{1} の最小の単位より 1 桁多め（1 より小さい単価は 2 桁）', M.dec + 1, M.cur) + leastWhy() };
      case 'percent': return { m: 'dec', n: 3, why: tr('t.3-decimals-without-the-zeros.b8b21d', '3 decimals (without the zeros at the end)', '小数 3 桁（末尾の 0 は表示しない）') };
      case 'pnl': case 'avgcost': case 'margin': case 'possize': case 'yield': case 'carry': case 'fxstock':
        return { m: 'dec', n: M.dec, zeros: true, why: trf('t.money-decimals-the-smallest.e201eb', 'Money: {0} decimals, the smallest unit of {1}; prices and averages: {2}; % and ratios: 2', '金額は小数 {0} 桁（{1} の最小の単位）、株価と平均は {2} 桁、% と倍率は 2 桁', M.dec, M.cur, Math.max(2, M.dec)) + leastWhy() };
      case 'stats': return { m: 'dec', n: 2, zeros: true, why: tr('t.the-decimals-of-the-data-2.e2c401', 'The decimals of the data + 2 (the smallest, the largest and the sum: as the data; r and R²: 4)', 'データの小数の桁 ＋ 2 桁（最小・最大・合計はデータと同じ、r と R² は 4 桁）') };
      case 'convert': return { m: 'sig', n: 8, why: tr('t.8-significant-digits-all-of.b1f63e', '8 significant digits (all of an exact answer); currencies: the smallest unit + 2 decimals; fuel economy: 2 decimals', '有効 8 桁（割り切れる答えはすべての桁）、通貨は最小の単位 ＋ 2 桁、燃費は小数 2 桁') + trf('t.at-least-significant-digits.097504', '; at least {0} significant digits below 1', '（1 より小さい時は有効 {0} 桁以上）', SMALL_SIG) };
      default: return { m: 'sig', n: 6, why: tr('t.6-significant-digits.be2c52', '6 significant digits', '有効 6 桁') };
    }
  }
  const digitsDesc = (c) => (c.m === 'dec' ? trf('t.decimals.ab3b0b', '{0} decimals', '小数点以下 {0} 桁', c.n) : trf('t.significant-digits.df3d01', '{0} significant digits', '有効数字 {0} 桁', c.n));
  function digitsNow(key) {
    if (inGroup(key)) {
      const d = digits(), parts = [d.mode === 'auto' ? tr('t.recommended.9ef937', 'Recommended', 'おすすめ') : digitsDesc({ m: d.mode, n: d.n })];
      if (d.per) parts.push(tr('t.each-kind-on-its-own.bb39dd', 'set for each kind', '量の種類ごと'));
      if (d.pic.mode !== 'auto') parts.push(tr('t.3d-picture.34249b', '3D picture: ', '3D の絵：') + digitsDesc({ m: d.pic.mode, n: Math.min(d.pic.n, DIG_MAX) }));
      if (d.round !== 'half') parts.push(d.round === 'down' ? tr('t.rounded-down.24bbc0', 'rounded down', '切り捨て') : tr('t.rounded-up.27b58a', 'rounded up', '切り上げ'));
      if (!d.zeros) parts.push(tr('t.no-trailing-zeros.fab412', 'no trailing zeros', '末尾の 0 なし'));
      if (d.csv !== 'full') parts.push(tr('t.csv-as-shown.d372ea', 'CSV as shown', 'CSV は表示どおり'));
      return parts.join(tr('t.x.d3bc9a', ', ', '、'));
    }
    const c = digitsChosen(key);
    return c ? digitsDesc(c) + (c.zeros ? '' : tr('t.no-trailing-zeros.3f3025', ', no trailing zeros', '、末尾の 0 なし')) : tr('t.recommended.9ef937', 'Recommended', 'おすすめ');
  }
  // every choice of digits cleared (the screens back to their defaults), and the screens calculated again
  function digitsClearAll() {
    for (const [key] of DIGIT_SCREENS()) { if (!inGroup(key) && store.get('qalc.digits.' + key, null) !== null) { store.del('qalc.digits.' + key); screenDigitsChanged(key); } }
    S.digits = DIG_DEF(); digitsChanged(); // (also after "Reset all settings", whose S has no digits: the tools that are open are worked out again)
  }
  // the screens to calculate again when their digits change
  const digitsRefresh = {};
  function screenDigitsChanged(key) {
    if (inGroup(key)) { digitsChanged(); return; }
    try { if (digitsRefresh[key]) digitsRefresh[key](); } catch (e) { }
    try { if (panels.settings && panels.settings.digitsList) panels.settings.digitsList(); } catch (e) { }
  }
  // ⋯ of a screen (at the right of its title): "Digits shown"
  function digitsButton(p, key) {
    const b = el('button', { class: 'digits-btn', type: 'button', 'aria-label': tr('t.more-digits-shown.3daff7', 'More: digits shown', 'その他（表示桁数）'), title: tr('t.more-digits-shown.3daff7', 'More: digits shown', 'その他（表示桁数）'), text: '⋯' });
    b.addEventListener('click', async () => {
      const pr = sheet(digitScreen(key)[1], [['digits', tr('t.digits-shown.9a08a5', 'Digits shown…', '表示桁数…'), 'digits-item']]);
      // (a small mark when the screen does not use its default: "changed")
      const it = $('#sheet .digits-item');
      if (it && digitsIsChanged(key)) it.append(el('span', { class: 'digits-changed', text: tr('t.changed.37c6c5', 'changed', '変更あり') }));
      if ((await pr) === 'digits') digitsSheet(key);
    });
    p.bar.append(b);
  }
  // The sheet of the digits of a screen: Recommended / n significant digits / n decimals, − n +, the trailing
  // zeros (kept or dropped, when digits are chosen), one line on what is used now (and why) or on a limit,
  // "Back to the default (recommended)". For the shared digits also, under "More ▾", each kind of quantity, the
  // 3D picture, the rounding and the tables saved as CSV (digitsGroupRows).
  function digitsSheet(key) {
    if (sheetResolve) closeSheet(null);
    const sh = $('#sheet');
    sh.textContent = '';
    const group = inGroup(key), kind = group ? 'group' : digitScreen(key)[2];
    const cur = () => (group ? digitsChosen('solids') : digitsChosen(key));
    const saved = () => (group ? null : store.get('qalc.digits.' + key, null));
    // c: { m, n, zeros } or null (recommended)
    const set = (c) => {
      if (group) {
        const d = digits();
        if (c) { d.mode = c.m; d.n = c.n; if (c.zeros !== undefined) d.zeros = c.zeros; } else d.mode = 'auto';
        S.digits = d; digitsChanged();
      } else {
        if (c) store.persist('qalc.digits.' + key, { m: c.m, n: c.n, zeros: c.zeros !== false }); else store.del('qalc.digits.' + key);
        screenDigitsChanged(key);
      }
      show();
    };
    const zerosNow = () => (group ? digits().zeros : (saved() || {}).zeros !== false);
    const seg = el('div', { class: 'seg digits-seg', role: 'group', 'aria-label': tr('t.digits-shown.66beba', 'Digits shown', '表示桁数') });
    const modes = [['auto', tr('t.recommended-automatic.1e2309', 'Recommended (automatic)', 'おすすめ（自動）')], ['sig', tr('t.significant-digits.f8900b', 'Significant digits', '有効数字')], ['dec', tr('t.decimals.2a4e3c', 'Decimals', '小数点以下')]];
    const btns = modes.map(([m, label]) => tapButton({ text: label, 'data-m': m }, () => {
      const c = cur();
      if (m === 'auto') { set(null); return; }
      if (c && c.m === m) return;
      const a = digitsAuto(key);
      // from the recommended rule (or the other choice), the same count of digits where it makes sense
      const n = c ? c.n : (a.m === m ? a.n : m === 'sig' ? 8 : 2);
      set({ m, n: Math.max(DIGITS_MIN[m], Math.min(n, digitsMax(key, m))), zeros: zerosNow() });
    }));
    seg.append(...btns);
    const minus = tapButton({ class: 'btn digits-minus', text: '−', 'aria-label': tr('t.one-digit-fewer.fc83f2', 'One digit fewer', '1 桁減らす') }, () => step(-1));
    const plus = tapButton({ class: 'btn digits-plus', text: '+', 'aria-label': tr('t.one-digit-more.0c28f1', 'One digit more', '1 桁増やす') }, () => step(1));
    const num = el('span', { class: 'digits-n', 'aria-live': 'polite' });
    const row = el('div', { class: 'digits-row' }, minus, num, plus);
    // the trailing zeros (2.50 / 2.5), when digits are chosen
    const zBtns = [[true, decSign(tr('t.keep-2-50.10358f', 'Keep (2.50)', '残す（2.50）'))], [false, decSign(tr('t.drop-2-5.7168e1', 'Drop (2.5)', '残さない（2.5）'))]].map(([v, label]) => tapButton({ text: label, 'data-z': String(v) }, () => {
      if (group) { const d = digits(); d.zeros = v; S.digits = d; digitsChanged(); show(); return; }
      const c = cur(); if (c) set({ m: c.m, n: c.n, zeros: v });
    }));
    const zeroRow = el('div', { class: 'digits-zeros dig-row' }, el('span', { class: 'dig-lbl', text: tr('t.trailing-zeros.a75ac7', 'Trailing zeros', '末尾の 0') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.trailing-zeros.a75ac7', 'Trailing zeros', '末尾の 0') }, ...zBtns));
    const line = el('div', { class: 'digits-why' });
    const back = el('button', { class: 'digits-back', text: tr('t.back-to-the-default.43bf86', 'Back to the default (recommended)', '初期値（おすすめ）に戻す'), onclick: () => {
      if (group) { S.digits = DIG_DEF(); digitsChanged(); show(); } else set(null);
    } });
    const step = (d) => {
      const c = cur();
      if (!c) return;
      const n = c.n + d, max = digitsMax(key, c.m);
      if (n < DIGITS_MIN[c.m]) return;
      if (n > max) {
        if (kind !== 'js' && !hasPro()) { closeSheet(null); proPrompt(trf('t.more-than-digits-is-a-qcalc.cf567a', 'More than {0} digits is a QCalc Pro feature', '{0} 桁を超える表示は QCalc Pro の機能です', max), 'precision'); }
        return;
      }
      set({ m: c.m, n, zeros: zerosNow() });
    };
    // the rows of the shared digits
    const rows = group ? digitsGroupRows() : null;
    const more = rows ? el('details', { class: 'sec-more dig-more' }, el('summary', { text: tr('t.more-each-kind-the-3d.653b0d', 'More: each kind, the 3D picture, rounding, CSV ▾', '詳しく：量の種類ごと・3D の絵・丸め方・CSV ▾') }), rows.body) : null;
    const where = group ? el('div', { class: 'form-hint digits-where', text: tr('t.the-same-digits-for-the.6fc674', 'The same digits for the shapes (with the tanks), the solids from a profile and the graph (area, length, "Make a solid", 3D). Exact values (11250π) stay; only the numbers after "≈" change.', '図形（容器を含む）・輪郭から回転体・グラフ（面積・長さ・立体にする・3D）で共通です。厳密な値（11250π など）はそのままで、変わるのは「≈」の後ろの数だけです。') }) : null;
    function show() {
      const c = cur(), a = digitsAuto(key === 'graph' || key === 'solid' || key === 'shapes' || key === 'profile' ? 'solids' : key);
      btns.forEach((b, i) => { const on = modes[i][0] === (c ? c.m : 'auto'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      row.hidden = !c;
      const d = group ? digits() : null;
      zeroRow.hidden = group ? !(c || d.per || d.pic.mode !== 'auto') : !c;
      zBtns.forEach((b) => { const on = b.dataset.z === String(zerosNow()); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      back.hidden = !digitsIsChanged(key);
      if (c) {
        num.textContent = digitsDesc(c);
        const max = digitsMax(key, c.m);
        minus.disabled = c.n <= DIGITS_MIN[c.m];
        plus.disabled = kind === 'js' && c.n >= max;
      }
      line.textContent = !c ? tr('t.recommended-now.71aaef', 'Recommended now: ', 'おすすめ（今）：') + a.why
        : kind === 'js' && c.n >= JS_DIGITS ? trf('t.at-most-digits-this-tool.f9e7ec', 'At most {0} digits: this tool calculates with JavaScript numbers (about 16 digits) and keeps 4 in reserve', '{0} 桁まで：この道具は JavaScript の数（約 16 桁）で計算するため、4 桁の余裕を残しています', JS_DIGITS)
        : group && c.n > JS_DIGITS ? trf('t.the-numbers-worked-out-with.34379f', 'The numbers worked out with double precision (the height of a liquid, the tables of the tanks, the solids from a profile, the 3D picture) show {0} digits at most; numeric integration {1}. The engine works with {2} more digits than are shown.', '倍精度で計算する値（液面の高さ、容器の早見表、輪郭から回転体、3D の絵の中の数）は {0} 桁まで、数値積分の値は {1} 桁までです。計算は表示より {2} 桁多く行います。', JS_DIGITS, INT_DIGITS, ENGINE_GUARD)
        : kind === 'integral' && c.m === 'sig' && c.n > INT_DIGITS ? trf('t.numeric-integration-is.9714ae', 'Numeric integration is reliable to about {0} digits: {0} are shown (the engine works with {1})', '数値積分で確かなのは約 {0} 桁までです（{0} 桁で表示し、計算は {1} 桁）', INT_DIGITS, INT_PRECISION)
        : kind === 'js' ? trf('t.worked-out-with-the-about-16.a194f8', 'Worked out with JavaScript numbers of about 16 digits ({0} at most)', 'JavaScript の数（約 16 桁）で計算します（{0} 桁まで）', JS_DIGITS)
        : group ? trf('t.the-engine-works-with-digits.cb7e09', 'The engine works with {0} more digits than are shown (numeric integration: {1} more, {2} at most); the numbers worked out with double precision show {3} digits at most.', '計算は表示より {0} 桁多く行います（数値積分は {1} 桁多く、{2} 桁まで）。倍精度で計算する値は {3} 桁までです。', ENGINE_GUARD, DIGITS_GUARD, INT_PRECISION, JS_DIGITS)
        : trf('t.the-engine-works-with-digits.64789f', 'The engine works with {0} more digits than are shown (at least {1} near its limit)', '計算は表示より {0} 桁多く行います（計算の上限の近くでは {1} 桁以上）', ENGINE_GUARD, DIGITS_GUARD);
    }
    const ui = { sync: () => { show(); if (rows) rows.sync(); } };
    sh.append(el('div', { class: 'stitle digits-title', text: tr('t.digits-shown.8f1d74', 'Digits shown: ', '表示桁数：') + digitScreen(key)[1] }), el('div', { class: 'digits-box' }, seg, row, zeroRow, line, where || ''), more || '', back,
      el('button', { text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeSheet(null) }));
    show();
    if (group) digUIs.add(ui);
    sheetResolve = () => { sh.classList.remove('digits-sheet'); digUIs.delete(ui); };
    $('#scrim').classList.add('show', 'over-panels');
    sh.classList.add('open', 'digits-sheet');
    sh.inert = false;
  }
