'use strict';
/* QCalc 2.0.0 (group 4) — the readers of CAD files, with nothing of the page: DXF (ASCII: lines, circles, arcs, polylines with bulges,
 * ellipses, splines, points, texts, dimensions, blocks inserted, layers and their colours, $INSUNITS), STL (ASCII and binary), OBJ and PLY
 * (ASCII and binary) into one mesh, and what is measured on a mesh (its size, surface, volume when closed, centroid, the cut at a height).
 * The function CADP is self-contained: cad.js runs it in a Web Worker made from its source (so a big file does not stop the screen), or
 * on the page when a worker cannot be made. Files from outside: sizes limited, numbers checked, a broken file gives a message, never a
 * crash. */
function CADP() {
  // (2.0.0, the review of 12-07 14:38, 3) blocks may be nested 32 deep and arrays may be any size: the stops are the number of shapes
  // drawn and of entities visited, and what is left out is said under the drawing
  const LIM = { tris: 1000000, ents: 300000, verts: 3000000, insertDepth: 32, insertEnts: 600000, visits: 3000000 };
  const err = (code, extra) => { const e = new Error(code); e.code = code; e.extra = extra; return e; };
  const fin = (x) => typeof x === 'number' && isFinite(x);

  // ------------------------------------------------------------ what a file has and the drawing does not
  // ((2.2.1, refactor/readers-say-221, D-130) the one place where the readers of files (DXF, SVG, STL, OBJ, PLY, STEP, IGES) count what they leave
  // out; the page says it under the drawing (notesLines of cad.js). Plain numbers only, as they go out of the worker. A reader leaves nothing
  // out without a word here, or without "// quiet: <why>" on the line (tests/refactor/readers-say-221.cjs)
  //   skip    the kinds of things not drawn, how many of each   over    the shapes drawn reached the limit
  //   spent   the things visited inside blocks reached the limit   deep    blocks or references too deep or inside themselves
  //   tilted  shapes not on the XY plane, drawn projected   miss    things used that the file does not have, by name
  //   bad     shapes with no size, or with values that cannot be read: not drawn (a value taken for 0 would draw another shape)
  //   cut     the file ends before its end
  const newNotes = () => ({ skip: {}, over: 0, spent: 0, deep: 0, tilted: 0, miss: {}, bad: 0, cut: 0 });
  const say = {
    skip: (N, kind, n = 1) => { if (n > 0) N.skip[kind] = (N.skip[kind] || 0) + n; },
    miss: (N, name) => { const k = String(name).slice(0, 60); N.miss[k] = (N.miss[k] || 0) + 1; },
    bad: (N, n = 1) => { N.bad += n; },
    cut: (N) => { N.cut = 1; }
  };

  // ------------------------------------------------------------ text of a file (DXF, OBJ, ASCII STL and PLY headers)
  function decodeText(bytes, hint) {
    const td = (enc, fatal) => new TextDecoder(enc, { fatal: !!fatal }).decode(bytes);
    if (hint === 'sjis') { try { return td('shift_jis'); } catch (e) { /* below */ } }
    try { return td('utf-8', true); } catch (e) { /* not UTF-8 */ }
    try { return td('windows-1252'); } catch (e) { return td('utf-8'); }
  }

  // ------------------------------------------------------------ DXF
  // the colours of the AutoCAD Colour Index: 1–9 as they are, the rest by hue and shade (close enough to tell layers apart)
  function aci(n) {
    const base = { 1: '#ff0000', 2: '#ffff00', 3: '#00ff00', 4: '#00ffff', 5: '#0000ff', 6: '#ff00ff', 7: '', 8: '#808080', 9: '#c0c0c0' };
    if (base[n] !== undefined) return base[n];
    if (n >= 250 && n <= 255) { const g = Math.round(51 + (n - 250) * 40.8).toString(16).padStart(2, '0'); return '#' + g + g + g; }
    if (n >= 10 && n <= 249) {
      const h = Math.floor((n - 10) / 10) * 15, k = (n - 10) % 10, sh = [1, 1, 0.8, 0.8, 0.6, 0.6, 0.5, 0.5, 0.3, 0.3][k], sat = k % 2 ? 0.5 : 1;
      const f = (m) => { const kk = (m + h / 60) % 6; return sh * (1 - sat * Math.max(0, Math.min(kk, 4 - kk, 1))); };
      return '#' + [f(5), f(3), f(1)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
    }
    return '';
  }
  const UNITS = { 0: '', 1: 'in', 2: 'ft', 3: 'mi', 4: 'mm', 5: 'cm', 6: 'm', 7: 'km', 8: 'µin', 9: 'mil', 10: 'yd', 11: 'Å', 12: 'nm', 13: 'µm', 14: 'dm' };
  // the pairs (code, value) of an ASCII DXF
  function pairs(text) {
    const L = text.split(/\r\n|\n|\r/), out = [];
    for (let i = 0; i + 1 < L.length; i += 2) {
      const c = parseInt(L[i].trim(), 10);
      if (!Number.isInteger(c)) throw err('dxf-broken', i + 1);
      out.push([c, L[i + 1].replace(/\s+$/, '')]);
    }
    return out;
  }
  // ((2.2.1, D-146, NG-503) how many points a smooth piece of a curve has: a multiple of 8, evenly along its parameter. A shape says which of its points are such a
  // piece (runs: [first, last]), and shapeMeasure (cad.js) works out its area and its length from them as a curve, not as straight lines
  const evenly = (n) => 8 * Math.max(1, Math.ceil(n / 8));
  // a bulge between two points → points along the arc (a polyline with curves); run: with the number of points of a smooth piece
  function bulgeArc(a, b, bulge, out, run) {
    const th = 4 * Math.atan(bulge), dx = b[0] - a[0], dy = b[1] - a[1], ch = Math.hypot(dx, dy);
    if (!ch || !fin(th)) return;
    const r = ch / (2 * Math.sin(Math.abs(th) / 2)), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const h = r * Math.cos(Math.abs(th) / 2), sg = bulge > 0 ? 1 : -1;
    const cx = mx - sg * h * dy / ch, cy = my + sg * h * dx / ch;
    const a0 = Math.atan2(a[1] - cy, a[0] - cx), m = Math.max(2, Math.ceil(Math.abs(th) / (Math.PI / 36))), n = run ? evenly(m) : m;
    for (let k = 1; k < n; k++) { const t = a0 + th * k / n; out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
    return { c: [cx, cy], r, a0, th };
  }
  // a B-spline (degree p, knots U, control points P with weights W): its points, and its smooth pieces, one from each knot to the next
  function spline(p, U, P, W) {
    const m = P.length;
    if (m < 2) return { pts: P.slice(), runs: [] };
    if (!U.length || U.length !== m + p + 1) { U = []; for (let i = 0; i <= m + p; i++) U.push(i <= p ? 0 : i >= m ? m - p : i - p); }
    const out = [], runs = [], spans = [];
    for (let k = p; k < m; k++) if (U[k + 1] > U[k]) spans.push(k);
    const n = spans.length > 24 ? 8 : 16;
    for (const k of spans) for (let s = runs.length ? 1 : 0; s <= n; s++) {
      if (s === n) runs.push([runs.length * n, runs.length * n + n]);
      const t = U[k] + (U[k + 1] - U[k]) * s / n, d = [];
      for (let j = 0; j <= p; j++) { const q = P[k - p + j] || P[m - 1], w = W ? W[k - p + j] || 1 : 1; d.push([q[0] * w, q[1] * w, w]); }
      for (let r = 1; r <= p; r++) for (let j = p; j >= r; j--) {
        const i = k - p + j, den = U[i + p - r + 1] - U[i], a = den ? (t - U[i]) / den : 0;
        d[j] = [(1 - a) * d[j - 1][0] + a * d[j][0], (1 - a) * d[j - 1][1] + a * d[j][1], (1 - a) * d[j - 1][2] + a * d[j][2]];
      }
      const q = d[p]; out.push([q[0] / q[2], q[1] / q[2]]);
    }
    return { pts: out, runs };
  }
  // the text of an MTEXT without its formatting (\P new line, {\f…;…}, \S fractions …)
  // (2.0.0, the review of 12-07 14:38, 4) the codes of characters in texts: \U+XXXX (a Unicode character), \M+nXXXX (a character of a
  // multibyte code page: 1 Japanese Shift_JIS, 2 Traditional Chinese Big5, 3 Korean, 4 Johab, 5 Simplified Chinese), %%nnn (a code)
  const MBCS = { 1: 'shift_jis', 2: 'big5', 3: 'euc-kr', 4: 'euc-kr', 5: 'gbk' };
  const charCodes = (s) => s.replace(/\\U\+([0-9A-Fa-f]{4,6})/g, (m, h) => { const c = parseInt(h, 16); return c > 0 && c <= 0x10FFFF && !(c >= 0xD800 && c <= 0xDFFF) ? String.fromCodePoint(c) : ''; })
    .replace(/\\M\+([1-5])([0-9A-Fa-f]{4})/g, (m, n, h) => { try { return new TextDecoder(MBCS[n]).decode(new Uint8Array([parseInt(h.slice(0, 2), 16), parseInt(h.slice(2), 16)])); } catch (e) { return '?'; } })
    .replace(/%%(\d{3})/g, (m, d) => { const c = Number(d); return (c >= 32 && c < 127) || (c >= 160 && c < 256) ? String.fromCharCode(c) : ''; });
  const percent = (s) => s.replace(/%%[cC]/g, '⌀').replace(/%%[dD]/g, '°').replace(/%%[pP]/g, '±').replace(/%%[uUoOkK]/g, '').replace(/%%%/g, '%');
  const mtext = (s) => percent(charCodes(s.replace(/\\\\/g, '\u0000').replace(/\\\{/g, '\u0001').replace(/\\\}/g, '\u0002'))
    .replace(/\\[PNX]/g, '\n').replace(/\\[ACFHQTWp][^;]*;/gi, '').replace(/\\S([^;]*?)[\^/#]([^;]*);/g, (m, a, b) => a.trim() + '/' + b.trim()).replace(/\\S([^;]*);/g, '$1')
    .replace(/\\[LlOoKk]/g, '').replace(/\\~/g, ' ').replace(/[{}]/g, ''))
    .replace(/\u0000/g, '\\').replace(/\u0001/g, '{').replace(/\u0002/g, '}');
  const plainText = (s) => percent(charCodes(s));
  function dxf(bytes) {
    const head = new TextDecoder('latin1').decode(bytes.subarray(0, 22));
    if (/^AutoCAD Binary DXF/.test(head)) throw err('dxf-binary');
    let text = decodeText(bytes);
    const cp = /\$DWGCODEPAGE\s*\r?\n\s*3\s*\r?\n\s*(\S+)/.exec(text.slice(0, 20000));
    if (cp && /932|SJIS|SHIFT/i.test(cp[1])) text = decodeText(bytes, 'sjis');
    const P = pairs(text);
    const layers = {}, blocks = {}, header = {}, NOTE = newNotes();
    // (the names of blocks do not tell capitals apart)
    const blockOf = (n) => blocks['=' + String(n).toUpperCase()];
    let i = 0;
    const layerOf = (name) => { if (!layers[name]) layers[name] = { name, color: '', on: true, n: 0 }; return layers[name]; };
    layerOf('0');
    // the entities read from i on until ENDSEC / ENDBLK; each as the codes it has
    function readEnts(endWord) {
      const list = [];
      while (i < P.length) {
        const [c, v] = P[i];
        if (c === 0 && (v === endWord || v === 'ENDSEC')) break;
        if (c !== 0) { i++; continue; } // quiet: a code before the first entity
        const e = { type: v, g: [] };
        i++;
        while (i < P.length && P[i][0] !== 0) { e.g.push(P[i]); i++; }
        list.push(e);
        if (list.length > LIM.ents) throw err('too-many', LIM.ents);
      }
      if (i >= P.length) say.cut(NOTE);
      return list;
    }
    while (i < P.length) {
      const [c, v] = P[i];
      if (c === 0 && v === 'SECTION') {
        const name = P[i + 1] && P[i + 1][0] === 2 ? P[i + 1][1] : '';
        i += 2;
        if (name === 'HEADER') {
          let key = '';
          while (i < P.length && !(P[i][0] === 0 && P[i][1] === 'ENDSEC')) {
            const [c2, v2] = P[i];
            if (c2 === 9) key = v2; else if (key) { (header[key] = header[key] || {})[c2] = v2; }
            i++;
          }
        } else if (name === 'TABLES') {
          while (i < P.length && !(P[i][0] === 0 && P[i][1] === 'ENDSEC')) {
            if (P[i][0] === 0 && P[i][1] === 'LAYER') {
              i++;
              const g = {};
              while (i < P.length && P[i][0] !== 0) { if (g[P[i][0]] === undefined) g[P[i][0]] = P[i][1]; i++; }
              if (g[2] !== undefined) { const L = layerOf(g[2]); const col = parseInt(g[62] || '7', 10); L.color = aci(Math.abs(col)); L.on = col >= 0 && !(parseInt(g[70] || '0', 10) & 1); L.aci = Math.abs(col); }
            } else i++;
          }
        } else if (name === 'BLOCKS') {
          while (i < P.length && !(P[i][0] === 0 && P[i][1] === 'ENDSEC')) {
            if (P[i][0] === 0 && P[i][1] === 'BLOCK') {
              i++;
              const g = {};
              while (i < P.length && P[i][0] !== 0) { if (g[P[i][0]] === undefined) g[P[i][0]] = P[i][1]; i++; }
              const ents = readEnts('ENDBLK');
              if (g[2] !== undefined) blocks['=' + g[2].toUpperCase()] = { base: [Number(g[10]) || 0, Number(g[20]) || 0], ents, out: parseInt(g[70] || '0', 10) & 12 && !ents.length ? g[1] || g[2] : '' }; // (4, 8: a drawing outside, an XREF)
              while (i < P.length && !(P[i][0] === 0 && P[i][1] === 'ENDBLK')) i++;
              i++;
            } else i++;
          }
        } else if (name === 'ENTITIES') {
          header._ents = (header._ents || []).concat(readEnts('ENDSEC'));
        } else {
          while (i < P.length && !(P[i][0] === 0 && P[i][1] === 'ENDSEC')) i++;
        }
      }
      i++;
    }
    const ents = header._ents || [];
    delete header._ents;
    const out = [];
    let count = 0, visits = 0, stop = false;
    // (2.0.0, the review of 12-07 14:38, 1 and 3) what is not drawn is counted and said under the drawing: the kinds of entities not
    // drawn, the shapes over the limit, the blocks nested too deep (or inside themselves), the shapes on other planes drawn projected
    // (over: the shapes drawn reached the limit, and nothing after is drawn; spent: the entities visited inside blocks reached the limit,
    // and the blocks after are not opened, while the entities of the drawing itself still are)
    const deepNames = new Set(), tooDeep = (bn) => { deepNames.add(String(bn)); NOTE.deep = deepNames.size; };
    const QUIET = { VIEWPORT: 1, ATTDEF: 1, SEQEND: 1, VERTEX: 1, ENDBLK: 1, BLOCK: 1, ENDSEC: 1, EOF: 1, SECTION: 1, DICTIONARY: 1, LAYER: 1 };
    const visit = (depth) => {
      if (stop) return false;
      if (++visits > LIM.visits && depth > 0) { NOTE.spent = 1; return false; }
      return true;
    };
    // a transform: [a, b, c, d, e, f] for x' = a x + c y + e, y' = b x + d y + f
    const I = [1, 0, 0, 1, 0, 0];
    const mul = (A, B) => [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
    const ap = (M, p) => [M[0] * p[0] + M[2] * p[1] + M[4], M[1] * p[0] + M[3] * p[1] + M[5]];
    const det = (M) => M[0] * M[3] - M[1] * M[2];
    const sc = (M) => Math.sqrt(Math.abs(det(M)));
    const uniform = (M) => Math.abs(Math.hypot(M[0], M[1]) - Math.hypot(M[2], M[3])) < 1e-9 * Math.max(1, Math.hypot(M[0], M[1])) && Math.abs(M[0] * M[2] + M[1] * M[3]) < 1e-9 * Math.max(1, Math.hypot(M[0], M[1]) ** 2);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const unit3 = (v) => { const n = Math.hypot(v[0], v[1], v[2]); return n > 0 && fin(n) ? [v[0] / n, v[1] / n, v[2] / n] : null; };
    // the codes of an entity, read once (a block inserted many times is not read again)
    const groups = (e) => {
      if (!e._g) { const g = {}, all = {}; for (const [c, v] of e.g) { if (g[c] === undefined) g[c] = v; (all[c] = all[c] || []).push(v); } e._g = g; e._all = all; }
      return e._g;
    };
    // the extrusion direction of an entity (codes 210, 220, 230; (0, 0, 1) when not given)
    const extrusion = (g) => { const v = [Number(g[210] || 0), Number(g[220] || 0), g[230] === undefined ? 1 : Number(g[230])]; return (v.every(fin) && unit3(v)) || [0, 0, 1]; };
    const flatN = (N) => N[0] === 0 && N[1] === 0;
    // the object coordinate system (OCS) of an entity whose extrusion is not +Z, by the arbitrary axis algorithm of DXF: the 2D map from
    // the OCS x, y onto the WCS x, y (an elevation z moves it by z·N); null for +Z. (0, 0, −1) is exact (a mirror of x); other directions
    // are drawn projected onto the XY plane, and counted to be said
    function ocs(g, zCode) {
      const N = extrusion(g);
      if (flatN(N) && N[2] > 0) return null; // quiet: nothing to turn
      const lim = 1 / 64;
      const Ax = unit3(Math.abs(N[0]) < lim && Math.abs(N[1]) < lim ? cross([0, 1, 0], N) : cross([0, 0, 1], N));
      const Ay = unit3(cross(N, Ax));
      if (!flatN(N)) NOTE.tilted++;
      const z = zCode ? Number(g[zCode]) || 0 : 0;
      return [Ax[0], Ax[1], Ay[0], Ay[1], z * N[0], z * N[1]];
    }
    const DRAWN = { LINE: 1, POINT: 1, CIRCLE: 1, ARC: 1, ELLIPSE: 1, LWPOLYLINE: 1, '3DFACE': 1, SOLID: 1, TRACE: 1, SPLINE: 1, TEXT: 1, MTEXT: 1, ATTRIB: 1, INSERT: 1 };
    // the entities whose points are in their OCS, and the code of their elevation
    const OCS_TYPES = { CIRCLE: 30, ARC: 30, LWPOLYLINE: 38, TEXT: 30, ATTRIB: 30, INSERT: 30, SOLID: 30, TRACE: 30 };
    // (z values that differ: a shape not parallel to the XY plane, drawn projected)
    const zDiffer = (all, codes) => { const zs = []; for (const c of codes) for (const v of all[c] || []) { const z = Number(v); if (fin(z)) zs.push(z); } return zs.some((z) => Math.abs(z - zs[0]) > 1e-9 * Math.max(1, Math.abs(zs[0]))); };
    function push(o) {
      if (stop) return; // quiet: over the limit, said
      if (count >= LIM.insertEnts) { stop = true; NOTE.over++; return; } // quiet: over, said
      out.push(o); count++;
    }
    // the layer and colour of an entity: layer 0 inside a block takes the layer of the insert; colour 0 is by block, 256 by layer
    function layerColor(g, inLayer, inColor) {
      let layer = g[8] !== undefined ? g[8] : '0';
      if (layer === '0' && inLayer) layer = inLayer;
      const ci = g[62] !== undefined ? parseInt(g[62], 10) : 256;
      const color = ci === 0 ? (inColor || '') : ci === 256 || !Number.isFinite(ci) ? '' : aci(Math.abs(ci));
      return { layer, color };
    }
    function walk(list, M, inLayer, inColor, depth, dimOf) {
      for (let k = 0; k < list.length; k++) {
        if (!visit(depth)) return;
        const e = list[k];
        if (e.type === 'POLYLINE') {
          // the old POLYLINE with VERTEX entities after it, until SEQEND
          const vEnts = [];
          let j = k + 1;
          for (; j < list.length && list[j].type === 'VERTEX'; j++) vEnts.push(list[j]);
          if (j < list.length && list[j].type === 'SEQEND') j++;
          k = j - 1;
          polyline(e, vEnts, M, inLayer, inColor);
          continue;
        }
        one(e, M, inLayer, inColor, depth, dimOf);
      }
    }
    // an entity with a place or a size that is written and is no number: said, and not drawn (until 2.2.1 taken for 0)
    const SIZES = { CIRCLE: [40], ARC: [40, 50, 51], ELLIPSE: [40, 41, 42], LWPOLYLINE: [42], VERTEX: [42], SPLINE: [40, 41], TEXT: [40, 50], MTEXT: [40, 50], ATTRIB: [40, 50], INSERT: [41, 42, 44, 45, 50] };
    const unread = (e) => { const more = SIZES[e.type] || []; return e.g.some(([c, v]) => ((c >= 10 && c < 40) || more.includes(c)) && v.trim() !== '' && !fin(Number(v))); }; // num-ok: draw
    function polyline(e, vEnts, M, inLayer, inColor) {
      const g = groups(e), flags = parseInt(g[70] || '0', 10);
      if (flags & (16 | 64)) { say.skip(NOTE, 'POLYMESH'); return; } // (polyface and polygon meshes: 3D, not drawn in 2D)
      const verts = [], zs = [];
      for (const ve of vEnts) {
        const h = groups(ve), vf = parseInt(h[70] || '0', 10);
        if (vf & 128 && !(vf & 64)) continue; // quiet: a face of a mesh, not a corner
        if (unread(ve)) { say.bad(NOTE); return; }
        verts.push([Number(h[10] || 0), Number(h[20] || 0), Number(h[42]) || 0]);
        zs.push(h[30]);
      }
      // a 3D polyline (flag 8): its points are in the WCS; a 2D one: in its OCS, at the elevation of code 30
      const O = flags & 8 ? null : ocs(g, 30);
      if (flags & 8 && zDiffer({ 30: zs }, [30])) NOTE.tilted++;
      const { layer, color } = layerColor(g, inLayer, inColor);
      polyOut(verts, !!(flags & 1), O ? mul(M, O) : M, { layer, color, dim: null }, layerOf(layer));
    }
    function one(e, M, inLayer, inColor, depth, dimOf) {
      const g = groups(e), all = e._all;
      const num = (c, d) => { const x = Number(g[c]); return fin(x) ? x : d === undefined ? 0 : d; };
      const { layer, color } = layerColor(g, inLayer, inColor);
      const L = layerOf(layer);
      const base = { layer, color, dim: dimOf || null };
      const t = e.type;
      const O = OCS_TYPES[t] ? ocs(g, OCS_TYPES[t]) : null, MO = O ? mul(M, O) : M;
      if (!QUIET[t] && DRAWN[t] && unread(e)) { say.bad(NOTE); return; }
      const pt = (cx, cy) => ap(MO, [num(cx), num(cy)]);  // a point in the OCS of the entity
      const wpt = (cx, cy) => ap(M, [num(cx), num(cy)]);  // a point in the WCS
      if (t === 'LINE') { if (zDiffer(all, [30, 31])) NOTE.tilted++; push(Object.assign({ t: 'line', a: wpt(10, 20), b: wpt(11, 21) }, base)); L.n++; return; }
      if (t === 'POINT') { push(Object.assign({ t: 'point', p: wpt(10, 20) }, base)); L.n++; return; }
      if (t === 'CIRCLE' || t === 'ARC') {
        const c = [num(10), num(20)], r = num(40);
        if (!(r > 0)) { say.bad(NOTE); return; }
        let a0 = t === 'ARC' ? num(50) * Math.PI / 180 : 0, a1 = t === 'ARC' ? num(51) * Math.PI / 180 : 2 * Math.PI;
        if (a1 <= a0) a1 += 2 * Math.PI;
        if (uniform(MO)) {
          const cc = ap(MO, c), s = Math.hypot(MO[0], MO[1]), rot = Math.atan2(MO[1], MO[0]), flip = det(MO) < 0;
          if (t === 'CIRCLE') push(Object.assign({ t: 'circle', c: cc, r: r * s }, base));
          else push(Object.assign({ t: 'arc', c: cc, r: r * s, a0: flip ? rot - a1 : rot + a0, a1: flip ? rot - a0 : rot + a1 }, base));
        } else {
          const n = evenly(Math.max(12, Math.ceil((a1 - a0) / (Math.PI / 36)))), pts = [];
          for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; pts.push(ap(MO, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)])); }
          push(Object.assign({ t: 'poly', pts, closed: t === 'CIRCLE', curve: true, runs: [[0, n]] }, base));
        }
        L.n++; return;
      }
      if (t === 'ELLIPSE') {
        // the centre and the major axis are in the WCS; the minor axis is N × major · ratio (so (0, 0, −1) turns the other way)
        const N = extrusion(g), flat = flatN(N);
        if (!flat) NOTE.tilted++;
        const c = [num(10), num(20)], maj = [num(11), num(21), num(31)], ratio = num(40, 1);
        let s0 = num(41, 0), s1 = num(42, 2 * Math.PI);
        if (s1 <= s0) s1 += 2 * Math.PI;
        const a = Math.hypot(maj[0], maj[1], maj[2]); if (!a) { say.bad(NOTE); return; }
        const mn = cross(N, maj).map((v) => v * ratio), n = evenly(Math.max(24, Math.ceil((s1 - s0) / (Math.PI / 48)))), pts = [];
        for (let k = 0; k <= n; k++) { const s = s0 + (s1 - s0) * k / n, cs = Math.cos(s), sn = Math.sin(s); pts.push(ap(M, [c[0] + maj[0] * cs + mn[0] * sn, c[1] + maj[1] * cs + mn[1] * sn])); }
        // (its sizes for measuring, when it lies flat and the drawing is not stretched one way more than the other: area π a b)
        push(Object.assign({ t: 'poly', pts, closed: Math.abs(s1 - s0 - 2 * Math.PI) < 1e-9, curve: true, runs: [[0, n]], ellipse: flat && !maj[2] && uniform(M) ? { a: a * sc(M), b: a * ratio * sc(M), c: ap(M, c) } : null }, base));
        L.n++; return;
      }
      if (t === 'LWPOLYLINE') {
        const closed = !!(parseInt(g[70] || '0', 10) & 1);
        // the bulges belong to the vertex before them: read in order
        const verts = []; let cur = null;
        for (const [c, v] of e.g) { if (c === 10) { cur = [Number(v), 0, 0]; verts.push(cur); } else if (c === 20 && cur) cur[1] = Number(v); else if (c === 42 && cur) cur[2] = Number(v); }
        polyOut(verts, closed, MO, base, L);
        return;
      }
      if (t === '3DFACE') {
        if (zDiffer(all, [30, 31, 32, 33])) NOTE.tilted++;
        push(Object.assign({ t: 'poly', pts: [wpt(10, 20), wpt(11, 21), wpt(12, 22), wpt(13, 23)], closed: true }, base)); L.n++; return;
      }
      if (t === 'SOLID' || t === 'TRACE') {
        // (the corners of a SOLID go 1, 2, 4, 3)
        push(Object.assign({ t: 'poly', pts: [pt(10, 20), pt(11, 21), pt(13, 23), pt(12, 22)], closed: true }, base)); L.n++; return;
      }
      if (t === 'SPLINE') {
        if (zDiffer(all, [30, 31])) NOTE.tilted++;
        const p = parseInt(g[71] || '3', 10), U = (all[40] || []).map(Number), W = (all[41] || []).map(Number);
        const cps = []; let cur = null;
        for (const [c, v] of e.g) { if (c === 10) { cur = [Number(v), 0]; cps.push(cur); } else if (c === 20 && cur) cur[1] = Number(v); }
        const fit = []; cur = null;
        for (const [c, v] of e.g) { if (c === 11) { cur = [Number(v), 0]; fit.push(cur); } else if (c === 21 && cur) cur[1] = Number(v); }
        const { pts, runs } = cps.length >= 2 ? spline(Math.max(1, Math.min(p, cps.length - 1)), U, cps, W.length === cps.length ? W : null) : { pts: fit, runs: [] };
        if (pts.length >= 2) { push(Object.assign({ t: 'poly', pts: pts.map((q) => ap(M, q)), closed: !!(parseInt(g[70] || '0', 10) & 1), curve: true, runs }, base)); L.n++; } else say.bad(NOTE);
        return;
      }
      if (t === 'TEXT' || t === 'MTEXT' || t === 'ATTRIB') {
        let s = g[1] || '';
        if (t === 'MTEXT') s = mtext((all[3] || []).join('') + s); else s = plainText(s);
        if (!s.trim()) return; // quiet: an empty text
        let p, T, dir;
        if (t === 'MTEXT') {
          // the point is in the WCS; the direction: 11, 21 in the WCS, or else the angle 50 in the OCS
          const Om = ocs(g);
          p = wpt(10, 20);
          if (g[11] !== undefined || g[21] !== undefined) { T = M; dir = [num(11), num(21)]; if (!dir[0] && !dir[1]) dir = [1, 0]; }
          else { T = Om ? mul(M, Om) : M; const a = num(50) * Math.PI / 180; dir = [Math.cos(a), Math.sin(a)]; }
        } else {
          T = MO; p = (num(72) || num(73)) && g[11] !== undefined ? pt(11, 21) : pt(10, 20);
          const a = num(50) * Math.PI / 180; dir = [Math.cos(a), Math.sin(a)];
        }
        let rot = Math.atan2(T[1] * dir[0] + T[3] * dir[1], T[0] * dir[0] + T[2] * dir[1]);
        let hal = t === 'MTEXT' ? [0, 0, 1, 2, 0, 1, 2, 0, 1, 2][num(71, 1)] || 0 : num(72);
        // a text seen from behind (mirrored) is drawn readable: turned half round, and its left and right alignment swapped
        if (det(T) < 0) { rot += Math.PI; hal = hal === 0 ? 2 : hal === 2 ? 0 : hal; }
        push(Object.assign({ t: 'text', p, h: num(40, 2.5) * sc(T), rot, s: s.slice(0, 500), hal }, base)); L.n++; return;
      }
      if (t === 'DIMENSION') {
        const bn = g[2], val = num(42, NaN), over = g[1] || '';
        const dim = { kind: parseInt(g[70] || '0', 10) & 7, value: val, text: over };
        if (bn && blockOf(bn) && depth < LIM.insertDepth) walk(blockOf(bn).ents, M, layer, color, depth + 1, dim);
        else {
          if (bn && blockOf(bn)) tooDeep(bn);
          const a = wpt(13, 23), d = wpt(10, 20);
          push(Object.assign({ t: 'line', a, b: d }, base, { dim }));
          if (fin(val)) push(Object.assign({ t: 'text', p: wpt(11, 21), h: 2.5 * sc(M), rot: 0, s: over && over !== '<>' ? plainText(over.replace('<>', String(val))) : String(+val.toPrecision(8)), hal: 1 }, base, { dim }));
        }
        L.n++; return;
      }
      if (t === 'INSERT') {
        const bn = g[2], B = blockOf(bn);
        if (!B || B.out) { say.miss(NOTE, B ? B.out : bn === undefined ? '?' : bn); return; }
        if (depth >= LIM.insertDepth) { tooDeep(bn); return; }
        // (arrays of any size: the limits are the shapes drawn and the entities visited)
        const sx = num(41, 1), sy = num(42, 1), rot = num(50) * Math.PI / 180, nc = Math.max(1, parseInt(g[70] || '1', 10) || 1), nr = Math.max(1, parseInt(g[71] || '1', 10) || 1);
        const cs = num(44), rs = num(45);
        for (let r = 0; r < nr; r++) for (let cI = 0; cI < nc; cI++) {
          if ((r || cI) && !visit(depth + 1)) return;
          const ox = num(10) + Math.cos(rot) * cI * cs - Math.sin(rot) * r * rs, oy = num(20) + Math.sin(rot) * cI * cs + Math.cos(rot) * r * rs;
          // x' = OCS · T(insert) · R(rot) · S(sx, sy) · T(−base) x
          const Mb = mul(mul([1, 0, 0, 1, ox, oy], [Math.cos(rot), Math.sin(rot), -Math.sin(rot), Math.cos(rot), 0, 0]), mul([sx, 0, 0, sy, 0, 0], [1, 0, 0, 1, -B.base[0], -B.base[1]]));
          walk(B.ents, mul(MO, Mb), layer, color, depth + 1, dimOf);
          if (stop || NOTE.spent) return; // quiet: over or spent, said
        }
        return;
      }
      if (!QUIET[t]) say.skip(NOTE, t);
    }
    function polyOut(verts, closed, M, base, L) {
      const pts = [];
      const vs = verts;
      if (vs.length < 2) { say.bad(NOTE); return; }
      const n = vs.length, curve = vs.some((v) => v[2]);
      const arcs = [], runs = [], round = uniform(M);
      for (let k = 0; k < (closed ? n : n - 1); k++) {
        const a = vs[k], b = vs[(k + 1) % n];
        pts.push(ap(M, [a[0], a[1]]));
        if (a[2]) {
          const tmp = [];
          const A = bulgeArc([a[0], a[1]], [b[0], b[1]], a[2], tmp, !round);
          for (const q of tmp) pts.push(ap(M, q));
          // (th: the angle turned, negative clockwise, as drawn: a mirror turns it the other way)
          const from = pts.length - tmp.length - 1;
          if (A && !round) runs.push([from, pts.length]);
          if (A && round) arcs.push({ c: ap(M, A.c), r: A.r * Math.hypot(M[0], M[1]), th: det(M) < 0 ? -A.th : A.th, from, to: pts.length });
        }
      }
      if (!closed) pts.push(ap(M, [vs[n - 1][0], vs[n - 1][1]]));
      push(Object.assign({ t: 'poly', pts, closed, curve, arcs, runs, verts: vs.length }, base)); L.n++;
    }
    walk(ents, I, null, '', 0, null);
    // (2.0.0, the review of 12-07 14:38, 6) an empty file, or one with nothing that can be drawn, says so
    if (!out.length) throw err('no-shapes', NOTE);
    const unitCode = header.$INSUNITS ? parseInt(header.$INSUNITS[70], 10) : 0;
    return { kind: '2d', format: 'DXF', ents: out, layers: Object.values(layers).filter((L) => L.n > 0 || out.some((o) => o.layer === L.name)) /* quiet: layers with nothing on them */, unit: UNITS[unitCode] || '', unitCode, header: { acad: header.$ACADVER ? header.$ACADVER[1] : '' }, notes: NOTE };
  }

  // ------------------------------------------------------------ 3D meshes: positions (x, y, z for each corner, 3 corners a triangle)
  function meshOut(pos, n, fmt, extra) {
    if (!n) throw err('no-triangles', extra && extra.notes);
    return Object.assign({ kind: '3d', format: fmt, pos: n * 9 === pos.length ? pos : pos.subarray(0, n * 9), tris: n }, extra || {});
  }
  function stl(bytes) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (bytes.length >= 84) {
      const n = dv.getUint32(80, true);
      if (84 + n * 50 === bytes.length) {
        if (n > LIM.tris) throw err('too-many-tris', n);
        const pos = new Float32Array(n * 9);
        for (let t = 0; t < n; t++) { const o = 84 + t * 50 + 12; for (let k = 0; k < 9; k++) pos[t * 9 + k] = dv.getFloat32(o + k * 4, true); }
        return meshOut(checkPos(pos), n, 'STL', { binary: true });
      }
    }
    const text = new TextDecoder('latin1').decode(bytes);
    if (!/^\s*solid/i.test(text) || !/facet/i.test(text)) { if (bytes.length >= 84) throw err('stl-size'); throw err('stl-broken'); }
    // ((2.2.1) facet by facet: a facet with a corner less moved the corners after it into other triangles until then, and nothing was said)
    const re = /\bfacet\s+normal|\bvertex\s+(\S+)\s+(\S+)\s+(\S+)/gi, v = [], N = newNotes();
    let m, one = null;
    const end = () => { if (one && one.length === 9) { for (const x of one) v.push(x); if (v.length > LIM.tris * 9) throw err('too-many-tris', Math.floor(v.length / 9)); } else if (one) say.bad(N); };
    while ((m = re.exec(text))) { if (m[1] === undefined) { end(); one = []; } else if (one) one.push(Number(m[1]), Number(m[2]), Number(m[3])); } // num-ok: draw
    end();
    if (!/endsolid/i.test(text)) say.cut(N);
    return meshOut(checkPos(Float32Array.from(v)), v.length / 9, 'STL', { binary: false, notes: N });
  }
  // ((2.3.2, CM-1) the triangles of a face of more than three corners (OBJ, PLY; the corners ids in V, x y z each). A fan from its first corner is right for a convex
  // face only: over a notch the triangles lie on each other, the volume comes out right but the area was up to 14 % too large, and the notch was drawn filled.
  // A face with a corner that turns inward: its ears cut off one after another, seen along its normal
  function faceTris(ids, V, tri) {
    const n = ids.length;
    if (n === 4) { // (most of them: the two triangles of the fan turn the same way)
      const a = ids[0] * 3, b = ids[1] * 3, c = ids[2] * 3, d = ids[3] * 3, x = V[a], y = V[a + 1], z = V[a + 2], bx = V[b] - x, by = V[b + 1] - y, bz = V[b + 2] - z, cx = V[c] - x, cy = V[c + 1] - y, cz = V[c + 2] - z, dx = V[d] - x, dy = V[d + 1] - y, dz = V[d + 2] - z;
      if ((by * cz - bz * cy) * (cy * dz - cz * dy) + (bz * cx - bx * cz) * (cz * dx - cx * dz) + (bx * cy - by * cx) * (cx * dy - cy * dx) >= 0) { tri.push(ids[0], ids[1], ids[2], ids[0], ids[2], ids[3]); return; }
    }
    const X = ids.map((k) => k * 3), N = [0, 0, 0], o = X[0], P = [];
    for (let j = 0; j < n; j++) { const a = X[j], b = X[(j + 1) % n], u = [V[a] - V[o], V[a + 1] - V[o + 1], V[a + 2] - V[o + 2]], w = [V[b] - V[o], V[b + 1] - V[o + 1], V[b + 2] - V[o + 2]]; N[0] += u[1] * w[2] - u[2] * w[1]; N[1] += u[2] * w[0] - u[0] * w[2]; N[2] += u[0] * w[1] - u[1] * w[0]; }
    const A = N.map(Math.abs), ax = A[0] >= A[1] && A[0] >= A[2] ? 0 : A[1] >= A[2] ? 1 : 2, i = (ax + 1) % 3, k = (ax + 2) % 3, sg = N[ax] < 0 ? -1 : 1, tiny = 1e-12 * A[ax];
    for (const a of X) P.push([V[a + i] - V[o + i], V[a + k] - V[o + k]]);
    const turn = (a, b, c) => sg * ((P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]));
    const L = Array.from({ length: n }, (_, j) => j), put = (a, b, c) => { tri.push(ids[a], ids[b], ids[c]); };
    if (n < 5000 && L.some((j) => turn((j + n - 1) % n, j, (j + 1) % n) < -tiny)) {
      const same = (a, b) => P[a][0] === P[b][0] && P[a][1] === P[b][1];
      // (corners in a straight line give no triangle worth having: only when nothing else is left)
      for (let j = 0, miss = 0, flat = false; L.length > 3;) {
        const m = L.length; j %= m;
        if (miss >= m) { if (flat) break; flat = true; miss = 0; }
        const a = L[(j + m - 1) % m], b = L[j], c = L[(j + 1) % m], t = turn(a, b, c);
        if (t < -tiny || (t <= tiny ? !flat : L.some((q) => q !== a && q !== b && q !== c && !same(q, a) && !same(q, b) && !same(q, c) && turn(a, b, q) >= 0 && turn(b, c, q) >= 0 && turn(c, a, q) >= 0))) { j++; miss++; continue; }
        put(a, b, c); L.splice(j, 1); miss = 0; flat = false;
      }
    }
    for (let j = 1; j + 1 < L.length; j++) put(L[0], L[j], L[j + 1]);
  }
  function checkPos(pos) { for (let k = 0; k < pos.length; k++) if (!fin(pos[k])) throw err('bad-number'); return pos; }
  function obj(bytes) {
    const text = decodeText(bytes).replace(/\\[ \t]*\r?\n/g, ' '), V = [], tri = [], N = newNotes(); // (a line ending in "\\" goes on in the next)
    let groups = 0;
    for (const line of text.split(/\r?\n/)) {
      const s = line.trim().replace(/\t/g, ' ');
      if (s.startsWith('v ')) { const a = s.split(/\s+/); const x = Number(a[1]), y = Number(a[2]), z = Number(a[3]); if (!fin(x) || !fin(y) || !fin(z)) throw err('bad-number'); V.push(x, y, z); if (V.length > LIM.verts * 3) throw err('too-many-verts'); }
      else if (s.startsWith('f ')) {
        const idx = s.split(/\s+/).slice(1).map((w) => { const k = parseInt(w.split('/')[0], 10); return k < 0 ? V.length / 3 + k : k - 1; });
        if (idx.some((k) => !Number.isInteger(k) || k < 0 || k >= V.length / 3)) throw err('obj-index');
        if (idx.length < 3) say.bad(N);
        if (idx.length === 3) tri.push(idx[0], idx[1], idx[2]); else if (idx.length > 3) faceTris(idx, V, tri);
        if (tri.length > LIM.tris * 3) throw err('too-many-tris', tri.length / 3);
      } else if (s.startsWith('o ') || s.startsWith('g ')) groups++;
      // (lines, points, curves and curved surfaces; the rest of the words of OBJ say how to draw, not what)
      else { const k = /^(l|p|curv2?|surf) /.exec(s); if (k) say.skip(N, k[1]); }
    }
    const n = tri.length / 3, pos = new Float32Array(n * 9);
    for (let k = 0; k < tri.length; k++) { const o = tri[k] * 3; pos[k * 3] = V[o]; pos[k * 3 + 1] = V[o + 1]; pos[k * 3 + 2] = V[o + 2]; }
    return meshOut(pos, n, 'OBJ', { groups, notes: N });
  }
  function ply(bytes) {
    // the header in ASCII up to end_header
    const lim = Math.min(bytes.length, 65536), headText = new TextDecoder('latin1').decode(bytes.subarray(0, lim));
    const he = headText.indexOf('end_header');
    if (!/^ply/.test(headText) || he < 0) throw err('ply-broken');
    const nl = headText.indexOf('\n', he), body = nl + 1;
    const lines = headText.slice(0, he).split(/\r?\n/);
    let fmt = 'ascii';
    const elems = [];
    for (const l of lines) {
      const a = l.trim().split(/\s+/);
      if (a[0] === 'format') fmt = a[1];
      else if (a[0] === 'element') elems.push({ name: a[1], n: parseInt(a[2], 10), props: [] });
      else if (a[0] === 'property' && elems.length) elems[elems.length - 1].props.push(a[1] === 'list' ? { list: true, ct: a[2], it: a[3], name: a[4] } : { t: a[1], name: a[2] });
    }
    const ve = elems.find((e) => e.name === 'vertex'), fe = elems.find((e) => e.name === 'face');
    if (!ve || !fe) throw err('ply-broken');
    if (ve.n > LIM.verts) throw err('too-many-verts');
    const SZ = { char: 1, uchar: 1, int8: 1, uint8: 1, short: 2, ushort: 2, int16: 2, uint16: 2, int: 4, uint: 4, int32: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 };
    const V = new Float64Array(ve.n * 3), tri = [], N = newNotes();
    for (const e of elems) if (e !== ve && e !== fe) say.skip(N, e.name, e.n);
    const xi = ve.props.findIndex((p) => p.name === 'x'), yi = ve.props.findIndex((p) => p.name === 'y'), zi = ve.props.findIndex((p) => p.name === 'z');
    if (xi < 0 || yi < 0 || zi < 0) throw err('ply-broken');
    const faceProp = fe.props.find((p) => p.list && /vertex_ind/.test(p.name)) || fe.props.find((p) => p.list);
    if (!faceProp) throw err('ply-broken');
    const known = elems.indexOf(ve) < elems.indexOf(fe); // (the places of the corners are read before the faces, as nearly always)
    const face = (ids) => { if (ids.length > 3 && known && ids.every((k) => k >= 0 && k < ve.n)) faceTris(ids, V, tri); else for (let j = 1; j + 1 < ids.length; j++) tri.push(ids[0], ids[j], ids[j + 1]); };
    if (fmt === 'ascii') {
      const words = new TextDecoder('latin1').decode(bytes.subarray(body)).split(/\s+/).filter(Boolean); // quiet: the spaces
      let w = 0;
      for (const e of elems) {
        for (let k = 0; k < e.n; k++) {
          if (e === ve) { for (let j = 0; j < e.props.length; j++) { const x = Number(words[w++]); if (j === xi) V[k * 3] = x; else if (j === yi) V[k * 3 + 1] = x; else if (j === zi) V[k * 3 + 2] = x; } }
          else for (const p of e.props) {
            if (p.list) { const c = parseInt(words[w++], 10); const ids = []; for (let j = 0; j < c; j++) ids.push(parseInt(words[w++], 10)); if (e === fe && p === faceProp) { if (!(c > 2)) say.bad(N); face(ids); } }
            else w++;
          }
          if (w > words.length) throw err('ply-broken');
        }
        if (tri.length > LIM.tris * 3) throw err('too-many-tris', tri.length / 3);
      }
    } else {
      const le = fmt === 'binary_little_endian', dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      let o = body;
      const rd = (t) => { const s = SZ[t]; if (!s || o + s > bytes.length) throw err('ply-broken'); let v; switch (t) { case 'char': case 'int8': v = dv.getInt8(o); break; case 'uchar': case 'uint8': v = dv.getUint8(o); break; case 'short': case 'int16': v = dv.getInt16(o, le); break; case 'ushort': case 'uint16': v = dv.getUint16(o, le); break; case 'int': case 'int32': v = dv.getInt32(o, le); break; case 'uint': case 'uint32': v = dv.getUint32(o, le); break; case 'float': case 'float32': v = dv.getFloat32(o, le); break; default: v = dv.getFloat64(o, le); } o += s; return v; };
      for (const e of elems) {
        for (let k = 0; k < e.n; k++) {
          if (e === ve) { for (let j = 0; j < e.props.length; j++) { const p = e.props[j]; if (p.list) { const c = rd(p.ct); for (let q = 0; q < c; q++) rd(p.it); continue; } // quiet: a list of a vertex, not its place
            const x = rd(p.t); if (j === xi) V[k * 3] = x; else if (j === yi) V[k * 3 + 1] = x; else if (j === zi) V[k * 3 + 2] = x; } }
          else for (const p of e.props) {
            if (p.list) { const c = rd(p.ct); if (!(c >= 0 && c * (SZ[p.it] || 1) <= bytes.length - o)) throw err('ply-broken'); const ids = []; for (let j = 0; j < c; j++) ids.push(rd(p.it)); if (e === fe && p === faceProp) { if (!(c > 2)) say.bad(N); face(ids); } }
            else rd(p.t);
          }
          if (tri.length > LIM.tris * 3) throw err('too-many-tris', tri.length / 3);
        }
      }
    }
    const n = tri.length / 3, pos = new Float32Array(n * 9);
    for (let k = 0; k < tri.length; k++) { const id = tri[k]; if (!(id >= 0 && id < ve.n)) throw err('ply-broken'); pos[k * 3] = V[id * 3]; pos[k * 3 + 1] = V[id * 3 + 1]; pos[k * 3 + 2] = V[id * 3 + 2]; }
    return meshOut(checkPos(pos), n, 'PLY', { binary: fmt !== 'ascii', notes: N });
  }

  // ------------------------------------------------------------ what a mesh measures
  // The corners joined into vertices by position (a tolerance of 1e-6 of the size of the box), with a hash table of typed arrays: a
  // million triangles in a few tens of MB. verts: x, y, z of each vertex; idx: the vertex of each corner; box.
  function boxOf(V, n3) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let k = 0; k < n3; k += 3) { const x = V[k], y = V[k + 1], z = V[k + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    return [x0, x1, y0, y1, z0, z1];
  }
  const hash3 = (a, b, c) => Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791);
  function weld(pos) {
    const nc = pos.length / 3, box = boxOf(pos, pos.length), [x0, x1, y0, y1, z0, z1] = box;
    const size = Math.max(x1 - x0, y1 - y0, z1 - z0), tol = size > 0 ? size * 1e-6 : 1e-12, inv = 1 / tol;
    const cap = 1 << Math.max(10, Math.ceil(Math.log2(nc * 1.5 + 1))), mask = cap - 1, tab = new Int32Array(cap).fill(-1);
    const first = new Int32Array(nc), idx = new Uint32Array(nc);
    const q = (k, o, lo) => Math.round((pos[k * 3 + o] - lo) * inv);
    let m = 0;
    for (let k = 0; k < nc; k++) {
      const ix = q(k, 0, x0), iy = q(k, 1, y0), iz = q(k, 2, z0);
      let h = hash3(ix, iy, iz) & mask;
      for (;;) {
        const v = tab[h];
        if (v < 0) { tab[h] = m; first[m] = k; idx[k] = m; m++; break; }
        const f = first[v];
        if (q(f, 0, x0) === ix && q(f, 1, y0) === iy && q(f, 2, z0) === iz) { idx[k] = v; break; }
        h = (h + 1) & mask;
      }
    }
    const verts = new Float32Array(m * 3);
    for (let v = 0; v < m; v++) { const f = first[v] * 3; verts[v * 3] = pos[f]; verts[v * 3 + 1] = pos[f + 1]; verts[v * 3 + 2] = pos[f + 2]; }
    return { verts, idx, m, box, tol };
  }
  // size, surface, volume (closed: every edge between exactly two triangles, taken once each way), centroid; the edges by sorting
  // their keys (no map of a million edges)
  function analyze(pos, W) {
    W = W || weld(pos);
    const n = pos.length / 9, [x0, x1, y0, y1, z0, z1] = W.box;
    let area = 0, vol = 0, cx = 0, cy = 0, cz = 0;
    // (the volume about the centre of the box: fewer digits lost far from the origin)
    const ox = (x0 + x1) / 2, oy = (y0 + y1) / 2, oz = (z0 + z1) / 2;
    for (let t = 0; t < n; t++) {
      const o = t * 9, ax = pos[o] - ox, ay = pos[o + 1] - oy, az = pos[o + 2] - oz, bx = pos[o + 3] - ox, by = pos[o + 4] - oy, bz = pos[o + 5] - oz, qx = pos[o + 6] - ox, qy = pos[o + 7] - oy, qz = pos[o + 8] - oz;
      const ux = bx - ax, uy = by - ay, uz = bz - az, wx = qx - ax, wy = qy - ay, wz = qz - az;
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      area += Math.hypot(nx, ny, nz) / 2;
      const v6 = ax * (by * qz - bz * qy) - ay * (bx * qz - bz * qx) + az * (bx * qy - by * qx);
      vol += v6; cx += v6 * (ax + bx + qx); cy += v6 * (ay + by + qy); cz += v6 * (az + bz + qz);
    }
    vol /= 6;
    const c = vol ? [cx / (24 * vol) + ox, cy / (24 * vol) + oy, cz / (24 * vol) + oz] : null;
    const I = W.idx, M = W.m, keys = new Float64Array(n * 3);
    let ne = 0, degen = 0;
    for (let t = 0; t < n; t++) {
      const a = I[t * 3], b = I[t * 3 + 1], d = I[t * 3 + 2];
      if (a === b || b === d || a === d) { degen++; continue; }
      keys[ne++] = a < b ? (a * M + b) * 2 : (b * M + a) * 2 + 1;
      keys[ne++] = b < d ? (b * M + d) * 2 : (d * M + b) * 2 + 1;
      keys[ne++] = d < a ? (d * M + a) * 2 : (a * M + d) * 2 + 1;
    }
    const K = keys.subarray(0, ne).sort();
    let open = 0, bad = 0, flipped = 0, edges = 0;
    for (let i = 0; i < ne;) {
      const e = Math.floor(K[i] / 2);
      let j = i, s = 0;
      while (j < ne && Math.floor(K[j] / 2) === e) { s += K[j] % 2 === 0 ? 1 : -1; j++; }
      const cnt = j - i;
      edges++;
      if (cnt === 1) open++; else if (cnt > 2) bad++; else if (s !== 0) flipped++;
      i = j;
    }
    const closed = open === 0 && bad === 0 && flipped === 0 && edges > 0;
    return { tris: n, verts: M, area, vol: Math.abs(vol), volSign: Math.sign(vol), centroid: c, box: W.box, closed, open, bad, flipped, degen, edges };
  }
  // a mesh with fewer triangles for the screen, by joining the vertices in each cell of a grid (vertex clustering); the vertex kept for a
  // cell is the one nearest the mean of its vertices, so every vertex shown is a vertex of the file (measured exactly). Returns the mesh
  // as it is when it has no more than target triangles.
  function simplify(W, target, area) {
    const I = W.idx, n = I.length / 3;
    if (n <= target) return { verts: W.verts, idx: I, m: W.m, simplified: false, cell: 0 };
    const b = W.box, size = Math.max(b[1] - b[0], b[3] - b[2], b[5] - b[4]) || 1;
    let s = Math.sqrt((area || size * size) / (target * 0.45)) || size / 100, r = null;
    for (let tries = 0; tries < 12; tries++) {
      r = cluster(W, s);
      if (r.idx.length / 3 <= target) break;
      s *= 1.25;
    }
    return r;
  }
  function cluster(W, s) {
    const V = W.verts, I = W.idx, m = W.m, n = I.length / 3, b = W.box, inv = 1 / s;
    const cap = 1 << Math.max(10, Math.ceil(Math.log2(m * 1.5 + 1))), mask = cap - 1, tab = new Int32Array(cap).fill(-1);
    const cid = new Int32Array(m), firstV = new Int32Array(m);
    const q = (v, o) => Math.floor((V[v * 3 + o] - b[o * 2]) * inv);
    let C = 0;
    for (let v = 0; v < m; v++) {
      const ix = q(v, 0), iy = q(v, 1), iz = q(v, 2);
      let h = hash3(ix, iy, iz) & mask;
      for (;;) {
        const c = tab[h];
        if (c < 0) { tab[h] = C; firstV[C] = v; cid[v] = C; C++; break; }
        const f = firstV[c];
        if (q(f, 0) === ix && q(f, 1) === iy && q(f, 2) === iz) { cid[v] = c; break; }
        h = (h + 1) & mask;
      }
    }
    const sum = new Float64Array(C * 3), cnt = new Uint32Array(C);
    for (let v = 0; v < m; v++) { const c = cid[v]; sum[c * 3] += V[v * 3]; sum[c * 3 + 1] += V[v * 3 + 1]; sum[c * 3 + 2] += V[v * 3 + 2]; cnt[c]++; }
    const best = new Float64Array(C).fill(Infinity), rep = new Int32Array(C);
    for (let v = 0; v < m; v++) {
      const c = cid[v], k = cnt[c], d = (V[v * 3] - sum[c * 3] / k) ** 2 + (V[v * 3 + 1] - sum[c * 3 + 1] / k) ** 2 + (V[v * 3 + 2] - sum[c * 3 + 2] / k) ** 2;
      if (d < best[c]) { best[c] = d; rep[c] = v; }
    }
    const out = new Uint32Array(n * 3), nid = new Int32Array(C).fill(-1);
    let nt = 0, k = 0;
    for (let t = 0; t < n; t++) {
      const a = cid[I[t * 3]], bb = cid[I[t * 3 + 1]], c = cid[I[t * 3 + 2]];
      if (a === bb || bb === c || a === c) continue;
      for (const x of [a, bb, c]) { if (nid[x] < 0) nid[x] = k++; out[nt * 3 + (x === a ? 0 : x === bb ? 1 : 2)] = nid[x]; }
      nt++;
    }
    const verts = new Float32Array(k * 3), src = new Int32Array(k);
    for (let c = 0; c < C; c++) { const j = nid[c]; if (j < 0) continue; const v = rep[c]; verts[j * 3] = V[v * 3]; verts[j * 3 + 1] = V[v * 3 + 1]; verts[j * 3 + 2] = V[v * 3 + 2]; src[j] = v; }
    return { verts, idx: out.slice(0, nt * 3), m: k, src, simplified: true, cell: s };
  }
  // the mesh for the screen: 11 numbers for each vertex (x, y, z, the normal, r, g, b to be filled by the page, and NaN, NaN for no lines
  // of a grid), the normals smooth across the faces that meet at less than 40° and split at sharper edges (the edges of a part stay sharp)
  function display(D) {
    const V = D.verts, I = D.idx, n = I.length / 3, m = D.m, MV = 11, cosT = Math.cos(40 * Math.PI / 180);
    const fn = new Float32Array(n * 3), fa = new Float32Array(n);
    for (let t = 0; t < n; t++) {
      const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3;
      const ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2], wx = V[c] - V[a], wy = V[c + 1] - V[a + 1], wz = V[c + 2] - V[a + 2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, L = Math.hypot(nx, ny, nz);
      fa[t] = L / 2;
      if (L > 0) { fn[t * 3] = nx / L; fn[t * 3 + 1] = ny / L; fn[t * 3 + 2] = nz / L; }
    }
    const start = new Uint32Array(m + 1);
    for (let k = 0; k < n * 3; k++) start[I[k] + 1]++;
    for (let v = 0; v < m; v++) start[v + 1] += start[v];
    const fill = start.slice(0, m), faces = new Uint32Array(n * 3);
    for (let k = 0; k < n * 3; k++) faces[fill[I[k]]++] = k; // (the corner: face k / 3, slot k % 3)
    let cap = Math.max(1024, Math.ceil(m * 1.3)), out = new Float32Array(cap * MV), no = 0;
    const tri = new Uint32Array(n * 3), mine = [];
    for (let v = 0; v < m; v++) {
      mine.length = 0;
      for (let p = start[v]; p < start[v + 1]; p++) {
        const k = faces[p], f = (k / 3) | 0;
        let sx = 0, sy = 0, sz = 0;
        for (let p2 = start[v]; p2 < start[v + 1]; p2++) {
          const g = (faces[p2] / 3) | 0, d = fn[f * 3] * fn[g * 3] + fn[f * 3 + 1] * fn[g * 3 + 1] + fn[f * 3 + 2] * fn[g * 3 + 2];
          if (g === f || d >= cosT) { sx += fn[g * 3] * fa[g]; sy += fn[g * 3 + 1] * fa[g]; sz += fn[g * 3 + 2] * fa[g]; }
        }
        let L = Math.hypot(sx, sy, sz);
        if (!(L > 0)) { sx = fn[f * 3]; sy = fn[f * 3 + 1]; sz = fn[f * 3 + 2]; L = Math.hypot(sx, sy, sz); if (!(L > 0)) { sx = 0; sy = 0; sz = 1; L = 1; } }
        sx /= L; sy /= L; sz /= L;
        let id = -1;
        for (const j of mine) { const o = j * MV; if (out[o + 3] * sx + out[o + 4] * sy + out[o + 5] * sz > 0.9995) { id = j; break; } }
        if (id < 0) {
          if (no >= cap) { cap = Math.ceil(cap * 1.5); const b2 = new Float32Array(cap * MV); b2.set(out); out = b2; }
          id = no++;
          const o = id * MV;
          out[o] = V[v * 3]; out[o + 1] = V[v * 3 + 1]; out[o + 2] = V[v * 3 + 2]; out[o + 3] = sx; out[o + 4] = sy; out[o + 5] = sz; out[o + 9] = NaN; out[o + 10] = NaN;
          mine.push(id);
        }
        tri[k] = id;
      }
    }
    return { v: out.slice(0, no * MV), t: tri, n: no };
  }
  // the cut by the plane where the coordinate axis (0 x, 1 y, 2 z) is c: the segments where the triangles cross it, joined into loops in
  // the plane's two coordinates (z: x, y; x: y, z; y: z, x), each turned with the inside on its left; the area (the signed sum: holes
  // taken away) and the length around. Triangles as positions (pos, 9 a triangle) or as W (verts, idx, and stride: the numbers of a
  // vertex, 3 or the 11 of a mesh for the screen). A loop that does not close
  // (an open mesh) is counted in open.
  function section(pos, c, axis, W) {
    const ax = axis === 0 || axis === 1 ? axis : 2, ua = (ax + 1) % 3, wa = (ax + 2) % 3;
    const V = W ? W.verts : pos, I = W ? W.idx : null, nt = W ? W.idx.length / 3 : pos.length / 9, st = (W && W.stride) || 3;
    const at = (k) => (I ? I[k] : k) * st;
    const segs = [];
    let lo = Infinity, hi = -Infinity;
    for (let t = 0; t < nt; t++) {
      const o = [at(t * 3), at(t * 3 + 1), at(t * 3 + 2)], pts = [];
      for (let k = 0; k < 3; k++) {
        // (each edge from the same end, so that the two triangles of an edge give the same point)
        let a = o[k], b = o[(k + 1) % 3];
        if (V[a + ax] > V[b + ax] || (V[a + ax] === V[b + ax] && a > b)) { const x = a; a = b; b = x; }
        const da = V[a + ax] - c, db = V[b + ax] - c;
        if (da < 0 && db >= 0) { const f = da / (da - db); pts.push([V[a + ua] + (V[b + ua] - V[a + ua]) * f, V[a + wa] + (V[b + wa] - V[a + wa]) * f]); }
      }
      if (pts.length === 2) {
        const P0 = o[0], P1 = o[1], P2 = o[2];
        const ux = V[P1] - V[P0], uy = V[P1 + 1] - V[P0 + 1], uz = V[P1 + 2] - V[P0 + 2], wx = V[P2] - V[P0], wy = V[P2 + 1] - V[P0 + 1], wz = V[P2 + 2] - V[P0 + 2];
        const N = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx], nu = N[ua], nw = N[wa];
        const du = pts[1][0] - pts[0][0], dw = pts[1][1] - pts[0][1];
        segs.push(du * nw - dw * nu > 0 ? [pts[1], pts[0]] : [pts[0], pts[1]]);
        for (const p of pts) { if (p[0] < lo) lo = p[0]; if (p[0] > hi) hi = p[0]; if (p[1] < lo) lo = p[1]; if (p[1] > hi) hi = p[1]; }
      }
    }
    // the loops: end to start, by position (a tolerance of 1e-9 of the size of the cut)
    const tol = Math.max(1e-12, (hi - lo) * 1e-9 || 1e-12), key = (p) => Math.round(p[0] / tol) + ',' + Math.round(p[1] / tol), starts = new Map();
    segs.forEach((s, i) => { const kk = key(s[0]); const l = starts.get(kk); if (l) l.push(i); else starts.set(kk, [i]); });
    // ((2.2.1, CD-5) an open mesh (a sheet): its lines are followed from their ends first, and a line of one segment is a line; until then a line
    // was followed from the first segment read, in pieces of one segment that were let go, and a sheet was "not cut". A segment of no length
    // (a triangle that only touches the plane) is none
    const ends = new Set();
    const used = new Uint8Array(segs.length), loops = [], order = [];
    segs.forEach((s, i) => { const e = key(s[1]); if (key(s[0]) === e) used[i] = 1; else ends.add(e); });
    segs.forEach((s, i) => { if (!used[i] && !ends.has(key(s[0]))) order.push(i); });
    for (let i = 0; i < segs.length; i++) order.push(i);
    let open = 0;
    for (const i of order) {
      if (used[i]) continue;
      const loop = [segs[i][0]], k0 = key(segs[i][0]);
      let cur = i, guard = 0, shut = false;
      while (cur >= 0 && !used[cur] && guard++ < segs.length + 2) {
        used[cur] = 1; const e = segs[cur][1]; loop.push(e);
        if (key(e) === k0) { shut = true; break; }
        const l = starts.get(key(e)), cand = l ? l.find((j) => !used[j]) : undefined;
        cur = cand === undefined ? -1 : cand;
      }
      if (!shut) open++;
      if (loop.length > 1) { loop.shut = shut; loops.push(loop); }
    }
    let area = 0, per = 0;
    for (const L of loops) { let a = 0; for (let j = 0; j + 1 < L.length; j++) { a += L[j][0] * L[j + 1][1] - L[j + 1][0] * L[j][1]; per += Math.hypot(L[j + 1][0] - L[j][0], L[j + 1][1] - L[j][1]); } if (!L.shut) { const p = L[L.length - 1], q = L[0]; a += p[0] * q[1] - q[0] * p[1]; } area += a / 2; } // (an open line: the area its fill has, closed by a straight line)
    return { loops: loops.map((L) => ({ pts: L, shut: L.shut })), area: Math.abs(area), per, segs: segs.length, open, axis: ax, c };
  }
  // a mesh read, made ready: joined, measured, and its mesh for the screen (no more than target triangles), with a coarser one (lo, no
  // more than loTarget) for the frames while it is turned when the first has many more
  function prep3d(doc, target, loTarget) {
    const W = weld(doc.pos), a = analyze(doc.pos, W), D = simplify(W, target || 40000, a.area), disp = display(D), shown = D.idx.length / 3;
    const lo = loTarget && shown > loTarget * 1.3 ? simplify(W, loTarget, a.area) : null;
    return { kind: '3d', format: doc.format, tris: doc.tris, binary: doc.binary, groups: doc.groups, stats: a, disp, shown, simplified: D.simplified, cell: D.cell,
      notes: doc.notes, dispLo: lo ? display(lo) : null, shownLo: lo ? lo.idx.length / 3 : 0, W };
  }
  // ------------------------------------------------------------ STEP and IGES (item 32): the triangles that occt-import-js (Open CASCADE)
  // makes of each face of the solid, and what the faces and their edges are: a plane, or a cylinder (its radius fitted to the points of the
  // face, which lie on the exact surface: a hole or a boss), and the edges between two faces (a straight line, an arc or a circle: their
  // exact length from the fitted circle, or the length of their pieces)
  function eig3(M) {
    // (Jacobi: the eigenvalues and eigenvectors of a symmetric 3 × 3 matrix)
    const a = M.map((r) => r.slice()), v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let sweep = 0; sweep < 50; sweep++) {
      let off = 0;
      for (let p = 0; p < 3; p++) for (let q = p + 1; q < 3; q++) off += a[p][q] * a[p][q];
      if (off < 1e-30) break;
      for (let p = 0; p < 3; p++) for (let q = p + 1; q < 3; q++) {
        if (Math.abs(a[p][q]) < 1e-300) continue;
        const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < 3; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
        for (let k = 0; k < 3; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
        for (let k = 0; k < 3; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; }
      }
    }
    return [0, 1, 2].map((k) => ({ val: a[k][k], vec: [v[0][k], v[1][k], v[2][k]] })).sort((x, y) => x.val - y.val);
  }
  // is a line of pieces straight (each point within a two-thousandth of its length from its chord)? ((2.2.1, CD-7) a circle of more than 360 pieces
  // turns by less than the 1° allowed from one to the next: a few of its pieces were given as a straight edge)
  function straight(pts) {
    const a = pts[0], b = pts[pts.length - 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]);
    if (!(L > 0)) return false;
    return pts.every((p) => { const q = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], t = (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]) / (L * L); return Math.hypot(q[0] - t * d[0], q[1] - t * d[1], q[2] - t * d[2]) <= 5e-4 * L; });
  }
  // what the loop of an edge of a mesh is: 'round' (its points within 1.5 % of a circle fitted to them, in one plane), 'corners' (they are, but its
  // pieces turn by more than 40°: a hexagon, whose edge is one of its sides) or 'loop'; per: the length around. ((2.2.1, CD-7) the sides of a nut
  // were "⌀", and the middle was the mean of the points, off where they are closer on one side)
  function loopOf(L) {
    const n = L.length, N = [0, 0, 0], m = [0, 1, 2].map((k) => L.reduce((s, p) => s + p[k], 0) / n);
    let per = 0, turn = 0;
    for (let k = 0; k < n; k++) {
      const p = L[k], q = L[(k + 1) % n], w = L[(k + 2) % n], u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [w[0] - q[0], w[1] - q[1], w[2] - q[2]], lu = Math.hypot(u[0], u[1], u[2]), lv = Math.hypot(v[0], v[1], v[2]);
      per += lu;
      if (lu && lv) turn = Math.max(turn, Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (lu * lv)))));
      N[0] += (p[1] - q[1]) * (p[2] + q[2]); N[1] += (p[2] - q[2]) * (p[0] + q[0]); N[2] += (p[0] - q[0]) * (p[1] + q[1]);
    }
    const nl = Math.hypot(N[0], N[1], N[2]), nn = N.map((x) => x / nl), C = nl > 0 ? circleFit(L, nn) : null;
    if (!C || C.dev > 0.015 * C.r || !L.every((p) => Math.abs((p[0] - m[0]) * nn[0] + (p[1] - m[1]) * nn[1] + (p[2] - m[2]) * nn[2]) <= 0.015 * C.r)) return { kind: 'loop', per };
    return { kind: turn > 40 * Math.PI / 180 ? 'corners' : 'round', r: C.r, c: C.c, per };
  }
  // two directions across the unit vector n
  function across(n) {
    const t = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    let u = [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]];
    const L = Math.hypot(u[0], u[1], u[2]); u = u.map((x) => x / L);
    return [u, [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]];
  }
  // a circle through the points (in the plane across n through o): centre, radius and the largest distance from it (Kåsa's fit, about the mean)
  function circleFit(pts, n) {
    const [u, w] = across(n), m = [0, 1, 2].map((k) => pts.reduce((s, p) => s + p[k], 0) / pts.length);
    const xy = pts.map((p) => { const d = [p[0] - m[0], p[1] - m[1], p[2] - m[2]]; return [d[0] * u[0] + d[1] * u[1] + d[2] * u[2], d[0] * w[0] + d[1] * w[1] + d[2] * w[2]]; });
    let sxx = 0, sxy = 0, syy = 0, sx = 0, sy = 0, sxz = 0, syz = 0, sz = 0;
    for (const [x, y] of xy) { const z = x * x + y * y; sxx += x * x; sxy += x * y; syy += y * y; sx += x; sy += y; sxz += x * z; syz += y * z; sz += z; }
    const N = xy.length, A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, N]], B = [sxz, syz, sz];
    const det3 = (M) => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
    const d = det3(A);
    if (!d) return null;
    const col = (k) => A.map((r, i) => r.map((x, j) => (j === k ? B[i] : x)));
    const g = det3(col(0)) / d, h = det3(col(1)) / d, c = det3(col(2)) / d;
    const cx = g / 2, cy = h / 2, r = Math.sqrt(c + cx * cx + cy * cy);
    if (!(r > 0)) return null;
    let dev = 0;
    for (const [x, y] of xy) dev = Math.max(dev, Math.abs(Math.hypot(x - cx, y - cy) - r));
    return { c: [m[0] + cx * u[0] + cy * w[0], m[1] + cx * u[1] + cy * w[1], m[2] + cx * u[2] + cy * w[2]], r, dev, u, w, xy, cx, cy };
  }
  function brepOf(P, faceOf, faces, defl, dg) {
    const nt = faceOf.length, NF = faces.length;
    // ((2.0.0, the review of 12-07, 3–5) a face on a sphere: its centre and radius fitted to its points (they lie on the exact surface),
    // inward (a round hollow) when its triangles look toward the centre)
    const sphereOf = (f) => {
      const pts = Array.from(fv[f.id], (k) => V[k]);
      if (pts.length < 10) return;
      const C = sphereFit(pts);
      if (!C || C.dev > rt(C.r)) return;
      // ((2.0.0, the review of 12-07 06:51) its triangles look away from the centre (or toward it): the points of a face of OCCT on two
      // circles only (a cylinder or a cone between its two edges) lie on a sphere too, but its triangles lean from it (0.07 to 1.4 of an
      // angle on the cylinders of the CAx-IF file as1-oc-214; 0.008 on a sphere)
      let inward = 0, along = 0;
      for (const [x, y, z, n, ar] of cen[f.id]) { const d = [x - C.c[0], y - C.c[1], z - C.c[2]], t = d[0] * n[0] + d[1] * n[1] + d[2] * n[2]; inward += t * ar; along += Math.abs(t) / (Math.hypot(d[0], d[1], d[2]) || 1) * ar; }
      if (Math.acos(Math.min(1, along / f.area)) > 0.05) return;
      Object.assign(f, { kind: 'sph', r: snapR(C.r, C.dev, q), c: C.c, hollow: inward < 0, pts });
    };
    const tri = (t, k) => [P[t * 9 + k * 3], P[t * 9 + k * 3 + 1], P[t * 9 + k * 3 + 2]];
    // the vertices joined by position (the faces of OCCT share the points of their edges)
    const ids = new Map(), V = [], vid = new Int32Array(nt * 3);
    for (let k = 0; k < nt * 3; k++) { const key = P[k * 3] + ',' + P[k * 3 + 1] + ',' + P[k * 3 + 2]; let id = ids.get(key); if (id === undefined) { id = V.length; ids.set(key, id); V.push([P[k * 3], P[k * 3 + 1], P[k * 3 + 2]]); } vid[k] = id; }
    let size = 0;
    { let lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; for (const p of V) for (let k = 0; k < 3; k++) { if (p[k] < lo[k]) lo[k] = p[k]; if (p[k] > hi[k]) hi[k] = p[k]; } size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) || 1; }
    // ((2.0.0, the review of 12-07 06:51) how far the points may be off the exact surfaces and curves: by a few units of 32 bits of the
    // coordinates (a file of faces may give them so: 0.000 01 mm at x = 75) and by the rounding to 10^-dg of fromOcct (fTol); and by the
    // error of the file's own curves (0.000 01 in on the spheres of the CAx-IF file HEAD_BACK), up to 0.005 of the mesh's error but not
    // more than 0.000 02 of the radius, so that a value from the radius stays good to its digits (mTol). A face is still a cylinder or a
    // sphere, a line of pieces still straight or a circle, within it (until then 1e-7 of the radius only: the walls of the holes of
    // such a file were not round faces, and "Holes: none")
    let big = 0; for (const p of V) for (let k = 0; k < 3; k++) if (Math.abs(p[k]) > big) big = Math.abs(p[k]);
    const q = dg !== undefined && dg < 300 ? Math.pow(10, -dg) : 0;
    const fTol = Math.max(size * 1e-9, 2 * q, 8 * Math.pow(2, -24) * big), mTol = 5e-3 * (defl || 0), gtol = Math.max(fTol, mTol);
    const rt = (r) => Math.max(1e-7 * Math.max(r, size * 1e-3), fTol, Math.min(mTol, 2e-5 * r));
    const TT = { g: gtol, q, rt };
    // (two directions the same (unit vectors), the sine of their angle within the tolerance over the length L)
    const parL = (v, a, L) => { const c = [v[1] * a[2] - v[2] * a[1], v[2] * a[0] - v[0] * a[2], v[0] * a[1] - v[1] * a[0]]; return Math.hypot(c[0], c[1], c[2]) <= Math.max(4.5e-5, 2 * gtol / (L || 1)); };
    const F = faces.map((f, i) => ({ id: i, area: 0, kind: 'other', first: f.first, last: f.last }));
    const nAcc = F.map(() => [0, 0, 0]), M3 = F.map(() => [[0, 0, 0], [0, 0, 0], [0, 0, 0]]), fv = F.map(() => new Set()), cen = F.map(() => []);
    for (let t = 0; t < nt; t++) {
      const f = faceOf[t], a = tri(t, 0), b = tri(t, 1), c = tri(t, 2);
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(N[0], N[1], N[2]);
      if (!(L > 0) || f >= NF) continue;
      const ar = L / 2, n = [N[0] / L, N[1] / L, N[2] / L];
      F[f].area += ar;
      for (let i = 0; i < 3; i++) { nAcc[f][i] += n[i] * ar; for (let j = 0; j < 3; j++) M3[f][i][j] += n[i] * n[j] * ar; }
      for (let k = 0; k < 3; k++) fv[f].add(vid[t * 3 + k]);
      cen[f].push([(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3, n, ar]);
    }
    for (const f of F) {
      const A = f.area;
      if (!(A > 0)) continue;
      const m = nAcc[f.id].map((x) => x / A), lm = Math.hypot(m[0], m[1], m[2]);
      if (lm > 1 - 1e-9) { f.kind = 'plane'; f.n = m.map((x) => x / lm); continue; }
      const E = eig3(M3[f.id].map((r) => r.map((x) => x / A)));
      if (E[1].val < 1e-6) { sphereOf(f); continue; } // (the normals nearly one way: a thin band of a sphere?)
      // a cylinder: its axis across the normals of its triangles, its points on a circle about it
      const pts = Array.from(fv[f.id], (k) => V[k]);
      let ax = E[0].vec, C = circleFit(pts, ax);
      // ((2.0.0, the review of 12-07 06:51) the axis put right by the points: the triangles of a face whose points are on its two edges
      // only lean when the points of the two circles do not face each other (as OCCT makes the cylinders of the CAx-IF file as1-oc-214:
      // the axis from their normals off by 0.002, the points off its circle by 0.001 mm, the faces taken for spheres or nothing)
      if (C && C.dev > rt(C.r) && C.dev < 0.01 * C.r) { const R = axisFit(pts, ax, C); ax = R.ax; C = R.C; }
      if (!C || C.dev > rt(C.r)) { if (E[0].val > 1e-9) sphereOf(f); continue; } // (the normals not all across one direction: a sphere?)
      // (a hole when the faces look toward the axis)
      let inward = 0;
      for (const [x, y, z, n, ar] of cen[f.id]) { const d = [x - C.c[0], y - C.c[1], z - C.c[2]], t = d[0] * ax[0] + d[1] * ax[1] + d[2] * ax[2], r = [d[0] - t * ax[0], d[1] - t * ax[1], d[2] - t * ax[2]]; inward += (r[0] * n[0] + r[1] * n[1] + r[2] * n[2]) * ar; }
      // (how far around: what its triangles cover; and its area: each triangle laid flat (r × angle, along the axis), where its lines and arcs
      // are straight, so that a face bounded by them has its exact area, whatever its shape)
      // ((2.2.1, CD-6) until then the angle was the gap between its points, all around when no gap was wider than 60° (a face of 310° was
      // 360°), and the area the angle × the length: a shaft with a keyway at its end had the area of one without, as an exact value)
      let flat = 0;
      const spans = [];
      for (let t = f.first; t <= f.last; t++) {
        const q3 = [0, 1, 2].map((k) => { const p = tri(t, k), d = [p[0] - C.c[0], p[1] - C.c[1], p[2] - C.c[2]], z = d[0] * ax[0] + d[1] * ax[1] + d[2] * ax[2]; return [Math.atan2(d[0] * C.w[0] + d[1] * C.w[1] + d[2] * C.w[2], d[0] * C.u[0] + d[1] * C.u[1] + d[2] * C.u[2]), z]; });
        for (const k of [1, 2]) q3[k][0] -= 2 * Math.PI * Math.round((q3[k][0] - q3[0][0]) / (2 * Math.PI));
        flat += Math.abs((q3[1][0] - q3[0][0]) * (q3[2][1] - q3[0][1]) - (q3[2][0] - q3[0][0]) * (q3[1][1] - q3[0][1])) / 2;
        const a0 = Math.min(q3[0][0], q3[1][0], q3[2][0]), a1 = Math.max(q3[0][0], q3[1][0], q3[2][0]);
        if (a1 > a0) spans.push([a0, a1]);
      }
      // (the gaps of one turn, from the first angle covered: each span also a turn before and a turn after, since a triangle over the seam at
      // 180° may be written on either side of it: a whole band was 353° now and then)
      const turns = [-1, 0, 1].flatMap((k) => spans.map(([a0, a1]) => [a0 + 2 * Math.PI * k, a1 + 2 * Math.PI * k])).sort((p, q) => p[0] - q[0]);
      const from = spans.reduce((m, x) => Math.min(m, x[0]), Infinity);
      let gap = 0, reach = -Infinity, first = from;
      for (const [a0, a1] of turns) { if (reach >= from && reach < from + 2 * Math.PI && a0 - reach > gap) { gap = a0 - reach; first = a0; } reach = Math.max(reach, a1); }
      const ts = pts.map((p) => (p[0] - C.c[0]) * ax[0] + (p[1] - C.c[1]) * ax[1] + (p[2] - C.c[2]) * ax[2]);
      // (CD-a: where it begins and ends along the axis, and where it begins around it, with a direction a little further on)
      const along = (t) => [0, 1, 2].map((k) => C.c[k] + t * ax[k]), side = (a) => [0, 1, 2].map((k) => Math.cos(a) * C.u[k] + Math.sin(a) * C.w[k]);
      f.at = { ends: [along(Math.min(...ts)), along(Math.max(...ts))], around: [side(first), side(first + 0.1)] };
      Object.assign(f, { kind: 'cyl', r: snapR(C.r, C.dev, q), axis: ax, c: C.c, hole: inward < 0, sweep: gap < 1e-6 ? 2 * Math.PI : 2 * Math.PI - gap, flat: C.r * flat, len: Math.max(...ts) - Math.min(...ts) });
    }
    // the edges: pieces of triangles of two faces, joined into lines
    const pair = new Map(), EK = new Map();
    for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) {
      const a = vid[t * 3 + k], b = vid[t * 3 + (k + 1) % 3];
      if (a === b) continue;
      const key = a < b ? a + ',' + b : b + ',' + a, e = EK.get(key);
      if (e) e.push(faceOf[t]); else EK.set(key, [faceOf[t]]);
    }
    for (const [key, fs] of EK) {
      const f0 = fs[0], f1 = fs.find((x) => x !== f0);
      if (fs.length === 2 && f1 === undefined) continue; // (inside one face)
      const pk = f1 === undefined ? f0 + ',-' : Math.min(f0, f1) + ',' + Math.max(f0, f1);
      const [a, b] = key.split(',').map(Number);
      const l = pair.get(pk); if (l) l.push([a, b]); else pair.set(pk, [[a, b]]);
    }
    const edges = [];
    for (const [pk, segs] of pair) {
      const adj = new Map();
      segs.forEach(([a, b], i) => { for (const v of [a, b]) { const l = adj.get(v); if (l) l.push(i); else adj.set(v, [i]); } });
      const used = new Uint8Array(segs.length);
      for (let i0 = 0; i0 < segs.length; i0++) {
        if (used[i0]) continue;
        // (from an end of the line when it has one)
        let start = i0;
        const ends = [...adj.entries()].filter(([, l]) => l.filter((i) => !used[i]).length === 1);
        if (ends.length) { const e = ends.find(([, l]) => l.some((i) => !used[i])); if (e) start = e[1].find((i) => !used[i]); }
        let [a, b] = segs[start];
        if (adj.get(a).filter((i) => !used[i]).length !== 1 && adj.get(b).filter((i) => !used[i]).length === 1) [a, b] = [b, a];
        const line = [a, b]; used[start] = 1;
        let cur = b, guard = 0;
        while (guard++ < segs.length + 2) { const nx = (adj.get(cur) || []).find((i) => !used[i]); if (nx === undefined) break; used[nx] = 1; const [p, q] = segs[nx]; cur = p === cur ? q : p; line.push(cur); }
        const pts = line.map((k) => V[k]), closed = line.length > 3 && line[0] === line[line.length - 1];
        const fs = pk.split(',').map((x) => (x === '-' ? -1 : Number(x)));
        const e = edgeKind(pts, closed, fs, size, TT);
        if (e.kind !== 'curve') { edges.push(e); continue; }
        // (a line of pieces that is neither straight nor round: cut at its corners (a turn of more than 20°), each part looked at again)
        const cuts = [0];
        for (let k = 1; k + 1 < pts.length; k++) {
          const a = pts[k - 1], b = pts[k], c = pts[k + 1], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - b[0], c[1] - b[1], c[2] - b[2]];
          const cs = (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / ((Math.hypot(u[0], u[1], u[2]) * Math.hypot(w[0], w[1], w[2])) || 1);
          if (cs < Math.cos(20 * Math.PI / 180)) cuts.push(k);
        }
        cuts.push(pts.length - 1);
        if (cuts.length <= 2) { edges.push(e); continue; }
        for (let k = 0; k + 1 < cuts.length; k++) edges.push(edgeKind(pts.slice(cuts[k], cuts[k + 1] + 1), false, fs, size, TT));
      }
    }
    // ((2.0.0, the review of 12-07, 5) a sphere bounded by whole circles across one axis through its centre: a zone (or a cap, or half a
    // sphere) between two planes t0 < t1 along the axis (a plane of its circles, or a pole): its area 2πr(t1 − t0) and the sum of its
    // normals π(t1² − t0²) along the axis (outward; the other way for a hollow)
    // (a short open line of the face itself is left out: the triangles at a pole sometimes leave one)
    const crumb = (f, e) => e.kind === 'line' && e.f[1] === -1 && e.len < 0.2 * f.r;
    const sphereArea = (f, es0) => {
      const es = es0.filter((e) => !crumb(f, e));
      if (!es.length || es.some((e) => e.kind !== 'circle')) return;
      const a = es[0].n, par = (v) => Math.abs(Math.abs(v[0] * a[0] + v[1] * a[1] + v[2] * a[2]) - 1) < 1e-7 || parL(v, a, f.r);
      const off = (q) => { const d = [q[0] - f.c[0], q[1] - f.c[1], q[2] - f.c[2]], t = d[0] * a[0] + d[1] * a[1] + d[2] * a[2]; return [t, Math.hypot(d[0] - t * a[0], d[1] - t * a[1], d[2] - t * a[2])]; };
      if (!es.every((e) => par(e.n) && off(e.c)[1] <= Math.max(1e-7 * size, 4 * gtol))) return;
      const tc = es.map((e) => off(e.c)[0]), tv = f.pts.map((q) => off(q)[0]);
      const v0 = Math.min(...tv), v1 = Math.max(...tv), tol = Math.max(1e-6 * Math.max(f.r, size * 1e-3), 4 * gtol);
      const snap = (v) => { const c = tc.find((t) => Math.abs(t - v) <= tol); if (c !== undefined) return c; if (Math.abs(Math.abs(v) - f.r) <= Math.max(tol, f.r * 0.02)) return Math.sign(v) * f.r; return null; };
      const t0 = snap(v0), t1 = snap(v1);
      if (t0 === null || t1 === null || !(t1 > t0)) return;
      const A = 2 * Math.PI * f.r * (t1 - t0);
      if (Math.abs(f.area / A - 1) > 0.02) return;
      const k = (f.hollow ? -1 : 1) * Math.PI * (t1 * t1 - t0 * t0);
      f.areaT = f.area; f.area = A; f.exact = true; f.va = [a[0] * k, a[1] * k, a[2] * k]; f.t01 = [t0, t1]; f.axis = a;
    };
    // ((2.0.0, the review of 12-07 06:51) a face whose points are all on its edges is not taken for a sphere: points on two circles lie on
    // a sphere, but as well on a cone or a cylinder (a chamfer or a short band between two edges, as OCCT makes them), and a face of a
    // sphere has points inside it (the triangles of a surface round both ways are kept within the mesh's error)
    if (F.some((f) => f.kind === 'sph')) { const onEdge = F.map(() => new Set());
      for (const [key, fs] of EK) { const [a, b] = key.split(',').map(Number); for (const fi of new Set(fs)) if (fs.filter((x) => x === fi).length === 1 && onEdge[fi]) { onEdge[fi].add(a); onEdge[fi].add(b); } }
      for (const f of F) if (f.kind === 'sph' && [...fv[f.id]].every((v) => onEdge[f.id].has(v))) { f.kind = 'other'; delete f.r; delete f.c; delete f.hollow; delete f.pts; } }
    // the faces' edges; the exact area of a plane bounded by lines, circles and arcs (its triangles, and for each arc the pieces of the
    // circle beyond its chords: added where the arc's centre is inside the face, taken away where it is outside, as for a hole), and of a
    // cylinder bounded by circles across its axis and lines along it (laid flat: r × the angle around × its length for a whole band)
    const FE = F.map(() => []);
    edges.forEach((e, i) => { for (const fi of e.f) if (fi >= 0 && F[fi]) { FE[fi].push(i); if (e.kind !== 'line') F[fi].curved = true; } });
    const inFace = (f, q) => {
      for (let t = f.first; t <= f.last; t++) {
        const a = tri(t, 0), b = tri(t, 1), c = tri(t, 2), n = f.n;
        const s1 = orient(a, b, q, n), s2 = orient(b, c, q, n), s3 = orient(c, a, q, n);
        if ((s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0)) return true;
      }
      return false;
    };
    for (const f of F) {
      const es = FE[f.id].map((i) => edges[i]);
      if (!es.length || es.some((e) => e.kind === 'curve')) continue;
      if (f.kind === 'plane') {
        let A = f.area, ok = true;
        for (const e of es) {
          if (e.kind === 'line') continue;
          // (the arc's centre on the plane of the face)
          const d = [e.c[0] - e.pts[0][0], e.c[1] - e.pts[0][1], e.c[2] - e.pts[0][2]];
          if (Math.abs(d[0] * f.n[0] + d[1] * f.n[1] + d[2] * f.n[2]) > Math.max(1e-7 * size, 4 * gtol)) { ok = false; break; }
          let corr = 0;
          for (let k = 1; k < e.pts.length; k++) { const ch = Math.hypot(e.pts[k][0] - e.pts[k - 1][0], e.pts[k][1] - e.pts[k - 1][1], e.pts[k][2] - e.pts[k - 1][2]), ph = 2 * Math.asin(Math.min(1, ch / (2 * e.r))); corr += e.r * e.r / 2 * (ph - Math.sin(ph)); }
          // ((2.0.0, the review of 12-07, 5) the face on the centre's side of the arc (a disk, the outside circle of a ring): the pieces
          // beyond its chords are added; on the other side (a hole): taken away. Until then the side was where the centre is, wrong for
          // the outside circle of a ring, whose centre is not on the face (the step of a shaft lost twice those pieces)
          const k = Math.max(1, Math.floor(e.pts.length / 2)), a = e.pts[k - 1], b = e.pts[k], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
          const dc = [e.c[0] - m[0], e.c[1] - m[1], e.c[2] - m[2]], dl = Math.hypot(dc[0], dc[1], dc[2]) || 1, ch = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), st = Math.min(ch * 1e-3, dl / 2);
          A += inFace(f, [m[0] + dc[0] / dl * st, m[1] + dc[1] / dl * st, m[2] + dc[2] / dl * st]) ? corr : -corr;
        }
        if (ok) { f.areaT = f.area; f.area = A; f.exact = true; }
      } else if (f.kind === 'cyl') {
        const ax = f.axis, par = (v, L) => Math.abs(Math.abs(v[0] * ax[0] + v[1] * ax[1] + v[2] * ax[2]) - 1) < 1e-9 || parL(v, ax, L);
        const ok = es.every((e) => (e.kind === 'line' ? par(dirOf(e.pts), e.len) : par(e.n, f.r) && Math.abs(e.r - f.r) <= Math.max(1e-7 * f.r, 2 * rt(f.r))));
        if (ok) { f.areaT = f.area; const box = f.r * f.sweep * f.len, whole = Math.abs(f.flat / box - 1) < 1e-6; f.area = whole ? box : f.flat; f.exact = true; f.va = whole && f.sweep > 2 * Math.PI * (1 - 1e-6) ? [0, 0, 0] : null; }
      } else if (f.kind === 'sph') sphereArea(f, es);
    }
    // (a face of no edges: the whole sphere when its triangles cover it)
    for (const f of F) if (f.kind === 'sph' && !f.exact && !FE[f.id].some((i) => !crumb(f, edges[i])) && Math.abs(f.area / (4 * Math.PI * f.r * f.r) - 1) < 0.02) { f.areaT = f.area; f.area = 4 * Math.PI * f.r * f.r; f.exact = true; f.va = [0, 0, 0]; f.t01 = [-f.r, f.r]; }
    // the holes: cylinders looking toward their axis, one hole for each axis and radius (a hole may be two faces)
    const sameRound = (h, f) => Math.abs(h.r - f.r) <= Math.max(1e-7 * Math.max(1, f.r), 2 * rt(f.r)) && (Math.abs(Math.abs(h.axis[0] * f.axis[0] + h.axis[1] * f.axis[1] + h.axis[2] * f.axis[2]) - 1) < 1e-9 || parL(h.axis, f.axis, Math.max(h.len, f.len))) && (() => { const d = [f.c[0] - h.c[0], f.c[1] - h.c[1], f.c[2] - h.c[2]], t = d[0] * h.axis[0] + d[1] * h.axis[1] + d[2] * h.axis[2]; return Math.hypot(d[0] - t * h.axis[0], d[1] - t * h.axis[1], d[2] - t * h.axis[2]) <= Math.max(1e-7 * size, 4 * gtol); })();
    // ((2.2.1, CD-a of handoff/reviews/qcalc-impl2-221c-impl4.md, the owner's decision) one hole for the faces of one axis and radius that touch along
    // it, and only when they go all the way around together. Until then the angles of all of them were added: two holes with a keyway (330°) in two
    // ears were one hole all around, and a rounded inside corner (90°) was a hole too)
    const holes = [], bores = [];
    for (const f of F) {
      if (f.kind !== 'cyl' || !f.hole) continue;
      const same = bores.find((b) => sameRound(b[0], f));
      if (same) same.push(f); else bores.push([f]);
    }
    for (const b of bores) {
      const h = b[0], ax = h.axis, on = (p) => (p[0] - h.c[0]) * ax[0] + (p[1] - h.c[1]) * ax[1] + (p[2] - h.c[2]) * ax[2], tol = Math.max(1e-6 * size, 4 * gtol);
      const parts = b.map((f) => { const [p, q] = f.at.ends.map(on); return { f, t0: Math.min(p, q), t1: Math.max(p, q) }; }).sort((p, q) => p.t0 - q.t0), runs = [];
      for (const p of parts) { const l = runs[runs.length - 1]; if (l && p.t0 <= l.t1 + tol) { l.fs.push(p.f); l.t1 = Math.max(l.t1, p.t1); } else runs.push({ fs: [p.f], t0: p.t0, t1: p.t1 }); }
      for (const l of runs) {
        const sweep = coverOf(l.fs, h);
        if (sweep > 2 * Math.PI * (1 - 1e-6)) holes.push({ r: h.r, axis: ax, c: h.c, faces: l.fs.map((f) => f.id), sweep, len: l.t1 - l.t0 });
      }
    }
    // ((2.0.0, the review of 12-07, 3) the outside round faces all around (a shaft, a boss), one for each axis and radius, as the holes
    const bosses = [];
    for (const f of F) {
      if (f.kind !== 'cyl' || f.hole || f.sweep < 2 * Math.PI * (1 - 1e-6)) continue;
      const same = bosses.find((h) => sameRound(h, f));
      if (same) { same.faces.push(f.id); same.len += f.len; } else bosses.push({ r: f.r, d: 2 * f.r, axis: f.axis, c: f.c, faces: [f.id], len: f.len });
    }
    for (const f of F) { delete f.pts; delete f.at; }
    const edgesK = edges.filter((e) => !(F[e.f[0]] && F[e.f[0]].kind === 'sph' && crumb(F[e.f[0]], e)));
    return { faces: F, edges: edgesK, holes: holes.map((h) => Object.assign(h, { d: 2 * h.r, full: true })), bosses };
  }
  // (CD-a) how far around the axis of h the round faces fs go together: the turn less the gaps between them (one below 0.00001 is none)
  function coverOf(fs, h) {
    const [u, w] = h.at.around, k = u[0] * w[0] + u[1] * w[1] + u[2] * w[2], v = [0, 1, 2].map((i) => w[i] - k * u[i]), T = 2 * Math.PI; // (u and v: two directions across the axis)
    const angle = (d) => Math.atan2((d[0] * v[0] + d[1] * v[1] + d[2] * v[2]) / Math.hypot(v[0], v[1], v[2]), d[0] * u[0] + d[1] * u[1] + d[2] * u[2]), turn = (a) => a - T * Math.floor(a / T);
    const arcs = [];
    for (const f of fs) {
      if (f.sweep > T * (1 - 1e-6)) return T;
      const a = angle(f.at.around[0]), ahead = turn(angle(f.at.around[1]) - a) < Math.PI, a0 = turn(ahead ? a : a - f.sweep);
      arcs.push([a0, a0 + f.sweep], [a0 + T, a0 + T + f.sweep]);
    }
    arcs.sort((p, q) => p[0] - q[0]);
    let reach = arcs[0][1], gaps = 0;
    for (const [a0, a1] of arcs) { if (a0 > arcs[0][0] + T) break; if (a0 - reach > 1e-5) gaps += a0 - reach; reach = Math.max(reach, a1); }
    return T - gaps;
  }
  // ((2.0.0, the review of 12-07) a sphere through the points: centre and radius (the algebraic fit, about the mean) and the largest
  // distance from it
  function sphereFit(pts) {
    const N = pts.length, m = [0, 1, 2].map((k) => pts.reduce((s, p) => s + p[k], 0) / N);
    const A = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], B = [0, 0, 0, 0];
    for (const p of pts) {
      const x = p[0] - m[0], y = p[1] - m[1], z = p[2] - m[2], w = x * x + y * y + z * z, row = [2 * x, 2 * y, 2 * z, 1];
      for (let i = 0; i < 4; i++) { B[i] += row[i] * w; for (let j = 0; j < 4; j++) A[i][j] += row[i] * row[j]; }
    }
    // (Gauss with the largest pivot)
    for (let c = 0; c < 4; c++) {
      let piv = c; for (let r = c + 1; r < 4; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      if (!A[piv][c]) return null;
      [A[c], A[piv]] = [A[piv], A[c]]; [B[c], B[piv]] = [B[piv], B[c]];
      for (let r = 0; r < 4; r++) if (r !== c) { const q = A[r][c] / A[c][c]; for (let j = c; j < 4; j++) A[r][j] -= q * A[c][j]; B[r] -= q * B[c]; }
    }
    const cx = B[0] / A[0][0], cy = B[1] / A[1][1], cz = B[2] / A[2][2], k = B[3] / A[3][3], r = Math.sqrt(k + cx * cx + cy * cy + cz * cz);
    if (!(r > 0)) return null;
    const c = [m[0] + cx, m[1] + cy, m[2] + cz];
    let dev = 0;
    for (const p of pts) dev = Math.max(dev, Math.abs(Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r));
    return { c, r, dev };
  }
  // a line of an edge (its points): straight (its exact length from its ends), a circle or an arc (from the fitted circle), or a curve
  function edgeKind(pts, closed, fs, size, TT) {
    const lt = Math.max(1e-9 * size, TT ? TT.g : 0), q = TT ? TT.q : 0;
    let poly = 0; for (let k = 1; k < pts.length; k++) poly += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1], pts[k][2] - pts[k - 1][2]);
    const e = { f: fs, kind: 'curve', len: poly, pts, closed };
    // a straight line: every point on the line through its ends
    const p0 = pts[0], p1 = pts[pts.length - 1], d = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], dl = Math.hypot(d[0], d[1], d[2]);
    if (!closed && dl > 0 && pts.every((p) => { const q = [p[0] - p0[0], p[1] - p0[1], p[2] - p0[2]], t = (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]) / dl; return Math.hypot(q[0] - t * d[0] / dl, q[1] - t * d[1] / dl, q[2] - t * d[2] / dl) <= lt; })) { e.kind = 'line'; e.len = dl; }
    else if (pts.length >= (closed ? 7 : 4)) {
      // a circle or an arc: in one plane (Newell) and on a circle (of enough points: any three points, and the four corners of a
      // rectangle, lie on a circle)
      let n = [0, 0, 0];
      const qs = closed ? pts.slice(0, -1) : pts;
      const o = [0, 1, 2].map((k) => qs.reduce((s, p) => s + p[k], 0) / qs.length);
      for (let k = 0; k < qs.length; k++) { const p = qs[k], r = qs[(k + 1) % qs.length]; n[0] += (p[1] - r[1]) * (p[2] + r[2]); n[1] += (p[2] - r[2]) * (p[0] + r[0]); n[2] += (p[0] - r[0]) * (p[1] + r[1]); }
      let nl = Math.hypot(n[0], n[1], n[2]);
      if (!closed && nl < 1e-12 * size * size) { const a1 = [qs[1][0] - qs[0][0], qs[1][1] - qs[0][1], qs[1][2] - qs[0][2]], a2 = [qs[qs.length - 1][0] - qs[0][0], qs[qs.length - 1][1] - qs[0][1], qs[qs.length - 1][2] - qs[0][2]]; n = [a1[1] * a2[2] - a1[2] * a2[1], a1[2] * a2[0] - a1[0] * a2[2], a1[0] * a2[1] - a1[1] * a2[0]]; nl = Math.hypot(n[0], n[1], n[2]); }
      if (nl > 0) {
        n = n.map((x) => x / nl);
        const flat = qs.every((p) => Math.abs((p[0] - o[0]) * n[0] + (p[1] - o[1]) * n[1] + (p[2] - o[2]) * n[2]) <= lt);
        const C = flat ? circleFit(qs, n) : null;
        if (C && C.dev <= (TT ? TT.rt(C.r) : 1e-7 * Math.max(C.r, size * 1e-3))) {
          let th = 0;
          for (let k = 1; k < pts.length; k++) { const A1 = Math.atan2(...proj2(pts[k - 1], C)), A2 = Math.atan2(...proj2(pts[k], C)); let dA = A2 - A1; while (dA > Math.PI) dA -= 2 * Math.PI; while (dA < -Math.PI) dA += 2 * Math.PI; th += dA; }
          const rr = snapR(C.r, C.dev, q);
          Object.assign(e, { kind: closed ? 'circle' : 'arc', r: rr, c: C.c, n, sweep: Math.abs(th), len: rr * Math.abs(th) });
        }
      }
    }
    return e;
  }
  // ((2.0.0, the review of 12-07 06:51) the axis of a cylinder through the points (from a first axis ax and its circle C): turned a little
  // at a time (from 0.004 down to 1e-8) while the points come nearer to the circle about it
  function axisFit(pts, ax, C) {
    const [u, w] = across(ax);
    const at = (a, b) => { const v = [ax[0] + a * u[0] + b * w[0], ax[1] + a * u[1] + b * w[1], ax[2] + a * u[2] + b * w[2]], L = Math.hypot(v[0], v[1], v[2]), n = [v[0] / L, v[1] / L, v[2] / L]; return { ax: n, C: circleFit(pts, n) }; };
    let best = { ax, C }, a = 0, b = 0, st = 4e-3, it = 0;
    while (st > 1e-8 && it++ < 400) {
      let moved = false;
      for (const [da, db] of [[st, 0], [-st, 0], [0, st], [0, -st]]) { const R = at(a + da, b + db); if (R.C && R.C.dev < best.C.dev) { best = R; a += da; b += db; moved = true; break; } }
      if (!moved) st /= 2;
    }
    return best;
  }
  // ((2.0.0, the review of 12-07 06:51) a radius fitted to points that are within dev of its circle (and made round to q): the shortest
  // decimal within that (6.35 for 6.349 999 4 of a file whose points are off by 0.000 001), else 9 digits as before
  function snapR(r, dev, q) {
    const tol = 1.5 * Math.max(dev || 0, q || 0);
    for (let k = 0; k <= 12; k++) { const s = Math.pow(10, k), v = Math.round(r * s) / s; if (v > 0 && Math.abs(v - r) <= tol) return Number(v.toPrecision(12)); }
    return Number(r.toPrecision(9));
  }
  // (the side of q from the line a → b, about the normal n)
  function orient(a, b, q, n) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [q[0] - a[0], q[1] - a[1], q[2] - a[2]]; return (u[1] * w[2] - u[2] * w[1]) * n[0] + (u[2] * w[0] - u[0] * w[2]) * n[1] + (u[0] * w[1] - u[1] * w[0]) * n[2]; }
  function dirOf(pts) { const a = pts[0], b = pts[pts.length - 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]) || 1; return [d[0] / L, d[1] / L, d[2] / L]; }
  function proj2(p, C) { const d = [p[0] - C.c[0], p[1] - C.c[1], p[2] - C.c[2]]; return [d[0] * C.w[0] + d[1] * C.w[1] + d[2] * C.w[2], d[0] * C.u[0] + d[1] * C.u[1] + d[2] * C.u[2]]; }
  // the result of occt-import-js (its meshes, each with the triangles of each face of the solid) → a mesh made ready (prep3d) with what
  // its faces and edges are; pos (the triangles) and faceOf (the face of each) kept for picking a face
  // what a STEP or IGES file has that Open CASCADE does not give as faces, from its text: wires, and a file cut short
  function solidLeft(format, bytes, N) {
    const td = (a, b) => new TextDecoder('latin1').decode(bytes.subarray(Math.max(0, a), b));
    if (format === 'iges') { if (!td(bytes.length - 4000, bytes.length).split(/\r?\n/).some((l) => l.charAt(72) === 'T')) say.cut(N); return; } // quiet: only its end is looked at
    if (!/END-ISO-10303-21\s*;/i.test(td(bytes.length - 4000, bytes.length))) say.cut(N);
    say.skip(N, 'wires', (td(0, bytes.length).match(/=\s*GEOMETRIC_CURVE_SET\s*\(/gi) || []).length);
  }
  function fromOcct(r, format, target, loTarget, unit, bytes) {
    const N = newNotes();
    if (bytes) solidLeft(format, bytes, N);
    let nt = 0;
    for (const m of r.meshes || []) nt += Math.floor(((m.index && m.index.array) || []).length / 3);
    if (!nt) throw err('no-triangles', N);
    if (nt > LIM.tris) throw err('too-many-tris', nt);
    const P = new Float64Array(nt * 9), faceOf = new Uint32Array(nt), faces = [];
    let t0 = 0;
    for (const m of r.meshes) {
      const X = m.attributes.position.array, I = m.index.array, n = Math.floor(I.length / 3);
      for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) { const i = I[t * 3 + k]; for (let c = 0; c < 3; c++) { const x = X[i * 3 + c]; if (!fin(x)) throw err('bad-number'); P[(t0 + t) * 9 + k * 3 + c] = x; } }
      const covered = new Uint8Array(n);
      for (const f of m.brep_faces || []) { const id = faces.length; if (f.last < f.first) { say.bad(N); continue; } faces.push({ first: t0 + f.first, last: t0 + f.last }); for (let t = f.first; t <= f.last && t < n; t++) { faceOf[t0 + t] = id; covered[t] = 1; } }
      // (triangles of no face: a face of their own)
      if (covered.some((x) => !x)) { const id = faces.length; faces.push({ first: t0, last: t0 + n - 1 }); for (let t = 0; t < n; t++) if (!covered[t]) faceOf[t0 + t] = id; }
      t0 += n;
    }
    // ((2.0.0, the review of 12-07, 2) the points made round to a billionth of the largest coordinate: the units changed by Open CASCADE
    // (inches through mm) leave 3.9999999999999996 for 4)
    let big = 0; for (let k = 0; k < P.length; k++) { const a = Math.abs(P[k]); if (a > big) big = a; }
    const dg = 9 - Math.floor(Math.log10(big || 1));
    if (dg > 0 && dg < 300) { const sc = Math.pow(10, dg); for (let k = 0; k < P.length; k++) P[k] = Math.round(P[k] * sc) / sc; }
    else if (dg <= 0) { const q = Math.pow(10, -dg); for (let k = 0; k < P.length; k++) P[k] = Math.round(P[k] / q) * q; }
    const box0 = boxOf(P, P.length), dims = [box0[1] - box0[0], box0[3] - box0[2], box0[5] - box0[4]], size = Math.max(...dims) || 1;
    // (the largest distance of a triangle from the surface, as occtHandle asks Open CASCADE: 0.0008 of the mean side of the box)
    const defl = OCCT_DEFL * (dims[0] + dims[1] + dims[2]) / 3 || size * OCCT_DEFL;
    // ((2.0.0, the review of 12-07, 1) faces that are not joined (an IGES of faces, the most usual kind): turned the same way and their
    // gaps looked at; within the mesh's own error they are taken as one closed shape)
    const sew = analyze(P).closed ? { closed: false, turned: 0 } : sewOrient(P, faceOf, faces.length, size, defl);
    const pos = new Float32Array(P);
    const doc = prep3d({ pos, tris: nt, format: format === 'iges' ? 'IGES' : 'STEP', binary: false }, target, loTarget);
    delete doc.W;
    // (the values from the points as read, not their copy in 32 bits for the screen: 101.6 stays 101.6)
    const st = analyze(P);
    if (!st.closed && sew.closed) { st.closed = true; st.sewn = sew.gap; st.vol = Math.abs(st.vol); }
    doc.stats = st;
    doc.brep = brepOf(P, faceOf, faces, defl, dg);
    exactOf(doc.brep, st, P, faceOf, defl, size, dg);
    doc.pos = pos; doc.faceOf = faceOf; doc.unit0 = unit || 'mm'; doc.unitSaid = !!unit; doc.defl = defl; doc.sew = sew; doc.notes = N;
    return doc;
  }
  const OCCT_DEFL = 0.0008;
  // the faces turned one way (outward) and the gaps between them: two faces meeting at an edge go along it the other way round each;
  // an edge of one face only (open) is matched with the open edges of the other faces within the gap allowed (twice the mesh's error:
  // each face's edge lies within it of the exact curve); the faces are turned so that every pair agrees, then each group of joined
  // faces outward (a ray from it crosses the faces an even number of times). Turned faces are written back into P.
  function sewOrient(P, faceOf, NF, size, defl) {
    const nt = faceOf.length, W = weld(P), I = W.idx, VV = W.verts;
    const res = { closed: false, gap: 0, open: 0, bad: 0, conflicts: 0 };
    if (NF < 2 || NF > 20000) return res;
    // the edges by sorted keys: (vertex a, vertex b, triangle, the way)
    const M = W.m, ek = new Float64Array(nt * 3), ef = new Int32Array(nt * 3);
    let ne = 0;
    for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) {
      const a = I[t * 3 + k], b = I[t * 3 + (k + 1) % 3];
      if (a === b) continue;
      ek[ne] = a < b ? (a * M + b) * 2 : (b * M + a) * 2 + 1; ef[ne] = t; ne++;
    }
    const ord = Array.from({ length: ne }, (_, i) => i).sort((x, y) => ek[x] - ek[y]);
    const pairs = []; // [face 1, face 2, same way (the faces disagree)]
    const open = [];
    for (let i = 0; i < ne;) {
      const e = Math.floor(ek[ord[i]] / 2);
      let j = i; while (j < ne && Math.floor(ek[ord[j]] / 2) === e) j++;
      const cnt = j - i;
      if (cnt === 1) { const q = ord[i], a = Math.floor(e / M), b = e % M, fw = ek[q] % 2 === 0; open.push({ f: faceOf[ef[q]], a: fw ? a : b, b: fw ? b : a }); }
      else if (cnt === 2) { const q1 = ord[i], q2 = ord[i + 1], f1 = faceOf[ef[q1]], f2 = faceOf[ef[q2]]; if (f1 !== f2) pairs.push([f1, f2, ek[q1] % 2 === ek[q2] % 2]); }
      else res.bad++;
      i = j;
    }
    res.open = open.length;
    // the open edges: each end and its middle within the gap of an open edge of another face
    const tol = 2.5 * defl + W.tol * 2, cell = Math.max(tol * 4, size / 2000);
    const pt = (v) => [VV[v * 3], VV[v * 3 + 1], VV[v * 3 + 2]];
    const segs = open.map((o) => ({ f: o.f, p: pt(o.a), q: pt(o.b) }));
    const grid = new Map(), ck = (x, y, z) => Math.floor(x / cell) + ',' + Math.floor(y / cell) + ',' + Math.floor(z / cell);
    segs.forEach((g, i) => {
      const lo = [0, 1, 2].map((k) => Math.floor((Math.min(g.p[k], g.q[k]) - tol) / cell)), hi = [0, 1, 2].map((k) => Math.floor((Math.max(g.p[k], g.q[k]) + tol) / cell));
      if ((hi[0] - lo[0] + 1) * (hi[1] - lo[1] + 1) * (hi[2] - lo[2] + 1) > 4096) { g.big = true; return; }
      for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const k = x + ',' + y + ',' + z, l = grid.get(k); if (l) l.push(i); else grid.set(k, [i]); }
    });
    const bigs = segs.map((g, i) => (g.big ? i : -1)).filter((i) => i >= 0);
    const dSeg = (q, g) => { const d = [g.q[0] - g.p[0], g.q[1] - g.p[1], g.q[2] - g.p[2]], L = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], t = L ? Math.max(0, Math.min(1, ((q[0] - g.p[0]) * d[0] + (q[1] - g.p[1]) * d[1] + (q[2] - g.p[2]) * d[2]) / L)) : 0; return Math.hypot(q[0] - g.p[0] - t * d[0], q[1] - g.p[1] - t * d[1], q[2] - g.p[2] - t * d[2]); };
    const near = (q, f) => { let best = Infinity, bi = -1; for (const i of (grid.get(ck(q[0], q[1], q[2])) || []).concat(bigs)) { if (segs[i].f === f) continue; const d = dSeg(q, segs[i]); if (d < best) { best = d; bi = i; } } return [best, bi]; };
    let unmatched = 0;
    for (const g of segs) {
      const m = [(g.p[0] + g.q[0]) / 2, (g.p[1] + g.q[1]) / 2, (g.p[2] + g.q[2]) / 2];
      const [d0] = near(g.p, g.f), [d1] = near(g.q, g.f), [dm, im] = near(m, g.f), gmax = Math.max(d0, d1, dm);
      if (!(gmax <= tol)) { unmatched++; continue; }
      res.gap = Math.max(res.gap, gmax);
      const h = segs[im], u = [g.q[0] - g.p[0], g.q[1] - g.p[1], g.q[2] - g.p[2]], w = [h.q[0] - h.p[0], h.q[1] - h.p[1], h.q[2] - h.p[2]];
      pairs.push([g.f, h.f, u[0] * w[0] + u[1] * w[1] + u[2] * w[2] > 0]);
    }
    // the faces turned so that the pairs agree (the most of them: a face meeting the others the wrong way is counted)
    const adj = Array.from({ length: NF }, () => []);
    for (const [a, b, same] of pairs) { adj[a].push([b, same]); adj[b].push([a, same]); }
    const flip = new Int8Array(NF).fill(-1), comp = new Int32Array(NF).fill(-1), comps = [];
    for (let s0 = 0; s0 < NF; s0++) {
      if (flip[s0] >= 0) continue;
      const list = [s0]; flip[s0] = 0; comp[s0] = comps.length;
      for (let i = 0; i < list.length; i++) for (const [g, same] of adj[list[i]]) { const want = flip[list[i]] ^ (same ? 1 : 0); if (flip[g] < 0) { flip[g] = want; comp[g] = comps.length; list.push(g); } else if (flip[g] !== want) res.conflicts++; }
      comps.push(list);
    }
    res.conflicts = Math.round(res.conflicts / 2);
    // each group outward: rays from the middle of its largest triangle along its normal (as turned), three a little apart
    const tri = (t, k) => { const o = t * 9 + k * 3; return [P[o], P[o + 1], P[o + 2]]; };
    const rayHits = (o, d, skip, inComp) => {
      let n = 0;
      for (let t = 0; t < nt; t++) {
        if (t === skip || !inComp[faceOf[t]]) continue;
        const a = tri(t, 0), b = tri(t, 1), c = tri(t, 2), e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const pv = [d[1] * e2[2] - d[2] * e2[1], d[2] * e2[0] - d[0] * e2[2], d[0] * e2[1] - d[1] * e2[0]], det = e1[0] * pv[0] + e1[1] * pv[1] + e1[2] * pv[2];
        if (Math.abs(det) < 1e-300) continue;
        const iv = 1 / det, tv = [o[0] - a[0], o[1] - a[1], o[2] - a[2]], u = (tv[0] * pv[0] + tv[1] * pv[1] + tv[2] * pv[2]) * iv;
        if (u < 0 || u > 1) continue;
        const qv = [tv[1] * e1[2] - tv[2] * e1[1], tv[2] * e1[0] - tv[0] * e1[2], tv[0] * e1[1] - tv[1] * e1[0]], v = (d[0] * qv[0] + d[1] * qv[1] + d[2] * qv[2]) * iv;
        if (v < 0 || u + v > 1) continue;
        if ((e2[0] * qv[0] + e2[1] * qv[1] + e2[2] * qv[2]) * iv > 0) n++;
      }
      return n;
    };
    const work = comps.reduce((s, l) => s + l.length, 0) * nt;
    for (const list of comps) {
      if (work > 3e8) break;
      const inComp = new Uint8Array(NF); for (const f of list) inComp[f] = 1;
      let bt = -1, ba = 0;
      for (let t = 0; t < nt; t++) if (inComp[faceOf[t]]) { const a = tri(t, 0), b = tri(t, 1), c = tri(t, 2), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], A = Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]); if (A > ba) { ba = A; bt = t; } }
      if (bt < 0) continue;
      const a = tri(bt, 0), b = tri(bt, 1), c = tri(bt, 2), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const L = Math.hypot(n[0], n[1], n[2]); n = n.map((x) => x / L * (flip[faceOf[bt]] ? -1 : 1));
      const m = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3], [p1, p2] = across(n);
      let odd = 0;
      for (const [s1, s2] of [[0.013, 0.007], [-0.011, 0.017], [0.005, -0.019]]) {
        const d = [n[0] + s1 * p1[0] + s2 * p2[0], n[1] + s1 * p1[1] + s2 * p2[1], n[2] + s1 * p1[2] + s2 * p2[2]], o = [m[0] + n[0] * size * 1e-7, m[1] + n[1] * size * 1e-7, m[2] + n[2] * size * 1e-7];
        if (rayHits(o, d, bt, inComp) % 2) odd++;
      }
      if (odd >= 2) for (const f of list) flip[f] ^= 1;
    }
    for (let t = 0; t < nt; t++) if (flip[faceOf[t]] === 1) for (let c = 0; c < 3; c++) { const o = t * 9; const x = P[o + 3 + c]; P[o + 3 + c] = P[o + 6 + c]; P[o + 6 + c] = x; }
    res.closed = unmatched === 0 && res.bad === 0 && res.conflicts === 0 && segs.length > 0;
    res.turned = Array.from(flip).filter((x) => x === 1).length;
    return res;
  }
  // ((2.0.0, the review of 12-07, 3–5) the values of a part from what its faces are: the size from its round edges and spheres (not
  // only from the corners of its triangles), the volume from the faces when every face is known (a plane, a cylinder all around, a
  // sphere zone: V = ⅓ Σ ∫ x·n dA, each face's from its exact area), the surface as the sum of the exact faces; otherwise the error the
  // triangles may make (the volume: the mesh's error × the area of the round faces not known; the surface: an angle of 0.25 between the
  // normals of two triangles leaves at most 0.25²/12 of a round face); the centroid's crumbs below a twentieth of the mesh's error are 0
  function exactOf(B, st, P, faceOf, defl, size, dg) {
    const box = st.box.slice();
    // (made round as the points are: a circle fitted to 9.999999999 reaches 10)
    const snap = (x) => (dg > 0 && dg < 300 ? Math.round(x * Math.pow(10, dg)) / Math.pow(10, dg) : dg <= 0 ? Math.round(x / Math.pow(10, -dg)) * Math.pow(10, -dg) : x);
    const grow = (q0) => { const q = q0.map(snap); for (let k = 0; k < 3; k++) { if (q[k] < box[2 * k]) box[2 * k] = q[k]; if (q[k] > box[2 * k + 1]) box[2 * k + 1] = q[k]; } };
    for (const e of B.edges) {
      if (e.kind !== 'circle' && e.kind !== 'arc') continue;
      const U0 = [e.pts[0][0] - e.c[0], e.pts[0][1] - e.c[1], e.pts[0][2] - e.c[2]], L0 = Math.hypot(U0[0], U0[1], U0[2]) || 1, U = U0.map((x) => x / L0);
      const Wv = [e.n[1] * U[2] - e.n[2] * U[1], e.n[2] * U[0] - e.n[0] * U[2], e.n[0] * U[1] - e.n[1] * U[0]];
      const at = (th) => [e.c[0] + e.r * (Math.cos(th) * U[0] + Math.sin(th) * Wv[0]), e.c[1] + e.r * (Math.cos(th) * U[1] + Math.sin(th) * Wv[1]), e.c[2] + e.r * (Math.cos(th) * U[2] + Math.sin(th) * Wv[2])];
      // (the angles the arc goes through, from its first point, unwound)
      let lo = 0, hi = 0, prev = 0;
      if (e.kind === 'circle') { lo = -Math.PI; hi = 3 * Math.PI; }
      else for (const q of e.pts) { const d = [q[0] - e.c[0], q[1] - e.c[1], q[2] - e.c[2]]; let th = Math.atan2(d[0] * Wv[0] + d[1] * Wv[1] + d[2] * Wv[2], d[0] * U[0] + d[1] * U[1] + d[2] * U[2]); while (th - prev > Math.PI) th -= 2 * Math.PI; while (th - prev < -Math.PI) th += 2 * Math.PI; prev = th; lo = Math.min(lo, th); hi = Math.max(hi, th); }
      for (let k = 0; k < 3; k++) {
        const th0 = Math.atan2(Wv[k], U[k]);
        for (const base of [th0, th0 + Math.PI]) for (let j = -2; j <= 2; j++) { const th = base + 2 * Math.PI * j; if (th >= lo - 1e-12 && th <= hi + 1e-12) grow(at(th)); }
      }
    }
    for (const f of B.faces) {
      if (f.kind !== 'sph' || f.hollow) continue;
      for (let k = 0; k < 3; k++) for (const sg of [-1, 1]) {
        // (the point of the sphere farthest along ±x, y or z, when the face is there: a triangle of it looks within 0.35 of that way)
        let ok = false;
        for (let t = f.first; t <= f.last && !ok; t++) { const o = t * 9, u = [P[o + 3] - P[o], P[o + 4] - P[o + 1], P[o + 5] - P[o + 2]], w = [P[o + 6] - P[o], P[o + 7] - P[o + 1], P[o + 8] - P[o + 2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(n[0], n[1], n[2]); if (L > 0 && sg * n[k] / L > Math.cos(0.35)) ok = true; }
        if (ok) { const q = f.c.slice(); q[k] += sg * f.r; grow(q); }
      }
    }
    st.boxT = st.box; st.box = box;
    // the volume and the surface
    const known = (f) => f.exact && (f.kind === 'plane' || (f.kind === 'cyl' && f.va) || (f.kind === 'sph' && f.va));
    const areaAll = B.faces.reduce((s, f) => s + f.area, 0);
    // (how far a face's triangles may be from it: the mesh's error, or less on a small round face, where the angle of 0.25 between two
    // triangles' normals keeps them within r × 0.25² / 8; on the whole face some two thirds of it)
    const dev = (f) => (f.kind === 'plane' ? 0 : (f.r ? Math.min(defl, f.r * 0.25 * 0.25 / 8) : defl) * 2 / 3);
    if (B.faces.length && B.faces.every((f) => f.exact)) st.areaX = areaAll;
    else st.areaErr = areaAll ? B.faces.filter((f) => !f.exact && f.kind !== 'plane').reduce((s, f) => s + f.area * (f.r ? dev(f) / (3 * f.r) * (f.kind === 'sph' ? 2 : 1) : 0.25 * 0.25 / 12), 0) / areaAll : 0;
    if (st.closed) {
      if (B.faces.length && B.faces.every(known)) {
        let V = 0;
        for (const f of B.faces) {
          if (f.kind === 'plane') {
            // (a point of the plane: the mean of its triangles' corners)
            let sx = 0, sy = 0, sz = 0, n = 0;
            for (let t = f.first; t <= f.last; t++) for (let k = 0; k < 3; k++) { sx += P[t * 9 + k * 3]; sy += P[t * 9 + k * 3 + 1]; sz += P[t * 9 + k * 3 + 2]; n++; }
            V += f.area * (f.n[0] * sx + f.n[1] * sy + f.n[2] * sz) / n;
          } else if (f.kind === 'cyl') V += (f.hole ? -1 : 1) * f.r * f.area + f.c[0] * f.va[0] + f.c[1] * f.va[1] + f.c[2] * f.va[2];
          else V += (f.hollow ? -1 : 1) * f.r * f.area + f.c[0] * f.va[0] + f.c[1] * f.va[1] + f.c[2] * f.va[2];
        }
        V /= 3;
        // (it must agree with the triangles' volume: within what the triangles can miss)
        if (V > 0 && Math.abs(V - st.vol) <= Math.max(0.03 * st.vol, defl * areaAll * 2)) st.volX = V;
      }
      if (st.volX === undefined) st.volErr = st.vol ? Math.min(1, B.faces.reduce((s, f) => s + dev(f) * f.area, 0) / st.vol) : 0;
    }
    st.zeroEps = defl * 0.05;
  }
  // ((2.0.0, the review of 12-07, 2) the unit of length of a STEP or IGES file: in, ft, mm, cm or m (null when it says none that is known)
  function fileUnit(format, bytes) {
    const t = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(bytes.length, 8 << 20)));
    const byName = (s) => ({ IN: 'in', INCH: 'in', INCHES: 'in', FT: 'ft', FOOT: 'ft', FEET: 'ft', MM: 'mm', MILLIMETRE: 'mm', MILLIMETER: 'mm', CM: 'cm', CENTIMETRE: 'cm', CENTIMETER: 'cm', M: 'm', METRE: 'm', METER: 'm' })[String(s || '').trim().toUpperCase()] || null;
    if (format === 'iges') {
      const g = t.split(/\r?\n/).filter((l) => l.length >= 73 && l.charAt(72) === 'G').map((l) => l.slice(0, 72)).join('');
      if (!g) return null;
      let i = 0, pd = ',', rd = ';';
      const m1 = /^\s*1H(.)/.exec(g); if (m1) pd = m1[1];
      const params = [];
      while (i < g.length && params.length < 16) {
        const h = /^\s*(\d+)H/.exec(g.slice(i));
        let v = '';
        if (h) { const st = i + h[0].length; v = g.substr(st, Number(h[1])); i = st + Number(h[1]); while (i < g.length && g[i] !== pd && g[i] !== rd) i++; }
        else { while (i < g.length && g[i] !== pd && g[i] !== rd) v += g[i++]; v = v.trim(); }
        params.push(v);
        if (params.length === 2 && params[1]) rd = params[1];
        if (g[i] === rd) break;
        i++;
      }
      const flag = Number(params[13]);
      return ({ 1: 'in', 2: 'mm', 4: 'ft', 6: 'm', 10: 'cm' })[flag] || (flag === 3 ? byName(params[14]) : null);
    }
    // STEP: the unit of length that the geometric context gives (GLOBAL_UNIT_ASSIGNED_CONTEXT), else the first unit of length in the file
    const ents = new Map();
    for (const m of t.matchAll(/#(\d+)\s*=\s*([^;]*);/g)) ents.set(m[1], m[2]);
    const unitOf = (body) => {
      if (!/LENGTH_UNIT\s*\(\s*\)/i.test(body)) return null;
      const cb = /CONVERSION_BASED_UNIT\s*\(\s*'([^']*)'/i.exec(body);
      if (cb) return byName(cb[1]);
      const si = /SI_UNIT\s*\(\s*(\$|\.[A-Z]+\.)\s*,\s*\.METRE\.\s*\)/i.exec(body);
      if (si) return ({ '$': 'm', '.MILLI.': 'mm', '.CENTI.': 'cm' })[si[1].toUpperCase()] || null;
      return null;
    };
    for (const [, body] of ents) {
      const g = /GLOBAL_UNIT_ASSIGNED_CONTEXT\s*\(\s*\(([^)]*)\)/i.exec(body);
      if (!g) continue;
      for (const ref of g[1].split(',')) { const b = ents.get(ref.trim().replace('#', '')); const u = b && unitOf(b); if (u) return u; }
    }
    for (const [, body] of ents) { const u = unitOf(body); if (u) return u; }
    return null;
  }
  // the kind of a file from its name and its first bytes
  function kindOf(name, bytes) {
    const ext = (/\.([a-z0-9]+)$/i.exec(name || '') || [])[1];
    const e = ext ? ext.toLowerCase() : '';
    const head = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(256, bytes.length)));
    if (e === 'dwg' || /^AC10\d\d/.test(head)) return 'dwg';
    if (e === 'dxf' || /^\s*0\s*\r?\n\s*SECTION/.test(head) || /^AutoCAD Binary DXF/.test(head)) return 'dxf';
    if (e === 'svg' || /<svg[\s>]/i.test(head)) return 'svg';
    if (e === 'stl') return 'stl';
    if (e === 'obj') return 'obj';
    if (e === 'ply' || /^ply\r?\n/.test(head)) return 'ply';
    if (e === 'step' || e === 'stp' || /^ISO-10303-21/.test(head)) return 'step';
    if (e === 'iges' || e === 'igs') return 'iges';
    if (/^\s*solid\s/i.test(head)) return 'stl';
    return e || '';
  }
  function read(name, bytes) {
    const k = kindOf(name, bytes);
    if (k === 'dxf') return dxf(bytes);
    if (k === 'stl') return stl(bytes);
    if (k === 'obj') return obj(bytes);
    if (k === 'ply') return ply(bytes);
    throw err('kind', k);
  }
  return { evenly, newNotes, say, straight, loopOf, solidLeft, read, kindOf, dxf, stl, obj, ply, weld, analyze, simplify, display, section, prep3d, brepOf, fromOcct, circleFit, sphereFit, fileUnit, sewOrient, decodeText, LIM, OCCT_DEFL };
}
if (typeof window !== 'undefined') window.CADP = CADP;
