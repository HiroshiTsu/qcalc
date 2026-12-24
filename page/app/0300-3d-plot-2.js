  // Its color is chosen for each graph: the hue farthest from the colors of the surfaces in the
  // picture (the hues of the cells, weighted by how colorful they are; the measured surfaces count
  // twice), so that it stands out from them. Among equally good hues, the one farthest from every
  // color (the middle of the widest gap). The gelatin is a pale shade of it, and its skin a deep one (liquidPaint).
  function volumeColor(D, cells, single, dark, vf, vg) {
    const key = [dark, single, D.series.indexOf(vf), vg ? D.series.indexOf(vg) : -1].join();
    if (Q3.volColor && Q3.volColor.D === D && Q3.volColor.key === key) return Q3.volColor;
    const bins = new Float64Array(72);
    let total = 0;
    for (const q of cells) {
      const [r, gr, b] = single ? viridis(q.t) : q.s.drawRgb || q.s.rgb;
      const mx = Math.max(r, gr, b), c = mx - Math.min(r, gr, b);
      if (c < 10) continue; // grey: no hue
      let h = mx === r ? ((gr - b) / c) % 6 : mx === gr ? (b - r) / c + 2 : (r - gr) / c + 4;
      h = (h * 60 + 360) % 360;
      const w = (c / mx) * (q.s === vf || q.s === vg ? 2 : 1);
      bins[Math.floor(h / 5) % 72] += w; total += w;
    }
    let best = 350, bestP = Infinity, bestGap = -1;
    for (let h = 0; h < 360; h += 5) {
      let p = 0, gap = 180;
      for (let b = 0; b < 72; b++) {
        if (!bins[b]) continue;
        let d = Math.abs(h - (b * 5 + 2.5));
        if (d > 180) d = 360 - d;
        if (d < 75) p += bins[b] * (1 - d / 75) * (1 - d / 75);
        if (bins[b] > total * 0.01) gap = Math.min(gap, d);
      }
      if (p < bestP - total * 1e-6 || (p <= bestP + total * 1e-6 && gap > bestGap)) { bestP = p; best = h; bestGap = gap; }
    }
    // the gelatin in a pale (pastel) shade of the hue (the box in the panel); a deep one for the edge of
    // the box (the skin, 1.9.2) and a deeper one for the shadow
    const rgb = hslRgb(best, 0.7, dark ? 0.74 : 0.72), cs = rgb.join(','), ln = hslRgb(best, 0.75, dark ? 0.5 : 0.3).join(','), deep = hslRgb(best, 0.75, dark ? 0.58 : 0.52);
    return (Q3.volColor = { D, key, hue: best, rgb, css: 'rgb(' + cs + ')', swatch: 'rgba(' + cs + ',0.5)', deep, line: 'rgba(' + ln + ',0.9)' });
  }
  // ---- the surfaces as real, smooth surfaces (1.9.2)
  // The surfaces are laid over the pixels with a depth buffer instead of being painted cell by cell
  // from back to front, so that each pixel shows what is in front: where two surfaces meet or cross
  // (the two halves of a sphere at its rim, the inside of a doughnut) there are no saw teeth from
  // cells sorted as a whole. The normal is taken at every point of the grid (from the slopes) and
  // blended across each cell, so the light changes smoothly instead of in rings of flat cells, and
  // there are no seams between the cells. The surface is lit like a smooth, glossy object: light from
  // the sky above and less from the floor, a lamp at the upper left with a highlight, and a little of
  // the bright surroundings mirrored at a slant. The lines of the grid (a coarse grid) are drawn in
  // the same pass, so the ones that are hidden stay hidden. The edges are smoothed. From 1.11.0 the
  // lamp also casts shadows, on the surfaces themselves and on the floor of the box (lampMap,
  // lampLit, floorShadow).
  // The triangles: 11 numbers for each corner (CV), x and y (CSS pixels), depth (larger is farther),
  // the normal in the camera's axes (x right, y up, z away from the eye; any length: it is blended in a
  // straight line across the triangle and then made of length 1), the color (r, g, b) and the grid
  // coordinates gi and gj (for the lines of the grid; NaN: no lines); and (1.12.0, BG19) while the graph is
  // turned, how much of the lamp reaches the corner (0 to 1), kept from the drawing before the turn.
  const CV = 12, CT = 3 * CV;
  // (feature/3d-view, WebGL 2 for every 3D view: each triangle also keeps its group, gk, the k of the buffer when it was
  // added: the number of its surface (0 to 7), 8 a solid of "Shapes" or "Solid from a profile" or the liquid of a tank,
  // 9 the container of a tank; for the see-through and the material of each)
  function triBuf(holder) {
    let a = holder && holder.triBuf;
    if (!a) { a = { f: new Float32Array(CT * 4096), n: 0 }; if (holder) holder.triBuf = a; }
    if (!a.gk) a.gk = new Uint8Array(4096);
    a.n = 0; a.k = 0;
    a.add = function (p, q, r) {
      if ((this.n + 1) * CT > this.f.length) { const b = new Float32Array(this.f.length * 2); b.set(this.f); this.f = b; }
      if (this.n + 1 > this.gk.length) { const b = new Uint8Array(this.gk.length * 2); b.set(this.gk); this.gk = b; }
      this.f.set(p, this.n * CT); this.f.set(q, this.n * CT + CV); this.f.set(r, this.n * CT + 2 * CV); this.gk[this.n] = this.k; this.n++;
    };
    return a;
  }
  // the lamp of the 3D graph, the light at the upper left in front that gives the highlight, as the
  // direction toward it in the camera's axes (x right, y up, z away from the eye), of length 1
  const LAMP = (() => { const l = Math.hypot(-0.42, 0.62, -0.66); return [-0.42 / l, 0.62 / l, -0.66 / l]; })();
  // ---- shadows from the lamp (1.11.0)
  // The surfaces as the lamp sees them, for the shadows that they cast on themselves and on each other
  // (a hill on the valley behind it, one wave on the next): looking along the light, every point of a
  // surface has a place (a, b) across the light and a distance toward it; the map keeps, for each cell
  // of a grid over (a, b), the distance of the point nearest the lamp. A point lies in the shadow when
  // the map has a point nearer the lamp in its cell. The light is parallel (the lamp far away), as the
  // projection is. tri: the triangles (triBuf.f; x and y in CSS pixels, the depth), nt their number,
  // cam: { cx, cy, S } (the screen's centre and the scale, from the box's axes to CSS pixels); the
  // cells are about one CSS pixel. C keeps the buffer. Returns the map, or null.
  function lampMap(tri, nt, cam, C) {
    const [lx, ly, lz] = LAMP;
    // two directions across the light: A level (no y), B = L × A
    let ax = lz, az = -lx;
    const al = Math.hypot(ax, az); ax /= al; az /= al;
    const bx = ly * az, by = lz * ax - lx * az, bz = -ly * ax;
    const n3 = nt * 3, pa = new Float32Array(n3), pb = new Float32Array(n3), pd = new Float32Array(n3);
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
    for (let v = 0; v < n3; v++) {
      const x = (tri[v * CV] - cam.cx) / cam.S, y = (cam.cy - tri[v * CV + 1]) / cam.S, z = tri[v * CV + 2];
      const a = x * ax + z * az, b = x * bx + y * by + z * bz;
      pa[v] = a; pb[v] = b; pd[v] = -(x * lx + y * ly + z * lz);
      if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b;
    }
    if (!(a1 > a0 && b1 > b0)) return null;
    // (cells of one CSS pixel, at most 900 on a side; while the graph is turned, of three CSS pixels and
    // at most 300 on a side, 1.12.0 BG08: a ninth of the work, the shadows a little softer)
    const cell = cam.lite ? Math.max(3 / cam.S, (a1 - a0) / 300, (b1 - b0) / 300) : Math.max(1 / cam.S, (a1 - a0) / 900, (b1 - b0) / 900);
    const MW = Math.ceil((a1 - a0) / cell) + 6, MH = Math.ceil((b1 - b0) / cell) + 6, n = MW * MH;
    if (!C.lampBuf || C.lampBuf.length < n) C.lampBuf = new Float32Array(n);
    const map = C.lampBuf;
    map.fill(Infinity, 0, n);
    let d0 = 0, d1 = 0, d2 = 0;
    const px = (i, l0, l1, l2) => { const d = l0 * d0 + l1 * d1 + l2 * d2; if (d < map[i]) map[i] = d; };
    const ox = 3 - a0 / cell, oy = 3 - b0 / cell, ic = 1 / cell;
    for (let t = 0; t < nt; t++) {
      const v = 3 * t;
      d0 = pd[v]; d1 = pd[v + 1]; d2 = pd[v + 2];
      rasterTri(pa[v] * ic + ox, pb[v] * ic + oy, pa[v + 1] * ic + ox, pb[v + 1] * ic + oy, pa[v + 2] * ic + ox, pb[v + 2] * ic + oy, MW, MH, px);
    }
    // the nearest and the farthest distance in each block of 4 × 4 cells (from the cell on, right and
    // down): a point whose block is all nearer than itself, or all farther, needs no more than one look
    if (!C.lampMin || C.lampMin.length < n) { C.lampMin = new Float32Array(n); C.lampMax = new Float32Array(n); C.lampT = new Float32Array(2 * n); }
    const mn = C.lampMin, mx = C.lampMax, tn = C.lampT;
    for (let j = 0; j < MH; j++) {
      const r = j * MW;
      for (let i = 0; i + 3 < MW; i++) {
        const k = r + i, a = map[k], b2 = map[k + 1], c2 = map[k + 2], d = map[k + 3];
        tn[k] = Math.min(a, b2, c2, d); tn[n + k] = Math.max(a, b2, c2, d);
      }
    }
    for (let j = 0; j + 3 < MH; j++) {
      for (let i = 0; i + 3 < MW; i++) {
        const k = j * MW + i;
        mn[k] = Math.min(tn[k], tn[k + MW], tn[k + 2 * MW], tn[k + 3 * MW]);
        mx[k] = Math.max(tn[n + k], tn[n + k + MW], tn[n + k + 2 * MW], tn[n + k + 3 * MW]);
      }
    }
    return { map, mn, mx, MW, MH, cell, ic, ox, oy, ax, az, bx, by, bz, cam, w: new Float64Array(8), k0: 0.8, k1: 1.2, k2: 0.6, k3: 0.9 };
  }
  // How much of the lamp reaches a point (x, y, z in the camera's axes, the box's scale) whose normal
  // (toward the eye, length 1) is n and whose light from the lamp is dif (n · L, > 0): 1 in the light,
  // 0 in the shadow, between them at the edge of a shadow. The point is first moved off its surface
  // along its normal, by an amount that grows as the light comes at a slant, and its distance is
  // compared with a margin that grows the same way: otherwise a surface would shade itself in stripes
  // ("shadow acne"), the map being coarser than the screen. The edge is soft: the answer is blended
  // from the cells around the point, with weights that fall off over one and a half cells.
  function lampLit(M, x, y, z, nx, ny, nz, dif) {
    const lx = LAMP[0], ly = LAMP[1], lz = LAMP[2], c = M.cell;
    const sl = Math.sqrt(Math.max(0, 1 - dif * dif)), tg = Math.min(6, sl / dif);
    const off = c * (M.k0 + M.k1 * sl);
    x += nx * off; y += ny * off; z += nz * off;
    const d = -(x * lx + y * ly + z * lz) - c * (M.k2 + M.k3 * tg);
    const ma = (x * M.ax + z * M.az) * M.ic + M.ox, mb = (x * M.bx + y * M.by + z * M.bz) * M.ic + M.oy;
    const ia = Math.floor(ma - 1), ib = Math.floor(mb - 1), MW = M.MW;
    if (!(ia >= 0 && ib >= 0 && ia + 3 < MW && ib + 3 < M.MH)) return 1;  // (nothing there casts a shadow)
    let k = ib * MW + ia;
    if (M.mn[k] >= d) return 1;
    if (M.mx[k] < d) return 0;
    const w = M.w, map = M.map;
    let sa = 0, sb = 0;
    for (let m = 0; m < 4; m++) {
      const wa = 1 - Math.abs(ma - (ia + m + 0.5)) / 1.5, wb = 1 - Math.abs(mb - (ib + m + 0.5)) / 1.5;
      w[m] = wa > 0 ? wa : 0; w[4 + m] = wb > 0 ? wb : 0; sa += w[m]; sb += w[4 + m];
    }
    let lit = 0;
    for (let j = 0; j < 4; j++, k += MW) {
      const wb = w[4 + j];
      if (!wb) continue;
      let row = 0;
      for (let m = 0; m < 4; m++) if (w[m] && map[k + m] >= d) row += w[m];
      lit += row * wb;
    }
    return lit / (sa * sb);
  }
  // a blur of the values a (n = w × h) into b, about r cells wide: a box of 2r + 1 cells across and
  // then down, twice (close to a Gaussian); t is a buffer of the same size
  function boxBlur(a, b, t, w, h, r) {
    const pass = (src, dst, len, count, step, stride) => {
      const k = 1 / (2 * r + 1);
      for (let c = 0; c < count; c++) {
        const o = c * stride;
        let s = 0;
        for (let i = -r; i <= r; i++) s += src[o + Math.min(len - 1, Math.max(0, i)) * step];
        for (let i = 0; i < len; i++) {
          dst[o + i * step] = s * k;
          s += src[o + Math.min(len - 1, i + r + 1) * step] - src[o + Math.max(0, i - r) * step];
        }
      }
    };
    pass(a, t, w, h, 1, w); pass(t, b, h, w, w, 1);
    pass(b, t, w, h, 1, w); pass(t, b, h, w, w, 1);
  }
  // The shadow of the surfaces on the floor of the box, from the lamp: each triangle is laid on the
  // floor along the light, so the shadow falls to the side away from the lamp and not straight down
  // (from straight above, a surface z = f(x, y) would only darken the whole floor). Where it is cast
  // by a part of a surface near the floor it is dark and sharp, and where by a high part pale and
  // soft, as a shadow is: on a layer over the floor, every point of the floor keeps the height of the
  // lowest part of a surface above it along the light; the strength follows that height, and the
  // softness too, from three blurs of the shadow (about 2, 6 and 14 CSS pixels) blended by the height
  // of the surfaces around the point. tb: the triangles; o: the view of the camera (RV),
  // the half sizes of the box (EX, EY, EZ), cam ({ cx, cy, S }), dark, cache, lamp (the lamp in the
  // box's axes, or null: the one at the upper left of the screen), layer (a layer to draw again, or null),
  // k (the strength, 0 to 1). Returns what was drawn, or null when the lamp is not above the floor.
  // (1.12.0, BG08: the shadow fades out as the lamp comes down to the level of the floor and as the floor
  // is seen more and more edge-on, instead of ending at once; until then it came and went while turning)
  // (1.12.0, BG19: the layer is the floor itself, in the box's axes, so that it is drawn again with only a
  // new projection while the graph is turned: the lamp then stays on the box, see draw3d)
  // ((2.3.0, NG-153) the box turned upside down: its top is the floor then (o.up: 1, the face at +EZ; else −1, at −EZ), and the lamp is on its other side)
  // ((2.3.0, NG-153) o.dim: how strong the shadow of each group is, its share of what is not see-through; null when all are whole)
  function floorShadow(g, tb, o) {
    const { RV, EX, EY, EZ, cam } = o, dn = o.up === 1 ? 1 : -1;
    // the direction of the lamp in the box's axes (u, v, w): the camera's axes turned back (camN)
    const lp = o.lamp || lampInBox(RV), lw = -dn * lp[2];
    if (!(lw > 0.2)) return null;
    const fadeIn = smoothStep(0.2, 0.35, lw) * smoothStep(0, 0.15, dn * RV[8]) * (dn > 0 ? smoothStep(-0.05, 0.2, -RV[5]) : 1); // (the top only where it is the lower face on the screen: no shadow on the ceiling of a box seen from below)
    if (!(fadeIn > 0.004)) return null;
    const Lr = o.layer || floorLayer(tb, o, lp);
    if (!Lr.px) return { px: 0, layer: Lr };
    const alpha = fadeIn * (o.k === undefined ? 1 : o.k), S = cam.S, Ru = Lr.Ru, Rv = Lr.Rv;
    g.save();
    // (a cell (i, j) of the layer is the point u = i / Ru − EX, v = j / Rv − EY of the floor, w = −EZ (or EZ): the
    // projection is parallel, so the layer is laid on the floor by one affine map, and it covers the floor
    // and nothing else: no clip, which made every frame of a turn slower)
    g.transform(S * RV[0] / Ru, -S * RV[3] / Ru, S * RV[1] / Rv, -S * RV[4] / Rv, cam.cx - S * (RV[0] * EX + RV[1] * EY - RV[2] * dn * EZ), cam.cy + S * (RV[3] * EX + RV[4] * EY - RV[5] * dn * EZ));
    g.globalAlpha = alpha;
    g.imageSmoothingEnabled = true;
    // (only the part of the layer with a shadow, BG19)
    const b = Lr.box;
    g.drawImage(Lr.canvas, b[0], b[1], b[2], b[3], b[0], b[1], b[2], b[3]);
    g.restore();
    return { px: Lr.px, cells: [Lr.LW, Lr.LH], fade: Math.round(fadeIn * 1000) / 1000, alpha: Math.round(alpha * 1000) / 1000, up: dn, top: Lr.top, kept: !!o.layer, layer: Lr };
  }
  // the lamp (LAMP, in the camera's axes) in the box's axes for the view RV (its columns)
  function lampInBox(RV) {
    const lx = LAMP[0], ly = LAMP[1], lz = LAMP[2];
    return [RV[0] * lx + RV[3] * ly + RV[6] * lz, RV[1] * lx + RV[4] * ly + RV[7] * lz, RV[2] * lx + RV[5] * ly + RV[8] * lz];
  }
  // the layer of floorShadow: Ru and Rv cells for each unit of the box along u and v (a cell about 2 CSS pixels
  // wide; a whole number of cells across the floor), lp the lamp in the box's axes; the triangles are in the
  // camera's axes of o
  function floorLayer(tb, o, lp) {
    const { RV, EX, EY, EZ, cam } = o, [lu, lv] = lp, dn = o.up === 1 ? 1 : -1, lw = -dn * lp[2], dim = o.dim || null;
    const T = tb.f, nt = tb.n, R = Math.max(8, cam.S / 2), LW = Math.ceil(2 * EX * R), LH = Math.ceil(2 * EY * R), n = LW * LH, Ru = LW / (2 * EX), Rv = LH / (2 * EY);
    const C = o.cache;
    if (!C.floorBuf || C.floorBuf.n < n) C.floorBuf = { n, h: new Float32Array(n), a: new Float32Array(n), m: new Float32Array(n), b1: new Float32Array(n), b2: new Float32Array(n), b3: new Float32Array(n), hb: new Float32Array(n), op: new Float32Array(n), t: new Float32Array(n) };
    const B = C.floorBuf, fh = B.h, op = B.op;
    fh.fill(Infinity, 0, n);
    if (dim) op.fill(0, 0, n);
    let h0 = 0, h1 = 0, h2 = 0;
    let k0 = 1;
    const px = (i, l0, l1, l2) => { const h = l0 * h0 + l1 * h1 + l2 * h2; if (h < fh[i]) fh[i] = h; };
    const pxDim = (i, l0, l1, l2) => { px(i, l0, l1, l2); if (k0 > op[i]) op[i] = k0; }, put = dim ? pxDim : px;
    const fx = [0, 0, 0], fy = [0, 0, 0], fz = [0, 0, 0], iS = 1 / cam.S;
    for (let t = 0; t < nt; t++) {
      for (let m = 0; m < 3; m++) {
        const k = t * CT + m * CV;
        const xc = (T[k] - cam.cx) * iS, yc = (cam.cy - T[k + 1]) * iS, zc = T[k + 2];
        const u = RV[0] * xc + RV[3] * yc + RV[6] * zc, v = RV[1] * xc + RV[4] * yc + RV[7] * zc, w = RV[2] * xc + RV[5] * yc + RV[8] * zc;
        // along the light down to the floor, on the layer
        const h = EZ - dn * w > 0 ? EZ - dn * w : 0, f = h / lw;
        fx[m] = (u - lu * f + EX) * Ru; fy[m] = (v - lv * f + EY) * Rv; fz[m] = h;
      }
      h0 = fz[0]; h1 = fz[1]; h2 = fz[2];
      if (dim) { k0 = dim[tb.gk[t]]; if (!(k0 > 0)) continue; }
      rasterTri(fx[0], fy[0], fx[1], fy[1], fx[2], fy[2], LW, LH, put);
    }
    // the strength (1 under a surface on the floor, 0.28 under one at the top of the box) and the height
    const A = B.a, M = B.m, H2 = 2 * EZ;
    let any = 0;
    for (let i = 0; i < n; i++) {
      const h = fh[i];
      if (h === Infinity) { A[i] = 0; M[i] = 0; fh[i] = 0; continue; }
      const f = h < H2 ? h / H2 : 1;
      A[i] = (1 - 0.72 * f) * (dim ? op[i] : 1); M[i] = 1; fh[i] = h; any++;
    }
    const L = C.floorLayer || (C.floorLayer = document.createElement('canvas'));
    if (L.width !== LW || L.height !== LH) { L.width = LW; L.height = LH; }
    const out = { canvas: L, Ru, Rv, LW, LH, px: any, top: 0, box: [0, 0, LW, LH] };
    if (!any) return out;
    const img = new ImageData(LW, LH), d = img.data, col = o.dark ? [0, 0, 0] : [28, 38, 66], A0 = (o.dark ? 0.5 : 0.3) * 255;
    let bx0 = LW, bx1 = -1, by0 = LH, by1 = -1;
    // (the blurs of about 2, 6 and 14 CSS pixels, in cells of the layer)
    boxBlur(A, B.b1, B.t, LW, LH, 1); boxBlur(A, B.b2, B.t, LW, LH, 3); boxBlur(A, B.b3, B.t, LW, LH, 7); boxBlur(fh, B.hb, B.t, LW, LH, 7); boxBlur(M, M, B.t, LW, LH, 7);
    for (let i = 0; i < n; i++) {
      const m = M[i];
      if (!(m > 0.002)) continue;
      // (the height of the surfaces around: 0 near the floor, 1 at the top; it picks the blur)
      let f = B.hb[i] / m / H2;
      f = f < 0 ? 0 : f > 1 ? 1 : f;
      const s = f < 0.5 ? B.b1[i] + (B.b2[i] - B.b1[i]) * f * 2 : B.b2[i] + (B.b3[i] - B.b2[i]) * (f * 2 - 1);
      const o4 = i * 4;
      d[o4] = col[0]; d[o4 + 1] = col[1]; d[o4 + 2] = col[2]; d[o4 + 3] = s * A0; if (d[o4 + 3] > out.top) out.top = d[o4 + 3];
      if (d[o4 + 3]) { const y = (i / LW) | 0, x = i - y * LW; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
    }
    L.getContext('2d').putImageData(img, 0, 0);
    if (bx1 >= bx0) out.box = [Math.max(0, bx0 - 1), Math.max(0, by0 - 1), Math.min(LW, bx1 + 2) - Math.max(0, bx0 - 1), Math.min(LH, by1 + 2) - Math.max(0, by0 - 1)];
    return out;
  }
  // 0 below a, 1 above b, smoothly between them
  function smoothStep(a, b, x) { const t = x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a); return t * t * (3 - 2 * t); }
  // tb: the triangles (triBuf); o: W and H of the canvas (CSS pixels), q (pixels of the layer for each
  // CSS pixel), dark, mesh (the color of the grid lines [r, g, b, alpha] and their width, or null), fade
  // (a color the surfaces fade halfway to, or null), cache (an object that keeps the buffers), shadow
  // ({ cx, cy, S }: the surfaces cast shadows from the lamp, 1.11.0; or null), lock (1.12.0, BG19: while the
  // graph is turned, { L: the lamp in the camera's axes, map }: how much of the lamp reaches each corner is
  // in the triangles, kept from the drawing before the turn, and is blended across them; or null)
  function surfacePaint(g, tb, o) {
    const T = tb.f, nt = tb.n, q = o.q, none = { shown: 0, q };
    if (!nt) return none;
    let mnx = Infinity, mny = Infinity, mxx = -Infinity, mxy = -Infinity;
    for (let v = 0; v < nt * 3; v++) {
      const x = T[v * CV], y = T[v * CV + 1];
      if (x < mnx) mnx = x; if (x > mxx) mxx = x; if (y < mny) mny = y; if (y > mxy) mxy = y;
    }
    // (the layer starts on a whole pixel of itself, so that with q equal to the device's pixels it
    // lies exactly on them)
    const lx0 = Math.max(0, Math.floor(Math.max(0, mnx) * q) - 2), ly0 = Math.max(0, Math.floor(Math.max(0, mny) * q) - 2);
    const lx1 = Math.min(Math.ceil(o.W * q), Math.ceil(mxx * q) + 2), ly1 = Math.min(Math.ceil(o.H * q), Math.ceil(mxy * q) + 2);
    if (!(lx1 > lx0 && ly1 > ly0)) return none;
    const LW = lx1 - lx0, LH = ly1 - ly0, NP = LW * LH;
    const C = o.cache || {};
    if (!C.surfBuf || C.surfBuf.n < NP) C.surfBuf = { n: NP, zb: new Float32Array(NP), id: new Int32Array(NP), b0: new Float32Array(NP), b1: new Float32Array(NP) };
    const { zb, id, b0, b1 } = C.surfBuf;
    zb.fill(Infinity, 0, NP); id.fill(-1, 0, NP);
    // the depth buffer: for each pixel the nearest triangle, and where in it (the weights of two corners)
    let t = 0, ad = 0, bd = 0, cd = 0;
    const px = (i, l0, l1, l2) => { const d = l0 * ad + l1 * bd + l2 * cd; if (d < zb[i]) { zb[i] = d; id[i] = t; b0[i] = l0; b1[i] = l1; } };
    const B = CV, C2 = 2 * CV;  // (where the second and the third corner start)
    for (t = 0; t < nt; t++) {
      const k = t * CT;
      ad = T[k + 2]; bd = T[k + B + 2]; cd = T[k + C2 + 2];
      rasterTri(T[k] * q - lx0, T[k + 1] * q - ly0, T[k + B] * q - lx0, T[k + B + 1] * q - ly0, T[k + C2] * q - lx0, T[k + C2 + 1] * q - ly0, LW, LH, px);
    }
    // the lines of the grid: how fast gi and gj change across the screen in each triangle (per pixel of
    // the layer), so that the lines have the same width everywhere and fade at the edges
    let GI = null;
    const mesh = o.mesh;
    if (mesh) {
      GI = new Float32Array(nt * 2);
      for (let s = 0; s < nt; s++) {
        const k = s * CT;
        const x0 = T[k] * q, y0 = T[k + 1] * q, ex1 = T[k + B] * q - x0, ey1 = T[k + B + 1] * q - y0, ex2 = T[k + C2] * q - x0, ey2 = T[k + C2 + 1] * q - y0;
        const det = ex1 * ey2 - ex2 * ey1;
        if (!(Math.abs(det) > 1e-9)) { GI[2 * s] = GI[2 * s + 1] = 0; continue; }
        for (let m = 0; m < 2; m++) {
          const f0 = T[k + 9 + m], f1 = T[k + B + 9 + m] - f0, f2 = T[k + C2 + 9 + m] - f0;
          const gx = (f1 * ey2 - f2 * ey1) / det, gy = (ex1 * f2 - ex2 * f1) / det;
          GI[2 * s + m] = Math.hypot(gx, gy);
        }
      }
    }
    // the light (camera's axes): a lamp at the upper left in front (LAMP), the eye looking along +z; while
    // the graph is turned, the lamp where it was on the box when the turn began (1.12.0, BG19)
    const dark = !!o.dark, LK = o.lock || null;
    const Lx = LK ? LK.L[0] : LAMP[0], Ly = LK ? LK.L[1] : LAMP[1], Lz = LK ? LK.L[2] : LAMP[2];
    let Hx = Lx, Hy = Ly, Hz = Lz - 1;
    const hl = Math.hypot(Hx, Hy, Hz); Hx /= hl; Hy /= hl; Hz /= hl;
    const AMB = dark ? 0.3 : 0.34, SKY = 0.08, DIF = dark ? 0.66 : 0.62, KS = dark ? 0.42 : 0.38, SH = 56;
    // (and a weaker light from the lower right in front, as from a bright floor, so that faces turned
    // down are not black)
    let Fx = 0.45, Fy = -0.45, Fz = -0.77;
    const fl = Math.hypot(Fx, Fy, Fz); Fx /= fl; Fy /= fl; Fz /= fl;
    const FILL = 0.22;
    const env = dark ? [150, 165, 190] : [236, 241, 250], ENV = dark ? 0.42 : 0.5;
    const fade = o.fade, FADE = VOL_FADE;
    const out = new ImageData(LW, LH), od = out.data;
    let shown = 0;
    const halfW = mesh ? mesh[4] * q / 2 : 0;
    // the shadows from the lamp (1.11.0): the map of the surfaces as the lamp sees them, and for each
    // pixel its point in the camera's axes (from its place on the screen and its depth)
    const t0 = performance.now();
    const SM = o.shadow && !LK ? lampMap(T, nt, o.shadow, C) : null, shK = o.shadow && o.shadow.k !== undefined ? o.shadow.k : 1;
    const tMap = performance.now() - t0;
    const scx = SM ? SM.cam.cx : 0, scy = SM ? SM.cam.cy : 0, iS = SM ? 1 / SM.cam.S : 0;
    let inShadow = 0, edge = 0;
    for (let i = 0; i < NP; i++) {
      const s = id[i];
      if (s < 0) continue;
      const l0 = b0[i], l1 = b1[i], l2 = 1 - l0 - l1, k = s * CT;
      let nx = l0 * T[k + 3] + l1 * T[k + B + 3] + l2 * T[k + C2 + 3];
      let ny = l0 * T[k + 4] + l1 * T[k + B + 4] + l2 * T[k + C2 + 4];
      let nz = l0 * T[k + 5] + l1 * T[k + B + 5] + l2 * T[k + C2 + 5];
      let nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      if (nz > 0) nl = -nl;  // (both sides of a surface: the one turned to the eye)
      nx /= nl; ny /= nl; nz /= nl;
      let r = l0 * T[k + 6] + l1 * T[k + B + 6] + l2 * T[k + C2 + 6];
      let gg = l0 * T[k + 7] + l1 * T[k + B + 7] + l2 * T[k + C2 + 7];
      let b = l0 * T[k + 8] + l1 * T[k + B + 8] + l2 * T[k + C2 + 8];
      // diffuse light from the lamp, light from the sky (more on faces that look up), a highlight, and
      // the surroundings mirrored more at a slant (Fresnel)
      const dif = nx * Lx + ny * Ly + nz * Lz, nh = nx * Hx + ny * Hy + nz * Hz;
      const fil = nx * Fx + ny * Fy + nz * Fz;
      // (in a shadow the lamp's light and its highlight are gone; the light of the sky, the light from
      // below and what is mirrored stay. Where the lamp only grazes the surface it gives little light
      // anyway, and there the shadow fades out: the map is least sure there, and it saves time)
      let lit = 1;
      if (LK && o.shadow && dif > 0.04) {
        lit = l0 * T[k + 11] + l1 * T[k + B + 11] + l2 * T[k + C2 + 11];
        if (lit < 0.5) inShadow++;
        if (lit > 0.002 && lit < 0.998) edge++;
      } else if (SM && dif > 0.04) {
        const py = (i / LW) | 0, pxl = i - py * LW;
        lit = lampLit(SM, ((lx0 + pxl + 0.5) / q - scx) * iS, (scy - (ly0 + py + 0.5) / q) * iS, zb[i], nx, ny, nz, dif);
        if (dif < 0.12) lit = 1 - (1 - lit) * (dif - 0.04) / 0.08;
        if (shK < 1) lit = 1 - (1 - lit) * shK;
        if (lit < 0.5) inShadow++;
        if (lit > 0 && lit < 1) edge++;
      }
      const kd = AMB + SKY * ny + DIF * (dif > 0 ? dif * lit : 0) + FILL * (fil > 0 ? fil : 0);
      const sp = nh > 0 && lit > 0 ? KS * Math.pow(nh, SH) * 255 * lit : 0;
      const c = -nz, om = 1 - (c > 0 ? c : 0), fr = ENV * (0.04 + 0.96 * om * om * om * om * om);
      r = (r * kd) * (1 - fr) + env[0] * fr + sp; gg = (gg * kd) * (1 - fr) + env[1] * fr + sp; b = (b * kd) * (1 - fr) + env[2] * fr + sp;
      // the lines of the grid
      if (mesh) {
        const gi = l0 * T[k + 9] + l1 * T[k + B + 9] + l2 * T[k + C2 + 9], gj = l0 * T[k + 10] + l1 * T[k + B + 10] + l2 * T[k + C2 + 10];
        if (gi === gi) {
          const di = Math.abs(gi - Math.round(gi)), dj = Math.abs(gj - Math.round(gj));
          const pi = GI[2 * s] > 1e-6 ? di / GI[2 * s] : 1e9, pj = GI[2 * s + 1] > 1e-6 ? dj / GI[2 * s + 1] : 1e9;
          const dd = (pi < pj ? pi : pj) - halfW;
          if (dd < 1) {
            const a = mesh[3] * (dd <= 0 ? 1 : 1 - dd);
            r += (mesh[0] - r) * a; gg += (mesh[1] - gg) * a; b += (mesh[2] - b) * a;
          }
        }
      }
      if (fade) { r += (fade[0] - r) * FADE; gg += (fade[1] - gg) * FADE; b += (fade[2] - b) * FADE; }
      const o4 = i * 4;
      od[o4] = r; od[o4 + 1] = gg; od[o4 + 2] = b; od[o4 + 3] = 255;
      shown++;
    }
    // smoothing: a pixel with no surface between two with one (a hair-thin gap where two surfaces meet)
    // takes their color; a pixel at the edge against the background lets some of it through; where a
    // surface lies in front of another one, the two colors are blended across the edge
    const src = new Uint8ClampedArray(od);
    const NB = [0, 0, 0, 0];
    for (let y = 1; y < LH - 1; y++) {
      for (let x = 1; x < LW - 1; x++) {
        const i = y * LW + x, s = id[i];
        NB[0] = i - 1; NB[1] = i + 1; NB[2] = i - LW; NB[3] = i + LW;
        if (s < 0) {
          if ((id[i - 1] >= 0 && id[i + 1] >= 0) || (id[i - LW] >= 0 && id[i + LW] >= 0)) {
            let n = 0, r = 0, gg = 0, b = 0;
            for (let m = 0; m < 4; m++) { const j = NB[m]; if (id[j] >= 0) { r += src[j * 4]; gg += src[j * 4 + 1]; b += src[j * 4 + 2]; n++; } }
            od[i * 4] = r / n; od[i * 4 + 1] = gg / n; od[i * 4 + 2] = b / n; od[i * 4 + 3] = 255;
          }
          continue;
        }
        const z = zb[i];
        // (a far surface seen through a gap one pixel wide between two near ones: the gap takes their color)
        let cj = -1, ck = -1;
        if (id[i - 1] >= 0 && id[i + 1] >= 0 && zb[i - 1] < z - 0.04 && zb[i + 1] < z - 0.04) { cj = i - 1; ck = i + 1; }
        else if (id[i - LW] >= 0 && id[i + LW] >= 0 && zb[i - LW] < z - 0.04 && zb[i + LW] < z - 0.04) { cj = i - LW; ck = i + LW; }
        if (cj >= 0) {
          const o4 = i * 4;
          od[o4] = (src[cj * 4] + src[ck * 4]) / 2; od[o4 + 1] = (src[cj * 4 + 1] + src[ck * 4 + 1]) / 2; od[o4 + 2] = (src[cj * 4 + 2] + src[ck * 4 + 2]) / 2;
          continue;
        }
        let e = 0, n = 0, r = 0, gg = 0, b = 0;
        for (let m = 0; m < 4; m++) {
          const j = NB[m];
          if (id[j] < 0) { e++; continue; }
          const dz = zb[j] - z;
          // (an edge in front of another surface, or between two surfaces of different colors)
          let edge = dz > 0.04 || dz < -0.04;
          if (!edge && id[j] !== s) { const ka = s * CT + 6, kb = id[j] * CT + 6; edge = Math.abs(T[ka] - T[kb]) + Math.abs(T[ka + 1] - T[kb + 1]) + Math.abs(T[ka + 2] - T[kb + 2]) > 120; }
          if (edge) { r += src[j * 4]; gg += src[j * 4 + 1]; b += src[j * 4 + 2]; n++; }
        }
        if (n) {
          const w = 0.12 * n, o4 = i * 4;
          od[o4] = src[o4] * (1 - w) + r / n * w; od[o4 + 1] = src[o4 + 1] * (1 - w) + gg / n * w; od[o4 + 2] = src[o4 + 2] * (1 - w) + b / n * w;
        }
        if (e) od[i * 4 + 3] = 255 - 56 * e;
      }
    }
    const off = C.surfCanvas || (C.surfCanvas = document.createElement('canvas'));
    off.width = LW; off.height = LH;
    off.getContext('2d').putImageData(out, 0, 0);
    g.save();
    g.imageSmoothingEnabled = true;
    g.drawImage(off, lx0 / q, ly0 / q, LW / q, LH / q);
    g.restore();
    return { shown, q, SM, zbuf: { zb, x0: lx0, y0: ly0, w: LW, h: LH, q }, shadow: LK && o.shadow ? { px: inShadow, edge, map: LK.map, lock: true } : SM ? { px: inShadow, edge, map: [SM.MW, SM.MH], ms: Math.round(tMap * 10) / 10 } : null };
  }
  // ---- (feature/3d-view, the owner's choice of 11-22 13:17) WebGL 2 for the solid of "Solid from a profile": a
  // prototype, to be tried on a phone before the other 3D views. The model's triangles are drawn by the GPU into a
  // canvas of their own and laid into the 2D canvas where the surfaces would be painted, so the box is behind them
  // and the axes, labels and sizes over them as before. Opaque: a depth test with MSAA, the light of surfacePaint for
  // each pixel (the lamp at the upper left, the sky, the floor, a highlight, Fresnel), the lines of the pieces, and the
  // lamp's shadows (a shadow map, filtered: soft edges). See-through, and materials that let light through (water):
  // depth peeling, the nearest faces, then the nearest behind them, and so on (6 layers, 4 while turning), added front
  // to back, so faces behind one another are in their order whatever the order of the triangles; the faces seen
  // edge-on and the lines stay strong, so the shape still reads. Materials (MATS): the metals mirror a bright room and
  // have a sharp highlight (GGX), wood and concrete are dull, the liquids clear and tinted. No WebGL 2 (or the context
  // lost): the 2D canvas as before, and no see-through.
  // (the keys are those of DENSITIES; 1.14.0: stainless steel, aluminium, copper, brass, wood, and the resins PLA, ABS
  // and acrylic in the list. Stainless steel a polished silver, sharper than iron; PLA and ABS a light glossy plastic
  // (white, ivory: a base above 1 keeps them light on the side away from the lamp); acrylic a clear resin, see-through
  // as water is)
  const MATS = {
    iron: { metal: 1, rough: 0.42, base: [0.56, 0.57, 0.58] },
    stainless: { metal: 1, rough: 0.16, base: [0.8, 0.8, 0.82] },
    aluminium: { metal: 1, rough: 0.3, base: [0.91, 0.92, 0.92] },
    copper: { metal: 1, rough: 0.32, base: [0.95, 0.64, 0.54] },
    brass: { metal: 1, rough: 0.3, base: [0.91, 0.78, 0.42] },
    wood: { metal: 0, rough: 0.8, base: [0.55, 0.36, 0.2] },
    pla: { metal: 0, rough: 0.24, base: [1.08, 1.09, 1.12] },
    abs: { metal: 0, rough: 0.28, base: [1.1, 1.05, 0.92] },
    acrylic: { metal: 0, rough: 0.05, base: [0.8, 0.9, 0.96], opacity: 0.72 },
    concrete: { metal: 0, rough: 0.92, base: [0.63, 0.62, 0.59] },
    water: { metal: 0, rough: 0.06, base: [0.16, 0.42, 0.85], opacity: 0.78 },
    sea: { metal: 0, rough: 0.06, base: [0.1, 0.44, 0.6], opacity: 0.8 },
    kerosene: { metal: 0, rough: 0.06, base: [0.93, 0.89, 0.62], opacity: 0.6 },
    gasoline: { metal: 0, rough: 0.06, base: [0.96, 0.74, 0.34], opacity: 0.6 }
  };
  // the look of a material chosen in a tool: a key of DENSITIES (the same name), or for a density typed (g/cm³) the
  // metal it is (aluminium 2.7, iron and steel 7.85, stainless steel 7.93, brass 8.5, copper 8.96); anything else: the
  // colors of the app
  function matLook(key, typed) {
    if (MATS[key]) return Object.assign({ key }, MATS[key]);
    const d = Number(typed);
    if (key === 'own' && isFinite(d)) {
      const k = d >= 2.6 && d <= 2.85 ? 'aluminium' : d >= 7.7 && d < 7.9 ? 'iron' : d >= 7.9 && d <= 8.05 ? 'stainless' : d >= 8.3 && d <= 8.75 ? 'brass' : d >= 8.85 && d <= 9.0 ? 'copper' : '';
      if (k) return Object.assign({ key: k }, MATS[k]);
    }
    return null;
  }
  // the container of a tank with WebGL 2: clear glass; when the see-through is on and the container is not chosen for it,
  // an opaque light grey (the liquid hidden, as the owner chose)
  const GLASS = { key: 'glass', metal: 0, rough: 0.08, base: [0.74, 0.84, 0.95], opacity: 0.14 };
  const OPAQUE_TANK = { key: 'tank', metal: 0, rough: 0.45, base: [0.8, 0.83, 0.88] };
  const LIQUID_KEYS = ['water', 'sea', 'kerosene', 'gasoline'];
  // the groups of a 3D drawing (feature/3d-view, every 3D view with WebGL 2): list, one for each thing in it (a surface by
  // its formula, the solid, the liquid and the container of a tank) with its key, label and color, for the choice of what
  // is see-through; groups, GL3D_NG of { mat, see, cast } for gl3dPaint. With the see-through on, a thing is see-through
  // unless it was taken out of it (Q3.see.off[key]); the liquid of a tank is not see-through unless chosen (the container
  // is, so the liquid is seen inside it).
  function gl3dGroups(D, MD, fixed) {
    const S = Q3.see || {}, on = !!S.on && gl3dWanted() && GL3D.state === 1, a = S.a || 0.35, off = S.off || {};
    const groups = [], list = [];
    for (let k = 0; k < GL3D_NG; k++) groups.push({ mat: null, see: 0, cast: true });
    // (1.16.2, A2) one thing drawn (one formula, or one solid that is not a tank) has no chips to choose it again with:
    // it is always see-through, whatever was taken out before (a formula taken out when it was drawn with another)
    const keyOf = (sr, i) => 's:' + (sr.label || sr.expr || i); // (the formula as written: the same with another value of a slider)
    const nThings = new Set((D && D.series || []).slice(0, 8).map(keyOf)).size + (MD ? (MD.tank ? 2 : 1) : 0);
    const chosen = (key, dflt) => on && (nThings === 1 || (off[key] === undefined ? dflt : !off[key]));
    const rgbCss = (c) => (c ? 'rgb(' + c.map((x) => Math.round(x)).join(',') + ')' : '');
    // ((A5) surfaces drawn as one solid are colored by height: their chips show that, a small square from low to high)
    const hue = D && D.oneSolid ? 'linear-gradient(to top, ' + [0, 0.5, 1].map((t) => rgbCss(viridis(t))).join(', ') + ')' : '';
    (D && D.series || []).forEach((sr, i) => {
      if (i > 7) return;
      const key = keyOf(sr, i);
      if (!list.some((x) => x.key === key)) list.push({ key, k: i, label: toDisplay(sr.label || sr.expr || ''), color: hue || rgbCss(sr.drawRgb || sr.rgb) });
      groups[i].see = chosen(key, true) ? a : 0;
      groups[i].cast = !groups[i].see;  // (what is see-through casts no shadow)
    });
    if (MD) {
      const name = (Q3.link && Q3.link.title) || tr('t.solid.d00635', 'Solid', '立体');
      if (MD.tank) {
        list.push({ key: 'glass', k: 9, label: tr('t.container.e6443a', 'Container', '容器') }, { key: 'liquid', k: 8, label: tr('t.liquid.4ad3e2 (matter)', 'Liquid', '液体'), color: MD.liquidMat ? rgbCss(MD.liquidMat.base.map((x) => Math.min(255, x * 255))) : '' });
        const g9 = chosen('glass', true);
        groups[9] = on && !g9 ? { mat: OPAQUE_TANK, see: 0, cast: true } : { mat: GLASS, see: on ? a : 0, cast: false };
        const sl = chosen('liquid', false) ? a : 0;
        groups[8] = { mat: MD.liquidMat || null, see: sl, cast: !sl };
      } else {
        list.push({ key: 'model', k: 8, label: name, color: MD.mat ? rgbCss(MD.mat.base.map((x) => Math.min(255, x * 255))) : '' });
        const sm = chosen('model', true) ? a : 0;
        groups[8] = { mat: MD.mat || null, see: sm, cast: !sm };
      }
    }
    // ((ア) a see-through on with nothing see-through, as an earlier version could leave it: all of it see-through)
    if (on && !fixed && list.length && !groups.some((g) => g.see > 0) && list.some((it) => off[it.key] !== undefined)) {
      for (const it of list) delete off[it.key];
      store.persist('qalc.plot3d.see', Q3.see);
      return gl3dGroups(D, MD, true);
    }
    return { list, groups, on };
  }
  const GL3D = { state: 0 };  // 0 not tried yet, 1 ready, -1 no WebGL 2 here
  // the test switch "3D with WebGL" (test builds; on unless turned off)
  function gl3dWanted() { try { return localStorage.getItem('qalc.dev.gl3d') !== 'false'; } catch (e) { return true; } }
  // a switch of the test builds ("true"): ms3d, the time of each 3D drawing in a corner; pf200, the example of 200 rows on the test page;
  // norefine (1.15.0), the edges of the 3D graph not worked out by the engine (what a slow phone shows at first)
  function devFlag(k) { try { return localStorage.getItem('qalc.dev.' + k) === 'true'; } catch (e) { return false; } }
  function gl3dReady() { if (GL3D.state === 0) gl3dInit(); return GL3D.state === 1; }
  // (the GPU's layer away, when the 3D view shows something drawn on the 2D canvas)
  function gl3dHide() { if (GL3D.cv && !GL3D.cv.hidden) GL3D.cv.hidden = true; }
  // ((2.1.0, feature/tech-status, the owner's request of 12-13 03:02) what draws the 3D view, small in its upper left corner: "WebGL 2 ·
  // Vulkan", "WebGL 2 · OpenGL ES" (what ANGLE draws with, from the renderer's name) or "Canvas 2D"; a tap opens the list "Technologies
  // in use". Not in the pictures that are shared (graphPng draws only the canvases)
  function techBadgeText() {
    if (GL3D.used !== 'gl') return 'Canvas 2D';
    const r = String(GL3D.renderer || '');
    const api = /Vulkan/i.test(r) ? 'Vulkan' : /OpenGL ES/i.test(r) ? 'OpenGL ES' : /OpenGL/i.test(r) ? 'OpenGL' : /Direct3D|D3D1\d/i.test(r) ? 'Direct3D' : /Metal/i.test(r) ? 'Metal' : '';
    return 'WebGL 2' + (api ? ' · ' + api : '');
  }
  function techBadge3d(c) {
    const wrap = c && c.parentElement;
    if (!wrap) return;
    let b = wrap.querySelector(':scope > .tech-badge');
    if (!b) {
      b = el('button', { class: 'tech-badge', type: 'button', onclick: (e) => { e.stopPropagation(); openTech(); } }, el('span'));
      wrap.prepend(b); // (the first of the graph, as it is on the screen: a screen reader came to it after the buttons)
    }
    const t = techBadgeText();
    if (b.textContent !== t) {
      b.firstChild.textContent = t;
      b.setAttribute('aria-label', trf('t.drawn-with-opens-the-list-of.2047a3', 'Drawn with {0}. Opens the list of technologies in use', '{0} で描いています。使っている技術の一覧を開きます', t));
    }
  }
  // (feature/3d-view, the owner's decision of 11-22 20:40: every 3D view with WebGL 2) The triangles are those of the 2D
  // canvas's drawing (triBuf: the place on the screen, the depth, the normal in the camera's axes, the color, the lines,
  // the group), sent as points in the camera's axes; each group (a surface, the solid, the liquid, the container of a
  // tank) has its own material, see-through and whether it casts the lamp's shadow.
  const GL3D_NG = 12;
  const GL3D_VS = `#version 300 es
in vec3 aP; in vec3 aN; in vec3 aC; in vec2 aG; in float aK;
uniform float uS, uZR; uniform vec2 uC, uSize; uniform vec3 uLX, uLY, uLD;
out vec3 vN; out vec3 vC; out vec2 vG; out vec3 vL; flat out int vK;
void main() {
  vec2 px = uC + vec2(aP.x, -aP.y) * uS;
  gl_Position = vec4(px.x / uSize.x * 2.0 - 1.0, 1.0 - px.y / uSize.y * 2.0, aP.z / uZR, 1.0);
  vN = aN; vC = aC / 255.0; vG = aG; vK = int(aK + 0.5);
  // (the container of a tank a hair nearer the eye: the liquid touches its wall, and an opaque container must win there)
  if (vK == 9) gl_Position.z -= 0.0006;
  vL = vec3(dot(aP, uLX), dot(aP, uLY), dot(aP, uLD)) / uZR * 0.5 + 0.5;
}`;
  const GL3D_SVS = `#version 300 es
in vec3 aP; in float aK;
uniform vec3 uLX, uLY, uLD; uniform float uZR; uniform float uGCast[12];
void main() {
  int k = int(aK + 0.5);
  gl_Position = uGCast[k] > 0.5 ? vec4(vec3(dot(aP, uLX), dot(aP, uLY), dot(aP, uLD)) / uZR, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;
  const GL3D_SFS = `#version 300 es
