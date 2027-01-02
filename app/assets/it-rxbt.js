'use strict';
/* QCalc 2.6.0 (D-264, D-265) — a matcher that goes back (as PCRE, Python and JavaScript do), for what the automaton of it.js cannot hold: the
 * looks around, a group again (\1), what is never given back, a form inside itself (recursion), "if this group matched", \K, \X, \G, verbs.
 * It counts its steps and stops at a limit, so that no expression can hold the page. No screen.
 *   compile(tree, { js })  js: as JavaScript does it (an unset group matches nothing at all, a round that takes nothing is given up, the groups
 *                          inside a repeat are forgotten at each round); else as PCRE does
 *   run(prog, cps, from, whole, limit)  → { s, e, caps } | null; throws { steps: true } at the limit */
(function () {
  const C = window.QIT._.conv, CS = C.CS;
  const BT = window.QIT._.rxbt = {};
  const MOST = 40000; // (instructions)
  const width = C.rxWidth; // (how long what is looked for behind can be: nothing further back is tried)
  const has = (rs, c) => { let lo = 0, hi = rs.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (c < rs[m][0]) hi = m - 1; else if (c > rs[m][1]) lo = m + 1; else return true; } return false; };
  const isLT = (c) => c === 10 || c === 13 || c === 0x2028 || c === 0x2029;

  // the program: an instruction is [op, …]; it goes on to the next, or where it says
  BT.compile = function (tree, o) {
    o = o || {};
    const P = [], G = tree.groups || 0, at = [], calls = [], inside = []; // (inside: the groups open there)
    const put = (...x) => { if (P.length >= MOST) throw Object.assign(new Error('large'), { large: true }); P.push(x); return P.length - 1; };
    // the groups in a node (forgotten at each round, as JavaScript does)
    const caps = (n, out) => { if (!n) return out; if (n.t === 'grp' && n.cap) out.push(n.cap); caps(n.a, out); caps(n.b, out); if (n.c && n.c.a) caps(n.c, out); return out; };
    const node = (n) => {
      switch (n.t) {
        case 'set': put('set', n.s); return;
        case 'eps': return;
        case 'empty': put('fail'); return;
        case 'cat': node(n.a); node(n.b); return;
        case 'or': { const s = put('split', 0, 0); P[s][1] = P.length; node(n.a); const j = put('jmp', 0); P[s][2] = P.length; node(n.b); P[j][1] = P.length; return; }
        case 'grp': {
          if (!n.cap) { node(n.a); return; }
          const over = at[n.cap] === undefined; if (over) at[n.cap] = P.length;
          put('save', 2 * n.cap); inside.push(n.cap); node(n.a); inside.pop(); put('save', 2 * n.cap + 1); put('ret', n.cap); return;
        }
        case 'star': rep(n.a, 0, Infinity, n.lazy); return;
        case 'rep': rep(n.a, n.min, n.max, n.lazy); return;
        case 'bol': put('bol', !!n.m); return;
        case 'eol': put('eol', !!n.m, !!n.z); return;
        case 'wb': put('wb', n.ws, true); return;
        case 'nwb': put('wb', n.ws, false); return;
        case 'look': { const s = put('look', n.behind, n.neg, 0, n.behind ? width(n.a) : null); node(n.a); put('match'); P[s][3] = P.length; return; }
        case 'atom': { const s = put('atom', 0); node(n.a); put('match'); P[s][1] = P.length; return; }
        case 'bref': put('bref', n.g, n.ci); return;
        case 'call': { const s = put('call', n.g, 0); calls.push(s); return; }
        case 'cond': {
          const s = put('cond', n.c.look && n.c.look.behind ? Object.assign({}, n.c, { w: width(n.c.look.a) }) : n.c, 0, 0);
          if (n.c.look) { P[s][3] = P.length; node(n.c.look.a); put('match'); }
          P[s][4] = P.length; node(n.a); const j = put('jmp', 0); P[s][2] = P.length; if (n.b) node(n.b); P[j][1] = P.length; return;
        }
        case 'define': { const j = put('jmp', 0); node(n.a); P[j][1] = P.length; return; }
        case 'keep': put('keep'); return;
        case 'gc': put('gc'); return;
        case 'gpos': put('gpos'); return;
        case 'verb': put('verb', n.v, inside.slice()); return;
      }
      throw new Error('no ' + n.t);
    };
    const rep = (a, min, max, lazy) => {
      const cs = o.js ? caps(a, []) : [], round = () => { if (cs.length) put('forget', cs); node(a); };
      for (let k = 0; k < min; k++) round();
      if (max === Infinity) {
        // L: split body, out; mark; body; moved → L (a round that took nothing: given up in JavaScript, the end of the repeat in PCRE)
        const L = put('split', 0, 0), m = put('mark'); round(); put('moved', m, !!o.js); put('jmp', L); fix(L, L + 1, P.length, lazy);
      } else {
        const outs = [];
        for (let k = min; k < max; k++) { const s = put('split', 0, 0), m = put('mark'); outs.push(s); round(); if (o.js) put('moved', m, true); else put('unmark'); }
        for (const s of outs) fix(s, s + 1, P.length, lazy);
      }
    };
    const fix = (s, body, out, lazy) => { P[s][1] = lazy ? out : body; P[s][2] = lazy ? body : out; };
    const all = put('save', 0); void all;
    if (tree.anchS) put('bol', false);
    node(tree);
    if (tree.anchE) put('eol', false);
    put('ret', 0); put('match');
    at[0] = 1; // (the whole again: after its first save)
    return { P, G, at, js: !!o.js, anchS: tree.anchS };
  };

  // the end of the character as seen (emoji of several code points, a letter and its marks): from the page when it can, else by the marks
  function graphemeEnd(cps, p) {
    if (cps[p] === 13 && cps[p + 1] === 10) return p + 2;
    const Seg = window.Intl && window.Intl.Segmenter;
    if (Seg) { const t = String.fromCodePoint(...cps.slice(p, p + 40)), g = new Seg('en', { granularity: 'grapheme' }).segment(t)[Symbol.iterator]().next().value; return p + Array.from(g ? g.segment : ' ').length; }
    let q = p + 1;
    while (q < cps.length && (/\p{M}/u.test(String.fromCodePoint(cps[q])) || cps[q] === 0x200d || cps[q - 1] === 0x200d || (cps[q] >= 0x1f3fb && cps[q] <= 0x1f3ff))) q++;
    return q;
  }
  const same = (a, b, ci) => a === b || ci && C.csFold([[a, a]]).some(([x, y]) => b >= x && b <= y);

  BT.run = function (M, cps, from, whole, limit, o) {
    const P = M.P, n = cps.length, count = { k: limit || 200000 };
    const ctx = { start: from, last: o && o.last !== undefined ? o.last : from };
    // one attempt from a place; caps: positions (an unset one: −1), marks and rets: linked lists; end: where it must end (a look behind)
    let depth = 0;
    const go = (pc0, pos0, caps0, end, frames, top) => { if (++depth > 1500) throw Object.assign(new Error('deep'), { steps: true }); const r = run1(pc0, pos0, caps0, end, frames, top); depth--; return r; };
    const run1 = (pc0, pos0, caps0, end, frames, top) => {
      const stack = []; // [pc, pos, caps, marks, rets, keep]
      let pc = pc0, pos = pos0, caps = caps0, marks = null, rets = frames, keep = -1;
      const back = () => { const b = stack.pop(); if (!b) return false; [pc, pos, caps, marks, rets, keep] = b; return true; };
      for (;;) {
        if (--count.k < 0) throw Object.assign(new Error('steps'), { steps: true });
        const I = P[pc];
        let ok = true;
        switch (I[0]) {
          case 'set': if (pos < n && has(I[1], cps[pos])) { pos++; pc++; } else ok = false; break;
          case 'fail': ok = false; break;
          case 'jmp': pc = I[1]; break;
          case 'split': stack.push([I[2], pos, caps, marks, rets, keep]); pc = I[1]; if (stack.length > 400000) throw Object.assign(new Error('steps'), { steps: true }); break;
          case 'save': caps = caps.slice(); caps[I[1]] = pos; pc++; break;
          case 'forget': caps = caps.slice(); for (const c of I[1]) { caps[2 * c] = -1; caps[2 * c + 1] = -1; } pc++; break;
          case 'mark': marks = { pos, up: marks }; pc++; break;
          case 'unmark': marks = marks.up; pc++; break;
          case 'moved': { const m = marks; marks = m.up; if (m.pos !== pos) pc++; else if (I[2]) ok = false; else pc += 2; break; }
          case 'bol': if (pos === 0 || I[1] && isLT(cps[pos - 1])) pc++; else ok = false; break;
          case 'eol': if (pos === n || I[1] && isLT(cps[pos]) || I[2] && pos === n - 1 && cps[pos] === 10) pc++; else ok = false; break;
          case 'wb': { const a = pos > 0 && has(I[1], cps[pos - 1]), b = pos < n && has(I[1], cps[pos]); if ((a !== b) === I[2]) pc++; else ok = false; break; }
          case 'look': {
            let r = null;
            if (I[1]) { for (let q = pos - I[4][0], lo = Math.max(0, pos - I[4][1]); q >= lo && !r; q--) r = go(pc + 1, q, caps, pos, null, false); } else r = go(pc + 1, pos, caps, -1, null, false);
            if (I[2] ? r : !r) ok = false; else { if (!I[2]) caps = r.caps; pc = I[3]; }
            break;
          }
          case 'atom': { const r = go(pc + 1, pos, caps, -1, null, false); if (!r) ok = false; else { caps = r.caps; pos = r.e; pc = I[1]; } break; }
          case 'bref': {
            const a = caps[2 * I[1]], b = caps[2 * I[1] + 1];
            if (a < 0 || b < 0 || a === undefined) { if (M.js) pc++; else ok = false; break; }
            const l = b - a;
            if (pos + l > n) { ok = false; break; }
            for (let k = 0; k < l && ok; k++) ok = same(cps[a + k], cps[pos + k], I[2]);
            if (ok) { pos += l; pc++; }
            break;
          }
          case 'call': { let d = 0; for (let r = rets; r; r = r.up) if (r.pos === pos && r.g === I[1]) { d = 1; break; } if (d) throw Object.assign(new Error('loop'), { steps: true }); rets = { g: I[1], pc: pc + 1, caps, pos, up: rets }; pc = M.at[I[1]]; break; }
          case 'ret': if (rets && rets.g === I[1]) { caps = rets.caps; pc = rets.pc; rets = rets.up; } else pc++; break;
          case 'cond': {
            let yes;
            if (I[1].look) { const L = I[1].look; let r = null; if (L.behind) { const w = I[1].w; for (let q = pos - w[0], lo = Math.max(0, pos - w[1]); q >= lo && !r; q--) r = go(I[3], q, caps, pos, null, false); } else r = go(I[3], pos, caps, -1, null, false); yes = L.neg ? !r : !!r; if (r && !L.neg) caps = r.caps; } else if (I[1].rec) yes = !!rets && (I[1].g === undefined || rets.g === I[1].g); else yes = caps[2 * I[1].g + 1] >= 0;
            pc = yes ? I[4] : I[2];
            break;
          }
          case 'keep': keep = pos; pc++; break;
          case 'gc': if (pos < n) { pos = graphemeEnd(cps, pos); pc++; } else ok = false; break;
          case 'gpos': if (pos === ctx.last) pc++; else ok = false; break;
          case 'verb':
            // (the groups open there end there; in a form called, only the call ends)
            if (I[1] === 'ACCEPT' && rets) { caps = rets.caps; pc = rets.pc; rets = rets.up; break; }
            if (I[1] === 'ACCEPT' && I[2].length) { caps = caps.slice(); for (const c of I[2]) caps[2 * c + 1] = pos; }
            if (I[1] === 'ACCEPT') { if (top) return { s: keep >= 0 ? keep : pos0, e: pos, caps }; return { e: pos, caps }; }
            if (I[1] === 'FAIL') { ok = false; break; }
            // (going back past it: no other way from here, and the next search begins here (SKIP) or as always (PRUNE), or not at all (COMMIT))
            stack.push([-1, pos, I[1], null, null, -1]); pc++; break;
          case 'match':
            if (end >= 0 ? pos === end : !(top && whole) || pos === n) return { s: keep >= 0 ? keep : pos0, e: pos, caps };
            ok = false; break;
        }
        if (ok) continue;
        if (!back()) return null;
        if (pc === -1) { if (!top) return null; return { verb: caps, at: pos }; }
      }
    };
    const none = new Array(2 * (M.G + 1)).fill(-1);
    for (let p = from; p <= n; p++) {
      const r = go(0, p, none, -1, null, true);
      if (r && r.verb) { if (r.verb === 'COMMIT') return null; if (r.verb === 'SKIP' && r.at > p) p = r.at - 1; if (whole) return null; continue; }
      if (r) { r.caps = r.caps.slice(); r.caps[0] = r.s; r.caps[1] = r.e; return r; }
      if (whole) return null;
    }
    return null;
  };
  // every match of a text, as rxMatches gives them ({ list: [{ s, e, caps }], cps })
  BT.matches = function (M, text, whole, lim, limit) {
    const cps = Array.from(String(text)).map((c) => c.codePointAt(0)), out = [];
    let pos = 0, last = 0;
    while (pos <= cps.length && out.length < (lim || 1000)) {
      const r = BT.run(M, cps, pos, whole, limit, { last });
      if (!r) break;
      out.push(r);
      if (whole) break;
      last = r.e; pos = r.e > r.s ? r.e : r.e + 1; if (pos <= (out.length > 1 ? out[out.length - 2].e : -1)) pos = r.e + 1;
    }
    return { list: out, cps };
  };
  // whether the whole of a text matches: a function for many texts; null when the expression is too large
  BT.tester = function (tree, o) { let M; try { M = BT.compile(tree, o || { js: !tree.own }); } catch (e) { return null; } return (x) => { try { return !!BT.run(M, Array.from(String(x)).map((c) => c.codePointAt(0)), 0, true, 100000); } catch (e) { if (e.steps) return false; throw e; } }; };
  void CS;
})();
