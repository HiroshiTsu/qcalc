'use strict';
/* QCalc 2.0.0 (group 4) — CAD drawings and models: a file of a drawing (DXF, SVG) drawn with its layers, which can be turned off and on,
 * in the units of the file ($INSUNITS, or the size of the SVG), moved and zoomed with the fingers. Read by app.js when the tool opens
 * (loadCAD); the readers are in cadp.js, run in a Web Worker so that a big file does not stop the screen. */
(function () {
  let A = null; // the parts of app.js (cadApi)
  const T = (id, en, ja) => A.tr(id, en, ja), TF = (id, en, ja, ...a) => A.trf(id, en, ja, ...a); // ((2.2.0, D-060【１】) the sentence's ID first
  // ((2.0.0, group 6) a word whose translation depends on where it is used: the edge of a model is not the edge of a graph
  // (Indonesian "Sisi" was both Face and Edge, Italian "Arco" is the edge of a graph). "Edge (CAD)" is looked up first, then "Edge".)
  // ((2.2.0, D-060【１】) "<ID> (CAD)" first, then the ID)
  const TC = (ctx, id, en, ja) => A.tr(id + ' (' + ctx + ')', en, ja);
  const el = (...a) => A.el(...a);
  const NS = 'http://www.w3.org/2000/svg';
  const fin = (x) => typeof x === 'number' && isFinite(x);
  const MAXB = 64 * 1024 * 1024;
  const MM = { mm: 1, cm: 10, m: 1000, km: 1e6, in: 25.4, ft: 304.8, yd: 914.4, mi: 1609344, µm: 1e-3, nm: 1e-6, dm: 100, mil: 0.0254, µin: 2.54e-5, Å: 1e-7 };
  const UNIT_CHOICES = ['mm', 'cm', 'm', 'in', 'ft'];
  // ((2.0.0, the review of 12-07, 2) a STEP or IGES is measured in the unit of its file (doc.base); another unit chosen converts what is
  // shown (CUR.k: the length of the file's unit in the unit shown). STL, OBJ, PLY and drawings say no units: their unit is a name only
  const CUR = { k: 1 };
  const unitK = (doc) => (doc && doc.brep && doc.base && doc.unit !== doc.base && MM[doc.base] && MM[doc.unit] ? MM[doc.base] / MM[doc.unit] : 1);
  const S = { doc: null, view: null, p: null, model: null };

  // ------------------------------------------------------------ reading: in a worker made from the source of CADP (cadp.js)
  // A job (the same in the worker and on the page): read a file (a mesh is made ready there, and kept there with H.held for its cuts,
  // so that a million triangles are not sent back and forth), or cut the mesh kept. Nothing here may use the names around it: its
  // source is put into the worker.
  function handle(C, H, m) {
    if (m.op === 'read') {
      const r = C.read(m.name, m.bytes);
      if (r.kind !== '3d') { H.held = null; return r; }
      const p = C.prep3d(r, m.target, m.lo);
      H.held = { W: p.W };
      delete p.W;
      return p;
    }
    // ((2.1.0, feature/filament-viewer; PoC-6) the whole mesh kept, in the screen's form (11 numbers a vertex), for the realistic view
    if (m.op === 'full') {
      if (!H.held) { const x = new Error('nohold'); x.code = 'nohold'; throw x; }
      const W = H.held.W;
      return C.display({ verts: W.verts, idx: W.idx, m: W.m });
    }
    if (m.op === 'section') {
      if (!H.held) { const x = new Error('nohold'); x.code = 'nohold'; throw x; }
      const r = C.section(null, m.c, m.axis, H.held.W);
      return { area: r.area, per: r.per, open: r.open, loops: r.loops.length, axis: r.axis, c: r.c };
    }
    const x = new Error('op'); x.code = 'op'; throw x;
  }
  let worker = null, wseq = 0;
  const wjobs = new Map(), pageH = {};
  function getWorker() {
    if (worker !== null) return worker;
    try {
      const src = window.CADP.toString() + '\n' + handle.toString() + '\nconst C = CADP(), H = {};\nonmessage = (e) => { const m = e.data; try { const r = handle(C, H, m); const tr = r && r.disp ? [r.disp.v.buffer, r.disp.t.buffer].concat(r.dispLo ? [r.dispLo.v.buffer, r.dispLo.t.buffer] : []) : []; postMessage({ id: m.id, ok: true, r }, tr); } catch (x) { postMessage({ id: m.id, ok: false, code: x.code || "broken", extra: x.extra, msg: String(x.message || x) }); } };';
      worker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      worker.onmessage = (e) => { const j = wjobs.get(e.data.id); if (!j) return; wjobs.delete(e.data.id); clearTimeout(j.timer); if (e.data.ok) j.res(e.data.r); else { const x = new Error(e.data.code); x.code = e.data.code; x.extra = e.data.extra; j.rej(x); } };
      // (a worker that cannot start or breaks: its jobs, and the next ones, on the page)
      worker.onerror = () => { worker = false; for (const [, j] of wjobs) { clearTimeout(j.timer); j.page(); } wjobs.clear(); };
    } catch (e) { worker = false; }
    return worker;
  }
  // a job for the reader: in the worker (with a time limit: the worker is stopped and made again, and what it kept is gone), or on the page
  function job(msg, transfer, ms) {
    const w = getWorker();
    if (!w) return new Promise((res, rej) => setTimeout(() => { try { res(handle(window.CADP(), pageH, msg)); } catch (x) { rej(x); } }, 30));
    return new Promise((res, rej) => {
      const id = ++wseq;
      const timer = setTimeout(() => { wjobs.delete(id); try { worker.terminate(); } catch (e) { /* gone */ } worker = null; const x = new Error('timeout'); x.code = 'timeout'; rej(x); }, ms || 60000);
      wjobs.set(id, { res, rej, timer, page: () => setTimeout(() => { try { res(handle(window.CADP(), pageH, msg)); } catch (x) { rej(x); } }, 30) });
      w.postMessage(Object.assign({ id }, msg), transfer || []);
    });
  }

  // ((2.1.0, feature/filament-viewer; PoC-6) the whole mesh of the file, from the reader that keeps it (its triangles as the file has them,
  // the normals as the screen's); the mesh of the screen when it is already the whole one, or when the whole one is not kept (simplified)
  async function fullMesh() {
    const doc = S.doc;
    if (!doc || !doc.disp) return null;
    if (!doc.simplified) return { v: doc.disp.v, t: doc.disp.t, simplified: false };
    try {
      // (STEP and IGES: their triangles are on the page; STL, OBJ and PLY: kept by the reader's worker for this file)
      if (doc.pos) { const C = window.CADP(), W = C.weld(doc.pos), r = C.display({ verts: W.verts, idx: W.idx, m: W.m }); return { v: r.v, t: r.t, simplified: false }; }
      const r = await job({ op: 'full' }, [], 120000);
      return { v: r.v, t: r.t, simplified: false };
    } catch (x) {
      return { v: doc.disp.v, t: doc.disp.t, simplified: true };
    }
  }

  // ------------------------------------------------------------ STEP and IGES (item 32): read with occt-import-js (Open CASCADE Technology,
  // GNU LGPL 2.1), loaded only when such a file is opened: its two files as they are published (occt/occt-import-js.js and its .wasm),
  // taken from the app's files by the phone (the page cannot fetch them there) or by the browser, and run in a worker of their own with the
  // readers of cadp.js (on the page when a worker cannot be made)
  let occtFiles = null, occtWorker = null, oseq = 0;
  const ojobs = new Map();
  async function occtGet() {
    if (occtFiles) return occtFiles;
    let js, wasm;
    const N = window.QalcNative;
    if (N && N.occtPart && N.occtSize) {
      const take = async (which) => {
        const size = Number(N.occtSize(which));
        if (!(size > 0)) { const x = new Error('occt-load'); x.code = 'occt-load'; throw x; }
        const out = new Uint8Array(size);
        let at = 0;
        for (let k = 0; at < size; k++) {
          await new Promise((r) => setTimeout(r, 0));
          const bin = atob(String(N.occtPart(which, k) || ''));
          if (!bin || at + bin.length > size) break;
          for (let i = 0; i < bin.length; i++) out[at + i] = bin.charCodeAt(i);
          at += bin.length;
        }
        if (at !== size) { const x = new Error('occt-load'); x.code = 'occt-load'; throw x; }
        return out;
      };
      try { js = new TextDecoder().decode(await take('js')); wasm = (await take('wasm')).buffer; } finally { try { N.occtDone(); } catch (e) { /* gone */ } }
    } else {
      const get = async (u, how) => { const r = await fetch(u); if (!r.ok) { const x = new Error('occt-load'); x.code = 'occt-load'; throw x; } return r[how](); };
      js = await get('occt/occt-import-js.js', 'text'); wasm = await get('occt/occt-import-js.wasm', 'arrayBuffer');
    }
    occtFiles = { js, wasm };
    return occtFiles;
  }
  // the job of the worker of OCCT (and on the page): the file read into triangles for each face, then made ready as a mesh with its faces
  function occtHandle(occt, C, m) {
    // ((2.0.0, the review of 12-07, 2) read in the unit of the file (inches stay inches; mm when it says none that is known)
    const said = C.fileUnit(m.format, m.bytes), unit = said || 'mm';
    const params = { linearUnit: { in: 'inch', ft: 'foot', mm: 'millimeter', cm: 'centimeter', m: 'meter' }[unit], linearDeflectionType: 'bounding_box_ratio', linearDeflection: C.OCCT_DEFL, angularDeflection: 0.25 };
    let r;
    try { r = m.format === 'iges' ? occt.ReadIgesFile(m.bytes, params) : occt.ReadStepFile(m.bytes, params); } catch (e) { r = null; }
    if (!r || !r.success) { const x = new Error('step-broken'); x.code = 'step-broken'; throw x; }
    return C.fromOcct(r, m.format, m.target, m.lo, said, m.bytes);
  }
  function occtRun(msg) {
    return occtGet().then((files) => new Promise((res, rej) => {
      const onPage = () => {
        // (the script of OCCT on the page: its factory occtimportjs, with the wasm given)
        const go = () => window.occtimportjs({ wasmBinary: files.wasm.slice(0), print: () => {}, printErr: () => {} }).then((occt) => { try { res(occtHandle(occt, window.CADP(), msg)); } catch (x) { rej(x); } }, () => { const x = new Error('occt-load'); x.code = 'occt-load'; rej(x); });
        if (window.occtimportjs) { go(); return; }
        const sc = document.createElement('script');
        sc.textContent = files.js; document.head.append(sc);
        if (window.occtimportjs) go(); else { const x = new Error('occt-load'); x.code = 'occt-load'; rej(x); }
      };
      if (occtWorker === false) { onPage(); return; }
      try {
        if (!occtWorker) {
          const src = files.js + '\n' + window.CADP.toString() + '\n' + occtHandle.toString() + '\nlet occtP = null;\nonmessage = (e) => { const m = e.data; if (!occtP) occtP = occtimportjs({ wasmBinary: m.wasm, print: () => {}, printErr: () => {} }); occtP.then((occt) => { try { const r = occtHandle(occt, CADP(), m); const tr = [r.disp.v.buffer, r.disp.t.buffer, r.pos.buffer, r.faceOf.buffer].concat(r.dispLo ? [r.dispLo.v.buffer, r.dispLo.t.buffer] : []); postMessage({ id: m.id, ok: true, r }, tr); } catch (x) { postMessage({ id: m.id, ok: false, code: x.code || "step-broken" }); } }, () => postMessage({ id: m.id, ok: false, code: "occt-load" })); };';
          occtWorker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
          occtWorker.onmessage = (e) => { const j = ojobs.get(e.data.id); if (!j) return; ojobs.delete(e.data.id); clearTimeout(j.timer); if (e.data.ok) j.res(e.data.r); else { const x = new Error(e.data.code); x.code = e.data.code; j.rej(x); } };
          // (a worker that cannot start: the page does it)
          occtWorker.onerror = () => { occtWorker = false; for (const [, j] of ojobs) { clearTimeout(j.timer); j.page(); } ojobs.clear(); };
        }
        const id = ++oseq;
        const timer = setTimeout(() => { ojobs.delete(id); try { occtWorker.terminate(); } catch (e) { /* gone */ } occtWorker = null; const x = new Error('timeout'); x.code = 'timeout'; rej(x); }, 180000);
        ojobs.set(id, { res, rej, timer, page: onPage });
        occtWorker.postMessage(Object.assign({ id, wasm: files.wasm.slice(0) }, msg));
      } catch (e) { occtWorker = false; onPage(); }
    }));
  }

  // ------------------------------------------------------------ SVG (on the page: DOMParser, nothing of it put into the page)
  // a transform attribute → [a, b, c, d, e, f]
  // ((2.2.1, SV-5) the numbers of a list, also with no space before a sign or a second point, as programs that make files small write them
  // (translate(10-5), points="0,0 10-5"): until then these were not read)
  const nums = (t) => (String(t || '').match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []).map(Number);
  function parseTransform(s) {
    let M = [1, 0, 0, 1, 0, 0];
    const mul = (P, Q) => [P[0] * Q[0] + P[2] * Q[1], P[1] * Q[0] + P[3] * Q[1], P[0] * Q[2] + P[2] * Q[3], P[1] * Q[2] + P[3] * Q[3], P[0] * Q[4] + P[2] * Q[5] + P[4], P[1] * Q[4] + P[3] * Q[5] + P[5]];
    const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
    let m;
    while ((m = re.exec(s || ''))) {
      const a = nums(m[2]);
      let Q = [1, 0, 0, 1, 0, 0];
      if (m[1] === 'matrix' && a.length === 6) Q = a;
      else if (m[1] === 'translate') Q = [1, 0, 0, 1, a[0] || 0, a[1] || 0];
      else if (m[1] === 'scale') Q = [a[0], 0, 0, a.length > 1 ? a[1] : a[0], 0, 0];
      else if (m[1] === 'rotate') { const t = (a[0] || 0) * Math.PI / 180, c = Math.cos(t), sn = Math.sin(t); Q = [c, sn, -sn, c, 0, 0]; if (a.length === 3) Q = mul(mul([1, 0, 0, 1, a[1], a[2]], Q), [1, 0, 0, 1, -a[1], -a[2]]); }
      else if (m[1] === 'skewX') Q = [1, 0, Math.tan((a[0] || 0) * Math.PI / 180), 1, 0, 0];
      else if (m[1] === 'skewY') Q = [1, Math.tan((a[0] || 0) * Math.PI / 180), 0, 1, 0, 0];
      if (Q.every(fin)) M = mul(M, Q);
    }
    return M;
  }
  const mulM = (P, Q) => [P[0] * Q[0] + P[2] * Q[1], P[1] * Q[0] + P[3] * Q[1], P[0] * Q[2] + P[2] * Q[3], P[1] * Q[2] + P[3] * Q[3], P[0] * Q[4] + P[2] * Q[5] + P[4], P[1] * Q[4] + P[3] * Q[5] + P[5]];
  const apM = (M, p) => [M[0] * p[0] + M[2] * p[1] + M[4], M[1] * p[0] + M[3] * p[1] + M[5]];
  // the commands of a path → subpaths of points (curves made into short lines)
  function pathPts(d) {
    // ((2.2.1, SV-1) the 4th and the 5th value of an arc are one character each, 0 or 1, and may have nothing after them (a5 5 0 0110 0):
    // written apart first. Until then such an arc, and the rest of its path, was not drawn
    const tok = String(d || '').replace(/[aA][^a-df-zA-DF-Z]*/g, (t) => {
      const N = /[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/y, gap = /[\s,]*/y, flag = /[01]/y;
      let out = t[0], at = 1;
      for (let k = 0; at < t.length; k++) {
        gap.lastIndex = at; at += gap.exec(t)[0].length;
        const R = k % 7 === 3 || k % 7 === 4 ? flag : N;
        R.lastIndex = at;
        const m = R.exec(t);
        if (!m) return out + ' ' + t.slice(at);
        out += ' ' + m[0]; at += m[0].length;
      }
      return out + ' ';
    }).match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || [];
    const out = [];
    let i = 0, cmd = '', cur = [0, 0], start = [0, 0], sub = null, lastC = null, lastQ = null;
    const num = () => Number(tok[i++]);
    // ((2.2.1, SV-12) 1e-1 is a number: its e made it a command until then, and the rest of the path went elsewhere)
    const isCmd = (t) => /^[a-zA-Z]/.test(t), isNum = () => i < tok.length && !isCmd(tok[i]);
    const add = (p) => { if (!sub) { sub = { pts: [cur.slice()], closed: false, runs: [] }; out.push(sub); } sub.pts.push(p); cur = p; };
    // (each curve is a smooth piece: its points are evenly along its parameter, a multiple of 8 of them; NG-503)
    const smooth = (n) => { if (!sub) { sub = { pts: [cur.slice()], closed: false, runs: [] }; out.push(sub); } sub.runs.push([sub.pts.length - 1, sub.pts.length - 1 + n]); };
    const cubic = (p0, p1, p2, p3) => { const n = 16; smooth(n); for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; add([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } };
    const quad = (p0, p1, p2) => { const n = 16; smooth(n); for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; add([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]); } };
    const arc = (p0, rx, ry, phi, fa, fs, p1) => {
      // (the endpoint form turned into the centre form, SVG 1.1 F.6.5)
      rx = Math.abs(rx); ry = Math.abs(ry);
      if (!rx || !ry) { add(p1); return; } // quiet: a straight line, drawn
      const c = Math.cos(phi), s = Math.sin(phi), dx = (p0[0] - p1[0]) / 2, dy = (p0[1] - p1[1]) / 2, x1 = c * dx + s * dy, y1 = -s * dx + c * dy;
      const L = x1 * x1 / (rx * rx) + y1 * y1 / (ry * ry);
      if (L > 1) { rx *= Math.sqrt(L); ry *= Math.sqrt(L); }
      const num2 = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1, den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
      const co = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num2 / den)), cx1 = co * rx * y1 / ry, cy1 = -co * ry * x1 / rx;
      const cx = c * cx1 - s * cy1 + (p0[0] + p1[0]) / 2, cy = s * cx1 + c * cy1 + (p0[1] + p1[1]) / 2;
      const ang = (ux, uy, vx, vy) => { const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy); return a; };
      const t1 = ang(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry);
      let dt = ang((x1 - cx1) / rx, (y1 - cy1) / ry, (-x1 - cx1) / rx, (-y1 - cy1) / ry);
      if (!fs && dt > 0) dt -= 2 * Math.PI; else if (fs && dt < 0) dt += 2 * Math.PI;
      const n = 8 * Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 4))); smooth(n);
      for (let k = 1; k <= n; k++) { const t = t1 + dt * k / n; add([cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c]); }
    };
    let guard = 0, lost = (tok[0] && !/[mM]/.test(tok[0]) ? 1 : 0) + (/[^\s,\d.a-zA-Z+-]/.test(String(d || '')) ? 1 : 0);
    while (i < tok.length && guard++ < 2e6) {
      if (isCmd(tok[i])) cmd = tok[i++];
      const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
      const P = (x, y) => (rel ? [cur[0] + x, cur[1] + y] : [x, y]);
      if (C === 'M') { const p = P(num(), num()); sub = { pts: [p], closed: false, runs: [] }; out.push(sub); cur = p; start = p; cmd = rel ? 'l' : 'L'; lastC = lastQ = null; continue; } // quiet: read
      if (C === 'Z') { if (sub) { sub.closed = true; } cur = start; sub = null; lastC = lastQ = null; continue; } // quiet: read
      if (!isNum() || !/^[LHVCSQTA]$/.test(C)) { lost++; i++; continue; } // quiet: counted (lost), said by the reader
      if (C === 'L') { add(P(num(), num())); lastC = lastQ = null; }
      else if (C === 'H') { const x = num(); add([rel ? cur[0] + x : x, cur[1]]); lastC = lastQ = null; }
      else if (C === 'V') { const y = num(); add([cur[0], rel ? cur[1] + y : y]); lastC = lastQ = null; }
      else if (C === 'C') { const p0 = cur, p1 = P(num(), num()), p2 = P(num(), num()), p3 = P(num(), num()); cubic(p0, p1, p2, p3); lastC = p2; lastQ = null; }
      else if (C === 'S') { const p0 = cur, p1 = lastC ? [2 * p0[0] - lastC[0], 2 * p0[1] - lastC[1]] : p0, p2 = P(num(), num()), p3 = P(num(), num()); cubic(p0, p1, p2, p3); lastC = p2; lastQ = null; }
      else if (C === 'Q') { const p0 = cur, p1 = P(num(), num()), p2 = P(num(), num()); quad(p0, p1, p2); lastQ = p1; lastC = null; }
      else if (C === 'T') { const p0 = cur, p1 = lastQ ? [2 * p0[0] - lastQ[0], 2 * p0[1] - lastQ[1]] : p0, p2 = P(num(), num()); quad(p0, p1, p2); lastQ = p1; lastC = null; }
      else if (C === 'A') { const rx = num(), ry = num(), phi = num() * Math.PI / 180, fa = num(), fs = num(), p1 = P(num(), num()); arc(cur, rx, ry, phi, !!fa, !!fs, p1); lastC = lastQ = null; }
    }
    // (lost: what is no command or number, and the subpaths with a number less; a point alone is nothing to draw)
    const good = out.filter((s) => s.pts.every((p) => fin(p[0]) && fin(p[1]))); // quiet: counted (lost), said by the reader
    lost += out.length - good.length;
    return Object.assign(good.filter((s) => s.pts.length > 1), { lost }); // quiet: a point alone is nothing to draw
  }
  const LEN = { mm: 1, cm: 10, in: 25.4, pt: 25.4 / 72, pc: 25.4 / 6, px: 25.4 / 96, '': 25.4 / 96 };
  // ((2.2.1, fix/svg-nested-221) what a <style> of the drawing says of each element: the browser reads the rules (in a document of its own that is
  // never shown, so nothing of the drawing reaches the page and nothing is fetched), and the rule of the greatest weight, then the last, is
  // the one kept. Until then a <style> was not read: what its classes hide was drawn, and their colours and sizes were not there)
  // → (element, property) → { v, imp } or undefined
  function svgRules(doc) {
    const css = Array.from(doc.getElementsByTagNameNS('*', 'style')).filter((s) => !/^\s*print\s*$/i.test(s.getAttribute('media') || '')).map((s) => s.textContent).join('\n');
    const by = new Map(); // cache-ok: the rules of one drawing, dropped with the reading of it
    if (!css.trim()) return () => undefined;
    const own = document.implementation.createHTMLDocument(''), st = own.createElement('style');
    st.textContent = css; own.head.append(st);
    // (ids, then classes, attributes and :states, then elements)
    const weight = (sel) => { const t = sel.replace(/\[[^\]]*\]/g, '.x').replace(/::[\w-]+/g, ' x').replace(/:(not|is)\(/g, ' ').replace(/:[\w-]+(\([^)]*\))?/g, '.x'); const n = (re) => (t.match(re) || []).length; return n(/#[\w-]+/g) * 1e6 + n(/\.[\w-]+/g) * 1e3 + n(/(^|[\s>+~(])[a-zA-Z][\w-]*/g); };
    let order = 0;
    const read = (rules) => {
      for (const R of Array.from(rules)) {
        if (R.selectorText && R.style) {
          order++;
          for (const sel of R.selectorText.split(/,(?![^(]*\))/)) {
            let on = [];
            try { on = doc.querySelectorAll(sel); } catch (x) { continue; }
            const w = weight(sel);
            for (const e of Array.from(on)) {
              let m = by.get(e);
              if (!m) { m = {}; by.set(e, m); }
              for (const k of Array.from(R.style)) { const imp = R.style.getPropertyPriority(k) === 'important', was = m[k]; if (!was || (imp !== was.imp ? imp : w >= was.w)) m[k] = { v: R.style.getPropertyValue(k).trim(), imp, w }; }
            }
          }
        } else if (R.cssRules && (!R.media || window.matchMedia(R.media.mediaText).matches)) read(R.cssRules);
      }
    };
    if (st.sheet) read(st.sheet.cssRules);
    return (e, k) => { const m = by.get(e); return m && m[k]; };
  }
  // a colour as #rrggbb, by its name too ('' when it is none: url(#…), currentColor), so that white is known on white (colOf)
  let paint = null;
  function svgColor(t) {
    if (!t || /^(none|inherit|currentcolor|context-|url|var)/i.test(t)) return '';
    paint = paint || el('canvas').getContext('2d');
    paint.fillStyle = '#000001'; paint.fillStyle = t;
    return paint.fillStyle === '#000001' ? '' : paint.fillStyle;
  }
  // a viewBox put into a box of w × h, as preserveAspectRatio says (kept in proportion and centred when it says nothing) → a matrix; null: not drawn
  function svgFit(vb, par, w, h) {
    if (vb.length !== 4 || !vb.every(fin)) return [1, 0, 0, 1, 0, 0];
    if (!(vb[2] > 0 && vb[3] > 0)) return null;
    let sx = w / vb[2], sy = h / vb[3];
    const m = /x(Min|Mid|Max)Y(Min|Mid|Max)/.exec(par || '') || [0, 'Mid', 'Mid'], at = { Min: 0, Mid: 0.5, Max: 1 };
    if (/^\s*none/.test(par || '')) return [sx, 0, 0, sy, -vb[0] * sx, -vb[1] * sy];
    sx = sy = /slice/.test(par || '') ? Math.max(sx, sy) : Math.min(sx, sy);
    return [sx, 0, 0, sy, (w - vb[2] * sx) * at[m[1]] - vb[0] * sx, (h - vb[3] * sy) * at[m[2]] - vb[1] * sy];
  }
  function readSvg(text) {
    if (text.length > 20 * 1024 * 1024) { const e = new Error('too-big'); e.code = 'too-big'; throw e; }
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml'), root = doc.documentElement;
    if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.getElementsByTagName('parsererror').length) { const e = new Error('svg-broken'); e.code = 'svg-broken'; throw e; }
    // the size of a user unit in mm: width and height with their units against the viewBox (no unit: CSS pixels, 1/96 in)
    // ((2.2.1, fix/svg-nested-221) height too: the smaller of the two scales, or as preserveAspectRatio says; until then the width alone)
    const boxOf = (e) => (e.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
    // (in mm, so that 100 mm over 100 units is 1 and not 1 less a rounding)
    const size = (t) => { const q = /^\s*\+?(\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?\s*(mm|cm|in|pt|pc|px)?\s*$/.exec(t || ''); return q ? parseFloat(t) * LEN[q[2] || ''] : 0; }; // num-ok: draw
    const vb = boxOf(root), hasBox = vb.length === 4 && vb.every(fin) && vb[2] > 0 && vb[3] > 0;
    let W = size(root.getAttribute('width')), H = size(root.getAttribute('height'));
    if (hasBox) { if (!W) W = H ? H * vb[2] / vb[3] : vb[2] * LEN.px; if (!H) H = W * vb[3] / vb[2]; }
    const fit = hasBox ? svgFit(vb, root.getAttribute('preserveAspectRatio'), W, H) : [LEN.px, 0, 0, LEN.px, 0, 0], mmPer = fit[0];
    // ((2.2.1, SV-4) with no viewBox a unit of the drawing is a CSS pixel, whatever the unit of width: until then width="100mm" made it 1 mm)
    const ents = [], layers = {};
    const layerOf = (n) => { if (!layers[n]) layers[n] = { name: n, color: '', on: true, n: 0 }; return layers[n]; };
    // (an !important rule, then style="", then the other rules, then the attribute)
    const rule = svgRules(doc);
    const cssOf = (e, k) => { const R = rule(e, k), st = (e.getAttribute('style') || '').split(';').map((x) => x.split(':')).filter((x) => x.length > 1 && x[0].trim() === k).pop(); /* quiet: the parts of style */ return R && R.imp ? R.v : st ? st.slice(1).join(':').replace(/\s*!\s*important\s*$/i, '').trim() : R ? R.v : null; };
    const styleOf = (e, k) => { const v = cssOf(e, k); return v === null ? e.getAttribute(k) : v; };
    // the sizes that a style may give too (width: 30px)
    const GEOM = /^(x|y|cx|cy|r|rx|ry|width|height)$/, FREE = /^(text|tspan|line|svg|use)$/; // (a browser takes no size of an <svg> inside from a style)
    let count = 0, stop = false;
    // y turned up (SVG goes down) and the units in mm
    const Mroot = mulM([1, 0, 0, -1, 0, 0], fit);
    // ((2.0.0, the review of 12-07 14:38, 3) what is not drawn is counted and said under the drawing, as for a DXF; <use>, <a> and
    // <switch> are drawn)
    const { newNotes, say, LIM } = window.CADP(), notes = newNotes(), MAXS = LIM.insertEnts;
    const push = (o) => { if (stop) return; if (count >= MAXS) { stop = true; notes.over = 1; return; } ents.push(o); count++; }; // quiet: over, said
    const IGNORED = /^(script|style|defs|symbol|clipPath|mask|pattern|marker|metadata|title|desc|linearGradient|radialGradient|filter|animate|animateMotion|animateTransform|set|view|cursor|font|font-face|color-profile)$/i;
    const XLINK = 'http://www.w3.org/1999/xlink';
    const byId = (id) => { try { return doc.querySelector('[id="' + id.replace(/["\\]/g, '\\$&') + '"]'); } catch (x) { return null; } }; // quiet: none, said by <use>
    // (I: what a group hands down to what is in it: color, hidden, the size and place of its texts (fs, anchor), and the box, vw × vh, that a % is of)
    function walk(node, M, layer, I, depth, chain) {
      if (depth > 40) { notes.deep++; return; } // quiet: deep, said
      for (const e of Array.from(node.children)) { if (stop) return; item(e, M, layer, I, depth, chain); } // quiet: over, said
    }
    // what is in an <svg> or a <symbol>, in its own box of w × h at the place of M
    function inBox(e, M, w, h, L, I, depth, chain) {
      if (!(w > 0 && h > 0)) return; // quiet: a box of no size hides what is in it, as in a browser
      const v2 = boxOf(e), F = svgFit(v2, e.getAttribute('preserveAspectRatio'), w, h), own = v2.length === 4 && v2.every(fin);
      if (F) walk(e, mulM(M, F), L, Object.assign({}, I, { vw: own ? v2[2] : w, vh: own ? v2[3] : h }), depth + 1, chain);
    }
    function item(e, M, layer, I0, depth, chain) {
      const tag = e.localName;
      if (IGNORED.test(tag) || e.namespaceURI !== root.namespaceURI) return; // quiet: not drawn by itself in a browser either
      if (tag === 'image' || tag === 'foreignObject') { say.skip(notes, tag); return; }
      if (styleOf(e, 'display') === 'none') return; // quiet: hidden by the drawing
      const MM2 = mulM(M, parseTransform(cssOf(e, 'transform') || e.getAttribute('transform')));
      const I = Object.assign({}, I0), seen = styleOf(e, 'visibility'), fsz0 = styleOf(e, 'font-size'), anch = styleOf(e, 'text-anchor');
      I.color = svgColor(styleOf(e, 'stroke')) || I.color;
      if (seen && seen !== 'inherit') I.hidden = seen !== 'visible';
      if (fsz0) { const k = /^\s*([\d.]+)\s*(em|%)\s*$/.exec(fsz0); I.fs = (k ? I.fs * parseFloat(k[1]) / (k[2] === '%' ? 100 : 1) : size(fsz0) / LEN.px) || I.fs; } // num-ok: draw
      if (anch && anch !== 'inherit') I.anchor = anch;
      // ((2.2.1, SV-3) a size with its unit (width="50mm") in units of the drawing (CSS pixels, 96 in an inch); until then it was read as 0 and the
      // shape was left out)
      // ((2.2.1, fix/svg-nested-221) and in %, of the box that it is in; from a style too)
      let unread = false; // (a size that is written and cannot be read: calc(…), 5vw)
      const n = (a, dflt = '') => {
        const t = String((GEOM.test(a) && !FREE.test(tag) ? styleOf(e, a) : (tag === 'text' ? (e.getAttribute(a) || '').trim().split(/[\s,]+/)[0] : e.getAttribute(a))) || dflt), q = /^\s*([-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?)\s*(mm|cm|in|pt|pc|px|%|r?em)?\s*$/.exec(t);
        if (!q) { if (t.trim() && !/^\s*(auto|none|inherit)\s*$/i.test(t)) unread = true; return 0; }
        const of = /^(x|x1|x2|cx|rx|width)$/.test(a) ? I0.vw : /^r$/.test(a) ? Math.sqrt((I0.vw * I0.vw + I0.vh * I0.vh) / 2) : I0.vh;
        const v = parseFloat(q[1]) * (q[2] === '%' ? of / 100 : /em$/.test(q[2]) ? (q[2] === 'em' ? I.fs : 16) : q[2] ? LEN[q[2]] / LEN.px : 1); // num-ok: draw
        return fin(v) ? v : 0;
      };
      let L = layer;
      if (tag === 'g' || tag === 'a') {
        if (tag === 'g' && depth === 0) L = e.getAttribute('inkscape:label') || e.getAttributeNS('http://www.inkscape.org/namespaces/inkscape', 'label') || e.getAttribute('id') || layer;
        walk(e, MM2, L, I, depth + 1, chain);
        return;
      }
      if (tag === 'svg') { inBox(e, mulM(MM2, [1, 0, 0, 1, n('x'), n('y')]), n('width', '100%'), n('height', '100%'), L, I, depth, chain); if (unread) say.bad(notes); return; }
      // (a <switch> shows its first child that can be shown)
      if (tag === 'switch') { const first = Array.from(e.children).find((c) => !/^(title|desc|metadata)$/i.test(c.localName)); if (first) item(first, MM2, L, I, depth + 1, chain); return; }
      if (tag === 'use') {
        const href = e.getAttribute('href') || e.getAttributeNS(XLINK, 'href') || e.getAttribute('xlink:href') || '';
        if (!href.startsWith('#')) { say.miss(notes, href || '?'); return; } // (a file outside is not read)
        const id = href.slice(1);
        if (chain.includes(id) || chain.length > 20) { notes.deep++; return; } // quiet: deep, said
        const ref = byId(id);
        if (!ref) { say.miss(notes, id); return; }
        const Mu = mulM(MM2, [1, 0, 0, 1, n('x'), n('y')]);
        // (a <symbol> and an <svg> fill the width and height of the <use>, else their own, else all of the box around)
        if (ref.localName === 'symbol' || ref.localName === 'svg') {
          if (styleOf(ref, 'display') === 'none') return; // quiet: hidden by the drawing
          const len = (a) => n(a, ref.getAttribute(a) || '100%'), at = ref.localName === 'svg' ? [1, 0, 0, 1, size(ref.getAttribute('x')) / LEN.px, size(ref.getAttribute('y')) / LEN.px] : [1, 0, 0, 1, 0, 0];
          inBox(ref, mulM(Mu, at), len('width'), len('height'), L, I, depth, chain.concat(id));
          if (unread) say.bad(notes);
        } else item(ref, Mu, L, I, depth + 1, chain.concat(id));
        return;
      }
      if (I.hidden) return; // quiet: hidden by the drawing
      const base = { layer: L, color: I.color, dim: null };
      const lay = layerOf(L);
      const polyOf = (pts, closed, runs = []) => { const q = pts.map((p) => apM(MM2, p)); if (q.length > 1) { push(Object.assign({ t: 'poly', pts: q, closed, curve: runs.length > 0, runs }, base)); lay.n++; } };
      const uniform = Math.abs(Math.hypot(MM2[0], MM2[1]) - Math.hypot(MM2[2], MM2[3])) < 1e-9 * Math.hypot(MM2[0], MM2[1]) && Math.abs(MM2[0] * MM2[2] + MM2[1] * MM2[3]) < 1e-12 * (MM2[0] * MM2[0] + MM2[1] * MM2[1] + 1);
      if (tag === 'line') { const a = [n('x1'), n('y1')], b = [n('x2'), n('y2')]; if (unread) say.bad(notes); else { push(Object.assign({ t: 'line', a: apM(MM2, a), b: apM(MM2, b) }, base)); lay.n++; } }
      else if (tag === 'rect') { const x = n('x'), y = n('y'), w = n('width'), h = n('height'); if (unread) say.bad(notes); else if (w > 0 && h > 0) {
        // ((2.2.1, SV-2) its corners round (rx, ry; one given stands for both, half the side at most); until then they were drawn sharp)
        const has = (k) => styleOf(e, k) !== null && styleOf(e, k) !== 'auto' && n(k) >= 0, rx = Math.min(has('rx') ? n('rx') : has('ry') ? n('ry') : 0, w / 2), ry = Math.min(has('ry') ? n('ry') : has('rx') ? n('rx') : 0, h / 2);
        if (rx > 0 && ry > 0) { const A = `a${rx} ${ry} 0 0 1 `; const R = pathPts(`M${x + rx} ${y}h${w - 2 * rx}${A}${rx} ${ry}v${h - 2 * ry}${A}${-rx} ${ry}h${2 * rx - w}${A}${-rx} ${-ry}v${2 * ry - h}${A}${rx} ${-ry}z`)[0]; polyOf(R.pts.slice(0, -1), true, R.runs);
          // (its corners as arcs of a circle, measured exactly and found by a tap, when they are: from and to are their places among the points)
          const o = ents[ents.length - 1], sg = MM2[0] * MM2[3] - MM2[1] * MM2[2] < 0 ? -1 : 1;
          if (rx === ry && uniform && !stop && o && o.pts && R.runs.length === 4) o.arcs = [[x + w - rx, y + ry], [x + w - rx, y + h - ry], [x + rx, y + h - ry], [x + rx, y + ry]].map((c, k) => ({ c: apM(MM2, c), r: rx * Math.hypot(MM2[0], MM2[1]), th: sg * Math.PI / 2, from: R.runs[k][0], to: R.runs[k][1] }));
        }
        else polyOf([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);
      } }
      else if (tag === 'circle' || tag === 'ellipse') {
        const cx = n('cx'), cy = n('cy'), rx = tag === 'circle' ? n('r') : n('rx'), ry = tag === 'circle' ? n('r') : n('ry');
        if (unread) { say.bad(notes); return; }
        if (!(rx > 0 && ry > 0)) return; // quiet: r="0" hides it, as in a browser
        if (rx === ry && uniform) { push(Object.assign({ t: 'circle', c: apM(MM2, [cx, cy]), r: rx * Math.hypot(MM2[0], MM2[1]) }, base)); lay.n++; }
        else {
          const pts = []; for (let k = 0; k < 96; k++) { const t = 2 * Math.PI * k / 96; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); }
          const was = ents.length;
          polyOf(pts, true, [[0, 96]]);
          // (its sizes for measuring, when not stretched one way more than the other)
          if (uniform && ents.length > was) { const s = Math.hypot(MM2[0], MM2[1]); ents[ents.length - 1].ellipse = { a: rx * s, b: ry * s, c: apM(MM2, [cx, cy]) }; }
        }
      } else if (tag === 'polyline' || tag === 'polygon') {
        const a = nums(e.getAttribute('points')), pts = [];
        for (let k = 0; k + 1 < a.length; k += 2) if (fin(a[k]) && fin(a[k + 1])) pts.push([a[k], a[k + 1]]);
        if (a.length % 2 || (pts.length < 2 && a.length)) say.bad(notes);
        polyOf(pts, tag === 'polygon');
      } else if (tag === 'path') { const d = e.getAttribute('d'), sub = pathPts(d === 'none' ? '' : d); if (sub.lost) say.bad(notes); for (const sp of sub) polyOf(sp.pts, sp.closed, sp.runs); }
      else if (tag === 'text') {
        const s = (e.textContent || '').trim();
        if (!s) return; // quiet: an empty text
        push(Object.assign({ t: 'text', p: apM(MM2, [n('x'), n('y')]), h: I.fs * 0.72 * Math.hypot(MM2[2], MM2[3]), rot: Math.atan2(-MM2[1], MM2[0]) * -1, s: s.slice(0, 500), hal: I.anchor === 'middle' ? 1 : I.anchor === 'end' ? 2 : 0 }, base));
        lay.n++;
      } else say.skip(notes, tag);
    }
    walk(root, Mroot, 'SVG', { color: svgColor(styleOf(root, 'stroke')), hidden: false, fs: size(styleOf(root, 'font-size')) / LEN.px || 16, anchor: styleOf(root, 'text-anchor') || '', vw: hasBox ? vb[2] : W / LEN.px || 300, vh: hasBox ? vb[3] : H / LEN.px || 150 }, 0, []);
    if (!ents.length) { const x = new Error('no-shapes'); x.code = 'no-shapes'; x.extra = notes; throw x; }
    return { kind: '2d', format: 'SVG', ents, layers: Object.values(layers).filter((L) => L.n > 0) /* quiet: layers with nothing on them */, unit: 'mm', unitCode: 4, svgScale: mmPer, notes };
  }

  // ------------------------------------------------------------ the size of what is drawn
  function bbox(ents, on) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const P = (p) => { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; };
    for (const e of ents) {
      if (on && !on(e)) continue;
      if (e.t === 'line') { P(e.a); P(e.b); }
      else if (e.t === 'point') P(e.p);
      else if (e.t === 'circle') { P([e.c[0] - e.r, e.c[1] - e.r]); P([e.c[0] + e.r, e.c[1] + e.r]); }
      else if (e.t === 'arc') { P([e.c[0] + e.r * Math.cos(e.a0), e.c[1] + e.r * Math.sin(e.a0)]); P([e.c[0] + e.r * Math.cos(e.a1), e.c[1] + e.r * Math.sin(e.a1)]); for (let k = Math.ceil(e.a0 / (Math.PI / 2)); k * Math.PI / 2 <= e.a1; k++) P([e.c[0] + e.r * Math.cos(k * Math.PI / 2), e.c[1] + e.r * Math.sin(k * Math.PI / 2)]); }
      else if (e.t === 'poly') {
        for (const p of e.pts) P(p);
        // ((2.3.2, CB-1) the outermost place of a curve is mostly between two of its points: a drawing 50.738 wide was said to be 50.728. An arc by its center and radius, any other smooth
        // piece where the parabola through three points in a row turns nearest the middle one (or before the first, after the last))
        const n = e.pts.length, whole = new Set();
        for (const a of e.arcs || []) {
          if (typeof a.th !== 'number' || !a.c) continue;
          whole.add(a.from % n);
          const q = e.pts[a.from % n], t0 = Math.atan2(q[1] - a.c[1], q[0] - a.c[0]), lo = Math.min(t0, t0 + a.th), hi = Math.max(t0, t0 + a.th);
          for (let k = Math.ceil(lo / (Math.PI / 2)); k * Math.PI / 2 <= hi; k++) P([a.c[0] + a.r * [1, 0, -1, 0][(k % 4 + 4) % 4], a.c[1] + a.r * [0, 1, 0, -1][(k % 4 + 4) % 4]]);
        }
        for (const [from, to] of e.runs || []) if (!whole.has(from % n)) for (let k = from + 1; k < to; k++) for (const i of [0, 1]) {
          const at = (q) => e.pts[q % n][i], c2 = at(k - 1) - 2 * at(k) + at(k + 1), t0 = c2 ? (at(k - 1) - at(k + 1)) / (2 * c2) : 9;
          if (!(t0 > (k === from + 1 ? -1 : -0.6) && t0 < (k === to - 1 ? 1 : 0.6))) continue;
          // (then the curve of the fourth degree through the five points around it, its top by Newton's method)
          const m = Math.max(from + 2, Math.min(to - 2, k)), [a, b, c, d, f] = [-2, -1, 0, 1, 2].map((q) => at(m + q)), d1 = (a - 8 * b + 8 * d - f) / 12, d2 = (-a + 16 * b - 30 * c + 16 * d - f) / 12, d3 = (-a + 2 * b - 2 * d + f) / 2, d4 = a - 4 * b + 6 * c - 4 * d + f;
          let t = k - m + t0; for (let q = 0; q < 4; q++) { const g = d2 + d3 * t + d4 * t * t / 2; if (g) t -= (d1 + d2 * t + d3 * t * t / 2 + d4 * t * t * t / 6) / g; }
          if (Math.abs(t - (k - m)) > 1) continue;
          const v = c + d1 * t + d2 * t * t / 2 + d3 * t * t * t / 6 + d4 * t * t * t * t / 24;
          if (i) { if (v < y0) y0 = v; if (v > y1) y1 = v; } else { if (v < x0) x0 = v; if (v > x1) x1 = v; }
        }
      }
      else if (e.t === 'text') P(e.p);
    }
    return x0 <= x1 ? [x0, x1, y0, y1] : null;
  }

  // ------------------------------------------------------------ the 2D view: a canvas moved and zoomed with the fingers
  function view2d(doc) {
    const cv = el('canvas', { class: 'cad-cv', role: 'img', 'aria-label': T('t.the-drawing.a4f9df', 'The drawing', '図面') });
    const wrap = el('div', { class: 'cad-wrap' }, cv);
    const V = { cv, wrap, k: 1, ox: 0, oy: 0, marks: [], onTap: null };
    const layerOn = (e) => { const L = doc.layerMap[e.layer]; return !L || L.on; };
    V.fit = () => {
      const b = bbox(doc.ents, layerOn) || bbox(doc.ents) || [0, 1, 0, 1], W = wrap.clientWidth || 320, H = wrap.clientHeight || 300;
      const w = Math.max(b[1] - b[0], 1e-9), h = Math.max(b[3] - b[2], 1e-9);
      V.k = Math.min((W - 24) / w, (H - 24) / h);
      V.ox = W / 2 - (b[0] + b[1]) / 2 * V.k; V.oy = H / 2 + (b[2] + b[3]) / 2 * V.k;
      V.fitted = [V.k, V.ox, V.oy].join();
      V.draw();
    };
    V.toScreen = (p) => [V.ox + p[0] * V.k, V.oy - p[1] * V.k];
    V.toWorld = (x, y) => [(x - V.ox) / V.k, (V.oy - y) / V.k];
    V.draw = () => {
      const W = wrap.clientWidth || 320, H = wrap.clientHeight || 300, dpr = window.devicePixelRatio || 1;
      // ((2.2.2, NG-846) the phone turned: all of the drawing again, or, moved or made larger by hand, what was in the middle there still; it was stretched to the new box)
      window.QC.ui.onSize(wrap, () => { if (V.fitted === [V.k, V.ox, V.oy].join()) { V.fit(); return; } V.ox += ((wrap.clientWidth || W) - W) / 2; V.oy += ((wrap.clientHeight || H) - H) / 2; V.draw(); });
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      const g = cv.getContext('2d'), cs = getComputedStyle(document.documentElement);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = cs.getPropertyValue('--plot-bg').trim() || '#fff'; g.fillRect(0, 0, W, H);
      const fg = cs.getPropertyValue('--text').trim() || '#222', dark = document.documentElement.classList.contains('dark');
      // (a colour too close to the background, white on white or yellow on white, drawn in the colour of the text)
      const colOf = (e) => { const L = doc.layerMap[e.layer]; let c = e.color || (L && L.color) || ''; if (!c || (!dark && /^#(f{3}|f{6}|ff0|ffff00)$/i.test(c)) || (dark && /^#(0{3}|0{6})$/i.test(c))) c = fg; return c; };
      g.lineWidth = 1.2; g.lineCap = 'round'; g.lineJoin = 'round';
      const X = (p) => V.ox + p[0] * V.k, Y = (p) => V.oy - p[1] * V.k;
      let last = '', drawn = 0;
      for (const e of doc.ents) {
        if (!layerOn(e)) continue;
        drawn++;
        const c = colOf(e);
        if (c !== last) { g.strokeStyle = c; g.fillStyle = c; last = c; }
        if (e.t === 'line') { g.beginPath(); g.moveTo(X(e.a), Y(e.a)); g.lineTo(X(e.b), Y(e.b)); g.stroke(); }
        else if (e.t === 'circle') { g.beginPath(); g.arc(X(e.c), Y(e.c), Math.max(0.5, e.r * V.k), 0, 2 * Math.PI); g.stroke(); }
        else if (e.t === 'arc') { g.beginPath(); g.arc(X(e.c), Y(e.c), Math.max(0.5, e.r * V.k), -e.a0, -e.a1, true); g.stroke(); }
        else if (e.t === 'poly') { g.beginPath(); e.pts.forEach((p, i) => (i ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p)))); if (e.closed) g.closePath(); g.stroke(); }
        else if (e.t === 'point') { g.fillRect(X(e.p) - 1.5, Y(e.p) - 1.5, 3, 3); }
        else if (e.t === 'text') {
          const px = e.h * V.k;
          if (px < 3) continue;
          g.save(); g.translate(X(e.p), Y(e.p)); g.rotate(-e.rot); g.font = Math.min(400, px * 1.35).toFixed(1) + 'px sans-serif'; g.textAlign = ['left', 'center', 'right'][e.hal] || 'left'; g.textBaseline = 'alphabetic';
          e.s.split('\n').forEach((ln, i) => g.fillText(ln, 0, i * px * 1.6));
          g.restore();
        }
      }
      V.drawn = drawn;
      if (V.paintMarks) V.paintMarks(g, X, Y);
    };
    // the fingers: one drags, two pinch (about the point between them); a tap is a tap (for measuring, item 30); the wheel zooms
    const pts = new Map();
    let moved = 0, pinch = null, lastTap = 0;
    cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k: V.k, ox: V.ox, oy: V.oy, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; } e.preventDefault(); });
    cv.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId), cur = [e.clientX, e.clientY], z = window.QC.ui.drawn(cv); // (NG-858)
      pts.set(e.pointerId, cur);
      if (pts.size === 1) { V.ox += (cur[0] - prev[0]) / z; V.oy += (cur[1] - prev[1]) / z; moved += Math.abs(cur[0] - prev[0]) + Math.abs(cur[1] - prev[1]); V.draw(); }
      else if (pts.size === 2 && pinch) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = cv.getBoundingClientRect(), m = [((a[0] + b[0]) / 2 - r.left) / z, ((a[1] + b[1]) / 2 - r.top) / z], m0 = [(pinch.m[0] - r.left) / z, (pinch.m[1] - r.top) / z];
        const f = d / (pinch.d || 1), k = Math.max(1e-9, pinch.k * f);
        V.ox = m[0] - (m0[0] - pinch.ox) * k / pinch.k; V.oy = m[1] - (m0[1] - pinch.oy) * k / pinch.k; V.k = k; moved += 10; V.draw();
      }
    });
    const up = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 0 && moved < 8) {
        const r = cv.getBoundingClientRect(), now = Date.now();
        if (now - lastTap < 300 && !V.onTap) { V.fit(); lastTap = 0; return; }
        lastTap = now;
        const z = window.QC.ui.drawn(cv); if (V.onTap) V.onTap((e.clientX - r.left) / z, (e.clientY - r.top) / z);
      }
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); const r = cv.getBoundingClientRect(), z = window.QC.ui.drawn(cv), x = (e.clientX - r.left) / z, y = (e.clientY - r.top) / z, f = Math.exp(-e.deltaY * 0.0015); V.ox = x - (x - V.ox) * f; V.oy = y - (y - V.oy) * f; V.k *= f; V.draw(); }, { passive: false });
    return V;
  }

  // ------------------------------------------------------------ the panel
  const fmtN = (x, d) => { const t = String(Number(Number(x).toPrecision(d || 6))); return (/e/.test(t) ? A.toDisplay(t) : A.groupText(A.toDisplay(t))).replace(/-/g, '−'); };
  // ((2.0.0, the review of 12-07 14:38, 3) what a drawing has that is not drawn, said in one line under it: "Not drawn: hatching 3,
  // leaders 1"; the kinds of the same name are counted together)
  function skippedText(skip) {
    // ((2.2.0, D-060【１】) [the sentence's ID, English, Japanese]
    const names = {
      HATCH: ['t.hatching.c4cdcc', 'hatching', 'ハッチング'], LEADER: ['t.leaders.54bdf5', 'leaders', '引き出し線'], MLEADER: ['t.leaders.54bdf5', 'leaders', '引き出し線'], MULTILEADER: ['t.leaders.54bdf5', 'leaders', '引き出し線'],
      IMAGE: ['t.images.19f49d', 'images', '画像'], image: ['t.images.19f49d', 'images', '画像'], foreignObject: ['t.embedded-html.7fe03b', 'embedded HTML', '埋め込みの HTML'], WIPEOUT: ['t.wipeouts.c3fc0f', 'wipeouts', 'ワイプアウト'],
      REGION: ['t.solids-and-regions.6e0a88', 'solids and regions', '立体・領域'], '3DSOLID': ['t.solids-and-regions.6e0a88', 'solids and regions', '立体・領域'], BODY: ['t.solids-and-regions.6e0a88', 'solids and regions', '立体・領域'], SURFACE: ['t.solids-and-regions.6e0a88', 'solids and regions', '立体・領域'],
      MESH: ['t.3d-meshes.51b0ff', '3D meshes', '3D のメッシュ'], POLYMESH: ['t.3d-meshes.51b0ff', '3D meshes', '3D のメッシュ'], TABLE: ['t.tables.391539', 'tables', '表'], ACAD_TABLE: ['t.tables.391539', 'tables', '表'],
      XLINE: ['t.construction-lines.6aabb4', 'construction lines', '構築線'], RAY: ['t.construction-lines.6aabb4', 'construction lines', '構築線'], TOLERANCE: ['t.tolerances.c5ba17', 'tolerances', '幾何公差'],
      OLE2FRAME: ['t.embedded-objects.c47b3b', 'embedded objects', '埋め込みオブジェクト'], OLEFRAME: ['t.embedded-objects.c47b3b', 'embedded objects', '埋め込みオブジェクト'],
      l: ['t.lines.8525aa', 'lines', '線'], wires: ['t.lines.8525aa', 'lines', '線'], edge: ['t.lines.8525aa', 'lines', '線'], p: ['t.points.819f41', 'points', '点'], curv: ['t.curved-surfaces.cc5017', 'curved surfaces', '曲面'], curv2: ['t.curved-surfaces.cc5017', 'curved surfaces', '曲面'], surf: ['t.curved-surfaces.cc5017', 'curved surfaces', '曲面']
    };
    const by = new Map();
    for (const [k, n] of Object.entries(skip || {})) {
      const nm = names[k] ? T(names[k][0], names[k][1], names[k][2]) : String(k).slice(0, 24);
      by.set(nm, (by.get(nm) || 0) + n);
    }
    return [...by].map(([nm, n]) => nm + ' ' + A.groupText(String(n))).join(T('t.x.d3bc9a', ', ', '、'));
  }
  function notesLines(notes) {
    if (!notes) return [];
    const out = [], sk = skippedText(notes.skip);
    if (sk) out.push(TF('t.not-drawn.6be74f', 'Not drawn: {0}', '描いていないもの：{0}', sk));
    if (notes.over) out.push(TF('t.too-many-shapes-only-the.027b51', 'Too many shapes: only the first {0} are drawn', '図形が多いため、最初の {0} 個だけを描いています', A.groupText(String(window.CADP().LIM.insertEnts))));
    if (notes.spent) out.push(T('t.blocks-repeated-too-many.93be9a', 'Blocks repeated too many times: some of them are not drawn', 'ブロックの繰り返しが多すぎるため、一部を描いていません'));
    if (notes.deep) out.push(TF('t.not-drawn-blocks-or.e41996', 'Not drawn: {0} blocks or references nested too deep or inside themselves', '描いていないもの：入れ子が深すぎるか自分を含むブロック・参照 {0}', A.groupText(String(notes.deep))));
    // ((2.2.1, refactor/readers-say-221) what the file uses and does not have, by name (3 at most), what cannot be read, and a file cut short
    const miss = Object.entries(notes.miss || {}), many = miss.reduce((a, [, n]) => a + n, 0);
    if (many) out.push(TF('t.not-drawn-references-to.bcaffe', 'Not drawn: {0} references to parts that are not in the file ({1})', '描いていないもの：ファイルの中にない部品への参照 {0}（{1}）', A.groupText(String(many)), miss.slice(0, 3).map(([k]) => k).join(T('t.x.d3bc9a', ', ', '、')) + (miss.length > 3 ? ' …' : '')));
    if (notes.bad) out.push(TF('t.not-drawn-all-or-in-part.697a37', 'Not drawn, all or in part: {0} shapes with no size or with values that cannot be read', '全部または一部を描いていないもの：大きさがないか、値を読めない図形 {0}', A.groupText(String(notes.bad))));
    if (notes.cut) out.push(T('t.the-file-ends-early-what.301070', 'The file ends early: what came after is missing', 'ファイルが途中で終わっています。その後の部分はありません'));
    if (notes.tilted) out.push(TF('t.shapes-not-on-the-xy-plane.2c7f44', '{0} shapes not on the XY plane are drawn projected onto it', 'XY 平面にない図形 {0} 個は、XY 平面に投影して描いています', A.groupText(String(notes.tilted))));
    return out;
  }
  function errText(x) {
    const c = x && x.code;
    const M = {
      'dxf-binary': T('t.this-dxf-is-binary-save-it.0d2518', 'This DXF is binary: save it again as an ASCII DXF', 'バイナリ形式の DXF です。ASCII 形式の DXF で保存し直してください'),
      'dxf-broken': T('t.this-dxf-could-not-be-read-a.5afae7', 'This DXF could not be read (a broken file?)', 'この DXF は読めませんでした（壊れたファイル？）'),
      'svg-broken': T('t.this-svg-could-not-be-read-a.140105', 'This SVG could not be read (a broken file?)', 'この SVG は読めませんでした（壊れたファイル？）'),
      'too-many': T('t.too-many-shapes-in-this-file.a88ac9', 'Too many shapes in this file (up to 300,000)', '図形が多すぎます（30 万個まで）'),
      'too-big': T('t.the-file-is-too-big-up-to-64.e61a7c', 'The file is too big (up to 64 MB)', 'ファイルが大きすぎます（64 MB まで）'),
      dwg: T('t.dwg-files-cannot-be-read.553dec', 'DWG files cannot be read: save the drawing as DXF in your CAD program (“Save as” → DXF) and open that', 'DWG ファイルは読めません。CAD ソフトで DXF として保存し（「名前を付けて保存」→ DXF）、それを開いてください'),
      timeout: T('t.reading-the-file-took-too.dcee9c', 'Reading the file took too long and was stopped', 'ファイルの読み込みに時間がかかりすぎたため中止しました'),
      kind: T('t.this-kind-of-file-cannot-be.9295b4', 'This kind of file cannot be read (DXF, SVG, STL, OBJ and PLY can)', 'この種類のファイルは読めません（DXF・SVG・STL・OBJ・PLY が読めます）'),
      'too-many-tris': T('t.too-many-triangles-in-this.200f62', 'Too many triangles in this file (up to 1,000,000)', '三角形が多すぎます（100 万個まで）'),
      'too-many-verts': T('t.too-many-vertices-in-this.62fa98', 'Too many vertices in this file (up to 3,000,000)', '頂点が多すぎます（300 万個まで）'),
      'no-triangles': T('t.this-file-has-no-triangles.4f0639', 'This file has no triangles', 'このファイルには三角形がありません'),
      'stl-size': T('t.this-stl-could-not-be-read.4b4bcc', 'This STL could not be read: its size does not match its number of triangles (a file cut short?)', 'この STL は読めませんでした。大きさが三角形の数と合いません（途中で切れたファイル？）'),
      'stl-broken': T('t.this-stl-could-not-be-read-a.36ad33', 'This STL could not be read (a broken file?)', 'この STL は読めませんでした（壊れたファイル？）'),
      'obj-index': T('t.this-obj-uses-vertices-that.63b574', 'This OBJ uses vertices that it does not have (a broken file?)', 'この OBJ は、存在しない頂点を参照しています（壊れたファイル？）'),
      'ply-broken': T('t.this-ply-could-not-be-read-a.0945aa', 'This PLY could not be read (a broken file?)', 'この PLY は読めませんでした（壊れたファイル？）'),
      'bad-number': T('t.the-file-has-numbers-that.5c60cd', 'The file has numbers that cannot be used (not a number, or infinite)', 'ファイルに使えない数（数でない値や無限大）があります'),
      'step-broken': T('t.this-step-or-iges-file-could.491afc', 'This STEP or IGES file could not be read (a broken file, or no solid in it?)', 'この STEP・IGES ファイルは読めませんでした（壊れたファイル、または立体がない？）'),
      'occt-load': T('t.the-reader-of-step-and-iges.cdc32a', 'The reader of STEP and IGES could not be loaded', 'STEP・IGES の読み取りを準備できませんでした')
    };
    // ((2.0.0, the review of 12-07 14:38, 6) a drawing with no shapes, or none that can be drawn (with what it has)
    if (c === 'no-shapes') {
      const sk = skippedText(x.extra && x.extra.skip);
      if (sk) return TF('t.this-drawing-has-no-shapes.41748d', 'This drawing has no shapes that can be drawn (not drawn: {0})', 'この図面には描ける図形がありません（描いていないもの：{0}）', sk);
      if (x.extra && (x.extra.deep || x.extra.spent)) return T('t.this-drawing-has-no-shapes.e2a40d', 'This drawing has no shapes that can be drawn', 'この図面には描ける図形がありません');
      return T('t.this-drawing-has-no-shapes.245c23', 'This drawing has no shapes', 'この図面には図形がありません');
    }
    return M[c] || T('t.the-file-could-not-be-read.f40929', 'The file could not be read', 'ファイルを読めませんでした');
  }
  function build(p) {
    p.body.textContent = ''; held = null;
    const open = A.tapButton({ class: 'btn cad-open', text: '📂 ' + T('t.open-a-file.e2d20f', 'Open a file…', 'ファイルを開く…') }, () => A.pickCad());
    const ex = el('div', { class: 'cad-ex' }, el('span', { class: 'it-ex-l', text: T('t.try.102acb', 'Try:', '例：') }),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'plate', text: T('t.a-plate-dxf.768758', 'A plate (DXF)', '板（DXF）') }, () => sample('plate')),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'logo', text: T('t.a-logo-svg.4f72c6', 'A logo (SVG)', 'ロゴ（SVG）') }, () => sample('logo')),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'part', text: T('t.a-part-stl.c47ebd', 'A part (STL)', '部品（STL）') }, () => sample('part')),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'step', text: T('t.a-plate-with-holes-step.13eaa9', 'A plate with holes (STEP)', '穴のある板（STEP）') }, () => sample('step')));
    const info = el('div', { class: 'cad-info', 'aria-live': 'polite' }), msg = el('div', { class: 'cad-msg', role: 'alert' });
    const area = el('div', { class: 'cad-area' });
    const trial = el('div', { class: 'try3d-row cad-trial', role: 'note', hidden: !A.trialOn() }, el('span', { class: 'try3d-i', 'aria-hidden': 'true', text: '🎁' }),
      el('span', { text: T('t.a-free-trial-of-the-cad-tool.e05dc2', 'A free trial of the CAD tool, once only. It ends when you close the tool (CSV files stay QCalc Pro).', 'CAD の道具の 1 回だけの無料のお試しです。道具を閉じると終わります（CSV は QCalc Pro）') }));
    p.body.append(trial, el('div', { class: 'cad-top' }, open, ex), msg, info, area,
      A.cautionLine(T('t.the-values-are-measured-on.660664', 'The values are measured on the file as it is drawn.', 'ファイルに描かれたとおりに測った値です。')),
      el('div', { class: 'form-hint cad-hint', text: T('t.dxf-lines-circles-arcs.db8b52', 'DXF (lines, circles, arcs, polylines, splines, texts, dimensions, blocks, layers) and SVG drawings. Drag to move, pinch or use the wheel to zoom, tap twice to see all. The units come from the file ($INSUNITS of a DXF, the size of an SVG); choose others when the file has none.', 'DXF（線・円・円弧・ポリライン・スプライン・文字・寸法・ブロック・レイヤー）と SVG の図面。ドラッグで移動、ピンチかホイールで拡大・縮小、2 回タップで全体。単位はファイルから（DXF の $INSUNITS、SVG の大きさ）。ファイルにないときは選べます。') }),
      el('div', { class: 'form-hint cad-hint', text: T('t.stl-obj-and-ply-models-open.aa7172', 'STL, OBJ and PLY models open in the 3D view: turn and zoom them with the fingers, and cut them with “Section”.', 'STL・OBJ・PLY のモデルは 3D の画面で開きます。指で回したり拡大したりでき、「断面」で切って見られます。') }));
    S.ui = { info, msg, area, trial };
  }
  function showError(x) { if (!S.ui) return; release(true); S.ui.msg.textContent = errText(x); S.ui.msg.hidden = false; }
  // ((2.6.0, SCREENS 02) while a file is read (also while it comes from the phone in parts) the one before is put aside with its name, drawing and values: until then "Surface area" of the STEP before could be
  // touched under the name of the STL just chosen. It comes back when the new file cannot be read
  let held = null;
  function hold(text) {
    const { info, area, msg } = S.ui;
    if (!held) held = Array.from(info.childNodes);
    msg.textContent = ''; msg.hidden = true;
    info.textContent = text; area.hidden = true;
  }
  function release(back) { if (!held) return; if (back) S.ui.info.replaceChildren(...held); held = null; S.ui.area.hidden = false; }
  // a file read: bytes and its name. ((2.2.1, CD-1) the newest file asked for is the one shown: a file whose reading ends after another was
  // opened is let go, with its error. Until then a STEP file read for seconds took the place of the drawing opened meanwhile
  const loads = window.QalcCore.async.latest('cadLoad');
  async function load(name, bytes) {
    if (!S.ui) return;
    const g = loads.next();
    // ((2.5.1) read to the end after the tool was left, or with another screen opened over it, a model waits in the tool, with its button
    // "View in 3D and measure". Until then its 3D view came by itself, seconds later, over whatever was on the screen)
    const left = S.left, here = () => { const top = Array.from(document.querySelectorAll('.panel.open')).pop(); return left === S.left && (!top || top === S.p.node || top.dataset.panel === 'plot'); };
    S.ui.msg.textContent = ''; S.ui.msg.hidden = true;
    if (bytes.length > MAXB) { showError({ code: 'too-big' }); return; }
    const C = window.CADP(), kind = C.kindOf(name, bytes);
    if (kind === 'dwg') { showError({ code: 'dwg' }); return; }
    hold(T('t.reading.ae18b7', 'Reading…', '読み込み中…'));
    let doc;
    try {
      if (kind === 'svg') doc = readSvg(C.decodeText(bytes));
      else if (kind === 'dxf') doc = await job({ op: 'read', name, bytes }, [], 60000);
      else if (kind === 'stl' || kind === 'obj' || kind === 'ply') doc = await job({ op: 'read', name, bytes, target: DISP_TRIS, lo: LO_TRIS }, [], 120000);
      else if (kind === 'step' || kind === 'iges') {
        hold(T('t.reading-the-reader-of-step.976fac', 'Reading… (the reader of STEP and IGES is loaded the first time: a few seconds)', '読み込み中…（STEP・IGES の読み取りは初回に準備します：数秒）'));
        doc = await occtRun({ format: kind, bytes: bytes.slice(0), target: DISP_TRIS, lo: LO_TRIS });
      }
      else { const x = new Error('kind'); x.code = 'kind'; throw x; }
    } catch (x) { if (loads.current(g)) showError(x); return; }
    if (!loads.current(g)) return;
    release(false);
    doc.name = String(name || '').slice(0, 120);
    if (doc.kind === '3d') show3d(doc, here());
    else { S.model = null; show2d(doc); }
  }
  // the units of a drawing or a mesh, said under its name. ((fix/screens-words-260, 09) another unit chosen is another reading of the same numbers: 76 mm was 76 ft without a word. Only STEP and
  // IGES are converted)
  function numbersText(doc) {
    const file = doc.fileUnit ? TF('t.units-of-the-file.501b8e', 'Units of the file: {0}', 'ファイルの単位：{0}', doc.fileUnit) : '';
    if (doc.unit === (doc.fileUnit || 'mm')) return file || T('t.the-file-says-no-units-mm-is.69c63b', 'The file says no units: mm is assumed (choose below)', 'ファイルに単位がないので mm とします（下で選べます）');
    const read = TF('t.the-numbers-in-the-file-are.1d2404', 'The numbers in the file are read as {0} (not converted)', 'ファイルの数字を {0} として読みます（換算はしません）', doc.unit);
    return file ? file + ' · ' + read : read;
  }
  function show2d(doc) {
    doc.layerMap = {};
    for (const L of doc.layers) doc.layerMap[L.name] = L;
    doc.fileUnit = doc.unit;
    if (!doc.unit) doc.unit = 'mm';
    S.doc = doc; CUR.k = 1;
    const { info, area } = S.ui;
    area.textContent = '';
    const b = bbox(doc.ents);
    const unitRow = el('div', { class: 'cad-units', role: 'radiogroup', 'aria-label': TC('CAD', 't.units.127482', 'Units', '単位') }, el('span', { class: 'geo-lbl', text: TC('CAD', 't.units.127482', 'Units', '単位') }));
    for (const u of UNIT_CHOICES) unitRow.append(A.tapButton({ class: 'chip cad-unit' + (doc.unit === u ? ' on' : ''), 'data-u': u, role: 'radio', 'aria-checked': String(doc.unit === u), text: u }, () => { doc.unit = u; for (const c of unitRow.querySelectorAll('.cad-unit')) { const on = c.dataset.u === u; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); } drawInfo(); }));
    const drawInfo = () => {
      info.textContent = '';
      const size = b ? fmtN(b[1] - b[0]) + ' × ' + fmtN(b[3] - b[2]) + ' ' + doc.unit : '—';
      info.append(el('div', { class: 'cad-name', text: doc.name || doc.format }),
        el('div', { class: 'cad-sub', text: [doc.format, TF('t.shapes.70c0b9', '{0} shapes', '図形 {0} 個', A.groupText(String(doc.ents.length))), TF('t.layers.b9cd7b', '{0} layers', 'レイヤー {0}', doc.layers.length), TF('t.size.153b2f', 'size {0}', '大きさ {0}', size)].join(' · ') }),
        el('div', { class: 'cad-sub', text: numbersText(doc) }),
        ...notesLines(doc.notes).map((t) => el('div', { class: 'cad-sub cad-note', role: 'note', text: t })));
    };
    drawInfo();
    const lay = el('div', { class: 'cad-layers', role: 'group', 'aria-label': T('t.layers.f055f1', 'Layers', 'レイヤー') });
    const V = view2d(doc);
    S.view = V;
    for (const L of doc.layers) {
      const c = A.tapButton({ class: 'chip cad-layer' + (L.on ? ' on' : ''), 'data-layer': L.name, 'aria-pressed': String(L.on) }, () => { L.on = !L.on; c.classList.toggle('on', L.on); c.setAttribute('aria-pressed', String(L.on)); V.draw(); });
      c.append(el('i', { class: 'cad-dot', style: L.color ? 'background:' + L.color : '' }), L.name + ' (' + L.n + ')');
      lay.append(c);
    }
    const fitB = A.tapButton({ class: 'btn cad-fit', text: T('t.see-all.2941c5', 'See all', '全体') }, () => V.fit());
    const Mb = measure2d(doc, V);
    S.meas = Mb;
    const mp = Mb.parts();
    area.append(unitRow, doc.layers.length > 1 ? el('div', { class: 'cad-lrow' }, el('span', { class: 'geo-lbl', text: T('t.layers.f055f1', 'Layers', 'レイヤー') }), lay) : '', mp.top, V.wrap, el('div', { class: 'tool-acts cad-acts' }, fitB), mp.bot);
    requestAnimationFrame(() => V.fit());
  }

  // ------------------------------------------------------------ 3D: a mesh (STL, OBJ, PLY) in the 3D view of the app (the same drawing
  // as the solids of "Shapes": turned and zoomed with the fingers, see-through, the set views), with a cut along x, y or z
  // (the most triangles drawn: more are drawn with fewer, and measured on all. The 3D view projects each corner itself, made for some
  // ten thousand triangles: a mesh of 75,000 took 36 ms of it a frame on a desktop. While it is turned, no more than LO_TRIS.)
  const DISP_TRIS = 40000, LO_TRIS = 12000;
  const AXN = ['x', 'y', 'z'];
  function sizeText(doc) { const b = doc.stats.box, k = CUR.k; return fmtN((b[1] - b[0]) * k) + ' × ' + fmtN((b[3] - b[2]) * k) + ' × ' + fmtN((b[5] - b[4]) * k) + ' ' + doc.unit; }
  function show3d(doc, view) {
    // (STL, OBJ and PLY never say their units; STEP and IGES are read in the unit of the file, mm when it says none)
    doc.fileUnit = doc.brep && doc.unitSaid ? doc.unit0 : '';
    doc.unit = doc.base = doc.brep ? doc.unit0 || 'mm' : 'mm';
    S.doc = doc; CUR.k = 1;
    S.model = makeModel(doc);
    const { info, area } = S.ui, st = doc.stats;
    area.textContent = '';
    const unitRow = el('div', { class: 'cad-units', role: 'radiogroup', 'aria-label': TC('CAD', 't.units.127482', 'Units', '単位') }, el('span', { class: 'geo-lbl', text: TC('CAD', 't.units.127482', 'Units', '単位') }));
    for (const u of UNIT_CHOICES) unitRow.append(A.tapButton({ class: 'chip cad-unit' + (doc.unit === u ? ' on' : ''), 'data-u': u, role: 'radio', 'aria-checked': String(doc.unit === u), text: u }, () => { doc.unit = u; if (!doc.brep) doc.base = u; CUR.k = unitK(doc); for (const c of unitRow.querySelectorAll('.cad-unit')) { const on = c.dataset.u === u; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); } drawInfo(); }));
    const drawInfo = () => {
      info.textContent = '';
      const gapText = st.sewn !== undefined ? fmtN(st.sewn * CUR.k, 2) + ' ' + doc.unit : '';
      info.append(el('div', { class: 'cad-name', text: doc.name || doc.format }),
        el('div', { class: 'cad-sub', text: [doc.format + (doc.format === 'STL' || doc.format === 'PLY' ? (doc.binary ? ' (binary)' : ' (ASCII)') : ''), TF('t.triangles.0cf58e', '{0} triangles', '三角形 {0} 個', A.groupText(String(doc.tris))), TF('t.size.153b2f', 'size {0}', '大きさ {0}', sizeText(doc))].join(' · ') }),
        el('div', { class: 'cad-sub cad-shape', text: st.closed && st.sewn !== undefined ? TF('t.a-closed-shape-its-faces-are.ceb2ae', 'A closed shape: its faces are not joined in the file, but the gaps between them (at most {0}) are within the error of its triangles, so it is measured as one closed shape', '閉じた形：ファイルでは面がつながっていませんが、面の間のすき間（最大 {0}）は三角形で表したときの誤差の範囲内なので、閉じた形として測ります', gapText)
          : st.closed ? T('t.a-closed-shape-no-gaps-its.946b24', 'A closed shape (no gaps): its volume can be measured', '閉じた形（すき間なし）なので、体積を測れます')
          : TF('t.not-a-closed-shape-open.3c53e7', 'Not a closed shape ({0} open edges, {1} edges of three faces or more, {2} turned the wrong way): no volume', '閉じていない形です（開いた辺 {0}、3 面以上の辺 {1}、向きが逆の辺 {2}）。体積は出せません', A.groupText(String(st.open)), A.groupText(String(st.bad)), A.groupText(String(st.flipped))) }),
        ...notesLines(doc.notes).map((t) => el('div', { class: 'cad-sub cad-note', role: 'note', text: t })),
        doc.simplified ? el('div', { class: 'cad-sub cad-simp', text: TF('t.drawn-with-of-its-triangles.c94e98', 'Drawn with {0} of its {1} triangles; measured on all of them', '{1} 個の三角形のうち {0} 個で描き、計測はすべての三角形で行います', A.groupText(String(doc.shown)), A.groupText(String(doc.tris))) }) : '',
        doc.brep ? el('div', { class: 'cad-sub cad-brep', text: TF('t.faces-edges-holes.a176ff', '{0} faces, {1} edges, {2} holes', '面 {0}、辺 {1}、穴 {2}', doc.brep.faces.length, doc.brep.edges.length, doc.brep.holes.length) }) : '',
        el('div', { class: 'cad-sub', text: doc.brep ? (doc.fileUnit ? TF('t.units-of-the-file-read-with.ea2fca', 'Units of the file: {0}, read with Open CASCADE (GNU LGPL 2.1: see Open source licenses); another unit can be chosen below', 'ファイルの単位：{0}。Open CASCADE（GNU LGPL 2.1：「オープンソースライセンス」を参照）で読みました。下でほかの単位にもできます', doc.fileUnit)
          : T('t.the-file-says-no-unit-of.63e2ce', 'The file says no unit of length that is known: mm is assumed (read with Open CASCADE, GNU LGPL 2.1: see Open source licenses)', 'ファイルの長さの単位が分からないので mm とします（Open CASCADE（GNU LGPL 2.1：「オープンソースライセンス」を参照）で読みました）')) : numbersText(doc) }));
      if (S.vals && S.doc === doc) S.vals.redraw();
      if (S.model && S.model.vals) S.model.vals.redraw();
    };
    S.vals = null;
    drawInfo();
    const go = A.tapButton({ class: 'btn primary cad-3d', text: T('t.view-in-3d-and-measure.0cdcdb', 'View in 3D and measure', '3D で見て測る') }, () => open3d());
    const vals = valuesBox(doc, () => { if (S.model && S.model.vals) S.model.vals.redraw(); });
    S.vals = vals;
    // (STEP and IGES: shown in the unit of the file, or converted to another)
    area.append(unitRow, el('div', { class: 'tool-acts cad-acts' }, go), vals);
    if (view) open3d();
  }
  // the model for the 3D view (as the solids of "Shapes" are: box, mesh(), colors, and here the cut and what is drawn over it)
  function makeModel(doc) {
    const b = doc.stats.box, colors = A.colors(), D = doc.disp, V = D.v, rgb = colors.solid;
    for (const X of [D, doc.dispLo]) if (X) for (let o = 0; o < X.v.length; o += 11) { X.v[o + 6] = rgb[0]; X.v[o + 7] = rgb[1]; X.v[o + 8] = rgb[2]; }
    const span = Math.max(b[1] - b[0], b[3] - b[2], b[5] - b[4]) || 1, m = span * 0.06;
    const full = { v: V, t: D.t, lines: [] }, lo = doc.dispLo ? { v: doc.dispLo.v, t: doc.dispLo.t, lines: [] } : null;
    const Md = { k: 'cad', s: {}, lab: {}, colors, box: [b[0] - m, b[1] + m, b[2] - m, b[3] + m, b[4] - m, b[5] + m], doc, info: { tris: doc.tris, shown: doc.shown, lo: doc.shownLo } };
    Md.cut = cutOf(Md, doc, full, lo);
    Md.mesh = () => {
      const fast = lo && A.turning();
      if (Md.cut.on && Md.cut.cm) return fast ? Md.cut.lo() : (Md.drawn = Md.cut.cm);
      return fast ? lo : (Md.drawn = full);
    };
    Md.overlay = (g, P3, o) => {
      Md.P3 = P3;
      const r = Md.cut.on ? Md.cut.paint(g, P3, o) : {}, m = Md.marks ? Md.marks(g, P3) : null;
      if (m && (m.pts || m.chain || m.face >= 0)) r.marks = m;
      return Object.keys(r).length ? r : null;
    };
    // (what the 3D view shows under the model: the values, and measuring on it)
    let extra = null;
    Md.extra = () => {
      if (!extra) {
        Md.vals = valuesBox(doc, () => { if (S.vals && S.doc === doc) S.vals.redraw(); });
        Md.meas = measure3d(Md, doc);
        extra = el('div', { class: 'cad-extra' }, Md.meas.whole(), Md.vals, A.cautionLine(T('t.the-values-are-measured-on.660664', 'The values are measured on the file as it is drawn.', 'ファイルに描かれたとおりに測った値です。')));
      }
      return extra;
    };
    return Md;
  }
  function open3d() {
    const doc = S.doc, Md = S.model;
    if (!doc || !Md) return;
    // (help: the section of the manual that "?" of the 3D view opens, (2.0.0, group 6))
    A.view3d({ model: Md, title: doc.name || doc.format, help: 'cad-3d', back: T('t.back-to-the-file.6a72bd', '← Back to the file', '← ファイルに戻る'), onBack: () => A.closePanel(),
      lines: () => [doc.name || doc.format, TF('t.size.153b2f', 'size {0}', '大きさ {0}', sizeText(doc))],
      valuesTitle: TF('t.the-file.98a9a8', 'The file {0}', 'ファイル {0}', doc.name || doc.format),
      hint: T('t.the-values-of-the-file-cut.d7ddb9', 'The values of the file. Cut it with “Section” under the view.', 'ファイルの値です。図の下の「断面」で切って見られます。'),
      rows: () => [{ name: T('t.size.b71523', 'Size', '大きさ'), text: sizeText(doc) }, { name: T('t.triangles.9af595', 'Triangles', '三角形'), text: A.groupText(String(doc.tris)) },
        { name: T('t.surface-area.412007', 'Surface area', '表面積'), text: valOf(areaVal(doc)).text }].concat(doc.stats.closed ? [{ name: T('t.volume.3b18e8', 'Volume', '体積'), text: valOf(volVal(doc)).text }] : []) });
  }
  // the part of a mesh for the screen on one side of the plane where the coordinate ax is c (side 1: where it is c or less; −1: c or
  // more): the triangles that cross the plane cut there (one new vertex on each edge cut, shared by its two triangles)
  function clipMesh(M, ax, c, side) {
    const sg = side === -1 ? -1 : 1;
    const V = M.v, Tt = M.t, MV = 11, nv = V.length / MV, out = [], tri = [], keep = new Int32Array(nv).fill(-1), mid = new Map();
    const vid = (i) => { if (keep[i] < 0) { keep[i] = out.length / MV; for (let k = 0; k < MV; k++) out.push(V[i * MV + k]); } return keep[i]; };
    const cut = (i, j) => {
      const key = i < j ? i * nv + j : j * nv + i;
      let id = mid.get(key);
      if (id === undefined) {
        const a = V[i * MV + ax] - c, b = V[j * MV + ax] - c, f = a / (a - b);
        id = out.length / MV;
        for (let k = 0; k < MV; k++) out.push(V[i * MV + k] + (V[j * MV + k] - V[i * MV + k]) * f);
        out[id * MV + ax] = c;
        mid.set(key, id);
      }
      return id;
    };
    for (let t = 0; t < Tt.length; t += 3) {
      const I = [Tt[t], Tt[t + 1], Tt[t + 2]], inn = I.map((i) => sg * (V[i * MV + ax] - c) <= 0), n = inn[0] + inn[1] + inn[2];
      if (n === 3) { tri.push(vid(I[0]), vid(I[1]), vid(I[2])); continue; }
      if (n === 0) continue;
      // (turned so that the odd one is first, the order kept: the triangle faces the same way)
      let r = 0;
      if (n === 1) r = inn.indexOf(true); else r = inn.indexOf(false);
      const a = I[r], b = I[(r + 1) % 3], d = I[(r + 2) % 3];
      if (n === 1) tri.push(vid(a), cut(a, b), cut(a, d));
      else { const p = cut(d, a), q = cut(a, b); tri.push(vid(b), vid(d), p); tri.push(vid(b), p, q); }
    }
    return { v: out, t: tri, lines: [] };
  }
  // the cut: on or off, the axis, where (f: 0 to 1 across the box), the side kept (1: below c; −1: above; when the cut is turned on or
  // its axis changes, the side away from the eye, so that its face is seen); the mesh cut for the screen, its outline for the face of the cut,
  // and the area and the length around measured on all the triangles (in the worker, the newest asked for; at once when the mesh
  // shown is the whole mesh)
  function cutOf(Md, doc, full, lo) {
    const b = doc.stats.box, C = { on: false, axis: 2, f: 0.5, side: 1, cm: null, cmLo: null, cap: null, exact: null, onChange: null };
    let busy = false, again = false;
    C.value = () => b[C.axis * 2] + (b[C.axis * 2 + 1] - b[C.axis * 2]) * C.f;
    const ask = () => {
      if (!doc.simplified) return;
      // (STEP: the triangles of the file are on the page)
      if (doc.pos) { const r = window.CADP().section(doc.pos, C.value(), C.axis); C.exact = { area: r.area, per: r.per, open: r.open, loops: r.loops.length, axis: r.axis, c: r.c }; if (C.onChange) C.onChange(); return; }
      if (busy) { again = true; return; }
      busy = true; again = false;
      const want = [C.axis, C.value()];
      job({ op: 'section', axis: want[0], c: want[1] }, [], 30000).then((r) => {
        busy = false;
        if (C.axis === r.axis && C.value() === r.c) { C.exact = r; if (C.onChange) C.onChange(); }
        if (again && C.on) ask();
      }, (x) => {
        busy = false;
        // ((2.2.1, CD-3) the plane moved meanwhile: that of now is asked, and the failure is not said of it
        if (again && C.on) { ask(); return; }
        C.exact = { err: x.code || 'broken' }; if (C.onChange) C.onChange();
      });
    };
    C.set = (o) => {
      const was = [C.on, C.axis, C.f, C.side];
      if (o.on !== undefined) C.on = !!o.on;
      if (o.axis === 0 || o.axis === 1 || o.axis === 2) C.axis = o.axis;
      if (typeof o.f === 'number' && isFinite(o.f)) C.f = Math.max(0, Math.min(1, o.f));
      if (o.side === 1 || o.side === -1) C.side = o.side;
      else if (C.on && (!was[0] || was[1] !== C.axis) && Md.P3) C.side = toEye(C.axis) ? 1 : -1;
      if (!C.on) { C.cm = null; C.cmLo = null; C.cap = null; return; }
      if (C.cm && was[0] === C.on && was[1] === C.axis && was[2] === C.f && was[3] === C.side) return;
      const c = C.value();
      C.cm = clipMesh(full, C.axis, c, C.side); C.cmLo = null;
      C.cap = window.CADP().section(null, c, C.axis, { verts: full.v, idx: full.t, stride: 11 });
      if (doc.simplified) { if (!C.exact || C.exact.axis !== C.axis || C.exact.c !== c) C.exact = null; ask(); }
      else C.exact = { area: C.cap.area, per: C.cap.per, open: C.cap.open, loops: C.cap.loops.length, axis: C.axis, c };
    };
    C.lo = () => (C.cmLo || (C.cmLo = clipMesh(lo, C.axis, C.value(), C.side)));
    // (whether the direction +axis points toward the eye, in the last drawing)
    const mid = () => [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2];
    function toEye(ax, P3) { P3 = P3 || Md.P3; const m0 = mid(), m1 = m0.slice(); m1[ax] += Math.max(b[1] - b[0], b[3] - b[2], b[5] - b[4]) || 1; return P3(m1)[2] < P3(m0)[2]; }
    C.label = () => AXN[C.axis] + ' = ' + fmtN(C.value() * CUR.k) + ' ' + doc.unit;
    C.text = () => {
      if (!C.on) return '';
      const E = C.exact;
      if (!E) return T('t.the-cut-measuring.868bc1', 'The cut: measuring…', '断面：計測中…');
      if (E.err) return T('t.the-cut-could-not-be.72984b', 'The cut could not be measured', '断面を計測できませんでした');
      if (!E.loops) return T('t.the-plane-does-not-cut-the.cd3785', 'The plane does not cut the shape here', 'この位置では形を切りません');
      const u = doc.unit;
      return TF('t.the-cut-area-around.6ba206', 'The cut: area ≈ {0} {1}², perimeter ≈ {2} {1}', '断面：面積 ≈ {0} {1}²、周の長さ ≈ {2} {1}', fmtN(E.area * CUR.k * CUR.k), u, fmtN(E.per * CUR.k)) + (E.open ? T('t.not-closed-the-mesh-has-gaps.db8406', ' (not closed: the mesh has gaps)', '（閉じていません：メッシュにすき間があります）') : '');
    };
    // the face of the cut over the drawing: filled where the eye sees it (from the side the part was taken away), else only its outline
    C.paint = (g, P3, o) => {
      const cap = C.cap;
      if (!cap || !cap.loops.length) return { axis: C.axis, c: C.value(), loops: 0, fill: false };
      const c = C.value(), ax = C.axis, ua = (ax + 1) % 3, wa = (ax + 2) % 3;
      const to3 = (p) => { const q = [0, 0, 0]; q[ax] = c; q[ua] = p[0]; q[wa] = p[1]; return q; };
      const seen = toEye(ax, P3) === (C.side === 1);
      g.save();
      g.beginPath();
      for (const L of cap.loops) L.pts.forEach((p, i) => { const s = P3(to3(p)); if (i) g.lineTo(s[0], s[1]); else g.moveTo(s[0], s[1]); });
      if (seen) { const k = Md.colors.cut; g.fillStyle = 'rgba(' + k[0] + ',' + k[1] + ',' + k[2] + ',0.92)'; g.fill('evenodd'); }
      g.strokeStyle = o.ink; g.lineWidth = seen ? 1.6 : 1.2; g.lineJoin = 'round';
      if (!seen) g.setLineDash([4, 3]);
      g.stroke();
      g.restore();
      return { axis: ax, c, side: C.side, loops: cap.loops.length, fill: seen };
    };
    return C;
  }
  // a binary STL of a plate with a round hole (60 × 60 × 8, a hole of radius 10 as 48 straight pieces), made here: a closed shape
  function plateStl() {
    const N = 48, L = 30, r = 10, h = 8, tris = [];
    const O = [], I = [];
    for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N, c = Math.cos(a), s = Math.sin(a), t = L / Math.max(Math.abs(c), Math.abs(s)); O.push([t * c, t * s]); I.push([r * c, r * s]); }
    const P = (p, z) => [p[0], p[1], z];
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      tris.push([P(O[i], h), P(O[j], h), P(I[j], h)], [P(O[i], h), P(I[j], h), P(I[i], h)]);
      tris.push([P(O[i], 0), P(I[j], 0), P(O[j], 0)], [P(O[i], 0), P(I[i], 0), P(I[j], 0)]);
      tris.push([P(O[i], 0), P(O[j], 0), P(O[j], h)], [P(O[i], 0), P(O[j], h), P(O[i], h)]);
      tris.push([P(I[i], 0), P(I[j], h), P(I[j], 0)], [P(I[i], 0), P(I[i], h), P(I[j], h)]);
    }
    const buf = new ArrayBuffer(84 + tris.length * 50), dv = new DataView(buf);
    dv.setUint32(80, tris.length, true);
    tris.forEach((T3, k) => { let o = 84 + k * 50 + 12; for (const p of T3) for (const x of p) { dv.setFloat32(o, x, true); o += 4; } });
    return new Uint8Array(buf);
  }

  // ------------------------------------------------------------ measuring (item 30): on a drawing (2D, snapped to the ends, middles and
  // centres of its shapes) and on a model (3D, on its vertices and edges); the values of a model (size, surface, volume, centroid, weight)
  const SIG = 6;
  // a value as shown: “=” when the digits shown are all of it, “≈” when rounded, and always “≈” on a mesh (its flat faces stand for the
  // surface of the part); a value for the engine (a history line, #12): 12 digits and its unit
  function shown(x, approx, sig) { const d = sig || SIG, r = Number(Number(x).toPrecision(d)); return (!approx && Math.abs(r - x) <= 1e-12 * Math.max(1, Math.abs(x)) ? '= ' : '≈ ') + fmtN(x, d); }
  const eNum = (x) => String(Number(Number(x).toPrecision(12)));
  const uPow = (u, k) => u + (k === 2 ? '²' : k === 3 ? '³' : '');
  const uEng = (u, k) => u + (k === 2 ? '^2' : k === 3 ? '^3' : '');
  // ((2.2.1, CD-9) with the decimal comma “; ” between the coordinates: (1,5, 2,5) could be read as four numbers)
  const fmtPt = (p, k) => '(' + p.map((x) => fmtN(x * (k === undefined ? CUR.k : k), SIG)).join(A.toDisplay('0.5').includes(',') ? '; ' : ', ') + ')';
  // a measured value: { what, x (a number), dim (1 a length, 2 an area, 3 a volume, 'deg' an angle, 'kg' a weight, 'pt' a point: p),
  // approx, unit } → its text, its expression, and its row of the table
  function valOf(v) {
    if (v.dim === 'pt') { const k = v.raw ? 1 : undefined; return { text: fmtPt(v.p, k) + ' ' + v.unit, expr: '', cells: [v.what, fmtPt(v.p, k), v.unit] }; }
    const u = v.dim === 'deg' ? '°' : v.dim === 'kg' ? v.unit : uPow(v.unit, v.dim), ue = v.dim === 'deg' ? '°' : v.dim === 'kg' ? v.unit : uEng(v.unit, v.dim);
    const x = typeof v.dim === 'number' ? v.x * Math.pow(CUR.k, v.dim) : v.x;
    // (a value of fewer digits (the volume of round faces drawn with triangles) goes to the engine with those digits)
    const t = shown(x, v.approx, v.sig);
    return { text: t + (u === '°' ? '' : ' ') + u, expr: (v.sig ? String(Number(x.toPrecision(v.sig))) : eNum(x)) + (ue === '°' ? '°' : ' ' + ue), cells: [v.what, t.replace(/^[=≈] /, (m) => (m === '≈ ' ? '≈ ' : '')), u] };
  }
  // the panel of a measurement: the kinds (chips), what to tap, the values found (a tap: into the input field, the history or copied), and
  // the table of all the values measured (copied, into the notes as a table, saved as CSV: Pro as elsewhere)
  function measureBox(o) {
    const M = { mode: '', rows: [], cur: [] };
    const chips = el('div', { class: 'cad-mchips', role: 'radiogroup', 'aria-label': T('t.measuring.13a40d', 'Measuring', '計測') });
    const hint = el('div', { class: 'form-hint cad-mhint', 'aria-live': 'polite' });
    const res = el('div', { class: 'cad-mres', 'aria-live': 'polite' });
    const tab = el('div', { class: 'cad-mtab', hidden: true });
    for (const [k, label] of o.modes) {
      chips.append(A.tapButton({ class: 'chip cad-mode', role: 'radio', 'aria-checked': 'false', 'data-m': k, text: label }, () => setMode(M.mode === k ? '' : k)));
    }
    function setMode(k) {
      M.mode = k;
      for (const c of chips.querySelectorAll('.cad-mode')) { const on = c.dataset.m === k; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); }
      hint.textContent = k ? o.modes.find((x) => x[0] === k)[2] : T('t.choose-what-to-measure-then.1954a1', 'Choose what to measure, then tap the drawing', '測るものを選んで、図をタップしてください');
      res.textContent = '';
      M.cur = [];
      if (o.onMode) o.onMode(k);
    }
    // the values of one measurement: shown, and added to the table
    M.show = (vals, note) => {
      res.textContent = '';
      for (const v of vals) {
        const V = valOf(v);
        const row = A.tapButton({ class: 'geo-row cad-mrow' }, () => {
          if (V.expr) A.resultSheet({ title: v.what, expr: V.expr, shown: V.text, value: { asShown: 'measured: the digits shown are the ones the drawing gives' }, note: (o.name() ? o.name() + ': ' : '') + v.what });
          else { A.copyText(V.text); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }
        });
        row.append(el('span', { class: 'geo-name', text: v.what }), el('span', { class: 'geo-val', text: V.text }));
        res.append(row);
        if (v.table !== false) M.rows.push([String(M.rows.length + 1)].concat(V.cells, [v.where || '']));
      }
      if (note) res.append(el('div', { class: 'form-hint cad-mnote', text: note }));
      drawTable();
      // ((2.0.1) a value measured: a moment that worked, for the review of the app)
      if (vals.length && A.measured) A.measured();
    };
    M.say = (t) => { res.textContent = ''; if (t) res.append(el('div', { class: 'form-hint', text: t })); };
    const head = () => [T('t.no.b8b9f1', 'No.', '番号'), T('t.measured.955037', 'Measured', '測ったもの'), T('t.value.8dce17', 'Value', '値'), T('t.unit.f6b935', 'Unit', '単位'), T('t.where.525f61', 'Where', '場所')];
    function drawTable() {
      tab.textContent = '';
      tab.hidden = !M.rows.length;
      if (!M.rows.length) return;
      const t = el('table', { class: 'tool-tbl it-tbl cad-tbl' });
      // (short words and numbers not broken between their letters: “N o.”, “m m” in a narrow column)
      t.append(el('thead', {}, el('tr', {}, ...head().map((h) => el('th', { text: h, class: Array.from(h).length <= 10 ? 'it-nb' : '' })))));
      const tb = el('tbody');
      for (const r of M.rows) tb.append(el('tr', {}, ...r.map((c, i) => el('td', { text: c, class: i === 2 ? 'num' : i === 0 || i === 3 ? 'it-nb' : '' }))));
      t.append(tb);
      const b = (label, f) => A.tapButton({ class: 'chip it-abtn', type: 'button', text: label }, f);
      const title = () => TF('t.measured-on.5e77d7', 'Measured on {0}', '{0} の計測', o.name() || '');
      tab.append(el('div', { class: 'tbl-wrap it-tw' }, t), el('div', { class: 'it-abar', role: 'group', 'aria-label': T('t.use-the-table.62fffa', 'Use the table', '表を使う') },
        b(T('t.copy-as-a-table.90c99c', 'Copy as a table', '表としてコピー'), () => { A.copyText([head()].concat(M.rows).map((r) => r.join('\t')).join('\n')); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }),
        b(T('t.into-the-notes-as-a-table.201a4e', 'Into the notes as a table', '計算メモの表へ') + A.proMark('notes_table'), () => A.toMemoTable(head(), M.rows, title())),
        b(T('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存') + A.proMark('tables'), () => A.saveTableCsv({ head: head(), rows: M.rows, name: 'cad', title: title() })),
        b(T('t.clear-the-table.de65dd', 'Clear the table', '表を消す'), () => { M.rows = []; drawTable(); })));
    }
    M.setMode = setMode;
    // (the kinds above the drawing and the values under it, on a drawing; together under the 3D view)
    M.parts = () => ({ top: el('div', { class: 'cad-meas cad-mtop' }, el('div', { class: 'cad-mtitle', text: T('t.measuring.13a40d', 'Measuring', '計測') }), chips, hint), bot: el('div', { class: 'cad-mbot' }, res, tab) });
    M.whole = () => el('div', { class: 'cad-meas' }, el('div', { class: 'cad-mtitle', text: T('t.measuring.13a40d', 'Measuring', '計測') }), chips, hint, res, tab);
    setMode('');
    return M;
  }

  // ---- 2D: the points it snaps to, and the shapes it picks
  const SNAP_PX = 18;
  function arcInfo(e, A1) {
    // (an arc of a polyline: from its first point to its last, turning th)
    const n = e.pts.length, p0 = e.pts[A1.from], p1 = e.pts[A1.to % n];
    return { c: A1.c, r: A1.r, a0: Math.atan2(p0[1] - A1.c[1], p0[0] - A1.c[0]), th: A1.th, p0, p1 };
  }
  function arcsOf(e) {
    if (e.t === 'arc') return [{ c: e.c, r: e.r, a0: e.a0, th: e.a1 - e.a0, p0: [e.c[0] + e.r * Math.cos(e.a0), e.c[1] + e.r * Math.sin(e.a0)], p1: [e.c[0] + e.r * Math.cos(e.a1), e.c[1] + e.r * Math.sin(e.a1)] }];
    if (e.t === 'poly' && e.arcs) return e.arcs.filter((a) => typeof a.th === 'number').map((a) => arcInfo(e, a));
    return [];
  }
  // the points of the poly that are its corners (not points along its arcs)
  function cornersOf(e) {
    const n = e.pts.length, inner = new Uint8Array(n);
    if (e.arcs) for (const a of e.arcs) for (let k = a.from + 1; k < a.to && k < n; k++) inner[k] = 1;
    const out = [];
    for (let k = 0; k < n; k++) if (!inner[k]) out.push(k);
    return out;
  }
  function snapsOf(doc, layerOn) {
    const out = [];
    const add = (p, kind) => { if (p && fin(p[0]) && fin(p[1])) out.push([p[0], p[1], kind]); };
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (const e of doc.ents) {
      if (!layerOn(e)) continue;
      if (e.t === 'line') { add(e.a, 'end'); add(e.b, 'end'); add(mid(e.a, e.b), 'mid'); }
      else if (e.t === 'point') add(e.p, 'end');
      else if (e.t === 'circle') add(e.c, 'ctr');
      else if (e.t === 'arc') { const A1 = arcsOf(e)[0]; add(A1.p0, 'end'); add(A1.p1, 'end'); const am = e.a0 + A1.th / 2; add([e.c[0] + e.r * Math.cos(am), e.c[1] + e.r * Math.sin(am)], 'mid'); add(e.c, 'ctr'); }
      else if (e.t === 'poly') {
        if (e.ellipse) { add(e.ellipse.c, 'ctr'); if (!e.closed) { add(e.pts[0], 'end'); add(e.pts[e.pts.length - 1], 'end'); } continue; }
        if (e.curve && !(e.arcs && e.arcs.length)) { if (!e.closed) { add(e.pts[0], 'end'); add(e.pts[e.pts.length - 1], 'end'); } continue; }
        const C = cornersOf(e), n = e.pts.length, arcAt = new Map((e.arcs || []).map((a) => [a.from, a]));
        for (const k of C) add(e.pts[k], 'end');
        for (let j = 0; j < (e.closed ? C.length : C.length - 1); j++) {
          const k = C[j], k2 = C[(j + 1) % C.length], a = arcAt.get(k);
          if (a && typeof a.th === 'number') { const I = arcInfo(e, a), am = I.a0 + I.th / 2; add([I.c[0] + I.r * Math.cos(am), I.c[1] + I.r * Math.sin(am)], 'mid'); add(I.c, 'ctr'); }
          else if (!a) add(mid(e.pts[k], e.pts[k2 % n]), 'mid');
        }
      }
    }
    return out;
  }
  const dSeg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
  // the distance of a point from an arc (from its circle where the arc is, else from its nearer end)
  function dArc(p, A1) {
    const ang = Math.atan2(p[1] - A1.c[1], p[0] - A1.c[0]);
    let t = (ang - A1.a0) / (A1.th || 1e-12);
    const span = 2 * Math.PI / Math.abs(A1.th || 1e-12);
    t = ((t % span) + span) % span;
    if (t <= 1) return Math.abs(Math.hypot(p[0] - A1.c[0], p[1] - A1.c[1]) - A1.r);
    return Math.min(Math.hypot(p[0] - A1.p0[0], p[1] - A1.p0[1]), Math.hypot(p[0] - A1.p1[0], p[1] - A1.p1[1]));
  }
  // ((2.2.1, D-146, NG-503) the area (what it adds to the sum of a × b) and the length of a smooth piece of a curve from its points, evenly along its parameter: from the
  // straight lines through every 8th, 4th, 2nd and each of them, carried on to lines without end (Romberg). off: how far they are from the same without the finest lines, more than they are from the curve's. Until then the
  // straight lines were taken for the curve: a circle of r = 5 drawn as a path was 78.3157, with six digits, and is 78.5398
  function smoothPiece(P, from, to) {
    const n = P.length, o = P[from % n], at = (k) => [P[k % n][0] - o[0], P[k % n][1] - o[1]], sums = [[], []];
    for (const step of [8, 4, 2, 1]) {
      let s = 0, l = 0;
      for (let k = from; k < to; k += step) { const a = at(k), b = at(k + step); s += a[0] * b[1] - b[0] * a[1]; l += Math.hypot(b[0] - a[0], b[1] - a[1]); }
      sums[0].push(s / 2); sums[1].push(l);
    }
    const s1 = sums[0][3];
    const limit = (v) => { let r = v; for (let q = 4; r.length > 1; q *= 4) r = r.slice(1).map((x, i) => x + (x - r[i]) / (q - 1)); return r[0]; };
    const [area, len] = sums.map((v) => { const x = limit(v); return { x, off: Math.abs(x - limit(v.slice(0, 3))) }; });
    return { more: area.x - s1, len: len.x, off: [area.off, len.off] };
  }
  // the area (signed: counterclockwise positive) and the length around of a closed shape: exact with lines and arcs of a circle; approx with other curves, and then how
  // many of its digits are sure (sig)
  function shapeMeasure(e) {
    if (e.t === 'circle') return { area: Math.PI * e.r * e.r, per: 2 * Math.PI * e.r, approx: false };
    if (e.t !== 'poly' || !e.closed) return null;
    if (e.ellipse) {
      const a = e.ellipse.a, b = e.ellipse.b, N = 2048;
      let per = 0; for (let k = 0; k < N; k++) { const t = 2 * Math.PI * (k + 0.5) / N; per += Math.hypot(a * Math.sin(t), b * Math.cos(t)); }
      return { area: Math.PI * a * b, per: per * 2 * Math.PI / N, approx: false };
    }
    const P = e.pts, n = P.length;
    let s = 0, per = 0;
    for (let k = 0; k < n; k++) { const a = P[k], b = P[(k + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; }
    s /= 2;
    const onArc = new Uint8Array(n), off = [0, 0], runs = e.arcs && e.arcs.length ? [] : e.runs || [];
    for (const [from, to] of runs) { const m = smoothPiece(P, from, to); s += m.more; per += m.len; off[0] += m.off[0]; off[1] += m.off[1]; for (let k = from; k < to; k++) onArc[k % n] = 1; }
    for (const a of e.arcs || []) {
      if (typeof a.th !== 'number') continue;
      const m = a.to - a.from, phi = Math.abs(a.th) / m;
      s += Math.sign(a.th) * m * a.r * a.r / 2 * (phi - Math.sin(phi));
      per += a.r * Math.abs(a.th);
      for (let k = a.from; k < a.to; k++) onArc[k % n] = 1;
    }
    for (let k = 0; k < n; k++) if (!onArc[k]) per += Math.hypot(P[(k + 1) % n][0] - P[k][0], P[(k + 1) % n][1] - P[k][1]);
    return { area: Math.abs(s), per, approx: !!(e.curve && !(e.arcs && e.arcs.length)), sig: runs.length ? [sigOf(off[0] / Math.abs(s)), sigOf(off[1] / per)] : [] };
  }
  function inPoly(p, P) {
    let inside = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside; }
    return inside;
  }
  function measure2d(doc, V) {
    const layerOn = (e) => { const L = doc.layerMap[e.layer]; return !L || L.on; };
    let snapKey = '', snaps = [];
    const snapList = () => { const k = doc.layers.map((L) => (L.on ? 1 : 0)).join(''); if (k !== snapKey) { snapKey = k; snaps = snapsOf(doc, layerOn); } return snaps; };
    const st = { pts: [], sel: null, poly: null, done: false };
    const u = () => doc.unit;
    const MODES = [['dist', T('t.distance.423208', 'Distance', '距離'), T('t.tap-two-points-they-snap-to.587429', 'Tap two points (they snap to the ends, middles and centers of the shapes)', '2 点をタップします（図形の端・中点・中心に吸い付きます）')],
      ['ang', T('t.angle.1fd704', 'Angle', '角度'), T('t.tap-three-points-one-end-the.ecce3e', 'Tap three points: one end, the corner, the other end', '3 点をタップします：片方の端、角、もう片方の端')],
      ['circ', T('t.circle-or-arc.9b6b23', 'Circle or arc', '円・円弧'), T('t.tap-a-circle-or-an-arc-its.31e774', 'Tap a circle or an arc: its diameter, radius and length', '円か円弧をタップします：直径・半径・長さ')],
      ['area', T('t.area.2745de', 'Area', '面積'), T('t.tap-inside-a-closed-shape-or.8ee9a1', 'Tap inside a closed shape, or tap the corners of an outline and the first one again to close it', '閉じた図形の内側をタップします。または輪郭の角を順にタップし、最初の点をもう一度タップして閉じます')],
      ['pt', T('t.point.f79a28', 'Point', '座標'), T('t.tap-a-point-its-coordinates.e940b1', 'Tap a point: its coordinates', '点をタップします：その座標')]];
    const Mb = measureBox({ modes: MODES, name: () => doc.name, onMode: (k) => { st.pts = []; st.sel = null; st.poly = null; st.done = false; V.onTap = k ? tap : null; V.draw(); } });
    function snapAt(x, y) {
      let best = null;
      for (const s of snapList()) { const q = V.toScreen(s), d = Math.hypot(q[0] - x, q[1] - y); if (d <= SNAP_PX && (!best || d < best.d)) best = { d, p: [s[0], s[1]], kind: s[2] }; }
      return best || { p: V.toWorld(x, y), kind: 'free' };
    }
    const KIND = { end: T('t.end.7a92f3', 'end', '端点'), mid: T('t.middle.85c274', 'middle', '中点'), ctr: T('t.centre.2bd5fb', 'center', '中心'), free: T('t.not-snapped.fabdba', 'not snapped', '吸い付きなし') };
    const where = (pts) => pts.map((q) => fmtPt(q.p)).join(' – ');
    function tap(x, y) {
      const mode = Mb.mode, tol = SNAP_PX / V.k, w = V.toWorld(x, y);
      if (mode === 'dist' || mode === 'ang' || mode === 'pt') {
        const need = mode === 'dist' ? 2 : mode === 'ang' ? 3 : 1;
        if (st.done) { st.pts = []; st.done = false; }
        st.pts.push(snapAt(x, y));
        if (st.pts.length < need) { Mb.say(TF('t.point.69fd78', 'Point {0}: {1} ({2})', '{0} 点目：{1}（{2}）', st.pts.length, fmtPt(st.pts[st.pts.length - 1].p), KIND[st.pts[st.pts.length - 1].kind])); V.draw(); return; }
        st.done = true;
        const P = st.pts.map((q) => q.p), wh = where(st.pts), free = st.pts.some((q) => q.kind === 'free');
        const note = free ? T('t.a-point-not-snapped-to-a.3095b0', 'A point not snapped to a shape is where the finger was', '吸い付かなかった点は、指の位置です') : '';
        if (mode === 'pt') Mb.show([{ what: T('t.point.f79a28', 'Point', '座標') + ' (' + KIND[st.pts[0].kind] + ')', dim: 'pt', p: P[0], unit: u(), where: '' }], note);
        else if (mode === 'dist') {
          const dx = P[1][0] - P[0][0], dy = P[1][1] - P[0][1];
          Mb.show([{ what: T('t.distance.423208', 'Distance', '距離'), x: Math.hypot(dx, dy), dim: 1, unit: u(), where: wh }, { what: 'Δx', x: Math.abs(dx), dim: 1, unit: u(), table: false }, { what: 'Δy', x: Math.abs(dy), dim: 1, unit: u(), table: false }], note);
        } else {
          const a = [P[0][0] - P[1][0], P[0][1] - P[1][1]], b = [P[2][0] - P[1][0], P[2][1] - P[1][1]];
          const deg = Math.atan2(Math.abs(a[0] * b[1] - a[1] * b[0]), a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI;
          Mb.show([{ what: T('t.angle.1fd704', 'Angle', '角度'), x: deg, dim: 'deg', where: wh }, { what: T('t.the-other-side.8fbb25', 'The other side', '外側'), x: 360 - deg, dim: 'deg', table: false }], note);
        }
        V.draw();
        return;
      }
      if (mode === 'circ') {
        let best = null;
        for (const e of doc.ents) {
          if (!layerOn(e)) continue;
          if (e.t === 'circle') { const d = Math.abs(Math.hypot(w[0] - e.c[0], w[1] - e.c[1]) - e.r); if (d <= tol && (!best || d < best.d)) best = { d, c: e.c, r: e.r, full: true }; }
          for (const A1 of arcsOf(e)) { const d = dArc(w, A1); if (d <= tol && (!best || d < best.d)) best = { d, c: A1.c, r: A1.r, A1 }; }
        }
        if (!best) { st.sel = null; Mb.say(T('t.no-circle-or-arc-there-tap.51e054', 'No circle or arc there: tap on its line', 'そこに円や円弧がありません。線の上をタップしてください')); V.draw(); return; }
        st.sel = best;
        const vals = [{ what: T('t.diameter.8314fd', 'Diameter', '直径') + ' ⌀', x: 2 * best.r, dim: 1, unit: u(), where: TF('t.centre.138ed9', 'center {0}', '中心 {0}', fmtPt(best.c)) }, { what: T('t.radius.e5aaea', 'Radius', '半径') + ' r', x: best.r, dim: 1, unit: u() }];
        if (best.full) vals.push({ what: T('t.circumference.7851ea', 'Circumference', '円周'), x: 2 * Math.PI * best.r, dim: 1, unit: u(), table: false });
        else vals.push({ what: T('t.arc-length.a38527', 'Arc length', '円弧の長さ'), x: best.r * Math.abs(best.A1.th), dim: 1, unit: u() }, { what: T('t.angle-of-the-arc.32e8ab', 'Angle of the arc', '円弧の角度'), x: Math.abs(best.A1.th) * 180 / Math.PI, dim: 'deg', table: false });
        vals.push({ what: T('t.centre.16e544', 'Center', '中心'), dim: 'pt', p: best.c, unit: u(), table: false });
        Mb.show(vals);
        V.draw();
        return;
      }
      if (mode === 'area') {
        // (an outline being tapped: a corner more, or closed on its first point)
        if (st.poly && !st.done) {
          const q = snapAt(x, y), f = V.toScreen(st.poly[0].p);
          if (st.poly.length >= 3 && Math.hypot(f[0] - x, f[1] - y) <= SNAP_PX) {
            st.done = true;
            const P = st.poly.map((s) => s.p);
            let s2 = 0, per = 0; for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length]; s2 += a[0] * b[1] - b[0] * a[1]; per += Math.hypot(b[0] - a[0], b[1] - a[1]); }
            Mb.show([{ what: T('t.area.2745de', 'Area', '面積'), x: Math.abs(s2) / 2, dim: 2, unit: u(), where: TF('t.corners.3f55ed', '{0} corners', '角 {0} 個', P.length) }, { what: T('t.length-around.239700', 'Perimeter', '周の長さ'), x: per, dim: 1, unit: u() }]);
          } else { st.poly.push(q); Mb.say(TF('t.corners-tap-the-first-one.797261', '{0} corners: tap the first one again to close the outline', '角 {0} 個。最初の点をもう一度タップすると閉じます', st.poly.length)); }
          V.draw();
          return;
        }
        let best = null;
        for (const e of doc.ents) {
          if (!layerOn(e)) continue;
          const m = shapeMeasure(e);
          if (!m) continue;
          const inside = e.t === 'circle' ? Math.hypot(w[0] - e.c[0], w[1] - e.c[1]) <= e.r : inPoly(w, e.pts);
          if (inside && (!best || m.area < best.m.area)) best = { e, m };
        }
        if (best) {
          st.sel = best.e.t === 'circle' ? { c: best.e.c, r: best.e.r, full: true } : { pts: best.e.pts };
          st.poly = null; st.done = true;
          Mb.show([{ what: T('t.area.2745de', 'Area', '面積'), x: best.m.area, dim: 2, unit: u(), approx: best.m.approx, sig: (best.m.sig || [])[0], where: best.e.layer || '' }, { what: T('t.length-around.239700', 'Perimeter', '周の長さ'), x: best.m.per, dim: 1, unit: u(), approx: best.m.approx, sig: (best.m.sig || [])[1] }],
            T('t.the-shape-that-holds-the.394652', 'The shape that holds the point tapped (its holes not taken away)', 'タップした点を囲む図形です（中の穴は引いていません）'));
        } else {
          st.sel = null; st.done = false; st.poly = [snapAt(x, y)];
          Mb.say(T('t.not-inside-a-closed-shape-an.932de4', 'Not inside a closed shape: an outline is started; tap its next corners', '閉じた図形の内側ではありません。輪郭を始めます。次の角をタップしてください'));
        }
        V.draw();
      }
    }
    // the points and the shape picked, over the drawing
    V.paintMarks = (g, X, Y) => {
      const cs = getComputedStyle(document.documentElement), pick = cs.getPropertyValue('--pick').trim() || '#e11d48', acc = cs.getPropertyValue('--accent').trim() || '#2563eb';
      g.save();
      g.lineWidth = 2.5; g.strokeStyle = acc;
      const S2 = st.sel;
      if (S2 && S2.pts) { g.beginPath(); S2.pts.forEach((p, i) => (i ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p)))); g.closePath(); g.globalAlpha = 0.18; g.fillStyle = acc; g.fill(); g.globalAlpha = 1; g.stroke(); }
      else if (S2) {
        g.beginPath();
        if (S2.full) g.arc(X(S2.c), Y(S2.c), S2.r * V.k, 0, 2 * Math.PI); else g.arc(X(S2.c), Y(S2.c), S2.r * V.k, -S2.A1.a0, -(S2.A1.a0 + S2.A1.th), S2.A1.th > 0);
        g.stroke();
        g.beginPath(); g.moveTo(X(S2.c), Y(S2.c)); const ang = S2.full ? 0 : S2.A1.a0 + S2.A1.th / 2; g.lineTo(X([S2.c[0] + S2.r * Math.cos(ang), 0]), Y([0, S2.c[1] + S2.r * Math.sin(ang)])); g.setLineDash([4, 3]); g.lineWidth = 1.5; g.stroke(); g.setLineDash([]);
      }
      const pts = st.poly || st.pts;
      if (pts.length > 1) { g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(X(q.p), Y(q.p)) : g.moveTo(X(q.p), Y(q.p)))); if (st.poly && st.done) g.closePath(); g.strokeStyle = pick; g.lineWidth = 2; g.stroke(); }
      for (const q of pts) {
        const x = X(q.p), y = Y(q.p);
        g.fillStyle = pick; g.strokeStyle = '#fff'; g.lineWidth = 1.5;
        g.beginPath();
        if (q.kind === 'end') g.rect(x - 5, y - 5, 10, 10); else if (q.kind === 'mid') { g.moveTo(x, y - 6); g.lineTo(x + 6, y + 5); g.lineTo(x - 6, y + 5); g.closePath(); } else g.arc(x, y, 5, 0, 2 * Math.PI);
        g.fill(); g.stroke();
      }
      g.restore();
    };
    return Mb;
  }

  // ---- 3D: the values of a model, and measuring on its vertices and edges (on the mesh drawn: every vertex of it is a vertex of the file)
  function weightOf(doc, mat) {
    const st = doc.stats;
    if (!st.closed || !(st.vol > 0)) return null;
    const rho = mat.k === 'own' ? A.density('own', mat.own) : A.density(mat.k);
    if (!(rho > 0)) return { err: true };
    const cm3 = (st.volX !== undefined ? st.volX : st.vol) * Math.pow(MM[doc.base || doc.unit] / 10, 3), g = cm3 * rho;
    return { kg: g / 1000, g };
  }
  // ((2.0.0, the review of 12-07, 5) the surface and the volume of a STEP or IGES: from the exact faces when every face is known (planes,
  // cylinders, spheres), else from the triangles with the digits that their error leaves (their error said under the value)
  const sigOf = (e) => (e > 0 ? Math.max(3, Math.min(SIG, Math.floor(-Math.log10(e)) + 1)) : SIG);
  const pctOf = (e) => fmtN(Math.max(e * 100, 0.01), 1) + A.PCT;
  function areaVal(doc) {
    const st = doc.stats, B = doc.brep;
    if (!B) return { x: st.area, dim: 2, unit: doc.unit, approx: true };
    if (st.areaX !== undefined) return { x: st.areaX, dim: 2, unit: doc.unit, approx: false };
    return { x: B.faces.reduce((a, f) => a + f.area, 0), dim: 2, unit: doc.unit, approx: true, sig: sigOf(st.areaErr), err: st.areaErr };
  }
  function volVal(doc) {
    const st = doc.stats;
    if (st.volX !== undefined) return { x: st.volX, dim: 3, unit: doc.unit, approx: true };
    return { x: st.vol, dim: 3, unit: doc.unit, approx: true, sig: doc.brep ? sigOf(st.volErr) : undefined, err: doc.brep ? st.volErr : undefined };
  }
  // the values block (in the panel of the file and in the 3D view): size, surface, volume, centroid, weight with a material
  function valuesBox(doc, onChange) {
    const box = el('div', { class: 'cad-vals' });
    const mat = doc.mat || (doc.mat = { k: 'aluminium', own: '' });
    const sel = el('select', { class: 'cad-mat', 'aria-label': T('t.material-density.9890dd', 'Material (density)', '材料（密度）') });
    for (const [k, label] of A.densities()) sel.append(el('option', { value: k, text: label }));
    sel.append(el('option', { value: 'own', text: T('t.another-density.99ee86', 'Another density…', 'ほかの密度…') }));
    sel.value = mat.k;
    const own = el('input', { class: 'cad-own', 'data-bk': 'pos', inputmode: 'decimal', placeholder: 'g/cm³', 'aria-label': T('t.density-g-cm.50fe8d', 'Density (g/cm³)', '密度（g/cm³）'), value: mat.own, hidden: mat.k !== 'own' });
    QC.ui.wholeChoice(sel); // ((2.2.1, UI-18) the material whole where its row is narrow (320 px with the text at 200 %))
    const rows = el('div', { class: 'cad-vrows' });
    const draw = () => {
      rows.textContent = '';
      const st = doc.stats, b = st.box, u = doc.unit, name = doc.name || doc.format;
      const row = (what, v, extra) => {
        const V = v ? valOf(v) : null;
        const r = A.tapButton({ class: 'geo-row cad-vrow' }, () => { if (V && V.expr) A.resultSheet({ title: what, expr: V.expr, shown: V.text, value: { asShown: 'measured: the digits shown are the ones the drawing gives' }, note: name + ': ' + what }); else if (V) { A.copyText(V.text); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); } });
        r.append(el('span', { class: 'geo-name', text: what }), el('span', { class: 'geo-val', text: V ? V.text : extra || '—' }));
        if (V && extra) r.append(el('small', { class: 'cad-vx', text: extra }));
        rows.append(r);
      };
      row(T('t.width-x.ca3d08', 'Width (x)', '幅（x）'), { x: b[1] - b[0], dim: 1, unit: u });
      row(T('t.depth-y.fae730', 'Depth (y)', '奥行き（y）'), { x: b[3] - b[2], dim: 1, unit: u });
      row(T('t.height-z.305e92', 'Height (z)', '高さ（z）'), { x: b[5] - b[4], dim: 1, unit: u });
      const Bp = doc.brep;
      const offBy = (v) => (v.err ? TF('t.the-round-faces-are-drawn.765974', 'The round faces are drawn with triangles: it may be off by up to about {0}', '丸い面を三角形で表した値なので、最大で約 {0} ずれることがあります', pctOf(v.err)) : '');
      if (Bp) {
        // (STEP: the surface as the sum of its faces, exact when every face is; the holes and the outside round faces by their diameters)
        const av = areaVal(doc);
        row(T('t.surface-area.412007', 'Surface area', '表面積'), av, offBy(av));
        const rowsD = (list, what) => {
          const byD = new Map();
          for (const h of list) { const k = Number(h.d.toPrecision(9)); byD.set(k, (byD.get(k) || 0) + 1); }
          for (const [dd, n] of [...byD.entries()].sort((p, q) => p[0] - q[0])) row(what(n), { x: dd, dim: 1, unit: u });
          return byD.size;
        };
        if (!rowsD(Bp.holes, (n) => TF('t.holes.afe766', 'Hole diameter (× {0})', '穴の直径（× {0}）', n))) row(T('t.holes.056d0c', 'Holes', '穴'), null, Bp.faces.some((f) => f.kind === 'cyl' && f.hole) ? T('t.none.3c6b18', '(none)', '（なし）') : T('t.none-no-round-face-looking.dcc645', 'None (no round face looking toward its axis)', 'なし（軸のほうを向いた丸い面がありません）'));
        rowsD(Bp.bosses || [], (n) => TF('t.outside-round.f3b21d', 'Outer diameter (× {0})', '外側の丸の直径（× {0}）', n));
      } else row(T('t.surface-area.412007', 'Surface area', '表面積'), { x: st.area, dim: 2, unit: u, approx: true });
      if (st.closed) {
        const vv = volVal(doc);
        row(T('t.volume.3b18e8', 'Volume', '体積'), vv, offBy(vv));
        // (a coordinate nearer 0 than what the sums leave is 0: a twentieth of the error of a STEP's triangles, a billionth of the size)
        const sz = Math.max(b[1] - b[0], b[3] - b[2], b[5] - b[4]) || 1, eps = Math.max(st.zeroEps || 0, sz * 1e-9);
        row(T('t.centroid.c52a89', 'Centroid', '重心'), st.centroid ? { dim: 'pt', p: st.centroid.map((x) => (Math.abs(x) < eps ? 0 : x)), unit: u } : null);
        const w = weightOf(doc, mat);
        if (w && !w.err) row(T('t.weight.69c0b8', 'Weight', '重さ'), w.kg >= 1 ? { x: w.kg, dim: 'kg', unit: 'kg', approx: true } : { x: w.g, dim: 'kg', unit: 'g', approx: true }, mat.k !== 'own' && mat.k !== 'water' ? T('t.a-typical-density.1bc698', '(a typical density)', '（密度は目安）') : '');
        else row(T('t.weight.69c0b8', 'Weight', '重さ'), null, T('t.type-the-density-g-cm.f7b54a', 'Type the density (g/cm³)', '密度（g/cm³）を入れてください'));
      } else row(T('t.volume.3b18e8', 'Volume', '体積'), null, T('t.not-a-closed-shape-no-volume.46c9b2', 'Not a closed shape: no volume, centroid or weight', '閉じていない形なので、体積・重心・重さは出せません'));
    };
    sel.addEventListener('change', () => { mat.k = sel.value; own.hidden = mat.k !== 'own'; draw(); if (onChange) onChange(); });
    own.addEventListener('input', () => { mat.own = own.value; draw(); if (onChange) onChange(); });
    box.append(el('div', { class: 'cad-mtitle', text: T('t.values-on-all-the-triangles.36a328', 'Values (on all the triangles)', '値（すべての三角形で）') }), rows,
      el('div', { class: 'cad-matrow' }, el('span', { class: 'geo-lbl', text: TC('matter', 't.material.d81697', 'Material', '材料') }), sel, own),
      el('div', { class: 'form-hint', text: T('t.a-mesh-is-flat-faces.27b594', 'A mesh is flat faces standing for the surface of the part: its values are close (≈), not exact. Volume, centroid and weight need a closed shape.', 'メッシュは部品の表面を平らな面で表したものなので、値は近似値（≈）です。体積・重心・重さは閉じた形でだけ出せます。') }));
    draw();
    box.redraw = draw;
    return box;
  }
  // the edges of the mesh drawn where its faces meet at more than 30° (and its open edges): for picking an edge
  function creasesOf(doc) {
    if (doc.cr) return doc.cr;
    const V = doc.disp.v, Tt = doc.disp.t, n = V.length / 11, wid = new Int32Array(n), map = new Map(), P = [];
    for (let i = 0; i < n; i++) { const k = V[i * 11] + ',' + V[i * 11 + 1] + ',' + V[i * 11 + 2]; let id = map.get(k); if (id === undefined) { id = P.length; map.set(k, id); P.push([V[i * 11], V[i * 11 + 1], V[i * 11 + 2]]); } wid[i] = id; }
    const m = P.length, E = new Map(), fn = [];
    for (let t = 0; t < Tt.length; t += 3) {
      const a = wid[Tt[t]], b = wid[Tt[t + 1]], c = wid[Tt[t + 2]];
      const u = [P[b][0] - P[a][0], P[b][1] - P[a][1], P[b][2] - P[a][2]], w = [P[c][0] - P[a][0], P[c][1] - P[a][1], P[c][2] - P[a][2]];
      const N = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(N[0], N[1], N[2]) || 1;
      const f = fn.length; fn.push([N[0] / L, N[1] / L, N[2] / L]);
      for (const [x, y] of [[a, b], [b, c], [c, a]]) { if (x === y) continue; const k = x < y ? x * m + y : y * m + x; const e = E.get(k); if (e) e.push(f); else E.set(k, [f]); }
    }
    const cos30 = Math.cos(30 * Math.PI / 180), edges = [], adj = new Map();
    for (const [k, F] of E) {
      const x = Math.floor(k / m), y = k - x * m;
      const sharp = F.length !== 2 || fn[F[0]][0] * fn[F[1]][0] + fn[F[0]][1] * fn[F[1]][1] + fn[F[0]][2] * fn[F[1]][2] < cos30;
      if (!sharp) continue;
      const id = edges.length;
      edges.push({ a: x, b: y, n: F.map((f) => fn[f]) });
      for (const v of [x, y]) { const l = adj.get(v); if (l) l.push(id); else adj.set(v, [id]); }
    }
    return (doc.cr = { P, edges, adj });
  }
  function measure3d(Md, doc) {
    const u = () => doc.unit;
    const st = { pts: [], chain: null, done: false };
    const B = doc.brep; // (STEP, IGES: the faces and edges of the solid)
    const MODES = [['dist', T('t.distance.423208', 'Distance', '距離'), T('t.tap-two-vertices-of-the.2d6431', 'Tap two vertices of the model', 'モデルの頂点を 2 つタップします')],
      ['edge', TC('CAD', 't.edge.8440b9', 'Edge', '辺'), T('t.tap-an-edge-its-length-a.690094', 'Tap an edge: its length (a straight edge), or its diameter (a round one, such as a hole)', '辺をタップします：まっすぐな辺は長さ、穴のような丸い辺は直径')]]
      .concat(B ? [['face', T('t.face.203bc6', 'Face', '面'), T('t.tap-a-face-its-area-a-hole.282c70', 'Tap a face: its area; a hole or a round face, its diameter', '面をタップします：面積。穴や丸い面は直径も')]] : [])
      .concat([['ang', T('t.angle.1fd704', 'Angle', '角度'), T('t.tap-three-vertices-one-end.b8612f', 'Tap three vertices: one end, the corner, the other end', '頂点を 3 つタップします：片方の端、角、もう片方の端')],
        ['pt', T('t.point.f79a28', 'Point', '座標'), T('t.tap-a-vertex-its-coordinates.026b73', 'Tap a vertex: its coordinates', '頂点をタップします：その座標')]]);
    const Mb = measureBox({ modes: MODES, name: () => doc.name, onMode: () => { st.pts = []; st.chain = null; st.face = null; st.done = false; A.redraw3d(); } });
    const span = () => { const b = doc.stats.box; return Math.max(b[1] - b[0], b[3] - b[2], b[5] - b[4]) || 1; };
    const cutKeeps = (p) => { const C = Md.cut; return !C.on || C.side * (p[C.axis] - C.value()) <= span() * 1e-9; };
    // (the 3D view projects in parallel: P3 is p → J p + o. The direction toward the eye in the model's axes: where the depth falls and the
    // place on the screen stays)
    function eyeDir(P3) {
      // (the images of the three axes are the columns a[0], a[1], a[2]; J·d = (0, 0, −1) by Cramer's rule)
      const o = P3([0, 0, 0]), a = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => { const q = P3(e); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]]; });
      const m3 = (c0, c1, c2) => c0[0] * (c1[1] * c2[2] - c2[1] * c1[2]) - c1[0] * (c0[1] * c2[2] - c2[1] * c0[2]) + c2[0] * (c0[1] * c1[2] - c1[1] * c0[2]);
      const det = m3(a[0], a[1], a[2]), r = [0, 0, -1];
      if (!det) return null;
      const d = [m3(r, a[1], a[2]) / det, m3(a[0], r, a[2]) / det, m3(a[0], a[1], r) / det], L = Math.hypot(d[0], d[1], d[2]) || 1;
      return [d[0] / L, d[1] / L, d[2] / L];
    }
    // does the ray from p toward the eye meet a triangle of the mesh drawn (further than eps)?
    function hidden(p, d, eps) {
      const M = Md.drawn || { v: doc.disp.v, t: doc.disp.t }, V = M.v, Tt = M.t;
      for (let t = 0; t < Tt.length; t += 3) {
        const a = Tt[t] * 11, b = Tt[t + 1] * 11, c = Tt[t + 2] * 11;
        const e1x = V[b] - V[a], e1y = V[b + 1] - V[a + 1], e1z = V[b + 2] - V[a + 2], e2x = V[c] - V[a], e2y = V[c + 1] - V[a + 1], e2z = V[c + 2] - V[a + 2];
        const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x, det = e1x * px + e1y * py + e1z * pz;
        if (Math.abs(det) < 1e-20) continue;
        const inv = 1 / det, sx = p[0] - V[a], sy = p[1] - V[a + 1], sz = p[2] - V[a + 2], uu = (sx * px + sy * py + sz * pz) * inv;
        if (uu < -1e-9 || uu > 1 + 1e-9) continue;
        const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, vv = (d[0] * qx + d[1] * qy + d[2] * qz) * inv;
        if (vv < -1e-9 || uu + vv > 1 + 1e-9) continue;
        if ((e2x * qx + e2y * qy + e2z * qz) * inv > eps) return true;
      }
      return false;
    }
    // a vertex near the tap that the eye sees (its normal toward the eye, nothing in front of it), the nearest to the finger
    function pickVertex(x, y) {
      const P3 = Md.P3, V = doc.disp.v, eps = span() * 0.01, R2 = 22 * 22, d = eyeDir(P3), cand = [];
      for (let o = 0; o < V.length; o += 11) {
        const p = [V[o], V[o + 1], V[o + 2]], s = P3(p), d2 = (s[0] - x) ** 2 + (s[1] - y) ** 2;
        if (d2 > R2 || !cutKeeps(p)) continue;
        const q = P3([p[0] + V[o + 3] * eps, p[1] + V[o + 4] * eps, p[2] + V[o + 5] * eps]);
        if (!(q[2] < s[2])) continue;
        cand.push({ p, d2 });
      }
      cand.sort((a, b) => a.d2 - b.d2);
      for (const c of cand.slice(0, 24)) if (!d || !hidden(c.p, d, span() * 1e-5)) return c;
      return null;
    }
    function pickEdge(x, y) {
      const P3 = Md.P3, C = creasesOf(doc), eps = span() * 0.01, d = eyeDir(P3), cand = [];
      for (let i = 0; i < C.edges.length; i++) {
        const e = C.edges[i], A3 = C.P[e.a], B3 = C.P[e.b];
        if (!cutKeeps(A3) || !cutKeeps(B3)) continue;
        const a = P3(A3), b = P3(B3), dd = dSeg([x, y], a, b);
        if (dd > SNAP_PX) continue;
        // (the point of the edge nearest the finger)
        const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0;
        const m = [A3[0] + (B3[0] - A3[0]) * t, A3[1] + (B3[1] - A3[1]) * t, A3[2] + (B3[2] - A3[2]) * t], zm = P3(m)[2];
        if (!e.n.some((N) => P3([m[0] + N[0] * eps, m[1] + N[1] * eps, m[2] + N[2] * eps])[2] < zm)) continue;
        cand.push({ i, m, dd });
      }
      cand.sort((a, b) => a.dd - b.dd);
      for (const c of cand.slice(0, 24)) if (!d || !hidden(c.m, d, span() * 1e-5)) return c.i;
      return -1;
    }
    // the straight edge through it (its pieces in one line), or the loop it is part of
    function edgeOf(i) {
      const C = creasesOf(doc), P = C.P, e0 = C.edges[i];
      const dir = (a, b) => { const d = [P[b][0] - P[a][0], P[b][1] - P[a][1], P[b][2] - P[a][2]], L = Math.hypot(d[0], d[1], d[2]) || 1; return [d[0] / L, d[1] / L, d[2] / L]; };
      const cos1 = Math.cos(Math.PI / 180);
      const walk = (from, to, d) => {
        const out = [to];
        let prev = from, cur = to, guard = 0;
        for (;;) {
          if (guard++ > 100000) break;
          const next = (C.adj.get(cur) || []).map((k) => C.edges[k]).map((e) => (e.a === cur ? e.b : e.a)).find((w) => w !== prev && dir(cur, w).reduce((s, x, k) => s + x * d[k], 0) > cos1);
          if (next === undefined) break;
          out.push(next); prev = cur; cur = next;
        }
        return out;
      };
      const d = dir(e0.a, e0.b), fw = walk(e0.a, e0.b, d), bw = walk(e0.b, e0.a, d.map((x) => -x));
      const line = bw.reverse().concat(fw);
      if (line.length > 2 && window.CADP().straight(line.map((k) => P[k]))) return { kind: 'line', pts: line.map((k) => P[k]) };
      // a loop: each of its vertices on two of these edges
      const loop = [e0.a, e0.b];
      let prev = e0.a, cur = e0.b, shut = false;
      for (let g = 0; g < 100000; g++) {
        const ks = C.adj.get(cur) || [];
        if (ks.length !== 2) break;
        const e = C.edges[ks[0]].a === prev || C.edges[ks[0]].b === prev ? C.edges[ks[1]] : C.edges[ks[0]], w = e.a === cur ? e.b : e.a;
        if (w === e0.a) { shut = true; break; }
        loop.push(w); prev = cur; cur = w;
      }
      if (!shut || loop.length < 6) return { kind: 'line', pts: [P[e0.a], P[e0.b]] };
      const L = loop.map((k) => P[k]), o = window.CADP().loopOf(L);
      return o.kind === 'corners' ? { kind: 'line', pts: [P[e0.a], P[e0.b]] } : Object.assign({ pts: L }, o);
    }
    // (STEP: the point of the model under the finger, nearest the eye: a ray against the triangles of the file)
    function pickFace(x, y) {
      const P3 = Md.P3, d = eyeDir(P3);
      if (!d) return -1;
      const o = P3([0, 0, 0]), a = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => { const q = P3(e); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]]; });
      const m3 = (c0, c1, c2) => c0[0] * (c1[1] * c2[2] - c2[1] * c1[2]) - c1[0] * (c0[1] * c2[2] - c2[1] * c0[2]) + c2[0] * (c0[1] * c1[2] - c1[1] * c0[2]);
      const det = m3(a[0], a[1], a[2]), r = [x - o[0], y - o[1], -o[2]];
      if (!det) return -1;
      const p0 = [m3(r, a[1], a[2]) / det, m3(a[0], r, a[2]) / det, m3(a[0], a[1], r) / det], far = span() * 10, org = [p0[0] + d[0] * far, p0[1] + d[1] * far, p0[2] + d[2] * far], dir = [-d[0], -d[1], -d[2]];
      const V = doc.pos;
      let best = Infinity, face = -1;
      for (let t = 0; t < doc.faceOf.length; t++) {
        const o9 = t * 9, e1 = [V[o9 + 3] - V[o9], V[o9 + 4] - V[o9 + 1], V[o9 + 5] - V[o9 + 2]], e2 = [V[o9 + 6] - V[o9], V[o9 + 7] - V[o9 + 1], V[o9 + 8] - V[o9 + 2]];
        const pv = [dir[1] * e2[2] - dir[2] * e2[1], dir[2] * e2[0] - dir[0] * e2[2], dir[0] * e2[1] - dir[1] * e2[0]], dt = e1[0] * pv[0] + e1[1] * pv[1] + e1[2] * pv[2];
        if (Math.abs(dt) < 1e-20) continue;
        const inv = 1 / dt, sv = [org[0] - V[o9], org[1] - V[o9 + 1], org[2] - V[o9 + 2]], uu = (sv[0] * pv[0] + sv[1] * pv[1] + sv[2] * pv[2]) * inv;
        if (uu < 0 || uu > 1) continue;
        const qv = [sv[1] * e1[2] - sv[2] * e1[1], sv[2] * e1[0] - sv[0] * e1[2], sv[0] * e1[1] - sv[1] * e1[0]], vv = (dir[0] * qv[0] + dir[1] * qv[1] + dir[2] * qv[2]) * inv;
        if (vv < 0 || uu + vv > 1) continue;
        const tt = (e2[0] * qv[0] + e2[1] * qv[1] + e2[2] * qv[2]) * inv;
        if (tt > 0 && tt < best && cutKeeps([org[0] + dir[0] * tt, org[1] + dir[1] * tt, org[2] + dir[2] * tt])) { best = tt; face = doc.faceOf[t]; }
      }
      return face;
    }
    // (STEP: the edge of the solid near the finger that the eye sees)
    function pickBrepEdge(x, y) {
      const P3 = Md.P3, d = eyeDir(P3), cand = [];
      B.edges.forEach((e, i) => {
        let best = null;
        for (let k = 1; k < e.pts.length; k++) {
          const A3 = e.pts[k - 1], B3 = e.pts[k];
          if (!cutKeeps(A3) || !cutKeeps(B3)) continue;
          const a = P3(A3), b = P3(B3), dd = dSeg([x, y], a, b);
          if (dd <= SNAP_PX && (!best || dd < best.dd)) { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0; best = { dd, m: [A3[0] + (B3[0] - A3[0]) * t, A3[1] + (B3[1] - A3[1]) * t, A3[2] + (B3[2] - A3[2]) * t] }; }
        }
        if (best) cand.push({ i, dd: best.dd, m: best.m });
      });
      cand.sort((p, q) => p.dd - q.dd);
      for (const c of cand.slice(0, 24)) if (!d || !hidden(c.m, d, span() * 1e-5)) return c.i;
      return -1;
    }
    Md.tap = (x, y) => {
      const mode = Mb.mode;
      if (!mode || !Md.P3) return false;
      if (mode === 'face' && B) {
        const f = pickFace(x, y), F = f >= 0 ? B.faces[f] : null;
        st.face = F;
        if (!F) { Mb.say(T('t.no-face-there-tap-on-the.4cb085', 'No face there: tap on the model', 'そこに面がありません。モデルの上をタップしてください')); A.redraw3d(); return true; }
        const vals = [];
        if (F.kind === 'cyl') {
          const hole = B.holes.find((h) => h.faces.indexOf(F.id) >= 0);
          vals.push({ what: (F.hole && hole ? T('t.hole-diameter.293db2', 'Hole: diameter', '穴：直径') : F.hole ? T('t.round-hollow-diameter.729788', 'Round hollow: diameter', '丸いくぼみ：直径') : T('t.round-face-diameter.00cc85', 'Round face: diameter', '丸い面：直径')) + ' ⌀', x: 2 * F.r, dim: 1, unit: u(), where: TF('t.centre.138ed9', 'center {0}', '中心 {0}', fmtPt(F.c)) },
            { what: F.hole && hole ? T('t.depth-of-the-hole.64d4f9', 'Depth of the hole', '穴の深さ') : T('t.length-along-its-axis.ca6422', 'Length along its axis', '軸の向きの長さ'), x: hole ? hole.len : F.len, dim: 1, unit: u(), table: !!(F.hole && hole) },
            { what: T('t.angle-around.a6c4bc', 'Sweep angle', '回る角度'), x: F.sweep * 180 / Math.PI, dim: 'deg', table: false });
        } else if (F.kind === 'sph') vals.push({ what: (F.hollow ? T('t.round-hollow-diameter.729788', 'Round hollow: diameter', '丸いくぼみ：直径') : T('t.sphere-diameter.d53d26', 'Sphere: diameter', '球面：直径')) + ' ⌀', x: 2 * F.r, dim: 1, unit: u(), where: TF('t.centre.138ed9', 'center {0}', '中心 {0}', fmtPt(F.c)) });
        else if (F.kind === 'plane') vals.push({ what: T('t.flat-face.5999fc', 'Flat face', '平らな面'), dim: 'pt', p: F.n.map((v) => Math.round(v * 1e9) / 1e9), raw: true, unit: T('t.its-normal.c0fe8f', '(its normal)', '（法線）'), table: false });
        vals.unshift({ what: T('t.area-of-the-face.ceb0d0', 'Area of the face', '面の面積'), x: F.area, dim: 2, unit: u(), approx: !F.exact, where: F.kind === 'cyl' ? T('t.round-face.4b9ecd', 'round face', '丸い面') : F.kind === 'sph' ? T('t.spherical-face.fc63dd', 'spherical face', '球面') : F.kind === 'plane' ? T('t.flat-face.4999ae', 'flat face', '平らな面') : T('t.curved-face.f42037', 'curved face', '曲面') });
        Mb.show(vals, F.exact ? '' : T('t.a-curved-face-its-area-from.baf286', 'A curved face: its area from its triangles (close)', '曲面なので、面積は三角形から求めた近似値です'));
        A.redraw3d();
        return true;
      }
      if (mode === 'edge' && B) {
        const i = pickBrepEdge(x, y), E = i >= 0 ? B.edges[i] : null;
        if (!E) { st.chain = null; Mb.say(T('t.no-edge-there-tap-on-an-edge.39bf5f', 'No edge there: tap on an edge of the model', 'そこに辺がありません。モデルの辺をタップしてください')); A.redraw3d(); return true; }
        st.chain = { kind: E.closed ? 'loop' : 'line', pts: E.pts };
        const a = E.pts[0], b = E.pts[E.pts.length - 1];
        if (E.kind === 'line') Mb.show([{ what: TC('CAD', 't.edge.8440b9', 'Edge', '辺'), x: E.len, dim: 1, unit: u(), where: fmtPt(a) + ' – ' + fmtPt(b) }]);
        else if (E.kind === 'circle') Mb.show([{ what: T('t.round-edge-diameter.b207a4', 'Round edge: diameter', '丸い辺：直径') + ' ⌀', x: 2 * E.r, dim: 1, unit: u(), where: TF('t.centre.138ed9', 'center {0}', '中心 {0}', fmtPt(E.c)) }, { what: T('t.length-around.239700', 'Perimeter', '周の長さ'), x: E.len, dim: 1, unit: u(), table: false }]);
        else if (E.kind === 'arc') Mb.show([{ what: T('t.arc-length.a38527', 'Arc length', '円弧の長さ'), x: E.len, dim: 1, unit: u(), where: TF('t.centre.138ed9', 'center {0}', '中心 {0}', fmtPt(E.c)) }, { what: T('t.radius.e5aaea', 'Radius', '半径') + ' r', x: E.r, dim: 1, unit: u() }, { what: T('t.angle-of-the-arc.32e8ab', 'Angle of the arc', '円弧の角度'), x: E.sweep * 180 / Math.PI, dim: 'deg', table: false }]);
        else Mb.show([{ what: T('t.edge-a-curve.800e7a', 'Edge (a curve)', '辺（曲線）'), x: E.len, dim: 1, unit: u(), approx: true, where: fmtPt(a) + ' – ' + fmtPt(b) }]);
        A.redraw3d();
        return true;
      }
      if (mode === 'edge') {
        const i = pickEdge(x, y);
        if (i < 0) { st.chain = null; Mb.say(T('t.no-edge-there-tap-on-an-edge.39bf5f', 'No edge there: tap on an edge of the model', 'そこに辺がありません。モデルの辺をタップしてください')); A.redraw3d(); return true; }
        const E = edgeOf(i);
        st.chain = E;
        if (E.kind === 'line') { const a = E.pts[0], b = E.pts[E.pts.length - 1]; Mb.show([{ what: TC('CAD', 't.edge.8440b9', 'Edge', '辺'), x: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), dim: 1, unit: u(), approx: true, where: fmtPt(a) + ' – ' + fmtPt(b) }]); }
        else if (E.kind === 'round') Mb.show([{ what: T('t.round-edge-diameter.b207a4', 'Round edge: diameter', '丸い辺：直径') + ' ⌀', x: 2 * E.r, dim: 1, unit: u(), approx: true, where: TF('t.centre.138ed9', 'center {0}', '中心 {0}', fmtPt(E.c)) }, { what: T('t.length-around.239700', 'Perimeter', '周の長さ'), x: E.per, dim: 1, unit: u(), approx: true, table: false }],
          T('t.the-diameter-of-the-circle.7f229e', 'The diameter of the circle through the corners of the edge (a mesh has straight pieces)', '辺の角を通る円の直径です（メッシュは直線の組み合わせです）'));
        else Mb.show([{ what: T('t.edge-all-around.48b77d', 'Closed edge', '一周の辺'), x: E.per, dim: 1, unit: u(), approx: true, where: '' }]);
        A.redraw3d();
        return true;
      }
      const need = mode === 'dist' ? 2 : mode === 'ang' ? 3 : 1;
      const v = pickVertex(x, y);
      if (!v) { Mb.say(T('t.no-vertex-there-tap-nearer-a.829ab7', 'No vertex there: tap nearer a corner of the model (it measures on its vertices)', 'そこに頂点がありません。モデルの角の近くをタップしてください（頂点で測ります）')); return true; }
      if (st.done) { st.pts = []; st.done = false; }
      st.pts.push(v.p);
      if (st.pts.length < need) { Mb.say(TF('t.point.73a991', 'Point {0}: {1}', '{0} 点目：{1}', st.pts.length, fmtPt(v.p))); A.redraw3d(); return true; }
      st.done = true;
      const P = st.pts, wh = P.map((p) => fmtPt(p)).join(' – ');
      if (mode === 'pt') Mb.show([{ what: T('t.point.f79a28', 'Point', '座標'), dim: 'pt', p: P[0], unit: u() }]);
      else if (mode === 'dist') {
        const d = [0, 1, 2].map((k) => P[1][k] - P[0][k]);
        Mb.show([{ what: T('t.distance.423208', 'Distance', '距離'), x: Math.hypot(d[0], d[1], d[2]), dim: 1, unit: u(), approx: true, where: wh }].concat(['Δx', 'Δy', 'Δz'].map((w, k) => ({ what: w, x: Math.abs(d[k]), dim: 1, unit: u(), approx: true, table: false }))));
      } else {
        const a = [0, 1, 2].map((k) => P[0][k] - P[1][k]), b = [0, 1, 2].map((k) => P[2][k] - P[1][k]);
        const cr = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
        Mb.show([{ what: T('t.angle.1fd704', 'Angle', '角度'), x: Math.atan2(Math.hypot(cr[0], cr[1], cr[2]), a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) * 180 / Math.PI, dim: 'deg', approx: true, where: wh }]);
      }
      A.redraw3d();
      return true;
    };
    // the points and the edge picked, over the model
    Md.marks = (g, P3) => {
      const cs = getComputedStyle(document.documentElement), pick = cs.getPropertyValue('--pick').trim() || '#e11d48';
      g.save();
      if (st.face) {
        // (the face picked: its triangles filled a little)
        const V = doc.pos;
        g.beginPath();
        for (let t = st.face.first; t <= st.face.last; t++) { const a = P3([V[t * 9], V[t * 9 + 1], V[t * 9 + 2]]), b = P3([V[t * 9 + 3], V[t * 9 + 4], V[t * 9 + 5]]), c = P3([V[t * 9 + 6], V[t * 9 + 7], V[t * 9 + 8]]); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.closePath(); }
        g.globalAlpha = 0.45; g.fillStyle = pick; g.fill(); g.globalAlpha = 1;
      }
      if (st.chain) { g.beginPath(); st.chain.pts.forEach((p, i) => { const s = P3(p); if (i) g.lineTo(s[0], s[1]); else g.moveTo(s[0], s[1]); }); if (st.chain.kind !== 'line') g.closePath(); g.strokeStyle = pick; g.lineWidth = 3.5; g.lineJoin = 'round'; g.stroke(); }
      const S3 = st.pts.map(P3);
      if (S3.length > 1) { g.beginPath(); S3.forEach((s, i) => (i ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]))); g.strokeStyle = pick; g.lineWidth = 2; g.stroke(); }
      for (const s of S3) { g.beginPath(); g.arc(s[0], s[1], 5, 0, 2 * Math.PI); g.fillStyle = pick; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); }
      g.restore();
      return { pts: st.pts.length, chain: st.chain ? st.chain.kind : '', face: st.face ? st.face.id : -1 };
    };
    return Mb;
  }

  // a STEP file (AP214) of a plate 80 × 50 × 10 with four holes ⌀8.6 and one ⌀22, made here: planes and cylinders, the edges lines and circles
  function plateStep() {
    const W = 80, D = 50, H = 10, HOLES = [[15, 15, 4.3], [65, 15, 4.3], [15, 35, 4.3], [65, 35, 4.3], [40, 25, 11]], out = [];
    let n = 0;
    const E = (s) => { n++; out.push('#' + n + '=' + s + ';'); return '#' + n; };
    const f = (x) => { const t = String(Number(x.toPrecision(10))); return /[.e]/.test(t) ? t : t + '.'; };
    const P = (x, y, z) => E("CARTESIAN_POINT('',(" + f(x) + ',' + f(y) + ',' + f(z) + '))');
    const Dr = (x, y, z) => E("DIRECTION('',(" + f(x) + ',' + f(y) + ',' + f(z) + '))');
    const AX = (p, z, x) => E("AXIS2_PLACEMENT_3D(''," + P(...p) + ',' + Dr(...z) + ',' + Dr(...x) + ')');
    const app = E("APPLICATION_CONTEXT('automotive design')");
    E("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000," + app + ')');
    const pc = E("PRODUCT_CONTEXT(''," + app + ",'mechanical')");
    const prod = E("PRODUCT('QCalc plate','QCalc plate','',(" + pc + '))');
    const pdf = E("PRODUCT_DEFINITION_FORMATION('',''," + prod + ')');
    const pdc = E("PRODUCT_DEFINITION_CONTEXT('part definition'," + app + ",'design')");
    const pds = E("PRODUCT_DEFINITION_SHAPE('',''," + E("PRODUCT_DEFINITION('design',''," + pdf + ',' + pdc + ')') + ')');
    const lu = E('(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))'), au = E('(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))'), su = E('(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())');
    const unc = E("UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-07)," + lu + ",'distance_accuracy_value','confusion accuracy')");
    const gctx = E('(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((' + unc + '))GLOBAL_UNIT_ASSIGNED_CONTEXT((' + lu + ',' + au + ',' + su + "))REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))");
    const V = new Map(), key = (p) => p.join(',');
    for (const x of [0, W]) for (const y of [0, D]) for (const z of [0, H]) V.set(key([x, y, z]), E("VERTEX_POINT(''," + P(x, y, z) + ')'));
    const EC = new Map();
    const edge = (a, b) => {
      if (EC.has(key(a) + '|' + key(b))) return [EC.get(key(a) + '|' + key(b)), true];
      if (EC.has(key(b) + '|' + key(a))) return [EC.get(key(b) + '|' + key(a)), false];
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d);
      const e = E("EDGE_CURVE(''," + V.get(key(a)) + ',' + V.get(key(b)) + ',' + E("LINE(''," + P(...a) + ',' + E("VECTOR(''," + Dr(...d.map((t) => t / L)) + ',' + f(L) + ')') + ')') + ',.T.)');
      EC.set(key(a) + '|' + key(b), e);
      return [e, true];
    };
    const loop = (pts) => E("EDGE_LOOP('',(" + pts.map((p, i) => { const [e, s] = edge(p, pts[(i + 1) % pts.length]); return E("ORIENTED_EDGE('',*,*," + e + ',' + (s ? '.T.' : '.F.') + ')'); }).join(',') + '))');
    const holes = HOLES.map(([cx, cy, r]) => {
      const vt = E("VERTEX_POINT(''," + P(cx + r, cy, H) + ')'), vb = E("VERTEX_POINT(''," + P(cx + r, cy, 0) + ')');
      const ct = E("EDGE_CURVE(''," + vt + ',' + vt + ',' + E("CIRCLE(''," + AX([cx, cy, H], [0, 0, 1], [1, 0, 0]) + ',' + f(r) + ')') + ',.T.)');
      const cb = E("EDGE_CURVE(''," + vb + ',' + vb + ',' + E("CIRCLE(''," + AX([cx, cy, 0], [0, 0, 1], [1, 0, 0]) + ',' + f(r) + ')') + ',.T.)');
      const seam = E("EDGE_CURVE(''," + vb + ',' + vt + ',' + E("LINE(''," + P(cx + r, cy, 0) + ',' + E("VECTOR(''," + Dr(0, 0, 1) + ',' + f(H) + ')') + ')') + ',.T.)');
      const oe = (e, sg) => E("ORIENTED_EDGE('',*,*," + e + ',' + sg + ')');
      const lp = E("EDGE_LOOP('',(" + [oe(seam, '.T.'), oe(ct, '.T.'), oe(seam, '.F.'), oe(cb, '.F.')].join(',') + '))');
      const face = E("ADVANCED_FACE('',(" + E("FACE_OUTER_BOUND(''," + lp + ',.T.)') + '),' + E("CYLINDRICAL_SURFACE(''," + AX([cx, cy, 0], [0, 0, 1], [1, 0, 0]) + ',' + f(r) + ')') + ',.F.)');
      return { ct, cb, face, oe };
    });
    const faces = [];
    const face = (pts, nrm, inner) => {
      const bounds = [E("FACE_OUTER_BOUND(''," + loop(pts) + ',.T.)')].concat((inner || []).map((l) => E("FACE_BOUND(''," + l + ',.T.)')));
      faces.push(E("ADVANCED_FACE('',(" + bounds.join(',') + '),' + E("PLANE(''," + AX(pts[0], nrm, Math.abs(nrm[0]) < 0.5 ? [1, 0, 0] : [0, 1, 0]) + ')') + ',.T.)'));
    };
    face([[0, 0, 0], [0, D, 0], [W, D, 0], [W, 0, 0]], [0, 0, -1], holes.map((h) => E("EDGE_LOOP('',(" + h.oe(h.cb, '.T.') + '))')));
    face([[0, 0, H], [W, 0, H], [W, D, H], [0, D, H]], [0, 0, 1], holes.map((h) => E("EDGE_LOOP('',(" + h.oe(h.ct, '.F.') + '))')));
    face([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]], [0, -1, 0]);
    face([[W, D, 0], [0, D, 0], [0, D, H], [W, D, H]], [0, 1, 0]);
    face([[0, D, 0], [0, 0, 0], [0, 0, H], [0, D, H]], [-1, 0, 0]);
    face([[W, 0, 0], [W, D, 0], [W, D, H], [W, 0, H]], [1, 0, 0]);
    for (const h of holes) faces.push(h.face);
    const solid = E("MANIFOLD_SOLID_BREP('QCalc plate'," + E("CLOSED_SHELL('',(" + faces.join(',') + '))') + ')');
    E('SHAPE_DEFINITION_REPRESENTATION(' + pds + ',' + E("ADVANCED_BREP_SHAPE_REPRESENTATION('',(" + solid + ',' + AX([0, 0, 0], [0, 0, 1], [1, 0, 0]) + '),' + gctx + ')') + ')');
    const txt = "ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('A plate with five holes, a sample of QCalc'),'2;1');\nFILE_NAME('qcalc-plate.step','2026-12-06T00:00:00',('QCalc'),(''),'','QCalc sample','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));\nENDSEC;\nDATA;\n" + out.join('\n') + '\nENDSEC;\nEND-ISO-10303-21;\n';
    return new TextEncoder().encode(txt);
  }

  // ------------------------------------------------------------ samples (own drawings, made here)
  function sample(k) {
    if (k === 'plate') {
      const L = ['0', 'SECTION', '2', 'HEADER', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC', '0', 'SECTION', '2', 'TABLES', '0', 'TABLE', '2', 'LAYER',
        '0', 'LAYER', '2', 'OUTLINE', '62', '7', '70', '0', '0', 'LAYER', '2', 'HOLES', '62', '1', '70', '0', '0', 'LAYER', '2', 'DIMS', '62', '3', '70', '0', '0', 'LAYER', '2', 'TEXT', '62', '5', '70', '0', '0', 'ENDTAB', '0', 'ENDSEC',
        '0', 'SECTION', '2', 'BLOCKS', '0', 'BLOCK', '2', 'BOLT_HOLE', '10', '0', '20', '0', '0', 'CIRCLE', '8', '0', '10', '0', '20', '0', '40', '4.5', '0', 'ENDBLK', '0', 'ENDSEC',
        '0', 'SECTION', '2', 'ENTITIES',
        // an outline 120 × 80 with a rounded corner (bulge) and a slot
        '0', 'LWPOLYLINE', '8', 'OUTLINE', '90', '6', '70', '1', '10', '0', '20', '0', '10', '110', '20', '0', '42', '0.414213562', '10', '120', '20', '10', '10', '120', '20', '80', '10', '0', '20', '80', '10', '0', '20', '0',
        '0', 'INSERT', '8', 'HOLES', '2', 'BOLT_HOLE', '10', '15', '20', '15', '70', '2', '71', '2', '44', '90', '45', '50',
        '0', 'CIRCLE', '8', 'HOLES', '10', '60', '20', '40', '40', '16',
        '0', 'ARC', '8', 'OUTLINE', '10', '60', '20', '40', '40', '24', '50', '20', '51', '160',
        '0', 'LINE', '8', 'DIMS', '10', '0', '20', '-8', '11', '120', '21', '-8',
        '0', 'TEXT', '8', 'DIMS', '10', '60', '20', '-6', '40', '4', '1', '120', '72', '1', '11', '60', '21', '-6',
        '0', 'TEXT', '8', 'TEXT', '10', '4', '20', '72', '40', '5', '1', 'PLATE t6 %%c32',
        '0', 'ENDSEC', '0', 'EOF'];
      load('sample-plate.dxf', new TextEncoder().encode(L.join('\n')));
    } else if (k === 'part') {
      load('sample-part.stl', plateStl());
    } else if (k === 'step') {
      load('sample-plate.step', plateStep());
    } else if (k === 'logo') {
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="50mm" viewBox="0 0 80 50"><g id="frame"><rect x="2" y="2" width="76" height="46" rx="0" stroke="#1e88e5" fill="none"/></g>'
        + '<g id="mark" transform="translate(40 25)"><circle cx="0" cy="0" r="15" stroke="#f4511e" fill="none"/><path d="M -10 0 L 0 -10 L 10 0 Q 0 14 -10 0 Z" stroke="#2e7d32" fill="none"/></g>'
        + '<g id="text"><text x="40" y="46" font-size="5" text-anchor="middle">QCALC</text></g></svg>';
      load('sample-logo.svg', new TextEncoder().encode(svg));
    }
  }

  window.QCAD = {
    open(api, arg) {
      A = api;
      const p = A.panel('cad', T('t.cad-drawings-and-models.90db13', 'CAD drawings and models', 'CAD の図面とモデル'), (pp) => build(pp));
      S.p = p;
      // (the free trial: said at the top while it lasts, and over when the tool is closed)
      p.onClose = () => { S.left = (S.left || 0) + 1; A.cadClosed(); };
      if (S.ui) S.ui.trial.hidden = !A.trialOn();
      if (arg && arg.sample) sample(arg.sample);
      else if (S.view) requestAnimationFrame(() => S.view.draw());
      return p;
    },
    load: (name, bytes) => load(name, bytes),
    // ((2.1.0, feature/filament-viewer) the whole mesh of the file (not the one made smaller for the screen), for the realistic view
    fullMesh: () => fullMesh(),
    // (whether the tool is open: its panel shown)
    isOpen: () => !!(S.p && S.p.node && S.p.node.classList.contains('open') && S.ui),
    // ((2.1.0, feature/tech-status) whether occt-import-js was loaded for a STEP or IGES file: the list "Technologies in use")
    occtLoaded: () => !!occtFiles,
    error: (x) => showError(x),
    // (a file being taken from the phone in parts: how much)
    progress: (t) => { if (S.ui) hold(t); },
    _: { readSvg, shapeMeasure, pathPts, parseTransform, bbox, clipMesh, plateStl, plateStep, state: S }
  };
})();
