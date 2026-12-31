'use strict';
// QCalc 2.2.1 (refactor/readers-say-221, D-130): a reader of a CAD file leaves nothing out without a word.
//   RD01 DXF: a block or an outside drawing that is not there, values that cannot be read, shapes with no size, a file cut short: each said
//   RD02 STL, OBJ, PLY, STEP, IGES: the same; and an OBJ line continued with "\", tabs: read
//   RD03 1,500 DXF, STL and OBJ files made at random, some of their things broken: what is given = what is drawn + what is said
//   RD04 the guard: in the readers no way out ("return;", "return null", "continue", ".filter(") without a word to `say` before it or a "// quiet: <why>"
// Run: node tests/refactor/readers-say-221.cjs [checkout]
const { test } = require('node:test'), assert = require('node:assert/strict'), path = require('node:path'), fs = require('node:fs');
const root = require('../lib/tree.cjs').treeOf().root, at = (f) => path.join(root, 'app', 'assets', f);
globalThis.window = globalThis.window || {}; require(at('cadp.js'));
const C = globalThis.window.CADP(), B = (t) => new TextEncoder().encode(t);
const said = (N) => Object.assign({}, N.skip && Object.keys(N.skip).length ? { skip: N.skip } : {}, N.miss && Object.keys(N.miss).length ? { miss: N.miss } : {}, N.bad ? { bad: N.bad } : {}, N.cut ? { cut: 1 } : {});
const tryRead = (f) => { try { return f(); } catch (e) { return { err: e.code || String(e), notes: e.extra || {} }; } };
const LINE = '0 LINE 8 0 10 0 20 0 11 5 21 5';
const dxfText = (ents, blocks, end = '0 ENDSEC 0 EOF') => ((blocks ? '0 SECTION 2 BLOCKS ' + blocks + ' 0 ENDSEC ' : '') + '0 SECTION 2 ENTITIES ' + ents + ' ' + end).trim().split(/ +/).join('\n');
const dxf = (...a) => { const d = tryRead(() => C.dxf(B(dxfText(...a)))); return [d.ents ? d.ents.length : d.err, said(d.notes)]; };

test('RD01 DXF', () => {
  const K = '0 BLOCK 2 Bolt 70 0 10 0 20 0 ' + LINE + ' 0 ENDBLK';
  for (const [what, got, want] of [
    ['a control', dxf(LINE), [1, {}]],
    ['a block that is there', dxf('0 INSERT 2 Bolt 10 1 20 1', K), [1, {}]],
    ['its name in capitals (names of blocks do not tell them apart)', dxf('0 INSERT 2 BOLT 10 1 20 1', K), [1, {}]],
    ['a block that is not there, twice', dxf(LINE + ' 0 INSERT 2 Nut 10 1 20 1 0 INSERT 2 Nut 10 2 20 1', K), [1, { miss: { Nut: 2 } }]],
    ['a drawing outside (an XREF)', dxf(LINE + ' 0 INSERT 2 Site 10 1 20 1', '0 BLOCK 2 Site 70 4 10 0 20 0 1 site.dwg 0 ENDBLK'), [1, { miss: { 'site.dwg': 1 } }]],
    ['a place that cannot be read (it was 0)', dxf(LINE + ' 0 LINE 8 0 10 1.#QNAN 20 0 11 5 21 5'), [1, { bad: 1 }]],
    ['a circle of no size', dxf(LINE + ' 0 CIRCLE 8 0 10 0 20 0 40 0'), [1, { bad: 1 }]],
    ['an ellipse of no size', dxf(LINE + ' 0 ELLIPSE 8 0 10 0 20 0 11 0 21 0 40 1'), [1, { bad: 1 }]],
    ['a polyline with a corner that cannot be read (drawn without it, another shape)', dxf(LINE + ' 0 LWPOLYLINE 90 3 10 0 20 0 10 x 20 1 10 5 20 5'), [1, { bad: 1 }]],
    ['an old polyline, the same', dxf(LINE + ' 0 POLYLINE 66 1 0 VERTEX 10 0 20 0 0 VERTEX 10 nan 20 1 0 VERTEX 10 5 20 5 0 SEQEND'), [1, { bad: 1 }]],
    ['a polyline of one point', dxf(LINE + ' 0 LWPOLYLINE 90 1 10 0 20 0'), [1, { bad: 1 }]],
    ['a spline with no points', dxf(LINE + ' 0 SPLINE 71 3'), [1, { bad: 1 }]],
    ['a kind not drawn', dxf(LINE + ' 0 HATCH 8 0'), [1, { skip: { HATCH: 1 } }]],
    ['cut short', dxf(LINE + ' ' + LINE, '', ''), [2, { cut: 1 }]],
    ['only things that are not there', dxf('0 INSERT 2 Nut 10 1 20 1'), ['no-shapes', { miss: { Nut: 1 } }]],
    ['an empty text and a definition of an attribute: nothing to say', dxf(LINE + ' 0 TEXT 10 0 20 0 40 1 0 ATTDEF 10 0 20 0 1 a'), [1, {}]],
    ['two sections of entities: both', (() => { const d = tryRead(() => C.dxf(B(dxfText(LINE, '', '0 ENDSEC') + '\n' + dxfText(LINE)))); return [d.ents ? d.ents.length : d.err, said(d.notes)]; })(), [2, {}]]
  ]) assert.deepEqual(got, want, what);
});

