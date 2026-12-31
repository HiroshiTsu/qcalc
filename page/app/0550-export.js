  // -------------------------------------------------------------- export
  // The history as a CSV file (UTF-8 with a byte order mark, which Excel needs to read it as UTF-8):
  // date and time, expression, result as shown, and the value as a plain number when it is one.
  // ((R2, 2.2.0) the lines to write given (the history when none): the form HIST_CSV below writes and reads them)
  function historyCsv(rows0) {
    const cell = (v, guard) => {
      let t = String(v == null ? '' : v);
      if (guard && /^[=+\-@\t\r]/.test(t)) t = "'" + t; // not read as a formula by spreadsheets
      return '"' + t.replace(/"/g, '""') + '"';
    };
    const z = (n) => String(n).padStart(2, '0');
    const when = (t) => { const d = new Date(t); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); };
    // (1.12.0) with a decimal comma the cells are separated by ";", as spreadsheets in such regions
    // (Excel in German, French, Spanish …) read a CSV file, and the numbers have the decimal comma
    const sep = commaMode ? ';' : ',';
    // ((1.17.1, item 13) and ★ and the note of each line, which "Read a history file" takes back)
    // ((1.17.1, the review of 11-29 18:44, M3) and the number of each line (#), so that "#12" in an expression read back points at the
    // same line: the lines read get numbers of their own, and the references are changed to them)
    // ((2.1.0, fix/tool-lines-csv, B-10 A06, the owner's choice A of 12-13) and the tool of a line of a tool of IT, CAD or AR (its id), so that
    // it comes back as such a line: its answer a text, not a value (until then it came back as a calculation, and an answer such as 1010
    // in base 2 was the value 1010 for #n and ans); the number of such a line is empty (a spreadsheet took 1010 as a number too)
    // ((2.1.0, fix/csv-kept-values, B-10 R6-03: ChatGPT's sixth review of 12-14) and, with the version of this form in their headings, the
    // kind of a line ("noans": a value kept from a tool, not the engine's ans) and the value it gives #n when it is shown rounded (its
    // input, 100/3 of a unit price shown 33.3), when it is plain arithmetic of numbers (histValueOk); read back by "Read a history file"
    // (until then a unit price kept and read back was 33.3 for #n and became ans)
    const rows = [[tr('t.date.eb9a4b (time)', 'Date', '日時'), tr('t.expression.97b695', 'Expression', '式'), tr('t.result.5faa59', 'Result', '結果'), tr('t.number.b7baa1', 'Number', '数値'), '★', tr('t.memo.1fd79b', 'Memo', 'メモ'), '#', tr('t.tool.9a830c', 'Tool', '道具'), HIST_KIND, HIST_VALUE, HIST_CONTEXT].map((x) => cell(x)).join(sep)];
    for (const h of rows0 || history) {
      if (!h || typeof h !== 'object' || typeof h.expr !== 'string') continue;
      const shown = displayResult(h).replace(/^= /, '');
      const value = histValueCell(h);
      rows.push([h.t ? when(h.t) : '', cell(h.tool ? (h.icon || '') + ' ' + (h.tin || '') : toDisplay(h.expr), true), cell(shown, true), h.tool ? '' : decSign(plainNumber(h)), h.star ? '★' : '', cell(h.note || '', true), h.n || '', h.tool || '', histKindCell(h), cell(value, true), csvContext(h)].map((x, i) => (i === 1 || i === 2 || i === 5 || i === 9 ? x : cell(x))).join(sep));
    }
    return '\ufeff' + rows.join('\r\n') + '\r\n';
  }
  // The value of a decimal result as a number that spreadsheets read ("-0.6666666667"), or "".
  // ((2.2.1, ChatGPT's 3rd review, A11) written as the table copy writes a number (sheetNumber, 0400): an exponent with its sign (1.50E+8;
  // 4.2E7 as 4.2E+7) and a power of ten shown 1.0 × 10⁵ or 2.5 × 10^−3 (1.0E+5, 2.5E-3). Until then the column was empty for them (only
  // "E-" was taken); "1.5 × 100 m" is still a product with a unit, not a number
  // ((2.2.1 stage 4, §4) read as the core reads a written number (QalcCore.numbers.writtenNumber), as the table copy and the statistics)
  function plainNumber(h) {
    if (typeof h.result !== 'string' || h.cmp || h.cut || Number(h.base) !== 10) return ''; // num-ok: count
    return QalcCore.numbers.writtenNumber(lastForm(h.result)) || '';
  }
  // ---- (1.17.1, item 13 of the list for 1.17: the owner's wish of 11-24, the choice of 11-29) a history file read back, QCalc Pro as
  // exporting. A CSV file of "Export the history" in any of the 10 languages (its header, 1.22.0), "," between the cells or ";" with the decimal
  // comma, with or without ★ and Memo (1.17.1). Each time: added at the end, or in the place of the history (Undo for a while). The
  // answers are kept as in the file, not worked out again (the rates, now, the settings of then); a line with the same time (minute)
  // and expression as one already there is not added again. The history keeps 300 lines (and those with ★), as always.
  let histImport = false;
  // ((1.17.1, the review of 11-29 18:44, M1) the file picker is no longer for the history: a file came, the picker was closed without
  // one, or another "Open a file" / "Read a CSV file" was tapped)
  function clearHistImport() {
    histImport = false;
    if (store.get('qalc.histimport', 0)) store.persist('qalc.histimport', 0);
  }
  function importHistory() {
    if (!hasPro()) { proPrompt(tr('t.reading-a-history-file-is-a.4a51f0', 'Reading a history file is a QCalc Pro feature', '履歴の読み込みは QCalc Pro の機能です'), 'export'); return; }
    histImport = true;
    store.persist('qalc.histimport', clock.now()); // (the page loaded again while the file picker is open: the file is still for the history)
    openImportFile();
  }
  const HIST_HEAD = {
    date: ['date', '日時', 'datum', 'fecha', '날짜와 시간', '日期時間', 'data', 'tanggal'], expr: ['expression', '式', 'ausdruck', 'expresión', '식', '運算式', 'espressione', 'expressão', 'ekspresi'],
    result: ['result', '結果', 'ergebnis', 'resultado', 'résultat', '결과', 'risultato', 'hasil'], star: ['★'], note: ['memo', 'メモ', 'notiz', 'nota', 'note', '메모', '筆記', 'catatan'],
    no: ['#'], tool: ['tool', '道具', 'werkzeug', 'herramienta', 'outil', '도구', '工具', 'strumento', 'ferramenta', 'alat'] // ((2.1.0, B-10 A06))
  };
  // ((2.1.0, fix/csv-kept-values, B-10 R6-03) the two columns of the form of 2.1 (not translated: their headings say the version of the form;
  // a later form can be told by them), and a value of a line as the file may give it: plain arithmetic of numbers (digits, a decimal
  // point, an exponent of a number, + − × / and parentheses), 2,000 characters at most; nothing else of a file is used as an expression
  // for #n (a file's text is not worked out on its own)
  const HIST_KIND = 'QCalc 2.1 kind', HIST_VALUE = 'QCalc 2.1 value';
  // ((2.2.0, ChatGPT's 2nd review, QRF-54) a column at the end that 2.2 writes and reads: v1|angle|ans … ans5 of the line (its numbers, ":" between)|r
  // (shown rounded). Read back, ans … ans5 go to the new numbers of those lines, or 0 ("no longer in the history") for a line not read,
  // and the angle is the line's own: until then a deleted ans became the line above it (#2 = 101 read as (2) + 1) and sin(30) worked out
  // in degrees took the angle of now. A file without the column is read as before; the column takes part in finding lines already there
  const HIST_CONTEXT = 'QCalc 2.2 context';
  function csvContext(h) {
    if (h.tool) return '';
    const angle = ['deg', 'gra', 'rad'].includes(h.angle) ? h.angle : '';
    const ids = Array.isArray(h.ansAt) ? h.ansAt.join(':') : '-';
    return 'v1|' + angle + '|' + ids + '|' + (h.shownRound ? 'r' : '');
  }
  function readContext(h, t) {
    const m = /^v1\|(deg|gra|rad|)\|([^|]*)\|(r?)$/.exec(t);
    if (!m) return false;
    if (m[2] !== '-') {
      const ids = m[2] ? m[2].split(':') : [];
      if (ids.length > 5 || ids.some((n) => !/^-?\d{1,9}$/.test(n))) return false;
      h.ansAt = ids.map(Number);
    }
    if (m[1]) h.angle = m[1]; else delete h.angle;
    if (m[3] && h.noans && h.approx && h.input) h.shownRound = true;
    else delete h.shownRound;
    return true;
  }
  function mapSnapshot(a, map) { return a.map((n) => n > 0 ? map.get(n) || 0 : 0); }
  const HIST_FORM = /^qcalc (\d+)\.(\d+) (kind|value)$/;
  // ((2.1.0, fix/fit-formula, B-10 R6-05) the expression of a line of the kind "formula" (a line or curve of a regression: 2x, 1.5 + 0.3x,
  // 2 e^(0.69x), 3 + 2 ln(x)) taken from a file for #n: numbers, x, + − × / ^, parentheses, e and ln only, 600 characters at most
  const FIT_FORM = /^(?:[0-9.xEe+\-−×*·\/^()\s]|ln)+$/;
  const fitFormOk = (t) => typeof t === 'string' && t.length <= 600 && /x/.test(t) && FIT_FORM.test(t);
  const histArith = (t, wide) => QalcCore.arith.fractionOf(t, wide); // (the value as a fraction of whole numbers, or null; moved to core/src/arith.ts, NG-617)
  const histValueOk = (t) => !!histArith(t);
  // ((NG-617) the value of a line kept from a tool: with the unit of its answer, (15625/25146) mi of 0.62137119 mi; and whether the answer says it itself, before "≈" or
  // "=" with no decimal: 4π ≈ 12.5664, 22 m³ = 22000 L: that is what #n takes then, and nothing is written beside it)
  const saysExact = (h) => { const a = QalcCore.answer.firstForm(String(h.result)); return a !== String(h.result).trim() && !/\d\.\d/.test(a); };
  const keptValueOk = (h) => { const [v, u] = QalcCore.arith.unitTail(h.input), [res, w] = QalcCore.arith.unitTail(h.result); return u === w && histValueFits(v, res, h.shownHow, true); };
  // ((ChatGPT's 2.1.1 review of 12-15, QRF-28) the longest expression a tool writes, so that every line it keeps is read back from the file:
  // the price with its four boxes (price, tax, two discounts), each with the most a box takes (QalcCore.numbers.LIMITS.input significant
  // digits, written with zeros at most twice that, a sign and a decimal point), and the words around them
  const HIST_EXPR_MAX = 4 * (2 * QalcCore.numbers.LIMITS.input + 2) + 1000;
  // ((ChatGPT's final review of 12-15, QRF-22) an exact decimal kept from a tool (the price, the split: "1648", or 200,001 digits) is written
  // to the file and read back as it is, every digit: checked as a decimal by the core, not as a JavaScript number (a value of about 400
  // digits was Infinity and one of more than 2,000 characters NaN, so the file lost it and #n used the answer shown after reading it back)
  const histDec = (t) => typeof t === 'string' && !!QalcCore.numbers.parseDec(t.replace(/^−/, '-'));
  // ((2.1.0, fix/csv-results, B-10 C1) the kind of a line in the file: words parted by a space, "noans" (a value kept from a tool, not ans)
  // or "formula" (a regression's, R6-05), and "cmp" (the answer of an equation or a comparison, "x = 2 or x = −2", which #n gives as its
  // value: its solutions [2  −2]); "" for a calculation
  // ((2.2.0, fix/result-rounding, QRF-30) and how a kept value was shown rounded when not to the nearest: "down" or "up" (read back by
  // parseHistoryFile; a file of 2.1 has neither: to the nearest, as before)
  // ((2.2.1, ChatGPT's 3rd review, A6) and "cut": an answer cut with … (fitHistory, an answer too long), which #n cannot use (read back, a
  // file without the word, written before 2.2.1, is known by its …)
  // ((2.4.0, R06, ChatGPT's review of 2.3.1) and "stale": the line says that its answer may be out of date, or that it was not worked out again. Read back it had no such word: 3, of #1 + 1
  // with #1 edited to 4, was a good answer. (A word of this column that a version does not know is passed over by it, 2.1 to 2.3; a sign in the context column would have the file refused.)
  // The words of the note are made again in the language of now; the reason of the one not worked out again is not in the file
  const histStale = (h) => (h.msgs || []).some((m) => m && (m.stale || m.notAgain));
  // ((2.4.0) and "own:a:b", the names in it that the user had defined: read back without the line of a := 5, a × b worked out again was "2 a", two ares, on a phone that has no a
  const histOwn = (h) => { const l = [...new Set(((h.uses && h.uses.own) || []).concat(h.own || []))].filter((x) => /^[\p{L}\p{N}_]+$/u.test(x)).sort(); return l.length ? 'own:' + l.join(':') : ''; }; // regex-ok: the letters of a name
  const histKindCell = (h) => (h.tool ? (h.noans && histValueCell(h) ? (h.approx ? (Array.isArray(h.near) ? 'noans about' : 'noans near') : 'noans') : '') : [h.noans ? (h.formula ? 'formula' : h.isans ? 'noans ans' : 'noans') : '', h.cmp ? 'cmp' : '', h.shownHow === 'down' || h.shownHow === 'up' ? h.shownHow : '', h.cut ? 'cut' : '', histStale(h) ? 'stale' : '', histOwn(h)].filter(Boolean).join(' '));
  // a list of numbers in brackets, the value of an equation's answer ([2  −2]; a matrix [1  2; 3  4])
  const HIST_NUM = '[−-]?\\d+(?:\\.\\d+)?(?:E[+−-]?\\d+)?';
  const HIST_VEC = new RegExp('^\\[\\s*' + HIST_NUM + '(?:(?:\\s+|\\s*;\\s*)' + HIST_NUM + ')*\\s*\\]$', 'i');
  // the value of a line that the file writes in its column "QCalc 2.1 value" (what #n takes: a value kept from a tool, the exact value of an
  // answer when it is plain arithmetic or a decimal, the solutions of an equation), or ''. ((2.2.1, A1) also what the lines of a file and of
  // the history are compared by, histSameLine)
  const TOOL_VALUE = /^\d{1,15}$/; // ((NG-735) the number of a tool's line: 1 (true), |A| = 3)
  const histValueCell = (h) => (h.tool ? ((h.noans ? Bridge.TOOL_NUM : TOOL_VALUE).test(h.input) ? h.input : '') : typeof h.input === 'string' && !(h.noans && saysExact(h)) && ((h.noans && !h.formula && !h.cmp && keptValueOk(h)) || histDec(h.input) || histValueOk(h.input) || (h.cmp && HIST_VEC.test(h.input))) ? h.input : '');
  // the value of an equation's answer ("x = 2", "x = 2 or x = −2"): its solutions (2, [2  −2]), each the number after an "=" of the
  // answer, in order (a value that is not so is not taken)
  function histSolFits(t, res) {
    const want = String(res).split('=').slice(1).map((p) => (new RegExp('^\\s*(' + HIST_NUM + ')(?:\\s|$)', 'i').exec(p) || [])[1]);
    if (!want.length || want.some((x) => !x) || String(t).length > 2000) return false;
    const v = /^\[(.*)\]$/.exec(String(t).trim()), got = v ? v[1].trim().split(/\s*;\s*|\s+/) : [String(t).trim()];
    // ((2.2.1, ChatGPT's 3rd review, A4) compared as decimals, exactly (1.50E+2 is 150): until then as JavaScript numbers, so a solution
    // changed by one at 2^53 (9007199254740993 for 9007199254740992) was taken, and 1E400 was 2E400 (both Infinity)
    const num = (x) => String(x).replace(/−/g, '-');
    return (v ? HIST_VEC.test(String(t).trim()) : new RegExp('^' + HIST_NUM + '$', 'i').test(got[0])) && got.length === want.length && got.every((g, i) => QalcCore.numbers.decEq(num(g), num(want[i])));
  }
  // (the value v of a file's line and its answer as kept (res: "33.3", "1458", "0.3333333333"): v is within half a unit of the last
  // digit shown of the answer)
  // (how: how the answer was shown rounded, 'down' or 'up' (QRF-30); else to the nearest)
  function histValueFits(t, res, how, wide) {
    // ((2.2.0, QRF-33) a profit shown with its sign, "+0円": the "+" is not part of the number)
    const sh = String(res).replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/^\+/, '').replace(/[^\d.E+\-^]+$/i, '').replace(/×10\^([+-]?\d+)$/, 'E$1');
    const mode = how === 'down' || how === 'up' ? how : 'near';
    // ((QRF-22) an exact decimal: compared with the answer shown exactly (its rounding, digit by digit; "m × 10^e" read as the decimal)
    if (histDec(t)) return QalcCore.numbers.fitsShown(t.replace(/^−/, '-'), sh, mode);
    // ((2.2.1, A13) arithmetic: its fraction n/d (histArith) against the decimal shown r and the unit u of its last digit, as whole numbers
    // (the rule of fitsShown: to the nearest |v − r| ≤ u/2; down and up the size of v from that of r by less than u, the signs the same).
    // ((2.1.0, B-10 R6-06) an integer shown with fewer significant digits ends in zeros: 1,600 of 1,648 (2 digits) is within 50)
    const v = histArith(t, wide), m = /^-?(\d+)(?:\.(\d+))?(?:E([+-]?\d+))?$/i.exec(sh), r = m ? QalcCore.numbers.parseDec(sh) : null;
    if (!v || !r) return false;
    const zeros = m[2] || !/[1-9]/.test(m[1]) ? 0 : m[1].length - QalcCore.numbers.cutZeros(m[1]).length, ue = r.e + zeros, low = r.e < 0 ? r.e : 0;
    if (-low > QalcCore.numbers.LIMITS.input || ue - low > QalcCore.numbers.LIMITS.input) return false; // (a power of ten too large to make)
    const p10 = (k) => 10n ** BigInt(k); // num-ok: count (places, bounded above)
    const a = v[0] * p10(-low), b = r.m * p10(r.e - low) * v[1], u = p10(ue - low) * v[1];
    const abs = (x) => (x < 0n ? -x : x);
    if (mode === 'near') return 2n * abs(a - b) <= u;
    if (r.m !== 0n && (a < 0n) !== (r.m < 0n)) return false;
    const d = mode === 'down' ? abs(a) - abs(b) : abs(b) - abs(a);
    return d >= 0n && d < u;
  }
  // ((2.1.0, fix/tool-lines-csv, B-10 A06) a line of a tool read from a history file: { tool, icon, tin } from the tool's column (its id, the
  // icon and the input from the expression's cell "🔢 255"), or, in a file written before that column (2.0.0 to 2.1.0), from the icon of a
  // tool at the start of the expression's cell, followed by a space (no calculation begins so); else null
  const TOOL_ID = /^[a-z0-9][a-z0-9_-]{0,39}$/;
  function histToolFromFile(cellExpr, cellTool) {
    const e = String(cellExpr || ''), id = String(cellTool || '').trim();
    const sp = e.indexOf(' ');
    const icon = sp > 0 && sp <= 8 ? e.slice(0, sp) : '';
    const iconOf = (x) => icon && (icon === '◆' || TOOLS.some((t) => t[2] === icon)) ? icon : '';
    if (id) {
      if (!TOOL_ID.test(id)) return null;
      const t = TOOLS.find((x) => x[0] === id), i = iconOf();
      return i ? { tool: id, icon: i, tin: e.slice(sp + 1) } : { tool: id, icon: t ? t[2] : '◆', tin: e };
    }
    // (an icon of the tools (addToolLine: that of the tool, or ◆); two tools share 📏 and ⏱: the one whose lines are kept, of IT)
    const t = TOOLS.find((x) => x[0] === ({ '📏': 'ruler', '⏱': 'sysperf' })[icon]) || TOOLS.find((x) => x[2] === icon);
    if (!t && icon !== '◆') return null;
    return { tool: t ? t[0] : 'unknown', icon, tin: e.slice(sp + 1) };
  }
  // (the expression of a line as the lines of a file and of the history are matched: a line of a tool by its tool and input)
  // ((2.2.1, NG-614) .8 and 0.8 are one: with the decimal comma π.8 is written π0,8)
  // ((2.3.0, NG-619) and the "," and the two spaces between the entries of a matrix are one: [1,2,3] shown with the decimal comma, and so
  // written, is [1  2  3]: toDisplay. A line said not to come back the same, and added a second time)
  const exprForm = (e) => QalcCore.lex.withZeros(mapSeps(String(e), (c, i, inB) => (c === ',' && inB ? '  ' : c)).replace(/ {3,}/g, '  '));
  const histKeyExpr = (h) => (h.tool !== undefined ? '\u0001' + h.tool + '\u0001' + (h.tin || '') : exprForm(h.expr));
  // a text written with the decimal comma (";" between arguments) → the engine's form ("." and ",")
  function histFromComma(x) {
    return mapSeps(x, (c, i, inB) => {
      if (c === ',') return QalcCore.lex.commaPoint(x, i) ? '.' : ',';
      if (c === ';') return inB ? ';' : ',';
      return c;
    });
  }
  // a result as written in the file (as shown then: groups of digits, perhaps a decimal comma) → as the history keeps it
  // ((2.1.0, fix/csv-results, B-10 C1: ChatGPT's sixth review of 12-14) inside a vector or a matrix ([1 2 3], [1 2; 3 4]) a plain space
  // between digits parts its numbers (QCalc writes two; a file made by hand may have one): there only the spaces of groups (no-break,
  // thin) are taken out ("[1 2 3]" became "[123]"); elsewhere every one, as before (1 234 is 1234)
  function histFromFile(t, comma) {
    let x = String(t || '').trim().replace(/\[[^[\]]*\]|[^[]+|\[/g, (p) => p.replace(p[0] === '[' && p.length > 1 ? /(\d)[   ](?=\d)/g : /(\d)[    ](?=\d)/g, '$1'));
    if (comma) x = x.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1');
    else x = x.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
    return comma ? histFromComma(x) : x;
  }
  // ((1.17.1, the review of 11-29 18:44, M2) an expression as written in the file → as the history keeps it. An expression is written
  // without groups of digits (toDisplay adds none), so none is taken out: max(1,234) became max(1234), round(2.5,100) round(2.5100)
  // and [1 2 3] [123], when the groups of a result were taken out of it too)
  function histExprFromFile(t, comma) {
    const x = String(t || '').trim();
    return unApart(comma ? histFromComma(x) : x); // ((2.3.0, NG-902) the EM SPACE that stands for a "," in [1, s] is the "," again (unApart, NG-545)
  }
  // the key of a line for "already in the history": the minute and the expression, with the numbers of its references left out
  // (they change when lines are read back, M3)
  const histMinute = (h) => Math.floor((Number(h.t) || 0) / 60000);
  // ((2.1.0, fix/hist-csv-refs, B-10 A01) the lines of a file that are in the history already: a line of the file is one when the minute
  // and the expression are the same, its references (#n of the file) written as the numbers of the history through the lines of the file
  // above it that were found (a reference to a line of the file not found, or not in the file, is never the same). Lines that are the same
  // in every way are taken in order. Until then the references were all "#" in the comparison: with 10, 20, #1 + 1 in the history, the
  // file's #2 + 1 was taken for #1 + 1, not added, and the file's #4 × 2 (42) became #3 × 2, shown 42 and 22 when worked out again.
  // Map: a line of the file → the line of the history it is
  // ((2.1.0, fix/csv-append-answers, B-10 R6-04: ChatGPT's sixth review of 12-14) and only when the answer is the same too, with its ≈ (and
  // the kind of line: a calculation, or a line of a tool with its answer as a text), and the memo when the file has one (a memo of the file
  // not in the history is not lost): the minute and the expression only find the lines to compare. Until then the file's ans + 1 = 9 was
  // taken for the history's ans + 1 = 2 of the same minute and dropped, and the file's #2 × 2 (18) became the history's #2 × 2: shown 18,
  // 4 when worked out again. A line that is not the same, or not known to be, is added as a line of its own (a new number); the Map has
  // .differ: the lines of the file with lines of the same minute and expression in the history and another answer (said, J6-01)
  function histFileSame(lines, hist, numbered) {
    const byKey = new Map();
    for (const h of hist) { const k = histMinute(h) + '|' + histKeyExpr(h); if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(h); }
    const nos = new Map(), same = new Map(), taken = new Set(), differ = new Set(); // cache-ok: work (one file)
    const present = new Map(hist.map((x) => [x.n, x.n]));
    for (const h of lines) {
      let ok = true;
      const e = h.tool !== undefined ? histKeyExpr(h) : replaceRefs(exprForm(h.expr), (all, k) => {
        const to = k === '?' || !numbered ? undefined : nos.get(Number(k)); // num-ok: index
        if (to === undefined) { ok = false; return all; }
        return '#' + to;
      });
      if (!ok) continue;
      const cands = (byKey.get(histMinute(h) + '|' + e) || []).filter((x) => !taken.has(x));
      const snapshot = Array.isArray(h.ansAt) ? mapSnapshot(h.ansAt, nos) : null;
      const c = cands.find((x) => histSameLine(x, h, snapshot, present));
      if (!c) { if (cands.length) differ.add(h); continue; }
      taken.add(c); same.set(h, c);
      if (h.old) nos.set(h.old, c.n);
    }
    same.differ = differ;
    return same;
  }
  // ((2.1.0, R6-04) a line of the history and a line of a file of the same minute and expression: the same line? Its answer as "Export
  // the history" writes it (≈ or =, the answer in the format of now) read as a file is read, or as the history keeps it, is the file's; the
  // memo of the file is none or the same)
  function histAnswerKey(h) {
    if (h.tool !== undefined) return 'tool|' + String(h.result || '');
    let res = displayResult(h), approx = false;
    if (/^≈\s*/.test(res)) { approx = true; res = res.replace(/^≈\s*/, ''); } else res = res.replace(/^=\s+/, '');
    return (approx ? '≈|' : '=|') + histFromFile(res, commaMode);
  }
  // ((2.2.1, stage 4, K6) the line of the file and the line there: one judgement in the core (QalcCore.history.sameRow: the answer, a value kept
  // from a tool, the value #n takes (A1), the memo (A2), the angle (QRF-54), ans (B-10 A02)); the page gives what it shows of the line there.
  // ★ only on the file's line is put on the line there when the file is added (readHistoryFile); ★ only on the line there stays
  const histSameLine = (x, h, snapshot, present) => QalcCore.history.sameRow(x, h, { answer: histAnswerKey(x), value: h.fileVal ? histValueCell(x) : '',
    ans: snapshot ? [Array.isArray(x.ansAt) ? mapSnapshot(x.ansAt, present) : null, snapshot] : null });
  // ((1.17.1, the review of 11-29 18:44, M3) the lines read get numbers of their own (never given twice, as always), and "#12" in their
  // expressions is changed to the new number of the line that was #12 in the file (or of the same line already in the history). A
  // reference to a line that is not in the file, or any reference in a file without the column "#" (written before 1.17.1), becomes
  // "#?": the line then says that the line it used is not in the history, instead of pointing at another line with that number
  function renumberRead(added, kept, numbered) {
    const map = new Map(); // cache-ok: work (one file)
    for (const h of added) { h.n = ++histNo; if (numbered && h.old) map.set(h.old, h.n); }
    for (const [old, n] of kept) if (numbered && !map.has(old)) map.set(old, n);
    store.persist('qalc.histno', histNo);
    for (const h of added) {
      if (lineRefs(h.expr).length) h.expr = replaceRefs(h.expr, (all, k) => (k === '?' ? all : map.has(Number(k)) ? '#' + map.get(Number(k)) : '#?')); // num-ok: index
      delete h.old;
      if (Array.isArray(h.ansAt)) h.ansAt = mapSnapshot(h.ansAt, map);
      delete h.contextKnown;
      delete h.kindKnown; // ((B-10 R6-03) only for the comparison
      delete h.fileVal; // ((2.2.1, A1) the same
    }
  }
  // "2026-11-29 14:28" (as written), also "2026/11/29 14:28" and with seconds; the time of the phone
  function histTimeFromFile(t) {
    const m = /^\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?\s*$/.exec(String(t || ''));
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime();
    return isFinite(d) ? d : null;
  }
  // the lines of a history file: { lines, bad } or { error }
  function parseHistoryFile(text) {
    text = String(text).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
    const first = text.slice(0, text.indexOf('\n') < 0 ? text.length : text.indexOf('\n')).replace(/"[^"]*"/g, '');
    const comma = first.split(';').length > first.split(',').length; // (";" between the cells: written with the decimal comma)
    const rows = importCsvRows(text).filter((r) => r.some((c) => String(c).trim()));
    if (rows.length < 2) return { error: rows.length ? 'histformat' : 'empty' };
    const head = rows[0].map((c) => String(c || '').trim().toLowerCase());
    const col = {};
    for (const k of Object.keys(HIST_HEAD)) col[k] = head.findIndex((c) => HIST_HEAD[k].indexOf(c) >= 0);
    if (col.expr < 0 || col.result < 0) return { error: 'histformat' };
    // ((2.1.0, B-10 R6-03) the columns of the form of 2.1, by their headings (a form of 2.1 or later of 2.x); none: written before 2.1
    for (const k of ['kind', 'value']) col[k] = head.findIndex((c) => { const m = HIST_FORM.exec(c); return !!m && m[3] === k && +m[1] === 2 && +m[2] >= 1; });
    col.context = head.indexOf(HIST_CONTEXT.toLowerCase());
    // ((2.2.1, ChatGPT's 3rd review, A3, D-077) a number given to two lines of the file (1 and 01 are one number) is a file made or changed
    // by hand: refused whole, before anything is read, matched or numbered (the history and its next number stay as they are). Until
    // then the later line took the number: "#1 + 1" of the file used the line numbered 01 (7), not the line 1
    if (col.no >= 0) {
      const seen = new Set();
      for (let i = 1; i < rows.length; i++) {
        const id = String(rows[i][col.no] || '').trim().replace(/^0+(?=\d)/, '');
        if (!/^\d{1,9}$/.test(id) || id === '0') continue;
        if (seen.has(id)) return { error: 'histtwice ' + id }; // (LF-3: said so; the words were that the file has no columns Expression and Result)
        seen.add(id);
      }
    }
    const unguard =(c) => String(c || '').trim().replace(/^'(?=[=+\-@\t\r])/, ''); // (the ' written before =, +, - and @ for spreadsheets)
    const lines = [];
    let bad = 0;
    const now = clock.now();
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const t0 = col.date >= 0 ? histTimeFromFile(r[col.date]) : null;
      // ((2.1.0, B-10 A06) a line of a tool: as the tool kept it (its answer a text, not a value), with its star, memo and number
      const tl = histToolFromFile(unguard(r[col.expr]), col.tool >= 0 ? r[col.tool] : '');
      if (tl) {
        const ans = unguard(r[col.result]);
        if (!ans || ans.length > 4000) { bad++; continue; }
        const h = { tool: tl.tool, icon: tl.icon, tin: tl.tin.slice(0, 2000), expr: '', result: ans, state: null, base: 10, angle: S.angle, msgs: [], t: t0 || now - (rows.length - i) };
        const num = col.value >= 0 ? unguard(String(r[col.value] || '')).trim() : ''; // (−9, written so that a spreadsheet does not read a formula)
        const kind = col.kind >= 0 ? String(r[col.kind] || '').trim() : '';
        if (/^noans(?: near| about)?$/.test(kind) && Bridge.TOOL_NUM.test(num)) { h.input = h.fileVal = num; h.noans = true; if (/near|about/.test(kind)) h.approx = true; if (/about/.test(kind)) h.near = [num]; } // ((2.5.0, T-3) kept with a button
        else if (TOOL_VALUE.test(num)) h.input = h.fileVal = num; // ((NG-735) fileVal: two lines that show the same with other values are two lines, histSameLine)
        if (col.star >= 0 && /★|^(1|true|yes)$/i.test(String(r[col.star] || '').trim())) h.star = true;
        const note = col.note >= 0 ? unguard(r[col.note]).slice(0, 120) : '';
        if (note) h.note = note;
        const old = col.no >= 0 ? String(r[col.no] || '').trim() : '';
        if (/^\d{1,9}$/.test(old) && +old > 0) h.old = +old;
        lines.push(h);
        continue;
      }
      const expr = histExprFromFile(unguard(r[col.expr]), comma);
      let res = unguard(r[col.result]), approx = false;
      if (/^≈\s*/.test(res)) { approx = true; res = res.replace(/^≈\s*/, ''); } else res = res.replace(/^=\s+/, '');
      res = histFromFile(res, comma);
      // (CS-2) a date is shown and written without the marks of the engine's text and with a space before its time: the text again. "2026-12-19 19:04:00" lost the space
      // between two digits when it was read, and #n × 3 was then worked out from 2026 − 12 − 1919:04:00
      const day = /^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}(?::\d{2})?))?$/.exec(unguard(r[col.result]).trim()); // reply-ok: a cell of a file
      if (day) res = '"' + day[1] + (day[2] ? 'T' + day[2] : '') + '"';
      // ((QRF-22, QRF-28) the expression of a line as long as a tool writes one (HIST_EXPR_MAX), apart from the limit of an answer: a price
      // with four boxes of 200,000 digits writes about 800,000 characters, and such a line was left out when read back (20,000 characters
      // at most until QRF-22, then the 450,100 of an answer)
      if (!expr || !res || expr.length > HIST_EXPR_MAX || res.length > MAX_RESULT + 100) { bad++; continue; }
      const t = col.date >= 0 ? histTimeFromFile(r[col.date]) : null;
      const h = { expr, result: res, approx, base: 10, angle: S.angle, msgs: [], t: t || now - (rows.length - i) };
      // ((2.2.1, ChatGPT's 3rd review, A6) an answer cut with … ("123…", or its beginning and its end "123 … 789"): cut as it was, so not a value
      // for #n; until then the text came back as a line of its own, and #n put "(777…)" in a calculation
      if (/…$| … /.test(res)) h.cut = true;
      // ((2.2.1, A11) an answer with the prefix of a base (0x10, 0b101, −0o77): read in that base, as it was shown (#n gives 0x10, and the
      // statistics and the number column do not take it for a decimal: the statistics took 0x10 as 0 with the unit x10)
      const bp = /^[−-]?0([xbo])[0-9A-Fa-f.]+$/.exec(res);
      if (bp) h.base = bp[1] === 'x' ? 16 : bp[1] === 'b' ? 2 : 8;
      // ((2.1.0, B-10 R6-03) a value kept from a tool (not ans), and the value of a line for #n: plain arithmetic of numbers that is within
      // the rounding of the answer shown (a value that is not that of its answer is not taken: the answer stays what #n uses)
      if (col.kind >= 0) {
        h.kindKnown = true;
        const kinds = String(r[col.kind] || '').trim().split(/\s+/);
        if (kinds.indexOf('noans') >= 0 || kinds.indexOf('formula') >= 0) h.noans = true;
        if (h.noans && kinds.indexOf('ans') >= 0) h.isans = true; // ((2.3.0, NG-904) = of "Convert"
        // ((2.1.0, B-10 R6-05) a formula of a regression: its expression is what #n uses (2x), when it is one (fitFormOk)
        if (kinds.indexOf('formula') >= 0 && fitFormOk(expr)) { h.formula = true; h.input = expr; }
        // ((2.1.0, B-10 C1) the answer of an equation or a comparison: so again (it came back as a calculation: "= x = 2", #n gave x)
        if (kinds.indexOf('cmp') >= 0) h.cmp = true;
        if (kinds.indexOf('cut') >= 0) h.cut = true; // ((2.2.1, A6)
        if (kinds.indexOf('stale') >= 0) h.msgs = [staleNote()]; // ((R06)
        const own = kinds.find((x) => /^own:/.test(x)); if (own) h.own = own.slice(4).split(':').slice(0, 200);
        if (kinds.indexOf('down') >= 0) h.shownHow = 'down'; else if (kinds.indexOf('up') >= 0) h.shownHow = 'up'; // ((QRF-30)
      }
      const val = col.value >= 0 ? unguard(r[col.value]) : '';
      const took = !!val && (h.cmp ? histSolFits(val, res) : histValueFits(val, res, h.shownHow) || (!!h.noans && !h.formula && keptValueOk({ input: val, result: res, shownHow: h.shownHow })));
      if (took) { h.input = val; if (h.noans && h.approx) h.shownRound = true; } // ((B-10 R6-06) the ≈ of a kept value: shown rounded
      if (took) h.fileVal = val; // ((2.2.1, A1) the value taken, for histSameLine (taken out when the line is read: renumberRead)
      if (col.context >= 0 && !readContext(h, String(r[col.context] || ''))) return { error: 'histline ' + (i + 1) };
      if (col.context >= 0) h.contextKnown = true;
      if (col.star >= 0 && /★|^(1|true|yes)$/i.test(String(r[col.star] || '').trim())) h.star = true;
      const note = col.note >= 0 ? unguard(r[col.note]).slice(0, 120) : '';
      if (note) h.note = note;
      const old = col.no >= 0 ? String(r[col.no] || '').trim() : '';
      if (/^\d{1,9}$/.test(old) && +old > 0) h.old = +old; // (its number in the file, M3; 9 digits: B-10 A05)
      lines.push(h);
    }
    return lines.length ? { lines, bad, numbered: col.no >= 0, form21: col.kind >= 0 } : { error: 'empty' };
  }
  // ((R2, 2.2.0, refactor-design.md version 7 §4.3) the history's CSV as a form of the core (QalcCore.codec): written by historyCsv, read
  // by parseHistoryFile, and what the file keeps of each line (its keys): a line of a tool (its tool, input and answer) or a calculation
  // (its expression and its answer as shown), ★, the memo (without the spaces around it, as it is read back), its number, and the value
  // #n takes when it is not the answer shown (a value kept from a tool). Compared as texts: a line that would not come back the same
  // is found before the file is written (saveChecked)
  // ((fix/r2-safestore, SS-02) the answer shown without the separators of the groups of three (ungroupText, and a space between digits):
  // "1 600円" is read back "1600円", 1,234,567.5 as 1234567.5, the same numbers; how an answer is grouped is not what it is)
  // ((2.2.1, ChatGPT's 3rd review, A5, D-077) and what a file cannot keep of a line, so that such a line is said before the file is written
  // ("Export anyway", at that line): the approximate decimals of its expression (unc: worked out again with their ± (1.414 ± 0.0005 + 1);
  // read back they were exact, 1.414 + 1), and an answer in another base without its prefix (10 in base 16 came back the decimal 10). A
  // line cut with … comes back cut (A6). What is compared is what changes a value: not how an answer is written (its groups, the 円 of a
  // price kept, RF03), nor an exact value behind a decimal shown (√2 ≈ 1.414 comes back approximate: its digits and their width, nothing
  // made up)
  // ((2.2.1, stage 4, K8 and K6) the cells compared: the columns of QalcCore.history.FILE_KEY, each as the page compares it, then what the file
  // cannot keep (QalcCore.history.lossOf). A column of the key without its cell here stops the page (KEY_CELL[c] is not a function)
  const KEY_CELL = Object.freeze({
    tool: (h) => !!h.tool,
    expr: (h) => (h.tool ? h.tool + '\u0001' + h.tin : exprForm(h.expr)),
    result: (h) => ungroupText(displayResult(h)).replace(/(\d)[\s\u202f\u2009\u00a0]+(?=\d)/g, '$1'),
    star: (h) => !!h.star,
    note: (h) => String(h.note || '').trim(),
    no: (h) => h.n || h.old || 0,
    value: (h) => (h.tool ? histValueCell(h) : h.noans && typeof h.input === 'string' && !saysExact(h) ? h.input : ''),
    context: (h) => csvContext(h) + (histStale(h) ? '|stale' : '') + '|' + (h.tool ? '' : histOwn(h)) // ((R06) lost, it is said before the file is written
  });
  const histCsvKey = (h) => JSON.stringify(QalcCore.history.FILE_KEY.map((c) => KEY_CELL[c](h)).concat([QalcCore.history.lossOf(h)]));
  // (fix/r2-safestore: what else the reading found, by the lines read: the lines it could not read, whether the file has numbers, its form)
  const HIST_READ = new WeakMap();
  const HIST_CSV = CODECS.add({
    kind: 'history-csv', version: 22,
    encode: (rows) => historyCsv(rows),
    decode: (text) => { const g = parseHistoryFile(text); if (g.error) return { ok: false, why: g.error }; HIST_READ.set(g.lines, g); return { ok: true, value: g.lines }; },
    keys: (rows) => rows.filter((h) => h && typeof h === 'object' && typeof h.expr === 'string').map(histCsvKey)
  });
  async function readHistoryFile(text) { // await-ok(3): a history file the user chose, put in as one step
    // ((R2, fix/r2-safestore) read with QalcCore.codec.restoreSafely: all of the file or nothing; a file the reading cannot take (it threw)
    // is said as a file that could not be read, instead of an error of the page with nothing said)
    const back = QalcCore.codec.restoreSafely(HIST_CSV, text);
    if (!back.ok) { messageSheet(importFailText(/^threw/.test(back.why) ? 'read' : back.why)); return; }
    const got = HIST_READ.get(back.value);
    const there = histFileSame(got.lines, history, got.numbered); // ((2.1.0, B-10 A01) with the references
    const fresh = got.lines.filter((h) => !there.has(h));
    const same = got.lines.length - fresh.length;
    // ((2.2.1, ChatGPT's 3rd review, A2, D-077) ★ only on a line of the file that is a line there: put on that line when the file is added, so
    // that it is one line with ★ (until then the file's ★ was lost). Put on with the lines added, after every check; taken back with Undo
    const stars = [...new Set(got.lines.filter((f) => f.star && there.has(f) && !there.get(f).star).map((f) => there.get(f)))];
    const starNote = () => (stars.length === 1 ? tr('t.put-on-1-line-already-in-the.017e9a', '(★ put on 1 line already in the history)', '（履歴にある 1 行に ★ を付けました）')
      : trf('t.put-on-lines-already-in-the.7a66f2', '(★ put on {0} lines already in the history)', '（履歴にある {0} 行に ★ を付けました）', stars.length));
    // ((2.1.0, R6-04, J6-01 in part) the lines with another answer than a line of the same minute and expression: said before and after)
    const differ = there.differ.size;
    let how = 'add';
    // ((2.1.0, feature/data-guide, B-10 J6-04) what a CSV file cannot bring back, with the number of lines: the lines of tools open their tool
    // empty (what was put in it is not in the file)
    const tools = got.lines.filter((h) => h.tool).length;
    const toolNote = tools ? (tools === 1 ? tr('t.1-line-of-a-tool-its-tool.bd272a', '1 line of a tool: its tool opens empty (what was put in it is not in a CSV file).', '道具の行 1 行：道具は空で開きます（道具に入れた内容は CSV ファイルにありません）。')
      : trf('t.lines-of-tools-their-tools.1380d1', '{0} lines of tools: their tools open empty (what was put in them is not in a CSV file).', '道具の行 {0} 行：道具は空で開きます（道具に入れた内容は CSV ファイルにありません）。', tools)) : '';
    // ((2.1.0, B-10 R6-03) a file written before 2.1 (without the kind and the value of its lines): what it cannot give back is said before
    // it is read, also into an empty history
    const old21 = got.form21 ? '' : '\n' + tr('t.this-file-was-written-before.da3dcd', 'This file was written before QCalc 2.1: a value kept from a tool comes back as it was shown (rounded), and #n and ans use that value. A backup (JSON file) keeps such values.', 'このファイルは QCalc 2.1 より前の形式です。道具から履歴に残した値は表示のとおり（丸めたまま）戻り、#n と ans はその値を使います。バックアップ（JSON ファイル）なら元の値のまま戻せます。');
    if (!history.length && old21) {
      how = await sheet(trf('t.lines-in-the-file.cda5a7', '{0} lines in the file', 'ファイルの行：{0} 行', got.lines.length) + old21 + (toolNote ? '\n' + toolNote : ''), [['add', trf('t.add-them-at-the-end-lines.9cbb23', 'Add them at the end ({0} lines)', '後ろに足す（{0} 行）', got.lines.length)]], true);
      if (!how) return;
    }
    if (history.length) {
      const title = trf('t.lines-in-the-file.cda5a7', '{0} lines in the file', 'ファイルの行：{0} 行', got.lines.length)
        + (same ? ' ' + trf('t.of-them-are-in-the-history.78309e', '({0} of them are in the history already)', '（そのうち {0} 行は履歴にあります）', same) : '')
        + (differ ? ' ' + (differ === 1 ? tr('t.1-line-with-a-different.ebea30', '(1 line with a different answer will be added as a new line)', '（答えの違う 1 行は別の行として足します）')
          : trf('t.lines-with-a-different.4b99f9', '({0} lines with a different answer will be added as new lines)', '（答えの違う {0} 行は別の行として足します）', differ)) : '') + old21 + (toolNote ? '\n' + toolNote : '');
      how = await sheet(title, [['add', trf('t.add-them-at-the-end-lines.9cbb23', 'Add them at the end ({0} lines)', '後ろに足す（{0} 行）', fresh.length)], ['replace', tr('t.use-them-in-place-of-the.96ee1e', 'Replace the history with them', '今の履歴と置き換える')]], !!(old21 || toolNote));
      if (!how) return;
      if (how === 'add' && !fresh.length) {
        if (!stars.length) { toast(tr('t.nothing-new-to-add-all-the.174a9e', 'Nothing new to add: all the lines are in the history', '新しい行はありません（どれも履歴にあります）'), 2600); return; }
        // ((A2) nothing new but ★: put on, with Undo
        if (!histStore.room(stars.length)) return;
        for (const c of stars) c.star = true;
        historyChanged();
        toast.undo(tr('t.nothing-new-to-add-all-the.174a9e', 'Nothing new to add: all the lines are in the history', '新しい行はありません（どれも履歴にあります）') + ' ' + starNote(), 6000, { before: stars, put: () => { for (const c of stars) delete c.star; historyChanged(); } });
        return;
      }
    }
    // ((2.2.0, ChatGPT's 2nd review, QRF-69, QRF-70) the numbers for the lines read, and room beside the lines with ★ when they are added
    if (!histStore.room(how === 'replace' ? got.lines.length : fresh.length, true)) return;
    if (how !== 'replace' && !histStore.room(stars.length + 1)) return; // ((A2) with the lines that get ★
    if (histEdit) endHistEdit(true);
    if (kept) releaseKept('clear', true);
    const old = history, oldNos = ansNos.slice();
    const added = how === 'replace' ? got.lines : fresh;
    // (M3: the lines of the file already in the history keep their number there, for the references to them)
    const keptNos = how === 'replace' ? [] : got.lines.filter((h) => h.old && there.has(h)).map((h) => [h.old, there.get(h).n]);
    renumberRead(added, keptNos, got.numbered);
    if (how !== 'replace') for (const c of stars) c.star = true; // ((A2)
    histStore.keep(how === 'replace' ? added.slice() : history.concat(added));
    const lost = added.filter((h) => history.indexOf(h) < 0).length;
    historyChanged();
    // ((2.1.0, fix/tool-lines-csv, found with B-10 A06; as H04) the file in place of the history: the engine's ans its line that is ans (the
    // newest calculation, not a line of a tool), or none. Until then ans stayed the answer of the history of before (5 + 9 read in its
    // place: ans + 1 = 6). Added at the end: ans stays the line it was (still in the history), unless there was none (an empty history)
    const follow = how === 'replace' || !old.some((h) => !ansSkip(h));
    if (follow) await ansFollowHistory(true);
    const nosAfter = ansNos.slice();
    histEl.scrollTop = histEl.scrollHeight;
    histPinned = true;
    const diffAdded = how === 'replace' ? 0 : added.filter((h) => there.differ.has(h) && history.indexOf(h) >= 0).length;
    const msg = (how === 'replace' ? trf('t.the-history-is-now-the-lines.e98025', 'The history is now the {0} lines of the file', '履歴をファイルの {0} 行と置き換えました', added.length - lost) : trf('t.lines-added.26468d', '{0} lines added', '{0} 行を足しました', added.length - lost))
      + (diffAdded ? ' ' + (diffAdded === 1 ? tr('t.1-line-with-a-different.f31f7a', '(1 line with a different answer was added with a new number)', '（答えの違う 1 行を新しい番号で足しました）')
        : trf('t.lines-with-a-different.0c0d56', '({0} lines with a different answer were added with new numbers)', '（答えの違う {0} 行を新しい番号で足しました）', diffAdded)) : '')
      + (lost ? ' ' + trf('t.the-oldest-were-not-kept-300.e25c45', '(the oldest {0} were not kept: 300 lines at most)', '（古い {0} 行は残しません。履歴は 300 行まで）', lost) : '')
      + (how !== 'replace' && stars.length ? ' ' + starNote() : '')
      + (got.bad ? ' ' + trf('t.lines-could-not-be-read.351c00', '({0} lines could not be read)', '（読めない行が {0} 行ありました）', got.bad) : '')
      + (toolNote && !old.length && !old21 ? ' ' + toolNote : ''); // (read into an empty history with no sheet before it: said now)
    toast.undo(msg, toolNote && !old.length && !old21 ? 9000 : 6000, { before: old, put: () => {
      if (how !== 'replace') for (const c of stars) delete c.star; // ((A2)
      histStore.keep(old.concat(history.filter((h) => added.indexOf(h) < 0 && old.indexOf(h) < 0))); // (with anything calculated meanwhile)
      historyChanged();
      histEl.scrollTop = histEl.scrollHeight;
      // ((2.1.0) nothing calculated since: the ans of before back with its line)
      if (follow && JSON.stringify(ansNos) === JSON.stringify(nosAfter)) { setAnsNos(oldNos); ansFollowHistory(false); }
    } });
  }
  // ((R2, 2.2.0, fix/r2-safestore) the file of "Export the history" only when it reads back the same: written, read as "Read a history
  // file" reads it, and every line compared (QalcCore.codec.saveChecked with HIST_CSV: its expression, its answer as shown, ★, the memo,
  // its number, the value #n takes). Until then a line that would not come back so (a number of 10 digits, which the file does not read
  // back: #n of it then pointed at nothing) was written and lost when the file was read
  function historyFileText() { return QalcCore.codec.saveChecked(HIST_CSV, history); }
  // ((fix/r2-safestore, SS-02) a line that would not come back the same is said before the file is written, with "Export anyway": the
  // check does not stop "Export the history" for good (a line it cannot compare would otherwise keep every export from being written)
  async function exportHistory() {
    if (!hasPro()) { proPrompt(tr('t.exporting-the-history-is-a.2975f7', 'Exporting the history is a QCalc Pro feature', '履歴の書き出しは QCalc Pro の機能です'), 'export'); return; }
    if (!history.length) { emptyHistoryToast(); return; }
    const d = clock.date(), z = (n) => String(n).padStart(2, '0');
    const name = 'QCalc-history-' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '.csv';
    const out = historyFileText();
    let csv;
    if (out.ok) csv = out.text;
    else {
      try { console.warn('history file: ' + out.why + ' at line ' + (out.at + 1) + ' (' + out.detail + ')'); } catch (e) { /* (none) */ }
      const rows = history.filter((h) => h && typeof h === 'object' && typeof h.expr === 'string'), at = rows[Math.max(0, out.at)];
      const k = await sheet(trf('t.line-would-not-come-back-the.f7ce98', 'Line #{0} would not come back the same from this file (its answer, its number or the value #n uses). Export anyway?', 'このファイルを読み込むと、#{0} の行が同じに戻りません（答え、番号、または #n で使う値）。このまま書き出しますか？', at && at.n ? at.n : '?'),
        [['anyway', tr('t.export-anyway.6dd10d', 'Export anyway', 'このまま書き出す'), 'accent']], true);
      if (k !== 'anyway') return;
      csv = historyCsv();
    }
    saveText('history', name, 'text/csv', csv);
  }
