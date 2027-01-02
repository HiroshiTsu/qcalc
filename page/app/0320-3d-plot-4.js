  function draw3d() {
    const c = Q3.canvas;
    if (!c || !c.clientWidth) return;
    const t3 = performance.now();
    let crossFade = null;
    if (Q3.fadeInNext && !Q3.turning) { Q3.fadeInNext = false; crossFade = shadowCrossFade(c); }
    const shK = turnShadow(t3);
    const dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
    if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(document.documentElement);
    g.fillStyle = css.getPropertyValue('--plot-bg').trim() || '#fff';
    g.fillRect(0, 0, W, H);
    const D = Q3.data;
    if (!D) { gl3dHide(); return; }
    const GR = Q3.grow; // the solid growing (startGrow)
    const dark = document.documentElement.classList.contains('dark');
    const gridColor = css.getPropertyValue('--plot-grid').trim(), axisColor = css.getPropertyValue('--plot-axis').trim();
    // the view (feature/3d-view: a rotation, rotAzEl until 1.13.0) and the shift of the picture (two fingers)
    const RV = Q3.rot || rotAzEl(VIEW3D.az, VIEW3D.el), PAN = Q3.pan || [0, 0];
    const xs = D.xs, ys = D.ys, x0 = xs[0], x1 = xs[D.nx - 1], y0 = ys[0], y1 = ys[D.ny - 1], z0 = D.z0, z1 = D.z1;
    // the half sizes of the box: x and y from −1 to 1 and z from −ZS to ZS, or (1:1:1) the same length
    // for one unit on all axes, the longest side from −1 to 1
    let EX = 1, EY = 1, EZ = ZS;
    Q3.equalNow = equal3dNow(x1 - x0, y1 - y0, z1 - z0);
    if (Q3.eqBtn) { Q3.eqBtn.classList.toggle('on', Q3.equalNow); Q3.eqBtn.setAttribute('aria-pressed', String(Q3.equalNow)); }
    if (Q3.equalNow) {
      const M = Math.max(x1 - x0, y1 - y0, z1 - z0);
      EX = (x1 - x0) / M; EY = (y1 - y0) / M; EZ = Math.max(0.03, (z1 - z0) / M);
    }
    const EH = Math.hypot(EX, EY);
    // the scale: the box fits (across: its floor turned about z, as until 1.13.0; up: its height and floor as seen)
    const hx = EZ * Math.abs(RV[2]) + EH * Math.hypot(RV[0], RV[1]), vy = EZ * Math.abs(RV[5]) + EH * Math.hypot(RV[3], RV[4]);
    const S = Math.min(W / (3.3 * hx / Math.SQRT2), H / (2 * vy + 0.75)) * Q3.zoom;
    // ((2.6.0, SCREENS 08) on a narrow screen the box goes as far to the right as the numbers of z need at its left: the minus of −0.4 was cut off. The same however it is turned
    g.font = '11px system-ui, sans-serif'; const zs = niceStep(z1 - z0, 4), zw = D.model || (Q3.see && Q3.see.box === false) ? 0 : Math.max(0, ...gridValues(z0, z1, zs, 40).map((z) => g.measureText(fmt(z, zs)).width));
    const cx = W / 2 + PAN[0] + Math.max(0, Math.min(W * 0.07, zw + 10 - W * 0.0715)), cy = H / 2 + PAN[1];
    // (u, v, w) -> screen x, screen y and depth (larger is farther away)
    const T = [0, 0, 0];
    const proj = (u, v, w) => {
      T[0] = cx + (RV[0] * u + RV[1] * v + RV[2] * w) * S; T[1] = cy - (RV[3] * u + RV[4] * v + RV[5] * w) * S; T[2] = RV[6] * u + RV[7] * v + RV[8] * w;
      return T;
    };
    const U = (x) => ((x - x0) / (x1 - x0) * 2 - 1) * EX, V = (y) => ((y - y0) / (y1 - y0) * 2 - 1) * EY, Wz = (z) => ((z - z0) / (z1 - z0) * 2 - 1) * EZ;
    const line = (u1, v1, w1, u2, v2, w2) => { proj(u1, v1, w1); g.moveTo(T[0], T[1]); proj(u2, v2, w2); g.lineTo(T[0], T[1]); };
    // the three panes at the back of the box, with grid lines
    // (feature/3d-view: a side seen edge-on, as in a set view, counts as at the back on the right, at the back, and
    // at the bottom, so that the numbers are on the left, in front and at the bottom)
    const ub = RV[6] > -1e-9 ? EX : -EX;
    const vb = RV[7] > -1e-9 ? EY : -EY;
    const wb = RV[8] > 1e-9 ? EZ : -EZ;
    const stx = niceStep(x1 - x0, 4), sty = niceStep(y1 - y0, 4), stz = niceStep(z1 - z0, 4);
    const gx = gridValues(x0, x1, stx, 40), gy = gridValues(y0, y1, sty, 40), gz = gridValues(z0, z1, stz, 40);
    // a path on the floor of the box (z at its bottom, or at its top when it is upside down), from points (u, v)
    const pane0 = (pts) => { pts.forEach(([u, v], i) => { proj(u, v, wb); if (i) g.lineTo(T[0], T[1]); else g.moveTo(T[0], T[1]); }); g.closePath(); };
    const pane = (corners) => { g.beginPath(); corners.forEach(([u, v, w], i) => { proj(u, v, w); if (i) g.lineTo(T[0], T[1]); else g.moveTo(T[0], T[1]); }); g.closePath(); g.fill(); g.stroke(); };
    // (feature/3d-view: the box, its grid and axes can be turned off, "Box and axes"; every 3D view since 11-22 20:40)
    const boxOff = !!(Q3.see && Q3.see.box === false);
    if (!boxOff) {
    g.fillStyle = dark ? 'rgba(255,255,255,0.035)' : 'rgba(30,50,90,0.035)';
    g.strokeStyle = axisColor; g.lineWidth = 1;
    pane([[-EX, -EY, wb], [EX, -EY, wb], [EX, EY, wb], [-EX, EY, wb]]);
    pane([[ub, -EY, -EZ], [ub, EY, -EZ], [ub, EY, EZ], [ub, -EY, EZ]]);
    pane([[-EX, vb, -EZ], [EX, vb, -EZ], [EX, vb, EZ], [-EX, vb, EZ]]);
    g.strokeStyle = gridColor; g.beginPath();
    for (const x of gx) { line(U(x), -EY, wb, U(x), EY, wb); line(U(x), vb, -EZ, U(x), vb, EZ); }
    for (const y of gy) { line(-EX, V(y), wb, EX, V(y), wb); line(ub, V(y), -EZ, ub, V(y), EZ); }
    for (const z of gz) { line(ub, -EY, Wz(z), ub, EY, Wz(z)); line(-EX, vb, Wz(z), EX, vb, Wz(z)); }
    g.stroke();
    }
    // the surfaces: project every grid point once, then lay the cells over the pixels with a depth
    // buffer (surfacePaint, 1.9.2)
    const cells = [];
    let cutLost = 0;  // (cells at the cut of a growing solid left out for want of a cut point, BG09)
    // a normal in the box's axes (u, v, w) in the camera's axes; grid coordinates of u and v
    const camN = (nu, nv, nw) => [RV[0] * nu + RV[1] * nv + RV[2] * nw, RV[3] * nu + RV[4] * nv + RV[5] * nw, RV[6] * nu + RV[7] * nv + RV[8] * nw];
    const giOf = (u) => (u / EX + 1) / 2 * (D.nx - 1), gjOf = (v) => (v / EY + 1) / 2 * (D.ny - 1);
    // (1.12.0, BG19) while the graph is turned, the lamp stays where it was on the box when the turn began, so
    // that the shadows stay too: which points are in a shadow (the lamp's map of the drawing before the turn,
    // looked up once for each grid point and kept) and the shadow on the floor (its layer, laid on the floor
    // with the new projection) are not made again for every frame, and the light and the highlight follow
    // the lamp on the box. When the finger is lifted, the lamp is back at the upper left of the screen, the
    // shadows are made again in full and fade in over 0.2 s (shadowCrossFade). data-no-shadow: no shadows
    // (for the tests)
    let LKS = null;
    const shadeOn = !c.dataset.noShadow;
    // how much of the lamp reaches a point (u, v, w) of the box with the normal (nu, nv, nw) in the box's axes,
    // from the lamp's map of the drawing before the turn: the point and the normal in that drawing's axes, the
    // normal turned to the lamp (the side turned away from it gets none of its light anyway)
    const lockLit = (u, v, w, nu, nv, nw) => {
      const K = LKS, M = K.SM;
      if (!M) return 1;
      const Q = K.RV, x = Q[0] * u + Q[1] * v + Q[2] * w, y = Q[3] * u + Q[4] * v + Q[5] * w, z = Q[6] * u + Q[7] * v + Q[8] * w;
      let mx = Q[0] * nu + Q[1] * nv + Q[2] * nw, my = Q[3] * nu + Q[4] * nv + Q[5] * nw, mz = Q[6] * nu + Q[7] * nv + Q[8] * nw;
      const nl = Math.hypot(mx, my, mz) || 1;
      mx /= nl; my /= nl; mz /= nl;
      let dif = mx * LAMP[0] + my * LAMP[1] + mz * LAMP[2];
      if (dif < 0) { dif = -dif; mx = -mx; my = -my; mz = -mz; }
      if (!(dif > 0.04)) return 1;
      let lit = lampLit(M, x, y, z, mx, my, mz, dif);
      if (dif < 0.12) lit = 1 - (1 - lit) * (dif - 0.04) / 0.08;
      return lit;
    };
    // the same for a normal in the camera's axes (a point of a cut cell), and for a grid point (kept)
    const lockLitN = (u, v, w, n) => lockLit(u, v, w, RV[0] * n[0] + RV[3] * n[1] + RV[6] * n[2], RV[1] * n[0] + RV[4] * n[1] + RV[7] * n[2], RV[2] * n[0] + RV[5] * n[1] + RV[8] * n[2]);
    const lockLitK = (s, k) => {
      let A = s.lockLit;
      if (!A || s.lockId !== LKS.id || A.length !== s.z.length) { A = s.lockLit = new Float32Array(s.z.length).fill(NaN); s.lockId = LKS.id; }
      let r = A[k];
      if (r !== r) { const N = s.nrm; r = A[k] = lockLit(U(xs[k % D.nx]), V(ys[(k / D.nx) | 0]), s.proj.pw[k], N[3 * k], N[3 * k + 1], N[3 * k + 2]); }
      return r;
    };
    const L = [-0.42, 0.62, -0.66];  // light from the upper left, in front
    // the solid that is measured while "Volume and surface" is open (1.8.4): drawn as a liquid (1.9.1,
    // liquidPaint); the measured parts of the surfaces are not drawn as cells (inR)
    const VS = Q3.volUI && !Q3.volUI.box.hidden && Q3.volShade && Q3.volShade.D === D ? Q3.volShade : null;
    const vf = VS ? D.series[VS.fi] || null : null, vg = vf && VS.gi >= 0 ? D.series[VS.gi] || null : null;
    // (the lamp kept on the box while turning, BG19: not while "Volume and surface" shows the measured solid,
    // which casts no shadow from the lamp)
    if (Q3.turning && shadeOn && !vf) {
      const F = Q3.lastShade, same = (o) => o && o.D === D && o.dark === dark && o.EX === EX && o.EY === EY && o.EZ === EZ;
      if (!same(Q3.shLock)) {
        Q3.lockSeq = (Q3.lockSeq || 0) + 1;
        Q3.shLock = same(F) ? Object.assign({}, F, { id: Q3.lockSeq }) : { D, dark, EX, EY, EZ, RV, SM: null, floor: null, lamp: lampInBox(RV), id: Q3.lockSeq, fresh: true };
      }
      LKS = Q3.shLock;
    }
    // a cell counts as inside the region when any part of it is (its point nearest to the centre of a disk)
    const inRegion = (i, j) => {
      // (1.11.0: the enclosed part: a cell whose four corners are inside)
      // (corners without a real value, at the rim of a sphere, do not count)
      if (VS.enc) {
        const k = j * D.nx + i, e = VS.enc, C = [k, k + 1, k + D.nx, k + D.nx + 1];
        return C.some((q) => e[q] === e[q]) && C.every((q) => !(e[q] === e[q]) || e[q] > 0);
      }
      if (!VS.disk) return true; const cx = Math.max(xs[i], Math.min(xs[i + 1], 0)), cy = Math.max(ys[j], Math.min(ys[j + 1], 0)); return cx * cx + cy * cy <= VS.R * VS.R; };
    // a cell partly inside and partly outside the disk (its nearest point inside, its farthest corner outside)
    const crossing = (i, j) => VS.disk && inRegion(i, j) && Math.max(Math.hypot(xs[i], ys[j]), Math.hypot(xs[i + 1], ys[j]), Math.hypot(xs[i], ys[j + 1]), Math.hypot(xs[i + 1], ys[j + 1])) > VS.R;
    D.waiting = false;
    for (const s of D.series) {
      const n = D.nx * D.ny;
      const chosen = !!vf && (s === vf || s === vg);
      if (!s.proj || s.proj.st.length !== n) s.proj = { px: new Float32Array(n), py: new Float32Array(n), pd: new Float32Array(n), pw: new Float32Array(n), st: new Uint8Array(n) };
      const { px, py, pd, pw, st } = s.proj;
      st.fill(0);
      for (let j = 0; j < D.ny; j++) {
        const v = V(ys[j]);
        for (let i = 0; i < D.nx; i++) {
          const k = j * D.nx + i, z = s.z[k];
          if (z === null || z !== z) continue;
          if (GR) { let ph = GR.ax === 'h' ? Math.atan2(z, ys[j]) : Math.atan2(ys[j], xs[i]); if (ph < 0) ph += 2 * Math.PI; if (ph > GR.theta + 1e-9) { st[k] = 3; continue; } }
          const w = Wz(z);
          if (w > EZ * 1.0001 || w < -EZ * 1.0001) { st[k] = 2; continue; }  // outside the z range
          proj(U(xs[i]), v, w);
          px[k] = T[0]; py[k] = T[1]; pd[k] = T[2]; pw[k] = w; st[k] = 1;
        }
      }
      // the normals at the grid points (1.9.2), in the box's axes and in the camera's
      const NM = gridNormals(s, D, U, V, Wz);
      if (!s.cnrm || s.cnrm.length !== NM.length) s.cnrm = new Float32Array(NM.length);
      for (let k = 0; k < n; k++) if (st[k] === 1) { const c3 = camN(NM[3 * k], NM[3 * k + 1], NM[3 * k + 2]); s.cnrm[3 * k] = c3[0]; s.cnrm[3 * k + 1] = c3[1]; s.cnrm[3 * k + 2] = c3[2]; }
      s.rimP = null;
      if (s.rim) {
        s.rimP = {};
        for (const key in s.rim) {
          const e = s.rim[key], w = Wz(e.z);
          if (!(w <= EZ * 1.0001 && w >= -EZ * 1.0001)) continue;
          proj(U(e.x), V(e.y), w);
          // (where a surface ends, as a sphere at its rim, it stands upright: its normal is level, the
          // way the surface falls toward its edge from the grid point inside)
          const ka = +key.slice(1), kb = key[0] === 'h' ? ka + 1 : ka + D.nx, kin = st[ka] === 1 ? ka : kb;
          let lu = NM[3 * kin], lv = NM[3 * kin + 1];
          const lh = Math.hypot(lu, lv);
          if (lh > 0.05) { lu /= lh; lv /= lh; } else { lu = U(e.x) - U(xs[kin % D.nx]); lv = V(e.y) - V(ys[(kin / D.nx) | 0]); }
          // (a surface of a solid around a vertical axis that ends at a slant: the normal of the point
          // inside, 1.12.0 BG09: a level normal there darkened the edge in saw teeth)
          const nr = e.slant ? [s.cnrm[3 * kin], s.cnrm[3 * kin + 1], s.cnrm[3 * kin + 2]] : camN(lu, lv, 0);
          s.rimP[key] = { x: T[0], y: T[1], d: T[2], u: U(e.x), v: V(e.y), w, n: nr, gi: giOf(U(e.x)), gj: gjOf(V(e.y)) };
        }
      }
      // while the solid turns into being (startGrow): where a grid line crosses the plane of the angle
      // reached (or the plane where it started), a point on that plane, so that the cells are cut along it
      // instead of left out whole (1.12.0, BG09: the cut was a staircase of cells)
      s.angP = null;
      if (GR) {
        s.angP = {};
        const TAU = 2 * Math.PI;
        const phOf = (k) => { const z = s.z[k]; let ph = GR.ax === 'h' ? Math.atan2(z, ys[(k / D.nx) | 0]) : Math.atan2(ys[(k / D.nx) | 0], xs[k % D.nx]); return ph < 0 ? ph + TAU : ph; };
        const cutAt = (key, ka, kb) => {
          if (!((st[ka] === 1 && st[kb] === 3) || (st[ka] === 3 && st[kb] === 1))) return;
          const kin = st[ka] === 1 ? ka : kb, kout = kin === ka ? kb : ka;
          let p1 = phOf(kin), p2 = phOf(kout), tgt = GR.theta;
          // (across the start, angle 0 = 2π: the plane where the turning began)
          if (p2 - p1 > Math.PI) { p2 -= TAU; tgt = 0; }
          const f = Math.max(0, Math.min(1, (tgt - p1) / ((p2 - p1) || 1)));
          const xa = xs[kin % D.nx], ya = ys[(kin / D.nx) | 0], xb = xs[kout % D.nx], yb = ys[(kout / D.nx) | 0];
          let x = xa + (xb - xa) * f, y = ya + (yb - ya) * f, z = s.z[kin] + (s.z[kout] - s.z[kin]) * f;
          // (laid exactly on the plane, at the distance from the axis of the point between)
          if (GR.ax === 'h') { const r = Math.hypot(y, z); y = r * Math.cos(tgt); z = r * Math.sin(tgt); } else { const r = Math.hypot(x, y); x = r * Math.cos(tgt); y = r * Math.sin(tgt); }
          const w = Wz(z);
          if (!(w <= EZ * 1.0001 && w >= -EZ * 1.0001)) return;
          proj(U(x), V(y), w);
          s.angP[key] = { x: T[0], y: T[1], d: T[2], u: U(x), v: V(y), w, n: [s.cnrm[3 * kin], s.cnrm[3 * kin + 1], s.cnrm[3 * kin + 2]], gi: giOf(U(x)), gj: gjOf(V(y)) };
        };
        for (let j = 0; j < D.ny; j++) for (let i = 0; i < D.nx; i++) {
          const k = j * D.nx + i;
          if (i + 1 < D.nx) cutAt('h' + k, k, k + 1);
          if (j + 1 < D.ny) cutAt('v' + k, k, k + D.nx);
        }
      }
      // where the surface leaves the box (refineClips, 1.9.5): on its top or bottom, with the normal of
      // the grid point inside. (1.15.0) Where the engine has not found it (yet: the surface is shown before, after
      // 2.5 seconds; or it could not, on a slow phone), on the straight line between the grid point inside and the one
      // beyond, so that a cell that leaves the box is cut along its top or bottom all the same, instead of being left
      // out: left out, the cells near where a surface rises out of the box (a derivative near where it has no finite
      // value) stood alone as spikes. The engine's points replace these when they come.
      s.clipP = null;
      {
        const zMid = (D.z0 + D.z1) / 2;
        const clipAt = (key, kin, e) => {
          const w = e.z > zMid ? EZ : -EZ;
          proj(U(e.x), V(e.y), w);
          if (!s.clipP) s.clipP = {};
          s.clipP[key] = { x: T[0], y: T[1], d: T[2], u: U(e.x), v: V(e.y), w, n: [s.cnrm[3 * kin], s.cnrm[3 * kin + 1], s.cnrm[3 * kin + 2]], gi: giOf(U(e.x)), gj: gjOf(V(e.y)) };
        };
        const lineAt = (key, ka, kb) => {
          if (!((st[ka] === 1 && st[kb] === 2) || (st[ka] === 2 && st[kb] === 1))) return;
          const kin = st[ka] === 1 ? ka : kb, kout = kin === ka ? kb : ka;
          const e = s.clip && s.clip[key];
          if (e) { clipAt(key, kin, e); return; }
          const zi = s.z[kin], zo = s.z[kout], zt = zo > zMid ? D.z1 : D.z0;
          const f = Math.max(0, Math.min(1, (zt - zi) / ((zo - zi) || 1)));
          const xa = xs[kin % D.nx], ya = ys[(kin / D.nx) | 0], xb = xs[kout % D.nx], yb = ys[(kout / D.nx) | 0];
          clipAt(key, kin, { x: xa + (xb - xa) * f, y: ya + (yb - ya) * f, z: zt });
        };
        for (let j = 0; j < D.ny; j++) for (let i = 0; i < D.nx; i++) {
          const k = j * D.nx + i;
          if (i + 1 < D.nx) lineAt('h' + k, k, k + 1);
          if (j + 1 < D.ny) lineAt('v' + k, k, k + D.nx);
        }
        // (the points the engine found from a grid point to the edge of the real values, beyond the box)
        if (s.clip) for (const key in s.clip) {
          if (s.clipP && s.clipP[key]) continue;
          const ka = +key.slice(1), kb = key[0] === 'h' ? ka + 1 : ka + D.nx, kin = st[ka] === 1 ? ka : kb;
          if (st[kin] === 1) clipAt(key, kin, s.clip[key]);
        }
      }
      // (1.15.0) a surface that rises out of the box toward an edge where it has no value (a derivative at the rim of a
      // doughnut or a sphere): not drawn before the engine has found where it leaves the box (the first seconds;
      // "Calculating…" says so): drawn from the grid alone it stood in spikes along its edges
      if (!D.edgesExact && s.rising) { D.waiting = true; continue; }
      for (let j = 0; j < D.ny - 1; j++) {
        const dv = V(ys[j + 1]) - V(ys[j]);
        for (let i = 0; i < D.nx - 1; i++) {
          const a = j * D.nx + i, b = a + 1, c2 = a + D.nx + 1, d = a + D.nx;
          const real = (st[a] === 1) + (st[b] === 1) + (st[c2] === 1) + (st[d] === 1);
          const out = st[a] === 2 || st[b] === 2 || st[c2] === 2 || st[d] === 2;
          if (!real || (out && !s.clipP)) continue;
          // (1.15.0) before the engine has found where the surfaces end or leave the box (the first 2.5 seconds), a cell
          // that leaves the box or rises steeply (more than a quarter of the box's height across it) is left out: near
          // where a surface rises out of the box (a derivative near where it has no finite value) such cells, drawn from
          // the grid alone, stood as spikes
          if (!D.edgesExact) {
            if (out) continue;
            let lo = Infinity, hi = -Infinity;
            for (const q of [a, b, c2, d]) if (st[q] === 1) { if (pw[q] < lo) lo = pw[q]; if (pw[q] > hi) hi = pw[q]; }
            if (hi - lo > EZ * 0.5) continue;
          }
          const du = U(xs[i + 1]) - U(xs[i]);
          let pts, nu, nv, nw;
          if (real < 4 && (s.rimP || s.clipP || s.angP)) {
            // at the edge of the real values: the cell cut along the edge that was found (refineRims);
            // where the surface leaves the box: cut along the top or the bottom of the box (refineClips)
            const cs = [a, b, c2, d], eks = ['h' + a, 'v' + b, 'h' + d, 'v' + a];
            let poly = [];
            for (let n = 0; n < 4 && poly; n++) {
              const k = cs[n], k2 = cs[(n + 1) % 4];
              if (st[k] === 1) poly.push({ k, x: px[k], y: py[k], d: pd[k], u: U(xs[k % D.nx]), v: V(ys[(k / D.nx) | 0]), w: pw[k], n: [s.cnrm[3 * k], s.cnrm[3 * k + 1], s.cnrm[3 * k + 2]], gi: k % D.nx, gj: (k / D.nx) | 0 });
              if ((st[k] === 1) !== (st[k2] === 1)) {
                const byAngle = st[k] === 3 || st[k2] === 3;
                const rp = byAngle ? s.angP && s.angP[eks[n]] : (s.rimP && s.rimP[eks[n]]) || (s.clipP && s.clipP[eks[n]]);
                if (rp) poly.push(rp); else { poly = null; if (byAngle) cutLost++; }
              }
            }
            if (!poly || poly.length < 3) continue;
            let su = 0, sv = 0, sw = 0, dd = 0, ww = 0;
            for (let n = 0; n < poly.length; n++) {
              const p1 = poly[n], p2 = poly[(n + 1) % poly.length];
              su += (p1.v - p2.v) * (p1.w + p2.w); sv += (p1.w - p2.w) * (p1.u + p2.u); sw += (p1.u - p2.u) * (p1.v + p2.v);
              dd += p1.d; ww += p1.w;
            }
            const ncx = RV[0] * su + RV[1] * sv + RV[2] * sw, ncy = RV[3] * su + RV[4] * sv + RV[5] * sw, ncd = RV[6] * su + RV[7] * sv + RV[8] * sw;
            const len = Math.hypot(ncx, ncy, ncd) || 1;
            cells.push({ s, poly, depth: dd * 4 / poly.length, shade: Math.abs(ncx * L[0] + ncy * L[1] + ncd * L[2]) / len, t: (ww / (poly.length * EZ) + 1) / 2, inR: chosen && inRegion(i, j) });
            continue;
          }
          // (1.11.0) a cell of a measured surface partly inside the enclosed part: only its part outside
          // is drawn as the surface (cut where d = 0 by the straight lines between the corners), so the
          // edge of the liquid is smooth instead of following the cells
          if (real === 4 && chosen && VS.enc) {
            const e = VS.enc, cs = [a, b, c2, d], nIn = cs.filter((k) => e[k] > 0).length;
            if (nIn > 0 && nIn < 4) {
              const corner = (k) => ({ x: px[k], y: py[k], d: pd[k], u: U(xs[k % D.nx]), v: V(ys[(k / D.nx) | 0]), w: pw[k], n: [s.cnrm[3 * k], s.cnrm[3 * k + 1], s.cnrm[3 * k + 2]], gi: k % D.nx, gj: (k / D.nx) | 0 });
              const mix = (p, q, f) => ({ x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f, d: p.d + (q.d - p.d) * f, u: p.u + (q.u - p.u) * f, v: p.v + (q.v - p.v) * f, w: p.w + (q.w - p.w) * f,
                n: [p.n[0] + (q.n[0] - p.n[0]) * f, p.n[1] + (q.n[1] - p.n[1]) * f, p.n[2] + (q.n[2] - p.n[2]) * f], gi: p.gi + (q.gi - p.gi) * f, gj: p.gj + (q.gj - p.gj) * f });
              const poly = [];
              for (let n = 0; n < 4; n++) {
                const k = cs[n], k2 = cs[(n + 1) % 4];
                if (!(e[k] > 0)) poly.push(corner(k));
                if ((e[k] > 0) !== (e[k2] > 0)) poly.push(mix(corner(k), corner(k2), Math.max(0, Math.min(1, e[k] / (e[k] - e[k2])))));
              }
              if (poly.length >= 3) {
                let dd = 0, ww = 0;
                for (const q of poly) { dd += q.d; ww += q.w; }
                cells.push({ s, poly, piece: true, depth: dd * 4 / poly.length, shade: 0.8, t: (ww / (poly.length * EZ) + 1) / 2, inR: false });
              }
              continue;
            }
          }
          if (real < 3) continue;
          if (real === 4) {
            // normal from the diagonals (a -> c2) x (b -> d), in camera space, for the shading
            const dw1 = pw[c2] - pw[a], dw2 = pw[d] - pw[b];
            nu = dv * dw2 - dw1 * dv; nv = dw1 * -du - du * dw2; nw = du * dv + dv * du;
            pts = [a, b, c2, d];
          } else {
            // one corner has no real value (the edge of a sphere): the triangle of the other three
            pts = [a, b, c2, d].filter((k) => st[k] === 1);
            const P0 = pts[0], P1 = pts[1], P2 = pts[2];
            const uu = (k) => (k % D.nx === i ? 0 : du), vv = (k) => (k >= a + D.nx ? dv : 0);
            const e1 = [uu(P1) - uu(P0), vv(P1) - vv(P0), pw[P1] - pw[P0]], e2 = [uu(P2) - uu(P0), vv(P2) - vv(P0), pw[P2] - pw[P0]];
            nu = e1[1] * e2[2] - e1[2] * e2[1]; nv = e1[2] * e2[0] - e1[0] * e2[2]; nw = e1[0] * e2[1] - e1[1] * e2[0];
          }
          const ncx = RV[0] * nu + RV[1] * nv + RV[2] * nw, ncy = RV[3] * nu + RV[4] * nv + RV[5] * nw, ncd = RV[6] * nu + RV[7] * nv + RV[8] * nw;
          const len = Math.hypot(ncx, ncy, ncd) || 1;
          const shade = Math.abs(ncx * L[0] + ncy * L[1] + ncd * L[2]) / len;
          let dsum = 0, wsum = 0;
          for (const k of pts) { dsum += pd[k]; wsum += pw[k]; }
          if (chosen && real === 4 && crossing(i, j)) {
            // a cell across the circle of the disk (1.9.1): the part outside it is drawn as the surface,
            // cut along the circle at the same points as the liquid (liquidMesh), so that the two meet
            // without a gap; the part inside is the liquid's
            const K4 = [a, b, c2, d], R2 = VS.R * VS.R, xa = xs[i], xb = xs[i + 1], ya = ys[j], yb = ys[j + 1];
            const X = (k) => xs[k % D.nx], Y = (k) => ys[(k / D.nx) | 0], isIn = (k) => X(k) * X(k) + Y(k) * Y(k) <= R2;
            // (the normal between the four corners, as the values)
            const pt = (x, y, w) => {
              const fa = (x - xa) / (xb - xa), fb = (y - ya) / (yb - ya), wt = [(1 - fa) * (1 - fb), fa * (1 - fb), fa * fb, (1 - fa) * fb], nn = [0, 0, 0];
              for (let m = 0; m < 4; m++) for (let c3 = 0; c3 < 3; c3++) nn[c3] += wt[m] * s.cnrm[3 * K4[m] + c3];
              proj(U(x), V(y), w);
              return { x: T[0], y: T[1], d: T[2], w, gx: x, gy: y, n: nn, gi: giOf(U(x)), gj: gjOf(V(y)) };
            };
            const cut = (k1, k2) => {
              const p = isIn(k1) ? k1 : k2, q = p === k1 ? k2 : k1, xp = X(p), yp = Y(p), xq = X(q), yq = Y(q);
              const ddx = xq - xp, ddy = yq - yp, A = ddx * ddx + ddy * ddy, B = 2 * (xp * ddx + yp * ddy), C = xp * xp + yp * yp - R2;
              const t = Math.max(0, Math.min(1, (-B + Math.sqrt(Math.max(0, B * B - 4 * A * C))) / (2 * A)));
              return pt(xp + (xq - xp) * t, yp + (yq - yp) * t, pw[p] + (pw[q] - pw[p]) * t);
            };
            let poly = [];
            for (let e = 0; e < 4; e++) {
              const kc = K4[e], kn = K4[(e + 1) % 4];
              if (!isIn(kc)) poly.push(Object.assign(pt(X(kc), Y(kc), pw[kc]), { corner: true }));
              if (isIn(kc) !== isIn(kn)) poly.push(Object.assign(cut(kc, kn), { leave: !isIn(kc) }));
            }
            // along the circle, from where the outline leaves the outside part to where it comes back:
            // the points of the liquid's arc (from the second to the first), in the opposite order
            const full = [];
            poly.forEach((p, m) => {
              full.push(p);
              const q = poly[(m + 1) % poly.length];
              if (p.leave !== true || q.leave !== false) return;
              const ta = Math.atan2(q.gy, q.gx);
              let dt = Math.atan2(p.gy, p.gx) - ta;
              while (dt <= 0) dt += 2 * Math.PI;
              if (dt > Math.PI) return;
              const steps = Math.ceil(dt / 0.05), arc = [];
              for (let n = 1; n < steps; n++) {
                const th = ta + dt * n / steps, x = VS.R * Math.cos(th), y = VS.R * Math.sin(th);
                const fa = (x - xa) / (xb - xa), fb = (y - ya) / (yb - ya);
                arc.push(pt(x, y, pw[K4[0]] * (1 - fa) * (1 - fb) + pw[K4[1]] * fa * (1 - fb) + pw[K4[2]] * fa * fb + pw[K4[3]] * (1 - fa) * fb));
              }
              full.push(...arc.reverse());
            });
            if (full.length >= 3) {
              // (starting at the corner farthest from the circle, from which the whole part is seen: the
              // depths of the other surfaces are laid over the pixels as a fan from there)
              let f0 = 0;
              full.forEach((p, m) => { if (p.corner && p.gx * p.gx + p.gy * p.gy > full[f0].gx * full[f0].gx + full[f0].gy * full[f0].gy) f0 = m; });
              const ring = full.slice(f0).concat(full.slice(0, f0));
              cells.push({ s, poly: ring, piece: true, depth: ring.reduce((t, p) => t + p.d, 0) * 4 / ring.length, shade, t: (ring.reduce((t, p) => t + p.w, 0) / (ring.length * EZ) + 1) / 2, inR: false });
            }
            cells.push({ s, pts, depth: dsum * 4 / pts.length, shade, t: (wsum / (pts.length * EZ) + 1) / 2, inR: true });
            continue;
          }
          cells.push({ s, pts, depth: dsum * 4 / pts.length, shade, t: (wsum / (pts.length * EZ) + 1) / 2, inR: chosen && inRegion(i, j) });
        }
      }
    }
    // where two surfaces end at the same place (the two halves of a sphere at its rim), their edges are
    // made to meet exactly: the edges found for each surface differ a little in height (a square root
    // near 0), which left a hair-thin gap through which the far side of the solid showed (1.9.2)
    // (fix/3d-first-colors) The surfaces of one solid meet also a little farther apart, up to 12 % of the half height of
    // the box: the engine finds the last point with a value within 1/256 of a grid step of the edge, where a surface that
    // ends as a square root is still some way above it (the doughnut of the samples: ±0.022 of ±1 at 16 places, 4.5 %
    // apart), and the gaps left showed the inside of the solid as dark dots along its equator. (rimGaps: those left apart,
    // for the tests.)
    let rimGaps = 0;
    if (D.series.length > 1) {
      const grp = new Map();
      (D.groups || []).forEach((gr, n) => gr.forEach((i) => grp.set(D.series[i], n)));
      const byKey = new Map();
      for (const s of D.series) if (s.rimP) for (const key in s.rimP) { const a = byKey.get(key), it = { p: s.rimP[key], g: grp.has(s) ? grp.get(s) : -1 - D.series.indexOf(s) }; if (a) a.push(it); else byKey.set(key, [it]); }
      for (const ps of byKey.values()) {
        for (let a = 0; a < ps.length; a++) {
          for (let b = a + 1; b < ps.length; b++) {
            const p = ps[a].p, r = ps[b].p, one = ps[a].g === ps[b].g;
            if (!(Math.abs(p.u - r.u) + Math.abs(p.v - r.v) < 2e-3)) continue;
            if (!(Math.abs(p.w - r.w) < (one ? 0.12 : 0.04) * EZ)) { if (one) rimGaps++; continue; }
            const u = (p.u + r.u) / 2, v = (p.v + r.v) / 2, w = (p.w + r.w) / 2;
            proj(u, v, w);
            for (const o of [p, r]) { o.u = u; o.v = v; o.w = w; o.x = T[0]; o.y = T[1]; o.d = T[2]; o.gi = giOf(u); o.gj = gjOf(v); }
          }
        }
      }
    }
    // the light near the edges where surfaces end, as on a sphere (1.9.3)
    for (const s of D.series) rimModel(s, D, U, V, camN);
    // one surface, or surfaces that close up into one solid (the two halves of a sphere, 1.9.3): colored
    // by height, as one object
    const single = !!D.oneSolid, mesh = D.nx <= 45;
    const vc = vf ? volumeColor(D, cells, single, dark, vf, vg) : null;
    const lmesh = vf ? liquidMesh(D, VS, vf, vg, { U, V, Wz, EZ, EX, EY }) : null;
    // a soft shadow of the measured solid on the floor of the box, seen from above (1.8.4), tinted
    // by the liquid as the light that goes through a colored liquid is (1.9.1). Its shape is that of
    // the solid: the faces of its top (sheet A of the mesh) laid flat on the floor, so that it follows
    // the part of the region where the surfaces have values and the edge found for a surface that ends
    // (1.10.1: until 1.10.0 the shadow was the whole region, a square under a sphere drawn over a
    // rectangle, as when the app was opened again with the sphere). Only a mesh with no faces (no
    // solid can be drawn) leaves the region as before.
    // (1.12.0, BG08: it fades out as the floor is seen more edge-on, from about 17° down to 1°, instead of
    // ending at once at 3°: turning the graph made it come and go)
    let shadowFaces = 0, shadowArea = 0;
    const outline = [];  // (the closed paths of the shadow, 1.11.0: drawn as a line too for the enclosed part)
    // ((2.3.0, NG-153) also the box upside down, its top the floor then: as far as its top is the lower face on the screen, seen from below it has no shadow on its ceiling)
    const volFade = wb < 0 ? smoothStep(0.02, 0.3, -RV[8]) : smoothStep(0.02, 0.3, RV[8]) * smoothStep(-0.05, 0.2, -RV[5]);
    if (vc && volFade > 0.004) {
      g.save();
      g.globalAlpha = volFade;
      g.filter = 'blur(7px)';
      g.fillStyle = dark ? 'rgba(0,0,0,0.32)' : 'rgba(' + vc.deep.map((v) => Math.round(v * 0.55)).join(',') + ',0.16)';
      g.beginPath();
      if (lmesh) {
        // Only the outline of the faces is drawn (filling thousands of faces under the blur took longer
        // than the rest of the drawing): with all faces turned the same way round, an edge that two
        // faces share is gone over once each way and cancels, and the edges that remain, joined into
        // closed paths, go around the shape (and the other way round around a hole, as in a doughnut,
        // which then stays empty). The area in x and y is reported for the tests.
        const { PX, PY, TV, TK } = lmesh, np = PX.length, net = new Map();
        const edge = (a, b) => { const k = a < b ? a * np + b : b * np + a; net.set(k, (net.get(k) || 0) + (a < b ? 1 : -1)); };
        for (let t = 0; t < TK.length; t++) {
          if (TK[t] !== 1) continue;
          const p = TV[3 * t] >> 1;
          let q = TV[3 * t + 1] >> 1, r = TV[3 * t + 2] >> 1;
          const turn = (PX[q] - PX[p]) * (PY[r] - PY[p]) - (PY[q] - PY[p]) * (PX[r] - PX[p]);
          if (turn < 0) [q, r] = [r, q];
          edge(p, q); edge(q, r); edge(r, p);
          shadowArea += Math.abs(turn) / 2;
          shadowFaces++;
        }
        const next = new Map();  // a point → the points that the edges of the outline go to from it
        for (const [k, s] of net) {
          if (!s) continue;
          const a = Math.floor(k / np), b = k - a * np, from = s > 0 ? a : b, to = s > 0 ? b : a;
          for (let m = Math.abs(s); m > 0; m--) { const l = next.get(from); if (l) l.push(to); else next.set(from, [to]); }
        }
        for (const [p0, l0] of next) {
          while (l0.length) {
            const loop = [p0];
            for (let p = l0.pop(); p !== p0; ) {
              loop.push(p);
              const l = next.get(p);
              if (!l || !l.length) break;
              p = l.pop();
            }
            const uv = loop.map((p) => [U(PX[p]), V(PY[p])]);
            pane0(uv);
            outline.push(uv);
          }
        }
      }
      if (!shadowFaces && !Q3.volShade.disk) pane0([[-EX, -EY], [EX, -EY], [EX, EY], [-EX, EY]]);
      else if (!shadowFaces) {
        const R = Q3.volShade.R, ok = [];
        for (let n = 0; n <= 72; n++) { const th = 2 * Math.PI * n / 72, x = Math.max(x0, Math.min(x1, R * Math.cos(th))), y = Math.max(y0, Math.min(y1, R * Math.sin(th))); ok.push([U(x), V(y)]); }
        pane0(ok);
      }
      g.fill();
      g.restore();
      // the outline of the enclosed part on the floor (1.11.0), so that what is measured is seen
      if (VS.enc && outline.length) {
        g.save();
        g.globalAlpha = volFade;
        g.strokeStyle = vc.line; g.lineWidth = 1.3; g.setLineDash([5, 3]);
        g.beginPath(); outline.forEach(pane0); g.stroke();
        g.restore();
      }
    }
    // the parts that are not measured (other surfaces, outside the disk) fade into the background
    let fadeTo = null;
    if (vc && cells.some((q) => !q.vol && !q.inR)) fadeTo = cssRgb(css.getPropertyValue('--plot-bg').trim()) || (dark ? [24, 26, 32] : [255, 255, 255]);
    // the cells as triangles with the normal, the color (by height for one surface) and the grid
    // coordinates at their corners, laid over the pixels with a depth buffer (1.9.2)
    if (c) c.dataset.waiting = D.waiting ? 'edges' : ''; // (a surface waiting for its edges, for the tests)
    const tb = triBuf(Q3);
    const colorAt = (s, w) => (single ? viridis((w / EZ + 1) / 2) : s.drawRgb || s.rgb);
    // (a corner, and for rimModel its G, its side of the edge and the level part of its normal)
    const vtxK = (s, k) => {
      const P = s.proj, N = s.cnrm, c3 = colorAt(s, P.pw[k]), rm = s.rm;
      const v = [P.px[k], P.py[k], P.pd[k], N[3 * k], N[3 * k + 1], N[3 * k + 2], c3[0], c3[1], c3[2], k % D.nx, (k / D.nx) | 0, LKS ? lockLitK(s, k) : 1];
      if (rm && rm.G[k] >= 0) { v.G = rm.G[k]; v.sg = rm.SG[k]; v.L = rm.L(k); v.zr = rm.ZR[k]; v.lam = rm.LAM[k]; v.u = U(xs[k % D.nx]); v.v = V(ys[(k / D.nx) | 0]); }
      return v;
    };
    const vtxP = (s, p) => {
      const c3 = colorAt(s, p.w), v = [p.x, p.y, p.d, p.n[0], p.n[1], p.n[2], c3[0], c3[1], c3[2], p.gi, p.gj, LKS ? (p.k !== undefined ? lockLitK(s, p.k) : lockLitN(p.u, p.v, p.w, p.n)) : 1];
      if (p.G >= 0 && p.L) { v.G = p.G; v.sg = p.sg; v.L = p.L; v.zr = p.zr; v.lam = p.lam === undefined ? 1 : p.lam; v.u = p.u; v.v = p.v; }
      return v;
    };
    // a triangle near the edge of a surface (rimModel), cut into RS × RS smaller ones whose corners lie
    // on the rounded surface: G (and the edge's height, the level part of the normal and the grid
    // coordinates) in a straight line between the corners, the height zr ± √G, and the normal (not
    // made of length 1) the level part plus 2·√G up. On a sphere this normal is in proportion to the
    // place itself, so blending it in a straight line across each small triangle is right, and the light
    // stays smooth across the rim, where the two halves meet.
    // (fewer while the graph is turned)
    const RS = Q3.turning ? 2 : 3, rsub = new Array((RS + 1) * (RS + 2) / 2), upN = camN(0, 0, 2);
    // (how many were cut into strips or left whole, below: for the tests, data-surf)
    const rimCut = { strip: 0, flat: 0 };
    // (fix/3d-first-colors) A side whose two corners are not rounded (LAM 0 in rimModel: the last grid points with G, next
    // to cells drawn flat) is not cut either: it is also the side of a flat cell, and points in the middle of a side of
    // one triangle only (T-junctions) left cracks a pixel wide, through which the inside of the solid showed as dark
    // specks with WebGL 2. Such a triangle is cut into strips between its other two sides instead.
    const rimTri = (s, A, B, C) => {
      const flat = (P, Q) => !(P.lam > 0) && !(Q.lam > 0);
      const fAB = flat(A, B), fBC = flat(B, C), fCA = flat(C, A);
      if (fAB && fBC && fCA) { rimCut.flat++; tb.add(rimPt(s, A, B, C, 1, 0, 0), rimPt(s, A, B, C, 0, 1, 0), rimPt(s, A, B, C, 0, 0, 1)); return; }
      if (fBC) { rimTri(s, B, C, A); return; }
      if (fCA) { rimTri(s, C, A, B); return; }
      if (fAB) {
        // (strips from the whole side AB toward C: the points on AC and on BC, as the triangles beside them have them)
        rimCut.strip++;
        for (let i = 0; i < RS; i++) {
          const c0 = i / RS, c1 = (i + 1) / RS;
          const P0 = rimPt(s, A, B, C, 1 - c0, 0, c0), Q0 = rimPt(s, A, B, C, 0, 1 - c0, c0), P1 = rimPt(s, A, B, C, 1 - c1, 0, c1), Q1 = rimPt(s, A, B, C, 0, 1 - c1, c1);
          tb.add(P0, Q0, Q1);
          if (i + 1 < RS) tb.add(P0, Q1, P1);
        }
        return;
      }
      let m = 0;
      for (let j = 0; j <= RS; j++) {
        for (let i = 0; i + j <= RS; i++) { const b = i / RS, c = j / RS; rsub[m++] = rimPt(s, A, B, C, 1 - b - c, b, c); }
      }
      // (the point (i, j) is number j·(RS + 1) − j·(j − 1)/2 + i)
      const at = (i, j) => rsub[j * (RS + 1) - (j * (j - 1)) / 2 + i];
      for (let j = 0; j < RS; j++) {
        for (let i = 0; i + j < RS; i++) {
          tb.add(at(i, j), at(i + 1, j), at(i, j + 1));
          if (i + j + 1 < RS) tb.add(at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
        }
      }
    };
    // a point of such a triangle, by its weights a, b, c of the corners
    const rimPt = (s, A, B, C, a, b, c) => {
      const L3 = (o) => a * A[o] + b * B[o] + c * C[o];
      // (rounded as much as its corners are: straight, as the flat cell beside it, where they are not, LAM in rimModel)
      const G = a * A.G + b * B.G + c * C.G, lam = a * A.lam + b * B.lam + c * C.lam, rt = (x) => Math.sqrt(x > 0 ? x : 0);
      const w = a * A.zr + b * B.zr + c * C.zr + A.sg * (lam * rt(G) + (1 - lam) * (a * rt(A.G) + b * rt(B.G) + c * rt(C.G)));
      proj(a * A.u + b * B.u + c * C.u, a * A.v + b * B.v + c * C.v, w);
      const c3 = colorAt(s, w), h = rt(G);
      return [T[0], T[1], T[2], a * A.L[0] + b * B.L[0] + c * C.L[0] + h * upN[0], a * A.L[1] + b * B.L[1] + c * C.L[1] + h * upN[1], a * A.L[2] + b * B.L[2] + c * C.L[2] + h * upN[2], c3[0], c3[1], c3[2], L3(9), L3(10), L3(11)];
    };
    let jelly = 0, faded = 0, rimTris = 0;
    // (the group of each triangle: the number of its surface, for the see-through of each with WebGL 2)
    const sIdx = new Map((D.series || []).map((sr, i) => [sr, Math.min(7, i)]));
    for (const cl of cells) {
      tb.k = sIdx.get(cl.s) || 0;
      // the measured parts of the surfaces: drawn as the liquid, below
      if (cl.inR) { jelly++; continue; }
      if (fadeTo) faded++;
      // (the grid points of a cell cut at an edge as the other grid points: their normals may have been
      // improved since the cell was made, rimModel)
      const vs = cl.poly ? cl.poly.map((p) => (p.k !== undefined ? vtxK(cl.s, p.k) : vtxP(cl.s, p))) : cl.pts.map((k) => vtxK(cl.s, k));
      // a cell near the edge of a surface whose corners all have G, on the same side of the edge: the
      // light from G for each pixel (rimModel)
      if (vs.every((v) => v.G >= 0 && v.sg === vs[0].sg)) {
        for (let m = 1; m + 1 < vs.length; m++) rimTri(cl.s, vs[0], vs[m], vs[m + 1]);
        rimTris += vs.length - 2;
        continue;
      }
      for (let m = 1; m + 1 < vs.length; m++) tb.add(vs[0], vs[m], vs[m + 1]);
    }
    // a solid or the liquid of a tank of "Shapes" (1.12.0, D6): its triangles with the surfaces' (so it is shaded
    // and has shadows as they do); while it grows, as far as it has grown
    const MD = D.model ? Q3.model : null;
    const MX = MD ? { proj, T, U, V, Wz, camN, LKS, lockLitN, RV, nx: (x1 - x0) / (2 * EX), ny: (y1 - y0) / (2 * EY), nz: (z1 - z0) / (2 * EZ) } : null;
    const mGrow = MD && GR && GR.ax === 'mesh' ? Math.max(0, Math.min(1, GR.theta / (2 * Math.PI))) : 1;
    tb.k = 8;
    const mt0 = performance.now(), mMesh = MD ? (MD.tank ? MD.tank.liquid(MD.tank.hShow) : MD.mesh(mGrow)) : null, mTris = MD ? meshToTris(mMesh, tb, MX) : 0, mMs = { tris: performance.now() - mt0 };
    // shadows from the lamp of the highlight (1.11.0): on the floor of the box (while it is at the
    // back, seen from above; its top when it is upside down, NG-153) and of the surfaces on themselves and on each other. Not while "Volume and
    // surface" shows the measured solid, which keeps its own look (the liquid casts no shadow from the
    // lamp, and the shadows of the other surfaces alone looked out of place there); that solid has its
    // own soft shadow on the floor, above. While the graph is turned they are drawn too (1.12.0, BG08: until
    // then they were left out while turning, and came and went with every touch), and the lamp stays on the
    // box: they are those of the drawing before the turn (1.12.0, BG19, LKS above), and in full again,
    // with the lamp at the upper left of the screen, when the finger is lifted.
    const shadows = !vc && shK > 0.004 && shadeOn;
    // (a turn that began without a drawing to keep the shadows of: the lamp's map of this frame, once, from a
    // coarser grid; the lamp's light at the corners looked up again)
    if (LKS && shadows && !LKS.SM && LKS.fresh) {
      LKS.SM = lampMap(tb.f, tb.n, { cx, cy, S, lite: true }, Q3);
      LKS.fresh = false; LKS.id = Q3.lockSeq = (Q3.lockSeq || 0) + 1;
      const F = tb.f, iS = 1 / S;
      for (let v = 0; v < tb.n * 3; v++) {
        const o = v * CV, xc = (F[o] - cx) * iS, yc = (cy - F[o + 1]) * iS, zc = F[o + 2];
        F[o + 11] = lockLitN(RV[0] * xc + RV[3] * yc + RV[6] * zc, RV[1] * xc + RV[4] * yc + RV[7] * zc, RV[2] * xc + RV[5] * yc + RV[8] * zc, [F[o + 3], F[o + 4], F[o + 5]]);
      }
    }
    const tf = performance.now();
    // ((2.3.0, NG-153) a see-through thing: a shadow as strong as it is not see-through; until then the whole one under a surface of 20 %)
    const groups3 = gl3dWanted() && tb.n > 0 ? gl3dGroups(D, MD).groups : null, dim = groups3 && groups3.some((q) => q.see > 0) ? groups3.map((q) => (q.see > 0 ? q.see : 1)) : null;
    const up = wb > 0 ? 1 : -1, floorKey = (l) => [String(l), up, dim ? dim.join() : ''].join('|');
    const floorO = { RV, EX, EY, EZ, cam: { cx, cy, S }, dark, cache: Q3, k: shK, lamp: LKS ? LKS.lamp : null, layer: LKS && LKS.floor && LKS.floor.lampKey === floorKey(LKS.lamp) ? LKS.floor : null, up, dim };
    const floor = shadows ? floorShadow(g, tb, floorO) : null;
    // (the layer of the floor: kept for a turn, BG19)
    if (floor && floor.layer) {
      floor.layer.lampKey = floorKey(LKS ? LKS.lamp : lampInBox(RV));
      if (LKS) LKS.floor = floor.layer;
    }
    const floorLayerNow = floor ? floor.layer : null;
    if (floor) { delete floor.layer; floor.ms = Math.round((performance.now() - tf) * 10) / 10; }
    // (feature/3d-view, the owner's decision of 11-22 20:40: every 3D view with WebGL 2 when it is there (the surfaces of a
    // 3D graph, the solid of ⟳ 3D, the solids and tanks of "Shapes", "Solid from a profile"); the 2D canvas otherwise, or
    // with the test switch "3D with WebGL" off. The lamp kept on the box while turning, as for the 2D canvas, BG19)
    const glWant = gl3dWanted() && tb.n > 0, glOn = glWant && gl3dReady();
    // (the back of the glass of a tank, behind the liquid; with WebGL 2 the container is drawn by the GPU, and only its
    // seams at the back here)
    if (MD && MD.tank) { const t0 = performance.now(); glassPaint(g, MD, MX, 'back', dark, glOn); mMs.back = performance.now() - t0; }
    const meshLines = mesh ? (dark ? [0, 0, 0, 0.38, 0.7] : [20, 30, 50, 0.28, 0.7]) : null;
    let glR = null;
    if (glOn) {
      // the container of a tank as a group of its own (after the floor's shadow, which it does not cast)
      const nGlass = MD && MD.tank ? (tb.k = 9, meshToTris(MD.tank.glass, tb, MX)) : 0;
      const lamp = LKS && shadows ? camN(LKS.lamp[0], LKS.lamp[1], LKS.lamp[2]) : LAMP;
      // (coarser while turning when a drawing is slow: fewer pixels, and fewer layers of the see-through)
      const q = Q3.captureQ || (Q3.turning && (GL3D.lastMs || 0) > 24 ? Math.min(dpr, 1.25) : Math.min(dpr, 3));
      glR = gl3dPaint(g, tb, { W, H, q, cx, cy, S, ZR: Math.hypot(EX, EY, EZ) * 1.3, lamp, dark, mesh: meshLines, groups: groups3 || gl3dGroups(D, MD).groups, shadow: shadows,
        layers: Q3.turning ? 4 : 6, fade: fadeTo ? [fadeTo[0], fadeTo[1], fadeTo[2], VOL_FADE] : null, finish: devFlag('ms3d'), probe: !!c.dataset.shProbe });
      // (the glass out of the triangles again: what follows, as the sizes on a solid, is of the liquid only)
      tb.n -= nGlass;
    }
    if (!glR) gl3dHide();
    if (tb.n > 0) { GL3D.used = glR ? 'gl' : 'canvas'; techBadge3d(c); } // ((2.1.0, feature/tech-status) the list and the corner of the view
    c.dataset.gl = JSON.stringify(glR ? Object.assign({ on: true, renderer: GL3D.renderer }, glR) : { on: false, wanted: glWant, ready: GL3D.state === 1, error: GL3D.error || '' });
    const surf = glR ? { shown: glR.tris, q: glR.q, SM: null, zbuf: null, shadow: null } : surfacePaint(g, tb, { W, H, q: Q3.captureQ || (Q3.turning ? Math.min(dpr, 1) : Math.min(dpr, 3)), dark, mesh: meshLines, fade: fadeTo, cache: Q3, shadow: shadows ? { cx, cy, S, lite: !!Q3.turning, k: shK } : null,
      lock: LKS && shadows ? { L: camN(LKS.lamp[0], LKS.lamp[1], LKS.lamp[2]), map: LKS.SM ? [LKS.SM.MW, LKS.SM.MH] : null } : null });
    // (what the next turn keeps: the lamp's map and the floor's layer of this drawing, with its camera, BG19)
    if (!Q3.turning && shadows && !Q3.captureQ) Q3.lastShade = { D, dark, EX, EY, EZ, RV, SM: surf.SM || null, floor: floorLayerNow, lamp: lampInBox(RV) };
    else if (!Q3.turning && !shadows) Q3.lastShade = null;
    // (what was drawn, for the tests; shadow: the pixels in a shadow and at the soft edge of one, the
    // size of the lamp's map and the time to make it; floor: the cells of the floor's layer in a shadow)
    c.dataset.surf = JSON.stringify({ tris: tb.n, shown: surf.shown, q: surf.q, mesh, rimTris, rimStrips: rimCut.strip, rimFlat: rimCut.flat, rimRS: RS, groups: D.groups || [], oneSolid: !!D.oneSolid, shadow: surf.shadow || null, floor, shk: Math.round(shK * 1000) / 1000, turnMs: Q3.turning ? Math.round(Q3.turnMs || 0) : null, turnL: Q3.turning ? (Q3.turnList || []).map(Math.round) : null, shSlow: !!Q3.shSlow, drawMs: Math.round(Q3.lastDrawMs || 0),
      rims: (D.series || []).reduce((n, s) => n + (s.rim ? Object.keys(s.rim).length : 0), 0),
      // (1.12.0, BG09: for each surface, the grid lines across its edge without an edge point; and the
      // most grid points at which two surfaces have the same value)
      rimMiss: (D.series || []).map((s) => { let m = 0; const z = s.z, nx = D.nx; for (let k = 0; k < z.length; k++) { const a = z[k] === z[k]; if ((k + 1) % nx && a !== (z[k + 1] === z[k + 1]) && !(s.rim && s.rim['h' + k])) m++; if (k + nx < z.length && a !== (z[k + nx] === z[k + nx]) && !(s.rim && s.rim['v' + k])) m++; } return m; }),
      same: D.same || 0, seq: D.seq || 0, rimGaps, cut: GR ? { points: D.series.reduce((n, s) => n + (s.angP ? Object.keys(s.angP).length : 0), 0), dropped: cutLost } : null });
    // the liquid, over what is drawn behind it (fewer pixels while the graph is turned)
    let liquid = null;
    if (vc) liquid = liquidPaint(g, c, { proj, T, U, V, dpr, W, H, RV, S }, lmesh, cells.filter((q) => !q.inR), vc, dark, Q3.turning ? Math.min(dpr, 1) : Math.min(dpr, 2));
    // the color of the solid in the box, and what was drawn (for the tests)
    const lg = Q3.volUI && Q3.volUI.legend;
    if (lg) { lg.hidden = !vc; if (vc) { lg.firstChild.style.background = vc.swatch; lg.firstChild.style.borderColor = vc.line; } }
    // (1.16.0, fix/vol-legend, the owner's note of 11-24 06:22) the legend under the graph has the measured solid too, in its
    // color, while "Volume and surface" is open: its pink (with the colors of the heights) did not match the bar of the heights
    // and looked like a fault
    if (Q3.legend) {
      let vs = Q3.legend.querySelector(':scope > .lg-vol');
      if (vc) {
        if (!vs) { vs = el('span', { class: 'msw lg-vol', text: tr('t.the-solid-whose-volume-is.eaf234', 'The solid whose volume is measured', '体積を測っている立体') }); Q3.legend.append(vs); }
        vs.style.setProperty('--c', vc.css); vs.style.setProperty('--cl', vc.line);
      } else if (vs) vs.remove();
    }
    if (vc) c.dataset.vol = JSON.stringify({ hue: vc.hue, color: vc.css, walls: lmesh.walls, floor: lmesh.floor, tris: lmesh.tris, jelly, liquid: liquid.shown, thick: liquid.thick, odd: liquid.odd, q: liquid.q, faded, shadow: shadowFaces, shadowArea: Number(shadowArea.toFixed(4)), shadowFade: Math.round(volFade * 1000) / 1000 });
    else delete c.dataset.vol;
    // axes on the front edges of the floor and the leftmost vertical edge, with labels (not the numbers and
    // letters for a model of "Shapes": its sizes are written on it)
    const un = -ub, vn = -vb;
    let ze = null;
    for (const [eu, ev] of [[-EX, -EY], [-EX, EY], [EX, -EY], [EX, EY]]) { proj(eu, ev, 0); if (!ze || T[0] < ze.x) ze = { u: eu, v: ev, x: T[0] }; }
    if (!boxOff) {
      g.strokeStyle = axisColor; g.lineWidth = 1.2; g.beginPath();
      line(-EX, vn, wb, EX, vn, wb); line(un, -EY, wb, un, EY, wb); line(ze.u, ze.v, -EZ, ze.u, ze.v, EZ);
      g.stroke();
    }
    g.fillStyle = axisColor; g.font = '11px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const out = (e, d) => e + Math.sign(e) * d; // a little outside the edge of the box
    // (feature/3d-view: the labels stay upright however the graph is turned; an axis seen end-on, as from the
    // front or from above, has none, as they would all fall on one point)
    const onScreen = (a, b) => { proj(a[0], a[1], a[2]); const x = T[0], y = T[1]; proj(b[0], b[1], b[2]); return [T[0] - x, T[1] - y]; };
    const zDir = onScreen([ze.u, ze.v, -EZ], [ze.u, ze.v, EZ]), zLen = Math.hypot(zDir[0], zDir[1]);
    const seen = { x: Math.hypot(...onScreen([-EX, vn, wb], [EX, vn, wb])) > 36, y: Math.hypot(...onScreen([un, -EY, wb], [un, EY, wb])) > 36, z: zLen > 36 };
    // (a label put a little outside its edge in the box; when that is toward the eye, as from the front, it would sit on
    // the edge: then it goes 14 px out from the middle of the picture instead)
    const label = (txt, a, b, d, off) => {
      proj(a[0], a[1], a[2]); const ex = T[0], ey = T[1]; proj(b[0], b[1], b[2]); let x = T[0], y = T[1];
      if (Math.hypot(x - ex, y - ey) < d) { const dx = ex - cx, dy = ey - cy, l = Math.hypot(dx, dy) || 1; x = ex + dx / l * (off || 14); y = ey + dy / l * (off || 14); }
      g.fillText(txt, x, y);
    };
    if (!MD && seen.x) for (const x of gx) label(fmt(x, stx), [U(x), vn, wb], [U(x), out(vn, 0.17), wb], 9);
    if (!MD && seen.y) for (const y of gy) label(fmt(y, sty), [un, V(y), wb], [out(un, 0.17), V(y), wb], 9);
    g.textAlign = 'right';
    if (!MD && seen.z) for (const z of gz) {
      if (Math.abs(Wz(z) - wb) < 0.1) continue;  // at the floor the x or y labels are there
      proj(ze.u, ze.v, Wz(z)); g.fillText(fmt(z, stz), T[0] - 7, T[1]);
    }
    g.font = 'bold 13px system-ui, sans-serif'; g.textAlign = 'center';
    if (!MD) {
      if (seen.x) label('x', [0, vn, wb], [0, out(vn, 0.4), wb], 20, 30);
      if (seen.y) label('y', [un, 0, wb], [out(un, 0.4), 0, wb], 20, 30);
      if (zLen > 12) { proj(ze.u, ze.v, EZ); g.fillText('z', T[0] + zDir[0] / zLen * 14, T[1] + zDir[1] / zLen * 14); }
    }
    // points (the rows of a matrix, the solution of a linear system), in front of the surfaces
    for (const p of Q3.points || []) {
      if (p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) continue;
      // a thin line down to the floor shows where the point is
      const pw = Math.max(-EZ, Math.min(EZ, Wz(p.z)));
      g.strokeStyle = axisColor; g.lineWidth = 1; g.setLineDash([3, 3]);
      g.beginPath(); line(U(p.x), V(p.y), pw, U(p.x), V(p.y), wb); g.stroke();
      g.setLineDash([]);
      proj(U(p.x), V(p.y), wb); g.fillStyle = axisColor; g.fillRect(T[0] - 1.5, T[1] - 1.5, 3, 3);
      proj(U(p.x), V(p.y), pw);
      g.fillStyle = p.label ? '#e11d48' : COLORS[0]; g.strokeStyle = '#fff'; g.lineWidth = 2;
      g.beginPath(); g.arc(T[0], T[1], 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
      if (p.label) { g.fillStyle = axisColor; g.font = '12px system-ui, sans-serif'; g.textAlign = 'left'; g.fillText(p.label, T[0] + 8, T[1] - 8); }
    }
    if (Q3.mark) {
      const pr = Q3.mark.s.proj;
      g.fillStyle = '#e11d48'; g.strokeStyle = '#fff'; g.lineWidth = 2;
      g.beginPath(); g.arc(pr.px[Q3.mark.k], pr.py[Q3.mark.k], 5, 0, Math.PI * 2); g.fill(); g.stroke();
    }
    // (D6) over a solid or a tank of "Shapes": the glass in front, the scale, the amount at the level, the sizes
    if (MD) {
      const cr = c.getBoundingClientRect(), ctl = c.parentElement && c.parentElement.querySelector('.plot-ctl'), kr = ctl ? ctl.getBoundingClientRect() : null;
      const avoid = kr && kr.width ? { x: kr.left - cr.left - 4, y: kr.top - cr.top - 4, w: kr.width + 8, h: kr.height + 8 } : null;
      const t0 = performance.now(), mo = modelOverlay(g, MD, MX, surf.zbuf, { css, dark, W, H, avoid, growing: mGrow < 1 || !!Q3.fill, gl: !!glR });
      mMs.over = performance.now() - t0;
      for (const k in mMs) mMs[k] = Math.round(mMs[k] * 10) / 10;
      mo.ms = mMs;
      c.dataset.model = JSON.stringify(Object.assign({ k: MD.k, tris: mTris, grow: Math.round(mGrow * 1000) / 1000, fill: !!Q3.fill, box: MD.box.map((x) => +x.toPrecision(6)) }, mo, MD.info ? { info: MD.info } : {},
        MD.tank ? { h: MD.tank.hShow, top: MD.tank.top, glass: MD.tank.glass.t.length / 3, liquid: MD.tank.liquid(MD.tank.hShow).t.length / 3 } : {}));
    }
    // (1.12.0, BG08: the time of this drawing, also in data-ms for the tests, and the layer of the last frame
    // fading out over the full drawing)
    Q3.lastDrawMs = performance.now() - t3;
    c.dataset.ms = String(Math.round(Q3.lastDrawMs));
    // (feature/3d-view, test builds: "Show the time of a 3D drawing": how it was drawn and how long it took, at the lower
    // left; while turning, also the frames a second)
    if (devFlag('ms3d')) {
      const now = performance.now(), fps = Q3.turning && Q3.msPrev ? Math.round(1000 / Math.max(1, now - Q3.msPrev)) : 0;
      Q3.msPrev = now;
      const txt = (glR ? 'WebGL 2' + (glR.layers ? ' · ' + (glR.see ? 'see-through' : 'clear') + ' ' + glR.layers : '') + (glR.mat ? ' · ' + glR.mat : '') : 'canvas') + ' · ' + tb.n + ' tris · ' + Math.round(Q3.lastDrawMs) + ' ms' + (glR ? ' (GPU ' + Math.round(glR.ms) + ')' : '') + (fps ? ' · ' + fps + ' fps' : '');
      let mo = Q3.msEl;
      if (!mo) mo = Q3.msEl = el('div', { class: 'plot-ms', 'aria-hidden': 'true' });
      if (c.parentElement && mo.parentElement !== c.parentElement) c.parentElement.appendChild(mo);
      mo.textContent = txt; mo.hidden = false;
      c.dataset.msText = txt;
    } else { delete c.dataset.msText; if (Q3.msEl) Q3.msEl.hidden = true; }
    c.dataset.view = JSON.stringify({ rot: RV.map((x) => Math.round(x * 1e4) / 1e4), pan: PAN.map(Math.round), zoom: Math.round(Q3.zoom * 1000) / 1000, labels: seen });
    if (crossFade) {
      c.dataset.fade = 'in';
      void getComputedStyle(crossFade).opacity;
      crossFade.style.transition = 'opacity 0.2s linear'; crossFade.style.opacity = '0';
      Q3.fadeTimer = setTimeout(() => { crossFade.hidden = true; delete c.dataset.fade; }, 260);
    }
  }
  // tap: the grid point nearest to the finger; among close ones, the one in front
  function buildMeasure3d() {
    const out = el('div', { class: 'area-cross meas-out', 'aria-live': 'polite' }), info = el('div', { class: 'meas-info' });
    const go = tapButton({ class: 'btn', text: tr('t.tap-two-points.338053', 'Tap two points', '2 点をタップ') }, () => { Q3.meas = { pts: [] }; info.textContent = tr('t.tap-point-a-on-a-surface.91e12b', 'Tap point A on a surface', '面の上の点 A をタップ'); out.textContent = ''; draw3d(); measBegin(Q3.canvas, info.textContent); });
    const clr = tapButton({ class: 'btn', text: tr('t.clear.719ea3', 'Clear', '消す') }, () => { Q3.meas = null; info.textContent = ''; out.textContent = ''; draw3d(); });
    const box = el('div', { class: 'area-box' }, el('div', { class: 'calc-btns' }, go, clr), info, out,
      el('div', { class: 'form-hint', text: tr('t.a-point-is-on-the-surface.abba1d', 'A point is on the surface tapped: x and y are made round for the grid, z is worked out exactly. The distance by the engine: = exact, ≈ rounded.', '点はタップした面の上：x と y は格子に合わせて丸め、z は正確に計算します。距離はエンジンで計算します（= は正確、≈ は丸めた値）。') }));
    box.hidden = true;
    const toggle = el('button', { class: 'btn area-toggle', text: tr('t.measure.012db0', 'Measure ▾', '計測 ▾') });
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => { box.hidden = !box.hidden; toggle.classList.toggle('on', !box.hidden); toggle.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden && !Q3.meas) go.click(); if (box.hidden) { Q3.meas = null; draw3d(); } });
    Q3.measUI = { out, info };
    return el('div', { class: 'area-wrap' }, toggle, box);
  }
  async function measTap3d(best) {
    const M = Q3.meas, U = Q3.measUI, D = Q3.data, live = () => Q3.meas === M && Q3.data === D; // ((2.2.1, stage 2) the measure of this graph
    if (M.pts.length >= 2) { M.pts = []; U.out.textContent = ''; }
    const i = best.k % D.nx, j = Math.floor(best.k / D.nx);
    const x = measRound(D.xs[i], D.xs[D.nx - 1] - D.xs[0]), y = measRound(D.ys[j], D.ys[D.ys.length - 1] - D.ys[0]);
    const ez = QalcCore.write.substituted(best.s.expr, { x, y });
    const z = textOr(await askText(ez), '', () => '');
    if (!z || !live()) return;
    M.pts.push({ label: M.pts.length ? 'B' : 'A', x, y, z, k: best.k, s: best.s });
    U.info.textContent = M.pts.map((q) => q.label + ' (' + toDisplay(q.x) + ', ' + toDisplay(q.y) + ', ' + toDisplay(q.z) + ')').join('   ') + (M.pts.length < 2 ? '   ' + tr('t.now-tap-point-b.f42643', 'Now tap point B', '次に点 B をタップ') : '');
    Q3.mark = best; draw3d();
    if (M.pts.length === 2) {
      U.out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
      const rows = await measAnswer(M.pts[0], M.pts[1], true);
      if (!live()) return;
      U.out.textContent = '';
      for (const [name, expr, val] of rows) U.out.append(el('div', { class: 'meas-row' }, el('span', { class: 'meas-n', text: name + ' ' }), el('span', { class: 'meas-v', text: val || '—' }),
        tapButton({ class: 'chip meas-use', text: tr('t.into-the-history.89b3ad', 'Into the history', '履歴へ'), 'aria-label': name + ': ' + tr('t.into-the-history.9f5573', 'into the history', '履歴へ') }, () => { closePanel(); commit(toDisplay(expr)); })));
      measSeen(U.out);
    }
  }
  function pick3d(clientX, clientY) {
    const D = Q3.data;
    if (!D) return;
    const r = Q3.canvas.getBoundingClientRect(), z = QC.ui.drawn(Q3.canvas), mx = (clientX - r.left) / z, my = (clientY - r.top) / z; // num-ok: draw
    // ((2.0.0, item 30) a model that measures on itself: the tap is its own while it measures)
    if (Q3.model && Q3.model.tap && Q3.model.tap(mx, my)) return;
    let best = null;
    for (const s of D.series) {
      const pr = s.proj;
      if (!pr) continue;
      for (let k = 0; k < pr.st.length; k++) {
        if (pr.st[k] !== 1) continue;
        const dx = pr.px[k] - mx, dy = pr.py[k] - my, d2 = dx * dx + dy * dy;
        if (d2 > 400) continue;
        if (!best || pr.pd[k] < best.depth - 0.05 || (Math.abs(pr.pd[k] - best.depth) <= 0.05 && d2 < best.d2)) best = { s, k, d2, depth: pr.pd[k] };
      }
    }
    if (!best) { clearMark3d(); draw3d(); return; }
    if (Q3.meas && Q3.measUI) { measTap3d(best); return; }
    Q3.mark = best;
    const i = best.k % D.nx, j = Math.floor(best.k / D.nx), num = (v) => toDisplay(String(Number(v.toPrecision(10))));
    Q3.tip.textContent = toDisplay(best.s.label || best.s.expr) + tr('t.x.4fcf61', ':  x = ', '：x = ') + num(D.xs[i]) + ', y = ' + num(D.ys[j]) + ', z = ' + num(best.s.z[best.k]);
    Q3.tip.style.display = 'block';
    draw3d();
  }
  // (feature/3d-view) one finger: a drag to the side turns the graph about the z axis of the box, so the floor does
  // not tip (the owner's choice, 11-22 13:17, instead of a ball under the finger); a drag up or down turns it up or
  // down about the screen's horizontal axis, over the top and under the bottom too (until 1.13.0 at most ±86°);
  // 0.01 radian a CSS pixel. Upside down, the turn about z goes the other way, so that the front still follows the
  // finger. Two fingers: pinch to zoom (about the point between them), move them together to shift the picture,
  // twist them to turn it in the screen (after 7° of twist, so that a pinch does not turn it)
  function setup3dGestures(wrap) {
    const pts = new Map(), last = new Map(); // cache-ok: pointers (the fingers on the 3D view)
    let start = null, moved = false, lv = null, two = null;
    const snapshot = () => ({ zoom: Q3.zoom, pts: new Map(Array.from(pts, ([k, p]) => [k, Object.assign({}, p)])) });
    wrap.addEventListener('pointerdown', (e) => {
      if (Q3.viewMenu && !e.target.closest('.view3d-menu') && !e.target.closest('button.views')) closeViewMenu3d();
      if (e.target.closest('button') || !Q3.data) return;  // (a button, or the picture on one)
      Q3.viewAnim = null;  // (a set view on its way: it stays where it is)
      try { wrap.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
      // (D6) a tank of "Shapes": a drag that starts at the level of the liquid moves it (up and down), not the graph
      if (!pts.size && !lv && Q3.model && Q3.model.tank && nearLevel3d(e.clientX, e.clientY) && Q3.levelHit && Q3.levelHit.perH) {
        if (Q3.fill) { Q3.fill = null; Q3.model.tank.hShow = Q3.model.tank.h; }
        lv = { id: e.pointerId, y: e.clientY, h: Q3.model.tank.h, per: Q3.levelHit.perH * QC.ui.drawn(Q3.canvas), at: { x: e.clientX, y: e.clientY } };
        if (Q3.canvas) Q3.canvas.dataset.drag = 'level';
        return;
      }
      // (feature/3d-view) a second finger while the level is moved: the level back where it was, and the two fingers
      // zoom, shift and twist the graph
      if (lv && e.pointerId !== lv.id) {
        const L = lv; lv = null;
        if (Q3.canvas) delete Q3.canvas.dataset.drag;
        setLevel3d(L.h, true);
        pts.set(L.id, Object.assign({}, L.at)); last.set(L.id, Object.assign({}, L.at));
      }
      if (Q3.grow && !Q3.grow.still) { Q3.grow = null; showAngle3d(360); if (Q3.canvas) Q3.canvas.dataset.grow = 'stopped'; draw3d(); } // a touch shows the whole solid at once
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      last.set(e.pointerId, { x: e.clientX, y: e.clientY });
      start = snapshot();
      if (pts.size > 1) { moved = true; two = { twist: 0, twisting: false, shift: [0, 0], shifting: false }; } else moved = false;
    });
    wrap.addEventListener('pointermove', (e) => {
      if (lv && e.pointerId === lv.id) { lv.at = { x: e.clientX, y: e.clientY }; setLevel3d(lv.h + (e.clientY - lv.y) / lv.per, false); return; }
      if (!pts.has(e.pointerId) || !start) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const ids = Array.from(pts.keys());
      const keepLast = () => { for (const id of ids) last.set(id, Object.assign({}, pts.get(id))); };
      if (ids.length === 1) {
        const p0 = start.pts.get(ids[0]), p1 = pts.get(ids[0]);
        if (!p0) return;
        if (!moved && Math.abs(p1.x - p0.x) + Math.abs(p1.y - p0.y) <= 6) return;
        moved = true;
        const q = last.get(ids[0]) || p0, dx = p1.x - q.x, dy = p1.y - q.y, d = Math.hypot(dx, dy);
        keepLast();
        if (!(d > 0)) return;
        let R = Q3.rot;
        // across: about the box's z axis (on the right of R); the other way while upside down (the camera's up has a
        // negative z)
        if (dx) { const a = dx * 0.01 * (R[5] < 0 ? -1 : 1), c = Math.cos(a), s = Math.sin(a); R = rotMul(R, [c, -s, 0, s, c, 0, 0, 0, 1]); }
        // up and down: about the camera's x axis (on the left; the camera's y is up and the screen's down)
        if (dy) R = rotMul(rotAxis(-1, 0, 0, dy * 0.01), R);
        Q3.rot = rotFix(R);
      } else {
        const a0 = last.get(ids[0]), b0 = last.get(ids[1]), a1 = pts.get(ids[0]), b1 = pts.get(ids[1]);
        if (!a0 || !b0) { keepLast(); return; }
        const d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y), d1 = Math.hypot(a1.x - b1.x, a1.y - b1.y);
        keepLast();
        if (d0 < 10 || d1 < 10) return;
        const r = Q3.canvas ? Q3.canvas.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 }, z = Q3.canvas ? QC.ui.drawn(Q3.canvas) : 1;
        const m0 = [((a0.x + b0.x) / 2 - r.left - r.width / 2) / z, ((a0.y + b0.y) / 2 - r.top - r.height / 2) / z];
        const m1 = [((a1.x + b1.x) / 2 - r.left - r.width / 2) / z, ((a1.y + b1.y) / 2 - r.top - r.height / 2) / z];
        const pan = (Q3.pan || [0, 0]).slice();
        // pinch: the point between the fingers stays where it is
        const z1 = Math.max(0.4, Math.min(6, Q3.zoom * d1 / d0)), f = z1 / Q3.zoom;
        Q3.zoom = z1;
        pan[0] = m0[0] * (1 - f) + pan[0] * f; pan[1] = m0[1] * (1 - f) + pan[1] * f;
        // move: the picture follows (after 8 px)
        if (!two) two = { twist: 0, twisting: false, shift: [0, 0], shifting: false };
        const sx = m1[0] - m0[0], sy = m1[1] - m0[1];
        if (two.shifting) { pan[0] += sx; pan[1] += sy; }
        else { two.shift[0] += sx; two.shift[1] += sy; if (Math.hypot(two.shift[0], two.shift[1]) > 8) { two.shifting = true; pan[0] += two.shift[0]; pan[1] += two.shift[1]; } }
        const lim = [Math.max(r.width, 100) * Q3.zoom, Math.max(r.height, 100) * Q3.zoom];
        Q3.pan = [Math.max(-lim[0], Math.min(lim[0], pan[0])), Math.max(-lim[1], Math.min(lim[1], pan[1]))];
        // twist: turned in the screen as the fingers turn (clockwise on the screen is a negative turn about the
        // camera's z in its axes, x right and y up)
        let t = Math.atan2(b1.y - a1.y, b1.x - a1.x) - Math.atan2(b0.y - a0.y, b0.x - a0.x);
        if (t > Math.PI) t -= 2 * Math.PI; else if (t < -Math.PI) t += 2 * Math.PI;
        if (!two.twisting) { two.twist += t; if (Math.abs(two.twist) > 0.12) { two.twisting = true; t = two.twist; } else t = 0; }
        if (t) Q3.rot = rotFix(rotMul(rotAxis(0, 0, 1, -t), Q3.rot));
      }
      clearMark3d();
      // while the graph is turned, the surfaces and the liquid are drawn with fewer pixels; in full
      // when the finger is lifted
      Q3.turning = true;
      requestDraw3d();
    });
    const end = (e) => {
      if (lv && e.pointerId === lv.id) {
        const L = lv; lv = null;
        if (Q3.canvas) delete Q3.canvas.dataset.drag;
        setLevel3d(e.type === 'pointerup' ? L.h + (e.clientY - L.y) / L.per : Q3.model && Q3.model.tank ? Q3.model.tank.h : L.h, true);
        return;
      }
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId); last.delete(e.pointerId);
      if (pts.size < 2) two = null;
      if (!moved && pts.size === 0 && e.type === 'pointerup') pick3d(e.clientX, e.clientY);
      start = pts.size ? snapshot() : null;
      if (!pts.size && Q3.turning) endTurn3d();
    };
    wrap.addEventListener('pointerup', end);
    wrap.addEventListener('pointercancel', end);
  }