const T3 = (k) => `facet normal 0 0 1\nouter loop\nvertex ${k} 0 0\nvertex ${k + 1} 0 0\nvertex ${k} 1 0\nendloop\nendfacet\n`;
test('RD02 STL, OBJ, PLY, STEP, IGES', () => {
  const m = (d) => [d.tris === undefined ? d.err : d.tris, said(d.notes || {})];
  const stl = (t) => m(tryRead(() => C.stl(B(t)))), obj = (t) => m(tryRead(() => C.obj(B(t)))), ply = (t) => m(tryRead(() => C.ply(B(t))));
  const V = 'v 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\n';
  const P = (f, x = '') => 'ply\nformat ascii 1.0\nelement vertex 4\nproperty float x\nproperty float y\nproperty float z\nelement face ' + f.length + '\nproperty list uchar int vertex_indices\n' + (x ? 'element edge 2\nproperty int vertex1\nproperty int vertex2\n' : '') + 'end_header\n0 0 0\n1 0 0\n1 1 0\n0 1 0\n' + f.join('\n') + '\n' + x;
  for (const [what, got, want] of [
    ['STL, a control', stl('solid a\n' + T3(0) + T3(2) + 'endsolid a\n'), [2, {}]],
    ['STL, a facet of two corners (the corners after it went into other triangles)', stl('solid a\n' + T3(0) + T3(2).replace(/vertex 3 0 0\n/, '') + T3(4) + 'endsolid a\n'), [2, { bad: 1 }]],
    ['STL cut short', stl('solid a\n' + T3(0) + 'facet normal 0 0 1\nouter loop\nvertex 1 0 0\n'), [1, { bad: 1, cut: 1 }]],
    ['OBJ, a control', obj(V + 'vt 0 0\nvn 0 0 1\nusemtl a\ns off\n# x\ng a\nf 1 2 3 4\n'), [2, {}]],
    ['OBJ, a line continued', obj(V + 'f 1 2 \\\n3 4\n'), [2, {}]],
    ['OBJ with tabs', obj(V.replace(/ /g, '\t') + 'f\t1\t2\t3\n'), [1, {}]],
    ['OBJ, a face of two corners', obj(V + 'f 1 2 3\nf 1 2\n'), [1, { bad: 1 }]],
    ['OBJ, lines, points and curved surfaces', obj(V + 'f 1 2 3\nl 1 2\nl 2 3\np 1\ncstype bezier\nsurf 0 1 0 1 1 2 3 4\n'), [1, { skip: { l: 2, p: 1, surf: 1 } }]],
    ['PLY, a control', ply(P(['3 0 1 2', '3 0 2 3'])), [2, {}]],
    ['PLY, a face of two corners, and edges', ply(P(['3 0 1 2', '2 0 2'], '0 1\n1 2\n')), [1, { bad: 1, skip: { edge: 2 } }]]
  ]) assert.deepEqual(got, want, what);
  const left = (f, t) => { const N = C.newNotes(); C.solidLeft(f, B(t), N); return said(N); };
  const S = 'ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\n#1=X();\nENDSEC;\nEND-ISO-10303-21;\n', L = (s, c, n) => s.padEnd(72) + c + String(n).padStart(7);
  assert.deepEqual(left('step', S), {});
  assert.deepEqual(left('step', S.replace(/ENDSEC;\nEND-.*\n/, '')), { cut: 1 });
  assert.deepEqual(left('step', S.replace('#1=X();', "#1=X();\n#2=GEOMETRIC_CURVE_SET('',(#3,#4));")), { skip: { wires: 1 } });
  assert.deepEqual(left('iges', [L('a', 'S', 1), L('b', 'G', 1), L('S1G1D0P0', 'T', 1)].join('\n')), {});
  assert.deepEqual(left('iges', [L('a', 'S', 1), L('b', 'G', 1)].join('\n')), { cut: 1 });
});

