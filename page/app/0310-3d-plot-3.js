  // The gelatin: laid over the pixels of the part of the canvas it covers (q pixels for each CSS
  // pixel), then shaded and put over what is drawn behind it. Along each line of sight, from the eye:
  // at every face of the skin a little light is mirrored (more at a slant), and the skin shows its own
  // deep color and lets the rest through in that color (both more at a slant); between a face where
  // it goes in and the next where it comes out, the gelatin scatters its pale color (more where it is
  // thick, and what comes through is that much less) and absorbs a little; at the end, what is drawn
  // behind, seen bent by the gelatin in front of it.
  function liquidPaint(g, c, M, mesh, opaque, vc, dark, q) {
    const { proj, T, U, V, dpr, W, H, RV, S } = M;
    const np = mesh.PX.length, none = { shown: 0, odd: 0, q, thick: 0 };
    if (!np) return none;
    const sx = new Float64Array(2 * np), sy = new Float64Array(2 * np), sd = new Float64Array(2 * np);
    let mnx = Infinity, mny = Infinity, mxx = -Infinity, mxy = -Infinity;
    for (let p = 0; p < np; p++) {
      const u = U(mesh.PX[p]), v = V(mesh.PY[p]);
      for (let h = 0; h < 2; h++) {
        proj(u, v, h ? mesh.PB[p] : mesh.PA[p]);
        const k = 2 * p + h;
        sx[k] = T[0]; sy[k] = T[1]; sd[k] = T[2];
        if (T[0] < mnx) mnx = T[0]; if (T[0] > mxx) mxx = T[0]; if (T[1] < mny) mny = T[1]; if (T[1] > mxy) mxy = T[1];
      }
    }
    const bx0 = Math.max(0, Math.floor(mnx) - 2), by0 = Math.max(0, Math.floor(mny) - 2), bx1 = Math.min(W, Math.ceil(mxx) + 2), by1 = Math.min(H, Math.ceil(mxy) + 2);
    if (bx1 <= bx0 || by1 <= by0) return none;
    const LW = Math.ceil((bx1 - bx0) * q), LH = Math.ceil((by1 - by0) * q), NP = LW * LH;
    const lx = (x) => (x - bx0) * q, ly = (y) => (y - by0) * q;
    // (the buffers are kept for the next drawing: the graph is drawn again and again while it is turned)
    const K = 6, B = Q3.liqBuf && Q3.liqBuf.n >= NP ? Q3.liqBuf : (Q3.liqBuf = { n: NP, zop: new Float32Array(NP), cnt: new Uint8Array(NP), dep: new Float32Array(NP * K), shd: new Uint32Array(NP * K), near: new Float32Array(NP), nrm: new Float32Array(NP * 2) });
    const zop = B.zop, cnt = B.cnt, dep = B.dep, shd = B.shd, near = B.near, nrm = B.nrm;
    zop.fill(Infinity, 0, NP); cnt.fill(0, 0, NP); near.fill(Infinity, 0, NP);
    // the nearest of the other surfaces at each pixel (what is drawn in front of the liquid hides it)
    let ad, bd, cd;
    const opx = (i, l0, l1, l2) => { const d = l0 * ad + l1 * bd + l2 * cd; if (d < zop[i]) zop[i] = d; };
    for (const o of opaque) {
      const pr = o.s && o.s.proj;
      const P = o.poly ? o.poly.map((p) => [p.x, p.y, p.d]) : o.pts.map((k) => [pr.px[k], pr.py[k], pr.pd[k]]);
      for (let m = 1; m + 1 < P.length; m++) {
        ad = P[0][2]; bd = P[m][2]; cd = P[m + 1][2];
        rasterTri(lx(P[0][0]), ly(P[0][1]), lx(P[m][0]), ly(P[m][1]), lx(P[m + 1][0]), ly(P[m + 1][1]), LW, LH, opx);
      }
    }
    // the room mirrored by the skin: sky above and floor below, a large soft lamp at the upper left (the
    // light of the graph) with a sharp glint, and a smaller lamp at the right; much brighter than the
    // page, as real lamps are
    const skyI = dark ? 0.42 : 0.98, groundI = dark ? 0.12 : 0.58;
    const Lx = -0.42, Ly = 0.62, Lz = -0.66, F0 = 0.035, lampI = dark ? 24 : 18;
    const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // a lamp: a lit rectangle (half width w, half height h, seen from the liquid, with soft edges) in
    // the direction (x, y, z) of the camera's axes, upright
    const lamp = (x, y, z, w, h) => {
      const l = Math.sqrt(x * x + y * y + z * z); x /= l; y /= l; z /= l;
      const e = Math.sqrt(z * z + x * x), ax = z / e, az = -x / e;      // across: level, at right angles to it
      const bx = y * az, by = z * ax - x * az, bz = -y * ax;            // up: at right angles to both
      return [x, y, z, ax, az, bx, by, bz, w, h];
    };
    const [A0, A1, A2, A3, A4, A5, A6, A7, A8, A9] = lamp(-0.42, 0.62, -0.66, 0.26, 0.36), [B0, B1, B2, B3, B4, B5, B6, B7, B8, B9] = lamp(0.8, 0.22, -0.55, 0.07, 0.42);
    const edge = (lim, v) => { v = v < 0 ? -v : v; if (v >= lim) return 0; const t = (lim - v) / (lim * 0.28); return t >= 1 ? 1 : t * t * (3 - 2 * t); };
    const lampAt = (rx, ry, rz) => {
      let s = 0, d = rx * A0 + ry * A1 + rz * A2;
      if (d > 0.2) s += edge(A8, (rx * A3 + rz * A4) / d) * edge(A9, (rx * A5 + ry * A6 + rz * A7) / d);
      d = rx * B0 + ry * B1 + rz * B2;
      if (d > 0.2) s += 0.5 * edge(B8, (rx * B3 + rz * B4) / d) * edge(B9, (rx * B5 + ry * B6 + rz * B7) / d);
      return s;
    };
    // The light of a face depends only on its normal in the camera's axes (x right, y up, z away, toward
    // the eye): it is worked out once for a grid of normals (x and y from −1 to 1) for this view: the
    // light the skin mirrors, the share of the light that goes into it, how much of the skin the line of
    // sight goes through (1 looked at straight, more at a slant), and how much light falls on it.
    const NL = q < 1 ? 128 : 256, lutKey = [NL, RV[2], RV[5], RV[8], dark, 'skin3'].join();
    if (!Q3.liqLut || Q3.liqLut.key !== lutKey) {
      const lut = new Float32Array(NL * NL * 4);
      for (let iy = 0; iy < NL; iy++) {
        for (let ix = 0; ix < NL; ix++) {
          let cx = ix / (NL - 1) * 2 - 1, cy = iy / (NL - 1) * 2 - 1, r2 = cx * cx + cy * cy;
          if (r2 > 1) { const r = Math.sqrt(r2); cx /= r; cy /= r; r2 = 1; }
          const cz = -Math.sqrt(1 - r2), cosT = -cz, om = Math.min(0.9, 1 - cosT), fr = F0 + (1 - F0) * om * om * om * om * om;
          const rx = 2 * cosT * cx, ry = 2 * cosT * cy, rz = 2 * cosT * cz + 1;
          const rl = rx * Lx + ry * Ly + rz * Lz;
          const env = groundI + (skyI - groundI) * sm(-0.3, 0.45, RV[2] * rx + RV[5] * ry + RV[8] * rz) + lampI * lampAt(rx, ry, rz) + (rl > 0.99 ? 60 * Math.pow(rl, 1500) : 0);
          const o = (iy * NL + ix) * 4;
          lut[o] = fr * env; lut[o + 1] = 1 - fr; lut[o + 2] = 1 / Math.max(cosT * cosT, 0.006);
          lut[o + 3] = 0.42 + 0.58 * Math.max(0, cx * Lx + cy * Ly + cz * Lz);
        }
      }
      Q3.liqLut = { key: lutKey, lut };
    }
    const lut = Q3.liqLut.lut, half = (NL - 1) / 2;
    // each face crossed: its depth and its light; for the nearest, its normal (for the bending of what is behind)
    const TV = mesh.TV, TN = mesh.TN, CN = new Float64Array(9);
    const lpx = (i, l0, l1, l2) => {
      const d = l0 * ad + l1 * bd + l2 * cd;
      let cx = l0 * CN[0] + l1 * CN[3] + l2 * CN[6], cy = l0 * CN[1] + l1 * CN[4] + l2 * CN[7], cz = l0 * CN[2] + l1 * CN[5] + l2 * CN[8];
      const nl = Math.sqrt(cx * cx + cy * cy + cz * cz), sg = cz > 0 ? -1 / nl : 1 / nl;
      cx *= sg; cy *= sg;
      const pk = ((cy + 1) * half + 0.5 | 0) * NL + ((cx + 1) * half + 0.5 | 0);
      const n0 = cnt[i];
      if (n0 < K) { dep[i * K + n0] = d; shd[i * K + n0] = pk; cnt[i] = n0 + 1; }
      else {
        // (more faces than kept: the farthest one gives way)
        let far = 0;
        for (let m = 1; m < K; m++) if (dep[i * K + m] > dep[i * K + far]) far = m;
        if (d < dep[i * K + far]) { dep[i * K + far] = d; shd[i * K + far] = pk; }
      }
      if (d < near[i]) { near[i] = d; nrm[2 * i] = cx; nrm[2 * i + 1] = cy; }
    };
    for (let t = 0; t < mesh.TK.length; t++) {
      const a = TV[3 * t], b = TV[3 * t + 1], cc = TV[3 * t + 2];
      ad = sd[a]; bd = sd[b]; cd = sd[cc];
      // the normals of the corners in the camera's axes
      for (let m = 0; m < 3; m++) {
        const nu = TN[9 * t + 3 * m], nv = TN[9 * t + 3 * m + 1], nw = TN[9 * t + 3 * m + 2];
        CN[3 * m] = RV[0] * nu + RV[1] * nv + RV[2] * nw; CN[3 * m + 1] = RV[3] * nu + RV[4] * nv + RV[5] * nw; CN[3 * m + 2] = RV[6] * nu + RV[7] * nv + RV[8] * nw;
      }
      rasterTri(lx(sx[a]), ly(sy[a]), lx(sx[b]), ly(sy[b]), lx(sx[cc]), ly(sy[cc]), LW, LH, lpx);
    }
    // what is drawn behind (device pixels), to be seen through the liquid
    const DX0 = Math.floor(bx0 * dpr), DY0 = Math.floor(by0 * dpr), DW = Math.min(c.width, Math.ceil(bx1 * dpr)) - DX0, DH = Math.min(c.height, Math.ceil(by1 * dpr)) - DY0;
    const bg = g.getImageData(DX0, DY0, DW, DH).data;
    // inside, a pale gelatin (1.9.2): a strong color for what it absorbs, a pale one for the light it
    // scatters (a little cloudy, paler where it is thick); the skin: a deep shade of the same color (the
    // light it scatters, SS), and what it absorbs (a little of every color, SN, and more of the others,
    // SD), for each time the line of sight goes through it straight
    const ab = hslRgb(vc.hue, 0.9, 0.5).map((v) => 1 - v / 255), sc = hslRgb(vc.hue, dark ? 0.5 : 0.55, dark ? 0.82 : 0.9).map((v) => v / 255);
    const skin = hslRgb(vc.hue, 0.75, dark ? 0.34 : 0.3).map((v) => v / 255), tint = dark ? [0.92, 0.96, 1.08] : [0.97, 0.99, 1.03];
    const SN = 0.02, SD = 0.08, SS = 0.06, SA0 = SN + SD * ab[0] + SS, SA1 = SN + SD * ab[1] + SS, SA2 = SN + SD * ab[2] + SS;
    const KAP = 0.1, BETA = 1.4, SCAT = dark ? 0.48 : 0.35, ETA = 0.25, KA0 = KAP * ab[0], KA1 = KAP * ab[1], KA2 = KAP * ab[2];
    // e^−x from a table (x from 0 to 16 in steps of 1/64, between them on a straight line): far quicker
    // than Math.exp for every stretch of liquid
    if (!EXPT) { EXPT = new Float64Array(1026); for (let n = 0; n < 1026; n++) EXPT[n] = Math.exp(-n / 64); }
    const ex = (x) => { x *= 64; if (x >= 1024) return EXPT[1024]; const n = x | 0, f = x - n; return EXPT[n] + (EXPT[n + 1] - EXPT[n]) * f; };
    const out = new ImageData(LW, LH), od = out.data, idx = new Uint8Array(K);
    let shown = 0, odd = 0, thick = 0;
    for (let i = 0; i < NP; i++) {
      const n0 = cnt[i];
      if (n0 & 1) odd++;  // (a line of sight that goes in and does not come out: a gap in the mesh; for the tests)
      // (a face of the liquid that meets another surface, as along the circle of a disk, counts as in front of it)
      const z = zop[i] + 0.01;
      if (!n0 || near[i] >= z) continue;
      // the faces in order from the eye
      for (let m = 0; m < n0; m++) idx[m] = m;
      for (let m = 1; m < n0; m++) { const v = idx[m], dv = dep[i * K + v]; let r = m - 1; while (r >= 0 && dep[i * K + idx[r]] > dv) { idx[r + 1] = idx[r]; r--; } idx[r + 1] = v; }
      let t0 = 1, t1 = 1, t2 = 1, c0 = 0, c1 = 0, c2 = 0, inl = false, from = 0, th = 0, m = 0;
      for (; m <= n0; m++) {
        const k = i * K + idx[m], d = m < n0 ? dep[k] : Infinity, end = d >= z;
        // (with no face left before what is drawn behind: an odd number of faces in all is a gap at an
        // edge, not counted; otherwise the liquid goes on to what is drawn behind)
        if (end && (!inl || m === n0)) break;
        // two faces at nearly the same depth, both seen edge-on (a sliver at the rim, where two sheets meet): neither counts. ((2.3.0, NG-154) seen from the front they count: where the
        // surface goes through z = 0 the solid is as thin as nothing, but its two skins are there, as beside it; left out, the white page showed as a dotted line)
        if (!end && m + 1 < n0 && dep[i * K + idx[m + 1]] - d < 0.004 && dep[i * K + idx[m + 1]] < z && lut[shd[k] * 4 + 2] > 11 && lut[shd[i * K + idx[m + 1]] * 4 + 2] > 11) { m++; continue; }
        if (inl) {
          // a stretch of gelatin: it scatters its pale color, and what comes through is less by that and by what it absorbs
          const len = (end ? z : d) - from, s = SCAT * (1 - ex(BETA * len));
          c0 += t0 * sc[0] * s; c1 += t1 * sc[1] * s; c2 += t2 * sc[2] * s;
          t0 *= (1 - s) * ex(KA0 * len); t1 *= (1 - s) * ex(KA1 * len); t2 *= (1 - s) * ex(KA2 * len);
          th += len;
        }
        if (end) break;
        // the skin: the light it mirrors, its own deep color (where light falls on it), and what goes
        // through it, in its color (pf: how much of the skin the line of sight goes through)
        const o = shd[k] * 4, refl = lut[o], pass = lut[o + 1], pf = lut[o + 2], lit = pass * (1 - ex(SS * pf)) * lut[o + 3];
        c0 += t0 * (refl * tint[0] + lit * skin[0]); c1 += t1 * (refl * tint[1] + lit * skin[1]); c2 += t2 * (refl * tint[2] + lit * skin[2]);
        t0 *= pass * ex(SA0 * pf); t1 *= pass * ex(SA1 * pf); t2 *= pass * ex(SA2 * pf);
        inl = !inl; from = d;
      }
      // what is behind, seen bent: toward the middle of a rounded front, more where the liquid is thicker
      let X = ((i % LW) + 0.5) / q + bx0, Y = (((i / LW) | 0) + 0.5) / q + by0;
      const k = ETA * Math.min(th, 2.2) * S * 0.3, ox = -nrm[2 * i] * k, oy = nrm[2 * i + 1] * k;
      const li = Math.round(lx(X + ox) - 0.5), lj = Math.round(ly(Y + oy) - 0.5);
      if (li >= 0 && lj >= 0 && li < LW && lj < LH && zop[lj * LW + li] > near[i]) { X += ox; Y += oy; }
      let bxp = X * dpr - DX0 - 0.5, byp = Y * dpr - DY0 - 0.5;
      bxp = bxp < 0 ? 0 : bxp > DW - 1.001 ? DW - 1.001 : bxp; byp = byp < 0 ? 0 : byp > DH - 1.001 ? DH - 1.001 : byp;
      const xi = bxp | 0, yi = byp | 0, fx = bxp - xi, fy = byp - yi, b4 = (yi * DW + xi) * 4, o4 = i * 4;
      const w00 = (1 - fx) * (1 - fy) / 255, w10 = fx * (1 - fy) / 255, w01 = (1 - fx) * fy / 255, w11 = fx * fy / 255, r4 = DW * 4;
      const r = c0 + t0 * (bg[b4] * w00 + bg[b4 + 4] * w10 + bg[b4 + r4] * w01 + bg[b4 + r4 + 4] * w11);
      const gg = c1 + t1 * (bg[b4 + 1] * w00 + bg[b4 + 5] * w10 + bg[b4 + r4 + 1] * w01 + bg[b4 + r4 + 5] * w11);
      const bb = c2 + t2 * (bg[b4 + 2] * w00 + bg[b4 + 6] * w10 + bg[b4 + r4 + 2] * w01 + bg[b4 + r4 + 6] * w11);
      // (a soft knee instead of a hard clip, so that bright glints keep their shape)
      od[o4] = 255 * (r < 0.9 ? r : 1 - 0.1 * ex((r - 0.9) * 10)) + 0.5; od[o4 + 1] = 255 * (gg < 0.9 ? gg : 1 - 0.1 * ex((gg - 0.9) * 10)) + 0.5;
      od[o4 + 2] = 255 * (bb < 0.9 ? bb : 1 - 0.1 * ex((bb - 0.9) * 10)) + 0.5;
      od[o4 + 3] = 255;
      shown++; thick += th;
    }
    // soft edges: a pixel of the liquid beside pixels without it lets a little of the background through
    const DS = [];
    for (let i = 0; i < NP; i++) {
      if (!od[i * 4 + 3]) continue;
      const x = i % LW;
      let e = 0;
      if (x > 0 && !od[(i - 1) * 4 + 3]) e++; if (x < LW - 1 && !od[(i + 1) * 4 + 3]) e++;
      if (i >= LW && !od[(i - LW) * 4 + 3]) e++; if (i + LW < NP && !od[(i + LW) * 4 + 3]) e++;
      if (e) DS.push(i, e);
    }
    for (let m = 0; m < DS.length; m += 2) od[DS[m] * 4 + 3] = Math.round(255 * (1 - 0.2 * DS[m + 1]));
    const off = document.createElement('canvas');
    off.width = LW; off.height = LH;
    off.getContext('2d').putImageData(out, 0, 0);
    g.save();
    g.imageSmoothingEnabled = true;
    g.drawImage(off, bx0, by0, LW / q, LH / q);
    g.restore();
    return { shown, odd, q, thick: shown ? Math.round(thick / shown * 1000) / 1000 : 0 };
  }
  // The solid of revolution growing from its region (1.12.0, B0): the parts of the surfaces at an angle
  // around the axis of up to theta are drawn, theta from 0 to 360° in 2 s; then the graph is turned
  // with a finger as always. A touch stops it; with "reduce motion" the solid is shown at once.
  // ax: 'h', the axis along x (the angle of (y, z)), 'v', along z (the angle of (x, y)).
  // asked: ▶ was pressed (it plays also with "reduce motion"; only the automatic start does not)
  function startGrow(ax, asked) {
    Q3.grow = null;
    if (Q3.angleRow) Q3.angleRow.hidden = false;
    if (!asked && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { if (Q3.canvas) Q3.canvas.dataset.grow = 'still'; showAngle3d(360); return; }
    const G = Q3.grow = { ax, theta: 0, t0: 0, last: 0 };
    const step = (now) => {
      if (Q3.grow !== G) return;
      if (!G.t0) G.t0 = now;
      // (not on the screen, or the app in the background: it waits, and goes on when seen again)
      const r = Q3.canvas && Q3.canvas.getBoundingClientRect();
      if (document.hidden || !r || !r.width || r.bottom < 0 || r.top > (window.innerHeight || 0)) { if (G.last) G.t0 += now - G.last; G.last = now; requestAnimationFrame(step); return; }
      G.last = now;
      G.theta = Math.min(2 * Math.PI, (now - G.t0) / 2000 * 2 * Math.PI);
      if (Q3.canvas) Q3.canvas.dataset.grow = String(Math.round(G.theta * 180 / Math.PI));
      showAngle3d(Math.round(G.theta * 180 / Math.PI));
      if (G.theta >= 2 * Math.PI) Q3.grow = null;
      draw3d();
      if (Q3.grow === G) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function showAngle3d(deg) { if (Q3.angle) { Q3.angle.value = String(deg); Q3.angleVal.textContent = deg + '°'; } }
  // the slider: the solid turned by deg degrees (360: whole), drawn at once
  function setAngle3d(deg) {
    if (!Q3.revInfo) return;
    deg = Math.max(0, Math.min(360, deg));
    showAngle3d(deg);
    Q3.grow = deg >= 360 ? null : { ax: Q3.revInfo, theta: deg * Math.PI / 180, still: true };
    if (Q3.canvas) Q3.canvas.dataset.grow = String(deg);
    draw3d();
  }
  // (1.12.0, BG08, BG19) the full drawing after a turn, with the lamp back at the upper left of the screen and
  // the fine shadows: what is on the screen is copied to a layer over the graph, which fades out over 0.2 s
  // once the full drawing is underneath, so that the shadows do not change at once
  function shadowCrossFade(c) {
    const wrap = c.parentElement;
    if (!wrap || !c.width) return null;
    let o = Q3.fadeLayer;
    if (!o) { o = Q3.fadeLayer = el('canvas', { class: 'plot-fade', 'aria-hidden': 'true' }); }
    if (o.parentElement !== wrap) wrap.insertBefore(o, c.nextSibling);
    if (o.width !== c.width || o.height !== c.height) { o.width = c.width; o.height = c.height; }
    const x = o.getContext('2d');
    x.clearRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0);
    clearTimeout(Q3.fadeTimer);
    o.style.transition = 'none'; o.style.opacity = '1'; o.hidden = false;
    return o;
  }
  // the time of the frames while the graph is turned (1.12.0, BG08; for the tests: the median of three frames of
  // a turn after the first one, the time between two drawings, or the time of a drawing itself when the finger
  // moves more slowly than the screen). Returns the strength of the shadows: always 1 (1.12.0, BG19: until
  // then they faded out over 0.2 s when the frames came more slowly than 30 a second, and on a slow phone
  // that still looked like the shadows going away; now the lamp stays on the box while the graph is turned,
  // and the shadows of the drawing before the turn are drawn again with only a new projection, draw3d)
  function turnShadow(now) {
    Q3.shK = 1; Q3.shSlow = false;
    if (!Q3.turning) { Q3.lastTurn = 0; return 1; }
    if (Q3.lastTurn && now - Q3.lastTurn < 250) {
      const dt = Math.min(now - Q3.lastTurn, (Q3.lastDrawMs || 0) * 1.3 + 4);
      Q3.turnN = (Q3.turnN || 0) + 1;
      if (Q3.turnN > 1) {
        const L = Q3.turnList || (Q3.turnList = []);
        L.push(dt); if (L.length > 3) L.shift();
        const med = L.length < 3 ? 0 : L.slice().sort((x, y) => x - y)[1];
        Q3.turnMs = med || dt;
      }
    }
    Q3.lastTurn = now;
    return 1;
  }
  // ---- solids and tanks of "Shapes" in 3D (1.12.0, D6; QCalc Pro)
  // A solid of the shapes tool, or a tank with its liquid, is drawn in the 3D graph from triangles made
  // here from its sizes (not from formulas z = f(x, y)). They go into the same buffer as the cells of the
  // surfaces (surfacePaint), so that the solid is shaded, casts shadows and keeps them while it is turned
  // (BG19), and its edges are as smooth as the screen allows (no steps of a grid, BG09). A solid of
  // revolution is its profile turned around its axis (while it grows, by the angle so far, with the faces
  // of the cut); a box or a prism is its base pulled up. A tank: its container of glass, drawn by the
  // canvas with a little color (its back before the liquid, its front after it, with its outline and its
  // seams), and the liquid as a solid of its own color up to the level, with the volume scale on the wall,
  // the amount at the level and the level that can be dragged.
  // A mesh: v the vertices, MV numbers each (x, y, z, the normal, r, g, b, and gi, gj for the lines that
  // surfacePaint draws where one of them is a whole number: 0.5 for none in that direction, NaN for no
  // lines at all), t the triangles (three indices each), lines the seams and edges to draw on glass
  // (rings: lists of vertex indices)
  const MV = 11;
  const newMesh = () => ({ v: [], t: [], lines: [] });
  // a point of a profile: t along the axis, r from it, the normal (nt, nr) in the plane of the axis, gj
  const pp = (t, r, nt, nr, gj) => ({ t, r, nt, nr, gj });
  // a straight piece of a profile from (t0, r0) to (t1, r1) in m parts, gj from g0 to g1; flat: no lines
  // along it from the turning (a disk)
  function lineSeg(t0, r0, t1, r1, g0, g1, m, flat) {
    const dt = t1 - t0, dr = r1 - r0, L = Math.hypot(dt, dr) || 1, n = m || 1, pts = [];
    for (let k = 0; k <= n; k++) { const f = k / n; pts.push(pp(t0 + dt * f, r0 + dr * f, -dr / L, dt / L, g0 + (g1 - g0) * f)); }
    return { pts, flat: !!flat };
  }
  // a curved piece from the points [t, r] (fine enough to look smooth): the normals from the neighbours,
  // gj from g0 to g1 along it (or gjOf(t, r))
  function curveSeg(P, g0, g1, gjOf) {
    const n = P.length, pts = [];
    for (let k = 0; k < n; k++) {
      const a = P[Math.max(0, k - 1)], b = P[Math.min(n - 1, k + 1)], dt = b[0] - a[0], dr = b[1] - a[1], L = Math.hypot(dt, dr) || 1;
      pts.push(pp(P[k][0], P[k][1], -dr / L, dt / L, gjOf ? gjOf(P[k][0], P[k][1]) : g0 + (g1 - g0) * k / Math.max(1, n - 1)));
    }
    return { pts, flat: false };
  }
  // an arc of a circle in the plane of the profile: centre (tc, rc), radius q, from the angle a0 to a1
  // (a point is (tc + q cos α, rc + q sin α); its normal points away from the centre)
  function arcSeg(tc, rc, q, a0, a1, m, gjOf) {
    const pts = [];
    for (let k = 0; k <= m; k++) { const a = a0 + (a1 - a0) * k / m, c = Math.cos(a), s = Math.sin(a); pts.push(pp(tc + q * c, Math.max(0, rc + q * s), c, s, gjOf(a, k))); }
    return { pts, flat: false };
  }
  // the triangles of a simple polygon [[x, y], …] by cutting off ears: indices into it (points in a straight
  // line with their neighbours are left out first; a polygon that cannot be cut is left as far as it got)
  function earClip(P0) {
    const map = [], P = [];
    const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let span = 0;
    for (const p of P0) span = Math.max(span, Math.abs(p[0]), Math.abs(p[1]));
    const eps = (span || 1) * (span || 1) * 1e-12;
    for (let i = 0; i < P0.length; i++) {
      const a = P0[(i + P0.length - 1) % P0.length], b = P0[i], c = P0[(i + 1) % P0.length];
      if (Math.abs(cr(a, b, c)) > eps) { map.push(i); P.push(b); }
    }
    const n = P.length, out = [];
    if (n < 3) return out;
    let area = 0;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
    const idx = [];
    for (let i = 0; i < n; i++) idx.push(area > 0 ? i : n - 1 - i); // (counterclockwise)
    const inTri = (p, a, b, c) => cr(a, b, p) > eps && cr(b, c, p) > eps && cr(c, a, p) > eps;
    for (let guard = 0; idx.length > 3 && guard < n * n; guard++) {
      let cut = false;
      for (let i = 0; i < idx.length; i++) {
        const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length], a = P[ia], b = P[ib], c = P[ic];
        if (cr(a, b, c) <= eps) continue;
        let ok = true;
        for (const j of idx) if (j !== ia && j !== ib && j !== ic && inTri(P[j], a, b, c)) { ok = false; break; }
        if (!ok) continue;
        out.push(map[ia], map[ib], map[ic]); idx.splice(i, 1); cut = true; break;
      }
      if (!cut) break;
    }
    if (idx.length === 3) out.push(map[idx[0]], map[idx[1]], map[idx[2]]);
    return out;
  }
  // a profile turned around an axis into M. segs: the smooth pieces (an edge between two of them); o: axis
  // 'z' (standing: (x, y, z) = (r cos φ, r sin φ, t) + c) or 'x' (lying: (t, r cos φ, r sin φ) + c), theta the
  // angle turned (2π: whole), n the pieces of a whole turn, rgb, mer the angle between two lines along the
  // solid (0: none), cut the color of the two faces of the cut (a solid turned less than a whole turn),
  // poly and tri the outline of the profile and its triangles (kept by the caller), rings: the indices of
  // the points of the profile whose circles are drawn as lines (glass)
  function revolve(M, segs, o) {
    const th = o.theta === undefined ? 2 * Math.PI : Math.max(0, o.theta), full = th >= 2 * Math.PI - 1e-9;
    const NS = Math.max(2, Math.ceil(o.n * Math.max(th, 1e-3) / (2 * Math.PI)));
    const c0 = o.c || [0, 0, 0], col = o.rgb, lying = o.axis === 'x', V = M.v;
    const put = (t, r, ph, nt, nr, gi, gj) => {
      const c = Math.cos(ph), s = Math.sin(ph);
      if (lying) V.push(c0[0] + t, c0[1] + r * c, c0[2] + r * s, nt, nr * c, nr * s, col[0], col[1], col[2], gi, gj);
      else V.push(c0[0] + r * c, c0[1] + r * s, c0[2] + t, nr * c, nr * s, nt, col[0], col[1], col[2], gi, gj);
    };
    let pk = 0;
    for (const seg of segs) {
      const b0 = V.length / MV, P = seg.pts;
      for (let j = 0; j < P.length; j++, pk++) {
        const p = P[j];
        for (let i = 0; i <= NS; i++) { const ph = th * i / NS; put(p.t, p.r, ph, p.nt, p.nr, seg.noLines ? NaN : seg.flat || !o.mer ? 0.5 : ph / o.mer, p.gj); }
        if (o.rings && o.rings.indexOf(pk) >= 0) { const ring = []; for (let i = 0; i <= NS; i++) ring.push(b0 + j * (NS + 1) + i); M.lines.push(ring); }
      }
      for (let j = 0; j + 1 < P.length; j++) {
        const axA = P[j].r < 1e-12, axB = P[j + 1].r < 1e-12;
        for (let i = 0; i < NS; i++) {
          const a = b0 + j * (NS + 1) + i, b = a + 1, c = a + NS + 1, d = c + 1;
          if (!axA) M.t.push(a, b, d);
          if (!axB) M.t.push(a, d, c);
        }
      }
    }
    if (full || !o.cut || !o.poly) return M;
    // the faces of the cut: the outline of the profile (closed along the axis) at 0 and at the angle turned
    const cc = o.cut;
    for (const ph of [0, th]) {
      const b0 = V.length / MV, c = Math.cos(ph), s = Math.sin(ph);
      for (const [r, t] of o.poly) {
        if (lying) V.push(c0[0] + t, c0[1] + r * c, c0[2] + r * s, 0, -s, c, cc[0], cc[1], cc[2], NaN, NaN);
        else V.push(c0[0] + r * c, c0[1] + r * s, c0[2] + t, -s, c, 0, cc[0], cc[1], cc[2], NaN, NaN);
      }
      for (const k of o.tri) M.t.push(b0 + k);
    }
    return M;
  }
  // the outline of a profile in (r, t) without the points that are there twice, and its triangles
  function profileOutline(segs) {
    const poly = [];
    for (const seg of segs) for (const p of seg.pts) { const q = poly[poly.length - 1]; if (!q || Math.abs(q[0] - p.r) + Math.abs(q[1] - p.t) > 1e-12) poly.push([p.r, p.t]); }
    const a = poly[0], b = poly[poly.length - 1];
    if (poly.length > 2 && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 1e-12) poly.pop();
    return { poly, tri: earClip(poly) };
  }
  // a mesh moved and scaled (x·a, y·b, z·c; the normals with 1/a, 1/b, 1/c): an ellipsoid from a sphere
  function scaleMesh(M, a, b, c) {
    const V = M.v;
    for (let k = 0; k < V.length; k += MV) { V[k] *= a; V[k + 1] *= b; V[k + 2] *= c; V[k + 3] /= a; V[k + 4] /= b; V[k + 5] /= c; }
    return M;
  }
  // a polygon (the base, [[x, y], …] counterclockwise) pulled up from z = 0 to z = h into M, or to a point
  // (apex [x, y, h]): a box, a prism, a pyramid. Lines along the edges (gi, gj whole numbers there)
  function extrude(M, base, h, rgb, apex) {
    const V = M.v, n = base.length, col = rgb;
    const push = (x, y, z, nx, ny, nz, gi, gj) => V.push(x, y, z, nx, ny, nz, col[0], col[1], col[2], gi, gj);
    // the bottom (and the top): a fan from the centre, the lines at the edge
    const cx = base.reduce((s, p) => s + p[0], 0) / n, cy = base.reduce((s, p) => s + p[1], 0) / n;
    for (const [z, nz] of apex ? [[0, -1]] : [[0, -1], [h, 1]]) {
      const b0 = V.length / MV;
      push(cx, cy, z, 0, 0, nz, 0.5, 0.5);
      for (const [x, y] of base) push(x, y, z, 0, 0, nz, 0.5, 0);
      for (let i = 0; i < n; i++) M.t.push(b0, b0 + 1 + i, b0 + 1 + (i + 1) % n);
    }
    // the sides: one face for each edge of the base, lines at its edges
    for (let i = 0; i < n; i++) {
      const [x1, y1] = base[i], [x2, y2] = base[(i + 1) % n], ex = x2 - x1, ey = y2 - y1, b0 = V.length / MV;
      if (apex) {
        const [ax, ay, az] = apex, ux = ax - x1, uy = ay - y1, uz = az;
        let nx = ey * uz, ny = -ex * uz, nz = ex * uy - ey * ux; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
        // (two triangles, from the middle of the base edge, so that gi is 0 along one slanted edge and 1 along
        // the other: lines along all three edges)
        push(x1, y1, 0, nx, ny, nz, 0, 0); push((x1 + x2) / 2, (y1 + y2) / 2, 0, nx, ny, nz, 0.5, 0); push(x2, y2, 0, nx, ny, nz, 1, 0);
        push(ax, ay, az, nx, ny, nz, 0, 0.5); push(ax, ay, az, nx, ny, nz, 1, 0.5);
        M.t.push(b0, b0 + 1, b0 + 3, b0 + 1, b0 + 2, b0 + 4);
        continue;
      }
      const L = Math.hypot(ex, ey) || 1, nx = ey / L, ny = -ex / L;
      push(x1, y1, 0, nx, ny, 0, 0, 0); push(x2, y2, 0, nx, ny, 0, 1, 0); push(x2, y2, h, nx, ny, 0, 1, 1); push(x1, y1, h, nx, ny, 0, 0, 1);
      M.t.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3);
    }
    return M;
  }
  const rgbCss = (c) => 'rgb(' + c.map((x) => Math.round(x)).join(',') + ')';
  // the colors: a solid (from the accent of the theme, a little lighter), the faces of its cut, the liquid
  function modelColors() {
    const css = getComputedStyle(document.documentElement), dark = document.documentElement.classList.contains('dark');
    const acc = cssRgb(css.getPropertyValue('--accent').trim()) || [37, 99, 235];
    return { solid: mixRgb(acc, [255, 255, 255], dark ? 0.1 : 0.3), cut: mixRgb(acc, [255, 255, 255], dark ? 0.45 : 0.62), liquid: dark ? [64, 156, 255] : [22, 132, 240] };
  }
  // the profile of a head of a tank (headGeo) from its base (z = 0, r) to its tip (z = a, 0): denser near
  // the tip, where the radius changes fastest
  function headPts(g, m) {
    const out = [];
    for (let k = 0; k <= m; k++) { const z = g.a * Math.sin(k / m * Math.PI / 2); out.push([z, k === m ? 0 : g.prof(z)]); }
    return out;
  }
  // The model of a solid from a profile ("Solid from a profile", D2) for the 3D graph (1.13.0, fix/profile-3d-step). Until
  // then it was drawn as the surfaces z = ±√(r(x)² − y²) on a grid of 61 × 61, and a grid of z = f(x, y) cannot draw
  // the face of a step, where the radius jumps (the specRims did not close it either): on the author's phone the
  // stepped shaft of the examples had a ragged gap at its step, through which the inside showed. Now, as a solid of
  // "Shapes" (shapeModel), the meridian of "Save as STL" (stlProfilePoly: the outer profile up, across the top, the
  // inner profile down, across the bottom) is turned about the z axis, standing on the floor: the steps, the flat
  // ends, a pointed end and the inside of a container are faces of their own, the same as in the STL file, and it
  // grows by turning (the row of the angle). o, i: the points of the outer and the inner profile (pfPoints; i null),
  // smooth: monotone cubic between the points. Returns null when it cannot be drawn (the inner profile outside the
  // heights of the outer one).
  const PF_MAX_PTS = 160, PF_CORNER = Math.cos(12 * Math.PI / 180);
  // the points of an open chain [[t, r], …] that stay within tol of it (Douglas–Peucker; the two ends stay)
  function pfSimplify(P, tol) {
    const keep = new Uint8Array(P.length), st = [[0, P.length - 1]];
    keep[0] = keep[P.length - 1] = 1;
    while (st.length) {
      const [a, b] = st.pop(), [ax, ay] = P[a], dx = P[b][0] - ax, dy = P[b][1] - ay, L = Math.hypot(dx, dy);
      let best = -1, bd = tol;
      for (let k = a + 1; k < b; k++) {
        const d = L > 0 ? Math.abs((P[k][0] - ax) * dy - (P[k][1] - ay) * dx) / L : Math.hypot(P[k][0] - ax, P[k][1] - ay);
        if (d > bd) { bd = d; best = k; }
      }
      if (best >= 0) { keep[best] = 1; st.push([a, best], [best, b]); }
    }
    return P.filter((p, k) => keep[k]);
  }
  function profileModel(o, i, smooth) {
    const C = modelColors();
    // a smooth profile sampled as for STL (12 points a piece), fewer when it has many pieces
    const per = Math.max(2, Math.min(12, Math.round(240 / Math.max(1, o.length + (i ? i.length : 0) - 2))));
    const P = stlProfilePoly(o, i, smooth, per);
    if (!P || P.length < 3) return null;
    const z0 = o[0].z, raw = P.map(([z, r]) => [z - z0, Math.max(0, r)]);
    const top = Math.max(...raw.map((p) => p[0])), R = Math.max(...raw.map((p) => p[1]));
    if (!(top > 0) || !(R > 0) || !isFinite(top + R)) return null;
    const span = Math.max(top, R), eps = span * 1e-9;
    let Q = [];
    for (const p of raw) { const q = Q[Q.length - 1]; if (!q || Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) > eps) Q.push(p); }
    while (Q.length > 2 && Math.abs(Q[0][0] - Q[Q.length - 1][0]) + Math.abs(Q[0][1] - Q[Q.length - 1][1]) <= eps) Q.pop();
    // a long table (pasted from a spreadsheet): fewer points, within a ten-thousandth of the size or a little more, so
    // that turning the graph stays quick; the steps and the corners stay
    for (let tol = span * 1e-4; Q.length > PF_MAX_PTS && tol < span * 0.02; tol *= 2) Q = pfSimplify(Q, tol);
    const n = Q.length, onAxis = (p) => p[1] <= eps;
    const dir = (k) => { const a = Q[k], b = Q[(k + 1) % n], dt = b[0] - a[0], dr = b[1] - a[1], L = Math.hypot(dt, dr) || 1; return [dt / L, dr / L]; };
    const axisEdge = (k) => onAxis(Q[k]) && onAxis(Q[(k + 1) % n]);
    const corner = (k) => { const a = dir((k + n - 1) % n), b = dir(k); return a[0] * b[0] + a[1] * b[1] < PF_CORNER; };
    // the pieces: the edges between two corners (or the axis), each smooth inside (its normals from its neighbours)
    let start = 0;
    for (let k = 0; k < n; k++) if (!axisEdge(k) && (axisEdge((k + n - 1) % n) || corner(k))) { start = k; break; }
    const pieces = [];
    let cur = null;
    for (let m = 0; m < n; m++) {
      const k = (start + m) % n;
      if (axisEdge(k)) { cur = null; continue; }
      if (!cur || corner(k)) { cur = [Q[k]]; pieces.push(cur); }
      cur.push(Q[(k + 1) % n]);
    }
    const segs = [], steps = [];
    pieces.forEach((pc, j) => {
      const m = pc.length - 1, pts = [];
      for (let q = 0; q <= m; q++) {
        const a = pc[Math.max(0, q - 1)], b = pc[Math.min(m, q + 1)], dt = b[0] - a[0], dr = b[1] - a[1], L = Math.hypot(dt, dr) || 1;
        // (a line along the edge of each piece, none on the axis)
        const gj = q === 0 ? (onAxis(pc[0]) ? j + 0.5 : j) : q === m ? (onAxis(pc[m]) ? j + 0.5 : j + 1) : j + q / m;
        pts.push(pp(pc[q][0], pc[q][1], -dr / L, dt / L, gj));
      }
      segs.push({ pts, flat: false });
      for (let q = 0; q < m; q++) if (Math.abs(pc[q + 1][0] - pc[q][0]) <= eps) steps.push([+pc[q][0].toPrecision(6), +pc[q][1].toPrecision(6), +pc[q + 1][1].toPrecision(6)]);
    });
    const edges = pieces.reduce((a, pc) => a + pc.length - 1, 0);
    const N = Math.max(24, Math.min(72, Math.floor(6000 / Math.max(1, edges))));
    const out = profileOutline(segs);
    const M = { k: 'profile', s: {}, lab: {}, colors: C, grow: 'rev', R, top };
    const room = Math.max(R * 0.28, top * 0.06);
    M.box = [-R - room, R + room, -R - room, R + room, 0, top * 1.08 + room * 0.3];
    M.mesh = (f) => {
      if (M.meshF === f && M.meshC) return M.meshC;
      M.meshF = f;
      return (M.meshC = revolve(newMesh(), segs, { axis: 'z', theta: 2 * Math.PI * f, n: N, rgb: C.solid, mer: 0, cut: C.cut, poly: out.poly, tri: out.tri }));
    };
    // (for the tests: the points of the meridian, the flat faces (steps, ends: [t, r0, r1]), the pieces around, and the
    // volume and the area of the whole mesh, which are those of the tool when the solid is closed)
    const W = M.mesh(1), V = W.v;
    let vol = 0, area = 0;
    for (let t = 0; t < W.t.length; t += 3) {
      const a = W.t[t] * MV, b = W.t[t + 1] * MV, c = W.t[t + 2] * MV;
      const ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2], wx = V[c] - V[a], wy = V[c + 1] - V[a + 1], wz = V[c + 2] - V[a + 2];
      area += Math.hypot(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx) / 2;
      vol += (V[a] * (V[b + 1] * V[c + 2] - V[b + 2] * V[c + 1]) - V[a + 1] * (V[b] * V[c + 2] - V[b + 2] * V[c]) + V[a + 2] * (V[b] * V[c + 1] - V[b + 1] * V[c])) / 6;
    }
    M.info = { pts: n, pieces: pieces.length, steps, turns: N, tris: W.t.length / 3, vol: +Math.abs(vol).toPrecision(8), area: +area.toPrecision(8) };
    return M;
  }
  // The model of a shape of "Shapes" for the 3D graph. k: the shape, s: its sizes as numbers in one unit
  // (a diameter already halved), lab: the texts of the labels of its sizes ({ r: 'r = 15 cm', … }).
  // Returns null for a shape that cannot be drawn. The solid is centred on the z axis and stands on the
  // floor (z = 0); a lying tank lies along the x axis. Its parts:
  //   box [x0, x1, y0, y1, z0, z1]: the box of the graph (the solid with room around it)
  //   grow: 'rev' (turned from 0 to 360°) or 'up' (pulled up), mesh(f): its triangles (f: how far it has grown,
  //   0 to 1), made again only when f changes
  //   tank: the container and the liquid (below)
  function shapeModel(k, s, lab) {
    // (no lines along the solid: its sides are smooth, and only its edges have lines (D6, 11:05))
    const C = modelColors(), N = 72, MER = 0;
    const ok = (...xs) => xs.every((x) => x > 0 && isFinite(x));
    const M = { k, s, lab: lab || {}, colors: C };
    const roomR = (R, top) => { const m = Math.max(R * 0.28, top * 0.06); return [-R - m, R + m, -R - m, R + m, 0, top * 1.08 + m * 0.3]; };
    // a solid of revolution (standing on the floor, around the z axis), grown by turning
    const rev = (segs, R, top) => {
      const out = profileOutline(segs);
      M.grow = 'rev'; M.box = roomR(R, top); M.R = R; M.top = top;
      M.mesh = (f) => {
        if (M.meshF === f && M.meshC) return M.meshC;
        M.meshF = f;
        return (M.meshC = revolve(newMesh(), segs, { axis: 'z', theta: 2 * Math.PI * f, n: N, rgb: C.solid, mer: MER, cut: C.cut, poly: out.poly, tri: out.tri }));
      };
      return M;
    };
    // (no latitude lines on a sphere either; the edge of a hemisphere, 0)
    const lat = (a) => (Math.abs(a - Math.PI / 2) < 1e-9 ? 0 : 0.5);
    if (k === 'sphere') {
      const R = s.r; if (!ok(R)) return null;
      return rev([arcSeg(R, 0, R, Math.PI, 0, 48, () => 0.5)], R, 2 * R);
    }
    if (k === 'cyl') {
      const R = s.r, H = s.h; if (!ok(R, H)) return null;
      return rev([lineSeg(0, 0, 0, R, -0.5, 0, 1, true), lineSeg(0, R, H, R, 0, 1, 1), lineSeg(H, R, H, 0, 1, 1.5, 1, true)], R, H);
    }
    if (k === 'cone') {
      const R = s.r, H = s.h; if (!ok(R, H)) return null;
      return rev([lineSeg(0, 0, 0, R, -0.5, 0, 1, true), lineSeg(0, R, H, 0, 0, 0.75, 1)], R, H);
    }
    if (k === 'frustum') {
      const R = s.R, r = s.r, H = s.h; if (!ok(R, r, H)) return null;
      return rev([lineSeg(0, 0, 0, R, -0.5, 0, 1, true), lineSeg(0, R, H, r, 0, 1, 1), lineSeg(H, r, H, 0, 1, 1.5, 1, true)], Math.max(R, r), H);
    }
    if (k === 'hemi') {
      const R = s.r; if (!ok(R)) return null;
      return rev([lineSeg(0, 0, 0, R, -0.5, 0, 1, true), arcSeg(0, 0, R, Math.PI / 2, 0, 28, (a) => lat(a))], R, R);
    }
    if (k === 'cap') {
      const Rs = s.r, h = s.h; if (!ok(Rs, h) || h > 2 * Rs * (1 + 1e-12)) return null;
      const hh = Math.min(h, 2 * Rs), a = Math.sqrt(Math.max(0, hh * (2 * Rs - hh))), a0 = Math.atan2(a, Rs - hh);
      return rev([lineSeg(0, 0, 0, a, -0.5, 0, 1, true), arcSeg(hh - Rs, 0, Rs, a0, 0, 36, (al, i) => (i === 0 ? 0 : 0.5))], Math.max(a, hh > Rs ? Rs : a), hh);
    }
    if (k === 'torus') {
      const R = s.R, r = s.r; if (!ok(R, r) || r > R) return null;
      return rev([arcSeg(r, R, r, -Math.PI, Math.PI, 48, () => 0.5)], R + r, 2 * r);
    }
    if (k === 'ellipsoid') {
      const a = s.a, b = s.b, c = s.c; if (!ok(a, b, c)) return null;
      const segs = [arcSeg(1, 0, 1, Math.PI, 0, 48, () => 0.5)], out = profileOutline(segs);
      M.grow = 'rev'; M.R = Math.max(a, b); M.top = 2 * c;
      const m = Math.max(Math.max(a, b) * 0.28, 2 * c * 0.06);
      M.box = [-a - m, a + m, -b - m, b + m, 0, 2 * c * 1.08 + m * 0.3];
      M.mesh = (f) => {
        if (M.meshF === f && M.meshC) return M.meshC;
        M.meshF = f;
        return (M.meshC = scaleMesh(revolve(newMesh(), segs, { axis: 'z', theta: 2 * Math.PI * f, n: N, rgb: C.solid, mer: MER, cut: C.cut, poly: out.poly, tri: out.tri }), a, b, c));
      };
      return M;
    }
    if (k === 'pipe') {
      // (lying along the x axis, as a pipe usually is; the inside can be seen through its ends)
      const Ro = s.R, ri = s.r, L = s.L; if (!ok(Ro, ri, L) || ri >= Ro) return null;
      const segs = [lineSeg(-L / 2, ri, -L / 2, Ro, 0, 1, 1, true), lineSeg(-L / 2, Ro, L / 2, Ro, 1, 2, 1), lineSeg(L / 2, Ro, L / 2, ri, 2, 3, 1, true), lineSeg(L / 2, ri, -L / 2, ri, 3, 4, 1)];
      const out = profileOutline(segs), m = Math.max(Ro * 0.3, L * 0.05);
      M.grow = 'rev'; M.lying = true; M.R = Ro; M.L = L; M.top = 2 * Ro;
      M.box = [-L / 2 - m, L / 2 + m, -Ro - m, Ro + m, 0, 2 * Ro * 1.08 + m * 0.3];
      M.mesh = (f) => {
        if (M.meshF === f && M.meshC) return M.meshC;
        M.meshF = f;
        return (M.meshC = revolve(newMesh(), segs, { axis: 'x', c: [0, 0, Ro], theta: 2 * Math.PI * f, n: N, rgb: C.solid, mer: MER, cut: C.cut, poly: out.poly, tri: out.tri }));
      };
      return M;
    }
    // solids pulled up from their base
    const up = (base, h, apex, R) => {
      M.grow = 'up'; M.R = R; M.top = h; M.box = roomR(R, h); M.base = base;
      M.mesh = (f) => {
        if (M.meshF === f && M.meshC) return M.meshC;
        M.meshF = f;
        const hf = Math.max(h * f, h * 1e-4);
        return (M.meshC = extrude(newMesh(), base, hf, C.solid, apex ? [apex[0], apex[1], hf] : null));
      };
      return M;
    };
    if (k === 'box') {
      const a = s.a, b = s.b, c = s.c; if (!ok(a, b, c)) return null;
      const B = [[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]];
      up(B, c, null, Math.max(a, b) / 2);
      const m = Math.max(Math.max(a, b) * 0.14, c * 0.06);
      M.box = [-a / 2 - m, a / 2 + m, -b / 2 - m, b / 2 + m, 0, c * 1.08 + m * 0.3];
      return M;
    }
    if (k === 'pyr') {
      const a = s.a, h = s.h; if (!ok(a, h)) return null;
      return up([[-a / 2, -a / 2], [a / 2, -a / 2], [a / 2, a / 2], [-a / 2, a / 2]], h, [0, 0], a / 2);
    }
    if (k === 'nprism' || k === 'prism') {
      // (a prism given by the area of its base: drawn with a square base of that area)
      const n = k === 'prism' ? 4 : Math.round(s.n), side = k === 'prism' ? Math.sqrt(s.A) : s.a, h = s.h;
      if (!ok(side, h) || !(n >= 3 && n <= 200)) return null;
      const Rc = side / (2 * Math.sin(Math.PI / n)), B = [];
      for (let i = 0; i < n; i++) { const t = -Math.PI / 2 + Math.PI / n + i * 2 * Math.PI / n; B.push([Rc * Math.cos(t), Rc * Math.sin(t)]); }
      if (k === 'prism') { const q = side / 2; B.length = 0; B.push([-q, -q], [q, -q], [q, q], [-q, q]); }
      return up(B, h, null, k === 'prism' ? side / 2 : Rc);
    }
    if (/tank/.test(k)) return tankModel(M, k, s);
    return null;
  }
  // The tank of a model: its container (a profile turned around its axis: lying along x, or standing), the
  // liquid at the height h above its lowest point (s.h), and the amount for a height (TANK_V, in the unit
  // of the sizes cubed). M.tank: { lying, top (the highest level), R, V(h), full, glass (the mesh of the
  // container), liquid(h) (the mesh of the liquid, made again
  // when h changes), wall(z) (the point of the volume scale on the wall at the height z) }
  function tankModel(M, k, s) {
    const C = M.colors, N = 72, ht = headTank(k), base = ht ? (ht.lying ? 'htank' : 'vtank') : k;
    const R = base === 'ctank' ? s.R : s.r;
    if (!(R > 0) || !isFinite(R)) return null;
    const top = tankTop(k, s), V = (h) => TANK_V[k](s, Math.max(0, Math.min(top, h))), full = V(top);
    if (!(top > 0) || !(full > 0) || !isFinite(full)) return null;
    const T = M.tank = { k, base, lying: base === 'htank', R, top, V, full, h: Math.max(0, Math.min(top, s.h || 0)) };
    // the profile of the container: [t, r] pieces (smooth inside), the points where a seam is drawn
    const g = ht && ht.type !== 'flat' ? headGeo(ht.type, R, s.a) : null, a = g ? g.a : 0;
    let segs;
    if (T.lying) {
      const L = s.L; if (!(L > 0)) return null;
      T.L = L; T.a = a;
      const hp = g ? headPts(g, 40) : null;
      segs = g ? [curveSeg(hp.slice().reverse().map(([z, r]) => [-L / 2 - z, r])), lineSeg(-L / 2, R, L / 2, R, 0, 0, 1), curveSeg(hp.map(([z, r]) => [L / 2 + z, r]))]
        : [lineSeg(-L / 2, 0, -L / 2, R, 0, 0, 1, true), lineSeg(-L / 2, R, L / 2, R, 0, 0, 1), lineSeg(L / 2, R, L / 2, 0, 0, 0, 1, true)];
      T.stations = segs.filter((q) => !q.flat).reduce((all, q) => all.concat(q.pts), []);
      T.flatEnds = !g;
      M.box = (() => { const m = Math.max(R * 0.3, (L + 2 * a) * 0.05); return [-L / 2 - a - m, L / 2 + a + m, -R - m, R + m, 0, 2 * R * 1.08 + m * 0.3]; })();
    } else {
      let H;
      if (base === 'vtank') {
        H = s.H; if (!(H > 0)) return null;
        const hp = g ? headPts(g, 40) : null;
        segs = g ? [curveSeg(hp.slice().reverse().map(([z, r]) => [a - z, r])), lineSeg(a, R, a + H, R, 0, 0, 1), curveSeg(hp.map(([z, r]) => [a + H + z, r]))]
          : [lineSeg(0, 0, 0, R, 0, 0, 1, true), lineSeg(0, R, H, R, 0, 0, 1), lineSeg(H, R, H, 0, 0, 0, 1, true)];
      } else if (base === 'stank') {
        H = 2 * R;
        segs = [arcSeg(R, 0, R, Math.PI, 0, 48, () => 0)];
      } else {
        H = s.H; if (!(H > 0)) return null;
        // (the cone with its point down, open at the top: drawn closed by a lid of glass)
        segs = [lineSeg(0, 0, H, R, 0, 0, 1), lineSeg(H, R, H, 0, 0, 0, 1, true)];
      }
      T.H = H; T.a = a;
      M.box = (() => { const m = Math.max(R * 0.3, top * 0.05); return [-R - m, R + m, -R - m, R + m, 0, top * 1.08 + m * 0.3]; })();
    }
    T.segs = segs;
    // the radius of the container at the height z (standing) or at the place t along the axis (lying), from
    // the profile
    const prof = segs.reduce((all, q) => all.concat(q.pts), []);
    T.rAt = (t) => {
      let best = 0;
      for (let i = 0; i + 1 < prof.length; i++) {
        const p = prof[i], q = prof[i + 1];
        if ((p.t - t) * (q.t - t) > 0 || p.t === q.t) continue;
        best = Math.max(best, p.r + (q.r - p.r) * (t - p.t) / (q.t - p.t));
      }
      return best;
    };
    // the seams (where a head meets the shell, and the edges of flat ends): the points of the profile
    const rings = [];
    let pk = 0;
    segs.forEach((q, i) => { pk += q.pts.length; if (i + 1 < segs.length) rings.push(pk - 1); });
    T.glass = revolve(newMesh(), segs, T.lying ? { axis: 'x', c: [0, 0, R], n: N, rgb: [0, 0, 0], rings } : { axis: 'z', n: N, rgb: [0, 0, 0], rings });
    T.liquid = (h) => {
      if (T.liqH === h && T.liqC) return T.liqC;
      T.liqH = h;
      return (T.liqC = T.lying ? lyingLiquid(T, h, C.liquid) : standingLiquid(T, h, C.liquid));
    };
    // the point on the wall at the height z, on the side toward the camera (sv: [sx, sy], the direction of
    // that side in the floor's plane, standing; lying: x of the scale and the side in y)
    T.wall = (z, sv) => {
      if (T.lying) { const dz = z - R, w = Math.sqrt(Math.max(0, R * R - dz * dz)); return [sv[0], sv[1] * w, z]; }
      const r = T.rAt(z);
      return [sv[0] * r, sv[1] * r, z];
    };
    return M;
  }
  // the liquid of a standing tank up to the height h: the profile cut at h, turned, and the level as a disk
  function standingLiquid(T, h, rgb) {
    const M = newMesh();
    if (!(h > T.top * 1e-6)) return M;
    const segs = [];
    let rTop = 0, afterFlat = false;
    for (const q of T.segs) {
      const pts = [];
      for (let i = 0; i < q.pts.length; i++) {
        const p = q.pts[i];
        // (the edge of a flat bottom: a line, gj 0 on both sides of it)
        if (p.t <= h) { pts.push(Object.assign({}, p, { gj: q.flat ? (p.r < 1e-12 ? -0.5 : 0) : i === 0 && afterFlat ? 0 : 0.5 })); continue; }
        const o = q.pts[i - 1];
        if (o && o.t < h) { const f = (h - o.t) / (p.t - o.t), r = o.r + (p.r - o.r) * f; pts.push(pp(h, r, o.nt + (p.nt - o.nt) * f, o.nr + (p.nr - o.nr) * f, 1)); rTop = r; }
        break;
      }
      if (pts.length > 1) segs.push({ pts, flat: q.flat });
      afterFlat = q.flat;
      if (pts.length && pts[pts.length - 1].gj === 1) break;
    }
    // (a level at a point of the profile: that ring is the edge of the level; full to a flat lid: no level)
    if (!segs.length) return M;
    const ls = segs[segs.length - 1], last = ls.pts, lp = last[last.length - 1];
    if (lp.gj !== 1 && !ls.flat) { rTop = lp.r; lp.gj = 1; }
    if (rTop > 1e-12) segs.push(lineSeg(h, rTop, h, 0, 1, 1.5, 1, true));
    return revolve(M, segs, { axis: 'z', n: 72, rgb, mer: 0 });
  }
  // the liquid of a lying tank up to the height h: for each station along the axis (from the profile; and
  // where the level meets the wall of a head, added), the part of its circle below the level; the level (a
  // flat surface between the places where it meets the wall); with flat ends, the parts of the ends below it
  function lyingLiquid(T, h, rgb) {
    const M = newMesh(), V = M.v, R = T.R, q0 = h - R, NA = 48, col = rgb;
    if (!(h > T.top * 1e-6)) return M;
    const push = (x, y, z, nx, ny, nz, gi, gj) => V.push(x, y, z, nx, ny, nz, col[0], col[1], col[2], gi, gj);
    // the stations, with those where the radius is |q0| (the level meets the wall there)
    const st = [], aq = Math.abs(q0);
    T.stations.forEach((p, i) => {
      const o = T.stations[i - 1];
      if (o && (o.r - aq) * (p.r - aq) < 0) { const f = (aq - o.r) / (p.r - o.r); st.push(pp(o.t + (p.t - o.t) * f, aq, o.nt + (p.nt - o.nt) * f, o.nr + (p.nr - o.nr) * f, 0)); }
      st.push(p);
    });
    // the wetted wall: angles from φa to φb (through the bottom, 3π/2) where r sin φ ≤ q0
    const arc = (r) => { const q = r > 1e-12 ? Math.max(-1, Math.min(1, q0 / r)) : (q0 >= 0 ? 1 : -1), s = Math.asin(q); return { a: Math.PI - s, b: 2 * Math.PI + s, part: Math.abs(q) < 1 - 1e-12 || Math.abs(r - aq) < 1e-12 * R }; };
    const b0 = V.length / MV;
    for (const p of st) {
      const A = arc(p.r);
      for (let i = 0; i <= NA; i++) {
        const ph = A.a + (A.b - A.a) * i / NA, c = Math.cos(ph), s = Math.sin(ph);
        push(p.t, p.r * c, R + p.r * s, p.nt, p.nr * c, p.nr * s, 0.5, A.part ? 0.5 + Math.abs(i / NA - 0.5) : 0.5);
      }
    }
    for (let j = 0; j + 1 < st.length; j++) {
      if (st[j].t === st[j + 1].t) continue;
      for (let i = 0; i < NA; i++) { const a = b0 + j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; M.t.push(a, b, d, a, d, c); }
    }
    // the level: between the stations where the circle reaches above it
    let prev = -1;
    for (const p of st) {
      const w = p.r > aq ? Math.sqrt(p.r * p.r - q0 * q0) : 0, on = p.r >= aq * (1 - 1e-12) && p.r > 1e-12;
      const k = V.length / MV;
      if (on) {
        push(p.t, -w, h, 0, 0, 1, 0.5, 1); push(p.t, 0, h, 0, 0, 1, 0.5, 0.5); push(p.t, w, h, 0, 0, 1, 0.5, 1);
        if (prev >= 0) M.t.push(prev, k, prev + 1, prev + 1, k, k + 1, prev + 1, k + 1, prev + 2, prev + 2, k + 1, k + 2);
        prev = k;
      } else prev = -1;
    }
    // flat ends: the part of each end below the level (rows of two points of its circle at the same height,
    // and the point between them)
    if (T.flatEnds) {
      for (const [t, nx] of [[-T.L / 2, -1], [T.L / 2, 1]]) {
        const A = arc(R), e0 = V.length / MV;
        for (let i = 0; i <= NA / 2; i++) {
          const p1 = A.a + (A.b - A.a) * i / NA, y = R * Math.cos(p1), z = R + R * Math.sin(p1);
          push(t, y, z, nx, 0, 0, NaN, NaN); push(t, 0, z, nx, 0, 0, NaN, NaN); push(t, -y, z, nx, 0, 0, NaN, NaN);
        }
        for (let i = 0; i < NA / 2; i++) { const a = e0 + 3 * i, c = a + 3; M.t.push(a, a + 1, c, a + 1, c + 1, c, a + 1, a + 2, c + 1, a + 2, c + 2, c + 1); }
      }
    }
    return M;
  }
  // the triangles of a mesh into the buffer of the surfaces (draw3d's projection X): the place on the screen
  // and the depth of each corner, its normal in the camera's axes, its color and lines, and the lamp's light
  // while the graph is turned (kept for the turn)
  function meshToTris(M, tb, X) {
    const V = M.v, n = V.length / MV;
    if (!M.pv || M.pv.length !== n) { M.pv = []; for (let i = 0; i < n; i++) M.pv.push(new Float32Array(CV)); }
    // (the lamp's light at each corner while the graph is turned: looked up once for the turn, BG19)
    let lock = null;
    if (X.LKS) {
      if (M.lockId !== X.LKS.id || !M.lockL || M.lockL.length !== n) { M.lockL = new Float32Array(n).fill(NaN); M.lockId = X.LKS.id; }
      lock = M.lockL;
    }
    for (let i = 0; i < n; i++) {
      const o = i * MV, u = X.U(V[o]), v = X.V(V[o + 1]), w = X.Wz(V[o + 2]);
      X.proj(u, v, w);
      const N = X.camN(V[o + 3] * X.nx, V[o + 4] * X.ny, V[o + 5] * X.nz), P = M.pv[i];
      P[0] = X.T[0]; P[1] = X.T[1]; P[2] = X.T[2]; P[3] = N[0]; P[4] = N[1]; P[5] = N[2];
      P[6] = V[o + 6]; P[7] = V[o + 7]; P[8] = V[o + 8]; P[9] = V[o + 9]; P[10] = V[o + 10];
      if (lock) { let r = lock[i]; if (r !== r) r = lock[i] = X.lockLitN(u, v, w, N); P[11] = r; } else P[11] = 1;
    }
    for (let t = 0; t < M.t.length; t += 3) tb.add(M.pv[M.t[t]], M.pv[M.t[t + 1]], M.pv[M.t[t + 2]]);
    return M.t.length / 3;
  }
  // the glass of a tank (X: draw3d's projection). The containers are convex, so on the screen the glass is the
  // convex hull of its corners, with one wall in front of the liquid and one behind it everywhere inside: side
  // 'back' fills it with a little color before the liquid (and draws the seams at the back, faint); 'front'
  // fills it again after the liquid, with a little shine where the lamp is mirrored toward the eye, and draws
  // its outline and the seams in front.
  function glassPaint(g, Md, X, side, dark, gl) {
    const T = Md.tank, G = T.glass, V = G.v, n = V.length / MV, I = G.t;
    if (side === 'back') {
      if (!T.gp || T.gp.length !== n * 2) { T.gp = new Float32Array(n * 2); T.gn = new Float32Array(n); T.gs = new Float32Array(n); }
      const P = T.gp, Hh = (() => { const l = LAMP; const x = l[0], y = l[1], z = l[2] - 1, m = Math.hypot(x, y, z); return [x / m, y / m, z / m]; })();
      for (let i = 0; i < n; i++) {
        const o = i * MV;
        X.proj(X.U(V[o]), X.V(V[o + 1]), X.Wz(V[o + 2]));
        P[2 * i] = X.T[0]; P[2 * i + 1] = X.T[1];
        // (how much the normal faces the eye, < 0 toward it; and how much it mirrors the lamp toward the eye)
        const N = X.camN(V[o + 3] * X.nx, V[o + 4] * X.ny, V[o + 5] * X.nz), L = Math.hypot(N[0], N[1], N[2]) || 1;
        T.gn[i] = N[2] / L;
        T.gs[i] = (N[0] * Hh[0] + N[1] * Hh[1] + N[2] * Hh[2]) / L;
      }
      // the convex hull on the screen (monotone chain)
      const idx = Array.from({ length: n }, (_, i) => i).sort((a, b) => P[2 * a] - P[2 * b] || P[2 * a + 1] - P[2 * b + 1]);
      const cr = (o, a, b) => (P[2 * a] - P[2 * o]) * (P[2 * b + 1] - P[2 * o + 1]) - (P[2 * a + 1] - P[2 * o + 1]) * (P[2 * b] - P[2 * o]);
      const lo = [], hi = [];
      for (const i of idx) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], i) <= 0) lo.pop(); lo.push(i); }
      for (let k = idx.length - 1; k >= 0; k--) { const i = idx[k]; while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], i) <= 0) hi.pop(); hi.push(i); }
      T.hull = lo.slice(0, -1).concat(hi.slice(0, -1));
    }
    const P = T.gp, hull = T.hull;
    const hullPath = () => { g.beginPath(); hull.forEach((i, k) => (k ? g.lineTo(P[2 * i], P[2 * i + 1]) : g.moveTo(P[2 * i], P[2 * i + 1]))); g.closePath(); };
    g.save();
    // (with WebGL 2 the container is drawn by the GPU as a group of its own: no fill and no shine here, feature/3d-view)
    if (!gl) {
      hullPath();
      g.fillStyle = dark ? (side === 'front' ? 'rgba(190,215,255,0.07)' : 'rgba(190,215,255,0.06)') : (side === 'front' ? 'rgba(120,160,205,0.10)' : 'rgba(120,160,205,0.13)');
      g.fill();
    }
    if (side === 'back') {
      g.strokeStyle = dark ? 'rgba(210,225,250,0.22)' : 'rgba(50,70,100,0.22)'; g.lineWidth = 1;
      g.beginPath(); seamPath(g, G, P, T.gn, false); g.stroke();
      g.restore();
      return;
    }
    // a little shine: the triangles in front whose corners all mirror the lamp toward the eye (few)
    for (const [lim, al] of gl ? [] : [[0.86, 0.1], [0.95, 0.14]]) {
      g.beginPath();
      let any = false;
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t], b = I[t + 1], c = I[t + 2];
        if (T.gn[a] >= 0 || -T.gs[a] < lim || -T.gs[b] < lim || -T.gs[c] < lim) continue;
        g.moveTo(P[2 * a], P[2 * a + 1]); g.lineTo(P[2 * b], P[2 * b + 1]); g.lineTo(P[2 * c], P[2 * c + 1]); g.closePath(); any = true;
      }
      if (any) { g.fillStyle = `rgba(255,255,255,${al})`; g.fill('nonzero'); }
    }
    // the outline, and the seams in front
    g.lineCap = 'round'; g.lineJoin = 'round';
    hullPath();
    g.strokeStyle = dark ? 'rgba(215,228,250,0.72)' : 'rgba(45,62,90,0.72)'; g.lineWidth = 1.4;
    g.stroke();
    g.beginPath(); seamPath(g, G, P, T.gn, true);
    g.strokeStyle = dark ? 'rgba(215,228,250,0.55)' : 'rgba(45,62,90,0.5)'; g.lineWidth = 1.1;
    g.stroke();
    g.restore();
  }
  // the parts of the seams (rings of the glass) toward the eye (front) or away from it
  function seamPath(g, G, P, gn, front) {
    for (const ring of G.lines) {
      for (let i = 0; i + 1 < ring.length; i++) {
        const a = ring[i], b = ring[i + 1], f = gn[a] + gn[b] < 0;
        if (f !== front) continue;
        g.moveTo(P[2 * a], P[2 * a + 1]); g.lineTo(P[2 * b], P[2 * b + 1]);
      }
    }
  }
  // what is drawn over the model after the surfaces (X: the projection; zb: the depth buffer of surfacePaint):
  // the glass in front, the volume scale on the wall and the amount at the level (tanks), and the sizes (lines
  // with their labels, parts behind the solid dashed). Returns what was drawn (for the tests).
  function modelOverlay(g, Md, X, zb, o) {
    const out = { dims: [] }, css = o.css, dark = o.dark;
    const ink = css.getPropertyValue('--text').trim() || (dark ? '#e5e7eb' : '#111827'), bg = css.getPropertyValue('--plot-bg').trim() || (dark ? '#111' : '#fff');
    const P3 = (p) => { X.proj(X.U(p[0]), X.V(p[1]), X.Wz(p[2])); return [X.T[0], X.T[1], X.T[2]]; };
    // directions on the floor: to the right on the screen, and toward the eye
    // (feature/3d-view: from the view's rotation; looking straight down, toward the eye is down the screen)
    const unit2 = (a, b) => { const l = Math.hypot(a, b); return l > 1e-3 ? [a / l, b / l] : null; };
    const rgt = unit2(X.RV[0], X.RV[1]) || unit2(-X.RV[3], -X.RV[4]) || [1, 0], twd = unit2(-X.RV[6], -X.RV[7]) || unit2(-X.RV[3], -X.RV[4]) || [0, -1];
    const T = Md.tank, growing = o.growing;
    if (T) glassPaint(g, Md, X, 'front', dark, o.gl);
    // a label in a little box: an italic letter, then the rest (" = 15 cm")
    const pill = (txt, x, y, al) => {
      const m = /^(\S+)( = .*)$/.exec(txt), a = m ? m[1] : '', b = m ? m[2] : txt;
      g.font = 'italic 600 14px Georgia, "Times New Roman", serif'; const wa = a ? g.measureText(a).width : 0;
      g.font = '600 13px system-ui, sans-serif'; const wb = g.measureText(b).width;
      const w = wa + wb + 12, h = 22;
      let x0 = al === 'left' ? x - w : al === 'center' ? x - w / 2 : x;
      x0 = Math.max(2, Math.min(o.W - w - 2, x0));
      const y0 = Math.max(2, Math.min(o.H - h - 2, y - h / 2));
      // (not under the round buttons at the right of the graph)
      const A = o.avoid;
      if (A && x0 + w > A.x && x0 < A.x + A.w && y0 + h > A.y && y0 < A.y + A.h) x0 = Math.max(2, A.x - w - 4);
      g.fillStyle = bg; g.globalAlpha = 0.86;
      g.beginPath(); if (g.roundRect) g.roundRect(x0, y0, w, h, 6); else g.rect(x0, y0, w, h); g.fill();
      g.globalAlpha = 1; g.fillStyle = ink; g.textBaseline = 'middle'; g.textAlign = 'left';
      if (a) { g.font = 'italic 600 14px Georgia, "Times New Roman", serif'; g.fillText(a, x0 + 6, y0 + h / 2 + 0.5); }
      g.font = '600 13px system-ui, sans-serif'; g.fillText(b, x0 + 6 + wa, y0 + h / 2 + 0.5);
      return { x: x0, y: y0, w, h };
    };
    // is the point (x, y, depth) in front of the surfaces drawn?
    const seen = (x, y, d) => {
      if (!zb || T) return true;
      const px = Math.round(x * zb.q - zb.x0), py = Math.round(y * zb.q - zb.y0);
      if (px < 0 || py < 0 || px >= zb.w || py >= zb.h) return true;
      return d <= zb.zb[py * zb.w + px] + 0.012;
    };
    // a size: the line from a to b (3D), small marks across its ends, its label beside its middle (side: the
    // direction on the screen, [dx, dy], or the side of the line)
    const dim = (a, b, txt, side) => {
      if (!txt) return;
      const A = P3(a), B = P3(b), len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      if (!(len > 6)) return;
      const ux = (B[0] - A[0]) / len, uy = (B[1] - A[1]) / len, nx = -uy, ny = ux;
      // (the parts in front solid, those behind the solid dashed)
      const K = Math.max(2, Math.ceil(len / 4)), runs = [];
      for (let k = 0; k <= K; k++) {
        const f = k / K, p = P3([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]), v = seen(p[0], p[1], p[2]);
        const r = runs[runs.length - 1];
        if (r && r.v === v) r.pts.push(p); else runs.push({ v, pts: r ? [r.pts[r.pts.length - 1], p] : [p] });
      }
      g.save(); g.lineCap = 'round';
      for (const pass of [0, 1]) {
        for (const r of runs) {
          g.beginPath(); r.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
          if (pass === 0) { g.setLineDash([]); g.strokeStyle = bg; g.globalAlpha = 0.75; g.lineWidth = 3.6; }
          else { g.setLineDash(r.v ? [] : [4, 3]); g.strokeStyle = ink; g.globalAlpha = r.v ? 0.92 : 0.6; g.lineWidth = 1.4; }
          g.stroke();
        }
        g.setLineDash([]);
        g.beginPath();
        for (const p of [A, B]) { g.moveTo(p[0] - nx * 5, p[1] - ny * 5); g.lineTo(p[0] + nx * 5, p[1] + ny * 5); }
        if (pass === 0) { g.strokeStyle = bg; g.globalAlpha = 0.75; g.lineWidth = 3.6; } else { g.strokeStyle = ink; g.globalAlpha = 0.92; g.lineWidth = 1.4; }
        g.stroke();
      }
      g.restore();
      // the label: beside the middle, on the side asked for (away from the solid)
      let sx = side ? side[0] : nx, sy = side ? side[1] : ny;
      const sl = Math.hypot(sx, sy) || 1; sx /= sl; sy /= sl;
      const mx = (A[0] + B[0]) / 2 + sx * 16, my = (A[1] + B[1]) / 2 + sy * 14;
      const box = pill(txt, mx, my, sx < -0.35 ? 'left' : sx > 0.35 ? 'right' : 'center');
      out.dims.push({ txt, a: [Math.round(A[0]), Math.round(A[1])], b: [Math.round(B[0]), Math.round(B[1])], box: [Math.round(box.x), Math.round(box.y), Math.round(box.w), Math.round(box.h)], hidden: runs.filter((r) => !r.v).length });
    };
    const L = { dia: Md.lab.dia }, k = Md.k, sR = Md.R;
    for (const n in Md.lab) if (n !== 'dia') L[n] = labText(Md.lab[n]);
    const at = (d, q, z) => [d[0] * q, d[1] * q, z];
    const sgn = (x) => (x < 0 ? -1 : 1);
    // the screen's right as an arrow for a label
    const RIGHT = [1, 0], LEFT = [-1, 0], UP = [0, -1], DOWN = [0, 1];
    if (!T && !growing) {
      const rad = L.r || L.R, dd = L.dia;
      if (k === 'sphere') {
        const c = [0, 0, sR];
        if (dd) dim([-rgt[0] * sR, -rgt[1] * sR, sR], [rgt[0] * sR, rgt[1] * sR, sR], rad, UP);
        else dim(c, [rgt[0] * sR, rgt[1] * sR, sR], rad, UP);
        const C2 = P3(c); g.fillStyle = ink; g.globalAlpha = seen(C2[0], C2[1], C2[2]) ? 0.9 : 0.5; g.beginPath(); g.arc(C2[0], C2[1], 2.6, 0, 2 * Math.PI); g.fill(); g.globalAlpha = 1;
      } else if (k === 'cyl' || k === 'cone' || k === 'frustum') {
        const H = Md.top, out2 = sR * 1.22;
        // the radius on the face toward the eye (the top seen from above, the bottom from below); a cone: its base
        const zc = k === 'cone' ? 0 : -X.RV[8] >= 0 ? H : 0, rr = k === 'frustum' && zc === H ? Md.s.r : k === 'frustum' ? Md.s.R : sR;
        const d30 = [rgt[0] * 0.866 + twd[0] * 0.5, rgt[1] * 0.866 + twd[1] * 0.5];
        const tr2 = k === 'frustum' ? (zc === H ? L.r : L.R) : rad;
        if (dd) dim(at(d30, -rr, zc), at(d30, rr, zc), tr2, k === 'cone' || zc === 0 ? DOWN : UP);
        else dim([0, 0, zc], at(d30, rr, zc), tr2, k === 'cone' || zc === 0 ? DOWN : UP);
        if (k === 'frustum') { const z2 = zc === H ? 0 : H, r2 = zc === H ? Md.s.R : Md.s.r; if (dd) dim(at(d30, -r2, z2), at(d30, r2, z2), zc === H ? L.R : L.r, z2 === 0 ? DOWN : UP); else dim([0, 0, z2], at(d30, r2, z2), zc === H ? L.R : L.r, z2 === 0 ? DOWN : UP); }
        const ro = Math.max(out2, k === 'frustum' ? Math.max(Md.s.R, Md.s.r) * 1.22 : 0);
        dim(at(rgt, -ro, 0), at(rgt, -ro, H), L.h, LEFT);
      } else if (k === 'hemi' || k === 'cap') {
        const H = Md.top;
        dim([0, 0, 0], [0, 0, H], L.h, LEFT);
        const rb = k === 'hemi' ? sR : Math.sqrt(Math.max(0, Md.s.h * (2 * Md.s.r - Md.s.h)));
        if (k === 'hemi') { if (dd) dim(at(rgt, -rb, 0), at(rgt, rb, 0), rad, DOWN); else dim([0, 0, 0], at(rgt, rb, 0), rad, DOWN); }
      } else if (k === 'torus') {
        const R = Md.s.R, r = Md.s.r;
        dim([0, 0, r], at(rgt, R, r), L.R, UP);
        dim(at(rgt, R, r), at(rgt, R + r, r), L.r, DOWN);
      } else if (k === 'ellipsoid') {
        const s = Md.s;
        dim([0, 0, s.c], [s.a, 0, s.c], L.a, DOWN); dim([0, 0, s.c], [0, s.b, s.c], L.b, DOWN); dim([0, 0, s.c], [0, 0, 2 * s.c], L.c, LEFT);
      } else if (k === 'pipe') {
        const s = Md.s, ex = sgn(X.RV[0]) * s.L / 2;
        dim([ex, 0, s.R], [ex, 0, 2 * s.R], L.R, sgn(X.RV[0]) > 0 ? RIGHT : LEFT);
        dim([ex, 0, s.R], [ex, 0, s.R - s.r], L.r, sgn(X.RV[0]) > 0 ? RIGHT : LEFT);
        const fy = -sgn(X.RV[7]) * s.R * 1.15;
        dim([-s.L / 2, fy, 0], [s.L / 2, fy, 0], L.L, DOWN);
      } else if (Md.grow === 'up') {
        const s = Md.s, H = Md.top, out2 = sR * 1.35;
        dim(at(rgt, -out2, 0), at(rgt, -out2, H), L.h || L.c, LEFT);
        if (k === 'box') {
          const fx = sgn(twd[0]) * s.a / 2, fy = sgn(twd[1]) * s.b / 2;
          dim([-s.a / 2, fy, 0], [s.a / 2, fy, 0], L.a, DOWN); dim([fx, -s.b / 2, 0], [fx, s.b / 2, 0], L.b, DOWN);
        } else if (k === 'pyr') {
          const fy = sgn(twd[1]) * s.a / 2;
          dim([-s.a / 2, fy, 0], [s.a / 2, fy, 0], L.a, DOWN);
        } else if (k === 'nprism' && Md.base) {
          // (the side: the edge of the base nearest the eye)
          const B = Md.base;
          let best = 0, bi = 0;
          for (let i = 0; i < B.length; i++) { const a = B[i], b = B[(i + 1) % B.length], d = (a[0] + b[0]) * twd[0] + (a[1] + b[1]) * twd[1]; if (i === 0 || d > best) { best = d; bi = i; } }
          const a = B[bi], b = B[(bi + 1) % B.length];
          dim([a[0], a[1], 0], [b[0], b[1], 0], L.a, DOWN);
        } else if (k === 'prism' && L.A) {
          // (the area of the base, written on the top)
          const c = P3([0, 0, H]);
          const box = pill(L.A, c[0], c[1], 'center');
          out.dims.push({ txt: L.A, a: [Math.round(c[0]), Math.round(c[1])], b: [Math.round(c[0]), Math.round(c[1])], box: [Math.round(box.x), Math.round(box.y), Math.round(box.w), Math.round(box.h)], hidden: 0 });
        }
      }
    }
    if (T) {
      const R = T.R, top = T.top, h = T.hShow;
      // where the scale is: lying, on the front of the shell toward the left end; standing, on the wall toward the
      // eye and a little to the left (the amount at the level goes to its right, away from the round buttons)
      let sv;
      if (T.lying) sv = [-sgn(X.RV[0]) * T.L * 0.22, -sgn(X.RV[7] || 1)];
      else { const c = Math.cos(0.6), s = Math.sin(0.6); sv = [twd[0] * c - rgt[0] * s, twd[1] * c - rgt[1] * s]; }
      const W3 = (z) => P3(T.wall(z, sv));
      // the line of the scale
      g.save(); g.lineCap = 'round';
      g.strokeStyle = ink; g.globalAlpha = 0.55; g.lineWidth = 1.1;
      g.beginPath(); for (let i = 0; i <= 48; i++) { const p = W3(top * i / 48); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.stroke();
      // the marks: round amounts (about 10), about 3 of them with their numbers, on the left of the line
      const sc = Md.scale, ticks = [];
      if (sc && sc.step > 0) {
        for (let i = 1; i * sc.step < T.full * sc.f * (1 - 1e-9); i++) {
          const v = i * sc.step / sc.f;
          let lo = 0, hi = top;
          for (let it = 0; it < 64; it++) { const m = (lo + hi) / 2; if (T.V(m) < v) lo = m; else hi = m; }
          const z = (lo + hi) / 2, major = i % sc.every === 0, p = W3(z);
          // (a mark along the wall: lying, along the axis; standing, around it)
          const dl = (major ? 0.09 : 0.05) * R, w = T.wall(z, sv);
          let a1, a2;
          if (T.lying) { a1 = P3([sv[0] - dl, w[1], z]); a2 = P3([sv[0] + dl, w[1], z]); }
          else { const tx = -sv[1], ty = sv[0]; a1 = P3([w[0] - tx * dl, w[1] - ty * dl, z]); a2 = P3([w[0] + tx * dl, w[1] + ty * dl, z]); }
          g.globalAlpha = 0.8; g.lineWidth = major ? 1.5 : 1.1;
          g.beginPath(); g.moveTo(a1[0], a1[1]); g.lineTo(a2[0], a2[1]); g.stroke();
          const t0 = { v: +(i * sc.step).toPrecision(12), z: +z.toPrecision(12), y: Math.round(p[1] * 10) / 10, major };
          if (major) {
            const lx = Math.min(a1[0], a2[0], p[0]) - 6;
            g.globalAlpha = 1; g.font = '11px system-ui, sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle';
            const txt = digPic(i * sc.step, 'scale') + (sc.unit ? ' ' + sc.unit : '');
            g.strokeStyle = bg; g.lineWidth = 3; g.globalAlpha = 0.8; g.strokeText(txt, lx, p[1]);
            g.globalAlpha = 1; g.fillStyle = ink; g.fillText(txt, lx, p[1]);
            g.strokeStyle = ink;
            t0.text = txt;
          }
          ticks.push(t0);
        }
      }
      g.restore();
      out.scale = ticks;
      // the sizes of the container: outside its ends or sides
      if (!growing) {
        const lab = L, lr = lab.dia ? lab.r : lab.r || lab.R;
        if (T.lying) {
          const ex = T.L / 2 + T.a + R * 0.25, sx = sgn(X.RV[0]);
          if (lab.dia) dim([-sx * ex, 0, 0], [-sx * ex, 0, 2 * R], lr, sx > 0 ? LEFT : RIGHT); else dim([-sx * ex, 0, R], [-sx * ex, 0, 2 * R], lr, sx > 0 ? LEFT : RIGHT);
          if (h > 0) dim([sx * ex, 0, 0], [sx * ex, 0, h], lab.h, sx > 0 ? RIGHT : LEFT);
          const fy = sv[1] * R * 1.12;
          dim([-T.L / 2, fy, 0], [T.L / 2, fy, 0], lab.L, DOWN);
          if (lab.a) dim([T.L / 2, fy, 0], [T.L / 2 + T.a, fy, 0], lab.a, DOWN);
        } else {
          const ro = R * 1.3, zt = T.base === 'vtank' ? T.a + T.H : top;
          const zr = T.base === 'stank' ? R : zt;
          const dR = [rgt[0] * 0.866 - twd[0] * 0.5, rgt[1] * 0.866 - twd[1] * 0.5];
          if (lab.dia) dim(at(dR, -R, zr), at(dR, R, zr), lr, UP); else dim([0, 0, zr], at(dR, R, zr), lr, UP);
          if (T.base !== 'stank') dim(at(rgt, -ro, T.base === 'vtank' ? T.a : 0), at(rgt, -ro, zt), lab.H, LEFT);
          if (h > 0) dim(at(rgt, ro, 0), at(rgt, ro, h), lab.h, RIGHT);
          if (lab.a && T.base === 'vtank') dim(at(rgt, -ro, 0), at(rgt, -ro, T.a), lab.a, LEFT);
        }
      }
      // the amount at the level, beside the scale: a box that can be dragged up and down (⇕)
      const lv = W3(h), txt = Md.levelText ? Md.levelText() : '';
      let hit = null;
      if (txt && !growing) {
        g.save();
        g.font = '600 13px system-ui, sans-serif';
        // (one line, or the amount and how full on two lines when one would be too wide)
        const m2 = /^(.*?)\s*[（(]\s*(.*?)\s*[）)]$/.exec(txt);
        let lines = ['⇕ ' + txt];
        if (g.measureText(lines[0]).width + 16 > o.W * 0.5 && m2) lines = ['⇕ ' + m2[1], m2[2]];
        const ind = g.measureText('⇕ ').width, w = Math.max(...lines.map((s, i) => g.measureText(s).width + (i ? ind : 0))) + 16, hh = 8 + 17 * lines.length;
        const A = o.avoid, clash = (x) => A && x + w > A.x && x < A.x + A.w && y0 + hh > A.y && y0 < A.y + A.h;
        const y0 = Math.max(2, Math.min(o.H - hh - 2, lv[1] - hh / 2));
        // (on the right of the level on the wall; on its left when there is no room; not over the labels of the sizes)
        let x0 = lv[0] + 14;
        if (x0 + w > o.W - 2 || clash(x0)) x0 = lv[0] - 14 - w;
        if (x0 < 2) { x0 = 2; if (clash(x0)) x0 = Math.max(2, A.x - w - 4); }
        const over = (x, y) => out.dims.some((d) => x < d.box[0] + d.box[2] && x + w > d.box[0] && y < d.box[1] + d.box[3] && y + hh > d.box[1]);
        if (over(x0, y0)) { const alt = [lv[0] - 14 - w, lv[0] + 14].filter((x) => x >= 2 && x + w <= o.W - 2 && !clash(x) && !over(x, y0)); if (alt.length) x0 = alt[0]; }
        // (a little pointer from the box to the level on the wall, under the box)
        g.strokeStyle = ink; g.lineWidth = 1.2; g.globalAlpha = 0.85;
        g.beginPath(); g.moveTo(lv[0], lv[1]); g.lineTo(x0 + w / 2, y0 + hh / 2); g.stroke();
        g.beginPath(); g.arc(lv[0], lv[1], 2.5, 0, 2 * Math.PI); g.fillStyle = ink; g.fill();
        g.fillStyle = bg; g.globalAlpha = 0.92; g.lineWidth = 1;
        g.beginPath(); if (g.roundRect) g.roundRect(x0, y0, w, hh, 8); else g.rect(x0, y0, w, hh); g.fill(); g.globalAlpha = 0.5; g.stroke();
        g.globalAlpha = 1; g.fillStyle = ink; g.textAlign = 'left'; g.textBaseline = 'middle';
        lines.forEach((s, i) => g.fillText(s, x0 + 8 + (i ? ind : 0), y0 + 4 + 17 * i + 8.5));
        g.restore();
        hit = { x: x0, y: y0, w, h: hh, text: txt };
      }
      // the outline of the level on the screen (for dragging it: a drag that starts near it moves it)
      const ring = [];
      if (h > 0 && h < top) {
        if (T.lying) {
          const q0 = h - R, st = T.stations.filter((p) => p.r > Math.abs(q0));
          for (const p of st) ring.push(P3([p.t, Math.sqrt(p.r * p.r - q0 * q0), h]));
          for (let i = st.length - 1; i >= 0; i--) { const p = st[i]; ring.push(P3([p.t, -Math.sqrt(p.r * p.r - q0 * q0), h])); }
        } else {
          const r = T.rAt(h);
          for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI; ring.push(P3([r * Math.cos(a), r * Math.sin(a), h])); }
        }
      }
      // (how far the level moves on the screen for one unit of height: for the drag)
      const p0 = P3([0, 0, 0]), p1 = P3([0, 0, top]);
      Q3.levelHit = { box: hit, ring: ring.map((p) => [p[0], p[1]]), perH: (p1[1] - p0[1]) / top, wallY: lv[1] };
      out.level = { h: +h.toPrecision(12), text: txt, box: hit ? [Math.round(hit.x), Math.round(hit.y), Math.round(hit.w), Math.round(hit.h)] : null, y: Math.round(lv[1] * 10) / 10 };
    } else Q3.levelHit = null;
    // ((2.0.0, item 29) what a model of the CAD tool draws over itself: the face of its cut)
    if (Md.overlay) { try { const r = Md.overlay(g, P3, { ink, bg, dark }); if (r) out.cad = r; } catch (e) { /* (a drawing over the model only) */ } }
    return out;
  }
  // the box of the 3D graph for a model (its data, as from the engine for surfaces)
  function modelData(Md) {
    const [x0, x1, y0, y1, z0, z1] = Md.box;
    return { xs: [x0, x1], ys: [y0, y1], nx: 2, ny: 2, series: [], z0, z1, model: true };
  }
