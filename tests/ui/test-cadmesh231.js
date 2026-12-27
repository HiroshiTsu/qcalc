// QCalc 2.3.2 (fix/more-6d-231, CM-1, CM-2): a mesh whose faces have more than three corners (OBJ, PLY). Until then a face was cut into a fan of triangles from its first corner: over a
// notch they lay on each other, and the surface area was too large (the volume was right). The right values here are from formulas.
//   CM01 a beam of an L section (OBJ: the two ends have six corners, one of them turning inward), from every corner as the first one
//   CM02 a star of 40 and one of 100 corners (PLY, as text and as bytes: until then "broken" with more than 64 corners)
//   CM03 a plate with a slot from its edge, corners in a straight line in its ends (closed, no hole); a dart: four corners, one turning inward
//   CM04 controls: a box of six faces of four corners, a hexagon bar, the same in triangles
//   CM05 what the page shows for the L beam: its surface area and its volume
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-cadmesh231.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('CM');
// a prism over the polygon B (counterclockwise), h high: [corners, faces]
const prism = (B, h, turn) => { const n = B.length, r = (l) => l.slice(turn || 0).concat(l.slice(0, turn || 0)); return [B.map((p) => [...p, 0]).concat(B.map((p) => [...p, h])), [r(B.map((_, i) => i).reverse()), r(B.map((_, i) => n + i))].concat(B.map((_, i) => [i, (i + 1) % n, n + (i + 1) % n, n + i]))]; };
const area2 = (B) => Math.abs(B.reduce((s, p, i) => { const q = B[(i + 1) % B.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, around = (B) => B.reduce((s, p, i) => { const q = B[(i + 1) % B.length]; return s + Math.hypot(p[0] - q[0], p[1] - q[1]); }, 0);
const obj = ([V, F]) => V.map((v) => 'v ' + v.join(' ')).concat(F.map((f) => 'f ' + f.map((i) => i + 1).join(' '))).join('\n') + '\n';
const head = (V, F, f) => 'ply\nformat ' + f + ' 1.0\nelement vertex ' + V.length + '\nproperty double x\nproperty double y\nproperty double z\nelement face ' + F.length + '\nproperty list uchar int vertex_indices\nend_header\n';
const plya = ([V, F]) => Buffer.from(head(V, F, 'ascii') + V.map((v) => v.join(' ')).concat(F.map((f) => f.length + ' ' + f.join(' '))).join('\n') + '\n');
const plyb = ([V, F]) => Buffer.concat([Buffer.from(head(V, F, 'binary_little_endian')), Buffer.from(new Float64Array(V.flat()).buffer), ...F.map((f) => Buffer.concat([Buffer.from([f.length]), Buffer.from(new Int32Array(f).buffer)]))]);
const near = (a, b) => Math.abs(a - b) <= 1e-5 * Math.max(1, Math.abs(b));
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { lang: 'en', settings: {} });
    await H.tool('cad'); await sleep(1500);
    const read = (name, buf) => H.page.evaluate(([name, b]) => { const K = window.CADP(); try { const s = K.prep3d(K.read(name, Uint8Array.from(atob(b), (c) => c.charCodeAt(0))), 40000, 12000).stats; return { area: s.area, vol: s.vol, closed: s.closed, degen: s.degen }; } catch (e) { return { err: String(e.code || e) }; } }, [name, Buffer.from(buf).toString('base64')]);
    const right = (r, B, h) => !r.err && r.closed && near(r.vol, area2(B) * h) && near(r.area, 2 * area2(B) + around(B) * h);
    const Lb = [[0, 0], [30, 0], [30, 5], [5, 5], [5, 40], [0, 40]], l = []; for (let k = 0; k < 6; k++) l.push(await read('l.obj', obj(prism(Lb, 12, k))));
    C.check('CM01', 'a beam of an L section', l.every((r) => right(r, Lb, 12)), [l, 2 * area2(Lb) + around(Lb) * 12]);
    const star = (n) => Array.from({ length: n }, (_, i) => { const r = i % 2 ? 9 : 20, t = 2 * Math.PI * i / n; return [r * Math.cos(t), r * Math.sin(t)]; }), s1 = await read('s.ply', plya(prism(star(40), 5))), s2 = await read('s.ply', plyb(prism(star(40), 5))), s3 = await read('s.ply', plyb(prism(star(100), 5))), s4 = await read('s.ply', plya(prism(star(100), 5)));
    C.check('CM02', 'stars of 40 and 100 corners', right(s1, star(40), 5) && right(s2, star(40), 5) && right(s3, star(100), 5) && right(s4, star(100), 5), [s1, s2, s3, s4, 2 * area2(star(40)) + around(star(40)) * 5]);
    const dart = [[0, 0], [10, 4], [0, 8], [3, 4]], q = []; for (let k = 0; k < 4; k++) q.push(await read('q.obj', obj(prism(dart, 2, k))));
    const slot = [[0, 0], [10, 0], [20, 0], [20, 4], [6, 4], [6, 6], [20, 6], [20, 10], [10, 10], [0, 10], [0, 5]], c = await read('c.obj', obj(prism(slot, 3)));
    C.check('CM03', 'a plate with a slot, corners in a straight line; a dart of four corners', right(c, slot, 3) && q.every((r) => right(r, dart, 2)), [c, 2 * area2(slot) + around(slot) * 3, q, 2 * area2(dart) + around(dart) * 2]);
    const box = [[0, 0], [7, 0], [7, 3], [0, 3]], hex = star(12).filter((_, i) => i % 2 === 0), [HV, HF] = prism(hex, 9), k1 = await read('b.obj', obj(prism(box, 2))), k2 = await read('h.ply', plya(prism(hex, 9))), k3 = await read('t.obj', obj([HV, HF.flatMap((f) => f.slice(2).map((x, i) => [f[0], f[i + 1], x]))]));
    C.check('CM04', 'controls: a box, a hexagon bar, the same in triangles', right(k1, box, 2) && right(k2, hex, 9) && right(k3, hex, 9), [k1, k2, k3]);
    await H.page.evaluate((t) => window.QCAD.load('beam.obj', new TextEncoder().encode(t)), obj(prism(Lb, 12)));
    await H.page.waitForFunction(() => /beam/.test((document.querySelector('.panel.open .cad-name') || {}).textContent || ''), null, { timeout: 30000 }); await sleep(1200);
    const t = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' ')), S = 2 * area2(Lb) + around(Lb) * 12;
    C.check('CM05', 'the page says ' + S + ' mm² and ' + area2(Lb) * 12 + ' mm³', t.includes('Surface area ≈ 2330 mm²') && t.includes('Volume ≈ 3900 mm³') && S === 2330 && area2(Lb) * 12 === 3900, t.slice(0, 700));
  } catch (e) { C.check('CM..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('CM--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
