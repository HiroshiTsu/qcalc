'use strict';
/* QCalc 2.0.0 (group 4) — CAD drawings and models: a file of a drawing (DXF, SVG) drawn with its layers, which can be turned off and on,
 * in the units of the file ($INSUNITS, or the size of the SVG), moved and zoomed with the fingers. Read by app.js when the tool opens
 * (loadCAD); the readers are in cadp.js, run in a Web Worker so that a big file does not stop the screen. */
(function () {
  let A = null; // the parts of app.js (cadApi)
  const T = (en, ja) => A.tr(en, ja), TF = (en, ja, ...a) => A.trf(en, ja, ...a);
  const el = (...a) => A.el(...a);
  const NS = 'http://www.w3.org/2000/svg';
  const fin = (x) => typeof x === 'number' && isFinite(x);
  const MAXB = 64 * 1024 * 1024;
  const MM = { mm: 1, cm: 10, m: 1000, km: 1e6, in: 25.4, ft: 304.8, yd: 914.4, mi: 1609344, µm: 1e-3, nm: 1e-6, dm: 100, mil: 0.0254, µin: 2.54e-5, Å: 1e-7 };
  const UNIT_CHOICES = ['mm', 'cm', 'm', 'in', 'ft'];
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
      worker.onerror = () => { for (const [, j] of wjobs) { clearTimeout(j.timer); const x = new Error('worker'); x.code = 'worker'; j.rej(x); } wjobs.clear(); };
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
      wjobs.set(id, { res, rej, timer });
      w.postMessage(Object.assign({ id }, msg), transfer || []);
    });
  }

  // ------------------------------------------------------------ SVG (on the page: DOMParser, nothing of it put into the page)
  // a transform attribute → [a, b, c, d, e, f]
  function parseTransform(s) {
    let M = [1, 0, 0, 1, 0, 0];
    const mul = (P, Q) => [P[0] * Q[0] + P[2] * Q[1], P[1] * Q[0] + P[3] * Q[1], P[0] * Q[2] + P[2] * Q[3], P[1] * Q[2] + P[3] * Q[3], P[0] * Q[4] + P[2] * Q[5] + P[4], P[1] * Q[4] + P[3] * Q[5] + P[5]];
    const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
    let m;
    while ((m = re.exec(s || ''))) {
      const a = m[2].split(/[\s,]+/).filter(Boolean).map(Number);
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
    const tok = String(d || '').match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || [];
    const out = [];
    let i = 0, cmd = '', cur = [0, 0], start = [0, 0], sub = null, lastC = null, lastQ = null;
    const num = () => Number(tok[i++]);
    const isNum = () => i < tok.length && !/[a-zA-Z]/.test(tok[i]);
    const add = (p) => { if (!sub) { sub = { pts: [cur.slice()], closed: false }; out.push(sub); } sub.pts.push(p); cur = p; };
    const cubic = (p0, p1, p2, p3) => { const n = 16; for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; add([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } };
    const quad = (p0, p1, p2) => { const n = 12; for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; add([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]); } };
    const arc = (p0, rx, ry, phi, fa, fs, p1) => {
      // (the endpoint form turned into the centre form, SVG 1.1 F.6.5)
      rx = Math.abs(rx); ry = Math.abs(ry);
      if (!rx || !ry) { add(p1); return; }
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
      const n = Math.max(4, Math.ceil(Math.abs(dt) / (Math.PI / 24)));
      for (let k = 1; k <= n; k++) { const t = t1 + dt * k / n; add([cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c]); }
    };
    let guard = 0;
    while (i < tok.length && guard++ < 2e6) {
      if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++];
      const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
      const P = (x, y) => (rel ? [cur[0] + x, cur[1] + y] : [x, y]);
      if (C === 'M') { const p = P(num(), num()); sub = { pts: [p], closed: false }; out.push(sub); cur = p; start = p; cmd = rel ? 'l' : 'L'; lastC = lastQ = null; continue; }
      if (C === 'Z') { if (sub) { sub.closed = true; } cur = start; sub = null; lastC = lastQ = null; continue; }
      if (!isNum()) { i++; continue; }
      if (C === 'L') { add(P(num(), num())); lastC = lastQ = null; }
      else if (C === 'H') { const x = num(); add([rel ? cur[0] + x : x, cur[1]]); lastC = lastQ = null; }
      else if (C === 'V') { const y = num(); add([cur[0], rel ? cur[1] + y : y]); lastC = lastQ = null; }
      else if (C === 'C') { const p0 = cur, p1 = P(num(), num()), p2 = P(num(), num()), p3 = P(num(), num()); cubic(p0, p1, p2, p3); lastC = p2; lastQ = null; }
      else if (C === 'S') { const p0 = cur, p1 = lastC ? [2 * p0[0] - lastC[0], 2 * p0[1] - lastC[1]] : p0, p2 = P(num(), num()), p3 = P(num(), num()); cubic(p0, p1, p2, p3); lastC = p2; lastQ = null; }
      else if (C === 'Q') { const p0 = cur, p1 = P(num(), num()), p2 = P(num(), num()); quad(p0, p1, p2); lastQ = p1; lastC = null; }
      else if (C === 'T') { const p0 = cur, p1 = lastQ ? [2 * p0[0] - lastQ[0], 2 * p0[1] - lastQ[1]] : p0, p2 = P(num(), num()); quad(p0, p1, p2); lastQ = p1; lastC = null; }
      else if (C === 'A') { const rx = num(), ry = num(), phi = num() * Math.PI / 180, fa = num(), fs = num(), p1 = P(num(), num()); arc(cur, rx, ry, phi, !!fa, !!fs, p1); lastC = lastQ = null; }
      else i++;
    }
    return out.filter((s) => s.pts.length > 1 && s.pts.every((p) => fin(p[0]) && fin(p[1])));
  }
  const LEN = { mm: 1, cm: 10, in: 25.4, pt: 25.4 / 72, pc: 25.4 / 6, px: 25.4 / 96, '': 25.4 / 96 };
  function readSvg(text) {
    if (text.length > 20 * 1024 * 1024) { const e = new Error('too-big'); e.code = 'too-big'; throw e; }
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml'), root = doc.documentElement;
    if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.getElementsByTagName('parsererror').length) { const e = new Error('svg-broken'); e.code = 'svg-broken'; throw e; }
    // the size of a user unit in mm: width and its unit against the viewBox (no unit: CSS pixels, 1/96 in)
    const vb = (root.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number), wAttr = /^\s*([\d.]+)\s*(mm|cm|in|pt|pc|px)?\s*$/.exec(root.getAttribute('width') || '');
    let mmPer = 25.4 / 96;
    if (wAttr && vb.length === 4 && vb[2] > 0) mmPer = Number(wAttr[1]) * LEN[wAttr[2] || ''] / vb[2];
    else if (wAttr && wAttr[2]) mmPer = LEN[wAttr[2]];
    const ents = [], layers = {};
    const layerOf = (n) => { if (!layers[n]) layers[n] = { name: n, color: '', on: true, n: 0 }; return layers[n]; };
    const styleOf = (e, k) => { const st = (e.getAttribute('style') || '').split(';').map((x) => x.split(':')).find((x) => x[0] && x[0].trim() === k); return st ? st[1].trim() : e.getAttribute(k); };
    let count = 0;
    // y turned up (SVG goes down) and the units in mm
    const Mroot = mulM([mmPer, 0, 0, -mmPer, 0, 0], [1, 0, 0, 1, -(vb[0] || 0), -(vb[1] || 0)]);
    const push = (o) => { ents.push(o); count++; if (count > 300000) { const x = new Error('too-many'); x.code = 'too-many'; throw x; } };
    function walk(node, M, layer, color, depth) {
      if (depth > 40) return;
      for (const e of Array.from(node.children)) {
        const tag = e.localName;
        if (/^(script|style|foreignObject|image|defs|symbol|clipPath|mask|pattern|marker|metadata|title|desc)$/i.test(tag)) continue;
        if (styleOf(e, 'display') === 'none' || styleOf(e, 'visibility') === 'hidden') continue;
        const MM2 = mulM(M, parseTransform(e.getAttribute('transform')));
        const stroke = styleOf(e, 'stroke'), col = stroke && stroke !== 'none' && /^#[0-9a-f]{3,8}$|^rgb/i.test(stroke) ? stroke : color;
        const n = (a) => { const v = Number(e.getAttribute(a)); return fin(v) ? v : 0; };
        let L = layer;
        if (tag === 'g') {
          if (depth === 0) L = e.getAttribute('inkscape:label') || e.getAttributeNS('http://www.inkscape.org/namespaces/inkscape', 'label') || e.getAttribute('id') || layer;
          walk(e, MM2, L, col, depth + 1);
          continue;
        }
        if (tag === 'svg') { walk(e, MM2, L, col, depth + 1); continue; }
        const base = { layer: L, color: col || '', dim: null };
        const lay = layerOf(L);
        const polyOf = (pts, closed, curve) => { const q = pts.map((p) => apM(MM2, p)); if (q.length > 1) { push(Object.assign({ t: 'poly', pts: q, closed, curve: !!curve }, base)); lay.n++; } };
        const uniform = Math.abs(Math.hypot(MM2[0], MM2[1]) - Math.hypot(MM2[2], MM2[3])) < 1e-9 * Math.hypot(MM2[0], MM2[1]) && Math.abs(MM2[0] * MM2[2] + MM2[1] * MM2[3]) < 1e-12 * (MM2[0] * MM2[0] + MM2[1] * MM2[1] + 1);
        if (tag === 'line') { push(Object.assign({ t: 'line', a: apM(MM2, [n('x1'), n('y1')]), b: apM(MM2, [n('x2'), n('y2')]) }, base)); lay.n++; }
        else if (tag === 'rect') { const x = n('x'), y = n('y'), w = n('width'), h = n('height'); if (w > 0 && h > 0) polyOf([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true); }
        else if (tag === 'circle' || tag === 'ellipse') {
          const cx = n('cx'), cy = n('cy'), rx = tag === 'circle' ? n('r') : n('rx'), ry = tag === 'circle' ? n('r') : n('ry');
          if (!(rx > 0 && ry > 0)) continue;
          if (rx === ry && uniform) { push(Object.assign({ t: 'circle', c: apM(MM2, [cx, cy]), r: rx * Math.hypot(MM2[0], MM2[1]) }, base)); lay.n++; }
          else { const pts = []; for (let k = 0; k < 96; k++) { const t = 2 * Math.PI * k / 96; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } polyOf(pts, true, true); }
        } else if (tag === 'polyline' || tag === 'polygon') {
          const a = (e.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number), pts = [];
          for (let k = 0; k + 1 < a.length; k += 2) if (fin(a[k]) && fin(a[k + 1])) pts.push([a[k], a[k + 1]]);
          polyOf(pts, tag === 'polygon');
        } else if (tag === 'path') { for (const sp of pathPts(e.getAttribute('d'))) polyOf(sp.pts, sp.closed, sp.pts.length > 8); }
        else if (tag === 'text') {
          const s = (e.textContent || '').trim();
          if (!s) continue;
          const fsz = Number(String(styleOf(e, 'font-size') || '16').replace(/px$/, '')) || 16;
          push(Object.assign({ t: 'text', p: apM(MM2, [n('x'), n('y')]), h: fsz * 0.72 * Math.hypot(MM2[2], MM2[3]), rot: Math.atan2(-MM2[1], MM2[0]) * -1, s: s.slice(0, 500), hal: styleOf(e, 'text-anchor') === 'middle' ? 1 : styleOf(e, 'text-anchor') === 'end' ? 2 : 0 }, base));
          lay.n++;
        }
      }
    }
    walk(root, Mroot, 'SVG', '', 0);
    return { kind: '2d', format: 'SVG', ents, layers: Object.values(layers).filter((L) => L.n > 0), unit: 'mm', unitCode: 4, svgScale: mmPer };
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
      else if (e.t === 'poly') for (const p of e.pts) P(p);
      else if (e.t === 'text') P(e.p);
    }
    return x0 <= x1 ? [x0, x1, y0, y1] : null;
  }

  // ------------------------------------------------------------ the 2D view: a canvas moved and zoomed with the fingers
  function view2d(doc) {
    const cv = el('canvas', { class: 'cad-cv', role: 'img', 'aria-label': T('The drawing', '図面') });
    const wrap = el('div', { class: 'cad-wrap' }, cv);
    const V = { cv, wrap, k: 1, ox: 0, oy: 0, marks: [], onTap: null };
    const layerOn = (e) => { const L = doc.layerMap[e.layer]; return !L || L.on; };
    V.fit = () => {
      const b = bbox(doc.ents, layerOn) || bbox(doc.ents) || [0, 1, 0, 1], W = wrap.clientWidth || 320, H = wrap.clientHeight || 300;
      const w = Math.max(b[1] - b[0], 1e-9), h = Math.max(b[3] - b[2], 1e-9);
      V.k = Math.min((W - 24) / w, (H - 24) / h);
      V.ox = W / 2 - (b[0] + b[1]) / 2 * V.k; V.oy = H / 2 + (b[2] + b[3]) / 2 * V.k;
      V.draw();
    };
    V.toScreen = (p) => [V.ox + p[0] * V.k, V.oy - p[1] * V.k];
    V.toWorld = (x, y) => [(x - V.ox) / V.k, (V.oy - y) / V.k];
    V.draw = () => {
      const W = wrap.clientWidth || 320, H = wrap.clientHeight || 300, dpr = window.devicePixelRatio || 1;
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
      const prev = pts.get(e.pointerId), cur = [e.clientX, e.clientY];
      pts.set(e.pointerId, cur);
      if (pts.size === 1) { V.ox += cur[0] - prev[0]; V.oy += cur[1] - prev[1]; moved += Math.abs(cur[0] - prev[0]) + Math.abs(cur[1] - prev[1]); V.draw(); }
      else if (pts.size === 2 && pinch) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = cv.getBoundingClientRect(), m = [(a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top], m0 = [pinch.m[0] - r.left, pinch.m[1] - r.top];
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
        if (V.onTap) V.onTap(e.clientX - r.left, e.clientY - r.top);
      }
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, f = Math.exp(-e.deltaY * 0.0015); V.ox = x - (x - V.ox) * f; V.oy = y - (y - V.oy) * f; V.k *= f; V.draw(); }, { passive: false });
    return V;
  }

  // ------------------------------------------------------------ the panel
  const fmtN = (x, d) => A.groupText(A.toDisplay(String(Number(Number(x).toPrecision(d || 6))))).replace(/-/g, '−');
  function errText(x) {
    const c = x && x.code;
    const M = {
      'dxf-binary': T('This DXF is binary: save it again as an ASCII DXF', 'バイナリ形式の DXF です。ASCII 形式の DXF で保存し直してください'),
      'dxf-broken': T('This DXF could not be read (a broken file?)', 'この DXF は読めませんでした（壊れたファイル？）'),
      'svg-broken': T('This SVG could not be read (a broken file?)', 'この SVG は読めませんでした（壊れたファイル？）'),
      'too-many': T('Too many shapes in this file (up to 300,000)', '図形が多すぎます（30 万個まで）'),
      'too-big': T('The file is too big (up to 64 MB)', 'ファイルが大きすぎます（64 MB まで）'),
      dwg: T('DWG files cannot be read: save the drawing as DXF in your CAD program (“Save as” → DXF) and open that', 'DWG ファイルは読めません。CAD ソフトで DXF として保存し（「名前を付けて保存」→ DXF）、それを開いてください'),
      timeout: T('Reading the file took too long and was stopped', 'ファイルの読み込みに時間がかかりすぎたため止めました'),
      kind: T('This kind of file cannot be read (DXF, SVG, STL, OBJ and PLY can)', 'この種類のファイルは読めません（DXF・SVG・STL・OBJ・PLY が読めます）'),
      'too-many-tris': T('Too many triangles in this file (up to 1,000,000)', '三角形が多すぎます（100 万個まで）'),
      'too-many-verts': T('Too many vertices in this file (up to 3,000,000)', '頂点が多すぎます（300 万個まで）'),
      'no-triangles': T('This file has no triangles', 'このファイルには三角形がありません'),
      'stl-size': T('This STL could not be read: its size does not match its number of triangles (a file cut short?)', 'この STL は読めませんでした。大きさが三角形の数と合いません（途中で切れたファイル？）'),
      'stl-broken': T('This STL could not be read (a broken file?)', 'この STL は読めませんでした（壊れたファイル？）'),
      'obj-index': T('This OBJ uses vertices that it does not have (a broken file?)', 'この OBJ は、ない頂点を使っています（壊れたファイル？）'),
      'ply-broken': T('This PLY could not be read (a broken file?)', 'この PLY は読めませんでした（壊れたファイル？）'),
      'bad-number': T('The file has numbers that cannot be used (not a number, or infinite)', 'ファイルに使えない数（数でない値や無限大）があります')
    };
    return M[c] || T('The file could not be read', 'ファイルを読めませんでした');
  }
  function build(p) {
    p.body.textContent = '';
    const open = A.tapButton({ class: 'btn cad-open', text: '📂 ' + T('Open a file…', 'ファイルを開く…') }, () => A.pickCad());
    const ex = el('div', { class: 'cad-ex' }, el('span', { class: 'it-ex-l', text: T('Try:', '例：') }),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'plate', text: T('A plate (DXF)', '板（DXF）') }, () => sample('plate')),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'logo', text: T('A logo (SVG)', 'ロゴ（SVG）') }, () => sample('logo')),
      A.tapButton({ class: 'chip cad-sample', 'data-s': 'part', text: T('A part (STL)', '部品（STL）') }, () => sample('part')));
    const info = el('div', { class: 'cad-info', 'aria-live': 'polite' }), msg = el('div', { class: 'cad-msg', role: 'alert' });
    const area = el('div', { class: 'cad-area' });
    p.body.append(el('div', { class: 'cad-top' }, open, ex), msg, info, area,
      el('div', { class: 'form-hint cad-hint', text: T('DXF (lines, circles, arcs, polylines, splines, texts, dimensions, blocks, layers) and SVG drawings. Drag to move, pinch or use the wheel to zoom, tap twice to see all. The units come from the file ($INSUNITS of a DXF, the size of an SVG); choose others when the file has none.', 'DXF（線・円・円弧・ポリライン・スプライン・文字・寸法・ブロック・レイヤー）と SVG の図面。ドラッグで移動、ピンチかホイールで拡大・縮小、2 回タップで全体。単位はファイルから（DXF の $INSUNITS、SVG の大きさ）。ファイルにないときは選べます。') }),
      el('div', { class: 'form-hint cad-hint', text: T('STL, OBJ and PLY models open in the 3D view: turn and zoom them with the fingers, and cut them with “Section”.', 'STL・OBJ・PLY のモデルは 3D の画面で開きます。指で回したり拡大したりでき、「断面」で切って見られます。') }));
    S.ui = { info, msg, area };
  }
  function showError(x) { if (!S.ui) return; S.ui.msg.textContent = errText(x); S.ui.msg.hidden = false; }
  // a file read: bytes and its name
  async function load(name, bytes) {
    if (!S.ui) return;
    S.ui.msg.textContent = ''; S.ui.msg.hidden = true;
    if (bytes.length > MAXB) { showError({ code: 'too-big' }); return; }
    const C = window.CADP(), kind = C.kindOf(name, bytes);
    if (kind === 'dwg') { showError({ code: 'dwg' }); return; }
    S.ui.info.textContent = T('Reading…', '読み込み中…');
    let doc;
    try {
      if (kind === 'svg') doc = readSvg(C.decodeText(bytes));
      else if (kind === 'dxf') doc = await job({ op: 'read', name, bytes }, [], 60000);
      else if (kind === 'stl' || kind === 'obj' || kind === 'ply') doc = await job({ op: 'read', name, bytes, target: DISP_TRIS, lo: LO_TRIS }, [], 120000);
      else { const x = new Error('kind'); x.code = 'kind'; throw x; }
    } catch (x) { S.ui.info.textContent = ''; showError(x); return; }
    doc.name = String(name || '').slice(0, 120);
    if (doc.kind === '3d') show3d(doc);
    else { S.model = null; show2d(doc); }
  }
  function show2d(doc) {
    doc.layerMap = {};
    for (const L of doc.layers) doc.layerMap[L.name] = L;
    doc.fileUnit = doc.unit;
    if (!doc.unit) doc.unit = 'mm';
    S.doc = doc;
    const { info, area } = S.ui;
    area.textContent = '';
    const b = bbox(doc.ents);
    const unitRow = el('div', { class: 'cad-units', role: 'radiogroup', 'aria-label': T('Units', '単位') }, el('span', { class: 'geo-lbl', text: T('Units', '単位') }));
    for (const u of UNIT_CHOICES) unitRow.append(A.tapButton({ class: 'chip cad-unit' + (doc.unit === u ? ' on' : ''), 'data-u': u, role: 'radio', 'aria-checked': String(doc.unit === u), text: u }, () => { doc.unit = u; for (const c of unitRow.querySelectorAll('.cad-unit')) { const on = c.dataset.u === u; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); } drawInfo(); }));
    const drawInfo = () => {
      info.textContent = '';
      const size = b ? fmtN(b[1] - b[0]) + ' × ' + fmtN(b[3] - b[2]) + ' ' + doc.unit : '—';
      info.append(el('div', { class: 'cad-name', text: doc.name || doc.format }),
        el('div', { class: 'cad-sub', text: [doc.format, TF('{0} shapes', '図形 {0} 個', A.groupText(String(doc.ents.length))), TF('{0} layers', 'レイヤー {0}', doc.layers.length), TF('size {0}', '大きさ {0}', size)].join(' · ') }),
        el('div', { class: 'cad-sub', text: doc.fileUnit ? TF('Units of the file: {0}', 'ファイルの単位：{0}', doc.fileUnit) : T('The file says no units: mm is assumed (choose below)', 'ファイルに単位がないので mm とします（下で選べます）') }));
    };
    drawInfo();
    const lay = el('div', { class: 'cad-layers', role: 'group', 'aria-label': T('Layers', 'レイヤー') });
    const V = view2d(doc);
    S.view = V;
    for (const L of doc.layers) {
      const c = A.tapButton({ class: 'chip cad-layer' + (L.on ? ' on' : ''), 'data-layer': L.name, 'aria-pressed': String(L.on) }, () => { L.on = !L.on; c.classList.toggle('on', L.on); c.setAttribute('aria-pressed', String(L.on)); V.draw(); });
      c.append(el('i', { class: 'cad-dot', style: L.color ? 'background:' + L.color : '' }), L.name + ' (' + L.n + ')');
      lay.append(c);
    }
    const fitB = A.tapButton({ class: 'btn cad-fit', text: T('See all', '全体') }, () => V.fit());
    area.append(unitRow, doc.layers.length > 1 ? el('div', { class: 'cad-lrow' }, el('span', { class: 'geo-lbl', text: T('Layers', 'レイヤー') }), lay) : '', V.wrap, el('div', { class: 'tool-acts cad-acts' }, fitB));
    requestAnimationFrame(() => V.fit());
  }

  // ------------------------------------------------------------ 3D: a mesh (STL, OBJ, PLY) in the 3D view of the app (the same drawing
  // as the solids of "Shapes": turned and zoomed with the fingers, see-through, the set views), with a cut along x, y or z
  // (the most triangles drawn: more are drawn with fewer, and measured on all. The 3D view projects each corner itself, made for some
  // ten thousand triangles: a mesh of 75,000 took 36 ms of it a frame on a desktop. While it is turned, no more than LO_TRIS.)
  const DISP_TRIS = 40000, LO_TRIS = 12000;
  const AXN = ['x', 'y', 'z'];
  function sizeText(doc) { const b = doc.stats.box; return fmtN(b[1] - b[0]) + ' × ' + fmtN(b[3] - b[2]) + ' × ' + fmtN(b[5] - b[4]) + ' ' + doc.unit; }
  function show3d(doc) {
    doc.fileUnit = ''; // (STL, OBJ and PLY never say their units)
    doc.unit = 'mm';
    S.doc = doc;
    S.model = makeModel(doc);
    const { info, area } = S.ui, st = doc.stats;
    area.textContent = '';
    const unitRow = el('div', { class: 'cad-units', role: 'radiogroup', 'aria-label': T('Units', '単位') }, el('span', { class: 'geo-lbl', text: T('Units', '単位') }));
    for (const u of UNIT_CHOICES) unitRow.append(A.tapButton({ class: 'chip cad-unit' + (doc.unit === u ? ' on' : ''), 'data-u': u, role: 'radio', 'aria-checked': String(doc.unit === u), text: u }, () => { doc.unit = u; for (const c of unitRow.querySelectorAll('.cad-unit')) { const on = c.dataset.u === u; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); } drawInfo(); }));
    const drawInfo = () => {
      info.textContent = '';
      info.append(el('div', { class: 'cad-name', text: doc.name || doc.format }),
        el('div', { class: 'cad-sub', text: [doc.format + (doc.format === 'STL' || doc.format === 'PLY' ? (doc.binary ? ' (binary)' : ' (ASCII)') : ''), TF('{0} triangles', '三角形 {0} 個', A.groupText(String(doc.tris))), TF('size {0}', '大きさ {0}', sizeText(doc))].join(' · ') }),
        el('div', { class: 'cad-sub cad-shape', text: st.closed ? T('A closed shape (no gaps): its volume can be measured', '閉じた形（すき間なし）なので、体積を測れます')
          : TF('Not a closed shape ({0} open edges, {1} edges of three faces or more, {2} turned the wrong way): no volume', '閉じていない形です（開いた辺 {0}、3 面以上の辺 {1}、向きが逆の辺 {2}）。体積は出せません', A.groupText(String(st.open)), A.groupText(String(st.bad)), A.groupText(String(st.flipped))) }),
        doc.simplified ? el('div', { class: 'cad-sub cad-simp', text: TF('Drawn with {0} of its {1} triangles; measured on all of them', '{1} 個の三角形のうち {0} 個で描き、計測はすべての三角形で行います', A.groupText(String(doc.shown)), A.groupText(String(doc.tris))) }) : '',
        el('div', { class: 'cad-sub', text: T('The file says no units: mm is assumed (choose below)', 'ファイルに単位がないので mm とします（下で選べます）') }));
    };
    drawInfo();
    const go = A.tapButton({ class: 'btn primary cad-3d', text: T('View in 3D', '3D で見る') }, () => open3d());
    area.append(unitRow, el('div', { class: 'tool-acts cad-acts' }, go));
    open3d();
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
      if (Md.cut.on && Md.cut.cm) return fast ? Md.cut.lo() : Md.cut.cm;
      return fast ? lo : full;
    };
    Md.overlay = (g, P3, o) => { Md.P3 = P3; return Md.cut.on ? Md.cut.paint(g, P3, o) : null; };
    return Md;
  }
  function open3d() {
    const doc = S.doc, Md = S.model;
    if (!doc || !Md) return;
    A.view3d({ model: Md, title: doc.name || doc.format, back: T('← Back to the file', '← ファイルに戻る'), onBack: () => A.closePanel(),
      lines: () => [doc.name || doc.format, TF('size {0}', '大きさ {0}', sizeText(doc))],
      valuesTitle: TF('The file {0}', 'ファイル {0}', doc.name || doc.format),
      hint: T('The values of the file. Cut it with “Section” under the view.', 'ファイルの値です。図の下の「断面」で切って見られます。'),
      rows: () => [{ name: T('Size', '大きさ'), text: sizeText(doc) }, { name: T('Triangles', '三角形'), text: A.groupText(String(doc.tris)) }] });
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
      if (busy) { again = true; return; }
      busy = true; again = false;
      const want = [C.axis, C.value()];
      job({ op: 'section', axis: want[0], c: want[1] }, [], 30000).then((r) => {
        busy = false;
        if (C.axis === r.axis && C.value() === r.c) { C.exact = r; if (C.onChange) C.onChange(); }
        if (again && C.on) ask();
      }, (x) => { busy = false; C.exact = { err: x.code || 'broken' }; if (C.onChange) C.onChange(); });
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
    C.label = () => AXN[C.axis] + ' = ' + fmtN(C.value()) + ' ' + doc.unit;
    C.text = () => {
      if (!C.on) return '';
      const E = C.exact;
      if (!E) return T('The cut: measuring…', '断面：計測中…');
      if (E.err) return T('The cut could not be measured', '断面を計測できませんでした');
      if (!E.loops) return T('The plane does not cut the shape here', 'この位置では形を切りません');
      const u = doc.unit;
      return TF('The cut: area ≈ {0} {1}², around ≈ {2} {1}', '断面：面積 ≈ {0} {1}²、周の長さ ≈ {2} {1}', fmtN(E.area), u, fmtN(E.per)) + (E.open ? T(' (not closed: the mesh has gaps)', '（閉じていません：メッシュにすき間があります）') : '');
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
      const p = A.panel('cad', T('CAD drawings and models', 'CAD の図面とモデル'), (pp) => build(pp));
      S.p = p;
      if (arg && arg.sample) sample(arg.sample);
      else if (S.view) requestAnimationFrame(() => S.view.draw());
      return p;
    },
    load: (name, bytes) => load(name, bytes),
    error: (x) => showError(x),
    _: { readSvg, pathPts, parseTransform, bbox, clipMesh, plateStl, state: S }
  };
})();
