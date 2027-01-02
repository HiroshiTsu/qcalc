'use strict';
/* QCalc 2.0.0 (the owner's request of 12-07 15:00: what was put off during 2.0.0 goes into it) — the trace table of the pseudo-language of the
 * Fundamental Information Technology Engineer Examination of Japan (基本情報技術者試験, subject B, the notation of IPA): a program typed or
 * chosen is run line by line, with the values of its variables after each step (the trace table). Functions and procedures (○), recursion,
 * global variables (大域), declarations with first values, arrays from 1 ({1, 2, 3}, a[i], a[i, j], の要素数, の末尾に … を追加する), if /
 * elseif / else / endif, while / endwhile, do … while, for (i を 1 から n まで 1 ずつ増やす / 減らす), return, ← , + − × ÷ mod, ≠ ≦ ≧ < > =,
 * and, or, not; and the words that IPA's questions write (2.3.2): i ÷ j の余り が 0 と等しい, {n個の 0}, … を出力する, 繰返し処理を終了する. Read by it.js with it-algo.js (the mode "trace" of the tool of algorithms). Nothing typed is run as JavaScript: it is read and
 * worked out here, with limits (lines, steps, depth of calls, sizes). */
(function () {
  const Q = window.QIT, H = Q.h;
  const { T, TF, el, block, table, SetErr, clipT } = H;
  // (a word whose translation elsewhere means another thing: "Step (trace)" first, else "Step")
  const TC = H.TC; // ((2.2.0, D-060【１】) by the ID
  const LIM = { lines: 200, steps: 3000, rows: 400, depth: 100, arr: 10000, str: 10000 };
  const UNDEF = { undef: true };
  const TYPE = '(?:整数型|実数型|文字型|文字列型|論理型)(?:の配列|の二次元配列|配列の配列)?';
  const RE_TYPE = new RegExp('^' + TYPE + '$');
  const RE_HEAD = new RegExp('^[○〇◯]\\s*(?:(' + TYPE + ')\\s*:\\s*)?([\\p{L}_][\\p{L}\\p{N}_]*)\\s*\\((.*)\\)$', 'u');
  const RE_DECL = new RegExp('^(' + TYPE + ')\\s*:\\s*(.+)$');
  const KW = { mod: 1, and: 1, or: 1, not: 1, true: 1, false: 1, '未定義': 1, '未定義の値': 1 };

  // ------------------------------------------------------------ reading
  // full-width letters, digits and signs as half-width; the Japanese comma and colon as , and :
  // ((2.2.1, TR-c) not inside quotes: "Ａ、Ｂ" was printed "A,B"; full-width quotes as half-width ones)
  const QUOTED = '"[^"\\n]*"|“[^”\\n]*”|「[^」\\n]*」|\'[^\'\\n]*\'';
  const norm = (s) => s.replace(/＂([^＂\n]*)＂/g, '"$1"').replace(new RegExp('(' + QUOTED + ')|[^"“「\']+|[^]', 'g'), (m, q) => q || half(m));
  const half = (s) => s.replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[、，]/g, ',').replace(/：/g, ':').replace(/　/g, ' ');
  // ((2.2.1, TR-a of handoff/reviews/qcalc-impl2-221c-impl4.md) a whole number beyond 2^53 is refused: 25! was 1.5511210043330986e+25 and 94906267² ended
  // in 288 for 289, rounded without a word)
  const TOO_LARGE = (ln) => SetErr('t.line-the-number-is-too-large.fe67dd', 'Line {0}: the number is too large', '{0} 行目：数が大きすぎます', ln);
  // ((2.3.2) the words that the questions of IPA write between the values: "i ÷ j の余り が 0 と等しい", "{5個の 0}", "s の i 文字目の文字". They are read after a value only)
  const RE_PART = /^(?:の\s*(?:商|余り|戻り値|値|行数|列数|文字数)|の|が|と等し(?:い|くない)|より(?:大き|小さ)い|以[上下]|未満|でない|個の|行|列の|文字目の文字)/, ENDS = /^(?:の.+|文字目の文字)$/;
  const IS = { 'と等しい': '=', 'と等しくない': '≠', 'でない': '≠', 'より大きい': '>', 'より小さい': '<', '未満': '<', '以下': '≦', '以上': '≧' };
  // own: the names that the program declares. "nが2以下" is n and what follows it, but a variable 合計が stays one name. real: which lines have the note 実数として計算する
  let own = [], real = [];
  const NAME = /^[\p{L}_][\p{L}\p{N}_]*/u;
  function namesOf(lines) {
    const out = [], add = (t) => { const m = NAME.exec(t.trim()); if (m) out.push(m[0]); };
    for (const { s } of lines) {
      const h = RE_HEAD.exec(s), d = RE_DECL.exec(s.replace(/^大域\s*:\s*/, '')), f = /^for\s*\(\s*(\S+?)\s*(?:を|に)/.exec(s);
      if (h) { out.push(h[2]); splitTop(h[3]).forEach((t) => add(t.replace(/^.*:/, ''))); } else if (d) splitTop(d[2]).forEach(add); else if (f) add(f[1]);
    }
    return out;
  }
  // the name at the beginning of a run of letters: the longest of the program's own before such a word, else the letters a–z
  function headOf(w) {
    if (own.includes(w) || KW[w]) return w;
    let head = '';
    for (const n of own) if (n.length > head.length && w.startsWith(n) && RE_PART.test(w.slice(n.length))) head = n;
    const az = head ? null : /^(?:\w+|未定義(?:の値)?)/.exec(w), cut = w.search(/の要素数|の末尾/);
    return head || (az && RE_PART.test(w.slice(az[0].length)) ? az[0] : cut > 0 ? w.slice(0, cut) : w);
  }
  // (arrow: the line of a statement, where the first <- outside brackets is ←; elsewhere, as in if (i<-1), it is < and −)
  function lex(s, ln, arrow) {
    const out = [];
    let i = 0, deep = 0;
    while (i < s.length) {
      const rest = s.slice(i);
      let m;
      if ((m = /^\s+/.exec(rest))) { i += m[0].length; continue; }
      if ((m = /^\d+(?:\.\d+)?/.exec(rest))) { const real = m[0].includes('.'), v = Number(m[0]); if (!real && !Number.isSafeInteger(v)) throw TOO_LARGE(ln); out.push({ t: 'num', v, real }); i += m[0].length; continue; }
      if ((m = /^"([^"]*)"|^“([^”]*)”|^「([^」]*)」|^'([^']*)'/.exec(rest))) { const v = m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4]; out.push({ t: 'str', v }); i += m[0].length; continue; }
      if ((m = /^の\s*要素数/.exec(rest))) { out.push({ t: 'len' }); i += m[0].length; continue; }
      const z = out[out.length - 1], value = z && (['num', 'str', 'id', 'len'].includes(z.t) || (z.t === 'kw' && /^(?:true|false|未定義)$/.test(z.v)) || (z.t === 'op' && ')]}'.includes(z.v)) || (z.t === 'part' && ENDS.test(z.v) && z.v !== 'の'));
      if (value && (m = RE_PART.exec(rest))) { out.push({ t: 'part', v: m[0].replace(/\s/g, '') }); i += m[0].length; continue; }
      if ((m = /^(≦|≧|≠|<=|>=|!=|<>|==|←|<-|[+\-−×*÷/<>=()[\]{},])/.exec(rest))) {
        const map = { '<=': '≦', '>=': '≧', '!=': '≠', '<>': '≠', '==': '=', '<-': '←', '−': '-', '*': '×', '/': '÷' };
        if (m[0] === '<-' && (!arrow || deep > 0 || out.some((x) => x.v === '←'))) m = ['<'];
        if ('([{'.includes(m[0])) deep++; else if (')]}'.includes(m[0])) deep--;
        out.push({ t: 'op', v: map[m[0]] || m[0] }); i += m[0].length; continue;
      }
      if ((m = NAME.exec(rest))) {
        const w = headOf(m[0]);
        out.push(KW[w] ? { t: 'kw', v: w === '未定義の値' ? '未定義' : w } : { t: 'id', v: w });
        i += w.length;
        continue;
      }
      throw SetErr('t.line-cannot-read.e87156', 'Line {0}: cannot read “{1}”', '{0} 行目：「{1}」を読めません', ln, clipT(rest, 12));
    }
    return out;
  }
  function parseExpr(toks, ln, from, to) {
    let p = from || 0;
    const end = to === undefined ? toks.length : to;
    const at = () => (p < end ? toks[p] : null);
    const isOp = (v) => { const t = at(); return !!t && t.t === 'op' && t.v === v; };
    const isPart = (v) => { const t = at(); return !!t && t.t === 'part' && t.v === v; };
    const isKw = (v) => { const t = at(); return !!t && t.t === 'kw' && t.v === v; };
    const fail = () => SetErr('t.line-the-expression-cannot.19be81', 'Line {0}: the expression cannot be read', '{0} 行目：式を読めません', ln);
    const list = (close) => { const a = []; if (!isOp(close)) { a.push(or()); while (isOp(',')) { p++; a.push(or()); } } if (!isOp(close)) throw fail(); p++; return a; };
    function or() { let a = and(); while (isKw('or')) { p++; a = { k: 'bin', op: 'or', a, b: and() }; } return a; }
    function and() { let a = not(); while (isKw('and')) { p++; a = { k: 'bin', op: 'and', a, b: not() }; } return a; }
    function not() { if (isKw('not')) { p++; return { k: 'un', op: 'not', a: not() }; } return rel(); }
    // (a が b と等しい, a が b 以下, a が 未定義)
    function said(a) { p++; const b = add(), t = at(), op = t && t.t === 'part' && IS[t.v]; if (op) p++; else if (b.k !== 'lit' || b.v !== UNDEF) throw fail(); return { k: 'bin', op: op || '=', a, b }; }
    function rel() { let a = add(); if (isPart('が')) a = said(a); while (at() && at().t === 'op' && ['≦', '≧', '≠', '<', '>', '='].includes(at().v)) { const op = toks[p++].v; a = { k: 'bin', op, a, b: add() }; } return a; }
    function add() { let a = mul(); while (isOp('+') || isOp('-')) { const op = toks[p++].v; a = { k: 'bin', op, a, b: mul() }; } return a; }
    function mul() {
      let a = un();
      while (isOp('×') || isOp('÷') || isKw('mod')) {
        const op = toks[p++].v; a = { k: 'bin', op, a, b: un() };
        if (op === '÷') { if (isPart('の商')) { p++; a.op = '商'; } else if (isPart('の余り')) { p++; a.op = 'mod'; } else if (real[ln - 1]) a.real = true; }
      }
      return a;
    }
    function un() { if (isOp('-')) { p++; return { k: 'un', op: '-', a: un() }; } if (isOp('+')) { p++; return un(); } return post(); }
    function post() {
      let a = prim();
      for (;;) {
        if (isOp('[')) { p++; a = { k: 'idx', a, idx: list(']') }; }
        else if (at() && at().t === 'len') { p++; a = { k: 'len', a }; }
        else if (isPart('の値') || isPart('の戻り値')) p++;
        else if (isPart('の行数') || isPart('の文字数')) { p++; a = { k: 'len', a }; }
        else if (isPart('の列数')) { p++; a = { k: 'len', a: { k: 'idx', a, idx: [{ k: 'lit', v: 1 }] } }; }
        else if (isPart('の')) { p++; const i = add(); if (!isPart('文字目の文字')) throw fail(); p++; a = { k: 'char', a, i }; }
        else return a;
      }
    }
    function prim() {
      const t = at();
      if (!t) throw fail();
      p++;
      if (t.t === 'num' || t.t === 'str') return { k: 'lit', v: t.v, real: !!t.real };
      if (t.t === 'kw' && (t.v === 'true' || t.v === 'false')) return { k: 'lit', v: t.v === 'true' };
      if (t.t === 'kw' && t.v === '未定義') return { k: 'lit', v: UNDEF };
      if (t.t === 'op' && t.v === '(') { const e = or(); if (!isOp(')')) throw fail(); p++; return e; }
      if (t.t === 'op' && t.v === '{') {
        // ({5個の 0} and {2行3列の 0}, else {1, 2, 3})
        const was = p, n = [isOp('}') ? null : or()];
        if (isPart('行')) { p++; n.push(or()); if (!isPart('列の')) throw fail(); } else if (!isPart('個の')) { p = was; return { k: 'arr', items: list('}') }; }
        p++; const v = or(); if (!isOp('}')) throw fail(); p++; return { k: 'fill', n, v };
      }
      if (t.t === 'id') { if (isOp('(')) { p++; return { k: 'call', name: t.v, args: list(')') }; } return { k: 'var', name: t.v }; }
      throw fail();
    }
    const e = or();
    if (p !== end) throw fail();
    return e;
  }
  const exprOf = (s, ln) => { const toks = lex(s, ln); if (!toks.length) throw SetErr('t.line-an-expression-is-needed.250105', 'Line {0}: an expression is needed', '{0} 行目：式がありません', ln); return parseExpr(toks, ln); };
  // split at the commas outside brackets and quotes
  function splitTop(s) {
    const out = []; let d = 0, q = '', cur = '';
    for (const c of s) {
      if (q) { if (c === q) q = ''; cur += c; continue; }
      const close = { '"': '"', '「': '」', '“': '”', "'": "'" }[c]; // (TR-c: '…' and “…” too: 'a,b' was cut at its comma)
      if (close) { q = close; cur += c; continue; }
      if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
      if (c === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  const isName = (s) => /^[\p{L}_][\p{L}\p{N}_]*$/u.test(s) && !KW[s];
  function decls(type, rest, ln) {
    return splitTop(rest).map((part) => {
      const m = /^([^←]+?)\s*(?:←\s*(.+))?$/.exec(part.replace(/^([^←"“「'<]+)<-/, '$1←')); // (the first alone: "a<-b" stays)
      if (!m || !isName(m[1].trim())) throw SetErr('t.line-not-a-name.920ac6', 'Line {0}: not a name: {1}', '{0} 行目：名前ではありません：{1}', ln, clipT(part, 12));
      return { name: m[1].trim(), type, init: m[2] ? exprOf(m[2], ln) : null };
    });
  }
  // ((2.2.1, TR-b) which "while (…)" lines end a do … while, by their numbers: one right inside a do may also begin a loop of its own, up to its
  // endwhile. The way in which every block of the procedure closes, the end of the do tried first (as before); null when there is none (the
  // errors are then those of before). Until then a while loop in a do was refused: "endwhile" without its start. The blocks open are written
  // as letters; a line with the same blocks open is tried once
  function doEnds(lines) {
    const kinds = [];
    for (const { n, s } of lines) {
      const k = RE_HEAD.test(s) ? 'head' : /^if\s*\(/.test(s) ? 'i' : s === 'endif' ? 'I' : /^for\s*\(/.test(s) ? 'f' : s === 'endfor' ? 'F' : s === 'do' ? 'd' : /^while\s*\(/.test(s) ? 'while' : s === 'endwhile' ? 'W' : '';
      if (k) kinds.push({ n, k });
    }
    const seen = new Set(), todo = [{ i: 0, open: '', ends: [] }];
    while (todo.length) {
      const { i, open, ends } = todo.pop(), top = open.slice(-1);
      if (i === kinds.length) { if (!open) return new Set(ends); continue; }
      const key = i + open;
      if (seen.has(key)) continue;
      seen.add(key);
      const { n, k } = kinds[i], go = (o, e) => todo.push({ i: i + 1, open: o, ends: e || ends });
      if (k === 'head') { if (!open) go(''); } else if (k === 'while') { go(open + 'w'); if (top === 'd') go(open.slice(0, -1), ends.concat(n)); } else if (/[ifd]/.test(k)) go(open + k); else if (top === k.toLowerCase()) go(open.slice(0, -1));
    }
    return null;
  }
  // the things of "x の値 と y の値 をこの順にコンマ区切りで出力する" (a と after the end of a value); "a の全要素の値": its elements
  function outItems(t, ln) {
    const parts = []; let d = 0, q = '', cur = '';
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c === q) q = ''; } else if ('"「“\''.includes(c)) q = { '"': '"', '「': '」', '“': '”', "'": "'" }[c]; else if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
      if (c === 'と' && !q && !d && !/^と\s*等し/.test(t.slice(i)) && /(?:の値|の戻り値|["」”')\]\s])$/.test(cur)) { parts.push(cur); cur = ''; } else cur += c;
    }
    return parts.concat(cur).map((x) => { const all = /^(.+?)\s*の全(?:ての)?要素(?:の値)?$/.exec(x.trim()); return { e: exprOf(all ? all[1] : x.trim(), ln), all: !!all }; });
  }
  function parse(src) {
    const raw = String(src || '').replace(/\r/g, '').split('\n');
    if (raw.length > LIM.lines) throw SetErr('t.up-to-lines.d752a5', 'Up to {0} lines', '{0} 行までです', LIM.lines);
    const text = raw.join('\n').replace(new RegExp('(' + QUOTED + ')|//.*|/\\*[^]*?\\*/', 'g'), (m, q) => q || m.replace(/[^\n]/g, ' ')); // (the notes; not inside quotes)
    const lines = text.split('\n').map((l, i) => ({ n: i + 1, s: norm(l).trim() }));
    own = namesOf(lines); real = raw.map((l) => /実数として(?:計算|除算|扱)/.test(l));
    const funcs = {}, globals = [];
    let fn = null, body = null;
    const stack = [];
    const need = (kind, ln, word) => { const top = stack[stack.length - 1]; if (!top || top.kind !== kind) throw SetErr('t.line-without-its-start.bba668', 'Line {0}: “{1}” without its start', '{0} 行目：対応する始まりのない「{1}」です', ln, word); return top; };
    const pop = () => { const top = stack.pop(); body = top.parent; return top; };
    const condOf = (s, ln, word) => { const m = new RegExp('^' + word + '\\s*\\((.*)\\)$').exec(s); if (!m) throw SetErr('t.line-condition.6b446b', 'Line {0}: {1} (condition)', '{0} 行目：{1} (条件) の形にしてください', ln, word); return exprOf(m[1], ln); };
    const closes = doEnds(lines);
    for (const { n, s } of lines) {
      if (!s) continue;
      let m;
      if ((m = RE_HEAD.exec(s))) {
        if (stack.length) throw SetErr('t.line-a-block-before-it-is.3aa9bd', 'Line {0}: a block before it is not closed ({1})', '{0} 行目：前のブロックが閉じていません（{1}）', n, stack[stack.length - 1].kind);
        const params = m[3].trim() ? splitTop(m[3]).map((p) => { const q = /^(?:(.+?)\s*:\s*)?([^:]+)$/.exec(p); if (!q || !isName(q[2].trim()) || (q[1] && !RE_TYPE.test(q[1].trim()))) throw SetErr('t.line-not-a-parameter.ccdee9', 'Line {0}: not a parameter: {1}', '{0} 行目：引数として読めません：{1}', n, clipT(p, 16)); return { type: q[1] ? q[1].trim() : '', name: q[2].trim() }; }) : [];
        if (funcs[m[2]]) throw SetErr('t.line-is-there-twice.50906b', 'Line {0}: {1} is there twice', '{0} 行目：{1} が 2 つあります', n, m[2]);
        fn = { name: m[2], ret: m[1] || '', params, body: [], ln: n };
        funcs[m[2]] = fn; body = fn.body;
        continue;
      }
      if ((m = /^大域\s*:\s*(.+)$/.exec(s))) {
        const d = RE_DECL.exec(m[1].trim());
        if (!d) throw SetErr('t.line-type-name.c428f0', 'Line {0}: 大域: type: name', '{0} 行目：大域: 型名: 変数名 の形にしてください', n);
        globals.push({ k: 'decl', vars: decls(d[1], d[2], n), ln: n, global: true });
        continue;
      }
      if (!fn) throw SetErr('t.line-outside-a-procedure.cf5b61', 'Line {0}: outside a procedure (start one with ○)', '{0} 行目：手続の外です（○ で始めてください）', n);
      if ((m = RE_DECL.exec(s))) { body.push({ k: 'decl', vars: decls(m[1], m[2], n), ln: n }); continue; }
      if (/^if\s*\(/.test(s)) { const node = { k: 'if', arms: [{ cond: condOf(s, n, 'if'), body: [], ln: n }], els: null, ln: n }; body.push(node); stack.push({ kind: 'if', node, parent: body }); body = node.arms[0].body; continue; }
      if (/^elseif\s*\(/.test(s)) { const top = need('if', n, 'elseif'); if (top.node.els) throw SetErr('t.line-elseif-after-else.8e4f16', 'Line {0}: elseif after else', '{0} 行目：else のあとに elseif があります', n); const arm = { cond: condOf(s, n, 'elseif'), body: [], ln: n }; top.node.arms.push(arm); body = arm.body; continue; }
      if (s === 'else') { const top = need('if', n, 'else'); top.node.els = []; top.node.elsLn = n; body = top.node.els; continue; }
      if (s === 'endif') { need('if', n, 'endif'); pop(); continue; }
      if (s === 'do') { const node = { k: 'do', body: [], cond: null, ln: n }; body.push(node); stack.push({ kind: 'do', node, parent: body }); body = node.body; continue; }
      if (/^while\s*\(/.test(s)) {
        const cond = condOf(s, n, 'while'), top = stack[stack.length - 1];
        if (top && top.kind === 'do' && (!closes || closes.has(n))) { top.node.cond = cond; top.node.endLn = n; pop(); continue; }
        const node = { k: 'while', cond, body: [], ln: n }; body.push(node); stack.push({ kind: 'while', node, parent: body }); body = node.body; continue;
      }
      if (s === 'endwhile') { need('while', n, 'endwhile'); pop(); continue; }
      if ((m = /^for\s*\(\s*(\S+?)\s*に\s*(.+?)\s*の要素\s*を\s*(?:先頭から\s*)?順に代入する\s*\)$/.exec(s)) && isName(m[1])) { const node = { k: 'each', v: m[1], a: exprOf(m[2], n), body: [], ln: n }; body.push(node); stack.push({ kind: 'for', node, parent: body }); body = node.body; continue; }
      if ((m = /^for\s*\((.*)\)$/.exec(s))) {
        const c = /^(\S+?)\s*を\s*(.+?)\s*から\s*(.+?)\s*まで\s*(?:(.+?)\s*ずつ\s*)?(増やす|減らす)$/.exec(m[1].trim());
        if (!c || !isName(c[1])) throw SetErr('t.line-for-i-1-n-1.02c9ba', 'Line {0}: for (i を 1 から n まで 1 ずつ増やす)', '{0} 行目：for (i を 1 から n まで 1 ずつ増やす) の形にしてください', n);
        const node = { k: 'for', v: c[1], from: exprOf(c[2], n), to: exprOf(c[3], n), step: c[4] ? exprOf(c[4], n) : { k: 'lit', v: 1 }, down: c[5] === '減らす', body: [], ln: n };
        body.push(node); stack.push({ kind: 'for', node, parent: body }); body = node.body; continue;
      }
      if (s === 'endfor') { need('for', n, 'endfor'); pop(); continue; }
      if (/^繰(?:り)?返し処理を終了する$/.test(s)) { if (!stack.some((x) => x.kind !== 'if')) throw SetErr('t.line-outside-a-loop.013148', 'Line {0}: outside a loop', '{0} 行目：繰返しの外です', n); body.push({ k: 'brk', ln: n }); continue; }
      if ((m = /^(.+?)\s*(?:を\s*(?:この順に|要素番号の順に|順に)?\s*(?:(コンマ|空白|改行)(?:文字)?区切りで|改行して)?\s*)出力(?:する)?$/.exec(s))) { body.push({ k: 'out', items: outItems(m[1], n), sep: { コンマ: ',', 改行: '\n' }[m[2]] || ' ', ln: n }); continue; }
      if ((m = /^return(?:\s+(.+))?$/.exec(s))) { body.push({ k: 'ret', e: m[1] ? exprOf(m[1], n) : null, ln: n }); continue; }
      if ((m = /^(.+?)\s*の末尾\s*に\s*(.+?)\s*(?:の値)?\s*を追加する$/.exec(s))) { body.push({ k: 'push', target: exprOf(m[1], n), e: exprOf(m[2], n), ln: n }); continue; }
      const toks = lex(s, n, true), ai = toks.findIndex((t) => t.t === 'op' && t.v === '←');
      if (ai > 0) {
        const target = parseExpr(toks, n, 0, ai);
        if (target.k !== 'var' && !(target.k === 'idx' && target.a.k === 'var')) throw SetErr('t.line-the-left-of-is-a.cc817c', 'Line {0}: the left of ← is a variable or an element', '{0} 行目：← の左は変数か配列の要素です', n);
        body.push({ k: 'set', target, e: parseExpr(toks, n, ai + 1), ln: n });
        continue;
      }
      const e = parseExpr(toks, n);
      if (e.k !== 'call') throw SetErr('t.line-not-a-statement.bf4f7f', 'Line {0}: not a statement', '{0} 行目：文として読めません', n);
      body.push({ k: 'call', e, ln: n });
    }
    if (stack.length) { const top = stack[stack.length - 1]; throw SetErr('t.from-line-is-not-closed.8fd4d3', '“{0}” from line {1} is not closed', '{1} 行目の「{0}」が閉じていません', top.kind, top.node.ln); }
    if (!Object.keys(funcs).length) throw SetErr('t.no-procedure-start-one-with.611af7', 'No procedure: start one with ○ (○整数型: f(整数型: n))', '手続がありません。○ で始めてください（○整数型: f(整数型: n)）');
    return { funcs, globals, lines: raw };
  }

  // ------------------------------------------------------------ running
  const fmt = (v, d) => {
    if (v === UNDEF || v === undefined) return '未定義';
    if (typeof v === 'boolean') return String(v);
    if (typeof v === 'string') return '"' + v + '"';
    if (Array.isArray(v)) { if ((d || 0) > 3) return '{…}'; const s = v.slice(0, 40).map((x) => fmt(x, (d || 0) + 1)); return '{' + s.join(', ') + (v.length > 40 ? ', …' : '') + '}'; }
    // (TR-d: a whole number of 実数型 beyond 2^53 has 10 digits, as other real numbers: 2^60 was 1152921504606847000, it is 1152921504606846976)
    if (Number.isSafeInteger(v)) return String(v).replace('-', '−');
    return String(Number(v.toPrecision(10))).replace(/-/g, '−');
  };
  const copy = (v) => (Array.isArray(v) ? v.map(copy) : v);
  function run(prog, callSrc) {
    const rows = [], G = {}, GT = {}, frames = [], printed = [];
    let dropped = 0; // (the first line where ÷ of two whole numbers dropped a fraction)
    let steps = 0;
    const STOP = { stop: true };
    const err = (ln, id, en, ja, ...p) => { const e = SetErr(id, en, ja, ...p); e.ln = ln; return e; };
    const snap = (fr) => { const o = {}; for (const k of Object.keys(G)) o['大域 ' + k] = fmt(G[k]); if (fr) for (const k of Object.keys(fr.vars)) o[k] = fmt(fr.vars[k]); return o; };
    const log = (ln, what, res, fr) => {
      if (++steps > LIM.steps) throw STOP;
      if (rows.length < LIM.rows) rows.push({ n: steps, ln, what, res, fn: fr ? fr.fn.name : '', d: frames.length, vars: snap(fr) });
    };
    const look = (name, fr, ln) => {
      if (fr && Object.prototype.hasOwnProperty.call(fr.vars, name)) return { o: fr.vars, k: name };
      if (Object.prototype.hasOwnProperty.call(G, name)) return { o: G, k: name };
      throw err(ln, 't.line-is-not-declared.bc4d4b', 'Line {0}: {1} is not declared', '{0} 行目：{1} は宣言されていません', ln, name);
    };
    const num = (v, ln) => { if (typeof v !== 'number') throw err(ln, 't.line-a-number-is-needed.1f0380', 'Line {0}: a number is needed ({1})', '{0} 行目：数が必要です（{1}）', ln, fmt(v)); return v; };
    const whole = (v, e, fr, ln) => { if (Number.isInteger(v) && !Number.isSafeInteger(v) && !isReal(e, fr)) throw Object.assign(TOO_LARGE(ln), { ln }); return fin(v, ln); }; // (TR-a)
    const fin = (v, ln) => { if (typeof v === 'number' && !Number.isFinite(v)) throw err(ln, 't.line-the-number-is-too-large.fe67dd', 'Line {0}: the number is too large', '{0} 行目：数が大きすぎます', ln); return v; };
    const bool = (v, ln) => { if (typeof v !== 'boolean') throw err(ln, 't.line-true-or-false-is-needed.15b0eb', 'Line {0}: true or false is needed ({1})', '{0} 行目：true か false が必要です（{1}）', ln, fmt(v)); return v; };
    const index = (arr, idx, ln) => {
      if (!Array.isArray(arr)) throw err(ln, 't.line-not-an-array.d24402', 'Line {0}: not an array ({1})', '{0} 行目：配列ではありません（{1}）', ln, fmt(arr));
      let a = arr;
      for (let i = 0; i < idx.length; i++) {
        const k = idx[i];
        if (!Number.isInteger(k) || k < 1 || k > a.length) throw err(ln, 't.line-the-index-is-outside-1.a7bfef', 'Line {0}: the index {1} is outside 1 to {2}', '{0} 行目：添字 {1} が 1〜{2} の外です', ln, fmt(k), a.length);
        if (i < idx.length - 1) { a = a[k - 1]; if (!Array.isArray(a)) throw err(ln, 't.line-not-an-array-of-arrays.a657f2', 'Line {0}: not an array of arrays', '{0} 行目：二次元配列ではありません', ln); }
      }
      return { a, k: idx[idx.length - 1] - 1 };
    };
    // ((2.2.1, TR-1) is the expression of 実数型? By its declarations, as the language has types: a variable, an element, a function declared 実数型, a
    // number written with a point, and what is worked out from one. ÷ drops the fraction only for two of 整数型: the mean of 1, 2, 4 in a 実数型
    // was 2, not 2.333…, without a word)
    // (TR-c: a parameter without a type is of none, whatever a global of its name is)
    const typeOf = (name, fr) => (fr && Object.prototype.hasOwnProperty.call(fr.vars, name) ? fr.types[name] : GT[name]) || '';
    function isReal(e, fr) {
      if (e.k === 'lit') return !!e.real;
      if (e.k === 'var') return /^実数型/.test(typeOf(e.name, fr));
      if (e.k === 'idx') return isReal(e.a, fr);
      if (e.k === 'arr') return e.items.some((x) => isReal(x, fr));
      if (e.k === 'call') { const f = prog.funcs[e.name]; return !!f && /^実数型/.test(f.ret); }
      if (e.k === 'un') return isReal(e.a, fr);
      if (e.k === 'fill') return isReal(e.v, fr);
      return e.k === 'bin' && e.op !== '商' && (!!e.real || isReal(e.a, fr) || isReal(e.b, fr));
    }
    const same = (a, b) => (Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x, i) => same(x, b[i])) : a === b);
    function ev(e, fr, ln) {
      switch (e.k) {
        case 'lit': return e.v;
        case 'var': { const r = look(e.name, fr, ln), v = r.o[r.k]; return v; }
        case 'arr': { const a = e.items.map((x) => copy(ev(x, fr, ln))); if (a.length > LIM.arr) throw err(ln, 't.line-up-to-elements.a8218a', 'Line {0}: up to {1} elements', '{0} 行目：要素は {1} 個までです', ln, LIM.arr); return a; }
        case 'fill': {
          const n = e.n.map((x) => ev(x, fr, ln)), v = ev(e.v, fr, ln), size = n.reduce((a, b) => a * b, 1);
          if (!n.every((x) => Number.isInteger(x) && x >= 0) || size > LIM.arr) throw err(ln, 't.line-up-to-elements.a8218a', 'Line {0}: up to {1} elements', '{0} 行目：要素は {1} 個までです', ln, LIM.arr);
          const make = (d) => Array.from({ length: n[d] }, () => (d + 1 < n.length ? make(d + 1) : copy(v)));
          return make(0);
        }
        case 'char': {
          const t = ev(e.a, fr, ln), i = ev(e.i, fr, ln), a = typeof t === 'string' ? Array.from(t) : null;
          const r = index(a || t, [i], ln); return r.a[r.k];
        }
        case 'idx': { const r = index(ev(e.a, fr, ln), e.idx.map((x) => ev(x, fr, ln)), ln); return r.a[r.k]; }
        case 'len': { const v = ev(e.a, fr, ln); if (Array.isArray(v)) return v.length; if (typeof v === 'string') return Array.from(v).length; throw err(ln, 't.line-of-an-array.e16d01', 'Line {0}: の要素数 of an array', '{0} 行目：の要素数 は配列に使います', ln); }
        case 'call': { const r = call(e.name, e.args.map((x) => ev(x, fr, ln)), ln); if (r.proc) throw err(ln, 't.line-gives-no-value-a.8590b6', 'Line {0}: {1} gives no value (a procedure)', '{0} 行目：{1} は値を返しません（手続）', ln, e.name); return r.v; }
        case 'un': { const v = ev(e.a, fr, ln); if (e.op === 'not') return !bool(v, ln); return -num(v, ln); }
        case 'bin': {
          if (e.op === 'and') return bool(ev(e.a, fr, ln), ln) ? bool(ev(e.b, fr, ln), ln) : false;
          if (e.op === 'or') return bool(ev(e.a, fr, ln), ln) ? true : bool(ev(e.b, fr, ln), ln);
          const a = ev(e.a, fr, ln), b = ev(e.b, fr, ln);
          if (a === UNDEF || b === UNDEF) { if (e.op === '=') return a === b; if (e.op === '≠') return a !== b; throw err(ln, 't.line-an-undefined-value-is.c8dd7d', 'Line {0}: an undefined value is used', '{0} 行目：未定義の値を使っています', ln); }
          switch (e.op) {
            case '+': if (typeof a === 'string' || typeof b === 'string') { const s = String(typeof a === 'string' ? a : fmt(a)) + String(typeof b === 'string' ? b : fmt(b)); if (s.length > LIM.str) throw err(ln, 't.line-the-string-is-too-long.c24730', 'Line {0}: the string is too long', '{0} 行目：文字列が長すぎます', ln); return s; } return whole(num(a, ln) + num(b, ln), e, fr, ln);
            case '-': return whole(num(a, ln) - num(b, ln), e, fr, ln);
            case '×': return whole(num(a, ln) * num(b, ln), e, fr, ln);
            case '商': case '÷': {
              num(a, ln); if (num(b, ln) === 0) throw err(ln, 't.line-a-division-by-0.936275', 'Line {0}: a division by 0', '{0} 行目：0 で割っています', ln);
              if (e.op === '÷' && (e.real || !Number.isInteger(a) || !Number.isInteger(b) || isReal(e.a, fr) || isReal(e.b, fr))) return fin(a / b, ln);
              if (e.op === '÷' && !dropped && a % b !== 0) dropped = ln;
              return Math.trunc(a / b);
            }
            case 'mod': { if (!Number.isInteger(num(a, ln)) || !Number.isInteger(num(b, ln))) throw err(ln, 't.line-mod-of-whole-numbers.0e005a', 'Line {0}: mod of whole numbers', '{0} 行目：mod は整数に使います', ln); if (b === 0) throw err(ln, 't.line-a-division-by-0.936275', 'Line {0}: a division by 0', '{0} 行目：0 で割っています', ln); return a % b; }
            case '=': return same(a, b); // ((2.2.1, TR-2) every element: arrays were compared by their shown text, the first 40)
            case '≠': return !same(a, b);
            default: {
              if (!((typeof a === 'number' && typeof b === 'number') || (typeof a === 'string' && typeof b === 'string'))) throw err(ln, 't.line-and-cannot-be-compared.7ecbe6', 'Line {0}: {1} and {2} cannot be compared', '{0} 行目：{1} と {2} は比べられません', ln, fmt(a), fmt(b));
              return e.op === '<' ? a < b : e.op === '>' ? a > b : e.op === '≦' ? a <= b : a >= b;
            }
          }
        }
      }
      throw err(ln, 't.line-the-expression-cannot.eb6a0d', 'Line {0}: the expression cannot be worked out', '{0} 行目：式を計算できません', ln);
    }
    const src = (ln) => clipT(String(prog.lines[ln - 1] || '').trim(), 48);
    const set = (target, v, fr, ln) => {
      if (target.k === 'var') { const r = fr && Object.prototype.hasOwnProperty.call(fr.vars, target.name) ? { o: fr.vars, k: target.name } : Object.prototype.hasOwnProperty.call(G, target.name) ? { o: G, k: target.name } : null; if (!r) throw err(ln, 't.line-is-not-declared.bc4d4b', 'Line {0}: {1} is not declared', '{0} 行目：{1} は宣言されていません', ln, target.name); r.o[r.k] = copy(v); return; }
      const r = index(ev(target.a, fr, ln), target.idx.map((x) => ev(x, fr, ln)), ln);
      r.a[r.k] = copy(v);
    };
    function exec(list, fr) {
      for (const s of list) {
        const ln = s.ln;
        if (s.k === 'decl') {
          for (const d of s.vars) {
            const v = d.init ? copy(ev(d.init, fr, ln)) : /配列/.test(d.type) ? [] : UNDEF;
            (s.global ? G : fr.vars)[d.name] = v; (s.global ? GT : fr.types)[d.name] = d.type;
            log(ln, src(ln), d.name + ' ← ' + fmt(v), fr);
          }
        } else if (s.k === 'set') { const v = ev(s.e, fr, ln); set(s.target, v, fr, ln); log(ln, src(ln), fmt(v), fr); }
        else if (s.k === 'push') { const a = ev(s.target, fr, ln), v = ev(s.e, fr, ln); if (!Array.isArray(a)) throw err(ln, 't.line-not-an-array.d24402', 'Line {0}: not an array ({1})', '{0} 行目：配列ではありません（{1}）', ln, fmt(a)); if (a.length >= LIM.arr) throw err(ln, 't.line-up-to-elements.a8218a', 'Line {0}: up to {1} elements', '{0} 行目：要素は {1} 個までです', ln, LIM.arr); a.push(copy(v)); log(ln, src(ln), fmt(a), fr); }
        else if (s.k === 'call') { const r = call(s.e.name, s.e.args.map((x) => ev(x, fr, ln)), ln); log(ln, src(ln), r.proc ? T('t.done.e5fd9c', 'done', '終了') : fmt(r.v), fr); }
        else if (s.k === 'ret') { const v = s.e ? ev(s.e, fr, ln) : undefined; log(ln, src(ln), s.e ? fmt(v) : '', fr); return { ret: v, has: !!s.e }; }
        else if (s.k === 'brk') { log(ln, src(ln), '', fr); return { brk: true }; } else if (s.k === 'out') {
          const plain = (v) => (typeof v === 'string' ? v : fmt(v));
          const t = s.items.map((x) => { const v = ev(x.e, fr, ln); return x.all && Array.isArray(v) ? v.map(plain).join(s.sep) : plain(v); }).join(s.sep);
          if (t.length > LIM.str) throw err(ln, 't.line-the-string-is-too-long.c24730', 'Line {0}: the string is too long', '{0} 行目：文字列が長すぎます', ln);
          if (printed.length <= LIM.rows) printed.push(printed.length < LIM.rows ? t : '…');
          log(ln, src(ln), t, fr);
        } else if (s.k === 'if') {
          let done = false;
          for (const arm of s.arms) { const c = bool(ev(arm.cond, fr, arm.ln), arm.ln); log(arm.ln, src(arm.ln), String(c), fr); if (c) { const r = exec(arm.body, fr); if (r) return r; done = true; break; } }
          if (!done && s.els) { const r = exec(s.els, fr); if (r) return r; }
        } else if (s.k === 'while') {
          for (;;) { const c = bool(ev(s.cond, fr, ln), ln); log(ln, src(ln), String(c), fr); if (!c) break; const r = exec(s.body, fr); if (r) { if (r.brk) break; return r; } }
        } else if (s.k === 'do') {
          for (;;) { const r = exec(s.body, fr); if (r) { if (r.brk) break; return r; } const c = bool(ev(s.cond, fr, s.endLn), s.endLn); log(s.endLn, src(s.endLn), String(c), fr); if (!c) break; }
        } else if (s.k === 'each') {
          const a = ev(s.a, fr, ln);
          if (!Array.isArray(a)) throw err(ln, 't.line-not-an-array.d24402', 'Line {0}: not an array ({1})', '{0} 行目：配列ではありません（{1}）', ln, fmt(a));
          if (!Object.prototype.hasOwnProperty.call(fr.vars, s.v) && !Object.prototype.hasOwnProperty.call(G, s.v)) { fr.vars[s.v] = UNDEF; fr.types[s.v] = isReal(s.a, fr) ? '実数型' : ''; }
          if (!a.length) log(ln, src(ln), fmt(a), fr);
          for (const x of a.slice()) { set({ k: 'var', name: s.v }, x, fr, ln); log(ln, src(ln), s.v + ' ← ' + fmt(x), fr); const r = exec(s.body, fr); if (r) { if (r.brk) break; return r; } }
        } else if (s.k === 'for') {
          const has = Object.prototype.hasOwnProperty.call(fr.vars, s.v) || Object.prototype.hasOwnProperty.call(G, s.v);
          if (!has) fr.vars[s.v] = UNDEF;
          const tv = { k: 'var', name: s.v };
          let v = num(ev(s.from, fr, ln), ln);
          set(tv, v, fr, ln);
          log(ln, src(ln), s.v + ' ← ' + fmt(v), fr);
          for (;;) {
            const to = num(ev(s.to, fr, ln), ln), cur = num(ev(tv, fr, ln), ln), c = s.down ? cur >= to : cur <= to;
            log(ln, src(ln), s.v + (s.down ? ' ≧ ' : ' ≦ ') + fmt(to) + ' → ' + c, fr);
            if (!c) break;
            const r = exec(s.body, fr); if (r) { if (r.brk) break; return r; }
            const st = num(ev(s.step, fr, ln), ln);
            v = fin(num(ev(tv, fr, ln), ln) + (s.down ? -st : st), ln);
            set(tv, v, fr, ln);
            log(ln, src(ln), s.v + ' ← ' + fmt(v), fr);
          }
        }
      }
      return null;
    }
    function call(name, args, ln) {
      const f = prog.funcs[name];
      if (!f) throw err(ln, 't.line-there-is-no-procedure.a8ad22', 'Line {0}: there is no procedure {1}', '{0} 行目：{1} という手続がありません', ln, name);
      if (args.length !== f.params.length) throw err(ln, 't.line-takes-arguments.41b6d9', 'Line {0}: {1} takes {2} arguments', '{0} 行目：{1} の引数は {2} 個です', ln, name, f.params.length);
      if (frames.length >= LIM.depth) throw err(ln, 't.line-calls-nested-deeper.8a3623', 'Line {0}: calls nested deeper than {1}', '{0} 行目：呼出しの深さが {1} を超えました', ln, LIM.depth);
      // (arrays are passed as they are, so that a procedure can change them; other values are copied)
      const fr = { fn: f, vars: {}, types: {} };
      f.params.forEach((p, i) => { fr.vars[p.name] = args[i]; fr.types[p.name] = p.type || ''; });
      frames.push(fr);
      log(f.ln, src(f.ln), name + '(' + args.map((a) => fmt(a)).join(', ') + ')', fr);
      const r = exec(f.body, fr);
      frames.pop();
      if (f.ret && !(r && r.has)) throw err(ln, 't.ended-without-return.d7941f', '{0} ended without return', '{0} が return なしで終わりました', name);
      return f.ret ? { v: r.ret } : { proc: true };
    }
    // the call asked for: name(arguments), the arguments values (numbers, strings, arrays)
    let main = null;
    const cs = norm(String(callSrc || '').trim());
    if (cs) { main = exprOf(cs, 0); if (main.k !== 'call') throw SetErr('t.the-call-name-arguments-as.d69159', 'The call: name(arguments), as fact(4)', '呼出し：名前(引数) の形です（fact(4) など）'); }
    else {
      const fs = Object.values(prog.funcs), noArg = fs.filter((f) => !f.params.length);
      if (fs.length === 1 && !fs[0].params.length) main = { k: 'call', name: fs[0].name, args: [] };
      else throw SetErr('t.type-the-call-to-run-as.5445e9', 'Type the call to run, as {0}', '実行する呼出しを入れてください（{0} など）', (noArg[0] || fs[0]).name + '(' + (noArg[0] ? '' : '…') + ')');
    }
    const res = { rows, steps: 0, error: null, stopped: false, main, value: undefined, proc: false, args: [], globals: G, printed };
    try {
      for (const g of prog.globals) exec([g], null);
      const args = main.args.map((x) => ev(x, null, 0));
      res.args = args;
      const r = call(main.name, args, 0);
      res.value = r.v; res.proc = !!r.proc;
    } catch (e) {
      if (e === STOP) res.stopped = true;
      else if (e && e.user) res.error = e;
      else throw e;
    }
    res.steps = Math.min(steps, LIM.steps); res.dropped = dropped;
    return res;
  }

  // ------------------------------------------------------------ the mode
  const EX = {
    sum: '○整数型: total(整数型: n)\n  整数型: i, s ← 0\n  for (i を 1 から n まで 1 ずつ増やす)\n    s ← s + i\n  endfor\n  return s',
    max: '○整数型: findMax(整数型の配列: a)\n  整数型: m, k\n  m ← a[1]\n  for (k を 2 から a の要素数 まで 1 ずつ増やす)\n    if (a[k] > m)\n      m ← a[k]\n    endif\n  endfor\n  return m',
    fact: '○整数型: fact(整数型: n)\n  if (n ≦ 1)\n    return 1\n  endif\n  return n × fact(n − 1)',
    sort: '○sortUp(整数型の配列: d)\n  整数型: i, j, t\n  for (i を d の要素数 から 2 まで 1 ずつ減らす)\n    for (j を 1 から i − 1 まで 1 ずつ増やす)\n      if (d[j] > d[j + 1])\n        t ← d[j]\n        d[j] ← d[j + 1]\n        d[j + 1] ← t\n      endif\n    endfor\n  endfor',
    gcd: '○整数型: gcd(整数型: a, 整数型: b)\n  整数型: r\n  while (b ≠ 0)\n    r ← a mod b\n    a ← b\n    b ← r\n  endwhile\n  return a',
    // (the words of IPA's questions)
    divs: '○divisors(整数型: n)\n  整数型: i\n  for (i を 1 から n まで 1 ずつ増やす)\n    if (n ÷ i の余り が 0 と等しい)\n      i の値 を出力する\n    endif\n  endfor',
    digits: '○整数型の配列: digitsOf(整数型: n)\n  整数型の配列: out ← {}\n  do\n    out の末尾 に n mod 10 の値を追加する\n    n ← n ÷ 10 の商\n  while (n > 0)\n  return out'
  };
  function mode() {
    return {
      k: 'trace', label: T('t.pseudo-language-trace-fe.5cab70', 'Pseudo-language trace (FE)', '擬似言語のトレース'),
      fields: [['src', T('t.program-in-the-pseudo.af1f63', 'Program in the pseudo-language of the FE exam (IPA)', '擬似言語のプログラム（基本情報技術者試験・科目 B の記法）'), EX.sum, { multi: true, rows: 9, mono: true, keys: 'code' }], ['call', T('t.call-to-run.6a843e', 'Call to run', '実行する呼出し'), 'total(5)', { ph: 'total(5)', keys: 'call' }]],
      ex: [[T('t.sum-1-to-n.63f8c0', 'Sum 1 to n', '1〜n の和'), { src: EX.sum, call: 'total(5)' }], [T('t.largest.7cf7e8', 'Largest', '最大値'), { src: EX.max, call: 'findMax({4, 9, 2, 7})' }], [T('t.recursion.8f1975', 'Recursion', '再帰'), { src: EX.fact, call: 'fact(4)' }],
        [T('t.sort-a-procedure.13b79f', 'Sort (a procedure)', '整列（手続）'), { src: EX.sort, call: 'sortUp({5, 3, 8, 1})' }], [T('t.while-and-mod.b12328', 'while and mod', 'while と mod'), { src: EX.gcd, call: 'gcd(84, 36)' }], [T('t.do-while-append.6323c2', 'do … while, append', 'do … while と追加'), { src: EX.digits, call: 'digitsOf(2026)' }], [T('t.divisors-printed.23093a', 'Divisors, printed', '約数を出力'), { src: EX.divs, call: 'divisors(12)' }]],
      hint: T('t.the-notation-of-the-pseudo.f364d3', 'The notation of the pseudo-language of the FE exam of Japan (IPA, subject B): ○type: name(type: parameter, …) starts a function (○name(…) a procedure); type: name ← value declares; ← assigns; if (…) / elseif (…) / else / endif, while (…) / endwhile, do / while (…), for (i を 1 から n まで 1 ずつ増やす) / endfor (減らす counts down), return; arrays start at 1: {1, 2, 3}, a[i], a[i, j], a の要素数, a の末尾 に x を追加する; 大域: for a global variable; /* */ and // are notes. × ÷ mod + −; ÷ of two whole numbers drops the fraction; ≠ ≦ ≧ < > =, and, or, not (and and or stop early). Arrays are passed as they are (a procedure can change them). Each step is a row of the table: the line, what it gave, and the values after it (a change in color); a row lights up its line. Up to 3000 steps.',
        '基本情報技術者試験（科目 B）の擬似言語の記法です：○型名: 名前(型名: 引数, …) で関数（○名前(…) は手続）、型名: 変数名 ← 初期値 で宣言、← で代入、if (…) / elseif (…) / else / endif、while (…) / endwhile、do / while (…)、for (i を 1 から n まで 1 ずつ増やす) / endfor（減らす は逆向き）、return。配列は 1 から：{1, 2, 3}、a[i]、a[i, j]、a の要素数、a の末尾 に x を追加する。大域: で大域変数、/* */ と // は注釈。× ÷ mod + −（整数どうしの ÷ は小数点以下を切り捨て）、≠ ≦ ≧ < > =、and、or、not（and と or は途中で決まれば残りを計算しません）。配列はそのまま渡します（手続の中で変えられます）。1 ステップが表の 1 行：行、結果、そのあとの変数の値（変わった値は色つき）。行をタップすると、その行が光ります。3000 ステップまで。') + ' ' + T('t.the-words-of-the-questions.51d2d1', 'The words of the questions of IPA are read too: 7 ÷ 2 の商, 7 ÷ 2 の余り; x が 3 と等しい, と等しくない, 以上, 以下, より大きい, より小さい, 未満, 未定義; {5個の 0}, {2行3列の 0}; a の行数, a の列数, s の文字数, s の i 文字目の文字; x の値 を出力する; 繰返し処理を終了する; for (x に a の要素を順に代入する). With the note /* 実数として計算する */ on its line, ÷ keeps the fraction.', 'IPA の公開問題の書き方も読みます：7 ÷ 2 の商、7 ÷ 2 の余り、x が 3 と等しい（と等しくない・以上・以下・より大きい・より小さい・未満・未定義）、{5個の 0}、{2行3列の 0}、a の行数、a の列数、s の文字数、s の i 文字目の文字、x の値 を出力する、繰返し処理を終了する、for (x に a の要素を順に代入する)。行に /* 実数として計算する */ の注釈があると、÷ は小数まで計算します。'),
      input: (v) => H.oneLine(v.call || '') + ' · ' + clipT(H.oneLine(v.src || ''), 60),
      compute: async (v) => {
        if (!String(v.src || '').trim()) return null;
        const prog = parse(v.src);
        const r = run(prog, v.call);
        const callT = r.main.name + '(' + r.args.map((a) => fmt(a)).join(', ') + ')';
        // the columns: the variables in the order they first appear
        const names = [];
        for (const row of r.rows) for (const k of Object.keys(row.vars)) if (!names.includes(k)) names.push(k);
        const many = new Set(r.rows.map((x) => x.fn)).size > 1 || r.rows.some((x) => x.d > 1);
        const head = [TC('trace', 't.step.dc416e', 'Step', 'ステップ'), T('t.line.ea9676', 'Line', '行')].concat(many ? [TC('trace', 't.in.aef365', 'In', '手続')] : [], [TC('trace', 't.statement.a72ca2', 'Statement', '処理'), T('t.result.5faa59', 'Result', '結果')], names);
        const prev = new Map();
        const rows = r.rows.map((x) => {
          const key = x.fn + '#' + x.d, was = prev.get(key) || {};
          const cells = [String(x.n), String(x.ln || '')].concat(many ? [x.fn + (x.d > 1 ? ' (' + x.d + ')' : '')] : [], [{ text: x.what, class: 'it-trace-src' }, x.res], names.map((k) => (x.vars[k] === undefined ? '' : x.vars[k] !== was[k] && was[k] !== undefined ? { text: x.vars[k], class: 'it-chg' } : x.vars[k])));
          prev.set(key, x.vars);
          return { cells, attrs: { 'data-lk': 'L' + x.ln, tabindex: '0' } };
        });
        // the program with its line numbers (a row lights up its line)
        const code = el('div', { class: 'it-code it-trace-code', role: 'list' }, ...prog.lines.map((t, i) => el('div', { class: 'it-trace-line', 'data-lk': 'L' + (i + 1), role: 'listitem' }, el('span', { class: 'it-trace-n', 'aria-hidden': 'true', text: String(i + 1).padStart(2, ' ') }), el('span', { text: t || ' ' }))));
        const notes = [];
        if (r.steps > r.rows.length) notes.push(TF('t.the-table-shows-the-first-of.13b9ac', 'The table shows the first {0} of {1} steps', '表は {1} ステップのうち最初の {0} ステップです', r.rows.length, r.steps));
        if (r.dropped) notes.push(TF('t.line-of-two-whole-numbers.709ec6', 'Line {0}: ÷ of two whole numbers dropped the fraction. Write “… ÷ … の商” for that, or the note /* 実数として計算する */ on the line for the real quotient', '{0} 行目：整数どうしの ÷ で、小数を切り捨てました。商なら「… ÷ … の商」、小数まで求めるなら、行に /* 実数として計算する */ の注釈を書いてください', r.dropped));
        const said = r.printed.length ? T('t.output.4bed33', 'Output', '出力') + ': ' + clipT(H.oneLine(r.printed.join(' ')), 200) : '';
        let ans, sub = '';
        if (r.error) { ans = TF('t.stopped.983be4', 'Stopped: {0}', '止まりました：{0}', TF(r.error.id, r.error.en, r.error.ja, ...r.error.p)); }
        else if (r.stopped) ans = TF('t.stopped-after-steps-a-loop.ed745e', 'Stopped after {0} steps (a loop that does not end?)', '{0} ステップで中止しました（終わらないループ？）', LIM.steps);
        else if (r.proc) ans = TF('t.done-in-steps.92fcc1', '{0}: done in {1} steps', '{0}：{1} ステップで終了', callT, r.steps);
        else ans = callT + ' = ' + fmt(r.value);
        if (!r.error && !r.stopped) {
          const arrs = r.args.map((a, i) => (Array.isArray(a) ? r.main.args[i] && r.main.args[i].k === 'arr' ? (prog.funcs[r.main.name].params[i].name + ' = ' + fmt(a)) : '' : '')).filter(Boolean);
          sub = r.proc ? (arrs.length || said ? '(' + arrs.concat(said || []).join(', ') + ')' : '') : '(' + (said ? said + ' · ' : '') + TF('t.steps.b491ad', '{0} steps', '{0} ステップ', r.steps) + ')';
        }
        const tbl = { head, rows: rows.map((x) => x.cells.map((c) => (typeof c === 'object' ? c.text : c))), title: T('t.trace-table.412383', 'Trace table', 'トレース表') };
        return { ans, sub, note: notes.join(' · '), blocks: (r.printed.length ? [block(T('t.output.4bed33', 'Output', '出力'), el('div', { class: 'it-code it-trace-out', text: r.printed.join('\n') }))] : []).concat(code, table(head, rows, { cls: 'it-trace-tbl' })), answer: (r.error || r.stopped ? callT + ': ' : '') + ans + (said && sub ? ' ' + sub : ''), table: tbl }; // (it was "fact(4): fact(4) = 24")
      }
    };
  }
  Q._.trace = { mode, parse, run, fmt, LIM };
})();