precision mediump float; void main() {}`;
  const GL3D_FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vN; in vec3 vC; in vec2 vG; in vec3 vL; flat in int vK;
uniform vec3 uL, uH, uF; uniform float uDark;
uniform vec4 uMesh; uniform float uMeshW;
uniform vec4 uGMat[12]; uniform vec3 uGBase[12]; uniform float uGSee[12];
uniform vec4 uFade;
uniform int uPass;
uniform sampler2D uPrev; uniform vec2 uFB;
uniform sampler2DShadow uSh; uniform float uShOn, uShTex;
uniform vec3 uLX, uLY, uLD;
out vec4 o;
vec3 room(vec3 r, float rough) {
  float t = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 top = vec3(1.0, 1.0, 1.02), hor = vec3(0.62, 0.66, 0.72), gnd = vec3(0.36, 0.36, 0.38);
  vec3 c = t > 0.5 ? mix(hor, top, smoothstep(0.5, 1.0, t)) : mix(gnd, hor, smoothstep(0.0, 0.5, t));
  float w = 0.08 + rough * 0.5;
  float b1 = smoothstep(w, 0.0, abs(r.x + 0.55) - 0.18) * smoothstep(w, 0.0, abs(r.y - 0.25) - 0.35);
  float b2 = smoothstep(w, 0.0, abs(r.x - 0.75) - 0.08) * smoothstep(w, 0.0, abs(r.y) - 0.5);
  return (c + vec3(1.6) * b1 + vec3(0.9) * b2) * (uDark > 0.5 ? 0.75 : 1.0);
}
void main() {
  if (uPass == 1) { float prev = texture(uPrev, gl_FragCoord.xy / uFB).r; if (gl_FragCoord.z <= prev + 1e-6) discard; }
  vec4 mt = uGMat[vK]; vec3 base = uGBase[vK]; float see = uGSee[vK];
  vec3 n = normalize(vN); if (n.z > 0.0) n = -n;   // the side turned to the eye (z away from it)
  float dif = dot(n, uL), nh = dot(n, uH), fil = dot(n, uF);
  // the lamp's shadow: 9 filtered looks around the point in the lamp's map, the point moved 2 texels out along its
  // normal toward the lamp first (no speckles of a surface shadowing itself where the light grazes it)
  float lit = 1.0;
  if (uShOn > 0.5 && dif > 0.04) {
    vec3 q = vL + vec3(dot(n, uLX), dot(n, uLY), dot(n, uLD)) * 2.0 * uShTex;
    float bias = 0.0006 + 0.0025 * (1.0 - dif), sh = 0.0;
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) sh += texture(uSh, vec3(q.xy + vec2(float(i), float(j)) * uShTex, q.z - bias));
    lit = sh / 9.0;
    if (dif < 0.12) lit = 1.0 - (1.0 - lit) * (dif - 0.04) / 0.08;
  }
  // (for the tests only: how much of the lamp's light reaches the point)
  if (uPass == 2) { o = vec4(lit, 0.0, 0.0, 1.0); return; }
  vec3 col;
  if (mt.w > 0.5) {
    vec3 V = vec3(0.0, 0.0, -1.0), R = reflect(vec3(0.0, 0.0, 1.0), n);
    float rough = mt.y, a = rough * rough, met = mt.x;
    vec3 F0 = mix(vec3(0.04), base, met), Fr = F0 + (1.0 - F0) * pow(1.0 - max(dot(n, V), 1e-3), 5.0);
    vec3 H = normalize(uL + V); float NdH = max(dot(n, H), 0.0), NdL = max(dif, 0.0);
    float D = a * a / (3.14159 * pow(NdH * NdH * (a * a - 1.0) + 1.0, 2.0));
    vec3 spec = Fr * D * NdL * 0.9 * lit, env = room(R, rough) * Fr;
    vec3 diff = base * (1.0 - met) * (0.32 + 0.12 * n.y + 0.62 * NdL * lit + 0.2 * max(fil, 0.0));
    col = diff + env + spec;
  } else {
    float AMB = uDark > 0.5 ? 0.3 : 0.34, DIF = uDark > 0.5 ? 0.66 : 0.62, KS = uDark > 0.5 ? 0.42 : 0.38;
    vec3 env = uDark > 0.5 ? vec3(150.0, 165.0, 190.0) / 255.0 : vec3(236.0, 241.0, 250.0) / 255.0;
    float kd = AMB + 0.08 * n.y + DIF * max(dif, 0.0) * lit + 0.22 * max(fil, 0.0);
    float sp = nh > 0.0 ? KS * pow(nh, 56.0) * lit : 0.0;
    float om = 1.0 - max(-n.z, 0.0), fr = (uDark > 0.5 ? 0.42 : 0.5) * (0.04 + 0.96 * pow(om, 5.0));
    col = vC * kd * (1.0 - fr) + env * fr + sp;
  }
  // the lines along the edges of the pieces (none where gi is below −1000)
  float line = 0.0;
  if (vG.x > -1000.0 && uMesh.a > 0.0) {
    vec2 d = abs(vG - floor(vG + 0.5)), w = max(fwidth(vG), vec2(1e-6));
    float dd = min(d.x / w.x, d.y / w.y) - uMeshW;
    if (dd < 1.0) line = dd <= 0.0 ? 1.0 : 1.0 - dd;
  }
  col = mix(col, uMesh.rgb, line * uMesh.a);
  // the parts not measured fade into the background ("Volume and surface")
  col = mix(col, uFade.rgb, uFade.a);
  float alpha = 1.0, edge = pow(1.0 - abs(n.z), 3.0);
  if (see > 0.0) { alpha = max(see + (1.0 - see) * 0.75 * edge, line * 0.45); col = mix(col, col * 0.55, edge); }
  else if (mt.w > 0.5 && mt.z < 1.0) alpha = mt.z + (1.0 - mt.z) * 0.6 * edge;
  o = uPass == 1 ? vec4(col * alpha, alpha) : vec4(col, 1.0);
}`;
  const GL3D_QVS = `#version 300 es
in vec2 aQ; out vec2 vT; void main() { vT = aQ * 0.5 + 0.5; gl_Position = vec4(aQ, 0.0, 1.0); }`;
  const GL3D_QFS = `#version 300 es
precision mediump float; in vec2 vT; uniform sampler2D uTex; out vec4 o; void main() { o = texture(uTex, vT); }`;
  function gl3dInit() {
    GL3D.state = -1;
    try {
      const cv = document.createElement('canvas');
      const gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: false });
      if (!gl) return;
      const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      const prog = (vs, fs, attrs) => {
        const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
        attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
        gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
        return { p, u };
      };
      Object.assign(GL3D, {
        cv, gl, main: prog(GL3D_VS, GL3D_FS, ['aP', 'aN', 'aC', 'aG', 'aK']), shadow: prog(GL3D_SVS, GL3D_SFS, ['aP', 'aN', 'aC', 'aG', 'aK']), quad: prog(GL3D_QVS, GL3D_QFS, ['aQ']),
        vbo: gl.createBuffer(), ibo: gl.createBuffer(), qbo: gl.createBuffer(), vao: gl.createVertexArray(), qvao: gl.createVertexArray(), mesh: null, nIdx: 0, fb: null, w: 0, h: 0,
        vcap: 0 // ((2.2.1, GR-24) the new buffer has no room yet: with the old context's size kept here it was never made, and after a context was lost no surface was drawn)
      });
      gl.bindVertexArray(GL3D.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, GL3D.vbo);
      [[0, 3, 0], [1, 3, 3], [2, 3, 6], [3, 2, 9], [4, 1, 11]].forEach(([l, n, off]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, GLV * 4, off * 4); });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, GL3D.ibo);
      gl.bindVertexArray(GL3D.qvao);
      gl.bindBuffer(gl.ARRAY_BUFFER, GL3D.qbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
      gl.bindVertexArray(null);
      // the lamp's map (2048 × 2048 depths, compared and filtered by the GPU)
      const tex = (w, h, ifmt, fmt, type, cmp) => {
        // (made on unit 0, so that the lamp's map on unit 1 stays bound)
        const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
        const f = cmp ? gl.LINEAR : gl.NEAREST;
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (cmp) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); }
        gl.texStorage2D(gl.TEXTURE_2D, 1, ifmt, w, h);
        return t;
      };
      GL3D.tex = tex;
      GL3D.SH = 2048; GL3D.shTex = tex(GL3D.SH, GL3D.SH, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, true);
      GL3D.shFb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, GL3D.shFb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, GL3D.shTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (GL3D.gl !== gl) return; GL3D.state = 0; GL3D.gl = null; }); // (told late: another context may be in use by then)
      GL3D.renderer = (() => { const x = gl.getExtension('WEBGL_debug_renderer_info'); return x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER)); })();
      GL3D.state = 1;
    } catch (e) { GL3D.state = -1; GL3D.error = String(e && e.message || e).slice(0, 200); }
  }
  // the textures of the depth peeling, for a size in pixels
  function gl3dPeelTargets(w, h) {
    const G = GL3D, gl = G.gl;
    if (G.fb && G.w === w && G.h === h) return;
    if (G.fb) { [G.colT, G.accT, G.dep[0], G.dep[1]].forEach((t) => gl.deleteTexture(t)); gl.deleteFramebuffer(G.fb); gl.deleteFramebuffer(G.accFb); }
    G.colT = G.tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE); G.accT = G.tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
    G.dep = [G.tex(w, h, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT), G.tex(w, h, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT)];
    G.fb = gl.createFramebuffer(); G.accFb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, G.accFb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, G.accT, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    G.w = w; G.h = h;
  }
  // the numbers of a corner sent to the GPU: the point in the camera's axes (x right, y up, z away from the eye), the
  // normal, the color (0 to 255), gi and gj (−1e4 for none), the group
  const GLV = 12;
  // the triangles of the drawing (tb: triBuf) drawn with WebGL 2 and laid into the 2D canvas g at once (so the box is
  // behind them and the axes, labels, sizes and the glass in front of a tank over them). o: W, H, q (pixels for each CSS
  // pixel), cx, cy, S (the camera of draw3d: screen = (cx + x·S, cy − y·S)), ZR (the depth range), lamp (toward the lamp,
  // the camera's axes), dark, mesh (the lines), groups (GL3D_NG of { mat, see, cast }: the material (MATS), how opaque
  // when see-through (0: not), whether it casts the lamp's shadow), shadow, layers (of the depth peeling), fade
  // ([r, g, b, amount], "Volume and surface"), finish, probe (the tests: the pixels in the lamp's shadow). Returns what was drawn.
  function gl3dPaint(g, tb, o) {
    const G = GL3D, gl = G.gl, t0 = performance.now();
    if (!gl || gl.isContextLost()) { G.state = 0; return null; }
    const w = Math.max(1, Math.round(o.W * o.q)), h = Math.max(1, Math.round(o.H * o.q));
    if (G.cv.width !== w || G.cv.height !== h) { G.cv.width = w; G.cv.height = h; }
    // the corners, from the triangles of the 2D canvas (the place on the screen back to the camera's axes)
    const nv = tb.n * 3, F = tb.f, K = tb.gk, iS = 1 / o.S;
    if (!G.vbuf || G.vbuf.length < nv * GLV) G.vbuf = new Float32Array(Math.max(nv * GLV, 4096 * GLV) * 1.5 | 0);
    const B = G.vbuf, used = new Set();
    for (let v = 0; v < nv; v++) {
      const a = v * CV, b = v * GLV, k = K[(v / 3) | 0];
      B[b] = (F[a] - o.cx) * iS; B[b + 1] = (o.cy - F[a + 1]) * iS; B[b + 2] = F[a + 2];
      B[b + 3] = F[a + 3]; B[b + 4] = F[a + 4]; B[b + 5] = F[a + 5];
      B[b + 6] = F[a + 6]; B[b + 7] = F[a + 7]; B[b + 8] = F[a + 8];
      const gi = F[a + 9], gj = F[a + 10];
      B[b + 9] = gi === gi ? gi : -1e4; B[b + 10] = gj === gj ? gj : -1e4; B[b + 11] = k;
      used.add(k);
    }
    gl.bindVertexArray(G.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, G.vbo);
    if (G.vcap !== B.length) { gl.bufferData(gl.ARRAY_BUFFER, B.byteLength, gl.DYNAMIC_DRAW); G.vcap = B.length; }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, B, 0, nv * GLV);
    gl.bindVertexArray(null);
    const ZR = o.ZR, L = o.lamp, ln = Math.hypot(L[0], L[1], L[2]) || 1, Lc = [L[0] / ln, L[1] / ln, L[2] / ln];
    let H = [Lc[0], Lc[1], Lc[2] - 1]; const hn = Math.hypot(H[0], H[1], H[2]) || 1; H = H.map((x) => x / hn);
    // the lamp's axes: depth along the light (away from the lamp), and two across it
    const LD = [-Lc[0], -Lc[1], -Lc[2]], up = Math.abs(LD[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    let LX = [up[1] * LD[2] - up[2] * LD[1], up[2] * LD[0] - up[0] * LD[2], up[0] * LD[1] - up[1] * LD[0]]; const lx = Math.hypot(...LX); LX = LX.map((x) => x / lx);
    const LY = [LD[1] * LX[2] - LD[2] * LX[1], LD[2] * LX[0] - LD[0] * LX[2], LD[0] * LX[1] - LD[1] * LX[0]];
    // the groups: their material, see-through and shadow (only those drawn count for the depth peeling)
    const NG = GL3D_NG, gm = new Float32Array(4 * NG), gb = new Float32Array(3 * NG), gs = new Float32Array(NG), gc = new Float32Array(NG);
    let anySee = false, anyClear = false;
    const info = [];
    for (let k = 0; k < NG; k++) {
      const q = (o.groups && o.groups[k]) || {}, m = q.mat || null;
      gm[4 * k] = m ? m.metal : 0; gm[4 * k + 1] = m ? m.rough : 0.5; gm[4 * k + 2] = m && m.opacity !== undefined ? m.opacity : 1; gm[4 * k + 3] = m ? 1 : 0;
      gb.set(m ? m.base : [0.5, 0.5, 0.5], 3 * k);
      gs[k] = q.see > 0 ? q.see : 0; gc[k] = q.cast === false ? 0 : 1;
      if (used.has(k)) {
        if (gs[k] > 0) anySee = true; else if (m && m.opacity !== undefined && m.opacity < 1) anyClear = true;
        info.push({ k, see: gs[k] > 0 ? Math.round(gs[k] * 100) / 100 : 0, mat: m ? m.key || '' : '', cast: gc[k] > 0 });
      }
    }
    const peel = anySee || anyClear, shadow = !!o.shadow && info.some((x) => x.cast);
    if (peel) gl3dPeelTargets(w, h);
    const lampAxes = (P) => { gl.uniform1f(P.u.uZR, ZR); gl.uniform3fv(P.u.uLX, LX); gl.uniform3fv(P.u.uLY, LY); gl.uniform3fv(P.u.uLD, LD); };
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    // the lamp's map (only what casts a shadow: not the glass of a tank)
    if (shadow) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, G.shFb); gl.viewport(0, 0, G.SH, G.SH);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(G.shadow.p); lampAxes(G.shadow); gl.uniform1fv(G.shadow.u['uGCast[0]'], gc);
      gl.bindVertexArray(G.vao); gl.drawArrays(gl.TRIANGLES, 0, nv);
    }
    const P = G.main;
    gl.useProgram(P.p); lampAxes(P);
    gl.uniform1f(P.u.uS, o.S); gl.uniform2f(P.u.uC, o.cx, o.cy); gl.uniform2f(P.u.uSize, o.W, o.H);
    gl.uniform3fv(P.u.uL, Lc); gl.uniform3fv(P.u.uH, H); { const f = Math.hypot(0.45, 0.45, 0.77); gl.uniform3fv(P.u.uF, [0.45 / f, -0.45 / f, -0.77 / f]); }
    gl.uniform1f(P.u.uDark, o.dark ? 1 : 0);
    const ms = o.mesh;
    gl.uniform4f(P.u.uMesh, ms ? ms[0] / 255 : 0, ms ? ms[1] / 255 : 0, ms ? ms[2] / 255 : 0, ms ? ms[3] : 0); gl.uniform1f(P.u.uMeshW, ms ? ms[4] * o.q / 2 : 0);
    gl.uniform4fv(P.u['uGMat[0]'], gm); gl.uniform3fv(P.u['uGBase[0]'], gb); gl.uniform1fv(P.u['uGSee[0]'], gs);
    const fd = o.fade;
    gl.uniform4f(P.u.uFade, fd ? fd[0] / 255 : 0, fd ? fd[1] / 255 : 0, fd ? fd[2] / 255 : 0, fd ? fd[3] : 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, G.shTex); gl.uniform1i(P.u.uSh, 1);
    gl.uniform1f(P.u.uShOn, shadow ? 1 : 0); gl.uniform1f(P.u.uShTex, 1 / G.SH);
    gl.uniform2f(P.u.uFB, w, h);
    gl.bindVertexArray(G.vao);
    // (for the tests only, data-sh-probe on the canvas: the pixels of the surfaces in the lamp's shadow and at the soft
    // edge of one, as the 2D canvas reports them; one more drawing, read back before the real one)
    let probe = null;
    if (o.probe && shadow) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1i(P.u.uPass, 2);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.uniform1i(P.u.uPrev, 0);
      gl.drawArrays(gl.TRIANGLES, 0, nv);
      const px = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
      let n = 0, inSh = 0, edge = 0;
      for (let i = 0; i < px.length; i += 4) { if (px[i + 3] < 128) continue; n++; const l = px[i]; if (l < 128) inSh++; if (l > 12 && l < 243) edge++; }
      probe = { px: inSh, edge, shown: n };
    }
    let layers = 0;
    if (!peel) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1i(P.u.uPass, 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null); gl.uniform1i(P.u.uPrev, 0);
      gl.drawArrays(gl.TRIANGLES, 0, nv);
    } else {
      // depth peeling: the nearest faces, then the nearest behind them, and so on, added front to back
      gl.bindFramebuffer(gl.FRAMEBUFFER, G.accFb); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      // (the first "last layer": depth 0, nothing peeled yet)
      gl.bindFramebuffer(gl.FRAMEBUFFER, G.fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, G.colT, 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, G.dep[1], 0);
      gl.clearDepth(0); gl.clear(gl.DEPTH_BUFFER_BIT); gl.clearDepth(1);
      const NL = o.layers || 6;
      for (let l = 0; l < NL; l++) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, G.fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, G.dep[l % 2], 0);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(P.p); gl.bindVertexArray(G.vao); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.dep[(l + 1) % 2]); gl.uniform1i(P.u.uPrev, 0);
        gl.uniform1i(P.u.uPass, 1);
        gl.drawArrays(gl.TRIANGLES, 0, nv);
        // under what is there: C += (1 − A) C_layer (premultiplied)
        gl.bindFramebuffer(gl.FRAMEBUFFER, G.accFb);
        gl.useProgram(G.quad.p); gl.bindVertexArray(G.qvao); gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE_MINUS_DST_ALPHA, gl.ONE);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.colT); gl.uniform1i(G.quad.u.uTex, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        layers++;
      }
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(G.quad.p); gl.bindVertexArray(G.qvao); gl.disable(gl.DEPTH_TEST);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.accT); gl.uniform1i(G.quad.u.uTex, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null);
    // (for the time on the screen: the GPU finished, so that the time is that of the drawing)
    if (o.finish) gl.finish();
    // laid into the 2D canvas now, in the order of the drawing (what draw3d draws after it is in front)
    G.cv.hidden = true;
    g.save(); g.imageSmoothingEnabled = true; g.drawImage(G.cv, 0, 0, o.W, o.H); g.restore();
    const tGl = performance.now() - t0;
    G.lastMs = tGl;
    return { gl: true, ms: Math.round(tGl * 10) / 10, layers, see: anySee, clear: anyClear, shadow, map: shadow ? [G.SH, G.SH] : null, probe, tris: tb.n, px: [w, h], q: o.q, groups: info,
      mat: info.filter((x) => x.mat).map((x) => x.mat).join(',') };
  }
  // the slope at p0 (value w0) from the points on its two sides, [place, value] (a: before, b: after;
  // null if none): the parabola through the three, or the line to the one there is
  function parabolaSlope(p0, w0, a, b) {
    if (a && b) {
      const h1 = p0 - a[0], h2 = b[0] - p0;
      if (h1 > 1e-9 && h2 > 1e-9) return (-h2 / (h1 * (h1 + h2))) * a[1] + ((h2 - h1) / (h1 * h2)) * w0 + (h1 / (h2 * (h1 + h2))) * b[1];
    }
    if (b && b[0] - p0 > 1e-9) return (b[1] - w0) / (b[0] - p0);
    if (a && p0 - a[0] > 1e-9) return (w0 - a[1]) / (p0 - a[0]);
    return 0;
  }
  // the normal of a surface at the points of its grid (in the box's axes u, v, w), for the points with
  // st 1: the slopes from a parabola through the point and its two neighbours, or (where the surface
  // ends, as a sphere at its rim) through the edge that refineRims found, which keeps the steep slopes
  // near an edge right; one-sided where there is a neighbour on one side only
  function gridNormals(s, D, U, V, Wz) {
    const nx = D.nx, ny = D.ny, n = nx * ny, st = s.proj.st, w = s.proj.pw, xs = D.xs, ys = D.ys, rim = s.rim || {};
    const N = s.nrm && s.nrm.length === 3 * n ? s.nrm : (s.nrm = new Float32Array(3 * n));
    const slope = parabolaSlope;
    const fromRim = (key, along) => { const e = rim[key]; return e && isFinite(e.z) ? [along(e), Wz(e.z)] : null; };
    // (1.15.0: a neighbour beyond the range of z has a real height all the same: the slope toward it, so that a surface
    // that rises steeply out of the box, as a derivative near where it has no finite value, is lit as steep there)
    const H = (kk, c) => (st[kk] === 1 ? [c, w[kk]] : st[kk] === 2 ? [c, Wz(s.z[kk])] : null);
    for (let k = 0; k < n; k++) {
      if (st[k] !== 1) continue;
      const i = k % nx, j = (k / nx) | 0, u0 = U(xs[i]), v0 = V(ys[j]);
      const L = i > 0 ? (H(k - 1, U(xs[i - 1])) || fromRim('h' + (k - 1), (e) => U(e.x))) : null;
      const R = i < nx - 1 ? (H(k + 1, U(xs[i + 1])) || fromRim('h' + k, (e) => U(e.x))) : null;
      const Dn = j > 0 ? (H(k - nx, V(ys[j - 1])) || fromRim('v' + (k - nx), (e) => V(e.y))) : null;
      const Up = j < ny - 1 ? (H(k + nx, V(ys[j + 1])) || fromRim('v' + k, (e) => V(e.y))) : null;
      const du = slope(u0, w[k], L, R), dv = slope(v0, w[k], Dn, Up);
      const l = Math.sqrt(du * du + dv * dv + 1);
      N[3 * k] = -du / l; N[3 * k + 1] = -dv / l; N[3 * k + 2] = 1 / l;
    }
    // (1.15.0) where a surface rises out of the box, the normals of the grid points next to it, which light the steep
    // part up to the cut, are evened out with their neighbours along it: one by one they lit it in stripes
    if (st.some((t) => t === 2)) {
      const M = new Float32Array(N);
      for (let k = 0; k < n; k++) {
        if (st[k] !== 1) continue;
        const i = k % nx, j = (k / nx) | 0;
        let edge = false;
        for (const q of [i > 0 ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, j > 0 ? k - nx : -1, j < ny - 1 ? k + nx : -1]) if (q >= 0 && st[q] === 2) edge = true;
        if (!edge) continue;
        let a = 0, b = 0, c = 0;
        for (let jj = Math.max(0, j - 1); jj <= Math.min(ny - 1, j + 1); jj++) for (let ii = Math.max(0, i - 1); ii <= Math.min(nx - 1, i + 1); ii++) {
          const q = jj * nx + ii;
          if (st[q] === 1) { a += N[3 * q]; b += N[3 * q + 1]; c += N[3 * q + 2]; }
        }
        const l = Math.hypot(a, b, c) || 1;
        M[3 * k] = a / l; M[3 * k + 1] = b / l; M[3 * k + 2] = c / l;
      }
      N.set(M);
    }
    return N;
  }

  // ---- the light near the edge where a surface ends (1.9.3)
  // A sphere √(r² − x² − y²) ends at its rim, where it stands upright: near the rim its height rises
  // as the square root of the distance to the rim, and its normal turns from level to tilted within
  // the last cell. Blending the normals of the corners of that cell in a straight line (1.9.2) made
  // the light wrong by an amount that depended on how far each grid point happened to be from the rim,
  // which showed as streaks across the band next to the rim. The square of the height above the rim,
  // G = (w − w_rim)², changes smoothly there instead (on a sphere it is r² − x² − y²), so G and its
  // slopes can be blended across a cell in a straight line. For a surface that ends this way (tested
  // on the grid lines that cross its edge), the grid points within a few cells of the edge get the
  // normal (−∂G/∂u, −∂G/∂v, 2·|w − w_rim|) (turned to +w), and the cells there are cut into smaller
  // triangles whose corners are lifted to the height w_rim ± √G (draw3d, rimTri), so that near the rim
  // they lie on the rounded surface instead of on the flat cell below it. Sets s.rm
  // (G, the side of the edge and the level part at the grid points, or null) and, at the edge points
  // of s.rimP, G = 0, the side and the level part; improves s.nrm and s.cnrm at those grid points.
  // camN: from the box's axes to the camera's.
  function rimModel(s, D, U, V, camN) {
    s.rm = null;
    const rp = s.rimP, P = s.proj;
    if (!rp || !P) return null;
    const nx = D.nx, ny = D.ny, n = nx * ny, xs = D.xs, ys = D.ys, st = P.st, pw = P.pw;
    const keys = Object.keys(rp);
    if (keys.length < 4) return null;
    // (the grid point inside the surface on the grid line of an edge point, and the next one inward)
    const inner = (key) => {
      const ka = +key.slice(1), hz = key[0] === 'h', kb = hz ? ka + 1 : ka + nx;
      const kin = st[ka] === 1 ? ka : kb, k2 = 2 * kin - (kin === ka ? kb : ka);
      const ok2 = k2 >= 0 && k2 < n && st[k2] === 1 && (!hz || ((k2 / nx) | 0) === ((kin / nx) | 0));
      return { kin, k2: ok2 ? k2 : -1, hz };
    };
    // Does the surface end as a square root? Along a grid line into it from its edge, G grows in a
    // straight line, so G / d (d: the distance to the edge) is about the same at the first two grid
    // points; for a surface that ends at a slant, with its height in a straight line, G / d grows by
    // the ratio of the two distances. The test passes when it is nearer the first.
    let tested = 0, passed = 0;
    for (const key of keys) {
      const e = rp[key], { kin, k2, hz } = inner(key);
      if (k2 < 0) continue;
      const at = (k) => (hz ? U(xs[k % nx]) : V(ys[(k / nx) | 0]));
      const pe = hz ? e.u : e.v, d1 = Math.abs(at(kin) - pe), d2 = Math.abs(at(k2) - pe);
      if (!(d1 > 0.05 * (d2 - d1)) || !(d2 > d1)) continue;  // (an edge point too near a grid point says nothing)
      tested++;
      const h1 = pw[kin] - e.w, h2 = pw[k2] - e.w;
      if (!(h1 * h2 > 0 && Math.abs(h2) > Math.abs(h1))) continue;
      if (Math.abs(Math.log((h2 * h2 / d2) / (h1 * h1 / d1))) < 0.5 * Math.log(d2 / d1)) passed++;
    }
    if (tested < 4 || passed < 0.7 * tested) return null;
    // the height of the edge near each grid point: the edge points within RM cells, weighted by
    // 1 / distance² (on a sphere the rim lies at one height; elsewhere it may change along the edge)
    const RM = 3, zs = new Float64Array(n), ws = new Float64Array(n);
    for (const key of keys) {
      const e = rp[key], i0 = Math.round(e.gi), j0 = Math.round(e.gj);
      for (let j = Math.max(0, j0 - RM); j <= Math.min(ny - 1, j0 + RM); j++) {
        for (let i = Math.max(0, i0 - RM); i <= Math.min(nx - 1, i0 + RM); i++) {
          const k = j * nx + i, dd = (i - e.gi) * (i - e.gi) + (j - e.gj) * (j - e.gj);
          if (st[k] !== 1 || dd > RM * RM) continue;
          const wt = 1 / (dd + 0.01);
          zs[k] += wt * e.w; ws[k] += wt;
        }
      }
    }
    const G = new Float32Array(n).fill(-1), SG = new Int8Array(n), GU = new Float32Array(n), GV = new Float32Array(n), ZR = new Float32Array(n);
    const N = s.nrm, CN = s.cnrm;
    for (let k = 0; k < n; k++) {
      if (!(ws[k] > 0)) continue;
      const zr = zs[k] / ws[k], h = pw[k] - zr;
      if (!(h !== 0)) continue;
      const i = k % nx, j = (k / nx) | 0, sq = (w) => (w - zr) * (w - zr);
      // the neighbours on the four sides: grid points with a value, or the edge points between
      const side = (kk, place, key) => (st[kk] === 1 ? [place, sq(pw[kk])] : rp[key] ? [key[0] === 'h' ? rp[key].u : rp[key].v, sq(rp[key].w)] : null);
      const Lf = i > 0 ? side(k - 1, U(xs[i - 1]), 'h' + (k - 1)) : null, Rt = i < nx - 1 ? side(k + 1, U(xs[i + 1]), 'h' + k) : null;
      const Dn = j > 0 ? side(k - nx, V(ys[j - 1]), 'v' + (k - nx)) : null, Up = j < ny - 1 ? side(k + nx, V(ys[j + 1]), 'v' + k) : null;
      const gu = parabolaSlope(U(xs[i]), h * h, Lf, Rt), gv = parabolaSlope(V(ys[j]), h * h, Dn, Up);
      const sg = h > 0 ? 1 : -1;
      G[k] = h * h; SG[k] = sg; GU[k] = -sg * gu; GV[k] = -sg * gv; ZR[k] = zr;
      // the normal at the point (+w), in the box's axes and in the camera's
      const nu = -sg * gu, nv = -sg * gv, nw = 2 * Math.abs(h), l = Math.hypot(nu, nv, nw) || 1;
      N[3 * k] = nu / l; N[3 * k + 1] = nv / l; N[3 * k + 2] = nw / l;
      const c3 = camN(nu / l, nv / l, nw / l);
      CN[3 * k] = c3[0]; CN[3 * k + 1] = c3[1]; CN[3 * k + 2] = c3[2];
    }
    // (fix/3d-first-colors) How much of the rounding a grid point has: 1 where all the grid points around it have G on the
    // same side of the edge (every cell there is cut into rounded triangles), 0 at the last of them, next to cells drawn
    // flat. The rounded triangles lift the middle of their sides above the straight line between the corners, and
    // where such a side was also the side of a flat cell, a crack opened between the two, a pixel wide: with WebGL 2 it
    // showed as dark specks in short rows, three cells from the edge (the 2D canvas filled such cracks)
    const LAM = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      if (!(G[k] >= 0)) continue;
      const i = k % nx, j = (k / nx) | 0;
      let all = 1;
      for (let jj = Math.max(0, j - 1); jj <= Math.min(ny - 1, j + 1) && all; jj++) {
        for (let ii = Math.max(0, i - 1); ii <= Math.min(nx - 1, i + 1); ii++) {
          const q = jj * nx + ii;
          if (st[q] === 1 ? !(G[q] >= 0) || SG[q] !== SG[k] : st[q] !== 0) { all = 0; break; }
        }
      }
      LAM[k] = all;
    }
    // the edge points: G = 0, and the level part from the slopes of G, carried on in a straight line
    // from the two grid points inside on the same grid line (G changes smoothly; on a sphere its slopes
    // change in a straight line, so this is exact), or from the one there is
    for (const key of keys) {
      const e = rp[key], { kin, k2, hz } = inner(key);
      if (!(G[kin] >= 0)) continue;
      let gu = GU[kin], gv = GV[kin];
      if (k2 >= 0 && G[k2] >= 0 && SG[k2] === SG[kin]) {
        const at = (k) => (hz ? U(xs[k % nx]) : V(ys[(k / nx) | 0]));
        const t = (at(kin) - (hz ? e.u : e.v)) / (at(k2) - at(kin));  // (how far beyond kin, in steps from k2 to kin)
        if (t >= 0 && t < 1.5) { gu += t * (GU[kin] - GU[k2]); gv += t * (GV[kin] - GV[k2]); }
      }
      const h = Math.hypot(gu, gv);
      e.G = 0; e.sg = SG[kin]; e.L = camN(gu, gv, 0); e.zr = e.w; e.lam = LAM[kin];
      if (h > 1e-9) e.n = camN(gu / h, gv / h, 0);
    }
    return (s.rm = { G, SG, ZR, LAM, L: (k) => camN(GU[k], GV[k], 0) });
  }

  // ---- the measured solid as a real liquid (1.9.1), a pale gelatin in a deep-colored skin (1.9.2)
  // While "Volume and surface" is open, the solid that is measured looks like a pale gelatin held by a
  // clear, glossy skin of a deeper shade of the same color: its top (the measured part of the
  // surface), its side walls and its floor. It is traced for every pixel instead of being painted face
  // by face: a closed mesh of the solid is laid over the pixels with the depth of every face it
  // crosses, so that the thickness of gelatin along each line of sight is known, and the other
  // surfaces in front of it hide it. As in a real gelatin, the light is absorbed a little on its way
  // (Beer–Lambert) and scattered in its pale color, more where it is thicker; the skin is thin and
  // clear where it is looked at straight and deep in color at a slant, where the line of sight goes
  // through more of it, so that the outline of the solid shows in the deep color; it mirrors a bright
  // room (a sky above, a floor below, a large soft lamp and a sharp glint), more at a slant (Fresnel);
  // and what lies behind is seen bent (refraction).

  // The mesh: the cells of the grid inside the region, cut along the circle of a disk and along the
  // edge found for a surface that ends (a sphere, refineRims), each with a face on sheet A (the
  // measured surface) and on sheet B (the second surface, or the floor z = 0), and walls where the
  // region ends. Neighbouring cells share their points, so that the mesh has no gaps: every line of
  // sight goes in and out of the liquid by turns. Values outside the box are taken at its top or
  // bottom. The normals of the sheets come from the slopes at the grid points (a smooth surface).
  function liquidMesh(D, VS, vf, vg, M) {
    const { U, V, Wz, EZ } = M, xs = D.xs, ys = D.ys, nx = D.nx, ny = D.ny, n = nx * ny;
    const cw = (z) => Math.max(-EZ, Math.min(EZ, Wz(z)));
    const real = (z) => z !== null && z !== undefined && z === z;
    const R2 = VS.disk ? VS.R * VS.R : Infinity, w0 = cw(0);
    const okA = new Uint8Array(n), okB = new Uint8Array(n), inside = new Uint8Array(n);
    const wa = new Float64Array(n), wb = new Float64Array(n);
    for (let k = 0; k < n; k++) {
      const za = vf.z[k], zb = vg ? vg.z[k] : 0, x = xs[k % nx], y = ys[(k / nx) | 0];
      okA[k] = real(za) ? 1 : 0; okB[k] = real(zb) ? 1 : 0;
      if (okA[k]) wa[k] = cw(za);
      if (okB[k]) wb[k] = vg ? cw(zb) : w0;
      inside[k] = okA[k] && okB[k] && x * x + y * y <= R2 && (!VS.enc || VS.enc[k] > 0) ? 1 : 0;
    }
    // the normal of a sheet at a grid point: the one found for the surface (gridNormals, 1.9.2: a
    // parabola through the neighbours or the rim) where the point is in the box; otherwise from the
    // slopes to its neighbours (all of length 1, so that they mix evenly along a face)
    const gridNormal = (w, ok, k) => {
      const sv = w === wa ? vf : vg, sn = sv && sv.nrm, sst = sv && sv.proj && sv.proj.st;
      if (sn && sst && sst[k] === 1 && sn.length === 3 * n) return [sn[3 * k], sn[3 * k + 1], sn[3 * k + 2]];
      const i = k % nx, j = (k / nx) | 0;
      const il = i > 0 && ok[k - 1] ? i - 1 : i, ir = i < nx - 1 && ok[k + 1] ? i + 1 : i;
      const jl = j > 0 && ok[k - nx] ? j - 1 : j, jr = j < ny - 1 && ok[k + nx] ? j + 1 : j;
      const du = ir > il ? (w[j * nx + ir] - w[j * nx + il]) / (U(xs[ir]) - U(xs[il])) : 0;
      const dv = jr > jl ? (w[jr * nx + i] - w[jl * nx + i]) / (V(ys[jr]) - V(ys[jl])) : 0, l = Math.sqrt(du * du + dv * dv + 1);
      return [-du / l, -dv / l, 1 / l];
    };
    const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
    // the points: x, y, the values on sheets A and B, and their normals
    const PX = [], PY = [], PA = [], PB = [], NA = [], NB = [];
    const add = (x, y, a, b, na, nb) => { PX.push(x); PY.push(y); PA.push(a); PB.push(b); NA.push(na); NB.push(nb); return PX.length - 1; };
    const gid = new Int32Array(n).fill(-1);
    const gridPoint = (k) => {
      if (gid[k] < 0) gid[k] = add(xs[k % nx], ys[(k / nx) | 0], wa[k], wb[k], gridNormal(wa, okA, k), vg ? gridNormal(wb, okB, k) : [0, 0, 1]);
      return gid[k];
    };
    // where a grid edge leaves the region: the nearest of the circle and the edges of the two surfaces
    const cuts = new Map();
    const cutPoint = (key, k1, k2) => {
      let c = cuts.get(key);
      if (c) return c;
      const p = inside[k1] ? k1 : k2, q = p === k1 ? k2 : k1;
      const xp = xs[p % nx], yp = ys[(p / nx) | 0], xq = xs[q % nx], yq = ys[(q / nx) | 0];
      const along = (e) => (xq !== xp ? (e.x - xp) / (xq - xp) : (e.y - yp) / (yq - yp));
      let t = 1, circ = false;
      // (1.11.0: the enclosed part ends where d = 0, by the straight line between the two points)
      if (VS.enc && okA[q] && okB[q] && !(VS.enc[q] > 0)) t = Math.max(0, Math.min(1, VS.enc[p] / (VS.enc[p] - VS.enc[q])));
      if (xq * xq + yq * yq > R2) {
        const dx = xq - xp, dy = yq - yp, A = dx * dx + dy * dy, B = 2 * (xp * dx + yp * dy), C = xp * xp + yp * yp - R2;
        t = Math.max(0, Math.min(1, (-B + Math.sqrt(Math.max(0, B * B - 4 * A * C))) / (2 * A))); circ = true;
      }
      const rimA = !okA[q] ? (vf.rim && vf.rim[key]) || null : null, rimB = vg && !okB[q] ? (vg.rim && vg.rim[key]) || null : null;
      const tA = !okA[q] ? (rimA ? Math.max(0, Math.min(1, along(rimA))) : 0) : 2, tB = vg && !okB[q] ? (rimB ? Math.max(0, Math.min(1, along(rimB))) : 0) : 2;
      if (tA < t) { t = tA; circ = false; }
      if (tB < t) { t = tB; circ = false; }
      // the values at t: along the edge to the far end, or to the edge of the surface that was found
      const at = (w, ok, rim, tr, k) => (ok[q] ? lerp(w[p], w[q], t) : rim && tr > 0 ? lerp(w[p], cw(rim.z), Math.min(1, t / tr)) : w[p]);
      const a = at(wa, okA, rimA, tA), b = vg ? at(wb, okB, rimB, tB) : w0;
      // (where a surface ends, as a sphere at its rim, it stands upright: its normal is level, the way
      // the surface falls toward its edge)
      const level = (n) => { const h = Math.hypot(n[0], n[1]); return h > 0.05 ? [n[0] / h, n[1] / h, 0] : [U(xq) - U(xp), V(yq) - V(yp), 0]; };
      const na = okA[q] ? lerp3(gridNormal(wa, okA, p), gridNormal(wa, okA, q), t) : rimA ? level(gridNormal(wa, okA, p)) : gridNormal(wa, okA, p);
      const nb = !vg ? [0, 0, 1] : okB[q] ? lerp3(gridNormal(wb, okB, p), gridNormal(wb, okB, q), t) : rimB ? level(gridNormal(wb, okB, p)) : gridNormal(wb, okB, p);
      c = { id: add(lerp(xp, xq, t), lerp(yp, yq, t), a, b, na, nb), circ };
      cuts.set(key, c);
      return c;
    };
    const TV = [], TN = [], TK = [];   // triangles: 3 points (2 × point + sheet), 9 normal values, kind (1 A, 2 B, 3 wall)
    const tri = (v0, v1, v2, n0, n1, n2, kind) => { TV.push(v0, v1, v2); TN.push(n0[0], n0[1], n0[2], n1[0], n1[1], n1[2], n2[0], n2[1], n2[2]); TK.push(kind); };
    const kx = (D.xs[nx - 1] - D.xs[0]) / (2 * M.EX), ky = (D.ys[ny - 1] - D.ys[0]) / (2 * M.EY);
    let walls = 0, floor = 0;
    // a disk with hardly any grid points inside it: rings and sectors of its own, with the values
    // between the grid points (bilinear), and the normals of the nearest grid point
    if (VS.disk) {
      let pin = 0;
      for (let k = 0; k < n; k++) if (xs[k % nx] ** 2 + ys[(k / nx) | 0] ** 2 <= R2) pin++;
      if (pin < 9) {
        const at = (x, y) => {
          const fi = (x - xs[0]) / (xs[nx - 1] - xs[0]) * (nx - 1), fj = (y - ys[0]) / (ys[ny - 1] - ys[0]) * (ny - 1);
          if (!(fi >= 0 && fi <= nx - 1 && fj >= 0 && fj <= ny - 1)) return null;
          const i = Math.min(nx - 2, Math.floor(fi)), j = Math.min(ny - 2, Math.floor(fj)), fa = fi - i, fb = fj - j, k = j * nx + i, C = [k, k + 1, k + nx + 1, k + nx];
          if (!C.every((c) => okA[c] && okB[c])) return null;
          const bil = (w) => w[C[0]] * (1 - fa) * (1 - fb) + w[C[1]] * fa * (1 - fb) + w[C[2]] * fa * fb + w[C[3]] * (1 - fa) * fb;
          const kn = Math.round(fj) * nx + Math.round(fi);
          return add(x, y, bil(wa), bil(wb), gridNormal(wa, okA, kn), vg ? gridNormal(wb, okB, kn) : [0, 0, 1]);
        };
        const NR = 6, NS = 64, ids = [at(0, 0)];
        for (let r = 1; r <= NR; r++) for (let m = 0; m < NS; m++) ids.push(at(VS.R * r / NR * Math.cos(2 * Math.PI * m / NS), VS.R * r / NR * Math.sin(2 * Math.PI * m / NS)));
        if (ids.some((v) => v === null)) return { PX, PY, PA, PB, TV, TN, TK, walls, floor, tris: 0 };
        const id = (r, m) => (r ? ids[1 + (r - 1) * NS + (m % NS)] : ids[0]);
        const face = (a, b, c) => { tri(2 * a, 2 * b, 2 * c, NA[a], NA[b], NA[c], 1); tri(2 * a + 1, 2 * b + 1, 2 * c + 1, NB[a], NB[b], NB[c], 2); if (!vg) floor++; };
        for (let m = 0; m < NS; m++) {
          face(id(0, 0), id(1, m), id(1, m + 1));
          for (let r = 1; r < NR; r++) { face(id(r, m), id(r + 1, m), id(r + 1, m + 1)); face(id(r, m), id(r + 1, m + 1), id(r, m + 1)); }
          const p = id(NR, m), q = id(NR, m + 1), np = [PX[p] * kx, PY[p] * ky, 0], nq = [PX[q] * kx, PY[q] * ky, 0];
          tri(2 * p, 2 * q, 2 * q + 1, np, nq, nq, 3); tri(2 * p, 2 * q + 1, 2 * p + 1, np, nq, np, 3); walls++;
        }
        return { PX, PY, PA, PB, TV, TN, TK, walls, floor, tris: TK.length };
      }
    }
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const k0 = j * nx + i, K = [k0, k0 + 1, k0 + nx + 1, k0 + nx];
        const nIn = inside[K[0]] + inside[K[1]] + inside[K[2]] + inside[K[3]];
        if (!nIn) continue;
        const E = [['h' + k0, k0, k0 + 1], ['v' + (k0 + 1), k0 + 1, k0 + 1 + nx], ['h' + (k0 + nx), k0 + nx, k0 + nx + 1], ['v' + k0, k0, k0 + nx]];
        const outer = (j === 0 ? 1 : 0) | (i === nx - 2 ? 2 : 0) | (j === ny - 2 ? 4 : 0) | (i === 0 ? 8 : 0);
        // the outline of the part inside, around the cell (corners, then where an edge leaves or enters)
        let poly = [];
        for (let e = 0; e < 4; e++) {
          const kc = K[e], kn = K[(e + 1) % 4];
          if (inside[kc]) poly.push({ id: gridPoint(kc), mask: (1 << e) | (1 << ((e + 3) % 4)), cut: false });
          if (inside[kc] !== inside[kn]) { const c = cutPoint(E[e][0], E[e][1], E[e][2]); poly.push({ id: c.id, mask: 1 << e, cut: true, circ: c.circ, enter: !inside[kc] }); }
        }
        // along the circle between where it leaves the cell's part and where it comes back: points of the arc
        if (VS.disk && nIn < 4) {
          const out = [];
          poly.forEach((p, m) => {
            out.push(p);
            const q = poly[(m + 1) % poly.length];
            if (!(p.cut && p.circ && !p.enter && q.cut && q.circ && q.enter)) return;
            const ta = Math.atan2(PY[p.id], PX[p.id]);
            let dt = Math.atan2(PY[q.id], PX[q.id]) - ta;
            while (dt <= 0) dt += 2 * Math.PI;
            if (dt > Math.PI) return;
            const steps = Math.ceil(dt / 0.05);
            const all = (ok) => ok[K[0]] && ok[K[1]] && ok[K[2]] && ok[K[3]];
            const xa = xs[i], xb = xs[i + 1], ya = ys[j], yb = ys[j + 1];
            for (let s = 1; s < steps; s++) {
              const th = ta + dt * s / steps, x = VS.R * Math.cos(th), y = VS.R * Math.sin(th), f = s / steps;
              const fa = (x - xa) / (xb - xa), fb = (y - ya) / (yb - ya);
              const bil = (w) => w[K[0]] * (1 - fa) * (1 - fb) + w[K[1]] * fa * (1 - fb) + w[K[2]] * fa * fb + w[K[3]] * (1 - fa) * fb;
              const a = all(okA) ? bil(wa) : lerp(PA[p.id], PA[q.id], f), b = !vg ? w0 : all(okB) ? bil(wb) : lerp(PB[p.id], PB[q.id], f);
              out.push({ id: add(x, y, a, b, lerp3(NA[p.id], NA[q.id], f), lerp3(NB[p.id], NB[q.id], f)), mask: 0, cut: true, circ: true, arc: true });
            }
          });
          poly = out;
        }
        if (poly.length < 3) continue;
        // the faces on the two sheets (fans: the outline is convex in x and y)
        for (let m = 1; m + 1 < poly.length; m++) {
          const a = poly[0].id, b = poly[m].id, c = poly[m + 1].id;
          tri(2 * a, 2 * b, 2 * c, NA[a], NA[b], NA[c], 1);
          tri(2 * a + 1, 2 * b + 1, 2 * c + 1, NB[a], NB[b], NB[c], 2);
          if (!vg) floor++;
        }
        // walls along the edge of the region
        for (let m = 0; m < poly.length; m++) {
          const p = poly[m], q = poly[(m + 1) % poly.length];
          if (!(p.cut && q.cut) && !(p.mask & q.mask & outer)) continue;
          let np, nq;
          if (p.circ && q.circ) { np = [PX[p.id] * kx, PY[p.id] * ky, 0]; nq = [PX[q.id] * kx, PY[q.id] * ky, 0]; }
          else { const du = U(PX[q.id]) - U(PX[p.id]), dv = V(PY[q.id]) - V(PY[p.id]); np = nq = [dv, -du, 0]; }
          tri(2 * p.id, 2 * q.id, 2 * q.id + 1, np, nq, nq, 3);
          tri(2 * p.id, 2 * q.id + 1, 2 * p.id + 1, np, nq, np, 3);
          walls++;
        }
      }
    }
    return { PX, PY, PA, PB, TV, TN, TK, walls, floor, tris: TK.length };
  }

  // A triangle laid over the pixels of a layer: calls px(index, l0, l1, l2) for every pixel whose
  // centre it covers, with the weights of its corners (pixels on an edge shared by two triangles go
  // to one of them only, so that a line of sight crosses a closed mesh an even number of times).
  function rasterTri(ax, ay, bx, by, cx, cy, LW, LH, px) {
    // (the corners on a grid of 1/256 pixel: the sums below are then exact, and the same for the two
    // triangles beside an edge)
    ax = Math.round(ax * 256) / 256; ay = Math.round(ay * 256) / 256; bx = Math.round(bx * 256) / 256;
    by = Math.round(by * 256) / 256; cx = Math.round(cx * 256) / 256; cy = Math.round(cy * 256) / 256;
    let area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (!(Math.abs(area) > 1e-12)) return;
    let sw = false;
    if (area < 0) { let t = bx; bx = cx; cx = t; t = by; by = cy; cy = t; area = -area; sw = true; }
    const x0 = Math.max(0, Math.floor(Math.min(ax, bx, cx) - 0.5)), x1 = Math.min(LW - 1, Math.ceil(Math.max(ax, bx, cx) - 0.5));
    const y0 = Math.max(0, Math.floor(Math.min(ay, by, cy) - 0.5)), y1 = Math.min(LH - 1, Math.ceil(Math.max(ay, by, cy) - 0.5));
    if (x0 > x1 || y0 > y1) return;
    // edge functions (b, c), (c, a), (a, b); a pixel exactly on an edge counts for the "top-left" ones
    const e0x = cx - bx, e0y = cy - by, e1x = ax - cx, e1y = ay - cy, e2x = bx - ax, e2y = by - ay;
    const b0 = e0y < 0 || (e0y === 0 && e0x > 0) ? 0 : -1e-300, b1 = e1y < 0 || (e1y === 0 && e1x > 0) ? 0 : -1e-300;
    const b2 = e2y < 0 || (e2y === 0 && e2x > 0) ? 0 : -1e-300, inv = -1 / area;
    for (let y = y0; y <= y1; y++) {
      const py = y + 0.5, row = y * LW, qx = x0 + 0.5;
      const v0 = (qx - bx) * e0y - (py - by) * e0x, v1 = (qx - cx) * e1y - (py - cy) * e1x, v2 = (qx - ax) * e2y - (py - ay) * e2x;
      // the pixels of the row inside: from where all three edge functions are ≤ 0 (with y down and the
      // corners turned so that the area is positive), found for each edge, then tested exactly
      let lo = 0, hi = x1 - x0;
      if (e0y > 0) hi = Math.min(hi, Math.floor(-v0 / e0y) + 1); else if (e0y < 0) lo = Math.max(lo, Math.ceil(-v0 / e0y) - 1); else if (v0 > b0) continue;
      if (e1y > 0) hi = Math.min(hi, Math.floor(-v1 / e1y) + 1); else if (e1y < 0) lo = Math.max(lo, Math.ceil(-v1 / e1y) - 1); else if (v1 > b1) continue;
      if (e2y > 0) hi = Math.min(hi, Math.floor(-v2 / e2y) + 1); else if (e2y < 0) lo = Math.max(lo, Math.ceil(-v2 / e2y) - 1); else if (v2 > b2) continue;
      if (lo < 0) lo = 0;
      if (hi > x1 - x0) hi = x1 - x0;
      let w0 = v0 + lo * e0y, w1 = v1 + lo * e1y, w2 = v2 + lo * e2y;
      for (let x = x0 + lo; x <= x0 + hi; x++, w0 += e0y, w1 += e1y, w2 += e2y) {
        if (w0 > b0 || w1 > b1 || w2 > b2) continue;
        if (sw) px(row + x, w0 * inv, w2 * inv, w1 * inv); else px(row + x, w0 * inv, w1 * inv, w2 * inv);
      }
    }
  }

  let EXPT = null;
