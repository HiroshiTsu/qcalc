  // ------------------------------------------------- everyday calculations (1.12.0, C1)
  // Every tool has the same form (as the shapes): example chips above, the boxes, the results at once
  // as rows (tap one: put its expression into the field, keep it in the history, copy it), one line
  // of explanation below, and for money the note of what the result assumes. spec: { chips:
  // [[label, values]], fields: [{ k, label, def, ph, opts, more, kind }], run(v) → { rows: [{ name,
  // small, value (shown), expr }], msg, table: { head, rows, name } }, hint, caution }
  // A number of money or a count, grouped in the number format (1,500 / 1.500 / 1 500)
  function fmtNum(v, dec) {
    if (!isFinite(v)) return '';
    const neg = v < 0, t = Math.abs(v).toFixed(dec === undefined ? 0 : dec);
    let [i, f] = t.split('.');
    i = i.replace(GROUP3, NF.group);
    if (f) f = f.replace(/0+$/, '');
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
    const Q = QalcCore.numbers, r = Q.readAmount(t, nf || NF, policy || Q.POLICY.any); // (not FP: this may be read before FP is set)
    return r.kind === 'num' ? Number(r.dec) : NaN;
  }
  // ((2.1.0, fix/margin-line, R5-01) exact decimals for the comparisons of the tools: a number of a box as the decimal it was typed as
  // (the fewest digits that give it back, String(x): 0.1 is 1/10, not 0.1000000000000000055…), and sums, products and comparisons of
  // them with BigInt; { m, e } is m × 10^e. A comparison worked out with these says "=" when the decimals are equal (29 % of 100 is 29:
  // 29 / 100 × 100 was 28.999… below 29)
  // ((refactor/pilot-price-split, 12-15) moved as it was to the core, core/src/numbers.ts
  function decOf(x) {
    return QalcCore.numbers.decOf(x);
  }
  const decAlign = (a, b) => { const e = Math.min(a.e, b.e); return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e), e]; };
  const decAdd = (...xs) => xs.reduce((a, b) => { const [x, y, e] = decAlign(a, b); return { m: x + y, e }; });
  const decMul = (...xs) => xs.reduce((a, b) => ({ m: a.m * b.m, e: a.e + b.e }));
  const decNeg = (a) => ({ m: -a.m, e: a.e });
  const decCmp = (a, b) => { const [x, y] = decAlign(a, b); return x < y ? -1 : x > y ? 1 : 0; };
  // ((2.1.0, fix/avg-target, R5-02) a / b (b a whole number above 0) as a decimal text with n decimals, cut towards 0, and a last digit 1
  // after them when something is left over: rounded down or up to fewer decimals (roundDigits), it gives the exact rounding of a / b
  function decDivText(a, b, n) {
    let num = a.m < 0n ? -a.m : a.m, den = BigInt(b);
    const k = a.e + n;
    if (k >= 0) num *= 10n ** BigInt(k); else den *= 10n ** BigInt(-k);
    const q = (num / den).toString().padStart(n + 1, '0'), left = num % den !== 0n;
    return (a.m < 0n ? '-' : '') + q.slice(0, q.length - n) + '.' + q.slice(q.length - n) + (left ? '1' : '');
  }
  // ((2.1.0, fix/money-tables, J5-06) a decimal written out in the engine's form (−1.25 → "-1.25"), and a number as shown in a box or a
  // table (the number format, groups, −) read as one, or null
  function decText(a) {
    const neg = a.m < 0n, d = (neg ? -a.m : a.m).toString();
    if (a.e >= 0) return (neg ? '-' : '') + d + '0'.repeat(a.e);
    const k = -a.e, t = d.padStart(k + 1, '0');
    return (neg ? '-' : '') + t.slice(0, t.length - k) + '.' + t.slice(t.length - k);
  }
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
      return { bad: f.k, msg: f.area ? trf('Line {0} was written in the number format used before ({1}): check it and write it again', '{0} 行目は前の数の書き方（{1}）で書かれています。確かめて書き直してください', i + 1, ex)
        : trf('{0}: written in the number format used before ({1}); check it and write it again', '{0}：前の数の書き方（{1}）で書かれています。確かめて書き直してください', f.label, ex) };
    }
    return null;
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
  const exprNum = (v) => QalcCore.legacy.exprNum(v);
  const exprIn = (v) => QalcCore.legacy.exprIn(v);
  // the defaults of the language: the tax rates, and the unit of rounding money (1 yen, 0.01 euro)
  const TAX_RATES = { ja: ['10', '8'], de: ['19', '7'], fr: ['20', '10', '5.5'], es: ['21', '10', '4'], ko: ['10'], 'zh-TW': ['5'], it: ['22', '10', '4'], id: ['11', '12'], 'pt-BR': [], en: [] };
  // (MONEY_DEC, the decimals of money by the language, was replaced by those of the region's currency: MONEY)
  // money not set by a screen (the pay of "Time"): the decimals of the currency, with the zeros at the end
  const fmtMoney = (v) => (isFinite(v) ? groupedNum(roundDigits(jsDigits(v), 'dec', MONEY().dec, true)) : '');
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
  const toolBoxes = new Map();
  // ((2.1.0, found with B-10 R5-03) the tools whose values were set from outside (toolWith: the example "Loan" of the first screen, the
  // next steps of a sum of money): read again when the tool opens. A tool opened before kept the boxes it showed, and calculated with
  // them: the example "Loan" showed the amount typed before (5), not 30,000,000, and wrote it back at the next change)
  const toolFresh = new Set();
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
    const p = panel(id, title, (p) => {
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
        store.set('qalc.tool.' + id, o);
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
        if (f.area) inp.value = typeof saved[f.k] === 'string' ? saved[f.k] : decSign(f.def || '');
        inp.addEventListener('input', () => { inp.removeAttribute('aria-invalid'); mine(); save(); showExtra(); run(); });
        inp.addEventListener('focus', () => inp.select()); // (F, task 3: a value is replaced by typing, as in the shapes)
        inputs[f.k] = inp;
        const row = el('label', { class: 'geo-size' + (f.area ? ' tool-area' : ''), 'data-k': f.k }, el('span', { class: 'geo-lbl', text: f.label }), inp);
        // ((2.2.0, D-053, the owner's choice of 12-15) the keyboard of a box is for numbers (inputmode decimal): 割, 円, 万 and 億 could
        // not be typed. Small buttons beside the box add them at the end of the value, only those its policy reads (f.read)
        const units = unitButtons(f.read);
        if (units.length) row.append(el('span', { class: 'tool-units', role: 'group', 'aria-label': tr('Add to the value', '値の後ろに付ける') },
          ...units.map((u) => tapButton({ class: 'area-chip tool-unit', text: u, 'aria-label': trf('Add {0}', '「{0}」を付ける', u) }, () => {
            if (!addUnit(inp, u)) return;
            mine(); save(); showExtra(); run();
          }))));
        if (f.chips) row.append(el('span', { class: 'tool-mini-chips' }, ...f.chips().map((c) => tapButton({ class: 'area-chip', text: decSign(c) }, () => { inp.value = decSign(c); mine(); save(); showExtra(); run(); }))));
        row._f = f;
        return row;
      };
      const chips = el('div', { class: 'rev-ex tool-chips' }, el('span', { class: 'area-lbl', text: tr('Examples: ', '例：') }),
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
        tryNote.append(el('div', { class: 'stat-try-t', text: trf('Showing the example “{0}”: your values are kept', '例「{0}」を表示しています（自分の値はそのままです）', trying.label) }),
          el('div', { class: 'stat-try-b' },
            tapButton({ class: 'btn tool-try-back', text: tr('Back to your values', '自分の値に戻る') }, () => leaveTry()),
            tapButton({ class: 'btn tool-try-use', text: tr('Use this example', 'この例から始める') }, () => { mine(); save(); })));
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
      const more = moreRows.length ? el('details', { class: 'sec-more' }, el('summary', { text: tr('More ▾', '詳しく ▾') }), ...moreRows) : null;
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const outs = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      const tableBox = el('div', { class: 'tool-table' });
      const caution = spec.invest ? investLine(spec.caution) : spec.caution ? cautionLine(spec.caution) : null;
      // fields shown only for some choices (when: values → boolean)
      // (labelFor, 1.16.0 T5: a name that follows the choices, as the dates of an age: "Birthday")
      const showFields = () => {
        const v = values();
        for (const r of rows) {
          if (r._f.when) r.hidden = !r._f.when(v);
          if (r._f.labelFor) { const t = r._f.labelFor(v), l = r.querySelector('.geo-lbl'), i = r.querySelector('input'); if (l) l.textContent = t; if (i) i.setAttribute('aria-label', t); }
        }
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
        const extra = moreRows.filter((x) => !x.hidden).map((x) => x._f).map((f) => {
          if (f.opts) return chosen[f.k] !== f.def ? [f.label, (f.opts.find((o) => o[0] === chosen[f.k]) || [, ''])[1]] : null;
          const t = inputs[f.k].value.trim(), d = decSign(String(defOf(f) == null ? '' : defOf(f))).trim();
          return t !== d && !(d === '' && boxAmount(t, f.read) === 0) ? [f.label, t] : null;
        }).filter(Boolean);
        extraEl.textContent = extra.length ? tr('From “More”: ', '「詳しく」の値：') + extra.map((x) => trf('{0}: {1}', '{0}：{1}', x[0], x[1])).join(' · ') : '';
        extraEl.hidden = !extra.length || !!(more && more.open);
      };
      if (more) more.addEventListener('toggle', () => showExtra());
      const values = () => { const v = {}; for (const f of spec.fields) v[f.k] = f.opts ? chosen[f.k] : inputs[f.k].value; return v; };
      // ((2.1.0, B-10 R5-11: ChatGPT's fifth review) the generation (seq) taken when a box or a choice changes, not 120 ms later when
      // the calculation starts: until then the answer of before stayed live (Keep in the history, Copy, the table), and an answer of
      // before that came back in that time was shown. The answers of before are dimmed and do nothing (inert) until the new one
      // ((R3, 2.2.0) the generations of QalcCore.async.latest, core/src/async.ts: the newest is the one that lives)
      const gen = QalcCore.async.latest();
      const stale = (on) => { outs.inert = on; tableBox.inert = on; };
      const calc = debounce(async () => {
        const my = gen.now();
        msg.textContent = '';
        let r, seen = null;
        // ((2.1.0, I-04) the numbers shown by this calculation, with their values before rounding: digitsMark)
        try { r = (spec.fields && heldBox(spec.fields, inputs, held(), values())) || await (seen = digitsMark(), spec.run(values(), inputs)); } catch (e) { r = { msg: tr('Could not calculate this', '計算できませんでした') }; }
        if (!gen.current(my)) return;
        outs.textContent = ''; tableBox.textContent = '';
        stale(false);
        for (const x of Object.values(inputs)) x.removeAttribute('aria-invalid'); // (the boxes marked before; the wrong one again below)
        if (!r || r.msg) {
          msg.textContent = (r && r.msg) || ''; outs.hidden = true;
          // ((2.1.0, fix/time-ampm-twelve, B-10 C2) choices that put a box right (a time read two ways): [label, the box, its new text]
          if (r && r.choices) msg.append(el('div', { class: 'geo-msg-acts' }, ...r.choices.filter((c) => inputs[c[1]]).map(([label, k, val]) => tapButton({ class: 'btn', text: label }, () => {
            if (!gen.current(my)) return;
            inputs[k].value = val; inputs[k].dispatchEvent(new InputEvent('input', { bubbles: true }));
          }))));
          if (r && r.bad && inputs[r.bad]) {
            inputs[r.bad].setAttribute('aria-invalid', 'true');
            // ((2.1.0, B-10 R5-04) a box in "More" that is wrong: "More" opened, so that the box marked is seen)
            if (more && !more.open && moreRows.some((x) => x._f.k === r.bad)) more.open = true;
          }
          return;
        }
        outs.hidden = false;
        r.rows.forEach((row, i) => {
          // ((1.18.1, found by the search for buttons that do nothing) a row without an expression (the tax, the interest in all…) did
          // nothing when tapped, unlike the others: it offers to copy its value)
          // ((2.1.0, feature/rounded-values, B-10 I-04) a value shown rounded: its sheet says the value before rounding, and copies either
          // (not a row with a text of its own to copy, J5-01: a sentence of amounts, rounded as its purpose)
          // ((2.2.0, fix/result-rounding, QRF-27) a row with its exact value (the price, the split: row.exact) says its own value before
          // rounding; until then it was looked up by the text shown, and two rows shown the same (3,000円 of 3,400 and of 3,300) said none
          const own = row.copy == null && row.exact && typeof row.exact.value === 'string' ? shownBeforeValue(row.value, row.exact.value) : undefined;
          const full = row.copy != null ? null : own !== undefined ? own : shownBefore(row.value, seen);
          const node = tapButton({ class: 'geo-row' + (i === 0 ? ' tool-main' : '') }, () => { if (!gen.current(my)) return; if (row.expr) resultSheet(row.name, row.expr, '= ' + row.value, row.value, undefined, undefined, undefined, undefined, row.exact, { full }); else valueSheet(row.name, row.value, row.copy, { full }); });
          node.append(el('span', { class: 'geo-name' }, row.name, row.small ? el('small', { text: row.small }) : ''), el('span', { class: 'geo-val', text: row.value }));
          outs.append(node);
          // ((1.17.0, item 10 of the list, the owner's choice of 11-29 00:30) under the main answer, what a tap on it offers, in sight:
          // Keep it in the history and Copy (the other rows keep it behind a tap, as before)
          if (i === 0 && row.expr) {
            outs.append(el('div', { class: 'tool-acts' },
              tapButton({ class: 'btn', text: tr('Keep in the history', '履歴に残す'), 'aria-label': trf('Keep “{0}” in the history', '「{0}」を履歴に残す', row.name) }, () => { if (!gen.current(my)) return; keepResult(row.expr, shownToEngine('= ' + row.value), undefined, row.exact); reviewMoment('tool'); }),
              tapButton({ class: 'btn', text: tr('Copy', 'コピー'), 'aria-label': trf('Copy “{0}”', '「{0}」をコピー', row.name) }, () => { if (!gen.current(my)) return; copyText(ungroupText(row.value)); reviewMoment('tool'); })));
          }
        });
        if (r.table) showTable(tableBox, r.table);
      }, 120);
      const run = () => { gen.next(); stale(true); calc(); };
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
    const tbl = el('table', { class: 'tool-tbl' }, el('thead', {}, head), el('tbody', {}, ...body(t.rows.slice(0, 12))));
    const all = t.rows.length > 12 ? el('details', { class: 'sec-more' }, el('summary', { text: trf('All {0} rows ▾', '全 {0} 行 ▾', t.rows.length) })) : null;
    if (all) all.addEventListener('toggle', () => { if (all.open && !all._done) { all._done = true; tbl.tBodies[0].append(...body(t.rows.slice(12))); } }, { once: false });
    const copy = tapButton({ class: 'btn', text: tr('Copy the table', '表をコピー') }, () => { copyText([t.head].concat(t.rows).map((r) => r.join('\t')).join('\n')); reviewMoment('tool'); });
    const csv = tapButton({ class: 'btn', text: tr('Save as CSV', 'CSV で保存') + (PRO_GATES.tables === 'pro' && !hasPro() ? '  ⭐ Pro' : '') }, () => saveTableCsv(t));
    const pic = tapButton({ class: 'btn', text: tr('Share as a picture', '画像で共有') }, () => shareData(tablePng(t.title, t.head, t.rows), 'image/png', t.title + ' — QCalc', 'QCalc-table')); // ((1.22.0, 4))
    // ((2.1.0, fix/money-tables, J5-06) t.note: a line under the table (the loan: its payments as shown added up)
    box.append(el('div', { class: 'section-title', text: t.title }), el('div', { class: 'tbl-wrap' }, tbl), ...(all ? [all] : []), ...(t.note ? [el('div', { class: 'tool-tbl-note', text: t.note })] : []), el('div', { class: 'tool-tbl-btns' }, copy, csv, pic));
  }
  let savingWhat = '';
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
    messageSheet(trf('Not saved: row {0}, column {1} of the table would not be read back from the CSV file as it is', '保存しませんでした：表の {0} 行目・{1} 列目が、CSV ファイルからそのまま読み戻せません', at[0], at[1]), true);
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
    savingWhat = 'table';
    if (window.QalcNative && QalcNative.saveFile) { QalcNative.saveFile(name, 'text/csv', csv); return; }
    const a = el('a', { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })), download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    fileSaved({ ok: true });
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
  const ROUNDING = () => [['down', tr('Down', '切り捨て')], ['near', tr('Nearest', '四捨五入')], ['up', tr('Up', '切り上げ')]];
  const unitWord = () => (MONEY().cur === 'JPY' ? tr('', '円') : '');

  // ((2.2.0, D-053) the words a box may end with, as buttons beside it (QalcCore.numbers.POLICY): a sum of money 円 (yen only), 万 and
  // 億; a rate % and 割; a count 万. In Japanese only, but % in every language (割, 万, 億 and 円 are Japanese)
  function unitButtons(policy) {
    if (!policy) return [];
    const ja = LANG === 'ja', out = [];
    if (policy.currency && ja && MONEY().cur === 'JPY' && !policy.percent) out.push('円');
    if (policy.bigWords && ja && !policy.percent) out.push('万');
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
    const rates = TAX_RATES[LANG] || [];
    return simpleTool('price', tr('Price: discount and tax', '値段：割引と税'), {
      chips: [[tr('1500, 10% off, tax 8%', '1500 円・1割引・税 8%'), { price: '1500', off: '10', tax: '8', dir: 'add' }],
        [tr('Tax included 1100 → before tax', '税込 1100 円 → 税抜'), { price: '1100', off: '', tax: rates[0] || '10', dir: 'remove' }]],
      fields: [
        { k: 'dir', label: tr('The price is', '値段は'), opts: [['add', tr('before tax', '税抜')], ['remove', tr('with tax', '税込')]], def: 'add' },
        // ((2.1.0, B-10 R5-09) the example of a price with cents in the number format of the page (the box writes it so): it was "e.g. 19,99"
        // in every format, refused with a decimal point)
        // ((fix/pilot-price-split-reading, FieldPolicy) read: what each box may hold besides a number (QalcCore.numbers.POLICY): the
        // price a sum of money (1500円, 1億), the tax and the discounts a rate (10%, 3割); used by the tool and when a box is written again
        { k: 'price', label: tr('Price', '値段'), def: '', ph: MONEY().dec ? tr('e.g. 19.99', '例：19.99') : tr('e.g. 1500', '例：1500'), read: QalcCore.numbers.POLICY.money },
        { k: 'off', label: tr('Discount (%)', '割引（% か ○割）'), def: '', ph: tr('e.g. 10', '例：10、3割'), when: (v) => v.dir === 'add', read: QalcCore.numbers.POLICY.rate },
        { k: 'tax', label: tr('Tax rate (%)', '税率（%）'), def: rates[0] ? toDisplay(rates[0]) : '', ph: tr('e.g. 10', '例：10'), chips: () => rates.map((r) => toDisplay(r)), read: QalcCore.numbers.POLICY.rate },
        { k: 'round', label: tr('Rounding', '端数'), opts: ROUNDING(), def: LANG === 'ja' ? 'down' : 'near' },
        { k: 'off2', label: tr('Second discount (%)', '続けての割引（%）'), def: '', ph: tr('e.g. 5', '例：5'), more: true, when: (v) => v.dir === 'add', read: QalcCore.numbers.POLICY.rate }
      ],
      hint: tr('The discount is taken first, then the tax is added; the result is rounded to the currency’s unit as chosen.', '割引を先に引いてから税を足し、最後に端数を処理します（日本語では 1 円単位）。'),
      caution: tr('The tax rates are the usual rates of the language as of November 2026; check the rate that applies.', '前提：税率の初期値は 2026 年 11 月時点のもの。当てはまる税率を確かめてください。'),
      run: async (v) => {
        // ((2.1.0, B-10 R5-04: ChatGPT's fifth review) the discounts only for a price before tax, where they are asked; a second discount
        // of 120 % hidden in "More" stopped "with tax → before tax" (1100 at 10 %: 1000) and marked the first discount)
        // ((fix/pilot-price-split-reading, 12-15, D-043) each box read in three answers (QalcCore.numbers.readAmount: empty, a number with
        // every digit, or not a number), and the amounts worked out from those decimals: "2 3" was read 23 (P1), a price of 17 digits lost
        // its last digits (P2). An empty tax or discount is 0 as before; a box of spaces only is empty (it was "not a number")
        const st = settingsNow(), Q = QalcCore.numbers, read = (k) => Q.readAmount(v[k], st.nf, k === 'price' ? Q.POLICY.money : Q.POLICY.rate);
        const add = v.dir === 'add', P = read('price'), O = add ? read('off') : { kind: 'empty' }, O2 = add ? read('off2') : { kind: 'empty' };
        if (P.kind === 'empty') return { msg: tr('Enter the price', '値段を入れてください') };
        const offs = (O.kind === 'num' && O.dec !== '0') || (O2.kind === 'num' && O2.dec !== '0');
        const uE = moneyStepText(), m = v.round;
        const rows = [];
        // ((2.1.0, B-10 A07) exactly (exactDec, roundExact); the tax and what is saved as differences of whole units
        // ((refactor/pilot-price-split, 12-15) the amounts and their expressions worked out in the core as before (core/src/shop.ts), with a
        // copy of what it needs of the money; the words, the digits shown and what the history keeps stay here
        // ((QRF-06) the rules of the boxes (a price from 0, a tax from 0 to below 100 %, a discount from 0 to 100 %) are kept by the core,
        // which says the first box that breaks one; here, its message (as before, in the same order)
        const c = QalcCore.shop.price({ add, price: P, tax: read('tax'), off: O, off2: O2, mode: m }, st.money);
        if (c.bad === 'tax') return { msg: tr('The tax rate must be a number from 0 to 100, such as 10', '税率は 0〜100 の数にしてください（例：10）'), bad: 'tax' };
        if (c.bad === 'off' || c.bad === 'off2') return { msg: tr('A discount must be from 0 to 100 %', '割引は 0〜100 % にしてください'), bad: c.bad };
        if (c.bad) return { msg: tr('The price must be a number, such as 1500', '値段は 1500 のような数にしてください'), bad: 'price' };
        // ((2.1.0, fix/price-shown-value, B-10 R6-06: ChatGPT's sixth review of 12-14, J6-02) an amount rounded as its purpose (the tax, the
        // discount: to the unit of the money, as chosen), then perhaps shown with fewer digits (the digits of the screen): the amount itself
        // is what the history keeps for #n (exact: 1648 for "1,600円" shown with 2 significant digits; it was 1600), with how it was rounded
        const round = { m, step: uE, cur: MONEY().cur };
        // ((fix/pilot-price-split-reading, 12-15) the amounts are decimals: the history keeps them as they are (every digit), shown by
        // fmtDigitsDec
        // ((QRF-01) value: the decimal itself (it was Number(x)), compared by keepResult as decimals
        const kept = (x) => ({ input: Q.exprText(x), value: x, round });
        if (c.add) {
          rows.push({ name: tr('With tax', '税込'), small: offs ? tr('after the discount', '割引のあと') : '', value: fmtDigitsDec('price', c.total) + unitWord(), expr: c.totalExpr, exact: kept(c.total) });
          if (offs) rows.push({ name: tr('After the discount (before tax)', '割引後（税抜）'), value: fmtDigitsDec('price', c.after) + unitWord(), expr: c.afterExpr, exact: kept(c.after) });
          rows.push({ name: tr('Tax', '税'), value: fmtDigitsDec('price', c.tax) + unitWord(), expr: '' });
          if (offs) rows.push({ name: tr('You save (with tax)', '安くなった額（税込）'), value: fmtDigitsDec('price', c.saved) + unitWord(), expr: '' });
        } else {
          rows.push({ name: tr('Before tax', '税抜'), value: fmtDigitsDec('price', c.before) + unitWord(), expr: c.beforeExpr, exact: kept(c.before) });
          rows.push({ name: tr('Tax', '税'), value: fmtDigitsDec('price', c.tax) + unitWord(), expr: '' });
        }
        return { rows };
      }
    });
  }
  // ---- Shopping: percentages
  function openPercentTool() {
    return simpleTool('percent', tr('Percentages', '割合'), {
      chips: [[tr('30 of 120', '120 のうち 30'), { mode: 'of', a: '30', b: '120' }], [tr('From 80 to 100', '80 から 100 へ'), { mode: 'change', a: '80', b: '100' }]],
      fields: [
        { k: 'mode', label: tr('Find', '求めるもの'), opts: [['of', tr('A is what % of B', 'A は B の何 %')], ['change', tr('Change from A to B', 'A から B への増減率')]], def: 'of' },
        { k: 'a', read: FP.money, label: 'A', def: '', ph: tr('e.g. 30', '例：30') },
        { k: 'b', read: FP.money, label: 'B', def: '', ph: tr('e.g. 120', '例：120') }
      ],
      hint: tr('"Change" is (B − A) / A: + for an increase, − for a decrease.', '増減率は (B − A) ÷ A です（増えたら ＋、減ったら −）。'),
      run: async (v) => {
        const a = boxAmount(v.a, FP.money), b = boxAmount(v.b, FP.money);
        if (!v.a || !v.b) return { msg: tr('Enter A and B', 'A と B を入れてください') };
        if (!isFinite(a)) return { msg: tr('A must be a number', 'A は数にしてください'), bad: 'a' };
        if (!isFinite(b)) return { msg: tr('B must be a number', 'B は数にしてください'), bad: 'b' };
        if (v.mode === 'of') {
          if (b === 0) return { msg: tr('B must not be 0', 'B は 0 以外にしてください'), bad: 'b' };
          return { rows: [{ name: tr('A is … % of B', 'A は B の'), value: fmtDigits('percent', a / b * 100, null, null, true) + ' %', expr: `${exprNum(a)} / ${exprNum(b)} to %` }] };
        }
        if (a === 0) return { msg: tr('A must not be 0 (a change from 0 has no rate)', 'A は 0 以外にしてください（0 からの増減率はありません）'), bad: 'a' };
        const c = (b - a) / a * 100;
        return { rows: [{ name: tr('Change', '増減率'), value: (c > 0 ? '+' : '') + fmtDigits('percent', c, null, null, true) + ' %', expr: `(${exprNum(b)} − ${exprNum(a)}) / ${exprNum(a)} to %` },
          { name: tr('Difference', '差'), value: (b - a > 0 ? '+' : '') + fmtDigits('percent', b - a, { m: 'dec', n: Math.max(decimalsOf(v.a), decimalsOf(v.b)) }), expr: `${exprNum(b)} − ${exprNum(a)}` }] };
      }
    });
  }
  // ---- Shopping: which is cheaper (the amounts in the engine's units: g and kg, mL and L, pieces)
  // ((2.1.0, B-10 R6-15) the words of pieces of the 10 languages: at the end of a count (UP_PIECES), or anywhere (UP_PIECE)
  const UP_WORDS = '個|pcs?\\.?|pieces?|Stück|Stk\\.?|piezas?|pièces?|buah|pezz[oi]|peças?|개';
  const UP_PIECES = new RegExp('^(.*?)\\s*(?:' + UP_WORDS + ')$', 'i'), UP_PIECE = new RegExp('(?:' + UP_WORDS + ')', 'i');
  function openUnitPriceTool() {
    return simpleTool('unitprice', tr('Unit price: which is cheaper', '単価の比較'), {
      chips: [[tr('298 for 500 g / 498 for 1 kg', '298 円で 500 g と 498 円で 1 kg'), { p1: '298', q1: '500 g', p2: '498', q2: '1 kg' }],
        [tr('158 for 1 L / 98 for 500 mL', '158 円で 1 L と 98 円で 500 mL'), { p1: '158', q1: '1 L', p2: '98', q2: '500 mL' }]],
      fields: [
        { k: 'p1', read: FP.money, label: tr('Price A', 'A の値段'), def: '', ph: tr('e.g. 298', '例：298') },
        { k: 'q1', label: tr('Amount A', 'A の量'), def: '', ph: tr('e.g. 500 g', '例：500 g、6 個') },
        { k: 'p2', read: FP.money, label: tr('Price B', 'B の値段'), def: '', ph: tr('e.g. 498', '例：498') },
        { k: 'q2', label: tr('Amount B', 'B の量'), def: '', ph: tr('e.g. 1 kg', '例：1 kg') }
      ],
      hint: tr('Amounts with units (g, kg, mL, L, oz, lb) are compared in the same unit; a number alone is a count of pieces.', '量は単位付き（g、kg、mL、L など）なら同じ単位にそろえて比べます。数だけなら個数として比べます。'),
      caution: tr('The price per unit is rounded for showing; the comparison uses the exact values.', '前提：単価は表示のため丸めています（比べるときは丸める前の値）。'),
      run: async (v) => {
        if (!v.p1 || !v.q1 || !v.p2 || !v.q2) return { msg: tr('Enter the price and the amount of A and B', 'A と B の値段と量を入れてください') };
        const p1 = boxAmount(v.p1, FP.money), p2 = boxAmount(v.p2, FP.money);
        if (!(p1 >= 0)) return { msg: tr('The price must be a number', '値段は数にしてください'), bad: 'p1' };
        if (!(p2 >= 0)) return { msg: tr('The price must be a number', '値段は数にしてください'), bad: 'p2' };
        // the amounts: a unit of mass or volume (per 100 g / 100 mL), or pieces
        // ((2.1.0, fix/unit-count-format, B-10 R6-15: ChatGPT's sixth review of 12-14) a count is one number in the number format (spaces
        // only between groups of three digits: 1 000) and at most one word of pieces after it (2個, 6 Stück, 6 buah, 6 pezzi, 6 peças);
        // "2個3個" and "2 3" are not one (they were 23: every word of pieces and every space was taken out first), and the box is marked
        const amount = async (q) => {
          const s = String(q).trim(), m = UP_PIECES.exec(s), num = (m ? m[1] : s).trim();
          if (num && !/[^\d.,\s\u00a0\u202f]/.test(num)) {
            if (/[\s\u00a0\u202f]/.test(num) && !/^\d{1,3}(?:[\s\u00a0\u202f]\d{3})+(?:[.,]\d+)?$/.test(num)) return null;
            const n = boxAmount(num, FP.count);
            return n > 0 ? { n, kind: 'pc' } : null;
          }
          if (UP_PIECE.test(s)) return null; // (a word of pieces with more than one number, or with letters: not a count)
          const t = normalizeExpr(s);
          // (converted by the engine: "500 g", "1 kg to g" = "1000 g"; a volume to mL)
          for (const base of ['g', 'mL']) {
            // ((2.2.0, fix/engine-gate-tools) through the gate (askEngine): no amount from a reply with an error or an uncertain interval
            const r = await askEngine(`(${t}) to ${base}`, Object.assign(engineOpts(), { approx: 'approx', grouping: false, fraction: 'decimal', notation: 'auto', base: 10, units: 'none' }), 1500);
            const m = r.ok && r.text.replace(/^≈\s*/, '').match(new RegExp('^([0-9.]+(?:E[−+-]?\\d+)?)\\s*' + base + '$'));
            if (m && Number(m[1]) > 0) return { n: Number(m[1].replace('−', '-')), kind: base };
          }
          return null;
        };
        const a1 = await amount(v.q1), a2 = await amount(v.q2);
        if (!a1) return { msg: tr('Amount A: write it as 500 g, 1 L or 6 (pieces)', 'A の量は 500 g、1 L、6（個）のように書いてください'), bad: 'q1' };
        if (!a2) return { msg: tr('Amount B: write it as 500 g, 1 L or 6 (pieces)', 'B の量は 500 g、1 L、6（個）のように書いてください'), bad: 'q2' };
        if (a1.kind !== a2.kind) return { msg: tr('A and B must be amounts of the same kind (both a weight, both a volume or both pieces)', 'A と B は同じ種類の量にしてください（両方とも重さ、両方とも体積、両方とも個数）') };
        const per = a1.kind === 'pc' ? 1 : 100, unit = a1.kind === 'pc' ? tr('1 piece', '1 個') : '100 ' + a1.kind;
        const u1 = p1 / a1.n * per, u2 = p2 / a2.n * per;
        // (the price per unit: a digit more than the smallest unit of the money, two more below 1)
        const upAuto = (x) => ({ m: 'dec', n: MONEY().dec + (Math.abs(x) < 1 ? 2 : 1), zeros: true });
        // ((2.1.0, fix/unit-history, R5-12) the unit price before rounding, for the history: 100/3, not 33.3)
        const exactOf = (p, q, u) => ({ input: exprIn(p) + '/' + exprIn(q) + (per === 1 ? '' : '×' + per), value: u });
        const better = Math.abs(u1 - u2) <= 1e-12 * Math.max(u1, u2) ? tr('The same', '同じ') : u1 < u2 ? tr('A is cheaper', 'A が安い') : tr('B is cheaper', 'B が安い');
        // ((2.1.0, feature/unit-diff, B-10 J5-02, D-038) how much cheaper, as the amount per unit and the share of the dearer one: "0 %
        // cheaper" was shown for 2,000 against 2,001. The amount with the digits of the unit prices, more when they would show 0 (0.004);
        // the share with 3 significant digits ("about" when rounded), under 0.01 % said so; none when they are the same
        const d = Math.abs(u1 - u2), diff = d / Math.max(u1, u2) * 100;
        const dn = Number(d.toFixed(upAuto(d).n)) === 0 && d > 0 ? Math.min(12, Math.ceil(-Math.log10(d)) + 1) : upAuto(d).n;
        const pn = diff >= 10 ? 1 : 2, pr = Number(diff.toFixed(pn)), dText = fmtNum(d, dn) + unitWord();
        const perU = JA && /[a-zA-Z]$/.test(unit) ? unit + ' ' : unit; // (「100 g あたり」, 「1 個あたり」)
        const less = better === tr('The same', '同じ') ? '' : diff < 0.01 ? trf('{0} less per {1} (under 0.01 %)', '{1}あたり {0}安い（0.01 % 未満）', dText, perU)
          : Math.abs(pr - diff) > 1e-9 * diff ? trf('{0} less per {1} (about {2} %)', '{1}あたり {0}安い（約 {2} %）', dText, perU, fmtNum(diff, pn))
            : trf('{0} less per {1} ({2} %)', '{1}あたり {0}安い（{2} %）', dText, perU, fmtNum(diff, pn));
        return { rows: [
          { name: better, small: less, value: '', expr: '' },
          { name: tr('A per ', 'A の単価（') + unit + tr('', '）'), value: fmtDigits('unitprice', u1, upAuto(u1)), expr: `${exprNum(p1)} / ${exprNum(a1.n)} × ${per}`, exact: exactOf(p1, a1.n, u1) },
          { name: tr('B per ', 'B の単価（') + unit + tr('', '）'), value: fmtDigits('unitprice', u2, upAuto(u2)), expr: `${exprNum(p2)} / ${exprNum(a2.n)} × ${per}`, exact: exactOf(p2, a2.n, u2) }] };
      }
    });
  }
  // ---- Shopping: splitting a bill
  // ((2.1.0, feature/split-exact, B-10 J5-01, D-038) the shares that add up to the total exactly, in the smallest unit of the money
  // (1 yen, 0.01 dollar), whatever the step chosen for the rounded shares: the total in that unit (a whole number, BigInt) divided by
  // the people, the remainder paying one unit more (10,000 for 3: 3,334 × 1, 3,333 × 2). None when the total is not a whole number of
  // that unit (1000.005 dollars). The row copied as one text with the total (the shares as shown, with the groups of digits)
  // ((2.1.0, fix/split-exact-units, B-10 R6-14: ChatGPT's sixth review of 12-14) whether the total is a whole number of that unit is
  // told from the decimal as typed (txt, boxNum's text: 5000.005 is 5000005 thousandths, not a whole number of cents), with BigInt; it
  // was told from the Number with a margin that grew with the amount (5000.005 dollars gave "5,000.01" exactly, 10000.005 "10,000.00")
  function splitExact(t, n) {
    // ((refactor/pilot-price-split, 12-15) the shares worked out in the core as before (core/src/shop.ts), with a copy of what it needs
    // of the money; the words and the groups of digits stay here ((fix/pilot-price-split-reading, 12-15) t and n: the decimals read)
    const e = QalcCore.shop.splitExact(t, n, coreMoney());
    if (!e) return [];
    const D = MONEY().dec, big = e.total, N = e.people, q = e.share, r = e.more;
    const amt = (a) => groupedNum(QalcCore.shop.unitsText(a, coreMoney())) + unitWord();
    // (a share does not break inside, "3.333,33 ×" over "2 Personen": its spaces no-break ones; a line breaks between the shares)
    const part = (a, k) => (k === 1n ? trf('{0} × 1 person', '{0} × 1 人', amt(a)) : trf('{0} × {1} people', '{0} × {1} 人', amt(a), String(k))).replace(/ /g, '\u00a0');
    const value = (r ? [part(q + 1n, r), part(q, N - r)] : [part(q, N)]).join(JA ? '、' : ', '), small = trf('adds up to {0}', '合計 {0}', amt(big));
    const step = (D ? decSign('0.' + '0'.repeat(D - 1) + '1') : '1') + (unitWord() ? ' ' + unitWord() : '');
    return [{ name: trf('Exact, in steps of {0}', 'ぴったり（{0}単位）', step), small, value, expr: '', copy: value.replace(/\u00a0/g, ' ') + (JA ? '（' + small + '）' : ' (' + small + ')') }];
  }
  function openSplitTool() {
    return simpleTool('split', tr('Split the bill', '割り勘'), {
      chips: [[tr('10000 for 3', '10000 円を 3 人'), { total: '10000', n: '3', unit: MONEY().dec ? moneyStepText() : '100' }], [tr('7777 for 4', '7777 円を 4 人'), { total: '7777', n: '4', unit: MONEY().dec ? moneyStepText() : '10' }]],
      fields: [
        { k: 'total', label: tr('Total', '合計'), def: '', ph: tr('e.g. 10000', '例：10000'), read: QalcCore.numbers.POLICY.money },
        { k: 'n', label: tr('People', '人数'), def: '', ph: tr('e.g. 3', '例：3'), read: QalcCore.numbers.POLICY.count },
        { k: 'unit', label: tr('Each pays in steps of', '1 人分の単位'), opts: MONEY().dec ? [0, 1, 2].map((k) => { const d = MONEY().dec - k, v = d > 0 ? '0.' + '0'.repeat(d - 1) + '1' : String(Math.pow(10, -d)); return [v, d > 0 ? decSign((+v).toFixed(MONEY().dec)) : v]; }) : [['1', JA ? '1 円' : '1'], ['10', JA ? '10 円' : '10'], ['100', JA ? '100 円' : '100']], def: MONEY().dec ? moneyStepText() : '100' }
      ],
      hint: tr('Each pays the share rounded up to the step; what is paid too much is shown (or, rounded down, what one person pays more).', '1 人分を単位で切り上げた額と、集めすぎた額を出します（切り捨てたときに 1 人が多く払う額も）。'),
      run: async (v) => {
        // ((fix/pilot-price-split-reading, 12-15, D-043) the boxes read in three answers with every digit (QalcCore.numbers.readAmount), the
        // shares worked out exactly from those decimals: "2 3" people were 23 (P1), the expressions were cut to 12 significant digits and
        // the shares worked out with JavaScript numbers (P3). A box of spaces only is empty (it was "not a number")
        const st = settingsNow(), Q = QalcCore.numbers, T = Q.readAmount(v.total, st.nf, Q.POLICY.money), P = Q.readAmount(v.n, st.nf, Q.POLICY.count);
        if (T.kind === 'empty' || P.kind === 'empty') return { msg: tr('Enter the total and the number of people', '合計と人数を入れてください') };
        // ((refactor/pilot-price-split, 12-15) the shares and their expressions worked out in the core as before (core/src/shop.ts)
        // ((QRF-06) the rules (a total from 0, people a whole number from 1, a step above 0) are kept by the core, which says the first
        // broken; here, its message (as before: the total, then a % or 割 in the people, then the people)
        const s = QalcCore.shop.split(T, P, String(v.unit));
        if (s.bad === 'total') return { msg: tr('The total must be a number', '合計は数にしてください'), bad: 'total' };
        if (countRatio(v.n)) return countMsg(tr('People', '人数'), '3', 'n');
        if (s.bad) return { msg: tr('The number of people must be a whole number of 1 or more', '人数は 1 以上の整数にしてください'), bad: 'n' };
        // ((fix/pilot-price-split-reading, QRF-03) the rows that can be kept carry their exact amount and how it was rounded, as those of the
        // price: the history keeps that amount, not the number shown (with fewer digits chosen for the screen it was the number shown)
        const kept = (x, m) => ({ input: Q.exprText(x), value: x, round: { m, step: String(v.unit), cur: MONEY().cur } });
        return { rows: [
          { name: tr('Each (rounded up)', '1 人（切り上げ）'), value: fmtDigitsDec('split', s.up) + unitWord(), expr: s.upExpr, exact: kept(s.up, 'up') },
          { name: tr('Paid too much', '集めすぎ'), value: fmtDigitsDec('split', s.over) + unitWord(), expr: '' },
          { name: tr('Rounded down: each', '切り捨て：1 人'), small: trf('one person pays {0} more', '1 人が {0} 多く払う', fmtDigitsDec('split', s.short)), value: fmtDigitsDec('split', s.down) + unitWord(), expr: s.downExpr, exact: kept(s.down, 'down') }].concat(splitExact(T.dec, P.dec)) };
      }
    });
  }
  // ---- Money: a loan (equal payments, or equal principal), with its table
  function openLoanTool() {
    return simpleTool('loan', tr('Loan', 'ローン'), {
      chips: [[tr('30,000,000 at 1 % for 35 years', '3000 万円・年 1%・35 年'), { amount: '30000000', rate: '1', years: '35', method: 'equal' }],
        [tr('2,000,000 at 3 % for 5 years', '200 万円・年 3%・5 年'), { amount: '2000000', rate: '3', years: '5', method: 'equal' }]],
      fields: [
        { k: 'amount', read: FP.money, label: tr('Amount borrowed', '借りる額'), def: '', ph: tr('e.g. 30000000', '例：30000000') },
        { k: 'rate', read: FP.rate, label: tr('Interest a year (%)', '年利（%）'), def: '', ph: tr('e.g. 1', '例：1') },
        { k: 'years', read: FP.count, label: tr('Years', '年数'), def: '', ph: tr('e.g. 35', '例：35') },
        { k: 'method', label: tr('Payments', '返し方'), opts: [['equal', tr('Equal payments', '元利均等（毎月同じ額）')], ['principal', tr('Equal principal', '元金均等（元金が同じ額）')]], def: 'equal' }
      ],
      hint: tr('Monthly payments with the interest of a year divided by 12. Equal principal: the first payment is the largest.', '毎月返す場合です（年利の 12 分の 1 を月の利息とします）。元金均等は最初の月がいちばん多くなります。'),
      caution: tr('Rounded to whole units at the end; a bank may round each payment and adjust the last one.', '前提：端数は最後に丸めています。金融機関の額とは、毎月の端数の扱いで少し違うことがあります。'),
      run: async (v) => {
        const P0 = boxAmount(v.amount, FP.money), y = boxAmount(v.years, FP.count), R = v.rate === '' ? NaN : boxAmount(v.rate, FP.rate);
        if (!v.amount || !v.years || v.rate === '') return { msg: tr('Enter the amount, the interest and the years', '借りる額、年利、年数を入れてください') };
        if (!(P0 > 0)) return { msg: tr('The amount must be a number above 0', '借りる額は 0 より大きい数にしてください'), bad: 'amount' };
        if (!(R >= 0 && R < 100)) return { msg: tr('The interest must be from 0 to 100 %', '年利は 0〜100 % にしてください'), bad: 'rate' };
        if (!(y > 0 && y <= 100) || Math.round(y * 12) !== y * 12) return { msg: tr('The years must be a number of months: 35, or 2.5', '年数は 35 や 2.5 のように、月の数になる値にしてください'), bad: 'years' };
        const n = Math.round(y * 12), r = R / 100 / 12;
        const rowsT = [], rawT = []; // ((2.1.0, fix/money-tables, R5-06) rawT: all the digits, for the CSV with "All the digits")
        let monthly, total, interest, first = 0, last = 0;
        const rE = `${exprNum(R)}% / 12`;
        let expr;
        if (v.method === 'equal') {
          // ((2.1.0, A08) 1 − (1 + r)^(−n) as −expm1(−n·log1p(r)): for a very small rate, 1 + r loses the digits of r (0.000000000001 % a
          // year: a payment of 93,825 for 100,000 and −74,100 of interest) or is 1 (0 ÷ 0: empty boxes). log1p and expm1 keep them)
          monthly = r ? P0 * r / -Math.expm1(-n * Math.log1p(r)) : P0 / n;
          total = monthly * n; interest = Math.max(0, total - P0); // ((A08) never below 0 at a rate of 0 or more: −1e−9 of rounding is 0)
          expr = r ? `${exprNum(P0)} × (${rE}) / (1 − (1 + ${rE})^(−${n}))` : `${exprNum(P0)} / ${n}`;
          // ((2.1.0, fix/money-tables, R5-05) the balance after k payments from the payments left, P × (1 − (1 + r)^−(n − k)) / (1 − (1 + r)^−n)
          // (expm1 and log1p, as A08; 0 %: P × (n − k) / n), the interest of a month that of the balance before it, the principal the rest of
          // the payment. Until then the balance went down by each month's principal and its error added up: 1,000,000 at 50 % for 100 years
          // still had 1,000,000 left after the last payment (34 of 90 such loans did not end at 0)
          const L1 = Math.log1p(r), den = r ? -Math.expm1(-n * L1) : n, balAt = (k) => (k >= n ? 0 : r ? P0 * -Math.expm1(-(n - k) * L1) / den : P0 * (n - k) / n);
          let bal = P0;
          for (let k = 1; k <= n; k++) { const i = bal * r, pr = Math.max(0, monthly - i), b = balAt(k); rowsT.push([String(k), fmtDigits('loan', monthly), fmtDigits('loan', pr), fmtDigits('loan', i), fmtDigits('loan', b)]); rawT.push([k, monthly, pr, i, b]); bal = b; }
        } else {
          const pr = P0 / n;
          let bal = P0; total = 0;
          // ((R5-05) the balance P × (n − k) / n, not P less n − k subtractions)
          for (let k = 1; k <= n; k++) { const i = bal * r, pay = pr + i, b = k >= n ? 0 : P0 * (n - k) / n; if (k === 1) first = pay; if (k === n) last = pay; total += pay; bal = b; rowsT.push([String(k), fmtDigits('loan', pay), fmtDigits('loan', pr), fmtDigits('loan', i), fmtDigits('loan', b)]); rawT.push([k, pay, pr, i, b]); }
          interest = total - P0;
          expr = `${exprNum(P0)} / ${n} + ${exprNum(P0)} × (${rE})`;
        }
        // ((A08) a number that is not finite is not shown as an empty value)
        if (![monthly, total, interest].concat(v.method === 'equal' ? [] : [first, last]).every((x) => x === undefined || isFinite(x))) return { msg: tr('Could not calculate this', '計算できませんでした') };
        const rows = v.method === 'equal'
          ? [{ name: tr('Each month', '毎月の返済額'), value: fmtDigits('loan', monthly) + unitWord(), expr }]
          : [{ name: tr('First month', '最初の月'), small: trf('last month {0}', '最後の月 {0}', fmtDigits('loan', last) + unitWord()), value: fmtDigits('loan', first) + unitWord(), expr }];
        rows.push({ name: tr('Interest in all', '利息の合計'), value: fmtDigits('loan', interest) + unitWord(), expr: '' }, { name: tr('Paid in all', '返す額の合計'), value: fmtDigits('loan', total) + unitWord(), expr: '' });
        // ((2.1.0, fix/money-tables, J5-06) under the table: the payments as shown added up, against the total worked out (1,000 at 0 % for a
        // year: 83 a month shown, 996 in the table, 1,000 worked out; the difference is the rounding of what is shown)
        const shownSum = rowsT.reduce((a, q) => decAdd(a, decShown(q[1]) || decOf(0)), decOf(0)), calc = decShown(fmtDigits('loan', total));
        const diff = calc ? decAdd(calc, decNeg(shownSum)) : null, shownT = groupedNum(decText(shownSum));
        const note = !diff ? '' : !diff.m ? trf('The payments shown add up to {0}, the total worked out', '表の返済額を足すと {0}（計算上の合計と同じ）', shownT + unitWord())
          : trf('The payments shown add up to {0}; worked out, {1}: {2} apart, as each month is shown rounded', '表の返済額を足すと {0}、計算上の合計は {1}。毎月の額を丸めて表示しているための差 {2}', shownT + unitWord(), fmtDigits('loan', total) + unitWord(), groupedNum(decText(diff.m < 0n ? decNeg(diff) : diff)) + unitWord());
        return { rows, table: { title: tr('Payments, month by month', '返済表（月ごと）'), name: 'loan', head: [tr('Month', '回'), tr('Payment', '返済額'), tr('Principal', '元金'), tr('Interest', '利息'), tr('Left', '残り')], rows: rowsT, raw: rawT, note } };
      }
    });
  }
  // ((2.1.0, feature/table-months, J5-04) the first cell of a row of a table year by year: the year, and for a last row that is not a
  // whole year the time it ends at, "1 y 6 m (18 months)" or "6 months" (1.5 years showed the years 1 and 2, as if 2 years had been
  // saved). The screen only: the CSV keeps the number of the year (raw)
  const yearLabel = (k) => (k % 12 === 0 ? String(k / 12) : k < 12 ? trf('{0} months', '{0}か月', k) : trf('{0} y {1} m ({2} months)', '{0}年{1}か月（{2}か月）', Math.floor(k / 12), k % 12, k));
  // ---- Money: saving every month with compound interest
  function openSavingsTool() {
    return simpleTool('savings', tr('Savings and compound interest', '積立と複利'), {
      chips: [[tr('30,000 a month, 3 %, 20 years', '月 3 万円・年 3%・20 年'), { monthly: '30000', rate: '3', years: '20', start: '' }], [tr('1,000,000 at 5 % for 10 years', '100 万円を年 5%・10 年'), { monthly: '0', rate: '5', years: '10', start: '1000000' }]],
      fields: [
        { k: 'monthly', read: FP.money, label: tr('Each month', '毎月の積立額'), def: '', ph: tr('e.g. 30000', '例：30000') },
        { k: 'rate', read: FP.rate, label: tr('Interest a year (%)', '年利（%）'), def: '', ph: tr('e.g. 3', '例：3') },
        { k: 'years', read: FP.count, label: tr('Years', '年数'), def: '', ph: tr('e.g. 20', '例：20') },
        { k: 'start', read: FP.money, label: tr('At the start', '最初にある額'), def: '', ph: '0', more: true }
      ],
      hint: tr('Interest added every month (the interest of a year divided by 12); a saving at the end of each month.', '利息は毎月（年利の 12 分の 1）付き、積立は毎月の終わりに入れるとします。'),
      caution: tr('Before tax on the interest; the interest rate is taken as fixed.', '前提：利息の税は引いていません。利率は変わらないとします。'),
      run: async (v) => {
        const m = v.monthly === '' ? 0 : boxAmount(v.monthly, FP.money), R = v.rate === '' ? NaN : boxAmount(v.rate, FP.rate), y = boxAmount(v.years, FP.count), s0 = v.start === '' ? 0 : boxAmount(v.start, FP.money);
        if (v.rate === '' || !v.years || (v.monthly === '' && v.start === '')) return { msg: tr('Enter the saving, the interest and the years', '積立額、年利、年数を入れてください') };
        if (!(m >= 0)) return { msg: tr('The saving must be a number', '積立額は数にしてください'), bad: 'monthly' };
        if (!(R >= 0 && R < 100)) return { msg: tr('The interest must be from 0 to 100 %', '年利は 0〜100 % にしてください'), bad: 'rate' };
        if (!(y > 0 && y <= 100) || Math.round(y * 12) !== y * 12) return { msg: tr('The years must be a number of months: 20, or 2.5', '年数は 20 や 2.5 のように、月の数になる値にしてください'), bad: 'years' };
        if (!(s0 >= 0)) return { msg: tr('The amount at the start must be a number', '最初にある額は数にしてください'), bad: 'start' };
        const n = Math.round(y * 12), i = R / 100 / 12;
        let bal = s0, paid = s0;
        const rowsT = [], rawT = []; // ((R5-06) all the digits, for the CSV)
        for (let k = 1; k <= n; k++) { bal = bal * (1 + i) + m; paid += m; if (k % 12 === 0 || k === n) { rowsT.push([yearLabel(k), fmtDigits('savings', paid), fmtDigits('savings', bal - paid), fmtDigits('savings', bal)]); rawT.push([Math.ceil(k / 12), paid, bal - paid, bal]); } }
        const iE = `${exprNum(R)}% / 12`;
        const expr = i ? `${exprNum(s0)} × (1 + ${iE})^${n} + ${exprNum(m)} × ((1 + ${iE})^${n} − 1) / (${iE})` : `${exprNum(s0)} + ${exprNum(m)} × ${n}`;
        return { rows: [{ name: tr('At the end', '最後の額'), value: fmtDigits('savings', bal) + unitWord(), expr },
          { name: tr('Put in', '入れた額'), value: fmtDigits('savings', paid) + unitWord(), expr: '' }, { name: tr('Interest', '増えた額（利息）'), value: fmtDigits('savings', bal - paid) + unitWord(), expr: '' }],
          table: { title: tr('Year by year', '年ごと'), name: 'savings', wrap1: true, head: [tr('Year', '年'), tr('Put in', '入れた額'), tr('Interest', '利息'), tr('Amount', '額')], rows: rowsT, raw: rawT } };
      }
    });
  }
  // ---- Stocks and investing (1.16.0, feature/trading-tools; the owner's request of 11-24): calculations with what is
  // typed only. No prices are fetched, nothing is advised, no permission or library is needed. Each tool has the note
  // "A calculation for reference, not investment advice" (investLine) with what it assumes. The money is that of the
  // region (MONEY), the shares whole numbers. QCalc Pro ('trading'): the maintenance ratio of a margin account, the
  // position size from a stop and the interest and lending fees by the day (the tools of a trader who trades on margin);
  // the profit and loss, the average cost, the yields and growth and the foreign stocks stay free.
  function investLine(premise) {
    return el('div', { class: 'caution invest-note', role: 'note' }, el('span', { class: 'caution-i', 'aria-hidden': 'true', text: 'ⓘ' }),
      el('span', { class: 'caution-t', text: joinSentences(tr('A calculation for reference, not investment advice.', '計算の目安で、投資の助言ではありません。'), premise) }));
  }
  // the digits of the investing screens: money in the smallest unit of the currency, prices and averages with 2 decimals
  // (or those of the currency), % and ratios with 2
  const INVEST = ['pnl', 'avgcost', 'margin', 'possize', 'yield', 'carry', 'fxstock'];
  const priceAuto = () => ({ m: 'dec', n: Math.max(2, MONEY().dec), zeros: MONEY().dec > 0 });
  const pctAuto = { m: 'dec', n: 2, zeros: true };
  const money = (id, v) => fmtDigits(id, v) + unitWord();
  const signed = (s, v) => (v > 0 ? '+' : '') + s;
  const shares = (n) => seenExact(fmtNum(n), n) + tr('', ' 株');
  // a money amount rounded down to the smallest unit of the currency, as an expression
  const floorMoneyE = (e) => (MONEY().dec ? `floor((${e}) × ${Math.pow(10, MONEY().dec)}) / ${Math.pow(10, MONEY().dec)}` : `floor(${e})`);
  const floorMoney = (x) => Math.floor(x * Math.pow(10, MONEY().dec) + 1e-7) / Math.pow(10, MONEY().dec);
  // a fee: an amount (500) or a share of the trade ("0.1%"); { amt, rate } or null when it is not a number
  function feeOf(t) {
    const s = String(t || '').trim();
    if (!s) return { amt: 0, rate: 0 };
    const v = boxAmount(s, FP.fee);
    if (!(v >= 0)) return null;
    // ((2.1.0, fix/pnl-fee, R5-08) 割 is a share of the trade too (read 1割 as 10): it was the amount 10
    return /[%％]$|割(?:引き?)?$/.test(s) ? { amt: 0, rate: v / 100 } : { amt: v, rate: 0 };
  }
  // ((2.1.0, fix/int-fields, B-10 R5-07) a count (shares, a trading unit): a whole number from 1, exactly as typed. Within 1e-9 of a
  // whole number was taken: "0.0000000001" shares passed (0 shares in the average, 10,000,000,000 a share in the cost of carry), and
  // "100.00000000000001" is the double of 100. t, when given: the text typed, whose decimals after the decimal sign must all be 0
  // (1.5万 is the number 15000, checked as a number)
  const countExact = (t, nf) => {
    const s = String(t == null ? '' : t).replace(/[\s\u00a0\u202f]/g, '').replace(/[，]/g, ',').replace(/[．]/g, '.').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
    if (/[億万千]/.test(s)) return true;
    const at = s.indexOf(nf ? nf.dec : commaMode ? ',' : '.');
    return at < 0 || /^0*(?:\D.*)?$/.test(s.slice(at + 1));
  };
  const shareCount = (v, t, nf) => Number.isSafeInteger(v) && v >= 1 && (t === undefined || countExact(t, nf));
  // ((2.1.0, fix/int-fields, B-10 J5-05, D-038) a % or 割 in a box of a count (people, shares, a trading unit, days): refused with its
  // own message; boxNum reads 3割 as 30 and 30% as 30 for the boxes of rates and discounts (人数「3割」 was 30 people)
  const countRatio = (t) => /[%％]|割/.test(String(t == null ? '' : t));
  const countMsg = (label, eg, bad) => ({ msg: trf('{0}: a count such as {1}, not a percentage', '{0}は {1} のような数で書いてください（% や「割」は使えません）', label, eg), bad });

  // (1) profit and loss with the fees of buying and selling, the tax (20.315 %: Japan's income tax, the special income
  // tax for reconstruction and the resident tax on gains from listed stocks; another rate can be typed) or none (NISA)
  function openPnlTool() {
    return simpleTool('pnl', tr('Stock profit and loss', '株の損益と税'), {
      invest: true,
      chips: [[tr('1000 → 1200, 100 shares', '1000 円で買い 1200 円で売る・100 株'), { buy: '1000', sell: '1200', n: '100', feeBuy: '', feeSell: '', account: 'taxed' }],
        [tr('Fees 0.1 %, tax-free', '手数料 0.1%・NISA'), { buy: '2500', sell: '2350', n: '200', feeBuy: '0.1%', feeSell: '0.1%', account: 'nisa' }]],
      fields: [
        { k: 'buy', read: FP.money, label: tr('Bought at (a share)', '買値（1 株）'), def: '', ph: tr('e.g. 1000', '例：1000') },
        { k: 'sell', read: FP.money, label: tr('Sold at (a share)', '売値（1 株）'), def: '', ph: tr('e.g. 1200', '例：1200') },
        { k: 'n', read: FP.shares, label: tr('Shares', '株数'), def: '', ph: tr('e.g. 100', '例：100') },
        { k: 'feeBuy', read: FP.fee, label: tr('Fee when buying', '買うときの手数料'), def: '', ph: tr('0, 500 or 0.1%', '0、500、0.1%') },
        { k: 'feeSell', read: FP.fee, label: tr('Fee when selling', '売るときの手数料'), def: '', ph: tr('0, 500 or 0.1%', '0、500、0.1%') },
        { k: 'account', label: tr('Tax', '税'), opts: [['taxed', tr('Taxed', '課税')], ['nisa', tr('Tax-free account', '非課税（NISA）')]], def: 'taxed' },
        { k: 'tax', read: FP.rate, label: tr('Tax rate (%)', '税率（%）'), def: '20.315', ph: '20.315', when: (v) => v.account === 'taxed' }
      ],
      hint: tr('Profit = (sold − bought) × shares − the fees. A fee can be an amount or a % of the trade. The tax is taken from a profit only, rounded down (at 20.315 %, the income taxes of 15.315 % and the resident tax of 5 % each rounded down, as a broker withholds them); "Break-even" is the price at which selling leaves no loss after the fees.', '損益 ＝（売値 − 買値）× 株数 − 手数料。手数料は額でも、売買代金の % でも入れられます。税は利益にだけかかり、1 円未満は切り捨てです（20.315 % のときは、証券会社の源泉徴収と同じく、所得税と復興特別所得税の 15.315 % と住民税の 5 % を別々に切り捨てて足します）。「損益ゼロの売値」は、手数料を引いても損が出ない売値です。'),
      caution: tr('The tax is worked out on this trade alone (20.315 %: Japan\'s rate for listed stocks, its parts of 15.315 % and 5 % rounded down one by one); losses offset in the year are not taken into account.', '前提：税はこの取引だけで計算します（20.315 % は上場株式の税率で、15.315 % と 5 % を別々に切り捨て）。年間の損益通算は考えません。'),
      run: async (v) => {
        if (!v.buy || !v.sell || !v.n) return { msg: tr('Enter the prices and the shares', '買値・売値・株数を入れてください') };
        const b = boxAmount(v.buy, FP.money), s = boxAmount(v.sell, FP.money), n = boxAmount(v.n, FP.shares), fb = feeOf(v.feeBuy), fs = feeOf(v.feeSell), rate = v.account === 'taxed' ? (v.tax === '' ? NaN : boxAmount(v.tax, FP.rate)) : 0;
        if (!(b > 0)) return { msg: tr('The price bought at must be a number above 0', '買値は 0 より大きい数にしてください'), bad: 'buy' };
        if (!(s >= 0)) return { msg: tr('The price sold at must be a number', '売値は数にしてください'), bad: 'sell' };
        if (countRatio(v.n)) return countMsg(tr('Shares', '株数'), '100', 'n');
        if (!shareCount(n, v.n)) return { msg: tr('The shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n' };
        if (!fb) return { msg: tr('A fee is an amount (500) or a % (0.1%)', '手数料は 500 のような額か、0.1% のような割合にしてください'), bad: 'feeBuy' };
        if (!fs) return { msg: tr('A fee is an amount (500) or a % (0.1%)', '手数料は 500 のような額か、0.1% のような割合にしてください'), bad: 'feeSell' };
        // ((2.1.0, fix/pnl-fee, B-10 R5-08) a fee of 100 % of the trade or more: refused (the break-even price divides by 1 − the fee
        // when selling: 100 % gave an empty row, 110 % −1,000); an amount of 100 is another thing and is taken
        if (fb.rate >= 1) return { msg: tr('A fee in % must be below 100 %', '割合の手数料は 100 % 未満にしてください'), bad: 'feeBuy' };
        if (fs.rate >= 1) return { msg: tr('A fee in % must be below 100 %', '割合の手数料は 100 % 未満にしてください'), bad: 'feeSell' };
        if (!(rate >= 0 && rate < 100)) return { msg: tr('The tax rate must be from 0 to 100 %', '税率は 0〜100 % にしてください'), bad: 'tax' };
        const feeB = fb.amt + fb.rate * b * n, feeS = fs.amt + fs.rate * s * n;
        const pl = (s - b) * n - feeB - feeS, cost = b * n + feeB;
        // (1.16.0, the owner's note of 11-24, L2) at 20.315 % the income tax with the special income tax for reconstruction
        // (15.315 %) and the resident tax (5 %) are each rounded down, as a broker withholds them: a profit of 19 yen pays 2, not 3
        const jp = Math.abs(rate - 20.315) < 1e-9;
        const tax = v.account === 'taxed' && pl > 0 ? (jp ? floorMoney(pl * 0.15315) + floorMoney(pl * 0.05) : floorMoney(pl * rate / 100)) : 0;
        const net = pl - tax, got = s * n - feeS - tax;
        const plE = `(${exprNum(s)} − ${exprNum(b)}) × ${exprNum(n)}${feeB ? ' − ' + exprNum(feeB) : ''}${feeS ? ' − ' + exprNum(feeS) : ''}`;
        const be = (b * n + feeB + fs.amt) / (n * (1 - fs.rate));
        // ((2.1.0, I-04) the % of a profit or loss not shown as 0 only when the amount is not shown as 0: a difference of prices worked out in
        // JavaScript can leave a few units of its 16th digit where it is 0)
        const rows = [
          { name: tr('Profit or loss', '損益'), small: tr('before tax, after the fees', '税引前・手数料を引いたあと'), value: signed(money('pnl', pl), pl), expr: plE },
          { name: tr('Profit or loss in %', '損益率'), small: tr('of what was paid (with the fee)', '買った額（手数料込み）に対して'), value: signed(fmtDigits('pnl', pl / cost * 100, pctAuto, null, /[1-9]/.test(fmtDigits('pnl', pl))) + ' %', pl), expr: `(${plE}) / (${exprNum(b)} × ${exprNum(n)}${feeB ? ' + ' + exprNum(feeB) : ''}) to %` }];
        if (v.account === 'taxed') rows.push({ name: tr('Tax', '税'), small: pl > 0 ? (jp ? tr('15.315 % and 5 % of the profit, each rounded down', '利益の 15.315 % と 5 %（それぞれ切り捨て）') : trf('{0} % of the profit, rounded down', '利益の {0} %（切り捨て）', fmtNum(rate, 4))) : tr('none on a loss', '損失のため 0'), value: money('pnl', tax), expr: pl > 0 ? (jp ? floorMoneyE(`(${plE}) × 15.315%`) + ' + ' + floorMoneyE(`(${plE}) × 5%`) : floorMoneyE(`(${plE}) × ${exprNum(rate)}%`)) : '' });
        rows.push({ name: tr('After tax', '税引後の損益（手取り）'), value: signed(money('pnl', net), net), expr: tax ? `${exprNum(pl)} − ${exprNum(tax)}` : plE },
          { name: tr('Received from the sale', '売って受け取る額'), small: tr('after the fee and the tax', '手数料と税を引いたあと'), value: money('pnl', got), expr: `${exprNum(s)} × ${exprNum(n)}${feeS ? ' − ' + exprNum(feeS) : ''}${tax ? ' − ' + exprNum(tax) : ''}` },
          { name: tr('Break-even price', '損益ゼロの売値'), small: tr('the fees paid back', '手数料の分を取り戻す売値'), value: fmtDigits('pnl', be, priceAuto()), expr: `(${exprNum(b)} × ${exprNum(n)}${feeB ? ' + ' + exprNum(feeB) : ''}${fs.amt ? ' + ' + exprNum(fs.amt) : ''}) / (${exprNum(n)}${fs.rate ? ' × (1 − ' + exprNum(fs.rate * 100) + '%)' : ''})` });
        return { rows };
      }
    });
  }
  // the buys typed one to a line ("1000 100", "1000 × 100", "1000円 100株"): [{ p, n }] or the number of the line that is wrong.
  // ((2.1.0, B-10 A03-a) a line read in a number format given, that of now unless told: buyLine, { p, n } or null)
  function buyLine(line, nf) {
    nf = nf || NF;
    const s = String(line).replace(/[円株$€£¥]|shares?|Aktien|acciones|actions|주|股/gi, ' ').trim();
    let parts = s.split(/\s*[×xX*@]\s*|\s+|\t/).filter(Boolean);
    if (parts.length === 1 && nf.dec !== ',' && /,/.test(s)) parts = s.split(/\s*,\s*/);
    const p = parts.length === 2 ? boxAmount(parts[0], FP.money, nf) : NaN, n = parts.length === 2 ? boxAmount(parts[1], FP.shares, nf) : NaN;
    // ((2.1.0, fix/int-fields, R5-07, J5-05) the shares a whole number exactly as typed, in the format the line is read in; no % or 割)
    return p > 0 && parts.length === 2 && !countRatio(parts[1]) && shareCount(n, parts[1], nf) ? { p, n } : null;
  }
  function buyLines(t) {
    const out = [], lines = String(t || '').split(/\r?\n|;/).map((s) => s.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      const r = buyLine(lines[i]);
      if (!r) return { bad: i + 1 };
      out.push(r);
    }
    return { buys: out };
  }
  // (2) the average cost of several buys, and the other way round: how many shares at which price make a target average
  function openAvgCostTool() {
    return simpleTool('avgcost', tr('Average cost', '平均取得単価'), {
      invest: true,
      chips: [[tr('1000 × 100, 900 × 200', '1000 円 100 株・900 円 200 株'), { mode: 'avg', buys: '1000 100\n900 200', fees: '' }],
        [tr('100 at 1200 → average 1000 by buying at 900', '1200 円 100 株 → 900 円で買って平均 1000 円'), { mode: 'target', n0: '100', a0: '1200', goal: '1000', find: 'n', p: '900', lot: '100' }]],
      fields: [
        { k: 'mode', label: tr('Find', '求めるもの'), opts: [['avg', tr('The average of the buys', '買いの平均')], ['target', tr('How to reach an average', '目標の平均にするには')]], def: 'avg' },
        { k: 'buys', area: true, label: tr('Buys: price and shares, one to a line', '買い：株価と株数（1 行に 1 回）'), def: '', ph: tr('1000 100\n900 200', '1000 100\n900 200'), when: (v) => v.mode === 'avg' },
        { k: 'fees', read: FP.money, label: tr('Fees in all', '手数料の合計'), def: '', ph: '0', more: true, when: (v) => v.mode === 'avg' },
        { k: 'n0', read: FP.shares, label: tr('Shares held', '持っている株数'), def: '', ph: tr('e.g. 100', '例：100'), when: (v) => v.mode === 'target' },
        { k: 'a0', read: FP.money, label: tr('Their average cost', '今の平均取得単価'), def: '', ph: tr('e.g. 1200', '例：1200'), when: (v) => v.mode === 'target' },
        { k: 'goal', read: FP.money, label: tr('Target average', '目標の平均'), def: '', ph: tr('e.g. 1000', '例：1000'), when: (v) => v.mode === 'target' },
        { k: 'find', label: tr('Given', '決めるもの'), opts: [['n', tr('Price → shares', '買値 → 株数')], ['p', tr('Shares → price', '株数 → 買値')]], def: 'n', when: (v) => v.mode === 'target' },
        { k: 'p', read: FP.money, label: tr('Buy at (a share)', '買値（1 株）'), def: '', ph: tr('e.g. 900', '例：900'), when: (v) => v.mode === 'target' && v.find === 'n' },
        { k: 'x', read: FP.shares, label: tr('Shares to buy', '買う株数'), def: '', ph: tr('e.g. 200', '例：200'), when: (v) => v.mode === 'target' && v.find === 'p' },
        { k: 'lot', read: FP.shares, label: tr('Trading unit (shares)', '単元（株）'), def: '100', ph: '100', chips: () => ['1', '100'], when: (v) => v.mode === 'target' && v.find === 'n' }
      ],
      hint: tr('Average = (price × shares + …) / all the shares. To reach a target T from N shares at A, buying at P: N × (A − T) / (T − P) shares, rounded up to the trading unit.', '平均 ＝（株価 × 株数 ＋ …）÷ 株数の合計。N 株・平均 A から目標 T にするには、買値 P で N ×（A − T）÷（T − P）株（単元で切り上げ）。'),
      caution: tr('The average here is what was paid a share (with the fees typed); a broker\'s average for tax may be worked out another way.', '前提：ここでの平均は 1 株あたりに払った額（入れた手数料を含む）です。税のための取得価額の計算は、証券会社で違うことがあります。'),
      run: async (v) => {
        if (v.mode === 'avg') {
          if (!v.buys.trim()) return { msg: tr('Enter the buys: a price and the shares on each line', '買いを、1 行に株価と株数で入れてください') };
          const L = buyLines(v.buys), fees = v.fees === '' ? 0 : boxAmount(v.fees, FP.money);
          if (L.bad) return { msg: trf('Line {0}: write a price and the shares, such as 1000 100', '{0} 行目：1000 100 のように、株価と株数を書いてください', L.bad), bad: 'buys' };
          if (!(fees >= 0)) return { msg: tr('The fees must be a number', '手数料は数にしてください'), bad: 'fees' };
          let sum = 0, cnt = 0;
          for (const q of L.buys) { sum += q.p * q.n; cnt += q.n; }
          const avg = (sum + fees) / cnt;
          const e = `(${L.buys.map((q) => exprNum(q.p) + ' × ' + exprNum(q.n)).join(' + ')}${fees ? ' + ' + exprNum(fees) : ''}) / (${L.buys.map((q) => exprNum(q.n)).join(' + ')})`;
          // ((2.1.0, fix/unit-history, R5-12) the average before rounding, for the history: #n × 300 is 280000, not 279999)
          const ex = { input: `(${L.buys.map((q) => exprIn(q.p) + '×' + exprIn(q.n)).join('+')}${fees ? '+' + exprIn(fees) : ''})/(${L.buys.map((q) => exprIn(q.n)).join('+')})`, value: avg };
          return { rows: [{ name: tr('Average cost', '平均取得単価'), small: trf('{0} buys', '{0} 回の買い', L.buys.length), value: fmtDigits('avgcost', avg, priceAuto()), expr: e, exact: ex },
            { name: tr('Shares in all', '株数の合計'), value: shares(cnt), expr: L.buys.map((q) => exprNum(q.n)).join(' + ') },
            { name: tr('Paid in all', '取得額の合計'), small: fees ? tr('with the fees', '手数料を含む') : '', value: money('avgcost', sum + fees), expr: `${L.buys.map((q) => exprNum(q.p) + ' × ' + exprNum(q.n)).join(' + ')}${fees ? ' + ' + exprNum(fees) : ''}` }] };
        }
        if (!v.n0 || !v.a0 || !v.goal) return { msg: tr('Enter the shares held, their average and the target', '持っている株数、今の平均、目標の平均を入れてください') };
        const N = boxAmount(v.n0, FP.shares), A = boxAmount(v.a0, FP.money), Tg = boxAmount(v.goal, FP.money);
        if (countRatio(v.n0)) return countMsg(tr('Shares held', '持っている株数'), '100', 'n0');
        if (!shareCount(N, v.n0)) return { msg: tr('The shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n0' };
        if (!(A > 0)) return { msg: tr('The average must be a number above 0', '平均は 0 より大きい数にしてください'), bad: 'a0' };
        if (!(Tg > 0) || Tg === A) return { msg: tr('The target must be a number above 0, other than the average now', '目標は 0 より大きく、今の平均と違う数にしてください'), bad: 'goal' };
        const down = Tg < A;
        if (v.find === 'n') {
          if (!v.p) return { msg: tr('Enter the price to buy at', '買値を入れてください') };
          const P = boxAmount(v.p, FP.money), lot = v.lot === '' ? 1 : boxAmount(v.lot, FP.shares);
          if (!(P > 0)) return { msg: tr('The price must be a number above 0', '買値は 0 より大きい数にしてください'), bad: 'p' };
          if (countRatio(v.lot)) return countMsg(tr('Trading unit (shares)', '単元（株）'), '100', 'lot');
          if (!shareCount(lot, v.lot === '' ? undefined : v.lot)) return { msg: tr('The trading unit must be a whole number, such as 100', '単元は 100 のような整数にしてください'), bad: 'lot' };
          if (down ? !(P < Tg) : !(P > Tg)) return { msg: down ? tr('To bring the average down to the target, buy below the target', '平均を目標まで下げるには、目標より安い買値にしてください') : tr('To bring the average up to the target, buy above the target', '平均を目標まで上げるには、目標より高い買値にしてください'), bad: 'p' };
          // ((2.1.0, fix/avg-target, R5-02) whole units that reach the target, with the decimals as typed: ⌈N(A − T) / ((T − P) × unit)⌉
          // (a margin of 10⁻⁹ took 1.000000000003 as 1: 3 at 100 to 90 buying at 60.0000000001 said 1 share, whose average is 90.000000000025)
          const x = N * (A - Tg) / (Tg - P), X_ = decOf;
          const [qa, qb] = decAlign(decMul(X_(N), decAdd(X_(A), decNeg(X_(Tg)))), decMul(decAdd(X_(Tg), decNeg(X_(P))), X_(lot)));
          const ua = qa < 0n ? -qa : qa, ub = qb < 0n ? -qb : qb, units = ua / ub + (ua % ub !== 0n ? 1n : 0n);
          const xr = Number(units) * lot, after = (N * A + xr * P) / (N + xr);
          return { rows: [{ name: tr('Shares to buy', '買う株数'), small: lot > 1 ? trf('rounded up to {0} shares', '{0} 株単位で切り上げ', fmtNum(lot)) : '', value: shares(xr), expr: `ceil(${exprNum(N)} × (${exprNum(A)} − ${exprNum(Tg)}) / (${exprNum(Tg)} − ${exprNum(P)}) / ${exprNum(lot)}) × ${exprNum(lot)}` },
            { name: tr('Cost of the buy', '買う額'), value: money('avgcost', xr * P), expr: `${exprNum(xr)} × ${exprNum(P)}` },
            { name: tr('Average after it', '買ったあとの平均'), value: fmtDigits('avgcost', after, priceAuto()), expr: `(${exprNum(N)} × ${exprNum(A)} + ${exprNum(xr)} × ${exprNum(P)}) / (${exprNum(N)} + ${exprNum(xr)})` },
            { name: tr('Shares after it', '買ったあとの株数'), value: shares(N + xr), expr: '' }] };
        }
        if (!v.x) return { msg: tr('Enter the shares to buy', '買う株数を入れてください') };
        const X = boxAmount(v.x, FP.shares);
        if (countRatio(v.x)) return countMsg(tr('Shares to buy', '買う株数'), '100', 'x');
        if (!shareCount(X, v.x)) return { msg: tr('The shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'x' };
        const P = Tg - N * (A - Tg) / X;
        const noPrice = { msg: tr('With these shares no price above 0 reaches the target: buy more shares', 'この株数では、0 より大きい買値で目標に届きません。株数を増やしてください'), bad: 'x' };
        if (!(P > 0)) return noPrice;
        // ((2.1.0, fix/avg-target, R5-02) the price shown reaches the target when it is put back: the boundary (T(N + X) − N·A) / X with the
        // decimals as typed, rounded down ("at or below") or up ("at or above") at the digits shown, not to the nearest (86.666… for 90
        // was 86.67, and 1 at 100 with 3 at 86.67 is 90.0025; 773 of 2,000 such prices missed). The row says from what it was rounded; the
        // cost, the average after it and the history use the price shown. None above 0 at those digits: said so
        const X_ = decOf, bound = decAdd(decMul(X_(Tg), decAdd(X_(N), X_(X))), decNeg(decMul(X_(N), X_(A)))), rule = digitsRule('avgcost', priceAuto(), null, 'js');
        const exactT = decDivText(bound, X, 40), shownE = roundDigits(exactT, rule.m, rule.n, rule.zeros, rule.minDec, false, down ? 'down' : 'up'), Ps = Number(shownE);
        if (!(Ps > 0)) return noPrice;
        const shownD = shownE.indexOf('.') < 0 ? 0 : shownE.length - shownE.indexOf('.') - 1, onIt = decCmp(decMul(X_(shownE), X_(X)), bound) === 0;
        const more = roundDigits(exactT, 'dec', shownD + 4, false, 0, true, 'down'), moreText = groupedNum(more) + (decCmp(decMul(X_(more), X_(X)), bound) === 0 ? '' : '…');
        const after = (N * A + X * Ps) / (N + X);
        return { rows: [{ name: down ? tr('Buy at or below', 'この株価以下で買う') : tr('Buy at or above', 'この株価以上で買う'), small: onIt ? '' : down ? trf('rounded down from {0} to reach the target', '{0} から切り捨て（目標に届くように）', moreText) : trf('rounded up from {0} to reach the target', '{0} から切り上げ（目標に届くように）', moreText), value: seenExact(groupedNum(shownE), Ps), expr: shownE },
          { name: tr('Cost of the buy', '買う額'), value: money('avgcost', X * Ps), expr: `${exprNum(X)} × ${shownE}` },
          { name: tr('Average after it', '買ったあとの平均'), value: fmtDigits('avgcost', after, priceAuto()), expr: `(${exprNum(N)} × ${exprNum(A)} + ${exprNum(X)} × ${shownE}) / (${exprNum(N)} + ${exprNum(X)})` },
          { name: tr('Shares after it', '買ったあとの株数'), value: shares(N + X), expr: '' }] };
      }
    });
  }
  // (3) the maintenance ratio of a margin account (Japan's 委託保証金維持率) and the price at which it falls to the
  // margin call (20 % unless another is typed):
  //   ratio = (cash + collateral + profit or loss counted − costs) / (entry price × shares) × 100
  //   the margin-call price c: entry − s × (M − t × C) / n, with s = 1 bought (the price falls), −1 sold short (it rises),
  //   M = cash + collateral − costs (+ the other positions' profit or loss), C the value of the positions at entry, t the
  //   ratio of the margin call. Unrealized gains count only when chosen (many brokers leave them out).
  function openMarginTool() {
    return simpleTool('margin', tr('Margin: maintenance ratio', '信用取引：維持率と追証'), {
      invest: true,
      chips: [[tr('1,000,000 cash, bought 3,000 shares at 1000', '保証金 100 万円・1000 円で 3000 株買建'), { cash: '1000000', coll: '', side: 'long', entry: '1000', n: '3000', now: '900', cost: '', th: '20' }],
        [tr('Sold short 1000 at 2500', '2500 円で 1000 株売建'), { cash: '800000', coll: '', side: 'short', entry: '2500', n: '1000', now: '2700', cost: '5000', th: '20' }]],
      fields: [
        { k: 'cash', read: FP.money, label: tr('Cash as margin', '保証金（現金）'), def: '', ph: tr('e.g. 1000000', '例：1000000') },
        { k: 'coll', read: FP.money, label: tr('Stocks as margin (after the haircut)', '代用有価証券（掛目をかけた額）'), def: '', ph: '0' },
        { k: 'side', label: tr('Position', '建玉'), opts: [['long', tr('Bought', '買建')], ['short', tr('Sold short', '売建')]], def: 'long' },
        { k: 'entry', read: FP.money, label: tr('Price at entry', '建値（1 株）'), def: '', ph: tr('e.g. 1000', '例：1000') },
        { k: 'n', read: FP.shares, label: tr('Shares', '株数'), def: '', ph: tr('e.g. 3000', '例：3000') },
        { k: 'now', read: FP.money, label: tr('Price now', '現在値'), def: '', ph: tr('e.g. 900', '例：900') },
        { k: 'cost', read: FP.money, label: tr('Costs (interest, fees…)', '諸経費（金利・手数料など）'), def: '', ph: '0' },
        { k: 'th', read: FP.rate, label: tr('Margin call below (%)', '追証のライン（%）'), def: '20', ph: '20', chips: () => ['20', '25', '30'] },
        { k: 'gains', label: tr('Unrealized gains', '評価益'), opts: [['no', tr('Not counted', '含めない')], ['yes', tr('Counted', '含める')]], def: 'no', more: true },
        { k: 'oPl', read: FP.money, label: tr('Other positions: profit or loss', 'ほかの建玉の評価損益'), def: '', ph: '0', more: true },
        { k: 'oAmt', read: FP.money, label: tr('Other positions: value at entry', 'ほかの建玉の建玉金額'), def: '', ph: '0', more: true }
      ],
      hint: tr('Ratio = (cash + stocks as margin ± profit or loss − costs) / (entry price × shares). The margin-call price is where the ratio reaches the line: below the entry for a buy, above it for a short.', '維持率 ＝（保証金 ＋ 代用有価証券 ± 評価損益 − 諸経費）÷（建値 × 株数）。追証の株価は維持率がラインになる株価で、買建は建値より下、売建は上です。'),
      caution: tr('The way a broker counts gains, the haircut and the costs, and the time of the check (the close), differ; check with your broker.', '前提：評価益や掛目、諸経費の扱いと判定の時刻（大引け）は証券会社で違います。証券会社の画面で確かめてください。'),
      run: async (v) => {
        if (!v.cash || !v.entry || !v.n || !v.now) return { msg: tr('Enter the cash, the entry price, the shares and the price now', '保証金、建値、株数、現在値を入れてください') };
        const num0 = (t) => (t === '' ? 0 : boxAmount(t, FP.money));
        const cash = boxAmount(v.cash, FP.money), coll = num0(v.coll), e = boxAmount(v.entry, FP.money), n = boxAmount(v.n, FP.shares), now = boxAmount(v.now, FP.money), cost = num0(v.cost), th = v.th === '' ? 20 : boxAmount(v.th, FP.rate), oPl = num0(v.oPl), oAmt = num0(v.oAmt);
        if (!(cash >= 0)) return { msg: tr('The cash must be a number', '保証金は数にしてください'), bad: 'cash' };
        if (!(coll >= 0)) return { msg: tr('The stocks as margin must be a number', '代用有価証券は数にしてください'), bad: 'coll' };
        if (!(e > 0)) return { msg: tr('The entry price must be a number above 0', '建値は 0 より大きい数にしてください'), bad: 'entry' };
        if (countRatio(v.n)) return countMsg(tr('Shares', '株数'), '100', 'n');
        if (!shareCount(n, v.n)) return { msg: tr('The shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n' };
        if (!(now >= 0)) return { msg: tr('The price now must be a number', '現在値は数にしてください'), bad: 'now' };
        if (!(cost >= 0)) return { msg: tr('The costs must be a number', '諸経費は数にしてください'), bad: 'cost' };
        if (!(th > 0 && th < 100)) return { msg: tr('The line of the margin call must be from 0 to 100 %', '追証のラインは 0〜100 % にしてください'), bad: 'th' };
        if (!isFinite(oPl)) return { msg: tr('The profit or loss must be a number', '評価損益は数にしてください'), bad: 'oPl' };
        if (!(oAmt >= 0)) return { msg: tr('The value must be a number', '建玉金額は数にしてください'), bad: 'oAmt' };
        const sg = v.side === 'short' ? -1 : 1, gains = v.gains === 'yes';
        const pl = sg * (now - e) * n, counted = (x) => (gains ? x : Math.min(0, x));
        const C = e * n + oAmt, base = cash + coll - cost + counted(oPl), M = base + counted(pl), ratio = M / C * 100;
        // ((2.1.0, fix/margin-line, R5-01) the ratio against the line, and the room to the line, with the decimals as typed: exactly on
        // the line is "on the line", not below it, in the first row and in the margin-call price alike (with the cash and the line both
        // 29, 29 / 100 × 100 was below 29; and 96 of 1 … 99 said "below whatever the price": the room was −1e−15, or 0 taken as below)
        const X = (x) => decOf(x), Xc = (x) => (gains || x < 0 ? X(x) : X(0));
        const xPl = decMul(X(sg), decAdd(X(now), decNeg(X(e))), X(n)), xC = decAdd(decMul(X(e), X(n)), X(oAmt));
        const xBase = decAdd(X(cash), X(coll), decNeg(X(cost)), Xc(oPl)), xM = decAdd(xBase, gains || pl < 0 ? xPl : X(0));
        const vsLine = decCmp(decMul(X(100), xM), decMul(X(th), xC)); // (−1 below, 0 on the line, 1 above)
        const roomSign = decCmp(decMul(X(100), xBase), decMul(X(th), xC)); // (the room to the line at the price of no loss)
        const sE = (x) => (x ? (x > 0 ? ' + ' : ' − ') + exprNum(Math.abs(x)) : '');
        const ratioE = `(${exprNum(cash)}${coll ? ' + ' + exprNum(coll) : ''}${sE(counted(pl))}${cost ? ' − ' + exprNum(cost) : ''}${sE(counted(oPl))}) / (${exprNum(e)} × ${exprNum(n)}${oAmt ? ' + ' + exprNum(oAmt) : ''}) to %`;
        const rows = [{ name: tr('Maintenance ratio', '委託保証金維持率'), small: vsLine < 0 ? tr('below the line: a margin call', 'ラインを下回っています（追証）') : vsLine === 0 ? trf('on the line ({0} %): any loss means a margin call', 'ライン上（{0} %）：損失が出ると追証', fmtNum(th, 3)) : trf('the line: {0} %', 'ライン {0} %', fmtNum(th, 3)), value: fmtDigits('margin', ratio, pctAuto) + ' %', expr: ratioE },
          { name: tr('Profit or loss of the position', '建玉の評価損益'), small: !gains && pl > 0 ? tr('the gain is not counted', '評価益は維持率に含めない') : '', value: signed(money('margin', pl), pl), expr: `${sg > 0 ? `(${exprNum(now)} − ${exprNum(e)})` : `(${exprNum(e)} − ${exprNum(now)})`} × ${exprNum(n)}` }];
        // the price of the margin call: on the side of a loss (with gains counted, a gain may also hold the ratio up)
        const room = base - th / 100 * C;
        if (roomSign < 0 && !gains) rows.push({ name: tr('Margin-call price', '追証の株価'), small: tr('below the line whatever the price (the costs and losses are larger than the margin allows)', '株価によらずラインを下回ります（諸経費と損失が保証金を超えています）'), value: '—', expr: '' });
        else {
          const c = roomSign === 0 ? e : e - sg * room / n; // ((R5-01) on the line at the price of no loss: the entry price itself
          if (sg > 0 && decCmp(decMul(X(100), X(e), X(n)), decAdd(decMul(X(100), xBase), decNeg(decMul(X(th), xC)))) <= 0) rows.push({ name: tr('Margin-call price', '追証の株価'), small: tr('none: even at 0 the ratio stays above the line', 'なし：株価が 0 でもラインを下回りません'), value: '—', expr: '' });
          else {
            const move = (c - now) / now * 100;
            rows.push({ name: tr('Margin-call price', '追証の株価'), small: now > 0 ? trf('{0} % from now', '現在値から {0} %', (move > 0 ? '+' : '') + fmtDigits('margin', move, pctAuto)) : '', value: fmtDigits('margin', c, priceAuto()), expr: `${exprNum(e)} ${sg > 0 ? '−' : '+'} (${exprNum(cash)}${coll ? ' + ' + exprNum(coll) : ''}${cost ? ' − ' + exprNum(cost) : ''}${sE(counted(oPl))} − ${exprNum(th)}% × (${exprNum(e)} × ${exprNum(n)}${oAmt ? ' + ' + exprNum(oAmt) : ''})) / ${exprNum(n)}` });
          }
          rows.push({ name: tr('Loss it can still take', '追証まで耐えられる損失'), small: tr('from the price now', '現在値から'), value: money('margin', vsLine <= 0 ? 0 : Math.max(0, M - th / 100 * C)), expr: '' });
        }
        rows.push({ name: tr('Value of the positions', '建玉金額'), small: tr('at the entry price', '建値で'), value: money('margin', C), expr: `${exprNum(e)} × ${exprNum(n)}${oAmt ? ' + ' + exprNum(oAmt) : ''}` });
        return { rows };
      }
    });
  }
  // (4) the position size from the capital, the risk of a trade (% of the capital), the entry and the stop: the shares
  // in whole trading units, the loss at the stop; with a take-profit price, the risk:reward ratio
  function openPosSizeTool() {
    return simpleTool('possize', tr('Position size from a stop', '損切りから株数'), {
      invest: true,
      chips: [[tr('3,000,000, 1 %, 1000 → stop 950', '資金 300 万円・1%・1000 円で買い 950 円で損切り'), { capital: '3000000', risk: '1', entry: '1000', stop: '950', tp: '1150', lot: '100' }],
        [tr('Short at 2000, stop 2080', '2000 円で売り・2080 円で損切り'), { capital: '1000000', risk: '2', entry: '2000', stop: '2080', tp: '1800', lot: '100' }]],
      fields: [
        { k: 'capital', read: FP.money, label: tr('Capital', '資金'), def: '', ph: tr('e.g. 3000000', '例：3000000') },
        { k: 'risk', read: FP.rate, label: tr('Risk of a trade (%)', '1 回で許す損失（資金の %）'), def: '1', ph: '1', chips: () => ['0.5', '1', '2'] },
        { k: 'entry', read: FP.money, label: tr('Entry price', 'エントリーの株価'), def: '', ph: tr('e.g. 1000', '例：1000') },
        { k: 'stop', read: FP.money, label: tr('Stop (loss cut)', '損切りの株価'), def: '', ph: tr('e.g. 950', '例：950') },
        { k: 'tp', read: FP.money, label: tr('Take profit (optional)', '利確の株価（なくても可）'), def: '', ph: tr('e.g. 1150', '例：1150') },
        { k: 'lot', read: FP.shares, label: tr('Trading unit (shares)', '単元（株）'), def: '100', ph: '100', chips: () => ['1', '100'] }
      ],
      hint: tr('Shares = capital × risk % / |entry − stop|, rounded down to the trading unit. A stop below the entry is a buy, above it a short. Risk:reward = 1 : |take profit − entry| / |entry − stop|.', '株数 ＝ 資金 × 許す損失 % ÷｜エントリー − 損切り｜（単元で切り捨て）。損切りがエントリーより下なら買い、上なら売りです。リスクリワード ＝ 1 :｜利確 − エントリー｜÷｜エントリー − 損切り｜。'),
      caution: tr('Without the fees, and with the stop filled at its price (a gap can make the loss larger).', '前提：手数料は考えず、損切りはその株価で約定するとします（窓をあけると損失は大きくなります）。'),
      run: async (v) => {
        if (!v.capital || !v.entry || !v.stop) return { msg: tr('Enter the capital, the entry and the stop', '資金、エントリー、損切りを入れてください') };
        const cap = boxAmount(v.capital, FP.money), r = v.risk === '' ? NaN : boxAmount(v.risk, FP.rate), e = boxAmount(v.entry, FP.money), st = boxAmount(v.stop, FP.money), tp = v.tp === '' ? NaN : boxAmount(v.tp, FP.money), lot = v.lot === '' ? 1 : boxAmount(v.lot, FP.shares);
        if (!(cap > 0)) return { msg: tr('The capital must be a number above 0', '資金は 0 より大きい数にしてください'), bad: 'capital' };
        if (!(r > 0 && r <= 100)) return { msg: tr('The risk must be from 0 to 100 %', '許す損失は 0〜100 % にしてください'), bad: 'risk' };
        if (!(e > 0)) return { msg: tr('The entry price must be a number above 0', 'エントリーの株価は 0 より大きい数にしてください'), bad: 'entry' };
        if (!(st >= 0) || st === e) return { msg: tr('The stop must be a price other than the entry', '損切りは、エントリーと違う株価にしてください'), bad: 'stop' };
        if (countRatio(v.lot)) return countMsg(tr('Trading unit (shares)', '単元（株）'), '100', 'lot');
        if (!shareCount(lot, v.lot === '' ? undefined : v.lot)) return { msg: tr('The trading unit must be a whole number, such as 100', '単元は 100 のような整数にしてください'), bad: 'lot' };
        const long = st < e, per = Math.abs(e - st), riskAmt = cap * r / 100;
        if (v.tp !== '' && (!(tp > 0) || (long ? tp <= e : tp >= e))) return { msg: long ? tr('For a buy the take-profit price must be above the entry', '買いの利確の株価は、エントリーより上にしてください') : tr('For a short the take-profit price must be below the entry', '売りの利確の株価は、エントリーより下にしてください'), bad: 'tp' };
        const sh = Math.floor(riskAmt / per / lot + 1e-9) * lot;
        if (!sh) return { msg: trf('One trading unit already loses {0} at the stop, more than the {1} allowed', '1 単元でも損切りで {0} の損失になり、許す損失 {1} を超えます', money('possize', per * lot), money('possize', riskAmt)) };
        const pos = sh * e;
        const rows = [{ name: tr('Shares', '株数'), small: long ? tr('a buy (the stop below)', '買い（損切りは下）') : tr('a short (the stop above)', '売り（損切りは上）'), value: shares(sh), expr: `floor(${exprNum(cap)} × ${exprNum(r)}% / ${exprNum(per)} / ${exprNum(lot)}) × ${exprNum(lot)}` },
          { name: tr('Loss at the stop', '損切りでの損失'), small: trf('allowed: {0}', '許す損失 {0}', money('possize', riskAmt)), value: money('possize', sh * per), expr: `${exprNum(sh)} × ${exprNum(per)}` },
          { name: tr('Value of the position', '建てる額'), small: pos > cap ? trf('{0} times the capital (margin)', '資金の {0} 倍（信用取引）', fmtDigits('possize', pos / cap, pctAuto, null, true)) : trf('{0} % of the capital', '資金の {0} %', fmtDigits('possize', pos / cap * 100, { m: 'dec', n: 1, zeros: true }, null, true)), value: money('possize', pos), expr: `${exprNum(sh)} × ${exprNum(e)}` }];
        if (v.tp !== '') {
          const rew = Math.abs(tp - e);
          rows.push({ name: tr('Risk : reward', 'リスクリワード'), value: '1 : ' + fmtDigits('possize', rew / per, pctAuto, null, true), expr: `${exprNum(rew)} / ${exprNum(per)}` },
            { name: tr('Profit at the take profit', '利確での利益'), value: '+' + money('possize', sh * rew), expr: `${exprNum(sh)} × ${exprNum(rew)}` });
        }
        return { rows };
      }
    });
  }
  // (5) the dividend yield, PER and PBR (and ROE) from the price, the dividend, EPS and BPS; compound growth with a monthly
  // saving; the growth a year between two values
  function openYieldTool() {
    return simpleTool('yield', tr('Yield, PER, PBR, growth', '利回り・PER・PBR・複利'), {
      invest: true,
      chips: [[tr('Price 2000, dividend 60, EPS 150, BPS 1600', '株価 2000 円・配当 60 円・EPS 150・BPS 1600'), { mode: 'value', price: '2000', div: '60', eps: '150', bps: '1600' }],
        [tr('1,000,000 + 30,000 a month, 5 %, 20 years', '100 万円＋月 3 万円・年 5%・20 年'), { mode: 'grow', start: '1000000', monthly: '30000', rate: '5', years: '20', comp: 'year' }],
        [tr('1,000,000 → 1,800,000 in 6 years', '100 万円が 6 年で 180 万円'), { mode: 'cagr', from: '1000000', to: '1800000', years: '6' }]],
      fields: [
        { k: 'mode', label: tr('Find', '求めるもの'), opts: [['value', tr('Yield, PER, PBR', '利回り・PER・PBR')], ['grow', tr('Compound and saving', '複利・積立')], ['cagr', tr('Growth a year', '年平均の伸び率')]], def: 'value' },
        { k: 'price', read: FP.money, label: tr('Price (a share)', '株価'), def: '', ph: tr('e.g. 2000', '例：2000'), when: (v) => v.mode === 'value' },
        { k: 'div', read: FP.money, label: tr('Dividend a year (a share)', '年間配当（1 株）'), def: '', ph: tr('e.g. 60', '例：60'), when: (v) => v.mode === 'value' },
        { k: 'eps', read: FP.money, label: tr('EPS (earnings a share)', 'EPS（1 株あたり利益）'), def: '', ph: tr('e.g. 150', '例：150'), when: (v) => v.mode === 'value' },
        { k: 'bps', read: FP.money, label: tr('BPS (book value a share)', 'BPS（1 株あたり純資産）'), def: '', ph: tr('e.g. 1600', '例：1600'), when: (v) => v.mode === 'value' },
        { k: 'start', read: FP.money, label: tr('At the start', '最初の額'), def: '', ph: '0', when: (v) => v.mode === 'grow' },
        { k: 'monthly', read: FP.money, label: tr('Each month', '毎月の積立'), def: '', ph: '0', when: (v) => v.mode === 'grow' },
        { k: 'rate', read: FP.rate, label: tr('Return a year (%)', '年利回り（%）'), def: '', ph: tr('e.g. 5', '例：5'), when: (v) => v.mode === 'grow' },
        { k: 'years', read: FP.count, label: tr('Years', '年数'), def: '', ph: tr('e.g. 20', '例：20'), when: (v) => v.mode === 'grow' || v.mode === 'cagr' },
        { k: 'comp', label: tr('Compounded', '複利の回数'), opts: [['year', tr('Once a year', '年 1 回')], ['month', tr('Monthly', '毎月')]], def: 'year', when: (v) => v.mode === 'grow' },
        { k: 'from', read: FP.money, label: tr('Value at the start', '最初の値'), def: '', ph: tr('e.g. 1000000', '例：1000000'), when: (v) => v.mode === 'cagr' },
        { k: 'to', read: FP.money, label: tr('Value at the end', '最後の値'), def: '', ph: tr('e.g. 1800000', '例：1800000'), when: (v) => v.mode === 'cagr' }
      ],
      hint: tr('Yield = dividend / price; PER = price / EPS; PBR = price / BPS; ROE = EPS / BPS. Compounded once a year, a month grows by (1 + r)^(1/12); monthly, by 1 + r/12. Growth a year = (end / start)^(1 / years) − 1.', '配当利回り ＝ 配当 ÷ 株価、PER ＝ 株価 ÷ EPS、PBR ＝ 株価 ÷ BPS、ROE ＝ EPS ÷ BPS。年 1 回の複利では 1 か月に (1 + r)^(1/12) 倍、毎月の複利では 1 + r/12 倍とします。年平均の伸び率 ＝（最後 ÷ 最初）^(1 ÷ 年数) − 1。'),
      caution: tr('Before tax and costs; the return is taken as the same every year, which real prices are not.', '前提：税と費用は引いていません。利回りは毎年同じとしますが、実際の値動きはそうなりません。'),
      run: async (v) => {
        if (v.mode === 'value') {
          if (!v.price) return { msg: tr('Enter the price, and the dividend, EPS or BPS', '株価と、配当・EPS・BPS のどれかを入れてください') };
          const P = boxAmount(v.price, FP.money);
          if (!(P > 0)) return { msg: tr('The price must be a number above 0', '株価は 0 より大きい数にしてください'), bad: 'price' };
          const rows = [], get = (k) => (v[k] === '' ? null : boxAmount(v[k], FP.money));
          const dv = get('div'), eps = get('eps'), bps = get('bps');
          if (dv !== null && !(dv >= 0)) return { msg: tr('The dividend must be a number', '配当は数にしてください'), bad: 'div' };
          if (eps !== null && !isFinite(eps)) return { msg: tr('EPS must be a number', 'EPS は数にしてください'), bad: 'eps' };
          if (bps !== null && !isFinite(bps)) return { msg: tr('BPS must be a number', 'BPS は数にしてください'), bad: 'bps' };
          if (dv !== null) rows.push({ name: tr('Dividend yield', '配当利回り'), value: fmtDigits('yield', dv / P * 100, pctAuto, null, true) + ' %', expr: `${exprNum(dv)} / ${exprNum(P)} to %` });
          if (eps !== null) rows.push({ name: 'PER', small: eps <= 0 ? tr('no meaning with a loss', '赤字のため意味がありません') : tr('times the earnings', '利益の何倍か'), value: eps > 0 ? fmtDigits('yield', P / eps, pctAuto, null, true) + tr(' ×', ' 倍') : '—', expr: eps > 0 ? `${exprNum(P)} / ${exprNum(eps)}` : '' });
          if (bps !== null) rows.push({ name: 'PBR', small: tr('times the book value', '純資産の何倍か'), value: bps > 0 ? fmtDigits('yield', P / bps, pctAuto, null, true) + tr(' ×', ' 倍') : '—', expr: bps > 0 ? `${exprNum(P)} / ${exprNum(bps)}` : '' });
          if (eps !== null && bps !== null && bps > 0) rows.push({ name: 'ROE', small: 'EPS / BPS', value: fmtDigits('yield', eps / bps * 100, pctAuto, null, true) + ' %', expr: `${exprNum(eps)} / ${exprNum(bps)} to %` });
          if (!rows.length) return { msg: tr('Enter the dividend, EPS or BPS too', '配当・EPS・BPS のどれかも入れてください') };
          return { rows };
        }
        if (v.mode === 'cagr') {
          if (!v.from || !v.to || !v.years) return { msg: tr('Enter the two values and the years', '最初の値、最後の値、年数を入れてください') };
          const a = boxAmount(v.from, FP.money), b = boxAmount(v.to, FP.money), y = boxAmount(v.years, FP.count);
          if (!(a > 0)) return { msg: tr('The value at the start must be above 0', '最初の値は 0 より大きくしてください'), bad: 'from' };
          if (!(b >= 0)) return { msg: tr('The value at the end must be a number', '最後の値は数にしてください'), bad: 'to' };
          if (!(y > 0)) return { msg: tr('The years must be above 0', '年数は 0 より大きくしてください'), bad: 'years' };
          const g = (Math.pow(b / a, 1 / y) - 1) * 100;
          return { rows: [{ name: tr('Growth a year', '年平均の伸び率'), small: 'CAGR', value: signed(fmtDigits('yield', g, pctAuto, null, true) + ' %', g), expr: `((${exprNum(b)} / ${exprNum(a)})^(1 / ${exprNum(y)}) − 1) to %` },
            { name: tr('Growth in all', '全体の伸び'), value: signed(fmtDigits('yield', (b / a - 1) * 100, pctAuto, null, true) + ' %', b - a), expr: `(${exprNum(b)} / ${exprNum(a)} − 1) to %` }] };
        }
        const s0 = v.start === '' ? 0 : boxAmount(v.start, FP.money), m = v.monthly === '' ? 0 : boxAmount(v.monthly, FP.money), R = v.rate === '' ? NaN : boxAmount(v.rate, FP.rate), y = boxAmount(v.years, FP.count);
        if (v.rate === '' || !v.years || (v.start === '' && v.monthly === '')) return { msg: tr('Enter the amount at the start or each month, the return and the years', '最初の額か毎月の積立、年利回り、年数を入れてください') };
        if (!(s0 >= 0)) return { msg: tr('The amount at the start must be a number', '最初の額は数にしてください'), bad: 'start' };
        if (!(m >= 0)) return { msg: tr('The amount each month must be a number', '毎月の積立は数にしてください'), bad: 'monthly' };
        if (!(R > -100 && R < 100)) return { msg: tr('The return must be from −100 to 100 %', '年利回りは −100〜100 % にしてください'), bad: 'rate' };
        if (!(y > 0 && y <= 100) || Math.round(y * 12) !== y * 12) return { msg: tr('The years must be a number of months: 20, or 2.5', '年数は 20 や 2.5 のように、月の数になる値にしてください'), bad: 'years' };
        const n = Math.round(y * 12), i = v.comp === 'month' ? R / 100 / 12 : Math.pow(1 + R / 100, 1 / 12) - 1;
        let bal = s0, paid = s0;
        const rowsT = [], rawT = []; // ((2.1.0, fix/money-tables, R5-06) all the digits, for the CSV)
        for (let k = 1; k <= n; k++) { bal = bal * (1 + i) + m; paid += m; if (k % 12 === 0 || k === n) { rowsT.push([yearLabel(k), fmtDigits('yield', paid), fmtDigits('yield', bal - paid), fmtDigits('yield', bal)]); rawT.push([Math.ceil(k / 12), paid, bal - paid, bal]); } }
        const iE = v.comp === 'month' ? `${exprNum(R)}% / 12` : `(1 + ${exprNum(R)}%)^(1/12) − 1`;
        const expr = i ? `${exprNum(s0)} × (1 + ${iE})^${n} + ${exprNum(m)} × ((1 + ${iE})^${n} − 1) / (${iE})` : `${exprNum(s0)} + ${exprNum(m)} × ${n}`;
        return { rows: [{ name: tr('At the end', '最後の額'), value: money('yield', bal), expr },
          { name: tr('Put in', '入れた額'), value: money('yield', paid), expr: m ? `${exprNum(s0)} + ${exprNum(m)} × ${n}` : '' },
          { name: tr('Gain', '増えた額'), value: signed(money('yield', bal - paid), bal - paid), expr: '' }],
          table: { title: tr('Year by year', '年ごと'), name: 'growth', wrap1: true, head: [tr('Year', '年'), tr('Put in', '入れた額'), tr('Gain', '増えた額'), tr('Amount', '額')], rows: rowsT, raw: rawT } };
      }
    });
  }
  // (6) the interest on a margin buy, or the lending fee of a short, by the day: amount × rate a year × days / 365 (or 360)
  function openCarryTool() {
    return simpleTool('carry', tr('Margin interest and lending fee', '金利・貸株料（日割り）'), {
      invest: true,
      chips: [[tr('3,000,000 at 2.8 % for 30 days', '300 万円・年 2.8%・30 日'), { kind: 'interest', amount: '3000000', rate: '2.8', days: '30', basis: '365' }],
        [tr('Lending fee 1.1 %, 2,500,000, 14 days', '貸株料 年 1.1%・250 万円・14 日'), { kind: 'lend', amount: '2500000', rate: '1.1', days: '14', basis: '365' }]],
      fields: [
        { k: 'kind', label: tr('For', '種類'), opts: [['interest', tr('Interest (bought)', '買方金利')], ['lend', tr('Lending fee (short)', '貸株料（売建）')]], def: 'interest' },
        { k: 'amount', read: FP.money, label: tr('Value of the position', '建玉金額'), def: '', ph: tr('e.g. 3000000', '例：3000000') },
        { k: 'rate', read: FP.rate, label: tr('Rate a year (%)', '年率（%）'), def: '', ph: tr('e.g. 2.8', '例：2.8') },
        { k: 'days', read: FP.count, label: tr('Days', '日数'), def: '', ph: tr('e.g. 30', '例：30') },
        { k: 'basis', label: tr('Days in a year', '1 年の日数'), opts: [['365', '365'], ['360', '360']], def: '365' },
        { k: 'n', read: FP.shares, label: tr('Shares (for a share)', '株数（1 株あたりを出す）'), def: '', ph: tr('e.g. 3000', '例：3000'), more: true }
      ],
      hint: tr('Cost = value × rate a year × days / days in a year, rounded down. The days are those your broker counts (often from the settlement day of the opening to that of the closing).', '費用 ＝ 建玉金額 × 年率 × 日数 ÷ 1 年の日数（切り捨て）。日数は証券会社の数え方によります（建てた日と返した日の受渡日の間など）。'),
      caution: tr('Rates and the way days are counted differ by broker and change.', '前提：金利・貸株料の率と日数の数え方は、証券会社や時期で違います。'),
      run: async (v) => {
        if (!v.amount || v.rate === '' || !v.days) return { msg: tr('Enter the value, the rate and the days', '建玉金額、年率、日数を入れてください') };
        const A = boxAmount(v.amount, FP.money), R = boxAmount(v.rate, FP.rate), d = boxAmount(v.days, FP.count), B = Number(v.basis) || 365, n = v.n === '' ? 0 : boxAmount(v.n, FP.shares);
        if (!(A > 0)) return { msg: tr('The value must be a number above 0', '建玉金額は 0 より大きい数にしてください'), bad: 'amount' };
        if (!(R >= 0 && R < 100)) return { msg: tr('The rate must be from 0 to 100 %', '年率は 0〜100 % にしてください'), bad: 'rate' };
        if (countRatio(v.days)) return countMsg(tr('Days', '日数'), '30', 'days');
        if (!(d > 0) || d !== Math.floor(d) || !countExact(v.days)) return { msg: tr('The days must be a whole number above 0', '日数は 1 以上の整数にしてください'), bad: 'days' };
        if (countRatio(v.n)) return countMsg(tr('Shares', '株数'), '100', 'n');
        if (v.n !== '' && !shareCount(n, v.n)) return { msg: tr('The shares must be a whole number above 0', '株数は 1 以上の整数にしてください'), bad: 'n' };
        const raw = A * R / 100 * d / B, cost = floorMoney(raw);
        const e = `${exprNum(A)} × ${exprNum(R)}% × ${exprNum(d)} / ${B}`;
        const rows = [{ name: v.kind === 'lend' ? tr('Lending fee', '貸株料') : tr('Interest', '金利'), small: trf('{0} days, rounded down', '{0} 日分（切り捨て）', fmtNum(d)), value: money('carry', cost), expr: floorMoneyE(e) },
          { name: tr('A day', '1 日あたり'), value: fmtDigits('carry', A * R / 100 / B, priceAuto()) + unitWord(), expr: `${exprNum(A)} × ${exprNum(R)}% / ${B}` }];
        if (n) rows.push({ name: tr('A share', '1 株あたり'), small: v.kind === 'lend' ? tr('the price must fall this much more to break even', '損益ゼロにはこの分さらに下がる必要') : tr('the price must rise this much more to break even', '損益ゼロにはこの分さらに上がる必要'), value: fmtDigits('carry', cost / n, priceAuto()) + unitWord(), expr: `${exprNum(cost)} / ${exprNum(n)}` });
        return { rows };
      }
    });
  }
  // (7) a foreign stock in the money of the region, with the exchange rates of the app (the converter's, updated as set
  // in the settings) or a rate typed: its value now, and with the price and the rate when it was bought, the profit or
  // loss split into the part of the price and the part of the exchange rate
  const FX_CURS = ['USD', 'EUR', 'GBP', 'CNY', 'HKD', 'KRW', 'TWD', 'AUD', 'CAD', 'CHF', 'SGD', 'INR', 'JPY'];
  async function fxRate(cur, home) {
    // ((2.2.0, fix/engine-gate-tools) through the gate (askEngine), as the unit price's amounts
    const r = await askEngine(`(1 (${cur})) / (1 (${home}))`, Object.assign(engineOpts(), { approx: 'approx', grouping: false, base: 10, notation: 'auto', fraction: 'decimal', units: 'none', precision: 16 }), 3000);
    const t = r.ok ? r.text.split(' ≈ ').pop().replace(/^[≈=]\s*/, '').replace(/−/g, '-') : '';
    const v = /^-?[\d.]+(E[-+]?\d+)?$/.test(t) ? Number(t) : NaN;
    return v > 0 ? v : NaN;
  }
  function openFxStockTool() {
    // (the money of the region by its code, the yen as 円 in Japanese)
    const home = MONEY().cur, def = home === 'USD' ? 'EUR' : 'USD', homeName = JA && home === 'JPY' ? '円' : home;
    // ((2.1.0, B-10 R5-10: ChatGPT's fifth review) the names of the examples made from the currency they put: "10 shares at 150 USD" put
    // EUR where the money of the region is the dollar; in Japanese the rates in the money of the region (円 only for the yen)
    const defName = JA ? { USD: 'ドル', EUR: 'ユーロ' }[def] || def + ' ' : def;
    return simpleTool('fxstock', tr('Foreign stocks in your money', '外国株を自国通貨で'), {
      invest: true,
      chips: [[trf('10 shares at 150 {0}', '150 {0}の株を 10 株', defName), { cur: def, price: '150', n: '10', rate: '', bought: '', boughtRate: '' }],
        [trf('Bought at 120 (rate 140), now 150 (rate 155)', '120 {0}（140 {1}）で買い、今 150 {0}（155 {1}）', defName, homeName), { cur: def, price: '150', n: '10', rate: '155', bought: '120', boughtRate: '140' }]],
      fields: [
        { k: 'cur', label: tr('Currency of the stock', '株の通貨'), def, ph: 'USD', chips: () => FX_CURS.filter((c) => c !== home).slice(0, 3) },
        { k: 'price', read: FP.money, label: tr('Price now (in it)', '現在の株価（外貨）'), def: '', ph: tr('e.g. 150', '例：150') },
        { k: 'n', read: FP.shares, label: tr('Shares', '株数'), def: '', ph: tr('e.g. 10', '例：10') },
        { k: 'rate', read: FP.money, label: trf('Rate now (1 = … {0})', '今のレート（1 = … {0}）', homeName), def: '', ph: tr('the app\'s rate', 'アプリのレート') },
        { k: 'bought', read: FP.money, label: tr('Bought at (in it)', '買値（外貨）'), def: '', ph: tr('e.g. 120', '例：120'), more: true },
        { k: 'boughtRate', read: FP.money, label: tr('Rate when bought', '買ったときのレート'), def: '', ph: tr('e.g. 140', '例：140'), more: true }
      ],
      hint: tr('Value = price × shares × rate. With the price and the rate when bought: profit = shares × (price × rate − bought × rate then), of which the price gives shares × (price − bought) × rate then, and the rate the rest.', '評価額 ＝ 株価 × 株数 × レート。買値と買ったときのレートを入れると、損益 ＝ 株数 ×（株価 × レート − 買値 × 当時のレート）。うち株価の分は 株数 ×（株価 − 買値）× 当時のレート、残りが為替の分です。'),
      caution: tr('With the exchange rates of the app (not a broker\'s, which adds a spread), without fees or tax.', '前提：アプリの為替レート（証券会社の為替手数料は含みません）で、手数料と税は考えません。'),
      run: async (v) => {
        const cur = String(v.cur || '').trim().toUpperCase();
        if (!/^[A-Z]{3}$/.test(cur)) return { msg: tr('Write the currency as its code, such as USD', '通貨は USD のようなコードで書いてください'), bad: 'cur' };
        if (cur === home) return { msg: tr('Choose a currency other than your own', '自国通貨と違う通貨を選んでください'), bad: 'cur' };
        if (!v.price || !v.n) return { msg: tr('Enter the price and the shares', '株価と株数を入れてください') };
        const p = boxAmount(v.price, FP.money), n = boxAmount(v.n, FP.shares);
        if (!(p >= 0)) return { msg: tr('The price must be a number', '株価は数にしてください'), bad: 'price' };
        if (countRatio(v.n)) return countMsg(tr('Shares', '株数'), '10', 'n');
        if (!(n > 0)) return { msg: tr('The shares must be a number above 0', '株数は 0 より大きい数にしてください'), bad: 'n' };
        let r = v.rate === '' ? NaN : boxAmount(v.rate, FP.money);
        const typed = v.rate !== '';
        if (typed && !(r > 0)) return { msg: tr('The rate must be a number above 0', 'レートは 0 より大きい数にしてください'), bad: 'rate' };
        if (!typed) { r = await fxRate(cur, home); if (!(r > 0)) return { msg: trf('No exchange rate for {0}: type the rate', '{0} の為替レートがありません。レートを入れてください', cur), bad: 'cur' }; }
        const homeDec = { m: 'dec', n: MONEY().dec, zeros: true };
        const rows = [{ name: tr('Value now', '評価額'), small: typed ? trf('at the rate typed: 1 {0} = {1} {2}', '入れたレート：1 {0} = {1} {2}', cur, fmtNum(r, 4), homeName) : trf('1 {0} = {1} {2} (the app\'s rate, {3})', '1 {0} = {1} {2}（アプリのレート、{3}）', cur, fmtNum(r, 4), homeName, fmtTime(ratesTime)),
          value: fmtDigits('fxstock', p * n * r, homeDec) + unitWord(), expr: typed ? `${exprNum(p)} × ${exprNum(n)} × ${exprNum(r)}` : `${exprNum(p)} ${cur} × ${exprNum(n)} to ${home}` },
          { name: trf('In {0}', '{0} で', cur), value: seenExact(fmtNum(p * n, 4), p * n) + ' ' + cur, expr: `${exprNum(p)} × ${exprNum(n)}` }];
        if (v.bought !== '' || v.boughtRate !== '') {
          const b = boxAmount(v.bought, FP.money), rb = boxAmount(v.boughtRate, FP.money);
          if (!(b >= 0)) return { msg: tr('The price bought at must be a number', '買値は数にしてください'), bad: 'bought' };
          if (!(rb > 0)) return { msg: tr('Enter the rate when bought too', '買ったときのレートも入れてください'), bad: 'boughtRate' };
          const pl = n * (p * r - b * rb), byPrice = n * (p - b) * rb, byRate = n * p * (r - rb);
          rows.push({ name: trf('Profit or loss in {0}', '損益（{0}）', homeName), value: signed(fmtDigits('fxstock', pl, homeDec) + unitWord(), pl), expr: `${exprNum(n)} × (${exprNum(p)} × ${exprNum(r)} − ${exprNum(b)} × ${exprNum(rb)})` },
            { name: tr('From the price', 'うち株価の分'), value: signed(fmtDigits('fxstock', byPrice, homeDec) + unitWord(), byPrice), expr: `${exprNum(n)} × (${exprNum(p)} − ${exprNum(b)}) × ${exprNum(rb)}` },
            { name: tr('From the exchange rate', 'うち為替の分'), value: signed(fmtDigits('fxstock', byRate, homeDec) + unitWord(), byRate), expr: `${exprNum(n)} × ${exprNum(p)} × (${exprNum(r)} − ${exprNum(rb)})` });
        }
        return { rows };
      }
    });
  }
  // ---- Dates: days between, a date after n days, an age; in Japanese also the era and the zodiac
  // (the eras from their first day: 1989-01-07 is Shōwa 64, 1989-01-08 Heisei 1)
  const ERAS = [['令和', 'Reiwa', 2019, 5, 1], ['平成', 'Heisei', 1989, 1, 8], ['昭和', 'Shōwa', 1926, 12, 25], ['大正', 'Taishō', 1912, 7, 30], ['明治', 'Meiji', 1868, 1, 25]];
  const ETO = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'], ETO10 = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  function eraOf(y, m, d) {
    for (const [ja, en, ey, em, ed] of ERAS) if (y > ey || (y === ey && (m > em || (m === em && d >= ed)))) { const n = y - ey + 1; return { name: JA ? ja : en, n, text: (JA ? ja : en + ' ') + (n === 1 ? (JA ? '元' : '1') : n) + (JA ? '年' : '') }; }
    return null;
  }
  // the word for today in the languages of the app: typed in any of them, or put by the chip of the date box. ((2.1.0, R4-10) The chip
  // of French (aujourd’hui, its apostrophe curly), Italian, Indonesian and Portuguese put a word this did not know: "Write the date as …")
  const TODAY_WORDS = ['today', 'heute', 'hoy', "aujourd'hui", 'oggi', 'hari ini', 'hoje', '오늘', '今日', '今天'];
  const isToday = (t) => { const k = (s) => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim(); return TODAY_WORDS.concat([tr('today', '今日')]).some((w) => k(w) === k(t)); };
  // a date typed: 2026-11-19, 2026/11/19, 2026.11.19, 19.11.2026, today; in Japanese also 令和8年11月19日, R8.11.19
  function parseDate(t) {
    t = String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
    if (!t) return null;
    if (isToday(t)) { const d = clock.date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }; }
    let m = t.match(/^(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})\s*日?$/);
    if (!m && (m = t.match(/^(\d{1,2})\s*[./-]\s*(\d{1,2})\s*[./-]\s*(\d{4})$/))) m = [m[0], m[3], LANG === 'en' && /\//.test(t) ? m[1] : m[2], LANG === 'en' && /\//.test(t) ? m[2] : m[1]];
    let y, mo, d;
    if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    else {
      const e = t.match(/^(令和|平成|昭和|大正|明治|[RHSTMrhstm])\s*(元|\d{1,2})\s*[年.]\s*(\d{1,2})\s*[月.]\s*(\d{1,2})\s*日?$/);
      if (!e) return null;
      const k = { 令和: 0, R: 0, r: 0, 平成: 1, H: 1, h: 1, 昭和: 2, S: 2, s: 2, 大正: 3, T: 3, t: 3, 明治: 4, M: 4, m: 4 }[e[1]];
      y = ERAS[k][2] + (e[2] === '元' ? 1 : +e[2]) - 1; mo = +e[3]; d = +e[4];
      const era = eraOf(y, mo, d);
      if (!era || era.name !== (JA ? ERAS[k][0] : ERAS[k][1])) return { bad: 'era' };
    }
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return { y, m: mo, d };
  }
  const dayNum = (o) => Math.round(Date.UTC(o.y, o.m - 1, o.d) / 86400000);
  const fromDay = (n) => { const d = new Date(n * 86400000); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; };
  const WEEK = () => [tr('Sun', '日'), tr('Mon', '月'), tr('Tue', '火'), tr('Wed', '水'), tr('Thu', '木'), tr('Fri', '金'), tr('Sat', '土')];
  // ((2.1.0, A09) the year with four digits (0500-06-15), as a date box reads it again)
  const dateText = (o) => { const w = WEEK()[new Date(Date.UTC(o.y, o.m - 1, o.d)).getUTCDay()]; const z = (n) => String(n).padStart(2, '0'); return JA ? `${o.y}年${o.m}月${o.d}日（${w}）` : `${String(o.y).padStart(4, '0')}-${z(o.m)}-${z(o.d)} (${w})`; };
  // ((2.1.0, A09) the dates a date box reads (the years 100 to 9999: four digits; Date.UTC takes 0–99 as 1900–1999): a date worked out
  // outside them is said, not shown as "NaN-NaN-NaN (undefined)" (2026-12-13 + 100,000,000 days, past what a Date holds) or as "0-11-24")
  const dateIn = (o) => !!o && Number.isInteger(o.y) && o.y >= 100 && o.y <= 9999;
  function openDateTool() {
    const today = () => { const d = clock.date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
    const modes = [['after', tr('n days after', '○日後')], ['between', tr('Days between', '日数の差')], ['age', tr('Age', '年齢')]].concat(JA ? [['era', '和暦・干支']] : []);
    return simpleTool('date', tr('Dates', '日付'), {
      chips: [[tr('100 days from today', '今日から 100 日後'), { mode: 'after', d1: today(), n: '100' }], [tr('Days to 2027-01-01', '2027 年 1 月 1 日までの日数'), { mode: 'between', d1: today(), d2: '2027-01-01' }]].concat(JA ? [['昭和64年1月7日', { mode: 'era', d1: '1989-01-07' }]] : []),
      fields: [
        { k: 'mode', label: tr('Find', '求めるもの'), opts: modes, def: 'after' },
        { k: 'd1', label: tr('Date', '日付'), labelFor: (v) => (v.mode === 'age' ? tr('Birthday', '誕生日') : tr('Date', '日付')), def: today, ph: JA ? '2026-11-19、令和8年11月19日' : '2026-11-19', kind: 'date', chips: () => [tr('today', '今日')] },
        { k: 'n', read: FP.count, label: tr('Days', '日数'), def: '100', ph: tr('e.g. 100 or −30', '例：100、−30'), when: (v) => v.mode === 'after' },
        { k: 'd2', label: tr('Second date', 'もう 1 つの日付'), labelFor: (v) => (v.mode === 'age' ? tr('Age on this date (empty: today)', 'この日の年齢（空なら今日）') : tr('Second date', 'もう 1 つの日付')), def: '', ph: '2027-01-01', kind: 'date', when: (v) => v.mode === 'between' || v.mode === 'age' }
      ],
      hint: tr('Dates as 2026-11-19 (or "today"). Days between counts the days from the first date to the second; an age is in full years on the second date (today if empty).', '日付は 2026-11-19 か「今日」（日本語では 令和8年11月19日 も）。日数の差は 1 つめから 2 つめまでの日数、年齢は 2 つめの日（空なら今日）の満年齢です。'),
      run: async (v) => {
        const a = parseDate(v.d1);
        if (!v.d1) return { msg: tr('Enter a date', '日付を入れてください') };
        if (!a || a.bad) return { msg: a && a.bad ? tr('That date is not in that era', 'その日付は、その元号の期間にありません（例：昭和64年は1月7日まで）') : tr('Write the date as 2026-11-19', '日付は 2026-11-19 のように書いてください'), bad: 'd1' };
        if (v.mode === 'after') {
          const n = boxAmount(v.n, FP.count);
          if (countRatio(v.n)) return countMsg(tr('Days', '日数'), '100', 'n');
          if (!isFinite(n) || n !== Math.floor(n) || !countExact(v.n)) return { msg: tr('The days must be a whole number, such as 100 or −30', '日数は 100 や −30 のような整数にしてください'), bad: 'n' };
          const r = fromDay(dayNum(a) + n);
          if (!dateIn(r)) return { msg: tr('That date would be outside the years 100 to 9999', 'その日付は 100〜9999 年の範囲の外になります'), bad: 'n' };
          return { rows: [{ name: n >= 0 ? trf('{0} days after', '{0} 日後', fmtNum(n)) : trf('{0} days before', '{0} 日前', fmtNum(-n)), value: dateText(r) + (JA && eraOf(r.y, r.m, r.d) ? '　' + eraOf(r.y, r.m, r.d).text : ''), expr: '' }] };
        }
        if (v.mode === 'era') {
          const e = eraOf(a.y, a.m, a.d), k = ((a.y - 4) % 12 + 12) % 12, k10 = ((a.y - 4) % 10 + 10) % 10;
          return { rows: [{ name: '和暦', value: e ? e.text + a.m + '月' + a.d + '日' : '明治より前', expr: '' }, { name: '干支（その年）', small: '1 月 1 日で替わるものとします', value: ETO10[k10] + ETO[k] + '（' + ETO[k] + '年）', expr: '' }, { name: '曜日', value: WEEK()[new Date(Date.UTC(a.y, a.m - 1, a.d)).getUTCDay()] + '曜日', expr: '' }] };
        }
        const b = v.d2 ? parseDate(v.d2) : v.mode === 'age' ? parseDate('today') : null;
        if (!v.d2 && v.mode === 'between') return { msg: tr('Enter the second date', 'もう 1 つの日付を入れてください') };
        if (!b || b.bad) return { msg: tr('Write the second date as 2027-01-01', 'もう 1 つの日付は 2027-01-01 のように書いてください'), bad: 'd2' };
        if (v.mode === 'between') {
          const n = dayNum(b) - dayNum(a);
          return { rows: [{ name: tr('Days', '日数'), small: tr('from the first date to the second', '1 つめから 2 つめまで'), value: fmtNum(n) + tr(' days', ' 日'), expr: '' }, { name: tr('Weeks', '週'), value: trf('{0} weeks {1} days', '{0} 週 {1} 日', (n < 0 ? '−' : '') + fmtNum(Math.trunc(Math.abs(n) / 7)), (n < 0 && n % 7 ? '−' : '') + Math.abs(n % 7)), expr: '' }] };
        }
        let age = b.y - a.y;
        if (b.m < a.m || (b.m === a.m && b.d < a.d)) age--;
        if (age < 0) return { msg: tr('The birthday must be before the second date', '誕生日は 2 つめの日付より前にしてください'), bad: 'd1' };
        const nb = { y: b.y + ((b.m > a.m || (b.m === a.m && b.d >= a.d)) ? 1 : 0), m: a.m, d: a.d };
        const nbOk = parseDate(String(nb.y).padStart(4, '0') + '-' + nb.m + '-' + nb.d) || { y: nb.y, m: 3, d: 1 }; // (29 February: 1 March in other years)
        // ((A09) no next birthday after 9999)
        return { rows: [{ name: tr('Age', '満年齢'), value: trf('{0} years', '{0} 歳', age), expr: '' }].concat(dateIn(nbOk) ? [{ name: tr('Next birthday', '次の誕生日'), small: trf('in {0} days', 'あと {0} 日', dayNum(nbOk) - dayNum(b)), value: dateText(nbOk), expr: '' }] : []) };
      }
    });
  }
  // ---- Times: h:mm plus or minus h:mm, the hours worked (end − start − break) × the pay an hour
  function parseHM(t) {
    const s = String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/[：]/g, ':');
    let m = s.match(/^(\d{1,3}):(\d{1,2})$/);
    if (m && +m[2] < 60) return +m[1] * 60 + +m[2];
    // (1.16.0, T3: 17時半, 午後5時, 午前9時30分 as times)
    const pm = /^午後/.test(s) ? 12 * 60 : 0;
    const s2 = s.replace(/^午[前後]\s*/, '');
    m = s2.match(/^(\d{1,2})\s*時半$/);
    if (m) return +m[1] * 60 + 30 + (+m[1] < 12 ? pm : 0);
    m = s2.match(/^(\d{1,3})\s*(h|時間?)\s*(?:(\d{1,2})\s*(m|min|分)?)?$/i);
    if (m && (!m[3] || +m[3] < 60)) return +m[1] * 60 + (m[3] ? +m[3] : 0) + (+m[1] < 12 ? pm : 0);
    m = s.match(/^(\d{1,4})\s*(m|min|分)$/i);
    if (m) return +m[1];
    return NaN;
  }
  const hmText = (min) => { const neg = min < 0; min = Math.abs(Math.round(min)); return (neg ? '−' : '') + Math.floor(min / 60) + ':' + String(min % 60).padStart(2, '0'); };
  // ((2.1.0, fix/time-ampm-twelve, B-10 C2: ChatGPT's sixth review of 12-14, the owner's choice) 午前12時 and 午後12時 (and 12時半,
  // 12時30分) are read two ways, midnight or noon: the minutes after 12 when a time is written so, else null. Both were 12:00 (an end
  // at 1:00 gave 13 hours). "12時間" is a length, not a time of the day: not this
  function ampm12(t) {
    const s = String(t || '').trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
    const m = /^午[前後]\s*12\s*時(?!間)\s*(?:(半)|(\d{1,2})\s*分?)?$/.exec(s);
    return m && (!m[2] || +m[2] < 60) ? (m[1] ? 30 : m[2] ? +m[2] : 0) : null;
  }
  // the message and the two choices for a box with such a time (k): midnight 0:mm or noon 12:mm
  function ampm12Ask(v, k) {
    const mm = ampm12(v[k]);
    if (mm === null) return null;
    return { msg: trf('“{0}” is read two ways: midnight {1} or noon {2}. Which one?', '「{0}」は、深夜 {1} とも正午 {2} とも読めます。どちらですか？', String(v[k]).trim(), hmText(mm), hmText(720 + mm)), bad: k,
      choices: [[trf('Midnight {0}', '深夜 {0}', hmText(mm)), k, hmText(mm)], [trf('Noon {0}', '正午 {0}', hmText(720 + mm)), k, hmText(720 + mm)]] };
  }
  function openTimeTool() {
    return simpleTool('time', tr('Times', '時間'), {
      chips: [[tr('Worked 9:00–17:30, break 1:00', '9:00〜17:30・休憩 1:00'), { mode: 'work', t1: '9:00', t2: '17:30', brk: '1:00', wage: '' }], [tr('1:45 + 2:30', '1:45 ＋ 2:30'), { mode: 'add', t1: '1:45', t2: '2:30', op: 'plus' }]],
      fields: [
        { k: 'mode', label: tr('Find', '求めるもの'), opts: [['work', tr('Hours worked', '勤務時間')], ['add', tr('h:mm ± h:mm', '時:分の足し引き')]], def: 'work' },
        { k: 't1', label: tr('Start / first', '始め・1 つめ'), def: '9:00', ph: '9:00', kind: 'time' },
        { k: 'op', label: tr('Operation', '計算'), opts: [['plus', '＋'], ['minus', '−']], def: 'plus', when: (v) => v.mode === 'add' },
        { k: 't2', label: tr('End / second', '終わり・2 つめ'), def: '17:30', ph: '17:30', kind: 'time' },
        { k: 'brk', label: tr('Break', '休憩'), def: '1:00', ph: '1:00', kind: 'time', when: (v) => v.mode === 'work' },
        { k: 'wage', read: FP.money, label: tr('Pay an hour', '時給'), def: '', ph: tr('e.g. 1200', '例：1200'), when: (v) => v.mode === 'work' }
      ],
      hint: tr('Times as 9:00 or 1:45 (also 2h 30m). An end before the start is taken as the next day (a night shift).', '時刻・時間は 9:00、1:45 のように（2時間30分 も可）。終わりが始めより前なら、次の日として数えます（夜勤）。'),
      run: async (v) => {
        const a = parseHM(v.t1), b = parseHM(v.t2);
        if (!v.t1 || !v.t2) return { msg: tr('Enter two times, such as 9:00 and 17:30', '9:00 と 17:30 のように、2 つの時刻を入れてください') };
        const ask = ampm12Ask(v, 't1') || ampm12Ask(v, 't2');
        if (ask) return ask;
        if (!isFinite(a)) return { msg: tr('Write the time as 9:00', '時刻は 9:00 のように書いてください'), bad: 't1' };
        if (!isFinite(b)) return { msg: tr('Write the time as 17:30', '時刻は 17:30 のように書いてください'), bad: 't2' };
        if (v.mode === 'add') {
          const r = v.op === 'plus' ? a + b : a - b;
          return { rows: [{ name: tr('Result', '結果'), small: trf('{0} hours', '{0} 時間', fmtNum(r / 60, 4)), value: hmText(r), expr: `${a} min ${v.op === 'plus' ? '+' : '−'} ${b} min to h` }] };
        }
        const br = v.brk ? parseHM(v.brk) : 0;
        if (!isFinite(br)) return { msg: tr('Write the break as 1:00 or 45 min', '休憩は 1:00 や 45分 のように書いてください'), bad: 'brk' };
        let w = b - a; if (w < 0) w += 24 * 60;
        w -= br;
        if (w < 0) return { msg: tr('The break is longer than the time worked', '休憩が勤務時間より長くなっています'), bad: 'brk' };
        const rows = [{ name: tr('Hours worked', '勤務時間'), small: trf('{0} hours', '{0} 時間', fmtNum(w / 60, 4)), value: hmText(w), expr: '' }];
        if (v.wage) {
          const pay = boxAmount(v.wage, FP.money);
          if (!(pay >= 0)) return { msg: tr('The pay must be a number', '時給は数にしてください'), bad: 'wage' };
          rows.push({ name: tr('Pay', '給料'), value: fmtMoney(pay * w / 60) + unitWord(), expr: `${exprNum(pay)} × ${w} / 60` });
        }
        return { rows };
      }
    });
  }

