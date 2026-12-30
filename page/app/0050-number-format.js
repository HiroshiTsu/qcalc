  // ------------------------------------------------------- number format
  // 1.12.0: how numbers are written, setting "Number format": 1,234.5, 1.234,5 or 1 234,5, or
  // automatically as in the region of the device (not its language: es-ES writes 1.234,5, es-MX
  // 1,234.5; the app gives the device's first locale, QalcNative.deviceLocale). The engine always
  // works with "." as the decimal point and "," between arguments; the page changes only what is
  // typed and what is shown. With a decimal comma:
  //   typed  1,5 is 1.5; ";" separates arguments, max(1,5; 2); in [ ] it ends a row of a matrix and
  //          the elements are separated by spaces, [1,5 2; 3 4]; "1.5" is not taken (formatProblem)
  //   shown  3,75; 1.234,5 or 1 234,5 with digit grouping; root(8; 3)
  // The history, the variables, the functions and the expression being typed are kept in the
  // engine's form, so changing the setting changes nothing that was saved.
  const NUMFMTS = { dot: { dec: '.', group: ',' }, comma: { dec: ',', group: '.' }, space: { dec: ',', group: '\u202f' } };
  function deviceLocale() {
    try { if (window.QalcNative && QalcNative.deviceLocale) { const t = QalcNative.deviceLocale(); if (t) return t; } } catch (e) { }
    return (navigator.languages && navigator.languages[0]) || navigator.language || 'en-US';
  }
  // the format of a locale ("de-DE" → comma), from the separators Intl gives for it
  // (F: the first Intl.NumberFormat loads the data of the locale, about 45 ms of the start at a quarter of the
  // CPU speed, at every start; the answer for the phone's locale is kept in qalc.nfcache)
  function localeFormat(tag) {
    try { const c = store.get('qalc.nfcache', null); if (c && c.tag === tag && own(NUMFMTS, c.k)) return c.k; } catch (e) { }
    let k = 'dot';
    try {
      const parts = new Intl.NumberFormat(tag).formatToParts(1234567.5);
      const dec = (parts.find((x) => x.type === 'decimal') || {}).value, group = (parts.find((x) => x.type === 'group') || {}).value || '';
      k = dec !== ',' ? 'dot' : /^[\s\u00a0\u202f\u2009]$/.test(group) ? 'space' : 'comma';
    } catch (e) { return 'dot'; }
    try { store.persist('qalc.nfcache', { tag, k }); } catch (e) { }
    return k;
  }
  let NF = NUMFMTS.dot, commaMode = false;
  // ((2.2.0, fix/hp200k-freeze) the digit grouping of the patterns \B(?=(\d{3})+(?!\d)), \B(?=(\d{3})+$) and \B(?=([0-9A-F]{4})+$)
  // (all with g), without their time. Those look ahead to the end of the run from every digit: their time grows with the
  // square of the run (16,000 digits: 0.2 to 0.6 s; 200,000: about a minute on a PC). These put the mark at the same places, worked
  // out in one pass: before a character of the run when the characters from it to the end of the run (toEnd: to the end of the text,
  // all of the run) make a whole number of groups, and the character before it is a letter, a digit or "_" (what \B asks there).
  // Used as the pattern of replace (Symbol.replace): s.replace(GROUP3, mark), as the patterns were; the mark is a plain text (no $).
  const groupLike = (size, hex, toEnd) => ({
    [Symbol.replace](text, mark) {
      const s = String(text), n = s.length, isG = hex ? (c) => (c >= '0' && c <= '9') || (c >= 'A' && c <= 'F') : (c) => c >= '0' && c <= '9';
      const word = (c) => (c >= '0' && c <= '9') || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_';
      const at = [];
      const run = (a, b) => { for (let p = a + (b - a) % size; p < b; p += size) if (p > a || (a > 0 && word(s[a - 1]))) at.push(p); };
      if (toEnd) { let a = n; while (a > 0 && isG(s[a - 1])) a--; run(a, n); }
      else for (let i = 0; i < n;) { if (!isG(s[i])) { i++; continue; } let b = i; while (b < n && isG(s[b])) b++; run(i, b); i = b; }
      if (!at.length) return s;
      let out = '', last = 0;
      for (const p of at) { out += s.slice(last, p) + mark; last = p; }
      return out + s.slice(last);
    },
  });
  const GROUP3 = groupLike(3, false, false), GROUP3_END = groupLike(3, false, true), GROUP4_HEX_END = groupLike(4, true, true);
  function applyNumFmt(as) {
    const k = as || (S.numfmt === 'auto' || !own(NUMFMTS, S.numfmt) ? localeFormat(deviceLocale()) : S.numfmt);
    NF = NUMFMTS[k];
    commaMode = NF.dec === ',';
    QC.inFormat.dot = NUMFMTS[k].dec === '.';
  }
  applyNumFmt();
  // ((2.2.1, stage 3, K4) the number format of now (its name: dec + group), for the expressions and the tables of typed texts the page keeps
  // (store.persist, store.kept), and the format kept with the tools and the statistics below
  // ((2.3.1, GR-1) with the decimal comma, 1.200 typed as a size, in a note or as an end of an area is 1200, as in every other tool (QalcCore.numbers.withoutGroups): it was 1,2, with no word.
  // normalizeExpr.typed is only for what somebody typed there, never for a text in the engine's form, in which 1.234 is a decimal. TYPED: the keys that keep such texts, so that they come back the same)
  normalizeExpr.ungrouped = (t) => { const f = store.form().nf; return t ? QalcCore.numbers.withoutGroups(String(t), { dec: f[0], group: f.slice(1) }) : t; };
  normalizeExpr.typed = (t, ...o) => normalizeExpr(normalizeExpr.ungrouped(t), ...o);
  // ((2.3.2, MG-3) a function of x, for a graph, a table or a definition: 2 x 3 is 6x there, not the 2 × 3 of two amounts)
  normalizeExpr.ofX = /** @param {string} t */ (t) => normalizeExpr.typed(QalcCore.vars.functionOfX(String(t)));
  const TYPED = new Set([ // cache-ok: state (a fixed list)
    'qalc.shapes', 'qalc.profile', 'qalc.sections', 'qalc.area', 'qalc.rev', 'qalc.vol.custom', 'qalc.notes', 'qalc.tool.vtable',
    ...['exprs', 'min', 'max', 'param.min', 'param.max', 'polar.min', 'polar.max'].map((k) => 'qalc.plot.' + k), ...['exprs', 'xmin', 'xmax', 'ymin', 'ymax'].map((k) => 'qalc.plot3d.' + k)]);
  store.form = (k) => ({ nf: NF.dec + NF.group, toEngine: TYPED.has(k) ? (t) => toInternal(normalizeExpr.ungrouped(t)) : toInternal, toShown: toDisplay });
  // ((2.2.1, RW-21) what 2.2.0 kept of the input field is the engine's form, whatever the number format was
  store.engineDraft = (v) => (typeof v === 'string' ? { kept: 1, nf: store.form().nf, e: v } : v);
  // ((2.2.1, NF-1) a value of a data file made by 2.2.0 or before, which has no format with it, typed in the format fmt (the setting of the file):
  // as it is kept now, with that format. Until then the notes alone of a file with "1,5", read where "." is set, were "1,5": two values
  store.typedIn = (k, v, fmt) => {
    const e = store.saved.entry(k);
    if (!own(NUMFMTS, fmt) || !e || e.own || (e.kind !== 'expr' && e.kind !== 'table') || !store.saved.fits(k, v) || (v && v.kept === 1)) return v;
    applyNumFmt(fmt);
    try { return store.saved.encode(k, v, store.form()); } finally { applyNumFmt(); }
  };
  // ((2.1.0, B-10 A03-a) the values the tools kept before 2.1.0 have no number format with them (f): they were typed in that of the first
  // start of this version, kept once (toolSaved reads them in it after the format is changed); only when there are some
  try {
    if (store.get('qalc.tool.fmt0', null) == null && Object.keys(localStorage).some((k) => /^qalc\.tool\.(?!fmt0$)/.test(k))) store.persist('qalc.tool.fmt0', store.form().nf);
  } catch (e) { }
  // ((2.1.0, fix/stats-table-format, B-10 R6-01) the same for the table of the statistics (fmt): kept with that of the first start of this
  // version; when a cell of it is read as two numbers in two formats (1,234), asked once when the statistics are opened (fmtAsk)
  try {
    const st = store.get('qalc.stats', null);
    if (st && typeof st === 'object' && !st.fmt) { st.fmt = store.form().nf; if (statsAmbiguous(st)) st.fmtAsk = true; store.persist('qalc.stats', st); }
  } catch (e) { }
  // Goes through a text, outside quotes, knowing for each place whether it is inside [ ] (the
  // innermost bracket); fn(char, i, inBracket) gives the replacement of a character.
  function mapSeps(t, fn) {
    // ((2.2.1, NG-86) the texts in quotes as the core reads them (QalcCore.lex.scan): 37" is seconds, and in (75°29'37" / (1°)) × 1,72 the rest was
    // taken for a text, its comma left as it is: [75.49  72], without a word)
    let out = '';
    const stack = [], ends = new Map(/["']/.test(t) ? QalcCore.lex.scan(t).filter((k) => k.k === 'text').map((k) => [k.a, k.b]) : []); // cache-ok: state (the texts of t)
    for (let i = 0; i < t.length; i++) {
      const c = t[i], e = ends.get(i);
      if (e !== undefined) { out += t.slice(i, e); i = e - 1; continue; }
      if (c === '(' || c === '[' || c === '{') stack.push(c);
      else if ((c === ')' || c === ']' || c === '}') && stack.length) stack.pop();
      out += fn(c, i, stack.length && stack[stack.length - 1] === '[');
    }
    return out;
  }
  const isDigit = (c) => c >= '0' && c <= '9';
  // a point between digits whose reading is not certain where the decimal sign is a comma: 1.500, 1.5; not 1.234,50 nor 1.500.000 (the texts in quotes left out: 5' … 2' are feet)
  function dotInComma(t) { const r = commaMode ? ungroupDots(QalcCore.lex.outsideTexts(t, '')) : ''; return /\d\.\d/.test(r) ? r : ''; }
  // typed (with a decimal comma) → the engine's form
  // ((2.0.0, 0-C, the review of 12-06) with the decimal comma and "." between the groups of digits, as the answers are shown (1.000.000,25),
  // a number whose reading is certain is taken: groups of three digits after each "." and a decimal comma (1.000,5), or two "." or more
  // (1.000.000); its "." go. 1.000 alone (1000 or 1,000?) and 1.5 are still refused (formatProblem)
  const GROUP_DOTS = /(?<![\p{L}\p{N}_.,])(\d{1,3})((?:\.\d{3})+)(,\d+)?(?![\p{Nd}.])/gu; // (1.234,5²: the power is no digit of it, NG-526)
  function ungroupDots(t) {
    if (!commaMode || NF.group !== '.' || !t || String(t).indexOf('.') < 0) return t;
    const H = QalcCore.lex.hideTexts(String(t)); // (NG-86)
    return H.back(H.text.replace(GROUP_DOTS, (all, a, g, c) => (c || g.split('.').length > 2 ? a + g.replace(/\./g, '') + (c || '') : all)));
  }
  // ((2.3.0, NG-545) in a row of a matrix the elements stand apart by spaces where the decimal sign is ",", and [1, s] is then [1  s], one second, [5 m, 3 x] three elements: where the
  // spaces would be read another way, an EM SPACE stands for the ",". Read as "," in any format (an expression copied, the format changed since)
  const APART = '\u2003';
  const unApart = (t) => (t.indexOf(APART) < 0 ? t : mapSeps(t, (c, i, inB) => (c === APART && inB ? ',' : c)));
  function toInternal(t) {
    if (!t) return t;
    if (!commaMode) return unApart(t);
    t = ungroupDots(t);
    return mapSeps(t, (c, i, inB) => {
      if (c === ',') return QalcCore.lex.commaPoint(t, i) ? '.' : ',';
      if (c === ';') return inB ? ';' : ',';
      if (inB && (c === APART || (c === ' ' && t.indexOf(APART) >= 0 && isDigit(t[i - 1] || '') && isDigit(t[i + 1] || '')))) return ','; // (an element typed after them, 1 2: no 12)
      if ((c === '\u202f' || c === '\u00a0') && NF.group === '\u202f' && isDigit(t[i - 1] || '') && isDigit(t[i + 1] || '')) return '';
      return c;
    });
  }
  // whether the sign at i is the point of a number with letters among its digits: 0x7B.C, in base 12 0.A9 ((2.2.1, NG-41) base 11 to 36)
  const basedPoint = (t, i) => QalcCore.lex.hexPoint(t, i) || QalcCore.lex.basePoint(t, i, Number(S.base) > 10); // num-ok: count
  // ((NG-729) the "," between two elements of a row as it is shown with the decimal comma: a wide space of its own (U+2003), read back as the "," it was. It was two
  // spaces, and [3, m × 0,5] shown as [3  m × 0,5] was 1,5 m when the line was worked out again
  // the engine's form → as typed and shown (decimal comma, ";" between arguments, spaces in [ ])
  // (declared as functions: store.form above is asked while the page starts)
  function toDisplay(t) { return withSigns(t, false); }
  // an answer of the engine (displayText): (2.2.1, NG-822) 10.24 in base 12 is A,2A6: as a text typed it was made A0,2A6, another number
  function answerDisplay(t) { return withSigns(t, true); }
  function withSigns(t, answer) {
    if (!commaMode || !t) return t;
    const s = displayed(t, '  ', answer);
    if (t.length > 5000 || !/\[[^\]]*,/.test(t)) return s;
    const sent = (e) => { const n = QalcCore.tree.parse(e); return n.k === 'refused' || n.k === 'other' ? null : QalcCore.write.forEngine(n); }, want = sent(t);
    return want === null || want === sent(toInternal(s)) ? s : displayed(t, APART + ' ', answer);
  }
  function displayed(t, apart, answer) {
    return mapSeps(t, (c, i, inB) => {
      // ((2.2.1, NG-614) π.8, typed before the format was changed, was shown "π,8", which is [π 8] when it is worked out again: π0,8, with no space (1 / π 0,5 is another value)
      if (c === '.') return basedPoint(t, i) || (answer && QalcCore.lex.answerPoint(t, i)) ? ',' : isDigit(t[i + 1] || '') ? QalcCore.lex.pointShown(t, i) : '.';
      if (c === ',') return inB ? (t[i + 1] === ' ' ? apart[0] : apart) : ';';
      return c;
    });
  }
  // ((2.2.1, fix/persist-words-221, UP-2) what 2.2.0 and before kept of them has no format: it is as it was typed in the format of the first
  // start of this version, and kept with it then (as fmt0 and fmt above), so that a later change of the format writes it in the new one. The
  // form of the keys written since is seen without reading them (a large memo is not read twice at each start).
  // Here and not above: toInternal needs GROUP_DOTS and isDigit. Each key on its own (PW-b): one that throws does not leave the others out.
  // ((M4-5) the keys here too, so that those of a pattern (qalc.it.*) are found too)
  for (const k of (() => { const all = store.saved.keys(); try { return all.concat(Object.keys(localStorage)); } catch (e) { return all; } })()) {
    try {
      const e = store.saved.entry(k), l = e && !e.own && (e.kind === 'expr' || e.kind === 'table') ? localStorage.getItem(k) : null;
      if (l === null || /^(?:\u0001g\d+\u0001)?(?:$|\{"kept":1,)/.test(l.slice(0, 40))) continue;
      const v = store.get(k, null);
      if (k === 'qalc.draft') { store.persist(k, store.engineDraft(v), true); continue; }
      if (v !== null && store.saved.fits(k, v) && !(typeof v === 'object' && v.kept === 1)) store.persist(k, v);
    } catch (e) { }
  }
  // a result as shown → the engine's form, for the math notation (mathview.js reads the engine's syntax). (1.15.0)
  // The groups of digits are kept as narrow spaces, as the engine writes them: mathview.js draws them with the signs
  // of the number format (render's opts.nf)
  function mathSource(t) {
    if (NF.group !== '\u202f') {
      const g = NF.group === '.' ? '\\.' : NF.group === ',' ? ',' : null;
      if (g) t = t.replace(new RegExp('(\\d)' + g + '(?=\\d{3}(?!\\d))', 'g'), '$1\u202f');
    }
    if (!commaMode) return t;
    // (as toInternal, but the narrow spaces between groups stay)
    return mapSeps(t, (c, i, inB) => {
      if (c === ',') return (isDigit(t[i + 1] || '') && (isDigit(t[i - 1] || '') || !/[\p{L}\p{N}_)\]]/u.test(t[i - 1] || ''))) || basedPoint(t, i) || QalcCore.lex.answerPoint(t, i) ? '.' : ',';
      if (c === ';' || (c === APART && inB)) return inB && c === ';' ? ';' : ',';
      return c;
    });
  }
  // the numbers drawn by KaTeX with a decimal comma (and ";" between arguments)
  function commaMath(node, final) {
    if (!commaMode || !node) return;
    // (1.15.0: the numbers drawn with their own signs by mathview.js) only "," between arguments becomes ";"
    if (final) {
      const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue === ',' && n.parentNode && n.parentNode.closest && n.parentNode.closest('.mpunct, mo[separator]')) n.nodeValue = ';';
      return;
    }
    // (BG11: the MathML read by TalkBack holds a number as one text node per digit and sign — KaTeX
    // joins its <mn> parts so — and a "." alone was not changed: one text node per number first)
    node.normalize();
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const v = n.nodeValue;
      if (v.indexOf('.') >= 0 || v === ',') n.nodeValue = v === ',' ? ';' : v.replace(/(\d)\.(?=\d)|^\.(?=\d)/g, (m, d) => (d || '') + ',');
    }
  }
  // a number made by the page (a value in a graph, a size): its decimal sign
  const decSign = (t) => (commaMode ? String(t).replace(/(\d)\.(?=\d)/g, '$1,') : String(t));
  // ((fix/input-hist-220, N-1) digits with a space between them that are not a number written with its groups of three: { typed, joined,
  // write, frac } of the first, or null. Not looked at: what is in quotes, what is in [ ] (the elements of a matrix or a vector are written
  // with spaces: [1 2; 3 4], as the answers are), and digits right after a letter, a digit or "_" (a1 2)
  // ((fix/input-hist-ih, QCalc実装2's review IH-1 to IH-4, D-073) nor, as before N-1: a [ not yet closed, to the end ([1 2; 3 4 and
  // det([1 2; 3 4 are worked out, the engine closes them; while a matrix is typed nothing is said), a number of base 16, 2 or 8 with all its
  // groups (0x12 34 56, 0b1010 1010 1111: the third group was looked at as decimal digits), a line's #n (#1 2 is #1 × 2). Digits after a
  // decimal sign are quoted with the number they belong to: "1.5 2" would be 1.52, or 1.5 × 2 (it said "5 2" would be 52)
  // ((fix/next-ih-low, QCalc実装2's two LOW notes) the run is of whole numbers, each with its decimals and, in the format 1.234,5, its
  // group dots: what is quoted is what the engine joins. "1 234.5 6" was quoted "234.5 6" (the engine reads 1234.56), "0.5 0.5" as
  // "0.5 0" would be 0.50 (the engine leaves out a second decimal sign: 0.505), "1234 567.5" without its ".5". To multiply, the numbers
  // written with their groups stay whole: 1 234.5 × 6
  function digitSpaces(raw) {
    // ((2.2.1 stage 4, K7) the texts as the core reads them (QalcCore.lex): the feet of 5' … 2' are units, the digits between them read)
    let t = QalcCore.lex.outsideTexts(String(raw).replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[\u00a0\u202f\u2009\u3000]/g, ' '), '§'); // num-ok: index (a character's code)
    t = t.replace(/(\p{L}+\d{0,2}) *(?:\^|\*\*) *[-−]?\d+(?:[.,]\d+)?(?= )/gu, (w, f) => (Array.from(f).some((c, k, l) => (!k || /^(?:[xyzeiπ]|pi)+$/.test(l.slice(0, k).join(''))) && ((n) => QalcCore.functions.isBare(n) || QalcCore.functions.SPELT.has(n))(l.slice(k).join(''))) ? w + '§' : w)); // ((2.2.1, fix/reading-calc-221) sin^2 30, xsin^2 3: the power of the function, and its argument)
    t = QalcCore.functions.outsideTextCalls(t, '§'); // ((2.2.1, NG-412, NG-413) len(12 34), bin(1010 1100): a text, not a number with a space)
    const { dec, group } = NF, gd = group === '.' ? /\./g : /$^/; // (gd: the group dots of the format 1.234,5)
    // ((2.3.0, NG-564) a row with commas has no elements parted by spaces: [234 .5, 7] was [117, 7] and [1:30 2, 7] was [3, 7], without a word, and 234 .5 alone is asked about)
    // (a comma of its own: that of [1, 2] in [7 4 [1, 2]] or of max(1, 4) in [7 4 max(1, 4)] is not the row's, NG-571)
    const hasComma = (q) => { for (let k = 0; k < 20 && /[({]/.test(q); k++) q = q.replace(/\([^(){}]*\)|\{[^(){}]*\}/g, ''); return q.includes(','); };
    const rowsOf = (all, inside) => (dec === ',' ? '§' : '(' + inside.split(';').map((q) => (hasComma(q) ? q : '§')).join(';') + ')');
    for (let k = 0; k < 20 && /\[[^[\]]*\]/.test(t); k++) t = t.replace(/\[([^[\]]*)\]/g, rowsOf);
    t = t.replace(/\[[\s\S]*$/, '§').replace(/(?<![\p{L}\p{N}_])0[xbo][0-9a-f]+(?: +[0-9a-f]+)*/giu, '§').replace(/#(?:\d+|\?)/g, '§');
    const D = dec === ',' ? ',' : '\\.', num = '(?:\\d+' + (group === '.' ? '(?:\\.\\d{3})*' : '') + '(?:' + D + '\\d+)*|' + D + '\\d+)';
    for (const m of t.matchAll(new RegExp('(?<![\\p{N}_]|[^\\P{L}\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}ー])(?<!\\d' + D + ')' + num + '(?: +' + num + ')+', 'gu'))) {
      const g = m[0].split(/ +/), at = m.index || 0; // num-ok: index
      if (groupedRun(g, 0, dec, gd) === g.length) continue;
      const fr = g.length === 2 && /^\d+ \d+$/.test(m[0]) ? /^ *\/ *\d+/.exec(t.slice(at + m[0].length)) : null; // ("2 3/4": a mixed number as it is often written)
      if (fr) return { typed: m[0] + fr[0], joined: g.join('') + fr[0].replace(/ /g, ''), write: g[0] + ' + ' + g[1] + fr[0].replace(/ /g, ''), frac: true };
      // (joined as the engine reads it: without the group dots, and a decimal sign after the first left out)
      const all = g.join('').replace(gd, ''), p = all.indexOf(dec);
      const joined = p < 0 ? all : all.slice(0, p + 1) + all.slice(p + 1).split(dec).join('');
      const nums = [];
      for (let i = 0; i < g.length && nums.length < 7;) { const k = groupedRun(g, i, dec, gd), w = g.slice(i, i + k).join(' '); nums.push(w.length > 24 ? w.slice(0, 20) + '…' : w); i += k; }
      return { typed: m[0].length > 40 ? m[0].slice(0, 40) + '…' : m[0], joined: joined.slice(0, 40), write: nums.slice(0, 6).join(' × ') + (nums.length > 6 ? ' × …' : ''), frac: false };
    }
    return null;
  }
  // how many of the numbers of a run (g, from i; dec: the decimal sign, gd: the group dots) make one number written with its groups of
  // three, at least 1: the integer groups (the first of 1 to 3 digits, the others of 3), then the decimals (groups of 3 but the last,
  // 0.333 333 3). In one pass: an answer of 200,000 digits written with its groups is a run of 66,000 numbers
  function groupedRun(g, i, dec, gd) {
    const first = g[i].replace(gd, '').length;
    let k = i, frac = -1; // (frac: the length of the last group of decimals, -1 before the decimal sign)
    for (; k < g.length; k++) {
      const x = g[k].replace(gd, ''), d = x.split(dec);
      if (d.length > 2) return k === i ? 1 : k - i;
      if (k > i && !(frac >= 0 ? frac === 3 && d.length === 1 && x.length <= 3 : first <= 3 && d[0].length === 3)) break;
      if (d.length > 1) frac = d[1].length; else if (frac >= 0) frac = x.length;
    }
    return k - i; // (k > i: the first number is always taken)
  }
  // input that would mean something else than meant with a decimal comma: "1.5" (or 1.234 grouped)
  // ((2.2.1, fix/reading-last-221, C9: the owner, 12-22 18:06) ln^-1(x), ln⁻¹ x: 1/ln(x) or eˣ? Not worked out; what to type instead. The engine read
  // ln(−x). Asked for what is typed, and for every expression that goes to the engine (the graphs, the tools)
  function barsProblem(t) {
    // ((2.2.1, NG-9, the reviewer 12-23) |-2|-3|-4|: the bars pair in two ways, and the value is another: not worked out; the two to type instead)
    const n = QalcCore.tree.parse(String(t)), h = QalcCore.lex.hideTexts(String(t)), b = n.k === 'refused' ? QalcCore.forms.unclearBars(h.text) : null;
    return b ? trf('t.can-be-read-in-two-ways-type.20e265', '{0} can be read in two ways: type {1} or {2}', '{0} は読み方が 2 つあります。{1} か {2} と入れてください', ...[b.typed, b.first, b.second].map(h.back)) : '';
  }
  // ((AN-1, 2.3.2) what is given in words, as an expression (givenRead, 0090), where the names of the user's stay names: asked by all)
  /** @param {unknown} s @param {string[]} [names] @returns {string} */
  function givenExpr(s, names) {
    const e = QalcCore.lex.keepTexts(normalizeJa(String(s)), QalcCore.lex.wholly(String(s), () => givenRead(s, names))) || ''; // (G-2: what x is, is asked of the whole and not of a part of it. R04: what is in quotes stays)
    return !e || !definedVars.size || QalcCore.asks.namesFirst(toInternal(normalizeJa(String(s))).trim(), e, definedVars) ? e : '';
  }
  // (sent: what goes to the engine, in the decimal point's format: only what the engine would read without a word)
  function formatProblem(raw, sent) {
    if (sent) return /^[−-]?\d+(?:\.\d+)?$/.test(raw) ? '' : barsProblem(raw) || treeProblem(raw, true); // regex-ok: digits and a point only, in the engine's form (a plain number, ans at the start: nothing to look for)
    // ((2.4.0, IP-7) the key of the decimal comma tapped twice: 1,,5 was the two values 1 and 0,5 without a word; with the decimal point 1,,5 is refused so already)
    if (QalcCore.lex.commaTwice(String(raw))) return trf('t.a-value-is-missing-at.df56d7', 'A value is missing at “{0}”', '「{0}」の部分に、数か式が足りません', ',,');
    const given = givenExpr(raw); // ($\frac{1}{2}$, 5足す3: as the expression that it is, NG-337, NG-342)
    if (given) return barsProblem(given) || treeProblem(given, true, raw);
    const r0 = dotInComma(raw);
    if (r0) {
      // ((2.0.0, 0-C) the example is the number typed, written as it is read: 1.5 → 1,5; 1.000 (its reading not certain) → 1000)
      // ((2.2.0, fix/review7-stats-input, A12: ChatGPT's review of 12-21) each run of digits, points and commas read once (match with g), the
      // first with a point before a digit: the regular expression tried again from each digit after a comma of the run, 1,1,1,…+1.2 of 16,000
      // groups took 0.2 s (the square of its length)
      const tok = (r0.match(/\d[\d.,]*/g) || []).find((x) => /\.\d/.test(x)) || '1.5';
      // ((2.3.1, S-28) 1,234.56: 1234,56, as it is written elsewhere; until then the words were type 1,23456)
      const both = /,/.test(tok) ? QC.text.tableWays(() => [[tok]], [], ',', false).ways[0][0][0] : '';
      const ex = both ? (both.includes('.') ? '1,5' : both) : /^\d{1,3}(?:\.\d{3})+$/.test(tok) ? tok.replace(/\./g, '') : tok.replace(/\./g, ',');
      return trf('t.the-decimal-sign-is-in-your.0d9e5f', 'The decimal sign is "," in your number format: type {0}, and no "." between digits (Settings → Number format)', '数の書き方の設定で、小数点は「,」です。{0} のように入れてください（数字の間に「.」は使えません。設定 →「数の書き方」）', clip(ex, 24));
    }
    // ((fix/input-hist-220, N-1 and N-2: the reviewer's third review of 12-20, the owner's decision D-072) a space between digits. The engine
    // joins the digits: "2 3/4" was 23/4 = 5.75 without a word (as a mixed number it is 2.75), "1 2" was 12, "5 3/4 in" 13.25 in. Groups of
    // three are a number written with its groups (1 000, 1 234 567.5, and decimals as the answers show them, 0.333 333 3): read as before,
    // in every number format. Anything else stops, with how to write it (digitSpaces). Until then only the format 1 234,5 said anything,
    // and what it said was not so ("a space between digits would multiply them"): it refused 1 234 567,5 and let 1 234,5 through
    const bars = barsProblem(raw);
    if (bars) return bars;
    const sp = digitSpaces(raw);
    if (sp) {
      return sp.frac ? trf('t.a-space-between-digits-joins.ae2b30', 'A space between digits joins them: “{0}” would be {1}. For a whole number and a fraction, type {2}', '数字の間の空白はつなげて読まれます（「{0}」は {1}）。帯分数は {2} と書いてください', sp.typed, sp.joined, sp.write)
        : trf('t.a-space-between-digits-joins.8ade4c', 'A space between digits joins them: “{0}” would be {1}. Type {1} without the space, or {2} to multiply', '数字の間の空白はつなげて読まれます（「{0}」は {1}）。{1} と続けて書くか、掛け算は {2} と書いてください', sp.typed, sp.joined, sp.write);
    }
    // ((2.2.0, D-054 ⑧, D-058 ④) a symbol for writing, not for working out (≈ ≒ ∀ ⊥ ℝ …) stops the calculation, with why; in quotes (a
    // note) it does not. The tools of sets and logic were asked before this (itKindOf), so ∪ ⇒ … do not come here; ∠ and ∖ are the engine's
    // ((QRF-46, R-2) looked at as the engine gets it: in the decimal comma's format 1,5 nCr 2 is 1.5 nCr 2, read; the text said as typed)
    const st = QalcCore.symbols.stopSymbol(toInternal(raw)); // (toInternal: as it is in the decimal point's format)
    // (the reason from the ledger, in the 10 languages: core/src/symbols.ts, its why)
    // (nCr(5, 2) as a function is read by the tree; the symbol's words are for 2^5 nCr 2 and the like)
    if (st && !(/^(?:combination|permutation)$/.test(st.sym.id) && !/^(?:other|refused)$/.test(QalcCore.tree.parse(toInternal(raw)).k))) return trf('t.cannot-be-used-in-a.97f723', '{0} cannot be used in a calculation: {1}', '{0} は計算には使えません。{1}', toDisplay(st.char), QalcCore.symbols.textIn(st.sym.why, LANG));
    return treeProblem(raw);
  }

