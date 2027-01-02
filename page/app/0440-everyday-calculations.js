  // ------------------------------------------------- everyday calculations (1.12.0, C1)
  // Every tool has the same form (as the shapes): example chips above, the boxes, the results at once
  // as rows (tap one: put its expression into the field, keep it in the history, copy it), one line
  // of explanation below, and for money the note of what the result assumes. spec: { chips:
  // [[label, values]], fields: [{ k, label, def, ph, opts, more, kind }], run(v) → { rows: [{ name,
  // small, value (shown), expr }], msg, table: { head, rows, name } }, hint, caution }
  // A number of money or a count, grouped in the number format (1,500 / 1.500 / 1 500)
  // ((2.2.0, QRF-33) the value a row of a tool keeps in the history when the row gives none of its own (row.exact): the number shown as
  // fmtDigitsDec noted it, every digit (a decimal; a quotient written as (n)/(d)), with " %" when the row is a % (33.333 % keeps (100)/(3) %,
  // 1/3); null when the number was not worked out in decimals or two values were shown the same. Until then such a row kept the number
  // as shown (33.333 %, +0 for a profit of 0.25), and #n × 300 changed with the digits chosen
  function rowExact(text, seen) {
    const t = String(text || ''), at = /^(?:[=≈]\s*)?\+?(?:1 : )?/.exec(t)[0].length, rest = t.slice(at);
    const hits = (seen || []).filter((e) => e.s && rest.indexOf(e.s) === 0 && !/^(?:\d|[.,'\u202f\u00a0 ]\d| × 10\^)/.test(rest.slice(e.s.length)));
    if (!hits.length || typeof hits[0].v !== 'string' || hits.some((e) => e.v !== hits[0].v)) return null;
    const h = hits[0];
    return { input: (h.q ? '(' + h.q.n + ')/(' + h.q.d + ')' : h.v) + (/%\s*$/.test(t) ? ' %' : ''), value: h.v };
  }
  function fmtNum(v, dec) {
    if (!isFinite(v)) return '';
    const neg = v < 0, t = Math.abs(v).toFixed(dec === undefined ? 0 : dec);
    let [i, f] = t.split('.');
    i = i.replace(GROUP3, NF.group);
    if (f) f = QalcCore.numbers.cutZeros(f);
    return (neg ? '−' : '') + i + (f ? NF.dec + f : '');
  }
  // a number typed in a box: in the number format ("1.500,5" with a decimal comma), with "%" or the
  // Japanese "割" (3割 = 30 %), groups allowed; NaN when it is not a plain number. ((2.1.0, B-10 A03-a) nf: read in another number
  // format than that of now, as a box kept with the format it was typed in) ((2.1.0, fix/split-exact-units, B-10 R6-14) asText: the
  // decimal as typed, in the engine's form ("5000.005", every digit), in place of a Number; a % or 割 one and 1億2000万 as a Number's text)
  // (1.16.0, the review of 11-24, T3: also 3割引, 3割引き; 3000万, 1億, 1億2000万, 5千 and 円 after a sum; the owner's note
  // L1: 100株, 100 shares and the like in the boxes of shares, as 1,200円 in those of prices)
  // ((2.1.0, fix/tool-numbers, B-10 A03) the separator of the groups only between groups of three digits before the decimal sign
  // (1.500,5 and 1.500.000 with a decimal comma, 1,500.5 with a decimal point); 1.5 with a decimal comma, or 1,5 with a decimal point,
  // is not a number to be put right (it was 15: every "." or "," was dropped wherever it was, and "1.5" kept in a box of the price tool
  // with a decimal point was 15 % once a decimal comma was set: 1015 yen became 1150)
  // ((refactor/pilot-price-split, 12-15) moved as it was to the core, core/src/numbers.ts: the number format of now passed to it ((QRF-04)
  // then legacy.ts: it gives a JavaScript number, for the tools not moved to the core yet; the price and the split read with readAmount)
  // ((2.2.0, refactor/field-policy, D-056) a number typed in a box, read with what that box may hold (policy, one of
  // QalcCore.numbers.POLICY: a sum of money, a rate, a count, shares, a fee, the statistics' data; everything when none is given) in the
  // number format nf (that of now when none is given): QalcCore.numbers.readAmount, every digit kept, then a JavaScript number for the
  // tools that work their answers out with them (NaN when the box is empty or not a number). It was boxNum (core/src/legacy.ts), which
  // read everything in every box: "2 3" was 23, 10% a price of 10, 30% a count of 30 shares, 3.33割 was 33.300000000000004.
  // The boxes of the 13 money tools say their policy (read:), so that a box written again in another number format reads the same
  const FP = QalcCore.numbers.POLICY;
  /** @param {unknown} t @param {import('../../core/src/numbers.ts').FieldPolicy} [policy] @param {import('../../core/src/numbers.ts').NumberFormat} [nf] @returns {number} */
  function boxAmount(t, policy, nf) {
    const r = readBox(t, policy, nf);
    return r.kind === 'num' ? Number(r.dec) : NaN;
  }
  // ((2.2.0, D-060【３】) the reading of a box, for boxAmount, boxExpr and boxDec (not FP: this may be read before FP is set)
  /** @param {unknown} t @param {import('../../core/src/numbers.ts').FieldPolicy} [policy] @param {import('../../core/src/numbers.ts').NumberFormat} [nf] */
  function readBox(t, policy, nf) {
    const Q = QalcCore.numbers;
    return Q.readAmount(t, nf || NF, policy || Q.POLICY.any);
  }
  // ((2.2.0, D-060【３】) a number of a box in a tool's expression: the decimal as typed (readAmount with the box's policy), every digit,
  // in the engine's form ("−5"); '' when the box is empty or not a number (a tool refuses those before it writes an expression). It was
  // exprNum (core/src/legacy.ts): 12 significant digits of the JavaScript number, so that 1234567890123 shares were 1234567890120 in the
  // expression, which then gave another answer than its row (tests/refactor/expr-values.py: 358 rows of the money tools)
  /** @param {unknown} t @param {import('../../core/src/numbers.ts').FieldPolicy} [policy] @param {import('../../core/src/numbers.ts').NumberFormat} [nf] @returns {string} */
  function boxExpr(t, policy, nf) {
    const r = readBox(t, policy, nf);
    return r.kind === 'num' ? QalcCore.numbers.exprText(r.dec) : '';
  }
  // the same as an exact decimal { m, e } (m × 10^e, BigInt) (boxExpr) for the sums and products a tool writes as one number; null when the box is
  // empty or not a number
  /** @param {unknown} t @param {import('../../core/src/numbers.ts').FieldPolicy} [policy] @param {import('../../core/src/numbers.ts').NumberFormat} [nf] */
  function boxDec(t, policy, nf) {
    const r = readBox(t, policy, nf);
    return r.kind === 'num' ? QalcCore.numbers.decOf(r.dec) : null;
  }
  // ((2.2.1, R20, NG-708) what a tool asks of a box (above 0, a whole number, a number of months), asked of the decimal typed: until then of the
  // JavaScript number near it, so that 0.(400 zeros)1 was not above 0, and an entry and a stop 10⁻¹⁵ apart were the same price)
  // a number of years as its months, a whole number up to 1,200; 0 when it is none
  const monthsOf = (d) => { const m = d && decMul(d, { m: 12n, e: 0 }); return decIs(m, '>', 0) && decIs(m, '<=', 1200) && decWhole(m) ? Number(decText(m)) : 0; }; // num-ok: count
  // ((2.1.0, fix/margin-line, R5-01) exact decimals for the comparisons of the tools: a number of a box as the decimal it was typed as
  // (the fewest digits that give it back, String(x): 0.1 is 1/10, not 0.1000000000000000055…), and sums, products and comparisons of
  // them with BigInt; { m, e } is m × 10^e. A comparison worked out with these says "=" when the decimals are equal (29 % of 100 is 29:
  // 29 / 100 × 100 was 28.999… below 29)
  // ((refactor/pilot-price-split, 12-15) moved as it was to the core, core/src/numbers.ts
  function decOf(x) {
    return QalcCore.numbers.decOf(x);
  }
  // ((2.2.0, refactor/parts-qc, D-056 【３】) decAlign, decAdd, decMul, decNeg, decCmp, decDivText and decText moved as they were to the
  // script app/assets/qc-num.js (QC.num, the namespace of the page's own scripts); the page's function takes them at its top (0020)
  const decShown = (t) => decOf(String(t).split(NF.group).join('').replace(/[\u202f\u00a0 ]/g, '').replace(NF.dec, '.').replace(/^−/, '-'));
  // ((2.1.0, fix/tool-numbers, B-10 A03) a number of a box written again from one number format into another: the decimal sign and the
  // separator of the groups swapped ("1.5" → "1,5", "1,500.5" → "1.500,5" or "1 500,5"); the rest as it is (%, 割, 万, 円 …).
  // ((B-10 A03-a) also the full-width ones (，．); noGroup: without the separators of the groups, as in a line of the buys where a space
  // parts the price from the shares)
  const nfKey = (nf) => nf.dec + nf.group;
  const nfOf = (k) => (typeof k === 'string' ? Object.values(NUMFMTS).find((x) => nfKey(x) === k) || null : null);
  function swapNumFmt(t, from, to, noGroup) {
    if (typeof t !== 'string' || !from || !to || nfKey(from) === nfKey(to)) return t;
    return t.replace(/[.,\u202f\u00a0．，]/g, (c) => {
      const a = c === '．' ? '.' : c === '，' ? ',' : c;
      return a === from.dec ? to.dec : a === from.group || (from.group === '\u202f' && a === '\u00a0') ? (noGroup ? '' : to.group) : c;
    });
  }
  // ((2.1.0, B-10 A03-a, A03-b: ChatGPT's fifth review) the boxes whose numbers follow the number format: not the choices, not the dates
  // and times ("R8.11.19", "9:30": the separators of a date are not those of a number)
  const numBox = (f) => !f.opts && f.kind !== 'date' && f.kind !== 'time';
  // what a box says, read in a number format: the number (a box of one), the price and the shares of a line of the buys (area), a number
  // and its unit ("1.5 kg" of the unit price); null when it is not read
  // ((fix/pilot-price-split-reading, FieldPolicy) policy: a box of a tool moved to the core (the price, the split) is read as the tool
  // reads it (QalcCore.numbers.readAmount with the box's policy), so that a box written again in another number format reads the same)
  function boxReading(t, nf, area, policy) {
    if (policy) { const r = QalcCore.numbers.readAmount(t, nf, policy); return r.kind === 'num' ? r.dec : null; }
    if (area) { const r = buyLine(t, nf); return r ? r.p + ' ' + r.n : null; }
    // ((2.2.0, refactor/field-policy) a box without a policy: read as every box was (everything), every digit kept
    const Q = QalcCore.numbers, v = Q.readAmount(t, nf, Q.POLICY.any);
    if (v.kind === 'num') return v.dec;
    const m = /^\s*([+−–-]?[0-9０-９][0-9０-９.,．，\u202f\u00a0]*)(.*)$/s.exec(t);
    const u = m ? Q.readAmount(m[1], nf, Q.POLICY.any) : null;
    return u && u.kind === 'num' ? u.dec + '|' + m[2].trim() : null;
  }
  // a number of a line written plainly in a number format (no groups), or null for one in the form 1e21
  const plainNum = (v, nf) => (/e/i.test(String(v)) ? null : String(v).replace('.', nf.dec));
  // ((2.1.0, B-10 A03-a) the text of a box written again from the number format it was typed in (from, a key of NUMFMTS: '.,') into that
  // of now (to), line by line for a box of several (the buys): each line read in its format, and written again only when the new text
  // reads the same in the new format (the swap of the signs, without the groups, or the price and the shares written plainly). A line
  // that is not read the same so is kept as it is and held (it was refused before, and would now be read: "1,2 100" with a decimal point
  // is 1.2 × 100 with a decimal comma), until it is typed again; a line read in neither format is kept and refused as before.
  // held: the lines held before, [[format, line]], read in their own format. → { t: the text, held: [[format, line]] }
  function convertBox(text, from, to, area, held, policy) {
    text = String(text);
    held = held || [];
    if (from === to && !held.length) return { t: text, held: [] };
    const toNf = nfOf(to), keep = [];
    const segs = area ? text.split(/(\r?\n|;)/) : [text];
    const out = segs.map((s, i) => {
      if (area && i % 2) return s;
      const line = s.trim();
      if (!line) return s;
      const h = held.find((x) => x[1] === line), fk = h ? h[0] : from, fromNf = nfOf(fk);
      if (!fromNf || !toNf || fk === to) return s;
      const a = boxReading(line, fromNf, area, policy);
      if (a === null) { if (boxReading(line, toNf, area, policy) !== null) keep.push([fk, line]); return s; }
      const r = area ? buyLine(line, fromNf) : null;
      const tries = [swapNumFmt(s, fromNf, toNf), swapNumFmt(s, fromNf, toNf, true)];
      if (r) { const p = plainNum(r.p, toNf), n = plainNum(r.n, toNf); if (p !== null && n !== null) tries.push(p + ' ' + n); }
      for (const c of tries) if (boxReading(c.trim(), toNf, area, policy) === a) return c;
      keep.push([fk, line]);
      return s;
    });
    return { t: out.join(''), held: keep };
  }
  // the lines of a box as they are read (those of the buys parted by a new line or ";"), for the held ones
  const boxLines = (t, area) => (area ? String(t).split(/\r?\n|;/) : [String(t)]).map((s) => s.trim()).filter(Boolean);
  // ((2.1.0, B-10 A03-a) a box held: the line of it that was typed in another number format and is not read the same in this one,
  // with what to do; null when none. A box of a choice that does not use it (when) does not stop the others
  function heldBox(fields, inputs, hold, v) {
    for (const f of fields) {
      const hs = hold[f.k];
      if (!hs || !hs.length || !inputs[f.k] || (f.when && !f.when(v))) continue;
      const lines = boxLines(inputs[f.k].value, f.area), i = lines.findIndex((l) => hs.some((h) => h[1] === l));
      if (i < 0) continue;
      const nf = nfOf(hs.find((h) => h[1] === lines[i])[0]) || NF, ex = '1' + nf.group + '234' + nf.dec + '5';
      return { bad: f.k, line: i + 1, msg: f.area ? trf('t.line-was-written-in-the.90f3fa', 'Line {0} was written in the earlier number format ({1}): check it and write it again', '{0} 行目は前の数の書き方（{1}）で書かれています。確かめて書き直してください', i + 1, ex)
        : trf('t.written-in-the-number-format.7f7677', '{0}: written in the earlier number format ({1}); check it and write it again', '{0}：前の数の書き方（{1}）で書かれています。確かめて書き直してください', f.label, ex) };
    }
    return null;
  }
  // ((2.4.0, TL-1) "empty", "a number" and "not a number" are three things: a box with a text that is no number is named by it, also while other boxes are still empty ("Enter A and B" was shown
  // over the abc typed in A), and in every tool of this frame, not one by one. (countRatio: 10 % people has its own sentence)
  const notNumber = (/** @type {string} */ k, /** @type {string} */ name, /** @type {string} */ text) => ({ bad: k, msg: trf('t.not-a-number.4172e2', '{0}: not a number: {1}', '{0}：数として読めません：{1}', name, clip(text.trim(), 16)) });
  function oddBox(fields, inputs, v) {
    const f = fields.find((f) => numBox(f) && f.read && !f.area && inputs[f.k] && !(f.when && !f.when(v)) && readBox(inputs[f.k].value, f.read).kind === 'bad' && !countRatio(inputs[f.k].value));
    return f ? notNumber(f.k, f.labelFor ? f.labelFor(v) : f.label, inputs[f.k].value) : null;
  }
  // the values a tool kept ('qalc.tool.' + id) in the number format of now. ((2.1.0, B-10 A03-a) Each box of numbers is read in the
  // format it was typed in: the one kept with it (src: { k: [format, text] }, the text as it was typed, until the box is typed in again),
  // or that of the values (f), or for values kept before 2.1.0 without it, the format of the first start of this version
  // ('qalc.tool.fmt0'); and written again by convertBox, the lines it cannot hold to the same reading held (hold: { k: [[format, line]] }).
  // Nothing is written back here: what is kept changes only when the tool saves its boxes, with the text as typed in src)
  function toolSaved(id, fields) {
    const o = Object.assign({}, store.get('qalc.tool.' + id, null) || {}), cur = nfKey(NF), f0 = store.get('qalc.tool.fmt0', null);
    const was = nfOf(o.f) ? o.f : nfOf(f0) ? f0 : cur;
    const src = o.src && typeof o.src === 'object' ? o.src : {}, hold = o.hold && typeof o.hold === 'object' ? o.hold : {};
    o.src = {}; o.hold = {};
    for (const fd of fields || []) {
      const k = fd.k;
      if (!numBox(fd) || typeof o[k] !== 'string') continue;
      const s = Array.isArray(src[k]) && nfOf(src[k][0]) && typeof src[k][1] === 'string' ? src[k] : [was, o[k]];
      const h = Array.isArray(hold[k]) ? hold[k].filter((x) => Array.isArray(x) && nfOf(x[0]) && typeof x[1] === 'string') : [];
      const r = convertBox(s[1], s[0], cur, fd.area, h, fd.read);
      o[k] = r.t;
      if (s[0] !== cur && r.t !== s[1]) o.src[k] = [s[0], s[1]];
      if (r.held.length) o.hold[k] = r.held;
    }
    o.f = cur;
    return o;
  }
  // a plain number for an expression ("1500", "0.08")
  // ((2.1.0, fix/price-exact, B-10 A07) exprIn: a number typed in a box, written for the engine as it was typed (its shortest decimal):
  // exprNum cuts to 12 digits, and 1000000000001 was written 1000000000000 (the statistics count on those 12 digits: statModels)
  // ((refactor/pilot-price-split, 12-15) both moved as they were to the core, core/src/numbers.ts ((QRF-04) then legacy.ts: they work with
  // JavaScript numbers, for the tools not moved to the core yet)
  // ((2.2.0, D-060【３】) the page calls neither any more (exprNum at 173 places, exprIn at 8): a number typed is written from its decimal
  // (boxExpr, statPlain), one worked out exactly from its decimal (decExpr), and only a value worked out in floating point by approxExpr.
  // QalcCore.legacy.exprNum and exprIn, and core/src/legacy.ts, were removed by D-061 (12-20, unused-request.md, the third request)
  // ((2.2.0, D-060【３】) a value worked out here in floating point (a coefficient of a fit, r, R², the volume and the surface of a smooth
  // profile), written for the engine with 12 significant digits and "−" for minus (the statistics' rule of 2.1.0: R4-07, N2-01): what
  // exprNum did, under a name that says what it is for. Never for a number typed or a value worked out exactly: those are written from
  // their decimals (boxExpr, statPlain, decExpr). The core has no JavaScript number since legacy.ts went; this stays in the page
  /** @param {number} v @returns {string} */
  const approxExpr = (v) => String(+(+v).toPrecision(12)).replace('-', '−'); // num-ok: approx (its body; each use is counted)
  // the usual rates of the tax on a price, the general one first, by the country of the device, as its money is ((LT, feature/next-14): they went by the
  // language, so that a phone of Mexico or Peru in Spanish was offered the 21, 10 and 4 % of Spain, and one of Austria or Switzerland the 19 and 7 %
  // of Germany). A country that is not here has no buttons: none is better than another country's. Seen on 2026-12-27; a new law changes a line here
  const TAX_BY_REGION = { JP: ['10', '8'], KR: ['10'], TW: ['5'], ID: ['11', '12'], DE: ['19', '7'], AT: ['20', '10', '13'], CH: ['8.1', '2.6', '3.8'], LI: ['8.1', '2.6', '3.8'],
    FR: ['20', '10', '5.5'], MC: ['20', '10', '5.5'], BE: ['21', '12', '6'], IT: ['22', '10', '4'], ES: ['21', '10', '4'],
    MX: ['16'], PE: ['18'], CO: ['19', '5'], AR: ['21', '10.5'], CL: ['19'], UY: ['22', '10'], EC: ['15'], DO: ['18'], VE: ['16'], HN: ['15'], NI: ['15'],
    BO: ['13'], CR: ['13'], SV: ['13'], GT: ['12'], PY: ['10'], PA: ['7'] };
  // (no country in the device's language: the country of the language, where it is nearly always the one)
  const TAX_COUNTRY = { ja: 'JP', de: 'DE', fr: 'FR', ko: 'KR', 'zh-TW': 'TW', it: 'IT', id: 'ID' };
  const taxRates = () => TAX_BY_REGION[deviceRegion() || TAX_COUNTRY[LANG] || ''] || [];
  // (MONEY_DEC, the decimals of money by the language, was replaced by those of the region's currency: MONEY)
  // money not set by a screen (the pay of "Time"): the decimals of the currency, with the zeros at the end
  // ((2.2.0, D-060【３】 continued) q: a quotient { n, d } of exact decimals (d not 0), rounded to the smallest unit of the money from the
  // decimal worked out with BigInt (a JavaScript number lost the last digits of a large amount)
  const fmtMoney = (q) => groupedNum(roundDigits(QalcCore.numbers.decQuotText(q.n, q.d, MONEY().dec + 3), 'dec', MONEY().dec, true));
  // the steps of money: 0.01 for 2 decimals, 0.001 for 3, 1 for none; the factor of an expression rounded in them
  // ((refactor/pilot-price-split, 12-15) worked out in the core (core/src/shop.ts), with a copy of what it needs of the money (coreMoney)
  const coreMoney = () => Object.freeze({ dec: MONEY().dec });
  // ((R1, 2.2.0, refactor-design.md version 7 §5.2 row 1) the settings of one calculation, reading or save, frozen (core/src/settings.ts):
  // made once where it starts and passed on, so that the code moved to the core reads none of S, NF, commaMode
  const settingsNow = () => QalcCore.settings.snapshot({ settings: S, nf: NF, money: MONEY(), lang: LANG, pro: hasPro() });
  // ((R2, 2.2.0) the forms the page saves and reads (QalcCore.codec, core/src/codec.ts), each registered once by its name
  const CODECS = QalcCore.codec.registry();
  // ((QRF-04) moneyStep, the step as a JavaScript number, dropped: nothing used it after the price tool worked on decimals)
  const moneyStepText = () => QalcCore.shop.moneyStepText(coreMoney());
  // ((2.1.0, fix/tool-numbers, B-10 A03) the boxes of the tools built in this session: written again in another number format when it
  // is chosen (numFmtTools), as the expression being typed is
  const toolBoxes = new Map(); // cache-ok: elements on screen
  // ((2.1.0, found with B-10 R5-03) the tools whose values were set from outside (toolWith: the example "Loan" of the first screen, the
  // next steps of a sum of money): read again when the tool opens. A tool opened before kept the boxes it showed, and calculated with
  // them: the example "Loan" showed the amount typed before (5), not 30,000,000, and wrote it back at the next change)
  const toolFresh = new Set(); // cache-ok: state (the tools to read again)
  // ((B-10 A03-a) as toolSaved: from the text as typed (src) or that of the box, line by line; the dates and times as they are)
  // ((2.1.0, fix/stats-table-format, B-10 R6-01) the statistics, once opened: their texts written again in another number format (was → now)
  let statsFmtTo = null;
  function numFmtTools(was) {
    const cur = nfKey(NF);
    for (const t of toolBoxes.values()) {
      // (src and hold: those of simpleTool; a box set up without them, as by the reviewer's check5.cjs, has none yet)
      const src = t.src || (t.src = {}), hold = t.hold || (t.hold = {}), shown = t.shown || (t.shown = {});
      for (const f of t.fields) {
        const inp = t.inputs[f.k];
        if (!numBox(f) || !inp) continue;
        // (an example shown: its values written again; the user's, kept with their format, are read when they come back)
        const s = (!(t.trying && t.trying()) && src[f.k]) || [nfKey(was), inp.value], r = convertBox(s[1], s[0], cur, f.area, hold[f.k], f.read);
        inp.value = r.t;
        if (s[0] !== cur && r.t !== s[1]) { src[f.k] = s; shown[f.k] = r.t; } else delete src[f.k];
        if (r.held.length) hold[f.k] = r.held; else delete hold[f.k];
      }
      t.save();
      if (t.extra) t.extra();
      if (t.p.run) t.p.run();
    }
  }
  function simpleTool(id, title, spec) {
    // ((2.5.0, T-1) the buttons of the words of a box (円 万 億, % 割) are shown for the box being typed in only: the answer was under the screen (5 rows of
    // buttons). The box tapped stays where it is on the screen: what is opened and closed above it is scrolled away, and where there is
    // nothing to scroll, the room of the buttons closed is kept, empty, until the next box or until no box is typed in
    function showUnits(body, row, inp) {
      if (row.classList.contains('units-on')) return;
      const was = Array.from(body.querySelectorAll('.units-on, .units-room')), top = () => inp.getBoundingClientRect().top, y = top(), at = body.scrollTop;
      for (const r of was) r.classList.remove('units-on', 'units-room');
      row.classList.add('units-on');
      body.scrollTop += top() - y;
      if (Math.abs(top() - y) < 1) return;
      for (const r of was) r.classList.add('units-room');
      body.scrollTop = at;
      body.scrollTop += top() - y;
    }
    const p = panel(id, title, (p) => {
      p.body.classList.add('own-place'); // (showUnits keeps the place; the browser's own keeping took a box 27 px away when the keys came back)
      // ((2.1.0, fix/tool-numbers, B-10 A03) kept with the number format they were typed in (f), and read in that of now
      toolFresh.delete(id);
      const saved = toolSaved(id, spec.fields);
      // ((B-10 A03-a) src, hold: the boxes kept as typed in another number format and their lines held (toolSaved); shown: their text
      // as written again. A box whose text is no longer that one (typed in, set by an example) is in the format of now: its text as typed
      // is let go, and so are its held lines that are no longer in it
      const inputs = {}, chosen = {}, src = saved.src, hold = saved.hold, shown = {};
      for (const k of Object.keys(src)) shown[k] = saved[k];
      const save = () => {
        if (trying) return; // ((R5-03) an example tried: what is kept stays the user's values)
        const o = { f: nfKey(NF) };
        for (const f of spec.fields) {
          o[f.k] = f.opts ? chosen[f.k] : inputs[f.k].value;
          if (src[f.k] && o[f.k] !== shown[f.k]) delete src[f.k];
          if (hold[f.k]) { const now = boxLines(o[f.k], f.area); hold[f.k] = hold[f.k].filter((h) => now.includes(h[1])); if (!hold[f.k].length) delete hold[f.k]; }
        }
        if (Object.keys(src).length) o.src = src;
        if (Object.keys(hold).length) o.hold = hold;
        store.persist('qalc.tool.' + id, o);
      };
      toolBoxes.set(id, { p, fields: spec.fields, inputs, save, src, hold, shown, extra: () => showExtra(), trying: () => trying });
      const box = (f) => {
        if (f.opts) {
          // a choice of a few: a switch (aria-pressed)
          chosen[f.k] = f.opts.some((o) => o[0] === saved[f.k]) ? saved[f.k] : f.def;
          const btns = f.opts.map(([v, label]) => tapButton({ text: decSign(label), 'aria-pressed': String(v === chosen[f.k]), class: v === chosen[f.k] ? 'on' : '', 'data-v': v }, () => {
            chosen[f.k] = v;
            btns.forEach((b, i) => { const on = f.opts[i][0] === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
            mine(); save(); showFields(); run();
          }));
          const row = el('div', { class: 'geo-size tool-choice', 'data-k': f.k }, el('span', { class: 'geo-lbl', text: f.label }), el('span', { class: 'seg mini', role: 'group', 'aria-label': f.label }, ...btns));
          row._f = f;
          return row;
        }
        // (1.16.0: f.area, a box of several lines, as the buys of "Average cost")
        const inp = f.area ? el('textarea', { rows: 4, inputmode: 'decimal', autocapitalize: 'off', spellcheck: 'false', placeholder: decSign(f.ph || ''), 'aria-label': f.label }) : el('input', { inputmode: f.kind === 'date' || f.kind === 'time' ? 'text' : 'decimal', type: 'text', autocapitalize: 'off', spellcheck: 'false', placeholder: decSign(f.ph || ''), value: typeof saved[f.k] === 'string' ? saved[f.k] : decSign(typeof f.def === 'function' ? f.def() : f.def || ''), 'aria-label': f.label });
        // (the keys of what goes into the box: qc-kinds.js)
        inp.dataset.bk = f.bk || kindOfRead(f);
        if (f.more1) inp.dataset.bkMore = f.more1;
        if (f.only1) inp.dataset.bkOnly = f.only1; // (in place of the signs of the kind)
        if (f.area) inp.value = typeof saved[f.k] === 'string' ? saved[f.k] : decSign(f.def || '');
        inp.addEventListener('input', () => { inp.removeAttribute('aria-invalid'); mine(); save(); showExtra(); run(); });
        inp.addEventListener('focus', () => { inp.select(); showUnits(p.body, row, inp); }); // (F, task 3: a value is replaced by typing, as in the shapes)
        inp.addEventListener('blur', () => setTimeout(() => { if (!document.activeElement.closest('[data-k]')) for (const r of p.body.querySelectorAll('.units-room')) r.classList.remove('units-room'); }, 250));
        inputs[f.k] = inp;
        const row = el('label', { class: 'geo-size' + (f.area ? ' tool-area' : ''), 'data-k': f.k }, el('span', { class: 'geo-lbl', text: f.label }), inp);
        // ((2.2.0, D-053, the owner's choice of 12-15) the keyboard of a box is for numbers (inputmode decimal): 割, 円, 万 and 億 could
        // not be typed. Small buttons beside the box add them at the end of the value, only those its policy reads (f.read)
        const units = unitButtons(f.read);
        if (units.length) row.append(el('span', { class: 'tool-units', role: 'group', 'aria-label': tr('t.add-to-the-value.286b61', 'Add to the value', '値の後ろに付ける') },
          ...units.map((u) => tapButton({ class: 'area-chip tool-unit', text: u, 'aria-label': f.label + tr('t.x.ceca32', ': ', '：') + trf('t.add.cf8736', 'Add {0}', '「{0}」を付ける', u) }, () => {
            if (!addUnit(inp, u)) return;
            mine(); save(); showExtra(); run();
          }))));
        const put = (v) => { inp.value = decSign(v); mine(); save(); showExtra(); run(); };
        // (f.pick, 2.3.1: a button that opens a screen to choose the value from, as the currencies)
        if (f.chips) row.append(el('span', { class: 'tool-mini-chips' }, ...f.chips().map((c) => (typeof c === 'string' ? [c, decSign(c)] : c)).map(([c, name]) => tapButton({ class: 'area-chip', text: name, 'aria-label': f.label + tr('t.x.ceca32', ': ', '：') + name }, () => put(c)))));
        // ((2.6.0, T3) f.swap: the texts of this box and of that one change places, each with what is kept of it (the number format it was typed in), and the answer is worked out again)
        if (f.swap) row.append(el('span', { class: 'tool-mini-chips' }, tapButton({ class: 'area-chip tool-swap', text: '⇅ ' + tr('t.swap-a-and-b.168313', 'Swap A and B', 'A と B を入れ替える') }, () => swapBoxes(f.swap, f.k))));
        if (f.pick) row.append(tapButton({ class: 'area-chip tool-pick', 'data-pick': f.k, 'aria-haspopup': 'dialog', text: '🔍 ' + f.pick.name }, () => f.pick.open(inp.value, put)));
        row._f = f;
        // ((2.6.0, T1) f.pairs: the lines of the box as rows of two boxes, over it; the box itself, for several lines at once, behind a name)
        return f.pairs ? f.pairs(row, inp, { button: tapButton, dec: decSign, tableIn }) : row;
      };
      const swapBoxes = (a, b) => {
        const t = inputs[a].value;
        inputs[a].value = inputs[b].value; inputs[b].value = t;
        for (const o of [src, hold, shown]) { const x = o[a]; if (o[b] === undefined) delete o[a]; else o[a] = o[b]; if (x === undefined) delete o[b]; else o[b] = x; }
        mine(); save(); showExtra(); run();
      };
      const chips = el('div', { class: 'rev-ex tool-chips' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
        ...spec.chips.map(([label, vals]) => tapButton({ class: 'area-chip', text: label }, () => {
          // (1.16.0, BG17G of the full suite: with a decimal comma the examples and the defaults of the stock tools put 20.315,
          // 0.1% and 2.8 with a point; as typed in the number format, as the placeholders already were)
          trying = { label };
          fillWith(vals, false);
          showFields(); run();
        })));
      // ((2.1.0, B-10 R5-03: ChatGPT's fifth review) an example sets every box and choice, those it does not name to their defaults (a
      // second discount of 50 % left in "More" made the 1,458 yen of "1500, 10% off, tax 8%" 729), and is shown in place of the user's
      // values, which stay as they were kept: until a box or a choice is changed or "Use this example", and back with "Back to your
      // values" or when the tool is closed (as the examples of the statistics, I-01). trying: { label } while one is shown
      let trying = null;
      const defOf = (f) => (typeof f.def === 'function' ? f.def() : f.def);
      const setChoice = (k, v) => {
        chosen[k] = v;
        const row = rows.find((r) => r._f.k === k);
        if (row) row.querySelectorAll('button').forEach((b, i) => { const on = row._f.opts[i][0] === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      };
      // the boxes and the choices set from o: the values kept (kept: as they are) or those of an example (in the number format of now)
      const fillWith = (o, kept) => {
        for (const f of spec.fields) {
          if (f.opts) { setChoice(f.k, f.opts.some((x) => x[0] === o[f.k]) ? o[f.k] : f.def); continue; }
          const ds = (t) => (numBox(f) ? decSign(t) : t); // (the dates and times as they are: B-10 A03-b)
          inputs[f.k].value = typeof o[f.k] === 'string' ? (kept ? o[f.k] : ds(o[f.k])) : ds(defOf(f) || '');
        }
      };
      const rows = spec.fields.map(box);
      const tryNote = el('div', { class: 'stat-try tool-try', role: 'status', hidden: '' });
      const showTry = () => {
        tryNote.textContent = '';
        tryNote.hidden = !trying;
        if (!trying) return;
        tryNote.append(el('div', { class: 'stat-try-t', text: trf('t.showing-the-example-your.37753c', 'Showing the example “{0}”: your values are kept', '例「{0}」を表示しています（自分の値はそのままです）', trying.label) }),
          el('div', { class: 'stat-try-b' },
            tapButton({ class: 'btn tool-try-back', text: tr('t.back-to-your-values.804edf', 'Back to your values', '自分の値に戻る') }, () => leaveTry()),
            tapButton({ class: 'btn tool-try-use', text: tr('t.use-this-example.20d2d7', 'Use this example', 'この例から始める') }, () => { mine(); save(); })));
      };
      // the values shown become the user's (a box or a choice changed, "Use this example"): kept by save, which lets go the texts as
      // typed (src) and the held lines (hold) of the user's values that are no longer in the boxes
      const mine = () => { if (trying) { trying = null; showTry(); } };
      // the user's values as kept, shown again (as toolSaved gives them)
      const reset = (to, from) => { for (const k of Object.keys(to)) delete to[k]; Object.assign(to, from || {}); };
      const reload = () => {
        trying = null;
        const o = toolSaved(id, spec.fields);
        reset(src, o.src); reset(hold, o.hold); reset(shown, null);
        for (const k of Object.keys(src)) shown[k] = o[k];
        fillWith(o, true);
        showFields();
      };
      const leaveTry = () => { if (trying) { reload(); run(); } };
      // (the held lines are those of the user's values: not while an example is shown)
      const held = () => (trying ? {} : hold);
      p.reload = reload;
      p.onClose = () => leaveTry();
      const main = el('div', { class: 'tool-fields' }, ...rows.filter((r) => !r._f.more));
      const moreRows = rows.filter((r) => r._f.more);
      const more = moreRows.length ? el('details', { class: 'sec-more' }, el('summary', { text: tr('t.more.41296f', 'More ▾', '詳しく ▾') }), ...moreRows) : null;
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const outs = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      const tableBox = el('div', { class: 'tool-table' });
      const caution = spec.invest ? investLine(spec.caution) : spec.caution ? cautionLine(spec.caution) : null;
      // fields shown only for some choices (when: values → boolean)
      // ((2.4.0, TL-2) after every change of a box too: the name of a rate has the currency typed in another box)
      const showNames = (v) => { for (const r of rows) if (r._f.labelFor) { const t = r._f.labelFor(v), l = r.querySelector('.geo-lbl'), i = r.querySelector('input'); if (l) l.textContent = t; if (i) i.setAttribute('aria-label', t); } };
      // (labelFor, 1.16.0 T5: a name that follows the choices, as the dates of an age: "Birthday")
      const showFields = () => {
        const v = values();
        for (const r of rows) {
          if (r._f.when) r.hidden = !r._f.when(v);
        }
        showNames(v);
        // ((1.18.1, found by the search for buttons that do nothing) "More ▾" with none of its fields for the choice made (Average cost:
        // "To reach a target average") opened on nothing: it is not shown then)
        if (more) more.hidden = moreRows.every((r) => r.hidden);
        showTry(); showExtra();
      };
      // ((2.1.0, B-10 J5-03: ChatGPT's fifth review, D-038) the values in "More" that are not the defaults, over the answer: they change
      // it unseen ("Second discount (%): 50"); those used by the choices made, while "More" is closed. Written when a value or a choice
      // changes, and when "More" is opened or closed
      const extraEl = el('div', { class: 'tool-extra', hidden: '' });
      const showExtra = () => {
        for (const r of rows) if (r._sync) r._sync();
        const extra = moreRows.filter((x) => !x.hidden).map((x) => x._f).map((f) => {
          if (f.opts) return chosen[f.k] !== f.def ? [f.label, (f.opts.find((o) => o[0] === chosen[f.k]) || [, ''])[1]] : null;
          const t = inputs[f.k].value.trim(), d = decSign(String(defOf(f) == null ? '' : defOf(f))).trim();
          return t !== d && !(d === '' && decIs(boxDec(t, f.read), '=', 0)) ? [f.label, t] : null;
        }).filter(Boolean);
        extraEl.textContent = extra.length ? tr('t.from-more.948224', 'From “More”: ', '「詳しく」の値：') + extra.map((x) => trf('t.x.4d3c41', '{0}: {1}', '{0}：{1}', x[0], x[1])).join(' · ') : '';
        extraEl.hidden = !extra.length || !!(more && more.open);
      };
      if (more) more.addEventListener('toggle', () => showExtra());
      const values = () => { const v = {}; for (const f of spec.fields) v[f.k] = f.opts ? chosen[f.k] : inputs[f.k].value; return v; };
      // ((2.1.0, B-10 R5-11: ChatGPT's fifth review) the generation (seq) taken when a box or a choice changes, not 120 ms later when
      // the calculation starts: until then the answer of before stayed live (Keep in the history, Copy, the table), and an answer of
      // before that came back in that time was shown. The answers of before are dimmed and do nothing (inert) until the new one
      // ((R3, 2.2.0) the generations of QalcCore.async.latest, core/src/async.ts: the newest is the one that lives)
      const gen = QalcCore.async.latest('everyday');
      const stale = (on) => { outs.inert = on; tableBox.inert = on; };
      const calc = debounce(async () => {
        const my = gen.now();
        msg.textContent = '';
        let r, seen = null;
        // ((2.1.0, I-04) the numbers shown by this calculation, with their values before rounding: digitsMark)
        try { r = (spec.fields && heldBox(spec.fields, inputs, held(), values())) || await (seen = digitsMark(), spec.run(values(), inputs)); } catch (e) { r = { msg: tr('t.could-not-calculate-this.f27a9a', 'Could not calculate this', '計算できませんでした') }; }
        if (!gen.current(my)) return;
        if (!r || !r.bad) r = oddBox(spec.fields, inputs, values()) || r;
        outs.textContent = ''; tableBox.textContent = '';
        fit();
        const reads = Object.assign({}, spec.reads ? spec.reads(values()) : null, r && r.reads);
        for (const row of rows) { const t = reads[row._f.k] || '', s = row.querySelector('.tool-read'); if (s) s.textContent = t; else if (t) row.append(el('small', { class: 'tool-read', text: t })); } // (SCREENS 03: what a box without a unit is taken for)
        stale(false);
        for (const x of Object.values(inputs)) { x.removeAttribute('aria-invalid'); if (x._mark) x._mark(0); } // (the boxes marked before; the wrong one again below)
        if (!r || r.msg) {
          msg.textContent = (r && r.msg) || ''; outs.hidden = true;
          // ((2.2.1, UI-03) nothing typed yet: what to enter is asked in gray, and no box is marked; red is for what is wrong)
          // ((2.6.0) the next box of a row half typed (lacks) is asked for in gray too)
          const ask = !!(r && r.lacks) || !trying && spec.fields.every((f) => f.opts || !inputs[f.k].value.trim() || inputs[f.k].value === decSign(String(defOf(f) == null ? '' : defOf(f))));
          msg.classList.toggle('ask', ask);
          // ((2.1.0, fix/time-ampm-twelve, B-10 C2) choices that put a box right (a time read two ways): [label, the box, its new text]
          if (r && r.choices) msg.append(el('div', { class: 'geo-msg-acts' }, ...r.choices.filter((c) => inputs[c[1]]).map(([label, k, val]) => tapButton({ class: 'btn', text: label }, () => {
            if (!gen.current(my)) return;
            inputs[k].value = val; inputs[k].dispatchEvent(new InputEvent('input', { bubbles: true }));
          }))));
          if (r && r.bad && inputs[r.bad] && !ask) {
            inputs[r.bad].setAttribute('aria-invalid', 'true');
            if (inputs[r.bad]._mark) inputs[r.bad]._mark(r.line || 0, r.lacks); // (the box of the row that is wrong: buyPairs)
            // ((2.1.0, B-10 R5-04) a box in "More" that is wrong: "More" opened, so that the box marked is seen)
            if (more && !more.open && moreRows.some((x) => x._f.k === r.bad)) more.open = true;
          }
          return;
        }
        outs.hidden = false;
        if (spec.fields.some((f) => f.read === QalcCore.numbers.POLICY.money && inputs[f.k].value.trim() && (!f.when || f.when(values()))) && !unitWord() && !/^(?:percent|fxstock)$/.test(id)) outs.append(el('small', { class: 'tool-cur', text: trf('t.amounts-in.5de2f4', 'Amounts in {0}', '金額は {0}', MONEY().cur) })); // (SCREENS 10: 円 stands at the amount itself)
        r.rows.forEach((row, i) => {
          // ((1.18.1, found by the search for buttons that do nothing) a row without an expression (the tax, the interest in all…) did
          // nothing when tapped, unlike the others: it offers to copy its value)
          // ((2.1.0, feature/rounded-values, B-10 I-04) a value shown rounded: its sheet says the value before rounding, and copies either
          // (not a row with a text of its own to copy, J5-01: a sentence of amounts, rounded as its purpose)
          // ((2.2.0, fix/result-rounding, QRF-27) a row with its exact value (the price, the split: row.exact) says its own value before
          // rounding; until then it was looked up by the text shown, and two rows shown the same (3,000円 of 3,400 and of 3,300) said none
          const own = row.copy == null && row.exact && typeof row.exact.value === 'string' ? shownBeforeValue(row.value, row.exact.value) : undefined;
          const rowValue = (q) => q.exact || rowExact(q.value, seen) || { asShown: 'rounded as its purpose (a price with tax)' };
          const how = {}, full = row.copy != null ? null : own !== undefined ? own : shownBefore(row.value, seen, how);
          const node = tapButton({ class: 'geo-row' + (i === 0 ? ' tool-main' : '') }, () => { if (!gen.current(my)) return; if (row.expr) resultSheet({ title: row.name, expr: row.expr, shown: '= ' + row.value, copy: row.value, value: rowValue(row), full, js: how.js }); else valueSheet(row.name, row.value, row.copy, { full, js: how.js }); });
          node.append(el('span', { class: 'geo-name' }, row.name, row.small ? el('small', { text: row.small }) : ''), el('span', { class: 'geo-val', text: row.value }));
          outs.append(node);
          // ((1.17.0, item 10 of the list, the owner's choice of 11-29 00:30) under the main answer, what a tap on it offers, in sight:
          // Keep it in the history and Copy (the other rows keep it behind a tap, as before)
          if (i === 0 && row.expr) {
            outs.append(el('div', { class: 'tool-acts' },
              tapButton({ class: 'btn', text: tr('t.keep-in-the-history.6677fd', 'Keep in the history', '履歴に残す'), 'aria-label': trf('t.keep-in-the-history.804b06', 'Keep “{0}” in the history', '「{0}」を履歴に残す', row.name) }, () => { if (!gen.current(my)) return; keepResult({ expr: row.expr, shown: '= ' + row.value, value: rowValue(row) }); reviewMoment('tool'); }),
              tapButton({ class: 'btn', text: tr('t.copy.af74f7', 'Copy', 'コピー'), 'aria-label': trf('t.copy.af6367', 'Copy “{0}”', '「{0}」をコピー', row.name) }, () => { if (!gen.current(my)) return; copyText(ungroupText(row.value)); reviewMoment('tool'); })));
          }
        });
        fit();
        if (r.after) outs.append(r.after());
        if (r.table) showTable(tableBox, r.table);
      }, 120);
      const run = () => { showNames(values()); gen.next(); stale(true); calc(); };
      const fit = QC.text.fitting(p.body); p.body.addEventListener('input', fit); p.body.addEventListener('change', fit); if (more) more.addEventListener('toggle', fit); // (after the values of an example too: run)
      p.body.append(chips, main, ...(more ? [more] : []), msg, outs, ...(caution ? [caution] : []), tableBox, el('div', { class: 'form-hint', text: spec.hint }));
      chips.after(tryNote);
      outs.before(extraEl);
      showFields();
      p.run = run;
      // ⋯: the digits shown (feature/screen-digits), for the tools that have them (not dates and times)
      if (DIGIT_SCREENS().some((d) => d[0] === id)) { digitsButton(p, id); digitsRefresh[id] = () => p.run(); }
      run();
    });
    if (toolFresh.delete(id) && p.reload) p.reload();
    p.run && p.run();
    return p;
  }
  // a table of a tool (a loan, savings): shown (free), the first rows and "All rows ▾", copy, and
  // saving as a CSV file (QCalc Pro, the key 'tables', as exporting the history)
  function showTable(box, t) {
    const head = el('tr', {}, ...t.head.map((h) => el('th', { text: h })));
    // ((2.1.0, feature/table-months, J5-04) t.wrap1: the first cell may break before its "(…)" on a narrow screen ("1 J. 6 M." over
    // "(18 Monate)"), so that the amounts stay on the screen; the text of the cell, the copy and the CSV stay as they are
    const cell1 = (c) => { const m = t.wrap1 && /^(.*?\S)(\s?)([(（][^(（]*)$/.exec(c); return m ? el('td', { class: 'wrap1' }, el('span', { text: m[1] }), m[2], el('span', { text: m[3] })) : el('td', { text: c }); };
    const body = (rows) => rows.map((r) => el('tr', {}, ...r.map((c, i) => (i === 0 ? cell1(c) : el('td', { text: c })))));
    const tbl = el('table', { class: 'tool-tbl', 'aria-label': t.title }, el('thead', {}, head), el('tbody', {}, ...body(t.rows.slice(0, 12))));
    const all = t.rows.length > 12 ? el('details', { class: 'sec-more' }, el('summary', { text: trf('t.all-rows.77afdf', 'All {0} rows ▾', '全 {0} 行 ▾', t.rows.length) })) : null;
    if (all) all.addEventListener('toggle', () => { if (all.open && !all._done) { all._done = true; tbl.tBodies[0].append(...body(t.rows.slice(12))); } }, { once: false });
    const copy = tapButton({ class: 'btn', text: tr('t.copy-the-table.d73889', 'Copy the table', '表をコピー') }, () => { copyText([t.head].concat(t.rows).map((r) => r.join('\t')).join('\n')); reviewMoment('tool'); });
    const csv = tapButton({ class: 'btn', text: tr('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存') + (PRO_GATES.tables === 'pro' && !hasPro() ? '  ⭐ Pro' : '') }, () => saveTableCsv(t));
    const pic = tapButton({ class: 'btn', text: tr('t.share-as-a-picture.80f67a', 'Share as a picture', '画像で共有') }, () => shareData(tablePng(t.title, t.head, t.rows), 'image/png', t.title + ' — QCalc', 'QCalc-table')); // ((1.22.0, 4))
    // ((2.1.0, fix/money-tables, J5-06) t.note: a line under the table (the loan: its payments as shown added up)
    box.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: t.title }), el('div', { class: 'tbl-wrap' }, tbl), ...(all ? [all] : []), ...(t.note ? [el('div', { class: 'tool-tbl-note', text: t.note })] : []), el('div', { class: 'tool-tbl-btns' }, copy, csv, pic));
  }
  // ((2.2.0, refactor/codec-tools) the CSV of a table as QCalc writes it: a BOM, each cell in quotes (a quote in it written twice), the
  // cells parted by sep, each row ended by CR LF; the one writer of the tables of the tools, the statistics and the calculation notes
  const csvCell = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  /** @param {ReadonlyArray<ReadonlyArray<unknown>>} rows @param {string} sep @returns {string} */
  function csvText(rows, sep) {
    return '\ufeff' + rows.map((r) => r.map(csvCell).join(sep)).join('\r\n') + '\r\n';
  }
  // ((2.2.0, fix/codec-tools-rules, D-056 【１】 Codec) that CSV read as "Read a CSV file" of the statistics reads it (the BOM taken out,
  // CR LF and CR as LF, importCsvRows), and the form of the page for a table (TABLE_CSV, QalcCore.codec): written by csvText, read by
  // csvRead, every cell kept as it is written. A table is saved only when its text reads back to the same cells (saveChecked: the rule
  // of the history's CSV, J6-03, for every table); a cell with a CR in it ("a\r\nb") would come back as "a\nb", and is not saved
  /** @param {string} text @returns {string[][]} */
  function csvRead(text) {
    return importCsvRows(String(text).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n'));
  }
  // ((2.3.1, S-09) the cells of a CSV for the notes read through the door of the tables: the sign between them and the decimal sign asked about when there are two ways; false: not to be read
  async function linesOfCsv(got, text) { // await-ok(1): the file the user opened, after the sheet
    const plain = text.replace(/^\ufeff/, '').replace(/\r\n?/g, '\n').trimEnd(), T = await tableIn((sep) => importCsvRows(plain, sep), ['\t', '', ';', ','], true);
    if (!T) return false;
    got.rows = T.rows;
    got.lines = T.rows.map((r) => r[0].replace(/[\n\t]/g, ' '));
    return true;
  }
  const csvKeys = (rows) => [].concat(...rows.map((r, i) => r.map((c, j) => i + ':' + j + ':' + String(c))));
  const TABLE_CSV = CODECS.add({
    kind: 'table-csv', version: 1,
    encode: (v) => csvText(v.rows, v.sep),
    decode: (text) => ({ ok: true, value: { rows: csvRead(text) } }),
    keys: (v) => csvKeys(v.rows)
  });
  // the row and the column (from 1) of the cell at of the keys of rows (saveChecked's at; the first cell when none is said)
  /** @param {ReadonlyArray<ReadonlyArray<unknown>>} rows @param {number} at @returns {[number, number]} */
  function csvAt(rows, at) {
    let k = at < 0 ? 0 : at;
    for (let i = 0; i < rows.length; i++) { if (k < rows[i].length) return [i + 1, k + 1]; k -= rows[i].length; }
    return [Math.max(rows.length, 1), 1];
  }
  // a table checked by TABLE_CSV before it is saved: its text, or null when it would not be read back (said)
  /** @param {ReadonlyArray<ReadonlyArray<unknown>>} rows @param {string} sep @returns {string | null} */
  function tableCsvChecked(rows, sep) {
    const r = QalcCore.codec.saveChecked(TABLE_CSV, { rows, sep });
    if (r.ok) return r.text;
    const at = csvAt(rows, r.at);
    messageSheet(trf('t.not-saved-row-column-of-the.92b153', 'Not saved: row {0}, column {1} of the table would not be read back from the CSV file as it is', '保存しませんでした：表の {0} 行目・{1} 列目が、CSV ファイルからそのまま読み戻せません', at[0], at[1]), true);
    return null;
  }
  function saveTableCsv(t) {
    if (!proGate('tables')) return;
    const sep = commaMode ? ';' : ',';
    const plain = (c) => String(c).replace(new RegExp('\\' + NF.group.replace(/[ ]/, ' '), 'g'), '').replace(/−/g, '-');
    // (1.12.0, D7: the tables of the tools with all the digits of their numbers, unless "as shown" is chosen)
    const full = t.raw && digits().csv === 'full';
    // ((2.1.0, B-10 R6-02) t.asIs: the cells are written as they are (the statistics: each from its value, statCsvRows)
    // ((2.2.0, D-056 Codec) t.text: a CSV checked already by its own form (the statistics: STATS_CSV); else the table checked by TABLE_CSV
    const csv = typeof t.text === 'string' ? t.text : tableCsvChecked([t.head].concat(t.rows.map((r, j) => r.map((c, i) => (t.asIs ? c : full ? csvNum(t.raw[j][i]) : i === 0 ? c : plain(c))))), sep);
    if (csv === null) return;
    const d = clock.date(), z = (n) => String(n).padStart(2, '0');
    const name = 'QCalc-' + t.name + '-' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '.csv';
    saveText('table', name, 'text/csv', csv);
  }
  // (1.16.0, the review of 11-24, T2) 1,234.50 × 1.19 / 0.01 was 146905.49999999997 and was rounded down to 1,469.05 (1,212 prices up to
  // 2,000.00 with the usual tax rates were one cent off): from 1.16.0 the quotient was read as a decimal of 12 significant digits first
  // (roundBy), and from 2.1.0 it is exact (roundExact); half rounded away from zero
  // ((2.1.0, fix/price-exact, B-10 A07) the amounts of the price tool worked out exactly: a number of a box as a fraction [n, d] of BigInt
  // (its shortest decimal: 19.99, 1000000000001, 1.5e-7), the products with the percentages, and the rounding to the currency's unit on
  // the fraction (down, up, nearest: half away from zero, as the engine's round). Until then the quotient was cut to 12 significant
  // digits first (roundBy): 1000000000001 with no discount and no tax was 1000000000000, one yen lost
  // ((refactor/pilot-price-split, 12-15) exactDec, roundExact, unitsValue and roundFn moved as they were to the core (core/src/numbers.ts,
  // core/src/shop.ts); the price tool asks the core for its amounts and expressions (QalcCore.shop.price)
  const ROUNDING = () => [['down', tr('t.down.bf93e5', 'Down', '切り捨て')], ['near', tr('t.nearest.76b1eb', 'Nearest', '四捨五入')], ['up', tr('t.up.2038bd', 'Up', '切り上げ')]];
  const unitWord = () => (MONEY().cur === 'JPY' ? tr('t.x.da39a3', '', '円') : '');

  // ((2.2.0, D-053) the words a box may end with, as buttons beside it (QalcCore.numbers.POLICY): a sum of money 円 (yen only), 万 and
  // 億; a rate % and 割; a number of shares 万 (a count, of years or people: none, 2.5.0, T-1; 1.5万 typed is read). In Japanese only, but % in every language (割, 万, 億 and 円 are Japanese)
  // (D-274) the kind of a box (qc-kinds.js) from what it reads
  /** @param {any} f */
  function kindOfRead(f) {
    const P = QalcCore.numbers.POLICY;
    /* kinds */ return f.kind === 'date' ? 'day' : f.kind === 'time' ? 'time' : f.read === P.rate ? 'percent' : f.read === P.count ? 'count' : f.read === P.shares ? 'shares' : f.read === P.fee ? 'fee' : 'money';
  }
  function unitButtons(policy) {
    if (!policy) return [];
    const ja = LANG === 'ja', out = [];
    if (policy.currency && ja && MONEY().cur === 'JPY' && !policy.percent) out.push('円');
    if (policy.bigWords && (policy.currency || policy.shares) && ja && !policy.percent) out.push('万');
    if (policy.bigWords && policy.currency && ja) out.push('億');
    if (policy.percent) { out.push('%'); if (ja) out.push('割'); }
    return out;
  }
  // a word added at the end of the value: % and 割 take the place of one already there (10% → 10割), 円 is not added twice, 万 and 億 go
  // before a 円 at the end (1500円 → 1500万円) and not after the same word (1億億). An empty box takes nothing (false). The caret is put
  // at the end, so that more digits can follow (1億 → 1億2000)
  function addUnit(inp, u) {
    let v = inp.value.replace(/\s+$/, '');
    if (!/\d/.test(v)) { inp.focus(); return false; }
    if (u === '%' || u === '割') v = v.replace(/(?:%|割)$/, '') + u;
    else if (u === '円') v = v.replace(/円$/, '') + u;
    else if (new RegExp(u + '(円)?$').test(v)) return false;
    else v = /円$/.test(v) ? v.slice(0, -1) + u + '円' : v + u;
    inp.value = v;
    inp.removeAttribute('aria-invalid');
    try { inp.focus(); inp.setSelectionRange(v.length, v.length); } catch (e) { }
    return true;
  }

  // ---- Shopping: the price with a discount and the tax
  function openPriceTool() {
    const rates = taxRates();
    return simpleTool('price', tr('t.price-discount-and-tax.5d36b8', 'Price: discount and tax', '値段：割引と税'), {
      chips: [[tr('t.1500-10-off-tax-8.3dcfc7', '1500, 10% off, tax 8%', '1500 円・1割引・税 8%'), { price: '1500', off: '10', tax: '8', dir: 'add' }],
        [tr('t.tax-included-1100-before-tax.827dc1', 'Tax included 1100 → before tax', '税込 1100 円 → 税抜'), { price: '1100', off: '', tax: rates[0] || '10', dir: 'remove' }]],
      fields: [
        { k: 'dir', label: tr('t.the-price-is.d85235', 'The price is', '値段は'), opts: [['add', tr('t.before-tax.1be6cd', 'before tax', '税抜')], ['remove', tr('t.with-tax.4b1920', 'with tax', '税込')]], def: 'add' },
        // ((2.1.0, B-10 R5-09) the example of a price with cents in the number format of the page (the box writes it so): it was "e.g. 19,99"
        // in every format, refused with a decimal point)
        // ((fix/pilot-price-split-reading, FieldPolicy) read: what each box may hold besides a number (QalcCore.numbers.POLICY): the
        // price a sum of money (1500円, 1億), the tax and the discounts a rate (10%, 3割); used by the tool and when a box is written again
        { k: 'price', label: tr('t.price.3e8248', 'Price', '値段'), def: '', ph: MONEY().dec ? tr('t.e-g-19-99.c885ea', 'e.g. 19.99', '例：19.99') : tr('t.e-g-1500.58701a', 'e.g. 1500', '例：1500'), read: QalcCore.numbers.POLICY.money },
        { k: 'off', more1: LANG === 'ja' ? '割 分' : '', label: tr('t.discount.2d08e3', 'Discount (%)', '割引（% か ○割）'), def: '', ph: tr('t.e-g-10.a68658', 'e.g. 10', '例：10、3割'), when: (v) => v.dir === 'add', read: QalcCore.numbers.POLICY.rate },
        { k: 'tax', label: tr('t.tax-rate.f8e36b', 'Tax rate (%)', '税率（%）'), def: rates[0] ? toDisplay(rates[0]) : '', ph: tr('t.e-g-10.a68658', 'e.g. 10', '例：10'), chips: () => rates.map((r) => toDisplay(r)), read: QalcCore.numbers.POLICY.rate },
        { k: 'round', label: tr('t.rounding.905cc3', 'Rounding', '端数'), opts: ROUNDING(), def: LANG === 'ja' ? 'down' : 'near' },
        { k: 'off2', more1: LANG === 'ja' ? '割 分' : '', label: tr('t.second-discount.746c00', 'Second discount (%)', '続けての割引（%）'), def: '', ph: tr('t.e-g-5.803175', 'e.g. 5', '例：5'), more: true, when: (v) => v.dir === 'add', read: QalcCore.numbers.POLICY.rate }
      ],
      hint: tr('t.the-discount-is-taken-first.f040dc', 'The discount is taken first, then the tax is added; the result is rounded to the currency’s unit as chosen.', '割引を先に引いてから税を足し、最後に端数を処理します（日本語では 1 円単位）。'),
      caution: tr('t.the-tax-rates-are-the-usual.2b7c49', 'The tax rates are the usual rates as of November 2026; check the rate that applies.', '前提：税率の初期値は 2026 年 11 月時点のもの。当てはまる税率を確かめてください。'),
      run: async (v) => {
        // ((2.1.0, B-10 R5-04: ChatGPT's fifth review) the discounts only for a price before tax, where they are asked; a second discount
        // of 120 % hidden in "More" stopped "with tax → before tax" (1100 at 10 %: 1000) and marked the first discount)
        // ((fix/pilot-price-split-reading, 12-15, D-043) each box read in three answers (QalcCore.numbers.readAmount: empty, a number with
        // every digit, or not a number), and the amounts worked out from those decimals: "2 3" was read 23 (P1), a price of 17 digits lost
        // its last digits (P2). An empty tax or discount is 0 as before; a box of spaces only is empty (it was "not a number")
        const st = settingsNow(), Q = QalcCore.numbers, read = (k) => Q.readAmount(v[k], st.nf, k === 'price' ? Q.POLICY.money : Q.POLICY.rate);
        const add = v.dir === 'add', P = read('price'), O = add ? read('off') : { kind: 'empty' }, O2 = add ? read('off2') : { kind: 'empty' };
        if (P.kind === 'empty') return { msg: tr('t.enter-the-price.14edc2', 'Enter the price', '値段を入れてください') };
        const offs = (O.kind === 'num' && O.dec !== '0') || (O2.kind === 'num' && O2.dec !== '0');
        const uE = moneyStepText(), m = v.round;
        const rows = [];
        // ((2.1.0, B-10 A07) exactly (exactDec, roundExact); the tax and what is saved as differences of whole units
        // ((refactor/pilot-price-split, 12-15) the amounts and their expressions worked out in the core as before (core/src/shop.ts), with a
        // copy of what it needs of the money; the words, the digits shown and what the history keeps stay here
        // ((QRF-06) the rules of the boxes (a price from 0, a tax from 0 to below 100 %, a discount from 0 to 100 %) are kept by the core,
        // which says the first box that breaks one; here, its message (as before, in the same order)
        const c = QalcCore.shop.price({ add, price: P, tax: read('tax'), off: O, off2: O2, mode: m }, st.money);
        if (c.bad === 'tax') return { msg: tr('t.the-tax-rate-must-be-a.90e254', 'The tax rate must be a number from 0 to 100, such as 10', '税率は 0〜100 の数にしてください（例：10）'), bad: 'tax' };
        if (c.bad === 'off' || c.bad === 'off2') return { msg: tr('t.a-discount-must-be-from-0-to.7df2e8', 'A discount must be from 0 to 100%', '割引は 0〜100% にしてください'), bad: c.bad };
        if (c.bad) return { msg: tr('t.the-price-must-be-a-number.fdfa03', 'The price must be a number, such as 1500', '値段は 1500 のような数にしてください'), bad: 'price' };
        // ((2.1.0, fix/price-shown-value, B-10 R6-06: ChatGPT's sixth review of 12-14, J6-02) an amount rounded as its purpose (the tax, the
        // discount: to the unit of the money, as chosen), then perhaps shown with fewer digits (the digits of the screen): the amount itself
        // is what the history keeps for #n (exact: 1648 for "1,600円" shown with 2 significant digits; it was 1600), with how it was rounded
        const round = { m, step: uE, cur: MONEY().cur };
        // ((fix/pilot-price-split-reading, 12-15) the amounts are decimals: the history keeps them as they are (every digit), shown by
        // fmtDigitsDec
        // ((QRF-01) value: the decimal itself (it was Number(x)), compared by keepResult as decimals
        const kept = (x) => ({ input: Q.exprText(x), value: x, round });
        // (SCREENS 10: what the amounts are rounded to, at the answer)
        const step = toDisplay(uE) + (unitWord() || ' ' + MONEY().cur), cutAt = m === 'down' ? trf('t.rounded-down-to.0e8bd1', 'rounded down to {0}', '{0}未満は切り捨て', step) : m === 'up' ? trf('t.rounded-up-to.004cbc', 'rounded up to {0}', '{0}未満は切り上げ', step) : trf('t.rounded-to.8ea01a', 'rounded to {0}', '{0}未満は四捨五入', step);
        if (c.add) {
          rows.push({ name: tr('t.with-tax.344387', 'With tax', '税込'), small: (offs ? tr('t.after-the-discount.408677', 'after the discount', '割引のあと') + (LANG === 'ja' ? '、' : ', ') : '') + cutAt, value: fmtDigitsDec('price', c.total) + unitWord(), expr: c.totalExpr, exact: kept(c.total) });
          if (offs) rows.push({ name: tr('t.after-the-discount-before.8e0351', 'After the discount (before tax)', '割引後（税抜）'), value: fmtDigitsDec('price', c.after) + unitWord(), expr: c.afterExpr, exact: kept(c.after) });
          rows.push({ name: tr('t.tax.9be70f', 'Tax', '税'), value: fmtDigitsDec('price', c.tax) + unitWord(), expr: '' });
          if (offs) rows.push({ name: tr('t.you-save-with-tax.5747a9', 'You save (with tax)', '安くなった額（税込）'), value: fmtDigitsDec('price', c.saved) + unitWord(), expr: '' });
        } else {
          rows.push({ name: tr('t.before-tax.9aae1a', 'Before tax', '税抜'), small: cutAt, value: fmtDigitsDec('price', c.before) + unitWord(), expr: c.beforeExpr, exact: kept(c.before) });
          rows.push({ name: tr('t.tax.9be70f', 'Tax', '税'), value: fmtDigitsDec('price', c.tax) + unitWord(), expr: '' });
        }
        return { rows };
      }
    });
  }
  // ---- Shopping: percentages
  function openPercentTool() {
    return simpleTool('percent', tr('t.percentages.8c2dd5', 'Percentages', '割合'), {
      chips: [[tr('t.30-of-120.69fd9f', '30 of 120', '120 のうち 30'), { mode: 'of', a: '30', b: '120' }], [tr('t.from-80-to-100.50a2c8', 'From 80 to 100', '80 から 100 へ'), { mode: 'change', a: '80', b: '100' }]],
      fields: [
        { k: 'mode', label: tr('t.find.df251b', 'Find', '求めるもの'), opts: [['of', tr('t.a-is-what-of-b.fb686e', 'A is what % of B', 'A は B の何 %')], ['change', tr('t.change-from-a-to-b.04168a', 'Change from A to B', 'A から B への増減率')]], def: 'of' },
        { k: 'a', more1: '−', read: FP.money, label: 'A', def: '', ph: tr('t.e-g-30.606d7c', 'e.g. 30', '例：30') },
        { k: 'b', more1: '−', read: FP.money, label: 'B', def: '', ph: tr('t.e-g-120.43aa0b', 'e.g. 120', '例：120'), swap: 'a' }
      ],
      hint: tr('t.change-is-b-a-a-for-an.c8f603', '"Change" is (B − A) / A: + for an increase, − for a decrease.', '増減率は (B − A) ÷ A です（増えたら ＋、減ったら −）。'),
      run: async (v) => {
        const aE = boxExpr(v.a, FP.money), bE = boxExpr(v.b, FP.money);
        if (!v.a || !v.b) return { msg: tr('t.enter-a-and-b.2139de', 'Enter A and B', 'A と B を入れてください') };
        // ((2.2.0, D-060【３】 continued) the values worked out from the decimals typed (boxDec), with BigInt: a / b × 100 was a JavaScript
        // number of about 15 digits. ((QRF-42) a number and 0 told from the same decimals too: 309 nines were Infinity, "not a number", and
        // 0.(324 zeros)1 was 0, "B must not be 0")
        const aD = boxDec(v.a, FP.money), bD = boxDec(v.b, FP.money), H = { m: 100n, e: 0 };
        if (!aD) return { msg: tr('t.a-must-be-a-number.516e5c', 'A must be a number', 'A は数にしてください'), bad: 'a' };
        if (!bD) return { msg: tr('t.b-must-be-a-number.87282e', 'B must be a number', 'B は数にしてください'), bad: 'b' };
        if (v.mode === 'of') {
          if (bD.m === 0n) return { msg: tr('t.b-must-not-be-0.998ab8', 'B must not be 0', 'B は 0 以外にしてください'), bad: 'b' };
          return { rows: [{ name: tr('t.a-is-of-b.fe792c', 'A is … % of B', 'A は B の'), value: fmtDigitsDec('percent', { n: decMul(aD, H), d: bD }, null, null, true) + QC.PCT, expr: `${aE} / ${bE} to %` }] };
        }
        if (aD.m === 0n) return { msg: tr('t.a-must-not-be-0-a-change.7f5d62', 'A must not be 0 (a change from 0 has no rate)', 'A は 0 以外にしてください（0 からの増減率はありません）'), bad: 'a' };
        const diffD = decAdd(bD, decNeg(aD)), up = diffD.m !== 0n && (diffD.m > 0n) === (aD.m > 0n);
        return { rows: [{ name: tr('t.change.64fbd9', 'Change', '増減率'), value: (up ? '+' : '') + fmtDigitsDec('percent', { n: decMul(diffD, H), d: aD }, null, null, true) + QC.PCT, expr: `(${bE} − ${aE}) / ${aE} to %` },
          { name: tr('t.difference.b16f1f', 'Difference', '差'), value: (diffD.m > 0n ? '+' : '') + fmtDigitsDec('percent', diffD, { m: 'dec', n: Math.max(decimalsOf(v.a), decimalsOf(v.b)) }), expr: `${bE} − ${aE}` }] };
      }
    });
  }
  // ---- Shopping: which is cheaper (the amounts in the engine's units: g and kg, mL and L, pieces)
  // ((2.1.0, B-10 R6-15) the words of pieces of the 10 languages: at the end of a count (UP_PIECES), or anywhere (UP_PIECE)
  const UP_WORDS = '個|pcs?\\.?|pieces?|Stück|Stk\\.?|piezas?|pièces?|buah|pezz[oi]|peças?|개';
  const UP_PIECES = new RegExp('^(.*?)\\s*(?:' + UP_WORDS + ')$', 'i'), UP_PIECE = new RegExp('(?:' + UP_WORDS + ')', 'i');
  const PIECE = () => ({ ja: '個', 'zh-TW': '個', ko: '개', de: 'Stück' })[LANG] || 'pcs';
  function openUnitPriceTool() {
    return simpleTool('unitprice', tr('t.unit-price-which-is-cheaper.5580c5', 'Unit price: which is cheaper', '単価の比較'), {
      chips: [[tr('t.298-for-500-g-498-for-1-kg.6b26a6', '298 for 500 g / 498 for 1 kg', '298 円で 500 g と 498 円で 1 kg'), { p1: '298', q1: '500 g', p2: '498', q2: '1 kg' }],
        [tr('t.158-for-1-l-98-for-500-ml.c31a55', '158 for 1 L / 98 for 500 mL', '158 円で 1 L と 98 円で 500 mL'), { p1: '158', q1: '1 L', p2: '98', q2: '500 mL' }]],
      fields: [
        { k: 'p1', read: FP.money, label: tr('t.price-a.09310f', 'Price A', 'A の値段'), def: '', ph: tr('t.e-g-298.d9869a', 'e.g. 298', '例：298') },
        { k: 'q1', bk: 'amount', more1: 'g kg mg mL L ' + PIECE(), label: tr('t.amount-a.f7f585', 'Amount A', 'A の量'), def: '', ph: tr('t.e-g-500-g.657ce5', 'e.g. 500 g', '例：500 g、6 個') },
        { k: 'p2', read: FP.money, label: tr('t.price-b.0ded44', 'Price B', 'B の値段'), def: '', ph: tr('t.e-g-498.faad70', 'e.g. 498', '例：498') },
        { k: 'q2', bk: 'amount', more1: 'g kg mg mL L ' + PIECE(), label: tr('t.amount-b.0f14e7', 'Amount B', 'B の量'), def: '', ph: tr('t.e-g-1-kg.463f81', 'e.g. 1 kg', '例：1 kg') }
      ],
      hint: tr('t.amounts-with-units-g-kg-ml-l.d5794c', 'Amounts with units (g, kg, mL, L, oz, lb) are compared in the same unit; a number alone is a count of pieces.', '量は単位付き（g、kg、mL、L など）なら同じ単位にそろえて比べます。数だけなら個数として比べます。'),
      caution: tr('t.the-price-per-unit-is.523abd', 'The price per unit is rounded for showing; the comparison uses the exact values.', '前提：単価は表示のため丸めています（比べるときは丸める前の値）。'),
      run: async (v) => {
        if (!v.p1 || !v.q1 || !v.p2 || !v.q2) return { msg: tr('t.enter-the-price-and-the.27f338', 'Enter the price and the amount of A and B', 'A と B の値段と量を入れてください') };
        if (!decIs(boxDec(v.p1, FP.money), '>=', 0)) return { msg: tr('t.the-price-must-be-a-number.23c622', 'The price must be a number', '値段は数にしてください'), bad: 'p1' };
        if (!decIs(boxDec(v.p2, FP.money), '>=', 0)) return { msg: tr('t.the-price-must-be-a-number.23c622', 'The price must be a number', '値段は数にしてください'), bad: 'p2' };
        // the amounts: a unit of mass or volume (per 100 g / 100 mL), or pieces
        // ((2.1.0, fix/unit-count-format, B-10 R6-15: ChatGPT's sixth review of 12-14) a count is one number in the number format (spaces
        // only between groups of three digits: 1 000) and at most one word of pieces after it (2個, 6 Stück, 6 buah, 6 pezzi, 6 peças);
        // "2個3個" and "2 3" are not one (they were 23: every word of pieces and every space was taken out first), and the box is marked
        const amount = async (q) => {
          const s = String(q).trim(), m = UP_PIECES.exec(s), num = (m ? m[1] : s).trim();
          if (num && !/[^\d.,\s\u00a0\u202f]/.test(num)) {
            if (/[\s\u00a0\u202f]/.test(num) && !/^\d{1,3}(?:[\s\u00a0\u202f]\d{3})+(?:[.,]\d+)?$/.test(num)) return null;
            return decIs(boxDec(num, FP.count), '>', 0) ? { kind: 'pc', t: boxExpr(num, FP.count) } : null;
          }
          if (UP_PIECE.test(s)) return null; // (a word of pieces with more than one number, or with letters: not a count)
          // ((2.6.0, D-275) 12,345.678 kg: the figure read as in every box, with its thousands; with the decimal point the engine was given two values)
          const q0 = /^([\d.,\s\u00a0\u202f]*\d)\s*([^\d.,\s][^\d]*)$/.exec(s), d0 = q0 && boxDec(q0[1], FP.count) ? boxExpr(q0[1], FP.count) + ' ' + q0[2] : '';
          const t = d0 || QalcCore.vars.unitsBeside(normalizeExpr.typed(s)); // (NG-364)
          // (converted by the engine: "500 g", "1 kg to g" = "1000 g"; a volume to mL)
          for (const base of ['g', 'mL']) {
            // ((2.2.0, fix/engine-gate-tools) through the gate (askEngine): no amount from a reply with an error or an uncertain interval
            const r = await askEngine(`(${t}) to ${base}`, engineOpts.value({ approx: 'approx', grouping: false, fraction: 'decimal', notation: 'auto', base: 10, units: 'none' }), 1500);
            if (r.kind === 'absent') return { gone: Bridge.noAnswer(r.why) }; // ((NG-303) not "write it as 500 g")
            const m = r.kind === 'value' && r.last.replace(/^≈\s*/, '').match(new RegExp('^([0-9.]+(?:E[−+-]?\\d+)?)\\s*' + base + '$'));
            // ((2.2.0, D-060【３】) t: the engine's decimal as it gave it, for the expressions)
            if (m && decIs(QalcCore.numbers.parseDec(m[1].replace('−', '-')), '>', 0)) return { kind: base, t: m[1] };
          }
          return null;
        };
        const a1 = await amount(v.q1), a2 = await amount(v.q2), gone = (a1 && a1.gone) || (a2 && a2.gone);
        if (gone) return { msg: gone };
        if (!a1) return { msg: tr('t.amount-a-write-it-as-500-g-1.bbdc7a', 'Amount A: write it as 500 g, 1 L or 6 (pieces)', 'A の量は 500 g、1 L、6（個）のように書いてください'), bad: 'q1' };
        if (!a2) return { msg: tr('t.amount-b-write-it-as-500-g-1.5d0c4b', 'Amount B: write it as 500 g, 1 L or 6 (pieces)', 'B の量は 500 g、1 L、6（個）のように書いてください'), bad: 'q2' };
        // (SCREENS 03: a figure alone is a number of pieces: said beside the box)
        const said = (q, a) => (a.kind === 'pc' && !UP_PIECE.test(q) ? '→ ' + trf('t.pieces.7f5341', '{0} pieces', '{0} 個', String(q).trim()) : ''), reads = { q1: said(v.q1, a1), q2: said(v.q2, a2) };
        if (a1.kind !== a2.kind) return { reads, msg: tr('t.a-and-b-must-be-amounts-of.1eab27', 'A and B must be amounts of the same kind (both a weight, both a volume or both pieces)', 'A と B は同じ種類の量にしてください（両方とも重さ、両方とも体積、両方とも個数）') };
        const per = a1.kind === 'pc' ? 1 : 100, unit = a1.kind === 'pc' ? tr('t.1-piece.e45550', '1 piece', '1 個') : '100 ' + a1.kind;
        // (the price per unit: a digit more than the smallest unit of the money, two more below 1)
        const upAuto = (u) => ({ m: 'dec', n: MONEY().dec + (decCmp(u.n, u.d) < 0 ? 2 : 1), zeros: true, least: true });
        // ((2.1.0, fix/unit-history, R5-12) the unit price before rounding, for the history: 100/3, not 33.3)
        const exactOf = (p, q, u) => ({ input: p + '/' + q + (per === 1 ? '' : '×' + per), value: u });
        const p1E = boxExpr(v.p1, FP.money), p2E = boxExpr(v.p2, FP.money);
        // ((2.2.0, D-060【３】 continued) the unit prices worked out from the decimals: the price typed and the amount (the box, or the engine's
        // decimal of grams or mL), with BigInt
        const perD = { m: BigInt(per), e: 0 }, uD = (pt, a) => ({ n: decMul(boxDec(pt, FP.money), perD), d: QalcCore.numbers.parseDec(a.t.replace('−', '-')) });
        // ((2.2.0, QRF-45) which is cheaper, and by how much, from the same decimals as the unit prices shown: the prices × the amounts
        // crossed (p1 × q2 against p2 × q1), exactly. Until then the JavaScript quotients within 10^-12 of each other were "the same":
        // 1000000000001 and 1000000000000 for 1 piece, with the prices shown 1 apart)
        const U1 = uD(v.p1, a1), U2 = uD(v.p2, a2), X1 = decMul(U1.n, U2.d), X2 = decMul(U2.n, U1.d), cmp = decCmp(X1, X2);
        const better = cmp === 0 ? tr('t.the-same.ba4b69', 'The same', '同じ') : cmp < 0 ? tr('t.a-is-cheaper.a7fdae', 'A is cheaper', 'A が安い') : tr('t.b-is-cheaper.9bf2e3', 'B is cheaper', 'B が安い');
        // ((2.1.0, feature/unit-diff, B-10 J5-02, D-038) how much cheaper, as the amount per unit and the share of the dearer one: "0 %
        // cheaper" was shown for 2,000 against 2,001. The amount with the digits of the unit prices, more when they would show 0 (0.004);
        // the share with 3 significant digits ("about" when rounded), under 0.01 % said so; none when they are the same. ((QRF-45) both from
        // the decimals: the difference |X1 − X2| / (q1 × q2) and the share |X1 − X2| / max(X1, X2) × 100)
        const gapD = cmp < 0 ? decAdd(X2, decNeg(X1)) : decAdd(X1, decNeg(X2)), dearD = cmp < 0 ? X2 : X1;
        // (QalcCore.numbers.dec: the page's decimals given to the core as its own Dec)
        const CN = QalcCore.numbers, dT = cmp === 0 ? '0' : CN.decQuotText(CN.dec(gapD.m, gapD.e), CN.dec(decMul(U1.d, U2.d).m, decMul(U1.d, U2.d).e), 40), dRule = Object.assign(upAuto({ n: gapD, d: decMul(U1.d, U2.d) }), { zeros: false, round: 'half' });
        const H = { m: 100n, e: 0 }, pT = cmp === 0 ? '0' : CN.decQuotText(CN.dec(gapD.m * H.m, gapD.e), CN.dec(dearD.m, dearD.e), 40);
        const pn = decCmp(decMul(gapD, H), decMul(dearD, { m: 10n, e: 0 })) >= 0 ? 1 : 2, pText = groupedNum(roundDigits(pT, 'dec', pn, false));
        const dText = groupedNum(ruleDigits(dT, dRule)) + unitWord(), pRounded = !QalcCore.numbers.decEq(roundDigits(pT, 'dec', pn, false), pT);
        const perU = JA && /[a-zA-Z]$/.test(unit) ? unit + ' ' : unit; // (「100 g あたり」, 「1 個あたり」)
        const less = cmp === 0 ? '' : decCmp(decMul(gapD, H, H), dearD) < 0 ? trf('t.less-per-under-0-01.7d15b7', '{0} less per {1} (under 0.01%)', '{1}あたり {0}安い（0.01% 未満）', dText, perU)
          : pRounded ? trf('t.less-per-about.f31775', '{0} less per {1} (about {2}%)', '{1}あたり {0}安い（約 {2}%）', dText, perU, pText)
            : trf('t.less-per.7641ec', '{0} less per {1} ({2}%)', '{1}あたり {0}安い（{2}%）', dText, perU, pText);
        return { reads, rows: [
          { name: better, small: less, value: '', expr: '' },
          { name: tr('t.a-per.e3fc9e', 'A per ', 'A の単価（') + unit + tr('t.x.da39a3', '', '）'), value: fmtDigitsDec('unitprice', uD(v.p1, a1), upAuto(U1)), expr: `${p1E} / ${a1.t} × ${per}`, exact: exactOf(p1E, a1.t, quotNum(U1)) },
          { name: tr('t.b-per.4365e7', 'B per ', 'B の単価（') + unit + tr('t.x.da39a3', '', '）'), value: fmtDigitsDec('unitprice', uD(v.p2, a2), upAuto(U2)), expr: `${p2E} / ${a2.t} × ${per}`, exact: exactOf(p2E, a2.t, quotNum(U2)) }] };
      }
    });
  }
  // ---- Shopping: splitting a bill
  // ((2.1.0, feature/split-exact, B-10 J5-01, D-038) the shares that add up to the total exactly, in the smallest unit of the money
  // (1 yen, 0.01 dollar), whatever the step chosen for the rounded shares: the total in that unit (a whole number, BigInt) divided by
  // the people, the remainder paying one unit more (10,000 for 3: 3,334 × 1, 3,333 × 2). None when the total is not a whole number of
  // that unit (1000.005 dollars). The row copied as one text with the total (the shares as shown, with the groups of digits)
  // ((2.1.0, fix/split-exact-units, B-10 R6-14: ChatGPT's sixth review of 12-14) whether the total is a whole number of that unit is
  // told from the decimal as typed (txt, the box's exact decimal: 5000.005 is 5000005 thousandths, not a whole number of cents), with BigInt; it
  // was told from the Number with a margin that grew with the amount (5000.005 dollars gave "5,000.01" exactly, 10000.005 "10,000.00")
  function splitExact(t, n) {
    // ((refactor/pilot-price-split, 12-15) the shares worked out in the core as before (core/src/shop.ts), with a copy of what it needs
    // of the money; the words and the groups of digits stay here ((fix/pilot-price-split-reading, 12-15) t and n: the decimals read)
    const e = QalcCore.shop.splitExact(t, n, coreMoney());
    if (!e) return [];
    const D = MONEY().dec, big = e.total, N = e.people, q = e.share, r = e.more;
    const amt = (a) => groupedNum(QalcCore.shop.unitsText(a, coreMoney())) + unitWord();
    // (a share does not break inside, "3.333,33 ×" over "2 Personen": its spaces no-break ones; a line breaks between the shares)
    const part = (a, k) => (k === 1n ? trf('t.1-person.e574d7', '{0} × 1 person', '{0} × 1 人', amt(a)) : trf('t.people.3d8eb9', '{0} × {1} people', '{0} × {1} 人', amt(a), String(k))).replace(/ /g, '\u00a0').replace('×\u00a0', '× ');
    const value = (r ? [part(q + 1n, r), part(q, N - r)] : [part(q, N)]).join(JA ? '、' : ', '), small = trf('t.adds-up-to.ad7c6a', 'adds up to {0}', '合計 {0}', amt(big));
    const step = (D ? decSign('0.' + '0'.repeat(D - 1) + '1') : '1') + (unitWord() ? ' ' + unitWord() : '');
    return [{ name: trf('t.exact-in-steps-of.081478', 'Exact, in steps of {0}', 'ぴったり（{0}単位）', step), small, value, expr: '', copy: value.replace(/\u00a0/g, ' ') + (JA ? '（' + small + '）' : ' (' + small + ')') }];
  }
  // ((2.3.1, D-227) the amounts of the examples in the size of the money of the region: a loan of 30,000,000 and a bill of 10,000 are of yen, and were shown
  // for dollars and euros too. The group of a currency: about how many of it are a dollar; the others of two decimals are near a dollar)
  const MONEY_SIZE = { JPY: 100, HUF: 100, CLP: 1000, ISK: 100, CRC: 100, KZT: 100, NGN: 1000, PKR: 100, LKR: 100, KES: 100, RUB: 100, DZD: 100, AMD: 100, RSD: 100, KRW: 1000, IDR: 1000, COP: 1000, PYG: 1000, UZS: 10000, VND: 10000, TZS: 1000, UGX: 1000,
    TWD: 10, MXN: 10, INR: 10, THB: 10, PHP: 10, CZK: 10, SEK: 10, NOK: 10, DKK: 10, HKD: 10, ZAR: 10, TRY: 10, UYU: 10, EGP: 10, UAH: 10, DOP: 10, NIO: 10 };
  function moneyExamples() {
    const f = MONEY_SIZE[MONEY().cur] || (MONEY().dec ? 1 : 100), n = (x) => String(x * f);
    return { bill: n(100), bill2: f === 1 ? '77.77' : f === 10 ? '777' : String(7777 * (f / 100)), home: MONEY().cur === 'TWD' ? '10000000' : n(300000), car: n(20000), month: n(300), sum: n(10000) };
  }
  // (an amount in the words of a button: 3000 万円, 3억 원, 300 萬; digits: in digits always)
  function amountSaid(x, digits) {
    const won = LANG === 'ko' && MONEY().cur === 'KRW' ? ' 원' : '', yen = JA && MONEY().cur === 'JPY' ? '円' : '', ten = Number(x) / 10000; // num-ok: count
    if (digits || ten < 1 || ten % 1 || !(JA || LANG === 'ko' || LANG === 'zh-TW')) return groupedNum(x) + (yen && ' 円') + won;
    if (LANG === 'ko') return (ten >= 10000 && ten % 10000 === 0 ? groupedNum(String(ten / 10000)) + '억' : groupedNum(String(ten)) + '만') + won;
    return groupedNum(String(ten)) + (JA ? ' 万' + yen : ' 萬');
  }
  function openSplitTool() {
    const ex = moneyExamples();
    return simpleTool('split', tr('t.split-the-bill.44f815', 'Split the bill', '割り勘'), {
      chips: [[trf('t.10000-for-3.ca6cd1', '{0} for 3', '{0}を 3 人', amountSaid(ex.bill, true)), { total: decSign(ex.bill), n: '3', unit: MONEY().dec ? moneyStepText() : '100' }], [trf('t.7777-for-4.beff0e', '{0} for 4', '{0}を 4 人', amountSaid(ex.bill2, true)), { total: decSign(ex.bill2), n: '4', unit: MONEY().dec ? moneyStepText() : '10' }]],
      fields: [
        { k: 'total', label: tr('t.total.b25928', 'Total', '合計'), def: '', ph: trf('t.e-g-10000.5e68bc', 'e.g. {0}', '例：{0}', ex.bill), read: QalcCore.numbers.POLICY.money },
        { k: 'n', label: tr('t.people.b37554', 'People', '人数'), def: '', ph: tr('t.e-g-3.c73a0d', 'e.g. 3', '例：3'), read: QalcCore.numbers.POLICY.count },
        { k: 'unit', label: tr('t.each-pays-in-steps-of.4f1654', 'Each pays in steps of', '1 人分の単位'), opts: MONEY().dec ? [0, 1, 2].map((k) => { const d = MONEY().dec - k, v = d > 0 ? '0.' + '0'.repeat(d - 1) + '1' : String(Math.pow(10, -d)); return [v, d > 0 ? decSign((+v).toFixed(MONEY().dec)) : v]; }) : [['1', JA ? '1 円' : '1'], ['10', JA ? '10 円' : '10'], ['100', JA ? '100 円' : '100']], def: MONEY().dec ? moneyStepText() : '100' }
      ],
      hint: tr('t.each-pays-the-share-rounded.fd1210', 'Each person pays their share rounded up to the step; the amount overpaid is shown (or, when rounding down, how much more one person pays).', '1 人分を選んだ単位で切り上げた額と、集めすぎになる額を計算します（切り捨てたときに 1 人が多く払う額も表示します）。'),
      run: async (v) => {
        // ((fix/pilot-price-split-reading, 12-15, D-043) the boxes read in three answers with every digit (QalcCore.numbers.readAmount), the
        // shares worked out exactly from those decimals: "2 3" people were 23 (P1), the expressions were cut to 12 significant digits and
        // the shares worked out with JavaScript numbers (P3). A box of spaces only is empty (it was "not a number")
        const st = settingsNow(), Q = QalcCore.numbers, T = Q.readAmount(v.total, st.nf, Q.POLICY.money), P = Q.readAmount(v.n, st.nf, Q.POLICY.count);
        if (T.kind === 'empty' || P.kind === 'empty') return { msg: tr('t.enter-the-total-and-the.08a8ab', 'Enter the total and the number of people', '合計と人数を入れてください') };
        // ((refactor/pilot-price-split, 12-15) the shares and their expressions worked out in the core as before (core/src/shop.ts)
        // ((QRF-06) the rules (a total from 0, people a whole number from 1, a step above 0) are kept by the core, which says the first
        // broken; here, its message (as before: the total, then a % or 割 in the people, then the people)
        const s = QalcCore.shop.split(T, P, String(v.unit));
        if (s.bad === 'total') return { msg: tr('t.the-total-must-be-a-number.f65511', 'The total must be a number', '合計は数にしてください'), bad: 'total' };
        if (countRatio(v.n)) return countMsg(tr('t.people.b37554', 'People', '人数'), '3', 'n');
        if (s.bad) return { msg: tr('t.the-number-of-people-must-be.157ec1', 'The number of people must be a whole number, 1 or more', '人数は 1 以上の整数にしてください'), bad: 'n' };
        // ((fix/pilot-price-split-reading, QRF-03) the rows that can be kept carry their exact amount and how it was rounded, as those of the
        // price: the history keeps that amount, not the number shown (with fewer digits chosen for the screen it was the number shown)
        const kept = (x, m) => ({ input: Q.exprText(x), value: x, round: { m, step: String(v.unit), cur: MONEY().cur } });
        return { rows: [
          { name: tr('t.each-rounded-up.a30e0a', 'Each (rounded up)', '1 人（切り上げ）'), value: fmtDigitsDec('split', s.up) + unitWord(), expr: s.upExpr, exact: kept(s.up, 'up') },
          { name: tr('t.paid-too-much.005686', 'Extra collected', '集めすぎ'), value: fmtDigitsDec('split', s.over) + unitWord(), expr: '' },
          { name: tr('t.rounded-down-each.2170f8', 'Rounded down: each', '切り捨て：1 人'), small: trf('t.one-person-pays-more.a55896', 'one person pays {0} more', '1 人が {0} 多く払う', fmtDigitsDec('split', s.short) + unitWord()), value: fmtDigitsDec('split', s.down) + unitWord(), expr: s.downExpr, exact: kept(s.down, 'down') }].concat(splitExact(T.dec, P.dec)) };
      }
    });
  }
  // ((2.3.0, NG-744) sums of money with interest as whole numbers of 10^−FX (BigInt), beside the computer's numbers: a Number has 15 to 17
  // digits, and from about 10 trillion on the last digits shown were wrong (418,315,291,405 a month at 1.6 % for 73 years: …504.00 for
  // …477.24; a loan at 0 % had −1,440 of interest). bigMoney shows a sum of 10⁸ or more from the whole number, a smaller one as before
  const FX = 120, FX1 = 10n ** 120n;
  /** @param {any} d @returns {bigint} */
  const fxOf = (d) => (d ? (d.e >= -FX ? d.m * 10n ** BigInt(FX + d.e) : d.m / 10n ** BigInt(-FX - d.e)) : 0n);
  /** @param {bigint} a @param {bigint} b @returns {bigint} */
  const fxMul = (a, b) => a * b / FX1;
  /** @param {bigint} a @param {number} n @returns {bigint} */
  const fxPow = (a, n) => { let r = FX1; for (let b = a; n > 0; n = Math.floor(n / 2)) { if (n % 2) r = fxMul(r, b); b = fxMul(b, b); } return r; };
  // (the twelfth root of a number near 1 or below it, by Newton's rule from the computer's)
  /** @param {bigint} a @returns {bigint | null} */
  const fxRoot12 = (a) => {
    let x = fxOf(decOf(Math.pow(Number(a / 10n ** BigInt(FX - 18)) / 1e18, 1 / 12).toFixed(17))); // num-ok: approx (only where to start)
    if (x <= 0n) return null;
    for (let k = 0; k < 40; k++) { const y = (11n * x + a * FX1 / fxPow(x, 11)) / 12n; if (y === x || y === x + 1n || y === x - 1n) return y; x = y; }
    return x;
  };
  /** @param {string} key @param {number} v @param {bigint | null} big @returns {string} */
  const bigMoney = (key, v, big) => (big === null || Math.abs(v) < 1e8 ? fmtDigits(key, v) : fmtDigitsDec(key, { m: big / 10n ** BigInt(FX - 20), e: -20 }));
  // (what an amount has grown by: from the whole numbers as soon as the amount itself is large, as its last digits are lost in the difference)
  /** @param {string} key @param {number} v @param {number} paid @param {bigint | null} big @param {bigint} bPaid @returns {string} */
  const grown = (key, v, paid, big, bPaid) => (big === null || Math.abs(v) < 1e8 ? fmtDigits(key, v - paid) : fmtDigitsDec(key, { m: (big - bPaid) / 10n ** BigInt(FX - 20), e: -20 }));
  // ---- Money: a loan (equal payments, or equal principal), with its table
  // ((2.6.0, T2) a term kept to be compared with the one in the box: its conditions in words, and its payment, interest and total. The differences are worked out from the values before
  // rounding (from the whole numbers of 10^−FX when both have them). Kept while the app is open; nothing of it is saved, and the history takes only what the user keeps
  // now, kept: { years (as typed), n, method, said, sums: [[the number, the whole number or null], …] (a month, the interest, the total) }
  function openLoanTool() {
    const ex = moneyExamples();
    /** @type {any} */
    let tool = null;
    let loanKept = /** @type {any} */ (null);
    const loanCompare = (now, years) => {
      const kept = loanKept, box = el('div', { class: 'loan-cmp' });
      const again = () => { if (tool) tool.run(); };
      const keep = tapButton({ class: 'btn loan-keep', text: trf('t.keep-this-year-term-to.e62e55', 'Keep this {0}-year term to compare', '{0} 年を固定して比べる', now.years) }, () => { loanKept = now; again(); });
      if (!kept) { box.append(keep); return box; }
      const same = kept.n === now.n && kept.said === now.said;
      /** @type {(p: [number, bigint | null], q: [number, bigint | null]) => string} */
      const diff = ([a, A], [b, B]) => {
        const exact = A !== null && B !== null, sign = exact ? (B > A ? 1 : B < A ? -1 : 0) : b > a ? 1 : b < a ? -1 : 0;
        return (sign > 0 ? '+' : '') + (exact ? fmtDigitsDec('loan', { m: (B - A) / 10n ** BigInt(FX - 20), e: -20 }) : fmtDigits('loan', b - a));
      };
      const names = [kept.method === 'equal' && now.method === 'equal' ? tr('t.each-month.b34569', 'Each month', '毎月の返済額') : tr('t.first-month.c4e299', 'First month', '最初の月'), tr('t.interest-in-all.e5c0e3', 'Total interest', '利息の合計'), tr('t.paid-in-all.8246a8', 'Total paid', '返済額の合計')];
      const one = ([x, X]) => bigMoney('loan', x, X);
      box.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.terms-compared.5d7aaf', 'Terms compared', '期間の比較') }),
        el('div', { class: 'loan-said', text: trf('t.kept.18e94c', 'Kept: {0}', '固定：{0}', kept.said + ' · ' + trf('t.year-term.c027db', '{0}-year term', '{0} 年', kept.years)) }));
      if (!same) {
        if (kept.said !== now.said) box.append(el('div', { class: 'loan-said', text: trf('t.now.a139bc', 'Now: {0}', '今：{0}', now.said + ' · ' + trf('t.year-term.c027db', '{0}-year term', '{0} 年', now.years)) }));
        box.append(...names.map((name, i) => el('div', { class: 'loan-row' }, el('span', { class: 'loan-name', text: name }), el('span', { class: 'loan-diff', text: tr('t.difference.b16f1f', 'Difference', '差') + ' ' + diff(kept.sums[i], now.sums[i]) + unitWord() }),
          el('span', { class: 'loan-two' }, el('span', { text: trf('t.year-term.c027db', '{0}-year term', '{0} 年', kept.years) + tr('t.x.ceca32', ': ', '：') + one(kept.sums[i]) }), ' → ', el('span', { text: trf('t.year-term.c027db', '{0}-year term', '{0} 年', now.years) + tr('t.x.ceca32', ': ', '：') + one(now.sums[i]) })))),
          el('div', { class: 'tool-tbl-note', text: tr('t.the-differences-are-worked.037d3f', 'The differences are worked out before rounding.', '差は、丸める前の値で計算しています。') }));
      }
      const y = Math.floor(kept.n / 12), step = y > 10 ? 5 : 1;
      const terms = [y - 2 * step, y - step, y + step].filter((k) => k > 0 && k <= 100);
      box.append(el('div', { class: 'loan-terms', role: 'group', 'aria-label': tr('t.compare-with-another-term.879b71', 'Compare with another term', 'ほかの期間と比べる') }, ...terms.map((k) => tapButton({ class: 'area-chip', text: trf('t.year-term.c027db', '{0}-year term', '{0} 年', k), 'aria-label': trf('t.compare-with-a-year-term.88ef75', 'Compare with a {0}-year term', '{0} 年と比べる', k), 'aria-pressed': String(now.n === k * 12) }, () => {
        years.value = String(k); years.dispatchEvent(new InputEvent('input', { bubbles: true }));
      }))), el('div', { class: 'loan-acts' }, tapButton({ class: 'btn loan-stop', text: tr('t.stop-comparing.95fa7b', 'Stop comparing', '比べるのをやめる') }, () => { loanKept = null; again(); })));
      return box;
    };
    return tool = simpleTool('loan', tr('t.loan.36c71e', 'Loan', 'ローン'), {
      chips: [[trf('t.30-000-000-at-1-for-35-years.9d6437', '{0} at 1% for 35 years', '{0}・年 1%・35 年', amountSaid(ex.home)), { amount: ex.home, rate: '1', years: '35', method: 'equal' }],
        [trf('t.2-000-000-at-3-for-5-years.4692e9', '{0} at 3% for 5 years', '{0}・年 3%・5 年', amountSaid(ex.car)), { amount: ex.car, rate: '3', years: '5', method: 'equal' }]],
      fields: [
        { k: 'amount', read: FP.money, label: tr('t.amount-borrowed.d123ff', 'Amount borrowed', '借りる額'), def: '', ph: trf('t.e-g-30000000.8b9267', 'e.g. {0}', '例：{0}', ex.home) },
        { k: 'rate', read: FP.rate, label: tr('t.interest-a-year.3b6fe1', 'Annual interest rate (%)', '年利（%）'), def: '', ph: tr('t.e-g-1.5f1bad', 'e.g. 1', '例：1') },
        { k: 'years', bk: 'pos', read: FP.count, label: tr('t.years.96f997', 'Years', '年数'), def: '', ph: tr('t.e-g-35.2054dc', 'e.g. 35', '例：35') },
        { k: 'method', label: tr('t.payments.44357a', 'Payments', '返し方'), opts: [['equal', tr('t.equal-payments.3d96fa', 'Equal payments', '元利均等（毎月同じ額）')], ['principal', tr('t.equal-principal.6b79c7', 'Equal principal', '元金均等（元金が同じ額）')]], def: 'equal' }
      ],
      hint: tr('t.monthly-payments-with-the.62131b', 'Monthly payments, with the annual interest rate divided by 12. Equal principal: the first payment is the largest.', '毎月返す場合です（年利の 12 分の 1 を月の利息とします）。元金均等は最初の月がいちばん多くなります。'),
      caution: tr('t.rounded-to-whole-units-at.d6e6f2', 'Rounded to whole units at the end; a bank may round each payment and adjust the last one.', '前提：端数は最後に丸めています。金融機関の額とは、毎月の端数の扱いで少し違うことがあります。'),
      run: async (v, boxes) => {
        const rateD = boxDec(v.rate, FP.rate), n = monthsOf(boxDec(v.years, FP.count));
        if (!v.amount || !v.years || v.rate === '') return { msg: tr('t.enter-the-amount-the.85d925', 'Enter the amount, the interest rate and the term in years', '借りる額、年利、年数を入れてください') };
        if (!decIs(boxDec(v.amount, FP.money), '>', 0)) return { msg: tr('t.the-amount-must-be-a-number.469ceb', 'The amount must be a number above 0', '借りる額は 0 より大きい数にしてください'), bad: 'amount' };
        if (!decIs(rateD, '>=', 0) || !decIs(rateD, '<', 100)) return { msg: tr('t.the-interest-must-be-from-0.28d168', 'The interest must be from 0 to 100%', '年利は 0〜100% にしてください'), bad: 'rate' };
        if (!n) return { msg: tr('t.the-years-must-be-a-number.c54603', 'The term must come to a whole number of months: 35 or 2.5 years', '年数は 35 や 2.5 のように、月数が整数になる値にしてください'), bad: 'years' };
        // (the payments and the balances are worked out with the computer's numbers, log1p and expm1: about 15 digits)
        const P0 = boxAmount(v.amount, FP.money), r = boxAmount(v.rate, FP.rate) / 100 / 12;
        const rowsT = [], rawT = []; // ((2.1.0, fix/money-tables, R5-06) rawT: all the digits, for the CSV with "All the digits")
        const bP = fxOf(boxDec(v.amount, FP.money)), bR = fxOf(rateD) / 1200n, N = BigInt(n); // ((NG-744) the same in whole numbers; big: null when the rate is too small for them)
        const show = (x, big) => bigMoney('loan', x, big);
        let bM = 0n, bT = 0n, bF = 0n, bL = 0n, big = true;
        let monthly, total, interest, first = 0, last = 0;
        const rE = `${boxExpr(v.rate, FP.rate)}% / 12`, P0E = boxExpr(v.amount, FP.money);
        let expr;
        if (v.method === 'equal') {
          // ((2.1.0, A08) 1 − (1 + r)^(−n) as −expm1(−n·log1p(r)): for a very small rate, 1 + r loses the digits of r (0.000000000001 % a
          // year: a payment of 93,825 for 100,000 and −74,100 of interest) or is 1 (0 ÷ 0: empty boxes). log1p and expm1 keep them)
          monthly = r ? P0 * r / -Math.expm1(-n * Math.log1p(r)) : P0 / n;
          total = monthly * n; interest = Math.max(0, total - P0); // ((A08) never below 0 at a rate of 0 or more: −1e−9 of rounding is 0)
          expr = r ? `${P0E} × (${rE}) / (1 − (1 + ${rE})^(−${n}))` : `${P0E} / ${n}`;
          // ((2.1.0, fix/money-tables, R5-05) the balance after k payments from the payments left, P × (1 − (1 + r)^−(n − k)) / (1 − (1 + r)^−n)
          // (expm1 and log1p, as A08; 0 %: P × (n − k) / n), the interest of a month that of the balance before it, the principal the rest of
          // the payment. Until then the balance went down by each month's principal and its error added up: 1,000,000 at 50 % for 100 years
          // still had 1,000,000 left after the last payment (34 of 90 such loans did not end at 0)
          const L1 = Math.log1p(r), den = r ? -Math.expm1(-n * L1) : n, balAt = (k) => (k >= n ? 0 : r ? P0 * -Math.expm1(-(n - k) * L1) / den : P0 * (n - k) / n);
          const q = r ? fxPow(FX1 * FX1 / (FX1 + bR), n) : 0n, bD = FX1 - q;
          big = !r || bR > 10n ** 60n; // (a rate below 10⁻⁵⁷ %: only the computer's numbers)
          if (big) { bM = r ? bP * bR / bD : bP / N; bT = r ? bM * N : bP; }
          let bal = P0, bB = bP;
          for (let k = 1; k <= n; k++) {
            const i = bal * r, pr = Math.max(0, monthly - i), b = balAt(k), bI = fxMul(bB, bR), bN = k >= n ? 0n : bB + bI - bM, at = (x) => (big ? x : null);
            rowsT.push([String(k), show(monthly, at(bM)), show(pr, at(bM - bI)), show(i, at(bI)), show(b, at(bN))]); rawT.push([k, monthly, pr, i, b]); bal = b; bB = bN;
          }
        } else {
          const pr = P0 / n;
          let bal = P0; total = 0;
          // ((R5-05) the balance P × (n − k) / n, not P less n − k subtractions)
          for (let k = 1; k <= n; k++) {
            const i = bal * r, pay = pr + i, b = k >= n ? 0 : P0 * (n - k) / n, bB = bP * BigInt(n - k + 1) / N, bI = fxMul(bB, bR), bY = bP / N + bI;
            if (k === 1) { first = pay; bF = bY; } if (k === n) { last = pay; bL = bY; } total += pay; bT += bI; bal = b;
            rowsT.push([String(k), show(pay, bY), show(pr, bP / N), show(i, bI), show(b, bP * BigInt(n - k) / N)]); rawT.push([k, pay, pr, i, b]);
          }
          bT += bP;
          interest = total - P0;
          expr = `${P0E} / ${n} + ${P0E} × (${rE})`;
        }
        const T = show(total, big ? bT : null);
        // ((A08) a number that is not finite is not shown as an empty value)
        if (![monthly, total, interest].concat(v.method === 'equal' ? [] : [first, last]).every((x) => x === undefined || isFinite(x))) return { msg: tr('t.could-not-calculate-this.f27a9a', 'Could not calculate this', '計算できませんでした') };
        const rows = v.method === 'equal'
          ? [{ name: tr('t.each-month.b34569', 'Each month', '毎月の返済額'), value: show(monthly, big ? bM : null) + unitWord(), expr }]
          : [{ name: tr('t.first-month.c4e299', 'First month', '最初の月'), small: trf('t.last-month.365a4e', 'last month {0}', '最後の月 {0}', show(last, bL) + unitWord()), value: show(first, bF) + unitWord(), expr }];
        rows.push({ name: tr('t.interest-in-all.e5c0e3', 'Total interest', '利息の合計'), value: (big && total >= 1e8 ? grown('loan', total, P0, bT, bP) : fmtDigits('loan', interest)) + unitWord(), expr: '' }, { name: tr('t.paid-in-all.8246a8', 'Total paid', '返済額の合計'), value: T + unitWord(), expr: '' });
        // ((2.1.0, fix/money-tables, J5-06) under the table: the payments as shown added up, against the total worked out (1,000 at 0 % for a
        // year: 83 a month shown, 996 in the table, 1,000 worked out; the difference is the rounding of what is shown)
        const shownSum = rowsT.reduce((a, q) => decAdd(a, decShown(q[1]) || decOf(0)), decOf(0)), calc = decShown(T);
        const diff = calc ? decAdd(calc, decNeg(shownSum)) : null, shownT = groupedNum(decText(shownSum));
        const note = !diff ? '' : !diff.m ? trf('t.the-payments-shown-add-up-to.a06004', 'The payments shown add up to {0}, the same as the total worked out', '表の返済額を足すと {0}（計算上の合計と同じ）', shownT + unitWord())
          : trf('t.the-payments-shown-add-up-to.73263c', 'The payments shown add up to {0}; the total worked out is {1}: a difference of {2}, because each month is shown rounded', '表の返済額を足すと {0}、計算上の合計は {1}。毎月の額を丸めて表示しているための差 {2}', shownT + unitWord(), T + unitWord(), groupedNum(decText(diff.m < 0n ? decNeg(diff) : diff)) + unitWord());
        const plain = (d) => groupedNum(decText(d)), exact = (x) => (big ? x : null);
        const now = { years: plain(boxDec(v.years, FP.count)), n, method: v.method, said: [plain(boxDec(v.amount, FP.money)) + unitWord(), plain(rateD) + QC.PCT, v.method === 'equal' ? tr('t.equal-payments.3d96fa', 'Equal payments', '元利均等（毎月同じ額）') : tr('t.equal-principal.6b79c7', 'Equal principal', '元金均等（元金が同じ額）')].join(' · '),
          sums: [v.method === 'equal' ? [monthly, exact(bM)] : [first, bF], [interest, exact(bT - bP)], [total, exact(bT)]] };
        return { rows, after: () => loanCompare(now, boxes.years), table: { title: tr('t.payments-month-by-month.2502b3', 'Payments, month by month', '返済表（月ごと）'), name: 'loan', head: [tr('t.month.082bc3', 'Month', '回'), tr('t.payment.b41a92', 'Payment', '返済額'), tr('t.principal.f3b86b', 'Principal', '元金'), tr('t.interest.3a1201', 'Interest', '利息'), tr('t.left.8ae1c3', 'Balance', '残り')], rows: rowsT, raw: rawT, note } };
      }
    });
  }
  // ((2.1.0, feature/table-months, J5-04) the first cell of a row of a table year by year: the year, and for a last row that is not a
  // whole year the time it ends at, "1 y 6 m (18 months)" or "6 months" (1.5 years showed the years 1 and 2, as if 2 years had been
  // saved). The screen only: the CSV keeps the number of the year (raw)
  const yearLabel = (k) => (k % 12 === 0 ? String(k / 12) : k < 12 ? trf('t.months.682728', '{0} months', '{0}か月', k) : trf('t.y-m-months.f5d813', '{0} y {1} m ({2} months)', '{0}年{1}か月（{2}か月）', Math.floor(k / 12), k % 12, k));
  // ---- Money: saving every month with compound interest
  function openSavingsTool() {
    const ex = moneyExamples();
    return simpleTool('savings', tr('t.savings-and-compound.b04ce3', 'Savings and compound interest', '積立と複利'), {
      chips: [[trf('t.30-000-a-month-3-20-years.f12a77', '{0} a month, 3%, 20 years', '月 {0}・年 3%・20 年', amountSaid(ex.month)), { monthly: ex.month, rate: '3', years: '20', start: '' }], [trf('t.1-000-000-at-5-for-10-years.87f417', '{0} at 5% for 10 years', '{0}を年 5%・10 年', amountSaid(ex.sum)), { monthly: '0', rate: '5', years: '10', start: ex.sum }]],
      fields: [
        { k: 'monthly', read: FP.money, label: tr('t.each-month.b34569 (saving)', 'Each month', '毎月の積立額'), def: '', ph: trf('t.e-g-30000.0755a0', 'e.g. {0}', '例：{0}', ex.month) },
        { k: 'rate', read: FP.rate, label: tr('t.interest-a-year.3b6fe1', 'Annual interest rate (%)', '年利（%）'), def: '', ph: tr('t.e-g-3.c73a0d', 'e.g. 3', '例：3') },
        { k: 'years', bk: 'pos', read: FP.count, label: tr('t.years.96f997', 'Years', '年数'), def: '', ph: tr('t.e-g-20.56551a', 'e.g. 20', '例：20') },
        { k: 'start', read: FP.money, label: tr('t.at-the-start.d94fc7', 'Starting amount', '最初にある額'), def: '', ph: '0', more: true }
      ],
      hint: tr('t.interest-added-every-month.088a9b', 'Interest is added every month (the annual rate divided by 12), and the saving is paid in at the end of each month.', '利息は毎月（年利の 12 分の 1）付き、積立は毎月の終わりに入れるとします。'),
      caution: tr('t.before-tax-on-the-interest.374ae6', 'Before tax on the interest; the interest rate is taken as fixed.', '前提：利息の税は引いていません。利率は変わらないとします。'),
      run: async (v) => {
        const zero = decOf(0), mD = v.monthly === '' ? zero : boxDec(v.monthly, FP.money), s0D = v.start === '' ? zero : boxDec(v.start, FP.money), rateD = boxDec(v.rate, FP.rate), n = monthsOf(boxDec(v.years, FP.count));
        if (v.rate === '' || !v.years || (v.monthly === '' && v.start === '')) return { msg: tr('t.enter-the-saving-the.c57804', 'Enter the monthly saving, the interest rate and the term in years', '積立額、年利、年数を入れてください') };
        if (!decIs(mD, '>=', 0)) return { msg: tr('t.the-saving-must-be-a-number.aeb61e', 'The saving must be a number', '積立額は数にしてください'), bad: 'monthly' };
        if (!decIs(rateD, '>=', 0) || !decIs(rateD, '<', 100)) return { msg: tr('t.the-interest-must-be-from-0.28d168', 'The interest must be from 0 to 100%', '年利は 0〜100% にしてください'), bad: 'rate' };
        if (!n) return { msg: tr('t.the-years-must-be-a-number.09bff3', 'The term must come to a whole number of months: 20 or 2.5 years', '年数は 20 や 2.5 のように、月数が整数になる値にしてください'), bad: 'years' };
        if (!decIs(s0D, '>=', 0)) return { msg: tr('t.the-amount-at-the-start-must.c9dc9e', 'The starting amount must be a number', '最初にある額は数にしてください'), bad: 'start' };
        // ((NG-709) what was put in is a sum of what was typed, exactly; the interest is worked out with the computer's numbers, about 15 digits)
        const m = v.monthly === '' ? 0 : boxAmount(v.monthly, FP.money), s0 = v.start === '' ? 0 : boxAmount(v.start, FP.money), i = boxAmount(v.rate, FP.rate) / 100 / 12;
        const paidD = (k) => decAdd(s0D, decMul(mD, decOf(k)));
        let bal = s0, paid = s0, bB = fxOf(s0D);
        const rowsT = [], rawT = []; // ((R5-06) all the digits, for the CSV)
        const bM = fxOf(mD), bI = FX1 + fxOf(rateD) / 1200n, gain = (k) => grown('savings', bal, paid, bB, fxOf(paidD(k)));
        for (let k = 1; k <= n; k++) { bal = bal * (1 + i) + m; paid += m; bB = fxMul(bB, bI) + bM; if (k % 12 === 0 || k === n) { rowsT.push([yearLabel(k), fmtDigitsDec('savings', paidD(k)), gain(k), bigMoney('savings', bal, bB)]); rawT.push([Math.ceil(k / 12), paid, bal - paid, bal]); } }
        const iE = `${boxExpr(v.rate, FP.rate)}% / 12`, s0E = v.start === '' ? '0' : boxExpr(v.start, FP.money), mE = v.monthly === '' ? '0' : boxExpr(v.monthly, FP.money);
        const expr = i ? `${s0E} × (1 + ${iE})^${n} + ${mE} × ((1 + ${iE})^${n} − 1) / (${iE})` : `${s0E} + ${mE} × ${n}`;
        return { rows: [{ name: tr('t.at-the-end.b7bc73', 'Final amount', '最後の額'), value: bigMoney('savings', bal, bB) + unitWord(), expr },
          { name: tr('t.put-in.947627', 'Total deposits', '入れた額'), value: fmtDigitsDec('savings', paidD(n)) + unitWord(), expr: '' }, { name: tr('t.interest.3a1201', 'Interest', '増えた額（利息）'), value: gain(n) + unitWord(), expr: '' }],
          table: { title: tr('t.year-by-year.fe5412', 'Year by year', '年ごと'), name: 'savings', wrap1: true, head: [tr('t.year.879e32', 'Year', '年'), tr('t.put-in.947627', 'Total deposits', '入れた額'), tr('t.interest.3a1201', 'Interest', '利息'), tr('t.amount.43dc85', 'Amount', '額')], rows: rowsT, raw: rawT } };
      }
    });
  }
