  function focusExpr() {
    if (QC.turn.aside) return; // (NG-376: a key that waited: the box in front keeps the focus)
    // with inputmode="none" this only shows the caret, not the system keyboard
    // (the box of an open calculus form gets the focus instead of the input field)
    // ((1.16.2, E2) or the box of the line being edited, when the caret is there)
    const c = !editTarget && liveCellOn && histEdit && histEdit.cell && histEdit.cell.isConnected ? histEdit.cell : null;
    const f = c || tgt();
    if (document.activeElement !== f) {
      try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); }
    }
  }
  // Japanese keyboards produce full-width characters (１＋２, ｘ, （）), 円 or ￥ for yen, and
  // "ー" for minus. Each replacement is one character for one, but for the letters of the notation (𝑥).
  // "ー" is only replaced next to numbers, so names such as コーヒー stay as they are.
  function normalizeJa(s) {
    // ((2.2.1, NG-338) 𝑥, 𝟐, 𝜋 of a page or a PDF, the letters and digits of the notation, as x, 2, π: 2.2.0 read them, the tree does not)
    if (/\uD835/.test(s)) s = s.replace(/(?<=[\u{1D400}-\u{1D7FF}])\u210E|\u210E(?=[\u{1D400}-\u{1D7FF}])/gu, 'h').replace(/[\u{1D400}-\u{1D7FF}]/gu, (c) => c.normalize('NFKC')); // (ℎ alone is Planck's constant)
    const one = s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
      .replace(/\u3000/g, ' ')
      .replace(/[\uFFE5円]/g, '¥')
      .replace(/[\u2010\u2011\u2013\u2014\u2015]/g, '−')
      .replace(/(^|[\d)\s])ー(?=[\d(\s]|$)/g, '$1−'); // (one character for one: the texts in quotes stay as long as they are)
    return QalcCore.lex.mapOutsideTexts(QalcCore.lex.typedTexts(s, one), (p) => p.replace(/\+\/[-−]/g, '±')); // (5 +/- 0.1, as ± is typed without the sign: a value was missing at "+/", 2.3.2; not in quotes, R04)
  }
  // (1.16.0, the review of 11-24, C1: nPr(5, 2) and nCr(5, 2), the names of the calculators, as perm and comb; until then nPr was
  // read as n·P·r (units and constants) and nCr as an unknown r)
  // ((2.2.0, D-054 ③ and S1) then the symbols the engine does not read, or reads as something else (toEngine, QCalc実装, with the rules of
  // S1, QCalc実装2: one core function): ≦ ≧, ¬(1 > 2) as !(…), ₅C₂, log₂ x, ∜, ‖v‖,
  // and the small Greek letters but π as letters, \α (D-058 ②, the owner's decision of 12-19 22:05; the letters of the user's own
  // variables stay theirs). core/src/symbols.ts readSymbols: a text without those characters (the 800 problems, 200,000 digits) is not
  // changed.
  // ((2.2.0, M1 of the review of 12-20) name: the name field of "Your variables and functions", as in 2.1.1: not read as symbols, so
  // that α can be a name (it was saved as \α))
  /** @param {any} s @param {boolean} [name] @param {string[]} [names] */
  function normalizeExpr(s, name, names) {
    const given = name ? '' : givenExpr(s, names);
    if (given) return given;
    const plain = toInternal(normalizeJa(s)).trim().replace(/(^|[^\p{L}\p{N}_])n([PC])r\s*\(/gu, (m, p, k) => p + (k === 'P' ? 'perm(' : 'comb('));
    if (name) return plain;
    // ((fix/input-hist-220, N-3, D-072) a "=" first, as a formula is begun in a spreadsheet, is left out: "=2+3" is 2+3 (it was read 0 = 2 + 3,
    // "false"). "==" and a "=" alone are left as they are
    return plain.replace(/^=\s*(?=[^=\s])/, ''); // ((2.2.1, S5) the symbols, log₂ 8!, ≦, ∑, are read by the tree: until then they were written another way here first)
  }
  // ((2.3.0, NG-342, NG-344, refactor/given) what is given as another writing of an expression, as it is typed: the one place, asked by all who read a text (normalizeExpr) or say
  // what is wrong with it (formatProblem). '' when it is typed as it is.
  //   LaTeX    a formula copied with its dollars, $\frac{1}{2}+\frac{1}{3}$ or $$…$$ ((2.2.1, NG-337); "where r = 2" after it, and in a longer text: 2 × $\frac{1}{2}$), as 2.2.0 read it.
  //            $2+3$ is money. Without dollars, \frac{1}{2}, where the tree has no reading of it
  //   words    5足す3, 2 to the power of 3 (core/src/spoken.ts). names: those of the notes, which are no words
  const TEX_IN = /\\[A-Za-z%({[|$]/;
  /** @param {unknown} s @param {string[]} [names] @returns {string} */
  function givenRead(s, names) {
    const t = QalcCore.lex.withoutStop(String(s));
    if (t.length > 5000) return '';
    // ((NW-1) 15% de precio, mitad de media, 距離の半分 in the notes and their tables: a name of theirs is one value beside the words, as #1 is; what is not read so goes on as it was)
    // (and a variable of the user's beside words, half of price; what defines one is read below, its value by itself)
    const own = names && names.length ? names : definedVars.size && !QalcCore.names.defines(t) ? Array.from(definedVars).filter((n) => !definedVars.funcs.has(n)) : null;
    const rows = own ? QalcCore.names.namesAsRows(t, own) : null, named = rows ? rows.back(givenExpr(rows.text)) : '';
    if (named && !named.includes(QalcCore.tree.UNREAD)) return named;
    if (t.indexOf('\\') >= 0 && TEX_IN.test(t)) {
      const m = /^\s*(\$\$?)((?:[^$\\]|\\[^])+)\1(\s*where\s[^$\\]*)?\s*$/.exec(t);
      const read = (x) => { try { return Bridge.readTeX(x.trim()); } catch (e) { return ''; } };
      if (m && TEX_IN.test(m[2])) {
        if (m[2].includes('\\$')) return toInternal(m[2].replace(/\\\$/g, '$')).trim(); // ($5 \$$ is 5 $; "\" alone is a division, trunc(5/$). A \word beside it is refused)
        const e = read(m[2]);
        return e && e + (m[3] ? toInternal(normalizeJa(m[3])).trimEnd() : '');
      }
      if (!/\\[A-Za-z]{2}/.test(t)) return '';
      let ok = true;
      const parts = t.replace(/(\$\$?)((?:[^$\\]|\\[^])+)\1/g, (all, d, x) => { if (!TEX_IN.test(x)) return all; const e = read(x); ok = ok && !!e; return '(' + e + ')'; });
      if (parts !== t) return ok ? toInternal(normalizeJa(parts)).trim() : '';
      const w = /^([^]*?)(\s+where\s[^$\\]*)?$/.exec(t), e = QalcCore.tree.parse(toInternal(normalizeJa(t)).trim()).k === 'refused' ? read(w[1]) : '';
      return e && e + (w[2] ? toInternal(normalizeJa(w[2])).trimEnd() : '');
    }
    // ((DW-1) 1.500 Euro × 2, 19% von 1.500, with a decimal comma: the point is of a group or of a decimal, said by formatProblem as it is for 1.500 × 2. With a word of the language it was 1.5, without a word)
    if (dotInComma(t)) return '';
    // ((DW-2) racine carrée de 1 500, 1 500の平方根: a number is one number before the words are read; it was √(1) × 500)
    const typed = QalcCore.lex.oneSlash(QalcCore.lex.wholeNumbers(toInternal(normalizeJa(t)).trim()).replace(/[ \u00a0]+/g, ' ')); // (two spaces between words are one: 2  million and a half was 2000000.5 again)
    if (!typed) return / for (?!\()/.test(t) && !QalcCore.symbols.own('for') ? 'for' + QalcCore.tree.UNREAD : ''; // (ms for 16,000 is no for(16, 0))
    // ((2.3.1, D-228) solve x^2 − 5x + 6 = 0, solve 3x = 6 for x: all of it is what is solved. The engine took solve(x^2), without a word, and then − 5x + 6 = 0: x = 6/5 (2.3.0 too))
    const eq = QalcCore.asks.solveSaid(typed, (x) => givenExpr(x, names)); if (eq) return eq;
    if (!QalcCore.phrases) return ''; // (qalc-voice.js, qalc-words.js and qalc-phrases.js are read after the first screen: 0580-boot.js)
    const mine = QalcCore.localwords.standIn(typed, (n) => /^[a-z(]/.test(QalcCore.spoken.spokenExpr(n + '(2)'))); if (mine) return (givenExpr(mine[0], names) || mine[0]).split(mine[1]).join(mine[2]); // (a function of the user, サイン(サイン(2)), 税込(1000)足す500: ON-1)
    const w = QalcCore.localwords.plusMinus(typed); // (5 plus or minus 0.1, 5 más o menos 0,1: ±, 2.3.2)
    // ((DF-1) w := a mile in km, vol = 2 hundred 50: what a name is given is read as it is alone; it was a · mi · in · km, 2 × 100 × 50)
    const d = QalcCore.names.defines(w); if (d && d.body.trim() && !(d.sign === '=' && /^[xyz][\u3040-\u9fff\uac00-\ud7af]/.test(d.name) && givenExpr(d.name, names)) /* (x足す3 = 11, xの半分 = 10, DF-2: no name; x座標 = 5 is one) */) { const e = givenExpr(d.body, (names || []).concat(QalcCore.names.argsOf(d.args))); return e ? d.head + e : w === typed ? '' : w; }
    // ((DF-2) half of x = 10, x > a dozen, 2 x where x = half an hour: each side, and what where gives; it was (x = 10)/2)
    // ((DF-4) 2 × (half of 8), max(five, 3) too; and 2 × (1 h 5 USD), 5 EUR 5 + 1 are asked about, as 5 EUR 5 is)
    const alone = (x) => givenExpr(x, names) || x, inside = QalcCore.sides.inBrackets(w, alone), all = inside === w || inside.includes(QalcCore.tree.UNREAD) ? inside : alone(inside);
    if (all !== w && (inside.includes(QalcCore.tree.UNREAD) || QalcCore.tree.parse(all).k !== 'refused')) return all; // ((7の半分)の平方根 is read by the words of the whole)
    const sides = QalcCore.sides.bySides(w, alone); if (sides !== w) return sides;
    if (partOnly(w)) return stopped(w);
    let gate = ''; // (of the whole text: 'no' where its words were read and the gate refused them)
    const pct = QalcCore.localwords.percentAsked(w, names); if (pct) return (givenExpr(pct, names) || pct) + ' to %'; // (1/8 as a percentage, 1/8 in Prozent)
    const form = QalcCore.asform.formAsked(w, names); if (form) return (givenExpr(form[0], names) || form[0]) + ' to ' + form[1]; // (255 in hex, 0.75 als Bruch, 255を2進数に: AF-1)
    // (the gate, D-189: what is not all in the expression is left as it was said, and the tree says which word it does not know)
    /** @param {string} w @returns {string} */
    const words = (w) => {
      const e = QalcCore.spoken.spokenExpr(w, names); if (e.includes(QalcCore.tree.UNREAD)) return e; // (sine of 30 squared: asked, SL-3)
      const passed = e && QalcCore.voice.ofVoice(w, e); gate = e ? (typeof passed === 'string' ? 'yes' : 'no') : '';
      const x = passed && typeof passed === 'string' ? passed : QalcCore.localwords.localExpr(w, names), one = QalcCore.localwords.oneAmount(x || w, w); // (15% de 200, 5 pulgadas a cm: the words of the language of the page, D-195)
      return QalcCore.phrases.pairOf(one, w, names) || (one === (x || w) ? x : one); // (2 mil 500, 1 juta 200 ribu, 2 million 500 thousand: one number, SC-1)
    };
    // (8 hours at $15 an hour, 100 euros entre 4 personas, half a million: only what is refused as it is, PH-1; and 2 million and a half, which was 2000000.5, VO-9)
    /** @param {string} w @returns {string} */
    const read = (w) => { const e = words(w) || w; return QalcCore.tree.parse(e).k === 'refused' ? '' : e; };
    const said = words(w); if (said.includes(QalcCore.tree.UNREAD.repeat(2))) return said; // (natural log of 5 squared, サイン30の階乗: asked, not given to the phrases, SL-4)
    const made = ((!read(w) || / (?:for|a|à) (?:[$€£¥]?\d|an? [a-z])|(?:thousand|illion|dozen) and |% (?:de |di )?[IT]VA|^(?:total \d|trois quarts|[\d.]+ ?% off |twice |double )/i.test(w)) && QalcCore.phrases.phraseExpr(w, read, names)) || words(w);
    // ((DW-9) read by its words, refused by the gate, and no other reader has it: it is stopped at its last word, not left as it was typed. 3^2 factorial was 9 in the engine, which leaves "factorial" out)
    if (!made && (gate ? gate === 'no' : leftOver(w, names)) && QalcCore.tree.parse(w).k !== 'refused') return stopped(w);
    return made || (w === typed && !(/ by \S+\//.test(w) && !/ by \S+\//.test(t)) ? '' : w); // (√16 divided by 1÷2: by all of the half, as by 1/2, Q-1)
  }
  // (the word alone where a bracket is next to it: addʼ(5)(2) is a call, which the engine works out without the name: 0, AD-1)
  const stopped = (w) => { const m = /\p{L}+(?=\P{L}*$)/u.exec(w), k = m ? m.index + m[0].length : 0; return !m ? w : (w.slice(k).trim()[0] === '(' ? m[0] : w.slice(0, k)) + QalcCore.tree.UNREAD + (w.slice(k).trim()[0] === '(' ? '' : w.slice(k)); };
  // (what an English word takes is the whole value beside it, or the text is not read: 2π squared was 2 × π², 2 to the power of 10^-3 (2^10)^-3, 9% percent a remainder. 5 km squared and 3^2 factorial are read)
  function partOnly(w) {
    const word = /^([^]*?)\b(percent|per ?cent|degrees?|squared|cubed|factorial|raised to|to the (?:power|\p{L}+|\d+\p{L}*))\b(?![⁰¹²³⁴-⁹⁻^\d]* ?\()/iu;
    for (let rest = w, m; (m = word.exec(rest)); rest = rest.slice(m[0].length)) {
      const v = m[1].split(/(?:^| )[-+−×÷*=] ?|[,;]|\b(?:of|(?!(?:thousand|million|billion|ans)\b)[a-z]{3,})\b/i).pop().trim(), kind = m[2].toLowerCase(); if (QalcCore.symbols.own(m[2])) continue; // (AN-1)
      if (/\d ?(?:π|pi\b|e\b)|[\dπ)]\(|\)\d|\^.*(?:thousand|million|billion)|±/.test(v)) return true;
      if (/^per ?cent$|^degree/.test(kind) && /[%‰]/.test(v)) return true;
      if (/^(?:raised|to) /.test(kind) && /\dx$/.test(v)) return true;
      if (kind === 'per cent' && !/^(?:\d[\d.,\s]*|\([^()]*\)|ans|#\d+)?$/.test(v)) return true;
      if (kind === 'factorial' && (/\dx$|thousand|million|billion/i.test(v) || !/^(?:[\p{L}\d.,\s#]*(?:(?:\^\d+|[²³])$)?|\([^()]*\))$/u.test(v))) return true;
    }
    // (7 divided by 1/2/4, by 10^3/4, by 3/4°, over √3/4: more is typed on to it than one 3/4, and it would be by its first part)
    if (/\b(?:divided by|over) (?!\d[\d.]*\/\d[\d.]*(?:$|[\s)\],;]))\S*\/\d/i.test(w)) return true;
    return /\b(?:raised to|to the)(?: power)?(?: of)? ?[-−]?(?:\d[\d.,\s/]*|\([^()]*\)|ans|#\d+) ?[%‰°!²³⁻^(π½±]/i.test(w) || /(?:[^\s(+−×÷*/^=,;-]\s+times\b|\badd\b(?=.*\band\b)).*(?:±|(?<![^\W\d]\([^()]*)\)\()/i.test(w) || /\^\S+ (?:thousand|million|billion) \d/i.test(w);
  }
  // (no reader has the text, and the engine would leave a word out or take it for another: |7| factorial was 7, 5 EUR per cent per a cent, 20% da 1:30 of decares, 3/4% acres a remainder)
  function leftOver(w, names) {
    const m = /(?<=[^\s(+−×÷*/^=,;-]\s*)\b(factorial|cube|per cent)(?=\s*(?:$|[-+−×÷*/=,)]|of\b))/i.exec(w) || /\b(factorial) of\b/i.exec(w) || /% ?(da) /.exec(w) || /(?:[\d.,][/:]\d+ ?%|[€$£¥][\d.,]+\/\d+) ?(?!(?:and|per|minus|plus|times|von|dari)\b)(\p{L}{3,})/u.exec(w);
    return !!m && !(names || []).includes(m[1]); // (5 + cube −3, factorial −0.5 and times(5)(2) are functions)
  }
  // ((2.3.2, ER-13) 3 +/- 1, 3 plus or minus 1: a ± that was typed, in other signs or in words; it was taken for the page's own, and there was no answer, for no digit of 3 was sure)
  /** @param {string} t @param {string} sent @returns {string} */
  normalizeExpr.withPM = (t, sent) => (sent.includes('±') && !t.includes('±') ? normalizeExpr(t) : t);
  function normalizeField() {
    const v = exprEl.value, n = normalizeJa(v);
    if (n === v) return;
    const a = exprEl.selectionStart, b = exprEl.selectionEnd;
    exprEl.value = n;
    exprEl.setSelectionRange(normalizeJa(v.slice(0, a)).length, normalizeJa(v.slice(0, b)).length); // (𝑥 is two characters, x one)
  }
  exprEl.addEventListener('compositionend', () => { normalizeField(); exprChanged(true); });

  // ======================================================= live preview
  let previewBusy = false, previewAgain = false, previewTimer = null, engineReady = false;
  // the expression being typed survives closing the app or the page being reloaded
  const draftNow = () => { if (!mlOn() || !ML.bad) { store.persist('qalc.draft', kept ? '' : exprEl.value); store.persist('qalc.draftat', kept ? 0 : exprEl.selectionStart); store.persist('qalc.draftto', kept ? 0 : exprEl.selectionEnd); } }, saveDraft = debounce(draftNow, 500); // ((1.17.1) not a kept line; (2.2.1, RW-21) as typed, with its number format: 1.000 typed with "," as the decimal sign came back as 1,000)
  // typed: the change was typed with the phone's keyboard (names are then offered, see updateSuggest)
  // ((2.3.1, LG-1) the language is about to be another one, or was another one when the app was last open (from; 0580-boot.js, wordsMoved): the words of that one in what is kept as it was typed
  // (the notes and their tables, the formulas and ranges of the graphs, the boxes of the tools, the statistics, the draft) are written as signs, as the history keeps them (mitad de 9: (1/2)×9).
  // In the next language they were unknown, or something else without a word: 10 升 of a Chinese page is 10 L, of a Japanese one 18 L; 12 mil is 12000 in Spanish, 12 miles in Indonesian.
  // A text that reads the same without the words of the language (names, English, numbers) stays as it was typed)
  /** @param {string} [from] */
  QC.give.notes = (from) => {
    const W = QalcCore.localwords, table = (window.QCALC_WORDS || {})[from || LANG];
    if (!W || !table) return;
    const as = (t, f) => { W.useWords(t); try { return f(); } finally { W.useWords((window.QCALC_WORDS || {})[LANG]); } };
    const inSigns = (text, names) => {
      const t = String(text || ''), m = QalcCore.names.noteLine(t), body = m ? m.body : t, read = () => normalizeExpr.typed(body, false, names || []);
      try { if (!body.trim() || as(table, () => formatProblem((QalcCore.names.namesAsRows(body, names || []) || { text: body }).text))) return text; const e = as(table, read); return !e || e === as(null, read) || e.includes(QalcCore.tree.UNREAD) ? text : t.slice(0, t.length - body.length) + toDisplay(e); } catch (x) { return text; }
    };
    const memo = (o) => {
      const lines = Array.isArray(o.lines) ? o.lines : [], names = lines.flatMap((l) => { const m = QalcCore.names.noteLine(String(l || '')); return m ? [m.name] : []; });
      const c = Object.assign({}, o, Array.isArray(o.lines) ? { lines: lines.map((l) => inSigns(l, names)) } : {}), T = o.table;
      if (T && Array.isArray(T.cols) && Array.isArray(T.rows)) { const N = T.cols.map((x) => String(x.n)); c.table = Object.assign({}, T, { cols: T.cols.map((x) => Object.assign({}, x, { f: x.f ? inSigns(x.f, N) : x.f })), rows: T.rows.map((r) => (Array.isArray(r) ? r.map((v) => inSigns(v, N)) : r)) }); }
      return c;
    };
    // (every formula of a box is a line; what has no number, no answer before and no unknown is a choice of the tool, or a name)
    const box = (x) => String(x).split('\n').map((l) => (QalcCore.names.hasValue(l) ? inSigns(l) : l)).join('\n');
    const deep = (v) => (typeof v === 'string' ? box(v) : Array.isArray(v) ? v.map(deep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : v);
    const keeps = store.saved, one = { nf: 'x', toEngine: (t) => t, toShown: (t) => t }, all = { nf: 'y', toEngine: (t) => t, toShown: box };
    let here = []; try { here = Object.keys(localStorage); } catch (x) { }
    for (const k of new Set(keeps.keys().concat(here))) {
      const e = keeps.entry(k), v = k !== 'qalc.history' && e && (e.kind === 'expr' || e.kind === 'table') ? store.kept(k, null) : null;
      if (!v) continue;
      const n = k === 'qalc.notes' ? (Array.isArray(v.memos) ? Object.assign({}, v, { memos: v.memos.map(memo) }) : v) : e.own ? deep(v) : keeps.decode(k, keeps.encode(k, v, one), all);
      if (JSON.stringify(n) === JSON.stringify(v)) continue;
      // (a box of a tool keeps beside it what was typed in another number format: that is not what is there now)
      if (e.own && n.src) for (const b of Object.keys(n.src)) if (n[b] !== v[b]) delete n.src[b];
      store.persist(k, n);
      for (const h of store.formHooks) if (h.k === k) h.set(n);
      if (from && k === 'qalc.draft' && !kept && exprEl.value === v) { exprEl.value = n; exprChanged(); }
    }
    if (!from) store.persist('qalc.wordslang', ''); // (done: nothing is left for the next start)
  };
  // ((2.0.0, the review of 12-07 14:46, 9) while the next expression is typed, the row of the next steps under the last answer is put away,
  // so that the history shows more; it is back when the field is emptied, and right after = it stays (the field holds the line kept)
  function syncTyping() { document.body.classList.toggle('typing-next', !kept && !!exprEl.value.trim()); }
  // ((2.3.1, PM-2) a ± that is typed and looks as the page's own, 1.23456789012345±5E-15, is remembered as the user's: it was dropped, as those of the values the page puts in are. What is
  // typed comes a key at a time, or is pasted; a value the page puts in, or a line taken up again, comes whole)
  QalcCore.engine.widthsKept(store.get('qalc.widths', []));
  const typedWas = { field: '', line: '' }; // what stood in the field, and in the line, before the last change
  const widthsNow = (now, was) => { const l = now.includes('±') ? QalcCore.engine.widthsTyped(toInternal(now), toInternal(was)) : null; if (l) store.persist('qalc.widths', l); };
  document.addEventListener('focusin', (e) => { const f = /** @type {HTMLInputElement} */ (e.target); if (f !== exprEl && typeof f.value === 'string') typedWas.field = f.value; });
  document.addEventListener('input', (e) => { const f = /** @type {HTMLInputElement} */ (e.target); if (f !== exprEl && typeof f.value === 'string' && f.value.length < 5000) { widthsNow(f.value, typedWas.field); typedWas.field = f.value; } }, true);
  function exprChanged(typed) { QC.wide.close(); // ((2.4.0, K-4) something was put into the field: the calculator is back before it is drawn)
    { const now = exprEl.value, was = typedWas.line; typedWas.line = now; if ((typed === true && !ML.sync) || Math.abs(now.length - was.length) < 4) widthsNow(now, was); }
    if (ML.el && !ML.sync) mlFromField(); // ((2.1.0, feature/mathlive) the math-field follows the field when the page changed it
    syncTyping();
    pruneTapMarks(); // (1.16.0, fix/hist-tap)
    wholeBtn.hidden = !exprEl.value.trim(); // (1.16.2, W)
    if (fromBand && (!exprEl.value.trim() || history.indexOf(fromBand.h) < 0)) hideFromBand(); // (1.16.2, M1)
    QC.steps.note();
    // ((2.3.2, fix/gone-232) kept before it is drawn: a page gone while it draws left what had been there half a second before. Not when it is emptied (=: the line is kept first), nor a very long one)
    QC.now.touch();
    if (exprEl.value && exprEl.value.length <= 2000 && !kept) draftNow(); else saveDraft();
    autosize();
    updateSuggest(typed === true);
    updateMathView();
    updateNextBox();
    plotBtnEl.hidden = !plottable(exprEl.value);
    clearTimeout(previewTimer);
    updateItBand(); // ((2.0.0) the signs of sets or of logic)
    if (!exprEl.value.trim() || !S.preview) { showPreview(null); return; }
    if (histEdit) syncLiveRow();
    previewTimer = setTimeout(runPreview, 160);
  }
  // "5 km to" while the unit is still to be typed or chosen: what is before the "to" is calculated
  // (the engine would read a "to" at the end as units, t·o: "255 to" gave "255 B·t")
  function withoutOpenTo(expr) { return /\sto$/.test(expr) && QalcCore.tree.wordForName(expr) ? expr : expr.replace(/\s+(?:to|→|->)$/i, ''); } // (a variable to of an earlier version: said, not cut off, NG-357)
  function asRead(raw) { return withoutOpenTo(normalizeExpr(raw)); }
  // ((2.5.0) f(x) = x² + 1 as f(x) := x² + 1, where f is no name of the user's yet: a preview tells of a definition, not of f, an unknown word)
  // (k = 5 m to cm: the value that k gets. The preview said that cm is another quantity than a number)
  asRead.defining = /** @param {string} raw @returns {string} */ (raw) => { const d = QalcCore.vars.functionLine(raw), v = d ? '' : QalcCore.asks.definedAs(raw); return d && (!d.known || d.constant) ? d.text : / (?:to|→|->) \S/.test(v) ? v : raw; };
  // ((2.6.0, the 4th of ChatGPT's refactorings of 12-30) what the line is, and what is done with the field, apart: QalcCore.vars.functionLine says what a line f(x) = … is, asked once for a =; asRead.meant gives the line
  // that is worked out for it: as with :=, or as it was typed (with an f there already it is asked: solved for x, or f given again); '': neither, or typed on meanwhile. Only asRead.given writes the field
  asRead.meant = /** @param {{ text: string, name: string, known: boolean }} f @param {string} raw @param {boolean} typed @returns {Promise<string>} */ async (f, raw, typed) => {
    if (f.known && !typed) return raw;
    const k = !f.known ? 'define' : await sheet(trf('t.is-already-defined-what-is.65d940', '“{0}” is already defined. What is this line?', '{0} はもう定義してあります。この行はどちらですか？', f.name + '()'), [['solve', tr('t.an-equation-to-solve.2a5143', 'An equation to solve', '方程式として解く')], ['define', trf('t.a-new-definition-of.d1a1ac', 'A new definition of {0}', '{0} を定義し直す', f.name + '()')]]);
    if (typed && exprEl.value.trim() !== raw) return '';
    return k === 'define' ? f.text : k ? raw : '';
  };
  // ((2.6.0, FD-E1) when the definition is made, and only then: written before the engine's answer, f(x) = x + k and f(x) = x + #7, both refused, were f(x) := … in the field, and a line of the history that was changed to one was dropped as typed in again)
  asRead.given = (/** @type {string} */ t) => { exprEl.value = t; exprEl.setSelectionRange(t.length, t.length); if (ML.el) mlFromField(); };
  // ((2.6.0) f(x) = 5 and no f yet: it could be an equation as well, so how it was read stays under the answer as long as the line does
  asRead.said = (/** @type {{ text: string }} */ f) => { const d = QalcCore.names.defines(f.text); if (!d) return; if (msgEl.childNodes.length) msgEl.append(' '); else msgEl.className = 'msg note'; msgEl.append(trf('t.read-as-a-definition-not-as.83c119', 'Read as a definition, not as an equation: {0} is always {1}', '関数の定義として読みました。{0} はいつも {1} です', d.name + '(' + d.args + ')', clip(d.body.trim(), 40))); };
  // ((2.3.2, LO-1) = pressed on 9 square root, 100 log, 30 sin(: what the function at the end is missing, with how it is written when it is of the one value before it
  asRead.left = /** @param {string} raw @returns {string} */ (raw) => {
    const l = QalcCore.tree.leftName(asRead(raw));
    return !l ? '' : l.way ? trf('t.the-value-goes-after-type.58d003', 'The value goes after “{0}”: type {1}', '「{0}」の値は後ろに書きます。{1} と入れてください', l.name, toDisplay(l.way))
      : trf('t.a-value-is-missing-at.df56d7', 'A value is missing at “{0}”', '「{0}」の部分に、数か式が足りません', toDisplay(l.cut));
  };
  // ((2.2.1, the reviewer 12-23 04:04) what the tree does not read, by decision (QalcCore.tree, 'refused'): 2 0xF, 0xG, 10%%, |[3, 4]|, … to expand)
  function treeProblem(raw, sent, typed) { // (sent: already in the engine's form; typed: what it was made from)
    const t = sent ? raw : asRead(raw);
    if (t.indexOf('□') >= 0) return ''; // (the boxes still to fill in are said by the field)
    const n = QalcCore.tree.parse(t);
    const one = n.k !== 'refused' && /integrate|∫/.test(t) ? QalcCore.asks.oneLimit(t) : null; // (integrate(x^2, 0): the 0 was left out)
    if (one) return trf('t.can-be-read-in-two-ways-type.20e265', '{0} can be read in two ways: type {1} or {2}', '{0} は読み方が 2 つあります。{1} か {2} と入れてください', ...one.map(toDisplay));
    if (n.k !== 'refused') return '';
    const [a, b, c] = [n.text, n.first, n.second].map((s) => toDisplay(s).replace(QalcCore.tree.UNREAD, ''));
    if (n.why === 'digits') return trf('t.a-space-between-digits-joins.8ade4c', 'A space between digits joins them: “{0}” would be {1}. Type {1} without the space, or {2} to multiply', '数字の間の空白はつなげて読まれます（「{0}」は {1}）。{1} と続けて書くか、掛け算は {2} と書いてください', a, b, c);
    if (n.why === 'bars') return trf('t.can-be-read-in-two-ways-type.20e265', '{0} can be read in two ways: type {1} or {2}', '{0} は読み方が 2 つあります。{1} か {2} と入れてください', a, b, c);
    // ((2.2.1, D-140) nothing goes to the engine as typed that the tree does not read: 7 ×× 3 was 343, max(5,) 5, -.π 0)
    if (n.why === 'name') return localMessage('"' + n.text + '" is a built-in name and cannot be used');
    // (dy/dx, d/dx with nothing after it: how a derivative is written, D-181)
    if (n.why === 'hole' && n.first) return trf('t.alone-is-not-a-value-write.7210c6', '{0} alone is not a value. Write the expression to differentiate: d/dx (x^2)', '{0} だけでは計算できません。微分する式も入力してください。例：d/dx (x^2)', a);
    if (n.why === 'hole') return trf('t.a-value-is-missing-at.df56d7', 'A value is missing at “{0}”', '「{0}」の部分に、数か式が足りません', /,/.test(String(typed || raw)) && !/;/.test(String(typed || raw)) ? a.replace(/;/g, ',') : a); // (the sign as it was typed: a decimal comma alone was said to be “;”, 2.4.0)
    if (n.why === 'unread') return trf('t.cannot-be-read-here-check.d4bce9', '“{0}” cannot be read here: check how it is written', '「{0}」の部分を読み取れません。書き方を確認してください', clip(a, 40));
    // (5 choose 2, 5 gn: a word that is no unit and no name is not worked out as a product of its letters, D-184)
    // ((2.3.2, SC-2) 15 l'heure, 15 all'ora: the word as it is typed, not « l », which is the litre)
    const whole = /^\p{L}{1,4}$/u.test(a) ? new RegExp("(?<!\\p{L})" + a + "['’]\\p{L}+", 'iu').exec(typed || raw) : null; // regex-ok: the word of a message
    if (n.why === 'word' && whole) return trf('t.is-not-a-known-unit-or-name.644b98', '“{0}” is not a known unit or name. Check the spelling', '「{0}」という単位や名前は見つかりません。つづりを確認してください', clip(whole[0], 40));
    if (n.why === 'word' && n.first) return trf('t.is-not-a-known-unit-or-name.372fb9', '“{0}” is not a known unit or name. Check the spelling, or type {1} for a product', '「{0}」という単位や名前は見つかりません。つづりを確認してください。掛け算なら {1} と書きます', a, b);
    if (n.why === 'word') return trf('t.is-not-a-known-unit-or-name.644b98', '“{0}” is not a known unit or name. Check the spelling', '「{0}」という単位や名前は見つかりません。つづりを確認してください', clip(a, 40));
    if (n.why === 'function') return trf('t.is-not-a-function-check-the.abf508', '"{0}" is not a function: check the spelling', '「{0}」という関数はありません。つづりを確認してください', clip(a, 40));
    if (n.why === 'inverse' && c) return trf('t.can-be-read-in-two-ways-type.ef17f0', '{0} can be read in two ways: type {1}, or {2} for the inverse function', '{0} は読み方が 2 つあります。逆数なら {1}、逆関数なら {2} と入れてください', a, b, c);
    if (n.why === 'inverse') return trf('t.can-be-read-in-two-ways-for.adfc34', '{0} can be read in two ways: for the reciprocal, type {1}', '{0} は読み方が 2 つあります。逆数なら {1} と入れてください', a, b);
    if (n.why === 'target') return trf('t.is-nothing-to-convert-to.28999d', '“{0}” is not something to convert to: after “to”, type a unit, or a form such as hex, fraction or factors', '「{0}」には変換できません。to の後ろには、単位か、hex・fraction・factors などの形を入れてください', a);
    const twice = /%\s*%/.exec(String(a)); // (50%%: which part of it, 2.4.0)
    if (twice) return trf('t.cannot-be-read-here-check.d4bce9', '“{0}” cannot be read here: check how it is written', '「{0}」の部分を読み取れません。書き方を確認してください', twice[0]);
    return trf('t.is-not-a-value.685ba9', '“{0}” is not a value', '「{0}」は値ではありません', a);
  }
  // is it an expression that more is coming to: 1.5 + 2.25 / (worked out up to there, the answer pale and no word of the sign; D-144), or 5 + ( with nothing yet?
  const isOpen = (raw) => { const t = asRead(raw), n = QalcCore.tree.parse(t); return QalcCore.tree.wordForName(t) ? false : n.k === 'refused' ? /^(?:hole|bars|word|function)$/.test(n.why) && !!n.open : n.k !== 'other' && !!n.cut; };
  // The expression in math notation above the input field (setting "Math notation"; mathview.js and
  // KaTeX): only when it shows more than the text does (fractions, powers, roots, integrals …).
  const mathEl = $('#mathview');
  function updateMathView() {
    const t = exprEl.value;
    let ok = false;
    // ((1.20.0) the natural display: the notation always (not only when it shows more than the text), with the caret of the field
    // and the box it is in)
    const nat = S.natural && !kept && !mlOn();
    if ((S.math_view || nat) && t.trim() && window.QMath && !mlOn()) {
      const src = nat ? naturalSource(t) : null;
      ok = src ? QMath.render(mathEl, src.text, { sel: src.sel }) : QMath.render(mathEl, normalizeExpr(t), { richOnly: true });
    }
    if (ok) commaMath(mathEl);
    if (ok && nat && exprEl.selectionStart < exprEl.selectionEnd && t.slice(exprEl.selectionStart, exprEl.selectionEnd) !== '□') for (const x of mathEl.querySelectorAll('[data-qi]')) x.classList.toggle('q-sel', Number(x.dataset.qi) >= exprEl.selectionStart && Number(x.dataset.qj) <= exprEl.selectionEnd); // num-ok: index ((2.6.0) what is chosen, seen in the notation too)
    mathEl.hidden = !ok;
    // (the notation big, as the display of a calculator; the field below it smaller, as the expression's reading)
    const entry = mathEl.closest('.entry'), natOn = ok && nat;
    // ((2.0.0, the review of 12-07 14:46, 10 and 11) the field under the notation only when it says something the notation does not (a
    // fraction, a power, a root drawn in two dimensions, a box □): else it is out of sight (still the field that takes the keys, its
    // caret drawn in the notation) and the answer comes right under the notation, the history taking the room
    const same = natOn && sameAsNotation(t);
    // (NG-654: the notation shows the caret and nothing is selected: on a low screen it is enough by itself; one wider than the screen, scrolled to its caret, only as the last step)
    if (entry) entry.classList.toggle('math-caret', natOn && !!mathEl.querySelector('.q-caret, .q-hole') && (exprEl.selectionStart === exprEl.selectionEnd || t.slice(exprEl.selectionStart, exprEl.selectionEnd) === '□'));
    if (entry) entry.classList.toggle('math-wide', natOn && mathEl.scrollWidth > mathEl.clientWidth + 2);
    if (entry && entry.classList.contains('nat-same') !== same) { entry.classList.toggle('nat-same', same); if (entry.classList.contains('natural') === natOn) autosize(); }
    if (entry && entry.classList.contains('natural') !== natOn) { entry.classList.toggle('natural', natOn); autosize(); }
    // ((2.1.0, feature/mathlive) and with the textbook input, whose math-field shows what is worked out (the field under it as text): the
    // engine's reading was a third form of it above the math-field; it stays for an expression the math-field cannot show)
    parsedEl.hidden = ok || (mlOn() && !ML.bad);
    // ((2.0.0, the review of 12-07 15:52, 16) the caret in sight: where it is drawn; else (a caret inside a name such as integrate, which
    // the notation does not split) at the part of the notation nearest to its place, or in proportion to it
    if (ok) { const c = nat && mathEl.querySelector('.q-caret, .q-hole'); if (c) revealIn(mathEl, c); else if (nat) revealAt(t); else mathEl.scrollLeft = mathEl.scrollWidth; }
    edgeFade(mathEl); // (1.16.2, S2: the start hidden: a soft left edge)
    mathMarks();
  }
  // (the notation says just what the field does: all of it in sight, no part drawn in two dimensions, the same signs and digits)
  function sameAsNotation(t) {
    const html = mathEl.querySelector('.katex-html'), a0 = exprEl.selectionStart, b0 = exprEl.selectionEnd;
    if ((a0 !== b0 && t.slice(a0, b0) !== '□') || !mathEl.querySelector('.q-caret, .q-hole')) return false; // (NG-645: a part selected is shown in the field only: Ctrl+A showed nothing, and the next key took all of it away; and a caret that the notation has no place for, after a space at the end: "ln ")
    // (a notation wider than its place shows only a part: the field, which wraps, shows all of it)
    if (mathEl.scrollWidth > mathEl.clientWidth + 2) return false;
    if (!html || html.querySelector('.mfrac, .sqrt, .msupsub, .op-symbol, .delimsizing, .accent, .overline, .underline, .mtable, svg, .q-hole')) return false;
    const a = squashExpr(html.textContent).replace(/[\u200b\u2061-\u2063]/g, ''), b = squashExpr(toDisplay(t));
    return !!a && a === b;
  }
  // ((2.0.0, the review of 12-07 14:46, 12) a notation wider than its place: "…" on the side that is cut, over the soft edge
  const mvMarks = [el('span', { class: 'mv-more mv-l', 'aria-hidden': 'true', text: '…', hidden: '' }), el('span', { class: 'mv-more mv-r', 'aria-hidden': 'true', text: '…', hidden: '' })];
  if (mathEl.parentNode) mathEl.parentNode.append(...mvMarks);
  function mathMarks() {
    const on = !mathEl.hidden && mathEl.isConnected, l = on && mathEl.classList.contains('cut-l'), r = on && mathEl.classList.contains('cut-r');
    mvMarks[0].hidden = !l; mvMarks[1].hidden = !r;
    if (!l && !r) return;
    const x = mathEl.offsetLeft, w = mathEl.offsetWidth, y = mathEl.offsetTop, h = mathEl.offsetHeight;
    for (const m of mvMarks) { m.style.top = y + 'px'; m.style.height = h + 'px'; }
    mvMarks[0].style.left = x + 'px';
    mvMarks[1].style.left = (x + w - mvMarks[1].offsetWidth) + 'px';
  }
  mathEl.addEventListener('scroll', () => { edgeFade(mathEl); mathMarks(); }, { passive: true });
  // ((LW-2) and when its place gets narrower or wider: 📈 comes in beside it a moment after the notation, and "…" stood over the button)
  if (window.ResizeObserver) new ResizeObserver(() => { edgeFade(mathEl); mathMarks(); }).observe(mathEl);
  onScreen(1, () => { if (!kept && !mathEl.hidden) updateMathView(); });
  // ((1.20.0) the text of the field in the engine's form, with the place of its caret (or of the □ selected) in that text: marks put
  // in at the caret before normalizeExpr, found and taken out after it; without the caret when the marks changed what it makes)
  function naturalSource(t) {
    const text = normalizeExpr(t), a = exprEl.selectionStart, b = exprEl.selectionEnd;
    if (a === null || a === undefined) return { text, sel: null };
    const marked = normalizeExpr(t.slice(0, a) + '\uE000' + t.slice(a, b) + (b > a ? '\uE001' : '') + t.slice(b));
    const i = marked.indexOf('\uE000'), j = marked.indexOf('\uE001');
    if (i < 0 || (b > a && j < i) || marked.replace(/[\uE000\uE001]/g, '') !== text) return { text, sel: null };
    return { text, sel: b > a ? [i, j - 1] : [i, i] };
  }
  function revealAt(t) {
    const a = exprEl.selectionStart, n = t.length;
    if (a === null || a === undefined || a >= n) { mathEl.scrollLeft = mathEl.scrollWidth; return; }
    if (mathEl.scrollWidth <= mathEl.clientWidth + 2) return;
    const i = normalizeExpr(t) === t ? a : Math.round(a * normalizeExpr(t).length / Math.max(1, n));
    let best = null, bd = Infinity;
    for (const e of mathEl.querySelectorAll('[data-qi]')) { const qi = Number(e.dataset.qi), qj = Number(e.dataset.qj); const d = i < qi ? qi - i : i > qj ? i - qj : 0; if (d < bd) { bd = d; best = e; } } // num-ok: index
    if (best) revealIn(mathEl, best);
    else mathEl.scrollLeft = Math.max(0, (mathEl.scrollWidth - mathEl.clientWidth) * a / n);
  }
  // (the caret or the selected box in sight, when the notation is wider than its place)
  function revealIn(box, el) {
    const r = el.getBoundingClientRect(), q = box.getBoundingClientRect();
    if (r.right > q.right - 12) box.scrollLeft += r.right - q.right + 24;
    else if (r.left < q.left + 12) box.scrollLeft -= q.left - r.left + 24;
  }
  // (and drawn again when the caret moves: a tap or a drag in the field, a keyboard's arrows)
  document.addEventListener('selectionchange', () => { if (S.natural && !kept && document.activeElement === exprEl) updateMathView(); });
  // ((1.20.0) a tap on the notation puts the caret there: before or after the operand nearest to the finger (its left or right half),
  // a box □ selected; when the field's text is not in the engine's form (normalizeExpr changes it), the places would differ: nothing)
  mathEl.addEventListener('click', (e) => {
    if (!S.natural || kept || mathEl.hidden || normalizeExpr(exprEl.value) !== exprEl.value) return;
    let best = null, bd = Infinity;
    for (const el of mathEl.querySelectorAll('[data-qi]')) {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const dx = e.clientX < r.left ? r.left - e.clientX : e.clientX > r.right ? e.clientX - r.right : 0;
      const dy = e.clientY < r.top ? r.top - e.clientY : e.clientY > r.bottom ? e.clientY - r.bottom : 0;
      const d = dx * dx + 4 * dy * dy;
      if (d < bd) { bd = d; best = { el, r }; }
    }
    if (!best) return;
    const i = Number(best.el.dataset.qi), j = Number(best.el.dataset.qj), v = exprEl.value; // num-ok: index
    if (!(i >= 0 && j <= v.length && i < j)) return;
    vibrate();
    if (v.slice(i, j) === '□') exprEl.setSelectionRange(i, j);
    else { const p = e.clientX < best.r.left + best.r.width / 2 ? i : j, on = e.clientX >= best.r.left - 3 && e.clientX <= best.r.right + 3, n = on ? QC.offers.chosen(v, p, exprEl.selectionStart, exprEl.selectionStart) : null; if (n) exprEl.setSelectionRange(n[0], n[1]); else exprEl.setSelectionRange(p, p); } // ((2.6.0, D-276) a finger on a number: all of it)
    focusExpr();
    updateMathView(); updateNextBox(); updateSuggest(false);
  });
  // ---- notes on input that the engine reads in another way than it was probably meant. The
  // engine gives no message of its own in these cases:
  //   1,000 + 500      a "," outside parentheses separates values (the result is [1  500])
  //   sni(30)          a name before "(" that is not a function is letters multiplied (s × n × i × 30)
  // a name before "(": true when it is a function (a function defined by the user is one: emptied when a definition changes)
  const callKind = Bridge.fresh.derivedCache('callKind', { defs: true });
  // ((2.2.1, S5) what is noted is said by the tree of the expression (QalcCore.asks.notices): sin 30 as sin(30), 5‼ as 5!!; not a text in quotes)
  // opts: the settings it is worked out with (a line of the history being edited or worked out again keeps its own angle unit)
  // (what is seen in the expression alone, without the engine: said under a line of the notes too, NG-756)
  Bridge.tooColdText = () => tr('t.there-is-no-temperature.a05f4f', 'There is no temperature below absolute zero (0 K)', '絶対零度（0 K）より低い温度はありません');
  Bridge.plainNotes = (/** @type {any} */ N) => {
    const notes = [];
    if ((N.list || N.apart) && !commaMode) {
      notes.push(N.apart ? trf('t.separates-values-is-of.805356', '"," separates values: here {0} is worked out from {1} values (the decimal point is ".")', '「,」は値の区切りなので、{0} は {1} 個の値で計算しました（小数点は「.」）', N.apart.name, N.apart.n)
        : N.thousands ? trf('t.the-in-separates-values-it.1b7c8d', 'The "," in {0} separates values; it does not group digits: type {1}', '「{0}」の「,」は桁区切りではなく、値の区切りとして扱われます。{1} と続けて入れてください',
        N.thousands, N.thousands.replace(/,/g, ''))
        : tr('t.separates-values-so-the.73086a', '"," separates values, so the result is a list of values (the decimal point is ".")', '「,」は値の区切りなので、結果は値の並びになります（小数点は「.」）'));
    }
    if (N.mixed) notes.push(trf('t.worked-out-as-a-whole-number.9f572c', 'Worked out as {0} (a whole number and a fraction: {1})', '{0} と読みました（帯分数は {1}）', N.mixed[0], N.mixed[1])); // ((2.3.1, D-197) 1\\frac12 of the textbook input, 0.5 with nothing said until then)
    if (N.cold) notes.push(Bridge.tooColdText()); // ((2.3.0, NG-755) −300 °C to K was −26.85 K with no word)
    return notes;
  };
  async function inputNotes(expr0, opts) {
    const N = QalcCore.asks.notices(Bridge.typedOf(expr0)); // (as typed: tr([1, 2]) and km(3) go to the engine as tr*([1, 2]) and km*(3))
    if (!N) return [];
    const notes = Bridge.plainNotes(N);
    // ((2.2.1, UF-b) a power after the name is not of it: foo²(3) and foo^2(3) are of foo; and x²(3) is x² · 3, it was refused as the function "x²")
    for (const [n, called] of N.calls) {
      if (GIAC_ONLY.indexOf(n) >= 0 && casOn()) { // ((2.1.0, feature/cas-giac) a function of Giac
        // ((2.2.1) not asked of Giac (giacRefused): the engine took its name for letters, and only "v" of eigenvalues was named)
        if (QalcCore.lex.giacRefused(expr0)) notes.push(Object.assign(new String(trf('t.could-not-calculate-check.6d054c', 'Could not calculate {0}: check what is in the brackets', '「{0}」を計算できませんでした。かっこの中を確認してください', n)), { unknownFn: n, split: true }));
        continue;
      }
      if (!callKind.has(n)) {
        let fn = false, known = true;
        try { fn = (await loadCatalog('functions')).some((it) => it.name === n); } catch (e) { known = false; }
        if (!fn && known) {
          // (other names of a function, such as asin for arcsin, are not in the list: the engine is
          // asked. Only a name that is not a function leaves the parentheses of "name()" empty.)
          const r = await Bridge.send('calc', { expr: Bridge.asIs(n + '()'), opts: engineOpts.shown(), timeout: 800 }); // shown-only: only whether there is a function of the name
          known = kindOf(r).kind !== 'absent';
          fn = known && !noted(r, 'unnamed');
        }
        // ((2.2.1, T6) only an answer is kept: the engine stopped or started again gives none, and nothing is said of the name this time.
        // Until then it was kept as a function until a definition was made, and foo(3) was worked out as letters multiplied without a word)
        if (!known) continue;
        callKind.set(n, fn); // await-ok: the engine answers in order: a definition made after this request empties callKind after this answer
      }
      // (1.16.0, G8: marked, so that = does not make a line of the letters multiplied: prime(10^15) = 0)
      // ((2.1.0, M03) "split": the name is not one unit or variable either (kg(3), pi(2) are), so the engine reads it as units and
      // letters multiplied, also without an error of its own: eigenvalues([[2,1],[1,2]]) = e × i grams × e × n attolitres …, foo(3) = 3 fB·B;
      // there is no answer then (undoneMessage))
      if (!callKind.get(n)) {
        let one = definedVars.has(n) || (!called && QalcCore.asks.unitWord(n)); // (hours (3), UN-1)
        if (!one) {
          try { if (!sugData) await loadSugData(); } catch (e) { }
          one = !sugData || sugData.byText.has(n) || sugData.names.has(n);
        }
        if (!called && (one || /^[xyzeiπ]+$/.test(n))) continue; // (km²(3) is km² · 3, xy²(3) is x · y² · 3)
        // ((2.2.1, SL-8, the owner's decision D-130) and tr(…): written for the trace of a matrix, it is a turn for the engine, [1 tr 2 tr …]: no answer)
        notes.push(Object.assign(new String(trf('t.is-not-a-function-check-the.abf508', '"{0}" is not a function: check the spelling', '「{0}」という関数はありません。つづりを確認してください', n)), { unknownFn: n, split: !one || n === 'tr' }));
      }
    }
    // ((2.2.1, G2 of handoff/growth-1221) a sine, cosine or tangent of an angle written as in degrees (30, 45, 90 …) with radians set:
    // one line that says so and how to have degrees. The engine answers it in radians without a word (sin(30) ≈ −0.988); an angle with a
    // unit (30°, 45 deg) or any other number is not noted
    if ((opts || engineOpts.shown()).angle === 'rad') { // ((2.2.1, fix/note-angle-221, NA-1) until then the unit of now: under a line in degrees too)
      // ((NA-a, the owner's decision of 12-22) a line with radians of its own while degrees are set: not "tap RAD", which is not at the top then)
      const da = N.angle;
      if (da) notes.push(engineOpts.shown().angle === 'rad' ? trf('t.angle-in-radians-is-not-for.376e9f', 'Angle in radians: {0} is not {1}°. For degrees, tap RAD at the top or type {1}°', '角度はラジアンです。{0} は {1}° ではありません。度にするには、上の RAD をタップするか {1}° と書いてください', ...da)
        : trf('t.angle-in-radians-is-not-for.b72cc4', 'Angle in radians: {0} is not {1}°. For degrees, type {1}°', '角度はラジアンです。{0} は {1}° ではありません。度にするには、{1}° と書いてください', ...da));
    }
    // ((2.3.1, S-29) the other way round, sin(π/6) with degrees set)
    if ((opts || engineOpts.shown()).angle === 'deg' && N.pi) notes.push(trf('t.angle-in-degrees-is-of.439665', 'Angle in degrees: {0} is for {1} degrees. For radians, type ({1}) rad', '角度は度です。{0} の {1} は、ラジアンではなく度として計算しました。ラジアンなら ({1}) rad と書いてください', ...N.pi));
    // (1.16.0, the review of 11-24, C2) a negative number to the power 1/odd: its principal value is complex ((−8)^(1/3) = 1 + 1.73…i);
    // the real root is cbrt or root
    const neg = N.root;
    if (neg) notes.push(neg[1] === '3' ? trf('t.this-is-the-principal-value.f7f522', 'This is the principal value (a complex number). The real cube root is cbrt(−{0}) (∛)', 'これは主値（複素数）です。実数の立方根は cbrt(−{0})（∛）で求められます', neg[0])
      : trf('t.this-is-the-principal-value.c936c2', 'This is the principal value (a complex number). The real root is root(−{0}, {1})', 'これは主値（複素数）です。実数の {1} 乗根は root(−{0}, {1}) で求められます', neg[0], neg[1]));
    // (1.16.0, the owner's note F2 of 11-24) "!!" is the double factorial and "!!!…" a multifactorial, not a factorial taken twice:
    // said, with how a factorial of a factorial is written
    const mf = N.many;
    if (mf) {
      const k = mf.op.length, n = /^\d+$/.test(mf.n) ? Number(mf.n) : null; // num-ok: count (said in the notice)
      if (k === 2) notes.push(n !== null ? trf('t.is-the-double-factorial-a.85c1cb', '{0}!! is the double factorial ({0} × {1} × … × {2}); a factorial of a factorial is written ({0}!)!', '{0}!! は二重階乗（{0} × {1} × … × {2}）です。階乗の階乗は ({0}!)! と書きます', n, Math.max(n - 2, 0), n % 2 ? 1 : 2)
        : tr('t.is-the-double-factorial.0dfdad', '!! is the double factorial (every second number); a factorial of a factorial is written (n!)!', '!! は二重階乗（1 つおきに掛けます）です。階乗の階乗は (n!)! と書きます'));
      else notes.push(n !== null ? trf('t.is-a-multifactorial-every-th.6fcc37', '{0}{1} is a multifactorial: every {2}th number multiplied ({0} × {3} × …)', '{0}{1} は {2} つおきに掛ける多重階乗（{0} × {3} × …）です', n, mf.op, k, Math.max(n - k, 0))
        : trf('t.is-a-multifactorial-every-th.35ac8f', '{0} is a multifactorial: every {1}th number multiplied', '{0} は {1} つおきに掛ける多重階乗です', mf.op, k));
    }
    // (C4) in the functions that take a variable, a single letter that the engine reads as a unit (a: are, m: metre …), a constant or a prefix, probably meant as
    // a letter: said, with what it was taken for ((2.2.1, fix/letter-notice-221) also in 2a x, ax, a(x + 1) and a²x, and in all those functions)
    for (const n of await Bridge.letterNotes([Bridge.typedOf(expr0)], '', true)) if (notes.length < 5) notes.push(n);
    return notes;
  }
  // the notes go with the messages of the engine, in front of them
  // done: after = (not while typing), or the text as it was typed
  async function withNotes(r, expr, opts, done) {
    if (!r || !r.ok || r.deferred) return r;
    let notes = [];
    try { notes = await inputNotes(expr, opts); if (done) notes = notes.concat(await Bridge.wordNotes(expr, typeof done === 'string' ? done : '')); } catch (e) { notes = []; } if (done) { const own = await Bridge.hides(r, expr); if (own) notes.push(own); } // (NG-104)
    if (notes.length) r.messages = notes.map((text) => Object.assign({ type: 'warning', text: String(text) }, text.unknownFn ? { unknownFn: text.unknownFn, split: !!text.split } : {})).concat(r.messages || []);
    // ((1.18.0, ④ Check with units) the engine leaves a sum of quantities that do not match as it is (1 m + 1 s): said, in front)
    if (r.mismatch && typeof r.mismatch === 'object') r.messages = [{ type: 'warning', text: mismatchNote(r.mismatch) }].concat(r.messages || []);
    r.srcExpr = expr;
    return r;
  }
  // ((1.16.3, W3) the same calculation as the preview under the field, for an expression typed elsewhere ("View whole"): what
  // it shows, { result } (the text of the answer) or { note, error }; h: the line it is the expression of (its #, its angle)
  async function previewFor(raw, h) {
    raw = asRead.defining(String(raw || '').trim());
    if (!raw) return {};
    if (!engineReady) return { note: tr('t.the-calculation-engine-is.1d94cc', 'The calculation engine is starting', '計算エンジンを準備中です') };
    const expr = asRead(raw);
    if (!expr) return {};
    const fp = formatProblem(raw), blank = QalcCore.tree.awaits(expr); // (sin(), gcd(12,): still being filled in, as runPreview)
    if (fp) return blank ? {} : { note: fp, error: true };
    if (expr.indexOf('□') >= 0) return { note: tr('t.fill-in-the-boxes.d376fb', 'Fill in the boxes □', '□ の欄を埋めてください'), error: true };
    const edH = h && history.indexOf(h) >= 0 ? h : null;
    const rx = editRefs(expr, edH);
    if (rx.error) return { note: rx.error, error: true };
    if (rx.own && (await rx.own()) !== null) return {}; // ((2.2.1, DL-b) an ans inside a word of the line edited: = works it out with that of the line
    const po = optsFor(rx.expr, edH ? lineOpts(edH) : undefined); // ((fix/cas-wrong, A11) the same settings for the exact form asked again
    const r = lossPreview(addNotes(await fixIntegral(plainerForms(settleUnc(await withNotes(await Bridge.send('calc', { expr: rx.expr, opts: po, auto: true, timeout: 1500, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT }), rx.expr, po), rx.expr, expr, rx.approx), rx.expr), rx.expr, po), rx.notes), rx.expr, po); // ((fix/interval-answer) as the preview under the field
    if (!edH) { const hint = casHint(rx.expr, r); if (hint) return { note: hint }; } // ((2.1.0, feature/cas-giac)
    const k = kindOf(r);
    if (k.kind === 'absent' && k.why === 'later') return { note: tr('t.press-to-run-it-definitions.b7ca43', 'Press = to run it (definitions are not previewed)', '＝ を押すと実行します（定義など）') };
    if (k.kind === 'absent' && k.why === 'late') return { note: '…' };
    const none = whyNone(r, r.srcExpr);
    if (none) return blank ? {} : { note: none, error: !(r.messages || []).some((m) => isNote(m, 'few')) };
    const warns = (r.messages || []).filter((m) => m.type === 'warning').slice(0, 2).map((m) => localMessage(m.text));
    return { result: QC.seen.reply(raw, r), note: warns.join(' ') };
  }
  // the answer of the engine for a preview (rx: the expression with its lines put in; expr: as typed; edH: the line being edited)
  async function previewAnswer(rx, expr, edH) {
    // (1.16.0, R3: the line being edited is previewed with the angle unit it keeps, as = works it out; until then the preview of
    // sin(30) worked out in degrees said ≈ −0.988 while the band said degrees)
    const po = optsFor(rx.expr, edH ? lineOpts(edH) : undefined); // ((fix/cas-wrong, A11) the same settings for the exact form asked again
    let r = addNotes(await fixIntegral(plainerForms(settleUnc(await withNotes(await Bridge.send('calc', { expr: rx.expr, opts: po, auto: true, timeout: 1500, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT }), rx.expr, po), rx.expr, expr, rx.approx), rx.expr), rx.expr, po), rx.notes); // (po: the notes in the line's own angle unit, NA)
    r = lossPreview(r, rx.expr, po); // ((2.1.0, fix/interval-answer) an answer whose digits are lost: not shown ("…"), = works it out again
    if (!edH) { const h = casHint(rx.expr, r); if (h) r = { ok: true, casHint: h }; } // ((2.1.0, feature/cas-giac)
    return r;
  }
  // ((2.2.1, fix/form-preview-221, FM-2) a form with #n in a box: read as the preview of the field reads it (the answer of that line put in),
  // into the form's nodes (res, msg). false: no #n in it (nothing is asked). Until then "#1 × x" went to the engine as it stands, where # starts
  // a comment, and the form said that integrate() has too few arguments, where "Calculate" gives the answer
  async function previewRefs(expr, nodes, live) {
    if (!QalcCore.lex.refsIn(expr).length) return false;
    const q = await previewFor(toDisplay(expr));
    if (!live()) return true;
    if (q.result) showResult(nodes.res, q.result); else nodes.res.textContent = '';
    nodes.msg.className = 'cf-msg' + (q.error ? ' error' : q.result ? ' warning' : '');
    nodes.msg.textContent = q.note || '';
    return true;
  }
  // ((2.3.1, EX-1) = is pressed: no preview of what was typed is still to come, neither one waiting for its 160 ms, nor one behind another, nor one behind the names. = says why it does not
  // work an expression out and is done at once; the preview after it took that away (6:2 and = within 160 ms: nothing was said at all)
  function stopPreview() { clearTimeout(previewTimer); previewAgain = false; previewGen.next(); }
  async function runPreview() {
    if (!engineReady) return;
    if (previewBusy) { previewAgain = true; return; }
    if (QC.names.now()) { const pg = previewGen.now(); QC.names.done().then(() => { if (!QC.turn.busy() && previewGen.current(pg)) runPreview(); }); return; } // ((T-24) the names are being listed: written with those of before it was another expression
    const raw = asRead.defining(exprEl.value.trim());
    // ((2.0.0, the review of 12-06, 4) sets and logic: by the tools of IT)
    if (raw && !histEdit && itKindOf(raw)) { itPreview(itKindOf(raw), raw); return; }
    const expr = raw && asRead(raw);
    if (!expr || /^[()[\]{}|\s]*$/.test(raw)) { showPreview(null); return; } // (a bracket alone: more is coming; = says that it is no value)
    const fp = formatProblem(raw);
    if (fp && (isOpen(raw) || QalcCore.tree.awaits(asRead(raw)))) { showPreview(null); return; } // (more is coming; D-195: gcd(12,), an argument still to be typed)
    if (fp) { showPreview(null); msgEl.textContent = fp; msgEl.className = 'msg error' + (QalcCore.symbols.stopSymbol(raw) ? ' has-sym' : ''); return; } // ((2.2.0) a reason of a symbol: whole)
    if (expr.indexOf('□') >= 0) { // a template with boxes still to fill in
      showPreview(null);
      msgEl.textContent = tr('t.fill-in-the-boxes-next-box.ad60c1', 'Fill in the boxes □ ("Next box ▶" goes to the next one)', '□ の欄を埋めてください（「次の欄 ▶」で次の欄へ）');
      return;
    }
    // (1.16.0, feature/hist-excel: "#12" as the answer of line 12; the line being edited sees only the lines above it)
    const edH = histEdit && history.indexOf(histEdit.h) >= 0 ? histEdit.h : null;
    const rx = editRefs(expr, edH);
    if (rx.error) { showPreview(null); msgEl.textContent = rx.error; msgEl.className = 'msg error'; return; }
    previewBusy = true;
    const cg = previewGen.next(), fg = exprEl.gen.now(); // ((fix/preview-after-eq) = pressed while this preview is worked out: its answer is not shown; (2.2.1, stage 2) the lanes of the preview and of the field
    // ((2.2.1, fix/busy-let-go-221, BL-01) an exception on the way (a request that could not be sent): no preview for this expression, and the mark
    // let go as after an answer. Until then it stayed, and no preview came until the app was started again
    let r = null;
    // (DL-b: an ans inside a word of the line edited: no preview, = works it out with that of the line)
    try { r = rx.own && (await rx.own()) !== null ? null : await previewAnswer(rx, expr, edH); } catch (e) { try { console.error('preview', e); } catch (e2) { /* (no console) */ } }
    finally { previewBusy = false; } // await-ok: the busy mark of this preview, let go when its answer is back (what is shown is checked on the next line)
    if (exprEl.gen.current(fg) && !committing && previewGen.current(cg) && edH === (histEdit ? histEdit.h : null)) showPreview(r);
    if (previewAgain) { previewAgain = false; runPreview(); }
  }
  // Result text as shown: dates without the quotes the engine puts around them, and digit groups.
  // With "Digit grouping" the engine separates the groups with narrow spaces (U+202F in numbers of
  // up to 20 characters, U+2009 in longer ones), in the decimals too, and puts U+202F between a
  // number and its unit. The groups before the decimal point are shown with commas (1,234,567);
  // the decimals and the space before a unit stay as they are (3.141 592 654, 12.345 km).
  // inDecimals: the text continues the decimals of a number (the end of a shortened preview).
  // said: with the or and and of the page's language (answerWords)
  function displayText(t, inDecimals, said) {
    if (!t) return '';
    if (said) return answerWords(displayText(t, inDecimals));
    // (1.12.0) the number format: the decimal sign and the separators first, then the digit groups
    t = answerDisplay(t);
    if (t.indexOf('\u202f') >= 0 || t.indexOf('\u2009') >= 0) {
      t = t.replace(commaMode ? /[\d\u202f\u2009,]+/g : /[\d\u202f\u2009.]+/g, (tok, at) => {
        if (inDecimals && at === 0) return tok;
        const dot = tok.indexOf(NF.dec);
        const int = dot < 0 ? tok : tok.slice(0, dot);
        return int.replace(/(\d)[\u202f\u2009](?=\d)/g, '$1' + NF.group) + (dot < 0 ? '' : tok.slice(dot));
      });
    }
    const d = /^"(\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?)?)"$/.exec(t);
    // an unknown typed as \t is 't' in the engine's text: shown as t
    return d ? d[1].replace('T', ' ') : t.replace(/'([\p{L}_][\p{L}\p{Nd}_]*)'/gu, '$1');
  }
  // A result as shown, without "= ". One that was too long has its beginning, "…" and its end.
  // ((2.3.0, NG-584) f(t) := t² answered "\x^2", the text the engine keeps of it: the definition as it was typed. h.result stays what the engine gave)
  function resultOf(h) { return (h.expr && QalcCore.asks.bodyShown(h.expr, h.result)) || h.result; }
  function shownText(h) {
    const own = resultOf(h), t = own === h.result ? displayText(own) : displayText(prettyExpr(own));
    if (typeof h.tail !== 'string' || !h.tail) return t;
    const head = t.replace(/…$/, '');
    return head + ' … ' + displayText(h.tail, /\.[\d\u202f\u2009]*$/.test(head));
  }
  function displayResult(h, said) {
    if (said && !h.tool) return answerWords(QC.seen.line(h));
    if (h.tool) return h.result; // ((2.0.0) a line of a tool: its answer as the tool wrote it)
    const t = shownText(h);
    if (h.cmp) return t;
    return (h.approx && t.indexOf('≈') < 0 ? '≈ ' : '= ') + t;
  }
  // (1.16.0, the review of 11-24, R8) an answer as it is copied: as shown, but without the groups of digits (24690, not 24,690,
  // which pasted back into QCalc is read as two values; a spreadsheet reads both)
  // ((2.3.1, CP-1) 1/7 ≈ 0.142857142857143, where the fraction is what was typed (D-196): copied as 0.142857142857143, a number that can be pasted, as until 2.3.0. A fraction worked out
  // (7/12 ≈ 0.583… of 1/3 + 1/4, 1/3 of 2/6) is copied with its decimal, as before
  function typedAgain(h) {
    const bare = (x) => String(x).replace(/[÷∕:]/g, '/').replace(/−/g, '-').replace(/[\s()]/g, '');
    const e = h.expr || h.typed; // (typed: of an answer that is no line yet)
    return !!e && !h.tool && !h.cmp && QalcCore.asks.endless(String(e)) && bare(QalcCore.answer.firstForm(String(h.result))) === bare(e);
  }
  function copyResultText(h) {
    const plain = (x) => displayText(String(x || '').replace(/(\d)[\u202f\u2009](?=\d)/g, '$1'));
    const t = plain(typedAgain(h) ? lastForm(String(h.result)) : QC.seen.own(h.tool ? '' : h.expr || h.typed, '= ' + resultOf(h)).slice(2)); // (2.5.0, K-5: as it is seen)
    return typeof h.tail === 'string' && h.tail ? t.replace(/…$/, '') + ' … ' + plain(h.tail) : t;
  }
  // ((1.22.0, the owner's choice of 12-05, 2) a line of the history as LaTeX: the expression and its answer made from the TeX that draws
  // the math notation (mathview.js), with = and ≈ as shown (= π² − 11/3 ≈ 6.2029: both), the number format of the screen (a decimal
  // comma as {,}) and the groups of digits as \, ; what the notation cannot read (a date, a text) as \text{…}. Free
  function latexOf(h) {
    if (!h || !window.QMath) return '';
    const fix = (t) => t.replace(/\{\\char"2C\}/g, '{,}');
    // ((2.0.0, 0-C) <, > and | in a text are \textless{}, \textgreater{} and \textbar{}: in LaTeX's text mode they are other characters)
    const txt = (t) => '\\text{' + String(t).replace(/[\\{}_^#$%&~<>|]/g, (c) => ({ '\\': '\\textbackslash{}', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}', '<': '\\textless{}', '>': '\\textgreater{}', '|': '\\textbar{}' }[c] || '\\' + c)) + '}';
    const one = (t) => { const r = QMath.toTeX(t, { nf: NF }); return r ? fix(r.tex) : null; };
    // ((2.0.0, 0-C) "#12" of the expression: the value of line 12 (its exact form), or its expression when the value cannot be put in; the
    // LaTeX is read without the history)
    const ex0 = replaceRefs(String(h.expr), (all, k) => {
      const l = k === '?' ? null : history.find((x) => x && x.n === Number(k)), v = l ? insertText(l) : null;
      return v && v.length <= 300 ? v : l && l.expr.length <= 300 ? '(' + l.expr + ')' : all;
    });
    const disp = toDisplay(ex0), src0 = normalizeExpr(disp);
    // (an expression with units and no function: the numbers and \mathrm{units}, "to" as an arrow; otherwise the TeX of the notation)
    const e = (hasUnits(disp) && !/[\p{L}_]\s*\(/u.test(src0) && unitsTeX(src0, one)) || one(src0) || txt(disp);
    const shown = displayResult(h);
    if (h.cmp) return e + ' \\;\\rightarrow\\; ' + txt(shown);
    // (an answer drawn in math notation, or a number: its TeX; with units: the numbers and \mathrm{units}; else text, as shown)
    const lines = resultLines(shown).map((l) => {
      const m = /^\s*([=≈])\s*/.exec(l), lead = m ? (m[1] === '=' ? '= ' : '\\approx ') : '', body = m ? l.slice(m[0].length) : l;
      const src = mathSource(groupText(body));
      const parts = splitMatrices(body), mat = parts.length === 1 && typeof parts[0] !== 'string' ? parts[0] : null;
      // ((2.0.0, 0-C) an answer with functions ((√(π) × erf(1)) / 2): the TeX of the notation (\operatorname{erf}), not a text)
      const fnBody = /[\p{L}_][\p{L}\p{N}_]*\s*\(/u.test(body) && !/["\[\]…|]/.test(body) && !hasUnits(body) && body.length <= 400
        && (body.match(/[\p{L}_][\p{L}\p{N}_]*(?!\s*\()(?![\p{L}\p{N}_])/gu) || []).every((w) => Array.from(w).length === 1 || isMathWord(w) || w === 'pi');
      const t = mat ? '\\begin{bmatrix}' + mat.rows.map((r) => r.map((x) => one(mathSource(groupText(x))) || txt(x)).join(' & ')).join(' \\\\ ') + '\\end{bmatrix}'
        : mathResult(body) || fnBody || /^[−-]?\d[\d\u202f\u2009.]*(?:E[−-]?\d+)?$/.test(src) ? one(src) : hasUnits(body) ? unitsTeX(src, one) : null;
      return lead + (t || txt(body));
    });
    return e + ' ' + lines.join(' ');
  }
  // (an answer with units in the engine's form (5000 m, 9.8 m/s², 3 ft + 2 in, 25 °C) as LaTeX; null when something in it is not read)
  const SUP_TO_DIGIT = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  const UNIT_SIGNS = { '−': ' - ', '-': ' - ', '+': ' + ', '/': '/', '·': '\\cdot ', '×': '\\times ', '*': '\\cdot ', '(': '(', ')': ')', '°': '^{\\circ}', '%': '\\%', '$': '\\$', '€': '\\text{€}', '£': '\\pounds ', '¥': '\\text{¥}', '₩': '\\text{₩}' };
  function unitsTeX(src, one) {
    const conv = String(src).split(/\s+(?:to|→)\s+/);
    if (conv.length > 2) return null;
    const outs = [];
    for (const part of conv) {
      let out = '';
      for (const m of part.matchAll(/([−-]?\d[\d\u202f\u2009.]*(?:E[−-]?\d+)?)|([\p{L}µΩ_]+)|([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)|\^\(?([−-]?\d+)\)?|(\s+)|([−\-+/·×*()°%$€£¥₩])|(.)/gu)) {
        if (m[1]) { const r = one(m[1]); if (!r) return null; out += r; }
        else if (m[2]) out += '\\mathrm{' + m[2].replace(/µ/g, '\\mu ').replace(/Ω/g, '\\Omega ') + '}';
        else if (m[3]) out += '^{' + Array.from(m[3]).map((c) => SUP_TO_DIGIT[c]).join('') + '}';
        else if (m[4]) out += '^{' + m[4].replace('−', '-') + '}';
        else if (m[5]) out += '\\,';
        else if (m[6]) out += UNIT_SIGNS[m[6]];
        else return null;
      }
      outs.push(out.replace(/(?<![{^])(?:\\,)?\s*([+-])\s*(?:\\,)?(?=\S)/g, (x, op, i) => (i === 0 ? x : ' ' + op + ' '))
        .replace(/(?:\\,)?\s*(\\cdot|\\times)\s*(?:\\,)?/g, ' $1 ').replace(/\s+/g, ' ').trim());
    }
    return outs.join(' \\;\\rightarrow\\; ');
  }

  // a text as shown without the groups of digits (1,234,567.5 → 1234567.5; 1.234,5 → 1234,5), for the results that are copied
  function ungroupText(t) {
    let x = String(t || '').replace(/(\d)[\u202f\u2009\u00a0](?=\d)/g, '$1');
    const g = NF.group === '.' ? '\\.' : NF.group === ',' ? ',' : NF.group === ' ' ? ' ' : null;
    if (g) x = x.replace(new RegExp('(\\d)' + g + '(?=\\d{3}(?!\\d))', 'g'), '$1');
    return x;
  }
  function copyDisplayResult(h) {
    const t = copyResultText(h);
    return h.cmp ? t : ((h.approx || typedAgain(h)) && t.indexOf('≈') < 0 ? '≈ ' : '= ') + t;
  }
  function resultText(r) {
    if (!r || !r.result) return '';
    return displayResult({ result: r.result, tail: r.tail, approx: r.approx, cmp: r.comparison });
  }
  // ---- matrices in results
  // The engine prints a matrix on one line, "[1  2; 3  4]": rows separated by "; " and the elements
  // of a row by two spaces (an element that is more than a number or a name is in parentheses).
  // In the history and in the preview a matrix with two or more rows is drawn as a grid. Only
  // the display changes: copying and inserting a result use its text.
  // Returns the text cut into strings and { rows: [[element, …], …], text } objects.
  // (a grid for up to 30 × 30 elements, the largest matrix of the matrix form)
  function splitMatrices(text) {
    if (text.length > 20000 || text.indexOf('[') < 0 || text.indexOf(';') < 0) return [text];
    const parts = [], n = text.length;
    let from = 0, i = 0, tries = 0;
    while (i < n) {
      const c = text[i];
      if (c === '"') { const q = text.indexOf('"', i + 1); if (q < 0) break; i = q + 1; continue; }
      if (c !== '[' || ++tries > 200) { i++; continue; }
      const rows = [];
      let row = [], cell = '', depth = 0, j = i + 1, closed = false;
      for (; j < n; j++) {
        const d = text[j];
        if (d === '"') { const q = text.indexOf('"', j + 1); if (q < 0) break; cell += text.slice(j, q + 1); j = q; continue; }
        if (d === '(' || d === '[') depth++;
        else if (d === ')' || d === ']') {
          if (depth === 0) { closed = d === ']'; break; }
          depth--;
        } else if (depth === 0 && d === ';') {
          row.push(cell); rows.push(row); row = []; cell = '';
          if (text[j + 1] === ' ') j++;
          continue;
        } else if (depth === 0 && d === ' ' && text[j + 1] === ' ') {
          row.push(cell); cell = ''; j++;
          continue;
        }
        cell += d;
      }
      row.push(cell); rows.push(row);
      const cols = rows[0].length;
      if (closed && rows.length >= 2 && rows.length * cols <= 900 && rows.every((r) => r.length === cols && r.every((x) => x.trim() !== ''))) {
        if (i > from) parts.push(text.slice(from, i));
        parts.push({ rows: rows.map((r) => r.map((x) => x.trim())), text: text.slice(i, j + 1) });
        i = from = j + 1;
      } else {
        i++;
      }
    }
    if (from < n) parts.push(text.slice(from));
    return parts;
  }
  // (1.15.0) How a result is shown (the owner's wishes of 11-23 07:21):
  //   - an exact result with its approximation: "= exact" on one line and "≈ approximation" on the next, both on the right
  //     (the line of ≈ a little smaller); one of them alone: one line
  //   - the digits in math notation as in plain text: the same letters, and the groups of digits with narrow spaces
  //     (mathview.js; 0.583 · 333 before)
  //   - no ending zeros in an approximation (√2 ≈ 1.414 213 562 373 1, not …3 10)
  //   - 2.6525E32 as 2.6525 × 10³² (a screen reader says "10 to the power of 32"); copying and inserting keep the
  //     engine's text, which it reads again
  //   - a result with units on one line (m/s, not a stacked fraction)
  //   - a line too wide for its place gets smaller letters, down to 80 % (of the size set and the phone's), and only
  //     then breaks, only between groups of digits, after the sign between them ("1,569,275," and then "433,…"; after a
  //     narrow space in the decimals); never after "=" or "≈" and never inside a group (fitLines, after drawing)
  const SUP_DIGITS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻', '+': '⁺' };
  const supText = (s) => Array.from(String(s)).map((c) => SUP_DIGITS[c] || c).join('');
  // the places of " ≈ " outside brackets and quotes
  function topApprox(text) {
    const at = [];
    let depth = 0, q = '';
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === q) q = ''; continue; }
      if (c === '"') { q = c; continue; }
      if ('([{'.indexOf(c) >= 0) depth++;
      else if (')]}'.indexOf(c) >= 0) depth = Math.max(0, depth - 1);
      else if (c === '≈' && depth === 0 && text[i - 1] === ' ' && text[i + 1] === ' ') at.push(i);
    }
    return at;
  }
  // ((2.3.1, the owner's list of 12-26) "x = 3 or x = 2": the engine's or and and in the language of the page, where an answer is seen or heard. What is kept, copied
  // and written to a file has the engine's words, which QCalc reads in every language ("o" typed is a unit or a letter): back takes the page's away again
  /** @param {string} t @param {boolean} [back] @returns {string} */
  function answerWords(t, back) {
    if (t.length > 20000 || t.includes('"')) return t;
    const or = trf('t.or.d96658', '{0} or {1}', '{0} または {1}', '', ''), and = ' ' + AND_WORD() + ' '; // (Spanish: ∧, its y is a letter of the answer)
    const put = (/** @type {string} */ x, /** @type {string} */ from, /** @type {string} */ to) => x.split(from).join(to);
    return back ? put(put(t, or, ' or '), and, ' and ') : put(put(t, ' or ', or), ' and ', and);
  }
  // ((2.3.1, D-228, the owner's choice of 12-28) the answer of an equation, = [3  2] of solve(x² − 5x + 6 = 0), as it is seen and heard: x = 3, x = 2 (core/src/asks.ts, solutions). What is
  // kept, copied, written to a file and used by #n and ans is the engine's answer as before. expr: as it is shown; own: text as displayResult or resultText writes it)
  const LIST_SEP = () => (JA ? '、' : commaMode ? '; ' : ', ');
  const solved = /** @param {string} expr @param {string} own @returns {string} */ (expr, own) => { const l = QalcCore.asks.solutions(String(expr || ''), asRead, own); return l ? l.join(LIST_SEP()) : own; };
  // ((2.5.0, K-5) an answer that ends, of an expression with a decimal or %: its decimal alone, where it is seen and where it is copied (1980 + 8% = 2138.4). Its fraction is in "Details"; what is kept, #n and the files are as
  // before. Not where the fractions or "exact" were chosen in the settings)
  const plainDecimal = /** @param {string} expr @param {string} own @returns {string} */ (expr, own) => { const o = engineOpts.shown(); return expr && o.fraction === 'auto' && o.approx === 'auto' ? QalcCore.asks.decimalOnly(expr, own) : own; };
  // (value: of the preview, what x = 3 stands for: = 3, which Ctrl+C copies)
  const previewIs = { seen: '', value: '' };
  QC.seen = {
    own: plainDecimal,
    line: /** @param {any} h @returns {string} */ (h) => { const own = h.tool ? displayResult(h) : plainDecimal(h.expr, displayResult(h)); return h.tool || h.cmp ? own : solved(toDisplay(h.expr), own); }, reply: /** @param {string} expr @param {any} r @returns {string} */ (expr, r) => { const own = plainDecimal(asRead(expr), resultText(r)); return r.comparison ? own : solved(expr, own); },
    show: /** @param {string} text @param {string} value @param {any} [msgs] */ (text, value, msgs) => { showResult(previewEl, text, msgs); previewIs.seen = text === value ? '' : previewEl.textContent; previewIs.value = value; },
    value: () => { const t = previewEl.textContent || ''; return t && t === previewIs.seen ? previewIs.value : t; }
  };
  // "= exact ≈ approximation" (or "Volume V = exact ≈ approximation") → its two lines; anything else: one line
  function resultLines(text) {
    const at = topApprox(text);
    if (at.length !== 1 || / \|\| | or /.test(answerWords(text, true))) return [text];
    const a = text.slice(0, at[0]).trimEnd(), b = text.slice(at[0]);
    if (!/(^|\s)=\s/.test(a)) return [text];
    return [a, b];
  }
  // a result that has units: a number, a space and a letter (17 636 684 142.857 m/s, 5 km)
  const hasUnits = (t) => /\d[   ]+[\p{L}µΩ°℃℉$€£¥₩]/u.test(t);
  // the numbers of a line of plain text: digits with their groups and decimals, and an exponent
  // ((2.2.1, HX-1) a hexadecimal number first, whole: the E of 0x1E6 is a digit; it was written 0x1 × 10⁶)
  // ((2.3.1, BS-1) then one with letters among its digits, of base 12, 20 …, whole too: 12.429570A was written 12.42957A and 0.00…0A8A492372 0A8A492372, their zeros before the A
  // taken for ending ones; 1.85E37J in base 20 as 1.85 × 10³⁷J)
  const RES_NUM_RE = /0x[\dA-F]+(?:[.,][\dA-F]+)?|((?=[\d.,]*[A-Z])(?![\d.,]*E[−-]?\d+(?![\dA-Z]))\d[\dA-Z]*(?:[.,][\dA-Z]+)?)|\d(?:[\d  ,.]*\d)?(?:E[−-]?\d+)?/g;
  // a number without its ending zeros (an approximation): 1.414 213 562 373 10 → 1.414 213 562 373 1, 2.50 → 2.5, 3.0 → 3
  // (the exponent kept as it is: 1.606 938 044 258 99E60 stays …E60, not …E6)
  function noEndZeros(num) {
    const e = /E[−-]?\d+$/.exec(num), exp = e ? e[0] : '', mant = e ? num.slice(0, e.index) : num;
    const k = mant.indexOf(NF.dec);
    if (k < 0) return num;
    const f = QalcCore.numbers.cutZeros(mant.slice(k + 1), '0\u202f\u2009');
    return (f ? mant.slice(0, k + 1) + f : mant.slice(0, k)) + exp;
  }
  // a number as nodes: the groups with a place to break after the sign between them (",", "." or a narrow space: the
  // owner's choice of 11-23, a line may end with "," but not begin with it), and its
  // exponent as × 10 with the power raised (and said as words to a screen reader)
  function numberNodes(num) {
    const out = [];
    const m = /^(.*?)E([−-]?\d+)$/.exec(num), mant = m ? m[1] : num;
    const k = mant.indexOf(NF.dec);
    // (1.15.0, the triage of the full suite) without the groups of digits (Digit grouping off) a long number may still
    // break between groups of three, with nothing shown there (<wbr>): it was one line that scrolled sideways. Up to
    // 20000 characters, as groupText makes groups (a longer one stays one line that scrolls sideways, quick to show)
    const plain = mant.length > 20000 ? null : new RegExp('^([−-]?)(\\d+)(?:' + (NF.dec === '.' ? '\\.' : NF.dec) + '(\\d*))?(…?)$').exec(mant);
    if (plain && (plain[2].length + (plain[3] || '').length) > 12) {
      const ip = plain[2], fp = plain[3] || '', ch = [];
      for (let j = ip.length; j > 0; j -= 3) ch.unshift(ip.slice(Math.max(0, j - 3), j));
      ch[0] = plain[1] + ch[0];
      if (plain[3] !== undefined) {
        ch[ch.length - 1] += NF.dec;
        for (let j = 0; j < fp.length; j += 3) ch.push(fp.slice(j, j + 3));
      }
      ch[ch.length - 1] += plain[4];
      ch.forEach((c, i) => { if (i) out.push(el('wbr')); out.push(c); });
      if (m) {
        const p = m[2].replace('-', '−');
        out.push(el('span', { class: 'r-exp', 'aria-hidden': 'true', text: ' × 10' + supText(p) }));
        out.push(el('span', { class: 'sr-only', text: trf('t.times-10-to-the-power-of.d8e944', ' times 10 to the power of {0}', ' × 10 の {0} 乗', p) }));
      }
      return out;
    }
    let s = '';
    for (let i = 0; i < mant.length; i++) {
      const c = mant[i];
      const groupSign = (c === ' ' || c === ' ') || (c === NF.group && (k < 0 || i < k) && c !== NF.dec);
      if (!groupSign) { s += c; continue; }
      if (c === ' ' || c === ' ') { s += ' '; out.push(s, el('wbr')); s = ''; }
      else { out.push(s + c, el('wbr')); s = ''; }
    }
    out.push(s);
    if (m) {
      const p = m[2].replace('-', '−');
      out.push(el('span', { class: 'r-exp', 'aria-hidden': 'true', text: ' × 10' + supText(p) }));
      out.push(el('span', { class: 'sr-only', text: trf('t.times-10-to-the-power-of.d8e944', ' times 10 to the power of {0}', ' × 10 の {0} 乗', p) }));
    }
    return out;
  }
  // a line of plain text as nodes ("= " and "≈ " held to what follows)
  function plainInto(line, t, approx) {
    if (t.length > 2000) unkern(line, t); t = t.replace(/^([=≈]) /, '$1 ').replace(/ ([=≈]) /g, ' $1 ');
    let at = 0;
    for (const mm of t.matchAll(RES_NUM_RE)) {
      if (mm.index > at) line.append(t.slice(at, mm.index));
      // (not a part of a name or of a date such as 2026-11-23: only numbers that stand alone are changed)
      const before = t[mm.index - 1] || '';
      if (mm[0][1] === 'x' || mm[1]) { line.append(mm[0]); at = mm.index + mm[0].length; continue; }
      const num = /[\p{L}_]/u.test(before) ? mm[0] : (approx ? noEndZeros(mm[0]) : mm[0]);
      line.append(...numberNodes(num));
      at = mm.index + mm[0].length;
    }
    if (at < t.length) line.append(t.slice(at));
  }
  // (1.15.0) The groups of digits, made here when a result is shown (setting "Digit grouping", on by default): the engine
  // is always asked without them, so that the tools read its numbers as before (with the groups of the engine, the
  // shapes tool cut 33.510 321 638 into 33.51 321 638). A whole part or decimals of 5 digits or more in groups of 3, as
  // the engine wrote them: the whole part with the sign of the number format, the decimals with narrow spaces; not the
  // power after E, nor digits that belong to a name; only in base 10
  // (expr: an expression shown, 1.16.2 R3: "#12345" is a line, not a number)
  function groupText(t, expr) {
    if (!S.grouping || Number(S.base) !== 10 || !t || t.length > 20000) return t; // num-ok: count
    const re = new RegExp('\\d+(?:' + (NF.dec === '.' ? '\\.' : ',') + '\\d+)?', 'g');
    // (1.16.0, the review of 11-24, N1: an amount of money from 4 digits, ¥6,200 as ¥85,000 beside it in the notes)
    const minG = /[¥$€£₩₹]|(?:^|[\s\d])(?:JPY|USD|EUR|GBP|KRW|TWD|CNY|MXN|CHF|INR|CAD|AUD)\b/.test(t) ? 4 : 5;
    return t.replace(re, (num, at, all) => {
      const b = all[at - 1] || '';
      if (/[\p{L}_\d]/u.test(b) || (b === NF.dec || b === NF.group) || ((b === '-' || b === '−' || b === '+') && all[at - 2] === 'E') || (expr && b === '#') || /^(?!E[−-]?\d+(?![\dA-Z]))[A-Z]/.test(all.slice(at + num.length, at + num.length + 12))) return num; // (123456A in base 12)
      const k = num.indexOf(NF.dec), i = k < 0 ? num : num.slice(0, k), f = k < 0 ? '' : num.slice(k + 1);
      const gi = i.length >= minG ? i.replace(GROUP3_END, NF.group) : i;
      const gf = f.length >= 5 ? f.replace(/(\d{3})(?=\d)/g, '$1\u202f') : f;
      return k < 0 ? gi : gi + NF.dec + gf;
    });
  }
  // ((2.1.0, feature/math-display, the owner's choice of 12-13) the words a screen reader gets for a formula drawn as an answer
  // (QMath.speak), in the page's language: "1 over 2", "the square root of 2", "x squared", "the integral from 0 to 1 of …". KaTeX's
  // MathML, read until 2.1.0, gave "1 2", "2" and "x 2" for them, and is no longer made for the answers
  let mathWordsMade = null;
  function mathWords() {
    if (mathWordsMade) return mathWordsMade;
    const trW = (id, en, ja) => (...p) => trf(id, en, ja, ...p); // ((2.2.0, D-060【１】) a name of its own for the sentence IDs' tool
    const BIN = { '+': trW('t.plus.42b803', '{0} plus {1}', '{0} たす {1}'), '−': trW('t.minus.3667f7', '{0} minus {1}', '{0} ひく {1}'), '×': trW('t.times.833726', '{0} times {1}', '{0} かける {1}'),
      '÷': trW('t.divided-by.fc6a54', '{0} divided by {1}', '{0} わる {1}'), '±': trW('t.plus-or-minus.05252d', '{0} plus or minus {1}', '{0} プラスマイナス {1}'), mod: trW('t.modulo.471de7', '{0} modulo {1}', '{0} を {1} で割った余り'),
      and: trW('t.and.f4c667', '{0} and {1}', '{0} かつ {1}'), or: trW('t.or.d96658', '{0} or {1}', '{0} または {1}') };
    const REL = { '=': trW('t.equals.41ca52', '{0} equals {1}', '{0} イコール {1}'), '≠': trW('t.is-not-equal-to.36897b', '{0} is not equal to {1}', '{0} ノットイコール {1}'), '<': trW('t.is-less-than.c612a2', '{0} is less than {1}', '{0} は {1} より小さい'),
      '>': trW('t.is-greater-than.abb929', '{0} is greater than {1}', '{0} は {1} より大きい'), '≤': trW('t.is-less-than-or-equal-to.c9674b', '{0} is less than or equal to {1}', '{0} は {1} 以下'), '≥': trW('t.is-greater-than-or-equal-to.982129', '{0} is greater than or equal to {1}', '{0} は {1} 以上'),
      '≈': trW('t.is-approximately.63f981', '{0} is approximately {1}', '{0} ニアリーイコール {1}') };
    const POST = { '!': trW('t.factorial.8e621d', '{0} factorial', '{0} の階乗'), '%': trW('t.percent.14eff4', '{0} percent', '{0} パーセント'), '°': trW('t.degrees.fc71bb', '{0} degrees', '{0} 度'), '′': trW('t.prime.720d19', '{0} prime', '{0} プライム') };
    const FN = { sin: tr('t.sine.3ceffe', 'sine', 'サイン'), cos: tr('t.cosine.76b5d4', 'cosine', 'コサイン'), tan: tr('t.tangent.04a662', 'tangent', 'タンジェント'), sec: tr('t.secant.c364ba', 'secant', 'セカント'), csc: tr('t.cosecant.291161', 'cosecant', 'コセカント'), cot: tr('t.cotangent.92c39d', 'cotangent', 'コタンジェント'),
      sinh: tr('t.hyperbolic-sine.cec052', 'hyperbolic sine', 'ハイパボリックサイン'), cosh: tr('t.hyperbolic-cosine.e65697', 'hyperbolic cosine', 'ハイパボリックコサイン'), tanh: tr('t.hyperbolic-tangent.ce055a', 'hyperbolic tangent', 'ハイパボリックタンジェント'),
      asin: tr('t.arcsine.5ab687', 'arcsine', 'アークサイン'), acos: tr('t.arccosine.523290', 'arccosine', 'アークコサイン'), atan: tr('t.arctangent.559eb5', 'arctangent', 'アークタンジェント'),
      ln: tr('t.natural-logarithm.040c26', 'natural logarithm', '自然対数'), log: tr('t.logarithm.138526', 'logarithm', '対数'), det: tr('t.determinant.b9e2cb', 'determinant', '行列式'), gcd: tr('t.greatest-common-divisor.63e051', 'greatest common divisor', '最大公約数'),
      lcm: tr('t.least-common-multiple.d6c841', 'least common multiple', '最小公倍数'), max: tr('t.maximum.e77a31', 'maximum', '最大値'), min: tr('t.minimum.bd164f', 'minimum', '最小値') };
    FN.arcsin = FN.asin; FN.arccos = FN.acos; FN.arctan = FN.atan;
    const sep = LIST_SEP; // ((2.2.1, MW-1) the number format of now; until then that of the first formula)
    const W = {
      // (a number as the page shows it: its decimal sign, no spaces between groups of digits, which a reader would say as numbers apart)
      num: (v) => { const t = String(v).replace(/[  \s]/g, ''), m = /^[−-](.*)$/.exec(t); return m ? W.neg(W.num(m[1])) : commaMode ? t.replace('.', ',') : t; },
      id: (v) => (v === 'π' || v === 'pi' ? tr('t.pi.b02e5b', 'pi', 'パイ') : v),
      inf: tr('t.infinity.0c4c6b', 'infinity', '無限大'),
      hole: tr('t.empty-box.e89f49', 'empty box', '空欄'),
      paren: trW('t.open-bracket-close-bracket.39b079', 'open bracket {0} close bracket', 'かっこ {0} かっことじ'),
      neg: trW('t.minus.7061c1', 'minus {0}', 'マイナス {0}'),
      pos: trW('t.plus.fb974f', 'plus {0}', 'プラス {0}'),
      bin: (op, a, b) => (BIN[op] ? BIN[op](a, b) : a + ' ' + op + ' ' + b),
      rel: (op, a, b) => (REL[op] ? REL[op](a, b) : a + ' ' + op + ' ' + b),
      frac: trW('t.over.1b4b0d', '{0} over {1}', '{1} 分の {0}'),
      pow: (a, b, n) => (n === '2' ? trW('t.squared.091729', '{0} squared', '{0} の 2 乗')(a) : n === '3' ? trW('t.cubed.a83955', '{0} cubed', '{0} の 3 乗')(a) : trW('t.to-the-power-of.12e262', '{0} to the power of {1}', '{0} の {1} 乗')(a, b)),
      post: (op, a) => (POST[op] ? POST[op](a) : a + ' ' + op),
      sci: trW('t.times-10-to-the-power-of.1536d1', '{0} times 10 to the power of {1}', '{0} かける 10 の {1} 乗'),
      conv: trW('t.in.13797c', '{0} in {1}', '{0} を {1} で'),
      where: trW('t.where.ee1017', '{0} where {1}', '{1} の時の {0}'),
      lead: (op, a) => (op === '≈' ? trW('t.approximately.fb05db', 'approximately {0}', 'およそ {0}')(a) : trW('t.equals.b407e1', 'equals {0}', 'イコール {0}')(a)),
      root: (a, n) => (n === 2 ? trW('t.the-square-root-of.9a9559', 'the square root of {0}', 'ルート {0}')(a) : n === 3 ? trW('t.the-cube-root-of.412478', 'the cube root of {0}', '{0} の 3 乗根')(a)
        : trW('t.the-root-of-index-of.c8ec31', 'the root of index {1} of {0}', '{0} の {1} 乗根')(a, typeof n === 'number' ? String(n) : n)),
      abs: trW('t.the-absolute-value-of.4c73a0', 'the absolute value of {0}', '{0} の絶対値'),
      exp: trW('t.e-to-the-power-of.55b78f', 'e to the power of {0}', 'e の {0} 乗'),
      floor: trW('t.the-floor-of.ce3d3d', 'the floor of {0}', '{0} の床関数'),
      ceil: trW('t.the-ceiling-of.10f407', 'the ceiling of {0}', '{0} の天井関数'),
      logb: trW('t.the-logarithm-of-to-base.64d8d3', 'the logarithm of {0} to base {1}', '{1} を底とする {0} の対数'),
      int: trW('t.the-integral-of-d.62d089', 'the integral of {0} d {1}', 'インテグラル {0} ディー {1}'),
      intDef: trW('t.the-integral-from-to-of-d.55c6ba', 'the integral from {2} to {3} of {0} d {1}', 'インテグラル {2} から {3} まで {0} ディー {1}'),
      diff: (g, v, order, at) => {
        const d = order === null || order === '1' ? trW('t.the-derivative-of-with.e0cef8', 'the derivative of {0} with respect to {1}', '{0} の {1} による微分')(g, v) : trW('t.the-derivative-of-order-of.ef41fe', 'the derivative of order {2} of {0} with respect to {1}', '{0} の {1} による {2} 階微分')(g, v, order);
        return at === null ? d : trW('t.at-equals.150ef4', '{0} at {1} equals {2}', '{1} イコール {2} での {0}')(d, v, at);
      },
      lim: (g, v, to, dir) => (dir > 0 ? trW('t.the-limit-of-as-approaches.8aa37a', 'the limit of {0} as {1} approaches {2} from the right', '{1} を右から {2} に近づけた時の {0} の極限')(g, v, to)
        : dir < 0 ? trW('t.the-limit-of-as-approaches.4732e8', 'the limit of {0} as {1} approaches {2} from the left', '{1} を左から {2} に近づけた時の {0} の極限')(g, v, to)
          : trW('t.the-limit-of-as-approaches.67e5f2', 'the limit of {0} as {1} approaches {2}', '{1} を {2} に近づけた時の {0} の極限')(g, v, to)),
      sum: (kind, g, v, lo, hi) => (kind === 'product' ? trW('t.the-product-of-for-from-to.9c6e19', 'the product of {0} for {1} from {2} to {3}', '{1} が {2} から {3} までの {0} の積')(g, v, lo, hi)
        : trW('t.the-sum-of-for-from-to.f89b07', 'the sum of {0} for {1} from {2} to {3}', '{1} が {2} から {3} までの {0} の和')(g, v, lo, hi)),
      mat: (rows) => [trW('t.the-by-matrix.1c43cf', 'the {0} by {1} matrix', '{0} 行 {1} 列の行列')(rows.length, rows.reduce((m, r) => Math.max(m, r.length), 0))]
        .concat(rows.map((r, i) => trW('t.row.f3d69d', 'row {0}: {1}', '{0} 行目 {1}')(i + 1, r.join(sep())))).join(JA ? '。' : '; '),
      dsolve: (eq, y0, x0) => (x0 ? trW('t.the-solution-of-the.a59959', 'the solution of the differential equation {0} with y of {2} equal to {1}', 'y({2}) が {1} の時の微分方程式 {0} の解')(eq, y0, x0) : y0 === null ? trW('t.the-solution-of-the.4ef068', 'the solution of the differential equation {0}', '微分方程式 {0} の解')(eq)
        : trW('t.the-solution-of-the.98c96d', 'the solution of the differential equation {0} with y of 0 equal to {1}', 'y(0) が {1} の時の微分方程式 {0} の解')(eq, y0)),
      fn: (name, args) => trW('t.of.7388d6', '{0} of {1}', '{0} {1}')(FN[name] || name, args.join(sep()))
    };
    mathWordsMade = W;
    return W;
  }
  // a formula drawn into an answer line: KaTeX's drawing (hidden from a screen reader) and the words for one (.sr-only); KaTeX's MathML
  // when the words cannot be made. false when it cannot be drawn
  function mathInto(line, src) {
    const words = window.QMath && QMath.speak ? QMath.speak(src, mathWords()) : null;
    if (!QMath.render(line, src, { richOnly: true, mathml: !words, nf: NF })) return false;
    line.classList.add('math'); commaMath(line, true);
    line._mathSrc = src;
    if (words) { const k = line.querySelector('.katex'); if (k) k.setAttribute('aria-hidden', 'true'); line.append(el('span', { class: 'sr-only', text: words })); }
    return true;
  }
  // ---- ((2.1.0, feature/math-display, PoC-2) MathJax 4 for a formula that KaTeX cannot fit in its line: KaTeX does not break inside
  // brackets (\left( … \right): 52 of the 703 formulas of tests/refcheck in 360 px), MathJax breaks it into lines (1 of 703, a number of 90
  // digits). Only the parts for TeX and the HTML output, with the font New Computer Modern (app/assets/mathjax, unchanged), loaded the
  // first time such a formula is drawn: the others are drawn by KaTeX as before, as fast. With the setting of long lines "at the edge
  // of the screen" (the others scroll sideways on purpose)
  const MJ = { used: 0, error: '' };
  const mjLoad = QalcCore.async.once(() => { // ((2.2.1, LD-1) as mlLoad)
      MJ.error = '';
      return new Promise((res, rej) => {
        window.MathJax = {
          loader: { load: ['input/tex', 'output/chtml'], paths: { mathjax: 'mathjax', 'mathjax-newcm': 'mathjax/newcm' } },
          output: { font: 'mathjax-newcm', displayOverflow: 'linebreak', linebreaks: { inline: true, width: '100%' }, displayAlign: 'right', displayIndent: '0' },
          startup: { typeset: false }
        };
        const sc = document.createElement('script');
        sc.src = 'mathjax/startup.js';
        sc.onload = () => { const J = window.MathJax; if (J && J.startup && J.startup.promise) J.startup.promise.then(() => res(J), rej); else rej(new Error('MathJax did not start')); };
        sc.onerror = () => rej(new Error('mathjax/startup.js could not be read'));
        document.head.append(sc);
      }).catch((e) => { MJ.error = String((e && e.message) || e); throw e; });
  }, { tries: 3, wait: 10000, now: clock.now });
  // (one at a time, in order; the line's KaTeX drawing stays until MathJax's is ready)
  let mjChain = Promise.resolve();
  function mjRedraw(l) {
    const w = l.clientWidth, src = l._mathSrc;
    if (!src || !w || l._mjw === w) return;
    l._mjw = w;
    mjChain = mjChain.then(async () => { // await-ok(2): checked after its wait: the element is still there with the same source and width
      let J;
      try { J = await mjLoad(); } catch (e) { l._mjw = 0; return; } // (its KaTeX drawing stays; asked again the next time it is drawn)
      if (!l.isConnected || l._mathSrc !== src || l._mjw !== w) return;
      const r = QMath.toTeX(src, { nf: NF });
      if (!r) return;
      // (as commaMath for KaTeX: with a decimal comma, ";" between arguments; "\," is a thin space)
      const tex = commaMode ? r.tex.replace(/(^|[^\\]),/g, '$1;') : r.tex;
      const box = el('span', { class: 'mj-box mj-measure', 'aria-hidden': 'true', 'data-tex': '\\displaystyle ' + tex });
      const base = l.classList.contains('r-ap') ? 0.86 : 1;
      l.style.fontSize = base === 1 ? '' : base + 'em';
      l.append(box);
      // (once more in a narrower box when MathJax's lines are still wider than the line: it leaves out the width of a root's sign, which
      // made √(x⁷ + 2x⁶ + … + 8) 16 px too wide in 294 px)
      // (once more in a narrower box when MathJax's lines are wider than the line by more than 3 px: it breaks without the width of a root's
      // sign, which made √(x⁷ + 2x⁶ + … + 8) 16 px too wide in 294 px; 2 px more are left, as KaTeX's strut, see fitLines)
      for (let k = 0, bw = w; k < 3; k++) {
        box.textContent = '\\[\\displaystyle ' + tex + '\\]';
        try { await J.typesetPromise([box]); } catch (e) { box.remove(); return; }
        try { J.typesetClear([box]); } catch (e) { /* (MathJax need not keep it: the page redraws it itself) */ }
        const cw = box.scrollWidth;
        if (!cw || cw <= w + 3 || bw <= w * 0.6) break;
        bw = Math.max(w * 0.6, bw - (cw - w) - 8);
        box.style.right = 'auto'; box.style.width = bw + 'px';
      }
      box.style.right = ''; box.style.width = '';
      if (!l.isConnected || l._mathSrc !== src) return;
      for (const x of l.querySelectorAll('.katex, .mj-box:not(.mj-measure), .katex-mathml')) x.remove();
      box.classList.remove('mj-measure');
      if (!l.classList.contains('mj')) MJ.used++; // (a line, once: not again when it is drawn again in another width)
      l.classList.add('mj');
    }).catch(() => { });
  }
  function resultLine(t, approx, second) {
    t = groupText(t);
    const line = el('span', { class: 'r-line' + (second ? ' r-ap' : '') });
    // ((2.3.1, D-228) x = 3, x = 2: each solution in a box, so that a line breaks between two of them; in letters, as "x = 3 or x = 2": the notation writes ≈ as =)
    const sep = LIST_SEP(), each = t.split(sep);
    if (each.length > 1 && each.every((x) => /^\s*[^\s\d]+ [=≈] /.test(x))) {
      each.forEach((x, i) => { const box = el('span', { class: 'sol' }), last = i === each.length - 1; plainInto(box, x + (last ? '' : sep.trim()), /^\S+ ≈/.test(x)); line.append(box, last || JA ? '' : ' '); });
      return line;
    }
    if (S.math_view && mathResult(t) && window.QMath && mathInto(line, mathSource(t))) return line;
    plainInto(line, answerWords(t), approx);
    return line;
  }
  // ((D-226) msgs: the messages of the answer. $160, and beside it, small, what that is in the money of the region, ≈ ¥25,101.07: only shown; under it where the two do not fit in one line)
  function showResult(node, text, msgs) {
    showOnly(node, text);
    const m = (msgs || []).find((x) => x && x.type === 'near');
    if (!m || !node.childNodes.length) return;
    const near = el('span', { class: 'r-near' });
    plainInto(near, answerWords(groupText(displayResult({ result: String(text).includes('±') ? m.text : m.text.replace(/±[\d.E−+-]+/g, ''), approx: true }))), true); // (without the width that the page gave the decimals of a line, as the answer is)
    node.append(near);
    if (node.isConnected) nearFit(node);
  }
  function nearFit(node) {
    const l = node.querySelector(':scope > .r-line'), near = node.querySelector(':scope > .r-near');
    node.classList.toggle('near1', !!l && !!near && node.clientWidth > 0 && l.classList.contains('nw'));
    if (!near) return;
    near.style.fontSize = '';
    const a = l && l.getBoundingClientRect(), b = near.getBoundingClientRect();
    if (a && node.classList.contains('near1') && b.top <= a.bottom - a.height / 3 && node.scrollWidth <= node.clientWidth + 1) return;
    node.classList.remove('near1');
    near.classList.add('nw'); // (under it: in one line, with smaller letters down to 60 %, else it breaks)
    for (let k = 0.62; k > 0.37 && near.clientWidth > 0 && near.scrollWidth > near.clientWidth + 1; ) { k = Math.max(0.37, k * near.clientWidth / near.scrollWidth - 0.005); near.style.fontSize = k.toFixed(3) + 'em'; } // num-ok: draw
    if (near.scrollWidth > near.clientWidth + 1) near.classList.remove('nw');
  }
  function showOnly(node, text) {
    const parts = splitMatrices(text);
    node.classList.remove('math', 'brk', 'two', 'near1');
    if (parts.every((x) => typeof x === 'string')) {
      node.textContent = '';
      const lines = resultLines(text);
      node.classList.toggle('two', lines.length > 1);
      lines.forEach((l, i) => node.append(resultLine(l, i > 0 || /^\s*(?:[^\s\d=≈]\S* )?≈/.test(l), i > 0)));
      if (node.isConnected) fitLines(node);
      return;
    }
    node.textContent = '';
    for (const part of parts) {
      if (typeof part === 'string') { node.append(part); continue; }
      const grid = el('span', { class: 'mx', role: 'img', 'aria-label': part.text });
      grid.style.gridTemplateColumns = 'repeat(' + part.rows[0].length + ', auto)';
      for (const r of part.rows) for (const x of r) grid.append(el('span', { text: x }));
      node.append(grid);
    }
  }
  const showReply = (node, r) => showResult(node, resultText(r)); // (a reply of the engine, as a result)
  // the lines of results under root made to fit (after they are on the page): smaller letters down to 80 %, then a
  // plain line may break (where numberNodes allows it); a line in math notation scrolls sideways instead
  function fitLines(root) {
    const near = Array.from(root.querySelectorAll('.r-near'), (x) => x.parentNode); // (measured without it, each on its own line, and then put beside again)
    for (const x of near) x.classList.remove('near1');
    const lines = root.classList && root.classList.contains('r-line') ? [root] : root.querySelectorAll('.r-line'), fit = [], slackOf = (l) => (l.classList.contains('math') ? 3 : 1);
    for (const l of lines) {
      const base = l.classList.contains('r-ap') ? 0.86 : 1;
      // ((2.1.0, feature/math-display) a line MathJax drew breaks by itself: drawn again when its width changed (the phone turned)
      if (l.classList.contains('mj')) { if (l._mjw && Math.abs(l.clientWidth - l._mjw) > 4) mjRedraw(l); continue; }
      // ((1.16.5, the owner's conditions: 200000 digits) a line of thousands of characters (an answer of 200,000 digits) never fits
      // on one line, on any screen: it gets the smallest letters and breaks (with "never", scrolls) at once, as the loop below
      // would end, without being laid out on one line first. That took about 0.1 s for each such line on a computer, and the
      // history did it for all of them at every change of its height: each key typed with the result under the field, each =)
      if (l.textContent.length > 3000) { l.style.fontSize = (base * 0.8).toFixed(3) + 'em'; l.classList.toggle('nw', wrapMode() === 'none'); continue; }
      l.style.fontSize = base === 1 ? '' : base + 'em';
      l.classList.add('nw');
      if (lines.length > 1) { fit.push(l); continue; }
      one(l, base);
    }
    // ((NG-423) all written, then all measured, and only those too wide fitted: written and measured one by one, the browser laid out the whole list for each line)
    for (const l of fit.filter((x) => !(x.clientWidth > 0) || x.scrollWidth > x.clientWidth + slackOf(x))) one(l, l.classList.contains('r-ap') ? 0.86 : 1);
    for (const x of near) nearFit(x);
    function one(l, base) {
      // ((2.1.0, feature/math-display) KaTeX's drawing of a root or a power ends with a strut 2 px wide (.vlist-s) past what is drawn: a
      // formula that ends with √2 was taken as too wide by 2 px, made smaller (and drawn again by MathJax)
      const slack = slackOf(l);
      let k = 1;
      for (let i = 0; i < 4 && k > 0.8 && l.clientWidth > 0 && l.scrollWidth > l.clientWidth + slack; i++) {
        k = Math.max(0.8, k * (l.clientWidth - 1) / l.scrollWidth - 0.005);
        l.style.fontSize = (base * k).toFixed(3) + 'em';
      }
      // ((1.16.3, F1) a line in math notation breaks too, at its outermost operators; with "never" nothing breaks: it scrolls)
      // ((2.3.1, HW-1) and a line that is not shown now (its row edited in its place) has no width to measure: it may break, so that nothing is past the edge when it is shown)
      if (wrapMode() !== 'none' && (!(l.clientWidth > 0) || l.scrollWidth > l.clientWidth + slack)) l.classList.remove('nw');
      // ((2.1.0, feature/math-display) and when it still does not fit (brackets KaTeX cannot break), MathJax draws it in lines
      if (wrapMode() === 'edge' && l._mathSrc && l.clientWidth > 0 && l.scrollWidth > l.clientWidth + slack) mjRedraw(l);
    }
  }
  // A result that reads well in math notation: numbers, x, π, √, fractions and powers, functions
  // such as sin; not units (km, mph, m/s: 1.15.0), dates, texts, matrices or very long numbers. A number with an
  // exponent alone (1.2E32) is plain text since 1.15.0 (× 10³² in the same letters as the other results).
  const isMathWord = (w) => QalcCore.functions.isBare(w) || QalcCore.functions.SPELT.has(w) || ['or', 'and', 'where'].includes(w);
  // ((2.0.0, found by the monkey of the full suite f200d) not digits with a space between them: the groups of a number in binary or
  // octal as the engine writes them (0^x in base 2 is 0000 0000^x), which were drawn as the product 0000 · 0000^x)
  function mathResult(t) {
    if (!t || t.length > 400 || /[[\]"…|]/.test(t) || !/[/^√∛⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(t) || hasUnits(t) || /\d \d/.test(t)) return false;
    const words = t.match(/[\p{L}_][\p{L}\p{Nd}_]+/gu) || [];
    return words.every((w) => isMathWord(w));
  }
  // The engine's messages are in English (the engine is built without the translations of
  // libqalculate). In the other languages, the common ones are translated, and so are the messages
  // of the app's own Java code and engine: [the English message, its Japanese text, the name of its
  // text in the files of the other languages (messages in i18n-es.js …)]
  const MESSAGES = [
    [/^It has been (\d+) days? since the exchange rates last were updated\.?$/, (m, d) => '為替レートが ' + d + ' 日間更新されていません（設定 →「為替レートを今すぐ更新」）', 'rates-old', (m, d) => 'The exchange rates are ' + d + (d === '1' ? ' day' : ' days') + ' old (Settings → “Update exchange rates now”)'],
    [/^Misplaced operator\(s\) "(.+)" ignored\.?$/, (m, o) => '余分な演算子「' + o + '」を無視しました', 'extra-operator'],
    [/^Misplaced '(.+)' ignored\.?$/, (m, o) => '余分な「' + o + '」を無視しました', 'extra-sign'],
    [/^Division by zero\.?$/, () => 'ゼロで割っています', 'division-by-zero'],
    // (1.15.0) taylor()
    [/^Taylor series: the degree can be at most (\d+)\.?$/, (m, n) => 'テイラー展開の次数は ' + n + ' までです', 'taylor-degree'],
    [/^Taylor series: the function has no finite value at (.+?) = (.+?)\.?$/, (m, v, a) => 'テイラー展開できません：' + v + ' = ' + a + ' で関数の値が有限になりません', 'taylor-value'],
    [/^Taylor series: the derivative of order (\d+) has no finite value at (.+?) = (.+?)\.?$/, (m, k, v, a) => 'テイラー展開できません：' + v + ' = ' + a + ' で ' + k + ' 階の導関数の値が有限になりません（その点で微分できません）', 'taylor-derivative'],
    [/^Misplaced decimal separator ignored\.?$/, () => '余分な小数点を無視しました', 'extra-decimal-point'],
    [/^Floating point overflow\.?$/, () => '数が大きすぎて、小数では表せません', 'overflow'],
    [/^Floating point underflow\.?$/, () => '数が小さすぎて、小数では表せません', 'underflow'],
    [/^log\(\) with a single argument is considered ambiguous\. Please use ln\(\) or log10\(\) instead\.?$/,
      // ((2.2.0, D-058 ①, as corrected 12-19 22:05) log without a base stays the natural logarithm, said with log₁₀ and lg; in English too)
      () => '自然対数として計算（常用対数は log₁₀ か lg）', 'log-base',
      () => 'log without a base is worked out as the natural logarithm (ln): for the common logarithm, log₁₀ or lg'],
    [/^Definite integral was approximated\.?$/, () => '定積分は数値計算による近似値です', 'integral-approximated'],
    [/^Empty expression in parentheses interpreted as zero\.?$/, () => '空のかっこは 0 として計算しました', 'empty-parentheses'],
    [/^A global unit or variable was deactivated\..*$/, () => '同じ名前の組み込みの単位・変数を一時的に置き換えました（新しい変数を削除すると元に戻ります）', 'name-replaced'],
    [/^You need at least (\d+) arguments \((.+)\) in function (.+)\(\)\.?$/, (m, n, a, f) => f + '() には引数が ' + n + ' 個以上必要です（' + a + '）', 'too-few-arguments'],
    [/^You need at least (\d+) argument \((.+)\) in function (.+)\(\)\.?$/, (m, n, a, f) => f + '() には引数が ' + n + ' 個以上必要です（' + a + '）', 'too-few-arguments'],
    [/^Did you mean "(.+)" \(instead of "(.+)"\)\?$/, (m, a, b) => '「' + b + '」ではなく「' + a + '」のことですか？', 'did-you-mean'],
    [/^limit\(\) is incomplete and unreliable\.?$/, () => 'limit() は完全ではなく、結果が正しくない場合があります', 'limit-unreliable'],
    [/^No unknown variable\/symbol was found\.?$/, () => '解く対象の未知数（変数）が見つかりません', 'no-unknown'],
    [/^Conversion of only part of an expression is not supported.*$/, () => '式の一部だけを変換することはできません', 'part-conversion'],
    [/^Unable to find a solution\.?$/, () => '解が見つかりませんでした', 'no-solution-found'],
    // analysis
    [/^Unable to integrate the expression\.?$/, () => 'この式は積分できませんでした', 'cannot-integrate'],
    [/^Unable to integrate the expression exactly\.?$/, () => 'この式は厳密には積分できませんでした', 'cannot-integrate-exactly'],
    [/^Unable to find limit\.?$/, () => '極限を求められませんでした', 'no-limit'],
    [/^No differential equation found\.?$/, () => '微分方程式が見つかりません（例：dsolve(diff(y, x) = y)）', 'no-differential-equation'],
    [/^Unable to solve differential equation\.?$/, () => 'この微分方程式は解けませんでした', 'cannot-solve-differential-equation'],
    [/^To avoid division by zero, the following must be true: (.+)\.$/, (m, c) => 'ゼロで割らないための条件：' + c, 'division-condition'],
    [/^Was unable to isolate (.+) with the current assumptions\. The assumed (?:type and )?sign was therefore temporarily set as unknown\.?$/,
      (m, x) => x + ' を実数として求められなかったため、その仮定を外して解きました（複素数の解を含むことがあります）', 'solved-without-assumption'],
    [/^Was unable to completely isolate (.+)\.$/, (m, x) => x + ' について完全には解けませんでした', 'not-completely-isolated'],
    [/^Was unable to isolate (.+)\.$/, (m, x) => x + ' について解けませんでした', 'not-isolated'],
    [/^"(.+)" is not a valid variable\/function\/unit\.?$/, (m, a) => '「' + a + '」という変数・関数・単位はありません', 'unknown-name'],
    [/^No possible solution was found \(with current assumptions\)\.?$/, () => '条件に合う解はありません', 'no-possible-solution'],
    [/^Argument (\d+), (.+), in (.+)\(\) must be an unknown variable\/symbol\.?$/, (m, n, a, f) => f + '() の ' + n + ' 番目の引数は、x のような変数（文字）でなければなりません', 'argument-variable'],
    [/^Argument (\d+), (.+), in (.+)\(\) must be an integer >= (-?\d+)\.?$/, (m, n, a, f, lo) => f + '() の ' + n + ' 番目の引数は、' + lo + ' 以上の整数でなければなりません', 'argument-integer-from'],
    [/^Argument (\d+), (.+), in (.+)\(\) must be an integer\.?$/, (m, n, a, f) => f + '() の ' + n + ' 番目の引数は整数でなければなりません（∞ は使えません）', 'argument-integer'],
    [/^Argument (\d+), (.+), in (.+)\(\) must be a free value that is rational \(polynomial\)\.?$/, (m, n, a, f) => f + '() の ' + n + ' 番目の引数は、有理数（または多項式）でなければなりません', 'argument-rational'],
    // matrices and vectors
    [/^Inverse of singular matrix\.?$/, () => '逆行列がありません（行列式が 0 の行列です）', 'singular-matrix'],
    [/^Please use the cross\(\), dot\(\), and hadamard\(\) functions for vector multiplication\.?$/,
      () => 'ベクトルどうしの積は、cross()（外積）、dot()（内積）、hadamard()（要素ごとの積）を使ってください', 'vector-product'],
    [/^The second matrix must have as many rows \(was (\d+)\) as the first has columns \(was (\d+)\) for matrix multiplication\.?$/,
      (m, r, c) => '行列の積は、左の行列の列の数（' + c + '）と右の行列の行の数（' + r + '）が同じでなければ計算できません', 'matrix-product-sizes'],
    [/^Argument (\d+), (.+), in (.+)\(\) must be a square matrix\.?$/, (m, n, a, f) => f + '() の ' + n + ' 番目の引数は正方行列（行と列の数が同じ行列）でなければなりません', 'argument-square-matrix'],
    [/^(.+)\(\) requires that all matrices\/vectors have the same dimensions\.?$/, (m, f) => f + '() に渡す行列・ベクトルは、すべて同じ大きさでなければなりません', 'matrix-sizes-differ'],
    // the app's Java code (Engine.java, RatesUpdater.java, MainActivity.java)
    [/^Communication with the calculation engine failed \((.*)\)$/, (m, e) => '計算エンジンとのやりとりに失敗しました（' + e + '）', 'engine-communication-failed'],
    [/^Could not start the calculation engine \((.*)\)$/, (m, e) => '計算エンジンを起動できませんでした（' + e + '）', 'engine-not-started'],
    [/^The request is not valid$/, () => '要求の形式が正しくありません', 'request-not-valid'],
    [/^The calculation was stopped$/, () => '計算を中止しました', 'calculation-stopped'],
    [/^The calculation took too long and was stopped$/, () => '時間がかかりすぎたため計算を中止しました', 'calculation-too-long'],
    [/^The calculation engine stopped unexpectedly\. Try a simpler expression\.$/, () => '計算エンジンが異常終了しました。式を簡単にしてお試しください', 'engine-crashed'],
    [/^Could not update the exchange rates$/, () => '為替レートの更新に失敗しました', 'rates-not-updated'],
    [/^Could not update the exchange rates \((.*)\)$/, (m, e) => '為替レートの更新に失敗しました（' + localMessage(e) + '）', 'rates-not-updated-why'],
    [/^Could not download the exchange rates\. Check the network connection\.$/, () => '為替レートをダウンロードできませんでした。通信状態を確認してください。', 'rates-not-downloaded'],
    [/^The calculation engine could not load the new rates$/, () => '計算エンジンが新しいレートを読み込めませんでした', 'rates-not-loaded'],
    // the engine's own messages (qalc-engine.cc)
    [/^Not enough memory for the calculation$/, () => '計算に必要なメモリが不足しました', 'out-of-memory'],
    [/^The expression is nested too deeply$/, () => '式の入れ子が深すぎます', 'nested-too-deeply'],
    // ((2.2.0, SAN-01, D-060【２】) a definition longer than MAX_INPUT, and one stopped by its time limit (not saved))
    [/^The definition is too long \(at most 20,000 characters\)$/, () => '定義が長すぎます（2 万文字まで）', 'definition-too-long'],
    [/^The definition took too long and was stopped$/, () => '定義に時間がかかりすぎたため中止しました（保存していません）', 'definition-stopped'],
    [/^Enter a name and a value$/, () => '名前と内容を入力してください', 'name-and-value-needed'],
    [/^Check the value \((.*)\)$/, (m, p) => '内容を確認してください（' + localMessage(p) + '）', 'check-value'],
    [/^The function name contains characters that cannot be used$/, () => '関数名に使えない文字が含まれています', 'function-name-characters'],
    [/^The variable name contains characters that cannot be used$/, () => '変数名に使えない文字が含まれています', 'variable-name-characters'],
    [/^"(.+)" is a built-in name and cannot be used$/, (m, n) => '「' + n + '」は組み込みの名前なので使えません', 'built-in-name'],
    [/^The definition of "(.+)" uses itself$/, (m, n) => '「' + n + '」の定義が循環しています（自分自身を使っています）。ユーザー定義で直してください', 'definition-uses-itself'], // ((2.2.1, BR-2)
    [/^"to" cannot be used in the expression of a function$/, () => '関数の式に「to」は使えません', 'to-in-function'],
    [/^There is no user definition "(.+)"$/, (m, n) => 'ユーザー定義の「' + n + '」が見つかりません', 'no-user-definition'],
    [/^Google Play is not available on this device$/, () => 'この端末では Google Play を利用できません', 'no-google-play'],
    [/^Could not connect to Google Play\. Try again later\.$/, () => 'Google Play に接続できませんでした。しばらくしてから、もう一度お試しください。', 'google-play-not-connected'],
    [/^QCalc Pro cannot be bought right now$/, () => '現在 QCalc Pro を購入できません', 'pro-not-for-sale'],
    [/^No purchase of QCalc Pro was found$/, () => 'QCalc Pro の購入が見つかりませんでした', 'no-purchase-found'],
    [/^The purchase could not be completed \((.*)\)$/, (m, c) => '購入を完了できませんでした（' + c + '）', 'purchase-not-completed'],
    [/^The payment is pending\. QCalc Pro will be unlocked when it is complete\.$/, () => '支払いの手続き中です。完了すると QCalc Pro が使えるようになります。', 'payment-pending'],
    [/^Could not save the file$/, () => 'ファイルを保存できませんでした', 'file-not-saved'],
    [/^The middle of this long result is not shown \(([\d,]+) digits\)$/, (m, n) => '長い結果のため、途中を省略しています（全 ' + n + ' 桁）', 'result-cut-digits'],
    [/^The middle of this long result is not shown \(([\d,]+) characters\)$/, (m, n) => '長い結果のため、途中を省略しています（全 ' + n + ' 文字）', 'result-cut-characters'],
    [/^The middle of this long result is not shown$/, () => '長い結果のため、途中を省略しています', 'result-cut'],
    // (1.16.0, the review of 11-24, T7) more of the engine's messages that people see
    [/^The expression is ambiguous \(be careful when combining implicit multiplication and division\)\.?$/, (m) => '式があいまいです。省略した掛け算は割り算より先に計算します（6/2(1+2) は 6/(2(1+2))）。かっこで書くと確実です', 'ambiguous'],
    // (the app's own, 2.3.2, WR-6) 5 W/m·K: W/(m·K) is another value
    [/^“\/((.+?)·.+)” divides by .+ only\. To divide by all of it, type .+$/, (m, all, first) => '「/' + all + '」は ' + first + ' だけで割っています。全部で割る時は /(' + all + ') と入れてください', 'per-units'],
    [/^The errors after a value are added up\. For errors that are independent, type 5±1 \+ 0±2$/, () => '続けて書いた誤差は、足し合わせています。別々の誤差なら 5±1 + 0±2 のように入れてください', 'errors-added'],
    [/^±(.+?)% is .+?% of the (.+?)%\. For .+$/, (m, b, a) => `±${b}% は、${a}% の ${b}% として計算しています。ポイントの幅なら、(${a}±${b})% と入れてください`, 'error-points'],
    [/^The (?:returned )?value is probably a prime number, but it is not (?:completely )?certain\.?$/, (m) => 'おそらく素数ですが、確実ではありません（確率的な判定です）', 'probably-prime'],
    [/^(.+) interpreted as 10\^(.+) \(1(.+)\)\.?$/, (m, p1, p2, p3) => p1 + ' は 10^' + p2 + '（1' + p3 + '）として計算しました', 'exp-notation'],
    [/^0\^0 was assumed equal to 1, but might be considered undefined\.?$/, (m) => '0^0 は 1 として計算しました（定義されないと考えることもあります）', 'zero-power-zero'],
    [/^Required assumption: (.+)\.$/, (m, p1) => '前提とした条件：' + p1, 'required-assumption'],
    [/^Solution (.+) requires that (.+)\.$/, (m, p1, p2) => '解 ' + p1 + ' は ' + p2 + ' のときだけです', 'solution-requires'],
    [/^The solution requires that (.+)\.$/, (m, p1) => 'この解は ' + p1 + ' のときだけです', 'the-solution-requires'],
    [/^The comparison is true for all (.+) \(with current assumptions\)\.?$/, (m, p1) => 'すべての ' + p1 + ' で成り立ちます', 'comparison-always'],
    [/^The comparison is true for all (.+) if (.+)\.$/, (m, p1, p2) => p2 + ' のとき、すべての ' + p1 + ' で成り立ちます', 'comparison-always-if'],
    [/^Unable to isolate (.+?)\.(?:\s[\s\S]*)?$/, (m, p1) => p1 + ' について解けませんでした', 'unable-to-isolate'],
    [/^Not all complex roots were calculated for (.+)\.$/, (m, p1) => p1 + ' の複素数の解は、すべては求めていません', 'not-all-complex-roots'],
    [/^Only one or two of the roots were calculated for (.+)\.$/, (m, p1) => p1 + ' の解は 1〜2 個だけ求めました', 'some-roots'],
    [/^Limit for (.+) determined graphically\.?$/, (m, p1) => p1 + ' の極限は、グラフから数値的に求めた値です', 'limit-graphical'],
    [/^Too large exponent\.?$/, (m) => '指数が大きすぎます', 'too-large-exponent'],
    [/^Insufficient precision\.?$/, (m) => '有効桁数が足りません（設定で桁数を増やしてください）', 'insufficient-precision'],
    [/^Vector size mismatch\.?$/, (m) => 'ベクトルの大きさが合いません', 'vector-size-mismatch'],
    [/^Horizontal concatenation requires equal number of rows\.?$/, (m) => '横に並べるには、行の数が同じでなければなりません', 'horizontal-concatenation'],
    [/^Vertical concatenation requires equal number of columns\.?$/, (m) => '縦に並べるには、列の数が同じでなければなりません', 'vertical-concatenation'],
    [/^Trailing characters "(.+)" \(not a valid variable\/function\/unit\) in number "(.+)" were ignored\.?$/, (m, p1, p2) => '数「' + p2 + '」のあとの「' + p1 + '」は、変数・関数・単位ではないので無視しました', 'trailing-characters'],
    [/^The determinant can only be calculated for square matrices\.?$/, (m) => '行列式は正方行列（行と列の数が同じ行列）でしか計算できません', 'determinant-square'],
    [/^Maximum recursive depth reached\.?$/, (m) => '計算の入れ子が深くなりすぎました', 'max-recursion'],
    [/^No equality or inequality to solve\.[\s\S]*$/, (m) => '解く等式・不等式がありません（例：x + 5 = 3）', 'no-equation-to-solve'],
    [/^Calculations involving conversion of units without proportional linear relationship might give unexpected results[\s\S]*$/, (m) => '比例しない単位（°C や °F など）の計算は、思わぬ結果になることがあります', 'nonlinear-units'],
    [/^Logarithmic ratio units are treated as other units[\s\S]*$/, (m) => '対数の比の単位（dB など）は普通の単位として扱うので、思わぬ結果になることがあります', 'log-ratio-units'],
    [/^Because of time constraints only a limited number of combinations of terms were tried during factorization\.[\s\S]*$/, (m) => '時間の都合で、因数分解は一部の組み合わせだけ試しました（もう一度実行すると別の組み合わせを試します）', 'factor-limited'],
    [/^Can only display rational numbers as roman numerals\.?$/, (m) => 'ローマ数字で表せるのは有理数だけです', 'roman-rational'],
    [/^Cannot display numbers greater than 9999 or less than -9999 as roman numerals\.?$/, (m) => 'ローマ数字で表せるのは −9999〜9999 の数です', 'roman-range'],
    [/^Too many elements \((\d+)\) for the dimensions \((\d+)x(\d+)\) of the matrix\.?$/, (m, p1, p2, p3) => '要素が多すぎます（' + p1 + ' 個、行列は ' + p2 + ' × ' + p3 + '）', 'matrix-too-many'],
    [/^Too few elements \((\d+)\) in vector \((\d+) required\)\.?$/, (m, p1, p2) => 'ベクトルの要素が足りません（' + p1 + ' 個、' + p2 + ' 個必要）', 'vector-too-few'],
    [/^Recursive variable: (.+) = (.+)$/, (m, p1, p2) => '変数が自分自身を使っています：' + p1 + ' = ' + p2, 'recursive-variable'],
    [/^(.+)\(\) is incomplete and unreliable\.?$/, (m, p1) => p1 + '() は完全ではなく、結果が正しくない場合があります', 'incomplete-unreliable'],
    [/^Unexpected unit in logarithm\.?$/, (m) => '対数の中に単位があります', 'unit-in-logarithm'],
    [/^Inequalities are not allowed in (.+)\(\)\.?$/, (m, p1) => p1 + '() では不等式は使えません', 'inequality-not-allowed'],
    [/^Error\(s\) in unit expression\.?$/, (m) => '単位の書き方に誤りがあります', 'unit-expression-errors'],
    [/^Name "(.+)" is in use\. Replacing with "(.+)"\.?$/, (m, p1, p2) => '名前「' + p1 + '」は使われているので、「' + p2 + '」にしました', 'name-in-use'],
    [/^(Element|Row|Column) (.+) does not exist in (?:vector|matrix)\.?$/, (m, p1, p2) => (({ Element: '要素', Row: '行', Column: '列' })[p1] || p1) + ' ' + p2 + ' はありません', 'item-not-there'],
    // (after the more exact ones above) an argument of another kind than the function takes
    [/^Argument (\d+)(?:, (.+),)? in (.+)\(\) must be ([\s\S]+?)\.?$/, (m, n, a, f, c) => f + '() の ' + n + ' 番目の引数が合っていません（必要なもの：' + kindText(c) + '）', 'argument-kind'],
    // (2.2.2, NG-149) the rest of the engine's messages, so that none is said in English: tests/reading/engine-messages.cjs takes every one from its source
    [/^Unrecognized calendar\.?$/, () => '暦の名前が正しくありません', 'unrecognized-calendar'],
    [/^Elements were removed from the end of matrix\/vector in (.+)\(\)\.?$/, (m, p1) => p1 + '() で、行列・ベクトルの終わりの要素を除きました', 'elements-removed'],
    [/^Matrix\/vector were expanded with zeroes in (.+)\(\)\.?$/, (m, p1) => p1 + '() で、足りない要素を 0 で補いました', 'filled-with-zeros'],
    [/^The number of requested elements in generate vector function must be a positive integer\.?$/, () => 'ベクトルの要素の数は、1 以上の整数にしてください', 'vector-count'],
    [/^Unsolvable comparison in (.+)\(\)\.?$/, (m, p1) => p1 + '() の中に、大小を決められない値があります', 'cannot-compare-in'],
    [/^Unsolvable comparison at element (.+) when trying to (?:sort|rank) vector\.?$/, (m, p1) => p1 + ' 番目の要素の大小を決められないため、並べられません', 'cannot-compare-element'],
    [/^No matching item found\.?$/, () => '当てはまるものが見つかりません', 'no-matching-item'],
    [/^Failed to load (.+)\.$/, (m, p1) => '「' + p1 + '」を読み込めませんでした', 'not-loaded'],
    [/^Failed to export to (.+)\.$/, (m, p1) => '「' + p1 + '」に書き出せませんでした', 'not-exported'],
    [/^(.+) is disabled when .+ is compiled with ".+" configure option\.?$/, (m, p1) => '「' + p1 + '」はこのアプリでは使えません', 'switched-off'],
    [/^Character 'E' was ignored in the number "([\s\S]*)" with base 10\.$/, (m, p1) => '「' + p1 + '」の「E」は無視しました。E は、2E3（2 × 10³）のように前と後ろに数を書きます', 'e-alone'],
    [/^Character '([\s\S]+)' was ignored in the number "([\s\S]*)" with base (.+)\.$/, (m, p1, p2, p3) => '「' + p2 + '」の「' + p1 + '」は ' + p3 + ' 進数の数字ではないので無視しました', 'character-ignored'],
    [/^Character '([\s\S]+)' was ignored in the number "([\s\S]*)" in bijective base-26\.$/, (m, p1, p2) => '「' + p2 + '」の「' + p1 + '」は A〜Z の文字ではないので無視しました', 'character-ignored-26'],
    [/^Original value \(([\s\S]+)\) was not found\.?$/, (m, p1) => '置き換える「' + p1 + '」が式の中に見つかりません', 'original-not-found'],
    [/^Object (.+) does not exist\.?$/, (m, p1) => '「' + p1 + '」はありません', 'object-not-there'],
    [/^Invalid function name \(([\s\S]*)\)\.?$/, (m, p1) => '「' + p1 + '」は関数の名前に使えません', 'invalid-function-name'],
    [/^Invalid variable name \(([\s\S]*)\)\.?$/, (m, p1) => '「' + p1 + '」は変数の名前に使えません', 'invalid-variable-name'],
    [/^Conversion \(using "to"\) is not supported in functions\.?$/, () => '関数の式に「to」は使えません', 'to-in-function'],
    [/^A global function was deactivated\..*$/, () => '同じ名前の組み込みの関数を一時的に置き換えました（新しい関数を削除すると元に戻ります）', 'function-replaced'],
    [/^Matrix\/vector \(([\s\S]*)\) not found\.?$/, (m, p1) => '行列・ベクトルの「' + p1 + '」が見つかりません', 'matrix-not-found'],
    [/^Register (.+) does not exist\. Returning zero\.?$/, (m, p1) => 'レジスター ' + p1 + ' はないので、0 としました', 'register-not-there'],
    [/^Failed to run external command \(([\s\S]*)\)\.?$/, (m, p1) => '外部のコマンドを実行できませんでした（' + p1 + '）', 'command-failed'],
    [/^Parsing of command output failed: ([\s\S]*)$/, (m, p1) => 'コマンドの出力を読めませんでした（' + p1 + '）', 'command-not-read'],
    [/^(?:Gnuplot was not found|Failed to invoke gnuplot|Could not create temporary file)[\s\S]*$/, () => 'plot() はこのアプリでは描けません。グラフのページを使ってください', 'plot-not-here'],
    [/^Illegal value: ([\s\S]*?)\.?$/, (m, p1) => '使えない値です：' + p1, 'plot-value'],
    [/^Unrecognized option: ([\s\S]*?)\.?$/, (m, p1) => '指定が正しくありません：' + p1, 'plot-option'],
    [/^(?:Unable to generate plot data with current min, max and (?:step size|sampling rate)|The selected min(?:, max and step size| and max) do not result in a positive, finite number of data points)\.?$/, () => 'この最小値・最大値・刻みでは、点を作れません', 'points-range'],
    [/^Sampling rate must be a positive integer\.?$/, () => '点の数は、1 以上の整数にしてください', 'points-count'],
    [/^Too many data points\.?$/, () => '点の数が多すぎます', 'points-too-many'],
    [/^It took too long to generate the plot data\.?$/, () => '時間がかかりすぎたため、点を作るのを中止しました', 'plot-too-long'],
    [/^(?:No|Unknown) extension in file name\. Saving as PNG image\.?$/, () => 'ファイル名から種類が分からないため、PNG として保存します', 'plot-png'],
    [/^Unsupported LaTeX command\/macro ([\s\S]+?)\.?$/, (m, p1) => 'LaTeX の「' + p1 + '」は使えません', 'latex-command'],
    [/^The calculation has been forcibly terminated\.[\s\S]*$/, () => '計算を強制的に止めました。アプリを開き直してください', 'forced-stop'],
    [/^Time zone parsing failed\.?$/, () => '時間帯（タイムゾーン）を読めませんでした', 'time-zone'],
    [/^Unhandled "where" expression: ([\s\S]*)$/, (m, p1) => '「where」のあとの条件は使えません：' + p1, 'where-not-read'],
    [/^(?:Internal id .+ does not exist|calculate\w+\(\) error: |mpoly is zero: |factorized result is wrong: )[\s\S]*$/, () => '計算エンジンの中で誤りが起きました。この答えは正しくないことがあります', 'engine-mistake'],
    [/^Object (.+) not available in data set\.?$/, (m, p1) => 'データの中に「' + p1 + '」はありません', 'object-not-in-set'],
    [/^Property (.+) not available in data set\.?$/, (m, p1) => 'データの中に「' + p1 + '」という項目はありません', 'property-not-in-set'],
    [/^Property (.+) not defined for object (.+)\.$/, (m, p1, p2) => '「' + p2 + '」の「' + p1 + '」の値は、データにありません', 'property-not-known'],
    [/^Data set "(.+)" has no object key that supports the provided argument type\.?$/, (m, p1) => '「' + p1 + '」は、この形の値では探せません', 'no-object-key'],
    [/^Additional arguments for function (.+)\(\) were ignored\. Function can only use (\d+) arguments?\.?$/, (m, p1, p2) => p1 + '() の引数は ' + p2 + ' 個までです。余りは無視しました', 'extra-arguments'],
    [/^You need at least (\d+) arguments? in function (.+)\(\)\.?$/, (m, p1, p2) => p2 + '() には引数が ' + p1 + ' 個以上必要です', 'arguments-needed'],
    [/^Interval (?:potentially )?calculated wide\.?$/, () => '誤差の範囲が、実際より広く出ていることがあります', 'interval-wide'],
    [/^Log-based units were converted before calculation\.?$/, () => '対数の単位（dB など）は、普通の値に直してから計算しました', 'log-units-converted'],
    [/^Calculation of uncertainty propagation partially failed[\s\S]*$/, () => '誤差の伝わり方を一部求められず、そこは範囲（区間）で計算しました', 'uncertainty-partly'],
    [/^Calculation of uncertainty propagation failed[\s\S]*$/, () => '誤差の伝わり方を求められず、範囲（区間）で計算しました', 'uncertainty-failed'],
    [/^Integral assumed real\.?$/, () => '積分の値は実数であるとして計算しました', 'integral-real'],
    [/^Interval arithmetic was disabled during calculation of ([\s\S]+?)\.?$/, (m, p1) => p1 + ' の計算では、誤差の範囲（区間）を使っていません', 'interval-off'],
    [/^(.+) represents any real number\.?$/, (m, p1) => p1 + ' は、どの実数でもかまいません', 'any-real'],
    [/^The permanent can only be calculated for square matrices\.?$/, () => 'パーマネントは正方行列（行と列の数が同じ行列）でしか計算できません', 'permanent-square'],
    [/^Digits \(([\s\S]+)\) are higher than expected for number base\.?$/, (m, p1) => '「' + p1 + '」は、この進数の数字より大きい数字です', 'digits-too-high'],
    [/^Assuming the unusual practice of letting a last capital I mean 2 in a roman numeral\.?$/, () => 'ローマ数字の最後の大きい I を 2 と読みました（めずらしい書き方です）', 'roman-last-i'],
    [/^Errors in roman numerals: "([\s\S]*)"\. Interpreted as (.+), which should be written as (.+)\.$/, (m, p1, p2, p3) => 'ローマ数字の「' + p1 + '」は ' + p2 + ' と読みました（正しい書き方は ' + p3 + ' です）', 'roman-read-as'],
    [/^Error in roman numerals: ([\s\S]*?)\.?$/, (m, p1) => 'ローマ数字の書き方に誤りがあります：' + p1, 'roman-error'],
    [/^Unknown roman numeral: ([\s\S]*?)\.?$/, (m, p1) => '「' + p1 + '」はローマ数字ではありません', 'roman-unknown'],
    [/^':' in decimal number ignored \(decimal point detected\)\.?$/, () => '小数点がある数の「:」を無視しました', 'colon-ignored'],
    [/^(.+)\(\) lacks proper support interval arithmetic\.?$/, (m, p1) => p1 + '() は誤差の範囲（区間）を正しく扱えません', 'interval-support'],
    [/^The value is too high for the number of floating point bits \((.+)\)\.?$/, (m, p1) => '値が大きすぎて、' + p1 + ' ビットの浮動小数点数では表せません', 'float-bits'],
    [/^Unsupported base\.?$/, () => 'この基数（進数）は使えません', 'unsupported-base'],
    [/^overflow$/, () => '値が大きすぎて、このビット数に入りません', 'does-not-fit'],
    [/^Unknown RAID level$/, () => 'この RAID レベルはありません', 'raid-level'],
    [/^Syntax error at line (.+) near ([\s\S]*)$/, (m, p1, p2) => '「' + p2 + '」の近くの書き方に誤りがあります', 'giac-syntax'],
    [/^The function (.+) cannot be used in QCalc$/, (m, p1) => '関数「' + p1 + '」は QCalc では使えません', 'function-not-here'],
    [/^Communication with Giac failed \((.*)\)$/, (m, p1) => 'Giac とのやりとりに失敗しました（' + p1 + '）', 'giac-communication'],
    [/^Giac is not in this version of the app$/, () => 'この版のアプリには Giac が入っていません', 'giac-absent'],
    [/^Giac stopped unexpectedly$/, () => 'Giac が異常終了しました。式を簡単にしてお試しください', 'giac-stopped'],
    [/^Could not start Giac \((.*)\)$/, (m, p1) => 'Giac を起動できませんでした（' + p1 + '）', 'giac-not-started'],
    [/^(.+)\(\) requires that ([\s\S]+?)\.?$/, (m, p1, p2) => p1 + '() を計算できる条件：' + p2, 'requires-that'],
    [/^(?:A graph|A value given back as ans|The names a text uses)[\s\S]* cannot define or save anything[\s\S]*$/, () => 'ここでは定義や保存はできません。計算の入力欄で行ってください', 'nothing-defined-here'],
    [/^A calculation in Giac cannot define or save anything$/, () => 'Giac の計算では、定義や保存はできません', 'giac-keeps'],
  ];
  // a message of the engine or of the app's Java code, in the language of the user interface (in
  // English when the file of the language has no text for it)
  // ((2.0.0, the review of 12-07 15:52, 14 and 15) an operator the engine left out ("2+*3" worked out as 2 + 3): said plainly under the
  // answer, with what was worked out; while the expression still ends with an operator (being typed: "1,5+2,25/") it is not said, and
  // the answer under the field is pale
  const isMisplaced = (m) => QalcCore.answer.leftOut(m) !== null;
  function ignoredNote(msgs, parsed) {
    const m = (msgs || []).find(isMisplaced);
    if (!m) return '';
    const op = toDisplay(QalcCore.answer.leftOut(m) || '');
    return parsed ? trf('t.was-left-out-worked-out-as.c00a7c', '“{0}” was ignored: worked out as {1}', '「{0}」を無視して {1} として計算しました', op, groupText(toDisplay(String(parsed)), true)) : trf('t.was-left-out.ded6a9', '“{0}” was left out', '「{0}」を無視しました', op);
  }
  // (2.2.2) what an argument must be, in the words of the language: the engine puts it together from these pieces ("an integer >= 1 and <= 10"); the other languages: kinds of i18n-*.js
  const KIND_WORDS = {
    'a free value': '値',
    'that is nonzero': '（0 でない）',
    'that is rational (polynomial)': '（有理数か多項式）',
    'that fulfills the condition': '、条件：',
    'argument': '引数',
    'and': 'かつ',
    'or': 'または',
    'a rational number': '有理数',
    'a number': '数',
    'a real number': '実数',
    'an integer': '整数',
    'an unknown variable/symbol': 'x のような変数',
    'a text string': '文字列',
    'a date': '日付',
    'a vector with': '次の要素のベクトル：',
    'a vector': 'ベクトル',
    'a square matrix': '正方行列',
    'a matrix': '行列',
    'a valid function, unit or variable name': '関数・単位・変数の名前',
    'a valid function name': '関数の名前',
    'a valid unit name': '単位の名前',
    'a valid variable name': '変数の名前',
    'a valid file name': 'ファイルの名前',
    'a boolean (0 or 1)': '0 か 1',
    'an angle or a number (using the default angle unit)': '角度か数（角度の単位は設定のもの）',
    'name of a data property': 'データの項目の名前',
    'no properties available': '項目なし',
    'an object from': '次の表のもの：',
    'use': '指定：',
  };
  // (2.3.0, D-170 (23)) the names of the arguments in "You need at least 2 arguments (Value 1, Value 2) in function gcd()": those a function needs, which the engine
  // names, and all of them in the line "date(Year, [Month=1])" of the lists (syntaxText); the other languages: args of i18n-*.js. A number or a sign after a name stays ("Shape (α)"); n, k, X, Y, P, AWG and x1 are the same everywhere; one's own names stay
  const ARG_JA = {
    'Number of samples': '標本の個数',
    Ascending: '昇順', 'Start column': '始めの列', 'End row': '終わりの行', 'End column': '終わりの列', Dimension: '向き（1 行／2 列）', Multiset: '重複を数える', Strict: '真部分集合だけ',
    'Arithmetic shift using two\'s complement': '算術シフト（2の補数）', 'Bit width': 'ビット幅', 'Signed integer': '符号付き', 'Value for zero': '0の時の値', Mode: '方式',
    'Number of decimals': '小数の桁数', 'Rounding method': '丸めの方法', Variable: '変数', 'Exclude endpoints': '端を含めない', 'Uncertainty is relative': '相対的な不確かさ', Branch: '分枝',
    'Hurwitz zeta argument': 'フルヴィッツのゼータの引数', 'Quantile algorithm (as in R)': '分位数の求め方（Rと同じ番号）', Ceil: '上限', 'Number of values': '値の個数', Mean: '平均',
    'Standard deviation': '標準偏差', Month: '月', Day: '日', Calendar: '暦', Hour: '時', Minute: '分', Second: '秒', 'Day counting basis': '日数の数え方',
    'Financial function mode': '金融の関数の方式', 'Week begins on Sunday': '日曜始まり', 'Add time': '時刻も出す', 'Start date': '始めの日付', 'Set of digits': '数字の組',
    'Reverse conversion': '逆に変換', 'Two\'s complement': '2の補数', Packed: 'パック形式', 'Number of bits': 'ビット数', 'Number of exponent bits': '指数のビット数',
    'Position of sign bit': '符号のビットの位置', Encoding: '文字コードの種類', 'Use vector': 'ベクトルで返す', 'Precalculate expression': '先に式を計算', 'Dimension / Step size': '個数／間隔',
    'Use step size': '間隔で指定', 'Ending value': '終わりの値', 'Index variable': '番号の変数', 'Vector variable': 'ベクトルの変数', 'Row variable': '行の変数', 'Column variable': '列の変数',
    'Matrix variable': '行列の変数', 'Select first match': '最初の1つだけ', 'Add value column': '値の列を足す', 'Assume false if not true': '真でなければ偽とする', Category: '分類', Title: '題名',
    'With respect to': 'どの変数について', 'Variable value': '変数の値', 'Variable of integration': '積分の変数', 'Force numerical integration': '数値積分にする', 'Min iterations': '最小の反復回数',
    'Max iterations': '最大の反復回数', 'Initial condition: function value (y)': '初期条件のyの値', 'Initial condition: argument value (x)': '初期条件のxの値', Direction: '近づく向き',
    Precision: '精度', 'Lower bound': '下限', 'Upper bound': '上限', 'Bits (fraction part)': '小数部分のビット数', 'Always convert to': 'いつもこの形式へ', Stripes: 'ストライプの数', Word: '何番目の語',
    'Transfers per Clock Cycle': '1クロックの転送回数', 'Circle of confusion or sensor size': '許容錯乱円かセンサーの大きさ', 'Y values': 'yの値', Cumulative: '累積', 'Direction vector': '向きのベクトル',
    Type: '支払いの時期（0 期末／1 期首）', Guess: '見積もり', 'Desired future value': '目標の将来価値', 'Price variable': '価格の変数', Property: '項目',
    Filename: 'ファイルの名前',
    Vector: 'ベクトル', Index: '番号', Rows: '行数', Columns: '列数', Elements: '要素', Matrix: '行列', 'Start row': '始めの行', Replacement: '置き換える値', Row: '行', Column: '列',
    'Matrix/vector': '行列かベクトル', 'Row/index': '行か番号', 'Matrix or rows/columns': '行列か行・列の数', Value: '値', Function: '式', 'Matrices/vectors and variables': '行列・ベクトルと変数',
    Factor: '因数', Numerator: '分子', Denominator: '分母', Base: '底', Exponent: '指数', Steps: 'ずらす数', Factorial: '階乗の段の数', Number: '数', Position: '位置', 'First position': '始めの位置',
    'Last position': '終わりの位置', Polynomial: '多項式', 'Complex number': '複素数', 'Lower endpoint': '下端', 'Upper endpoint': '上端', Uncertainty: '不確かさ', Degree: '次数',
    Order: '次数（階数）', Angle: '角度', Radians: 'ラジアン', 'Integral point': '値を求める点', Argument: '引数', Data: 'データ', Percentile: 'パーセンタイル', Rate: '率', Year: '年', Timestamp: 'UNIX時刻',
    'First date': '始めの日付', 'Second date': '終わりの日付', Date: '日付', Days: '日数', Months: '月数', Years: '年数', 'Lunar phase': '月の位相', 'Binary number': '2 進数', 'Octal number': '8 進数',
    'Decimal number': '10 進数', 'Hexadecimal number': '16 進数', 'Roman number': 'ローマ数字', 'Bijective base-26 number': 'A〜Z の 26 進数', 'Binary-coded decimal number': '二進化十進数',
    'Floating-point number (binary)': '浮動小数点数（2 進）', Character: '文字', Text: '文字列', 'Text string': '文字列', Expression: '式', 'Original value': '元の値', 'New value': '新しい値',
    Min: '最小', Max: '最大', 'Starting value': '始めの値', 'Increment or Ending value': '増分か終わりの値', 'Initial value of counter': 'カウンターの始めの値', 'Counter variable': 'カウンターの変数',
    'For condition': '続ける条件', 'Counter update function': 'カウンターを進める式', 'Initial value': '始めの値', 'Do function': '繰り返す式', 'Value variable': '値の変数', 'Term expression': '項の式',
    'Lower limit': '下端', 'Upper limit': '上端', 'Factor expression': '因数の式', 'Element variable': '要素の変数', 'First element': '始めの要素', 'Last element': '終わりの要素', Condition: '条件',
    Name: '名前', 'Expression if condition is met': '条件が成り立つ時の式', 'Expression if condition is NOT met': '条件が成り立たない時の式', Message: 'メッセージ', Equation: '方程式',
    'Equation vector': '方程式のベクトル', 'Variable vector': '変数のベクトル', 'Value to approach': '近づける値', 'Initial estimate': '始めの見積もり', Latitude: '緯度', Longitude: '経度',
    Objects: '全体の個数', Size: '選ぶ個数', 'Number of elements': '要素の個数', Terms: '項', 'Non-negative value': '0以上の値', 'Bits (integer part)': '整数部分のビット数', Weight: '体重', Height: '高さ',
    'RAID level': 'RAIDの種類', 'Capacity of each disk': '1台の容量', 'Number of disks': '台数', 'Data Rate': 'データ転送速度', 'CAS Latency': 'CASレイテンシ', 'Focal Length': '焦点距離',
    'F-stop (aperture)': '絞り値（F値）', Distance: '距離', 'Diameter or Gauge': '直径か番手', Quartile: '四分位の番号', Decile: '十分位の番号', Bottom: '下限', Top: '上限', 'Rate parameter': '率（λ）',
    Sigma: 'σ', 'Trimmed percentage (at each end)': '両端で除く割合（%）', 'Winsorized percentage (at each end)': '両端で置き換える割合（%）', Weights: '重み', 'X values': 'xの値',
    'Number of successes': '成功の回数', 'Number of trials': '試行の回数', Probability: '確率', Scale: '尺度', Shape: '形状', 'Degrees of freedom': '自由度',
    'Degrees of freedom (numerator)': '自由度（分子）', 'Degrees of freedom (denominator)': '自由度（分母）', Location: '位置', Time: '時間', 'While condition': '続ける条件',
    'Value vector': '値のベクトル', 'Side A': '辺 a', 'Side B': '辺 b', 'Side C': '辺 c', Radius: '半径', 'Length of side': '1辺の長さ', Length: '長さ', Width: '幅',
    'Length of base': '底面の長さ', 'Width of base': '底面の幅', Cost: '取得価額', 'Salvage value': '残存価額', Life: '耐用年数', Period: '期', 'Interest rate': '利率', 'Number of periods': '期間の数',
    'Payment made each period': '毎期の支払額', 'Effective interest rate': '実効年利率', Periods: '期間の数', 'Face value': '額面', 'Settlement date': '受渡日', 'Maturity date': '満期日',
    'Price per $100 face value': '額面100あたりの価格', 'Discount rate': '割引率', 'Periodic interest rate': '1期の利率', 'Amortizement period': '返済の期', 'Present value': '現在価値',
    'Future value': '将来価値', 'Nominal interest rate': '名目年利率', Principal: '元金', 'Periods per year': '1年の期間の数', Investment: '投資額', Redemption: '償還額',
    'Decimal dollar': '小数のドル価格', 'Fractional dollar': '分数のドル価格', 'Denominator of fraction': '分数の分母', 'Issue date': '発行日', 'Annual rate of security': '証券の年利率',
    'First interest': '最初の利払日', 'Par value': '額面', Frequency: '年の利払い回数', Discount: '割引率', 'Annual yield': '年利回り', 'Coupon rate': '表面利率', 'Coupons per year': '年の利払い回数',
    'Market interest rate': '市場の利率', 'Demand function': '需要の式', Price: '価格', Element: '元素', Planet: '惑星'
  };
  function argName(s) {
    if (LANG === 'en') return s;
    const words = JA ? ARG_JA : I18N.args || {};
    return own(words, s) || s.replace(/^arg(?=\d$)/, 'Argument ').replace(/^(.+?)( \d)?( \([^ )]{1,4}\))?$/, (m, w, n, sign) => {
      const t = own(words, w);
      return t ? t + (n || '') + (sign ? (JA || LANG === 'zh-TW' ? sign.replace(' (', '（').replace(')', '）') : LANG === 'ko' ? sign.trim() : sign) : '') : m;
    });
  }
  const argNames = (list) => list.split(', ').map(argName).join(JA || LANG === 'zh-TW' ? '、' : ', ');
  function kindText(kind) {
    const words = JA ? KIND_WORDS : I18N.kinds || {}, keys = Object.keys(words).sort((a, b) => b.length - a.length).map((k) => k.replace(/[()/]/g, '\\$&'));
    if (!keys.length) return kind;
    // (what is in "…" is an expression or a name: only "argument" is a word there)
    return kind.replace(/, (?=or\b)/g, ' ').split(/("[^"]*")/).map((s, i) => (i % 2 ? s.replace(/\bargument\b/g, () => words.argument)
      : s.replace(new RegExp('\\b(?:' + keys.join('|') + ')(?!\\w)', 'g'), (w) => words[w]).replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/：:/g, '：').replace(/ (?=[（、，])/g, ''))).join('');
  }
  // (the bounds of a 32- or 64-bit integer in "must be an integer >= -9223372036854775808 and <= …" say nothing to a person)
  const NO_BOUNDS = / (?:and )?(?:>= -(?:9223372036854775808|2147483648)|<= (?:9223372036854775807|18446744073709551615|2147483647|4294967295))\b/g;
  // (the note of a line, in the language of now: qc-one.js)
  const lineMessage = (m) => QC.said.again(m, trf, localMessage);
  function localMessage(text) { const t = engineMessage(text); return t !== text ? QC.said.keep(t, text) : t; }
  function engineMessage(text) {
    if (typeof text !== 'string') return text;
    if (/^Argument \d/.test(text)) text = text.replace(NO_BOUNDS, '');
    // ((2.2.0) English: the engine's text, but where the table has an English one of its own (log-base))
    if (LANG === 'en') { for (const [re, , , en] of MESSAGES) { const m = en ? re.exec(text) : null; if (en && m) return en(...m); } return text; }
    for (const [re, ja, name] of MESSAGES) {
      const m = re.exec(text);
      if (!m) continue;
      if (name === 'too-few-arguments') m[2] = argNames(m[2]);
      if (JA) return ja(...m);
      const f = I18N.messages && Object.prototype.hasOwnProperty.call(I18N.messages, name) ? I18N.messages[name] : null;
      if (name === 'argument-kind') m[4] = kindText(m[4]);
      return typeof f === 'function' ? f(...m.slice(1), localMessage) : text;
    }
    return text;
  }
  // (1.16.0, the review of 11-24, C5) a result that is the calculation itself, left undone by the engine without a message: said
  // instead of "= [1  2] + [1  2  3]" or "= factorial(−1)"
  // A result that is not an answer (the reviews of 11-24: C5, H8; (5): F1, G1–G4, G8): said as "Could not calculate (why)" and not
  // made a line; a line that uses it by #12 or ans gets the same, as its answer has it too. expr: what the engine was given.
  // Kept as they are: the answers of solve (x = …) and the answers that are right as symbols (sin(x), √(2), ln(2) ≈ 0.69…).
  // (1.16.0, the owner's note of 11-24 13:13) the reason with the expression it is about ("gamma(−1) is a point with no value"),
  // not the examples of the owner's note in brackets in brackets; a long expression: the reason alone
  const SAY_MAX = 24;
  const sayable = (x) => { const v = String(x || '').trim(); return v && v.length <= SAY_MAX && !/\d[.,]\d{5,}/.test(v) ? v : ''; };
  const POLE = (x) => (sayable(x) ? trf('t.could-not-calculate-is-a.4a3e60', 'Could not calculate: {0} is a point with no value', '計算できませんでした（{0} は値のない点です）', sayable(x)) : tr('t.could-not-calculate-it-is-a.fcf1ac', 'Could not calculate: it is a point with no value', '計算できませんでした（値のない点です）'));
  const UNDEFINED = (x) => (sayable(x) ? trf('t.could-not-calculate-is-not.f344da', 'Could not calculate: {0} is not defined', '計算できませんでした（{0} は定まりません）', sayable(x)) : tr('t.could-not-calculate-it-is.feedb3', 'Could not calculate: it is not defined', '計算できませんでした（定まりません）'));
  // the call of the function f in an expression as typed (tan(pi/2) + 1 → tan(π/2)), as shown above the input field
  function typedCall(expr, f) {
    const c = QalcCore.asks.calls(String(expr || ''), f)[0];
    return c ? prettyExpr(toDisplay(c.text)).replace(/(^|[(,\s])-(?=[\d(πp])/g, '$1−') : '';
  }
  const TOO_LARGE = () => tr('t.could-not-calculate-the.afbc36', 'Could not calculate: the number is too large', '計算できませんでした（大きすぎます）');
