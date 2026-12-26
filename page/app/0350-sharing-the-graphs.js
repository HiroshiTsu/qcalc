  // ------------------------------------------ sharing the graphs (1.12.0, D4)
  // A share button (↗) on the 2D and the 3D graph: an image of the graph (PNG) with the functions under
  // it, handed to the system's share sheet (QalcNative.shareImage; in a browser it is downloaded).
  // Free: at most 800 pixels wide, with a small "QCalc" in the corner; QCalc Pro: the full resolution of
  // the graph and no mark, and on the 3D graph also a short moving picture (GIF): the solid turning into
  // being when it is a solid of revolution, else the graph turning around once; at most 480 pixels wide,
  // 3 seconds and 2 MB, made here (gifEncode, no library).
  const shareApi = () => (window.QalcNative && QalcNative.shareImage ? QalcNative : window.QalcDev && QalcDev.shareImage ? QalcDev : null);
  const SHARE_FREE_W = 800, GIF_W = 480, GIF_FRAMES = 24, GIF_DELAY = 12, GIF_MAX = 2 * 1024 * 1024;
  // the words of a legend: the functions, as shown under the graph
  const legendWords = (lg) => (lg ? Array.from(lg.children).map((s) => Array.from(s.childNodes).map((n) => n.textContent.trim()).filter(Boolean).join(' – ')).filter(Boolean).join('   ') : '');
  // the image of a canvas with a band under it for the words and the mark: a data URL. full: at full resolution (QCalc Pro), else at
  // most SHARE_FREE_W pixels wide; ((1.22.0, 4) the mark by the setting "share_mark", for everyone (until 1.21: without QCalc Pro))
  const shareMark = () => S.share_mark !== false;
  const shareFull = () => hasPro() || PRO_GATES.share_pro !== 'pro';
  function graphPng(canvas, words, full) {
    const mk = shareMark();
    const css = canvas.clientWidth || canvas.width, k = full ? 1 : Math.min(1, SHARE_FREE_W / canvas.width);
    const W = Math.round(canvas.width * k), H = Math.round(canvas.height * k), s = W / css, band = words || mk ? Math.round(30 * s) : 0;
    const c = el('canvas'); c.width = W; c.height = H + band;
    const g = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    g.fillStyle = cs.getPropertyValue('--plot-bg').trim() || '#fff'; g.fillRect(0, 0, W, H + band);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    // (feature/3d-view: a solid drawn with WebGL 2 is a layer over the canvas: drawn once into the canvas for the picture)
    const glLayer = canvas === Q3.canvas && GL3D.cv && !GL3D.cv.hidden;
    if (glLayer) { Q3.composite = true; try { draw3d(); } finally { Q3.composite = false; } }
    g.drawImage(canvas, 0, 0, W, H);
    if (glLayer) requestDraw3d();
    if (band) {
      g.fillStyle = cs.getPropertyValue('--surface').trim() || '#f4f6fa'; g.fillRect(0, H, W, band);
      g.textBaseline = 'middle'; g.font = Math.round(13 * s) + 'px system-ui, sans-serif';
      g.fillStyle = cs.getPropertyValue('--text').trim() || '#111';
      const mark = mk ? Math.round(56 * s) : 0;
      let t = words || '';
      while (t && g.measureText(t).width > W - mark - 16 * s) t = t.slice(0, -2) + '…';
      g.textAlign = 'left'; g.fillText(t, 8 * s, H + band / 2);
      if (mk) drawMark(g, W - 8 * s, H + band / 2, s);
    }
    return c.toDataURL('image/png');
  }
  // the mark: "QCalc", small and light, its right end at x (no address, no link)
  function drawMark(g, x, y, s) {
    g.save(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.font = '600 ' + Math.round(12 * s) + 'px system-ui, sans-serif'; g.globalAlpha = 0.6;
    g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#111';
    g.fillText('QCalc', x, y); g.restore();
  }
  // ((1.22.0, 4) pictures of a table and of an answer: drawn on a canvas in the colors of the screen, the mark at the bottom right)
  // lines of text broken to a width (at spaces, or anywhere in a long word)
  function wrapText(g, t, w) {
    const out = [];
    for (const para of String(t).split('\n')) {
      let line = '';
      for (const word of para.split(/(\s+)/)) {
        if (g.measureText(line + word).width <= w || !line.trim()) { line += word; while (g.measureText(line).width > w && line.length > 1) { let k = line.length - 1; while (k > 1 && g.measureText(line.slice(0, k)).width > w) k--; out.push(line.slice(0, k)); line = line.slice(k); } }
        else { out.push(line.trimEnd()); line = word.trimStart(); }
      }
      out.push(line.trimEnd());
    }
    return out;
  }
  function cardCanvas(cssW, cssH, full) {
    const s = full ? 2 : Math.min(2, SHARE_FREE_W / cssW);
    const c = el('canvas'); c.width = Math.round(cssW * s); c.height = Math.round(cssH * s);
    const g = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    g.scale(s, s);
    g.fillStyle = cs.getPropertyValue('--surface').trim() || '#fff'; g.fillRect(0, 0, cssW, cssH);
    return { c, g, cs, s };
  }
  // an answer: the expression (muted), then its lines (= …, ≈ …)
  function answerPng(h) {
    const full = shareFull(), mk = shareMark(), W = 560, pad = 22;
    const probe = el('canvas').getContext('2d');
    probe.font = '17px system-ui, sans-serif';
    const ex = wrapText(probe, groupText(prettyExpr(toDisplay(h.expr)), true), W - 2 * pad);
    probe.font = '600 24px system-ui, sans-serif';
    const res = [].concat(...resultLines(displayResult(h, true)).map((l) => wrapText(probe, l, W - 2 * pad)));
    const H = pad + ex.length * 24 + 10 + res.length * 32 + (mk ? 34 : pad);
    const { c, g, cs } = cardCanvas(W, H, full);
    g.textBaseline = 'top'; g.textAlign = 'left';
    let y = pad;
    g.fillStyle = cs.getPropertyValue('--muted').trim() || '#666'; g.font = '17px system-ui, sans-serif';
    for (const l of ex) { g.fillText(l, pad, y); y += 24; }
    y += 10;
    g.fillStyle = cs.getPropertyValue('--text').trim() || '#111'; g.font = '600 24px system-ui, sans-serif';
    for (const l of res) { g.fillText(l, pad, y); y += 32; }
    if (mk) drawMark(g, W - 12, H - 16, 1);
    return c.toDataURL('image/png');
  }
  // a table: its title, its heading and its rows (at most VT_MAX + 1 rows are drawn; a cell too wide ends with …)
  function tablePng(title, head, rows) {
    const full = shareFull(), mk = shareMark(), pad = 16, rh = 26, maxCol = 360;
    const probe = el('canvas').getContext('2d');
    probe.font = '15px system-ui, sans-serif';
    const cut = (t) => { t = String(t); while (t.length > 1 && probe.measureText(t).width > maxCol) t = t.slice(0, -2) + '…'; return t; };
    const body = rows.slice(0, 400).map((r) => r.map(cut)), hd = head.map(cut);
    const widths = hd.map((h, j) => Math.max(probe.measureText(h).width, ...body.map((r) => probe.measureText(r[j] || '').width)) + 20);
    probe.font = '600 16px system-ui, sans-serif';
    const W = Math.max(280, Math.min(1200, Math.max(widths.reduce((a, b) => a + b, 0) + 2 * pad, probe.measureText(title).width + 2 * pad)));
    const H = pad + 28 + rh * (body.length + 1) + (mk ? 34 : pad);
    const { c, g, cs } = cardCanvas(W, H, full);
    const txt = cs.getPropertyValue('--text').trim() || '#111', line = cs.getPropertyValue('--line').trim() || '#ddd', alt = cs.getPropertyValue('--surface-2').trim() || '#f3f4f6';
    g.textBaseline = 'middle';
    g.fillStyle = txt; g.font = '600 16px system-ui, sans-serif'; g.textAlign = 'left'; g.fillText(title, pad, pad + 12);
    let y = pad + 28;
    g.fillStyle = alt; g.fillRect(pad, y, W - 2 * pad, rh);
    const cells = (r, bold) => { let x = pad; g.font = (bold ? '600 ' : '') + '15px system-ui, sans-serif'; g.fillStyle = txt; g.textAlign = 'right'; r.forEach((t, j) => { x += widths[j]; g.fillText(t, x - 10, y + rh / 2); }); };
    cells(hd, true); y += rh;
    for (const r of body) { g.strokeStyle = line; g.lineWidth = 1; g.beginPath(); g.moveTo(pad, y + 0.5); g.lineTo(W - pad, y + 0.5); g.stroke(); cells(r, false); y += rh; }
    if (mk) drawMark(g, W - 12, H - 16, 1);
    return c.toDataURL('image/png');
  }
  // hands an image (a data URL) to the share sheet, or downloads it in a browser (file: the name there, QCalc-graph by default)
  function shareData(dataUrl, mime, text, file) {
    const api = shareApi(), b64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
    if (api) { api.shareImage(b64, mime, text); return; }
    const a = el('a', { href: dataUrl, download: (file || 'QCalc-graph') + '.' + (mime === 'image/gif' ? 'gif' : 'png') });
    document.body.append(a); a.click(); a.remove();
  }
  function shareGraph2d() {
    const words = legendWords(P.legend);
    shareData(withoutRoom(() => graphPng(P.canvas, words, shareFull())), 'image/png', words ? words + ' — QCalc' : 'QCalc');
  }
  async function shareGraph3d() {
    if (!Q3.data) return;
    const words = legendWords(Q3.legend), text = words ? words + ' — QCalc' : 'QCalc';
    const locked = PRO_GATES.share_pro === 'pro' && !hasPro();
    if (sheetResolve) closeSheet(null);
    const sh = $('#sheet');
    sh.textContent = '';
    sh.append(el('div', { class: 'stitle', text: tr('t.share-the-graph.13c8af', 'Share the graph', 'グラフを共有') }),
      el('button', { text: tr('t.picture-png.473b31', 'Picture (PNG)', '画像（PNG）'), onclick: () => closeSheet('png') }),
      el('button', { text: tr('t.moving-picture-gif.c9d165', 'Moving picture (GIF)', '動く画像（GIF）') + (locked ? '  ⭐ Pro' : ''), onclick: () => closeSheet('gif') }),
      el('div', { class: 'pro-sheet-note', text: Q3.revInfo ? tr('t.the-gif-shows-the-solid.9d35fc', 'The GIF shows the solid turning into being (3 seconds).', 'GIF は、立体ができていく様子です（3 秒）。') : tr('t.the-gif-shows-the-graph.7728e7', 'The GIF shows the graph turning around once (3 seconds).', 'GIF は、グラフが 1 回転する様子です（3 秒）。') }),
      el('button', { text: tr('t.not-now.e45714', 'Not now', 'あとで'), onclick: () => closeSheet(null) }));
    const k = await new Promise((resolve) => { sheetResolve = resolve; $('#scrim').classList.add('show', 'over-panels'); sh.classList.add('open'); sh.inert = false; });
    if (k === 'png') shareData(graphPng(Q3.canvas, words, shareFull()), 'image/png', text);
    else if (k === 'gif') { if (!proGate('share_pro')) return; const g = await gif3d(); if (g) shareData(g, 'image/gif', text); }
  }
  // The moving picture of the 3D graph: GIF_FRAMES frames drawn one after another (the angle of the solid
  // turning into being, or the turn of the graph), each scaled to at most GIF_W pixels wide; made smaller
  // when the file would be over 2 MB. A data URL, or null.
  async function gif3d() { // await-ok(1): the 3D view is held for the capture and given back at its end
    const c = Q3.canvas;
    if (!c || !Q3.data || Q3.gifBusy) return null;
    Q3.gifBusy = true;
    toast(tr('t.making-the-moving-picture.07ed71', 'Making the moving picture…', '動く画像を作っています…'), 2500);
    const keep = { rot: Q3.rot, grow: Q3.grow, gv: c.dataset.grow };
    try {
      let w = Math.min(GIF_W, c.width), out = null;
      const frames = [];
      for (let f = 0; f < GIF_FRAMES; f++) {
        if (Q3.revInfo) { const th = 2 * Math.PI * (f + 1) / GIF_FRAMES; Q3.grow = f === GIF_FRAMES - 1 ? null : { ax: Q3.revInfo, theta: th, still: true }; }
        else { const th = 2 * Math.PI * f / GIF_FRAMES, cs = Math.cos(th), sn = Math.sin(th); Q3.rot = rotMul(keep.rot, [cs, -sn, 0, sn, cs, 0, 0, 0, 1]); }
        Q3.captureQ = 1.5;
        draw3d();
        frames.push(await new Promise((r) => requestAnimationFrame(() => { const q = el('canvas'); q.width = c.width; q.height = c.height; q.getContext('2d').drawImage(c, 0, 0); r(q); })));
      }
      for (; w >= 160 && !out; w = Math.round(w * 0.75)) {
        const h = Math.round(c.height * w / c.width), small = el('canvas'); small.width = w; small.height = h;
        const g = small.getContext('2d'), data = [];
        for (const q of frames) { g.drawImage(q, 0, 0, w, h); data.push(g.getImageData(0, 0, w, h).data); }
        const bytes = gifEncode(data, w, h, GIF_DELAY);
        if (bytes.length <= GIF_MAX) {
          let bin = '';
          for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
          out = 'data:image/gif;base64,' + btoa(bin);
          c.dataset.gif = JSON.stringify({ w, h, frames: data.length, bytes: bytes.length });
        }
      }
      return out;
    } finally {
      Q3.captureQ = null; Q3.rot = keep.rot; Q3.grow = keep.grow; if (keep.gv !== undefined) c.dataset.grow = keep.gv;
      Q3.gifBusy = false;
      draw3d();
    }
  }
  // A GIF89a of frames (RGBA data of w × h), looping, each shown delay hundredths of a second: one palette
  // of 256 colors for all the frames (median cut of the colors of the frames), every frame in full,
  // compressed with LZW. Returns the bytes (Uint8Array).
  function gifEncode(frames, w, h, delay) {
    // the palette: the colors of the frames (about 50 000 of their pixels) cut in two along their widest channel, at
    // the median, until there are 256 boxes; each box's mean is a color
    const sample = [], step = 4 * Math.max(1, Math.ceil(frames.length * w * h / 50000));
    for (const d of frames) for (let i = 0; i < d.length; i += step) sample.push(d[i] | (d[i + 1] << 8) | (d[i + 2] << 16));
    let boxes = [sample];
    while (boxes.length < 256) {
      let bi = -1, bw = 0, ch = 0;
      boxes.forEach((b, n) => {
        if (b.length < 2) return;
        for (let q = 0; q < 3; q++) { let lo = 255, hi = 0; for (const v of b) { const x = (v >> (8 * q)) & 255; if (x < lo) lo = x; if (x > hi) hi = x; } if (hi - lo > bw) { bw = hi - lo; bi = n; ch = q; } }
      });
      if (bi < 0 || bw === 0) break;
      const b = boxes[bi].sort((p, q) => ((p >> (8 * ch)) & 255) - ((q >> (8 * ch)) & 255)), m = b.length >> 1;
      boxes.splice(bi, 1, b.slice(0, m), b.slice(m));
    }
    const pal = boxes.filter((b) => b.length).map((b) => { let r = 0, g = 0, bl = 0; for (const v of b) { r += v & 255; g += (v >> 8) & 255; bl += (v >> 16) & 255; } return [Math.round(r / b.length), Math.round(g / b.length), Math.round(bl / b.length)]; });
    while (pal.length < 256) pal.push([0, 0, 0]);
    const cache = new Map(), near = (r, g, b) => {
      const key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
      let k = cache.get(key);
      if (k === undefined) { let bd = Infinity; for (let i = 0; i < 256; i++) { const p = pal[i], d = (p[0] - r) ** 2 + (p[1] - g) ** 2 + (p[2] - b) ** 2; if (d < bd) { bd = d; k = i; } } cache.set(key, k); }
      return k;
    };
    const out = [];
    const u16 = (v) => out.push(v & 255, (v >> 8) & 255);
    for (const ch of 'GIF89a') out.push(ch.charCodeAt(0));
    u16(w); u16(h); out.push(0xf7, 0, 0);
    for (const p of pal) out.push(p[0], p[1], p[2]);
    out.push(0x21, 0xff, 0x0b); for (const ch of 'NETSCAPE2.0') out.push(ch.charCodeAt(0)); out.push(3, 1, 0, 0, 0);
    for (const d of frames) {
      out.push(0x21, 0xf9, 4, 4); u16(delay); out.push(0, 0);
      out.push(0x2c); u16(0); u16(0); u16(w); u16(h); out.push(0);
      const idx = new Uint8Array(w * h);
      for (let i = 0, j = 0; i < idx.length; i++, j += 4) idx[i] = near(d[j], d[j + 1], d[j + 2]);
      const lz = gifLzw(idx, 8);
      out.push(8);
      for (let i = 0; i < lz.length; i += 255) { const n = Math.min(255, lz.length - i); out.push(n); for (let q = 0; q < n; q++) out.push(lz[i + q]); }
      out.push(0);
    }
    out.push(0x3b);
    return Uint8Array.from(out);
  }
  // LZW for GIF (as in the GIF89a specification; the same steps as omggif's encoder)
  function gifLzw(idx, min) {
    const clear = 1 << min, eoi = clear + 1, out = [];
    let size = min + 1, next = eoi + 1, cur = 0, shift = 0, table = new Map();
    const emit = (c) => { cur |= c << shift; shift += size; while (shift >= 8) { out.push(cur & 255); cur >>>= 8; shift -= 8; } };
    emit(clear);
    let pre = idx[0];
    for (let i = 1; i < idx.length; i++) {
      const k = idx[i], key = (pre << 8) | k, c = table.get(key);
      if (c !== undefined) { pre = c; continue; }
      emit(pre);
      if (next === 4096) { emit(clear); next = eoi + 1; size = min + 1; table = new Map(); }
      else { if (next >= (1 << size)) size++; table.set(key, next++); }
      pre = k;
    }
    emit(pre); emit(eoi);
    if (shift > 0) out.push(cur & 255);
    return out;
  }