test('RD03 files at random: given = drawn + said', () => {
  let seed = 221; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
  let things = 0, broken = 0;
  const total = (N) => (N.bad || 0) + Object.values(N.skip || {}).reduce((a, b) => a + b, 0) + Object.values(N.miss || {}).reduce((a, b) => a + b, 0);
  for (let q = 0; q < 1500; q++) {
    const n = 1 + rnd(8), v = () => (rnd(12) ? String(rnd(90) + 1) : (broken++, ['x', 'nan', '1.#INF', '1e999', '--3'][rnd(5)])), kind = q % 3;
    let d, text;
    if (kind === 0) {
      const one = [() => `0 LINE 10 ${v()} 20 ${v()} 11 ${v()} 21 ${v()}`, () => `0 CIRCLE 10 ${v()} 20 ${v()} 40 ${rnd(6) ? v() : 0}`, () => `0 ARC 10 ${v()} 20 ${v()} 40 ${v()} 50 ${v()} 51 ${v()}`, () => `0 LWPOLYLINE 90 2 10 ${v()} 20 ${v()} 10 ${v()} 20 ${v()}`,
        () => `0 POLYLINE 66 1 0 VERTEX 10 ${v()} 20 ${v()} 0 VERTEX 10 ${v()} 20 ${v()} 0 SEQEND`, () => `0 INSERT 2 ${rnd(3) ? 'k' : 'gone'} 10 ${v()} 20 ${v()}`, () => `0 POINT 10 ${v()} 20 ${v()}`, () => `0 TEXT 1 a 10 ${v()} 20 ${v()} 40 ${v()}`, () => `0 HATCH 8 0`, () => `0 ELLIPSE 10 ${v()} 20 ${v()} 11 ${v()} 21 ${v()} 40 ${v()}`, () => `0 SPLINE 71 1 10 ${v()} 20 ${v()} 10 ${v()} 20 ${v()}`];
      text = dxfText(Array.from({ length: n }, () => one[rnd(one.length)]()).join(' '), '0 BLOCK 2 K 10 0 20 0 ' + LINE + ' 0 ENDBLK'); d = tryRead(() => C.dxf(B(text)));
      assert.equal((d.ents || []).length + total(d.notes), n, JSON.stringify([said(d.notes), d.err, text]));
    } else if (kind === 1) {
      text = 'solid\n' + Array.from({ length: n }, (_, k) => (rnd(5) ? T3(k) : (broken++, T3(k).replace(/vertex .*\n/, '')))).join('') + 'endsolid\n'; d = tryRead(() => C.stl(B(text)));
      assert.equal((d.tris || 0) + total(d.notes || {}), n, text);
    } else {
      text = 'v 0 0 0\nv 1 0 0\nv 1 1 0\n' + Array.from({ length: n }, () => ['f 1 2 3', 'f 1/1 2/2 3/3', 'f 1 2 \\\n 3', 'l 1 2', 'p 1', 'f 1 2', 'f 1'][rnd(7)]).join('\n'); d = tryRead(() => C.obj(B(text)));
      assert.equal((d.tris || 0) + total(d.notes || {}), n, text);
    }
    things += n;
  }
  assert.ok(things > 5000 && broken > 500, things + ' ' + broken);
});

test('RD04 no quiet way out of a reader', () => {
  const ts = require('../../core/tools/ts.mjs').default, READERS = { 'cadp.js': ['dxf', 'stl', 'obj', 'ply', 'fromOcct', 'solidLeft'], 'cad.js': ['readSvg', 'pathPts'] };
  // (what counts as a word, or as drawing it: the calls after which a way out is no loss)
  const WORD = /^(say\.\w+|tooDeep|push|polyOut|polyOf|polyline|walk|item|inBox|visit)$/;
  const check = (file, text, names) => {
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true), lines = text.split('\n'), found = new Set(), out = [];
    const speaks = (n) => { let y = false; (function w(m) { if (ts.isCallExpression(m) && WORD.test(m.expression.getText(sf))) y = true; else if (!y) ts.forEachChild(m, w); })(n); return y; };
    const scan = (fn) => (function w(n) {
      const line = sf.getLineAndCharacterOfPosition(n.getStart(sf)).line;
      const out0 = ts.isContinueStatement(n) || (ts.isReturnStatement(n) && (!n.expression || n.expression.kind === ts.SyntaxKind.NullKeyword));
      const drop = ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'filter';
      if ((out0 || drop) && !/(\/\/|\/\*).*\bquiet:\s*\S/.test(lines[line])) {
        let ok = false;
        if (out0) { const b = n.parent; if (ts.isBlock(b)) ok = b.statements.slice(0, b.statements.indexOf(n)).some(speaks); if (!ok && ts.isIfStatement(b)) ok = speaks(b.expression); if (!ok && ts.isBlock(b) && ts.isIfStatement(b.parent)) ok = speaks(b.parent.expression); }
        if (!ok) out.push(file + ':' + (line + 1) + ' ' + lines[line].trim().slice(0, 110));
      }
      ts.forEachChild(n, w);
    })(fn.body);
    (function w(n) { if (ts.isFunctionDeclaration(n) && n.name && names.includes(n.name.text)) { found.add(n.name.text); scan(n); } else ts.forEachChild(n, w); })(sf);
    assert.deepEqual([...found].sort(), names.slice().sort(), file);
    return out;
  };
  const all = Object.entries(READERS).flatMap(([f, names]) => check(f, fs.readFileSync(at(f), 'utf8'), names));
  assert.deepEqual(all, []);
  // (the guard sees a new one, and takes one that speaks or says why)
  const g = (body) => check('x.js', 'function stl() { for (const e of a) { ' + body + ' } }', ['stl']).length;
  assert.deepEqual([g('if (!e.b) continue;'), g('if (!e.b) return null;'), g('a.filter((x) => x.b);'), g('if (!e.b) { say.bad(N); continue; }'), g('if (!e.b) continue; // quiet: a comment of the file'), g('push(e); continue;')], [1, 1, 1, 0, 0, 0]);
});
