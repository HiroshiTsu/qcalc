// QCalc 2.0.0 (group 3, item 26): graphics and games; the answers worked out again in the test
//   GX01 2D transforms: T 2 1 then R 90 moves the square to (−1, 2), (−1, 4), (−2, 4), (−2, 2) (the matrices multiplied here); the other
//        order gives another answer; R 30 about (1, 1) of (3, 1) = (√3 + 1, 2) exact; S 2 0.5 then F y=x: det −1, mirrored; the engine checked
//   GX02 3D transforms: Rz 90 then T 0 0 1; Rx 90 of (0, 1, 0) = (0, 0, 1) (the right-hand rule); R 120 about (1, 1, 1) turns x → y → z;
//        R 45 about (0, 0, 1) = (√2/2, √2/2, 0); each against the formula of Rodrigues worked out here
//   GX03 vectors: (1, 2, 3)·(4, 5, 6) = 32, |a| = √14, θ = 12.9332°, a × b = (−3, 6, −3), area 3√6; 2D perpendicular; left or right by
//        the sign of the 2D cross product; parallel
//   GX04 point and line: P (4, 5), A (0, 1), B (6, 4): d = 4√5/5, H (4.8, 3.4); 3x + 4y − 12 = 0 and P (1, 2): 0.2; the segment: t = 1.7,
//        B nearest at √17; 3D: √38/2; y = 2x + 1 read
//   GX05 lerp: numbers; colours (#BF0040 at 0.25) worked out here; smoothstep 15.625 and 84.375; inverse lerp 0.7; a colour with a number refused
//   GX06 Bézier: B(0.5) of the cubic = (2.5, 2.25) and the length 7.190 625 (Simpson here); de Casteljau levels; the bounding box; a control
//        point dragged with a finger changes the points and the answer (worked out again here); the arrow keys move a point
//   GX07 quaternions: 90° about z: q = (√2/2, 0, 0, √2/2), v′ = (0, 1, 0); 120° about (1, 1, 1): q = (0.5, 0.5, 0.5, 0.5); two rotations:
//        v″ = (0, 0, 1), one rotation of 120° about (1, −1, 1)/√3; 60° about y of (0, 0, 2) = (√3, 0, 1); against q v q* worked out here
//   GX08 linking: a row of the points lights its point in the drawing; the answer lights the dot product row
//   GX09 Keep in the history: the vectors line
//   GX10 German at 360 px, dark, text 200 %: every mode with its first example, no diagram text cut, nothing wider; no page errors
// Usage: node test-gfx200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '').replace(/−/g, '-');
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9) * Math.max(1, Math.abs(b));
const nums = (t) => (sp(t).replace(/^≈/, '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
// the numbers of the first (…) after the last ≈ (or of the first (…) when there is no ≈)
const vecNear = (t, v, tol) => { const s0 = String(t), m = /\(([^()]*)\)/.exec(s0.includes('≈') ? s0.slice(s0.lastIndexOf('≈')) : s0); const n = m ? nums(m[1]) : []; return n.length === v.length && n.every((x, i) => near(x, v[i], tol || 1e-5)); };
// matrices and quaternions worked out here
const mm = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((t, x, k) => t + x * B[k][j], 0)));
const rad = (d) => d * Math.PI / 180;
const T2 = (x, y) => [[1, 0, x], [0, 1, y], [0, 0, 1]], R2 = (d) => [[Math.cos(rad(d)), -Math.sin(rad(d)), 0], [Math.sin(rad(d)), Math.cos(rad(d)), 0], [0, 0, 1]];
const ap = (M, p) => mm(M, p.concat([1]).map((x) => [x])).map((r) => r[0]).slice(0, p.length);
const rod = (u0, d, v) => { const L = Math.hypot(...u0), u = u0.map((x) => x / L), c = Math.cos(rad(d)), s = Math.sin(rad(d)), uv = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], ux = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return v.map((x, i) => x * c + ux[i] * s + u[i] * uv * (1 - c)); };
const qm = (p, q) => [p[0] * q[0] - p[1] * q[1] - p[2] * q[2] - p[3] * q[3], p[0] * q[1] + p[1] * q[0] + p[2] * q[3] - p[3] * q[2], p[0] * q[2] - p[1] * q[3] + p[2] * q[0] + p[3] * q[1], p[0] * q[3] + p[1] * q[2] - p[2] * q[1] + p[3] * q[0]];
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900 });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const form = 'Array.from(document.querySelectorAll(".panel.open")).pop().querySelector(".it-form:not([hidden])")';
  const lit = () => ev((form) => Array.from(eval(form).querySelectorAll('.lk-on')).map((x) => x.tagName.toLowerCase() + ':' + x.dataset.lk), form);
  const clickLk = (k, where) => ev(([k, where, form]) => { const x = eval(form).querySelector((where || '') + '[data-lk="' + k + '"]'); x.scrollIntoView({ block: 'center' }); x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, [k, where || '', form]);
  const field = (k) => ev(([k, form]) => eval(form).querySelector('.it-in[data-k="' + k + '"]').value, [k, form]);
  const row = (st, k) => (st.rows.find((r) => r[0] === k) || [])[1] || '';
  await H.openTool('gfx');
  // GX01 2D
  await H.mode('xf2');
  const sq = [[0, 0], [2, 0], [2, 1], [0, 1]];
  const x1 = await H.set({ ops: 'T 2 1\nR 90', p: '0 0\n2 0\n2 1\n0 1' });
  const M1 = mm(R2(90), T2(2, 1)), w1 = sq.map((p) => ap(M1, p));
  const x1rows = x1.rows.slice(1).every((r, i) => near(Number(sp(r[3])), w1[i][0]) && near(Number(sp(r[4])), w1[i][1]));
  const x2 = await H.set({ ops: 'R 90\nT 2 1' });
  const x3 = await H.set({ ops: 'R 30 1 1', p: '3 1' });
  const w3 = ap(mm(mm(T2(1, 1), R2(30)), T2(-1, -1)), [3, 1]);
  const x4 = await H.set({ ops: 'S 2 0.5\nF y=x', p: '1 0\n3 0\n3 2' });
  check('GX01', '2D: T 2 1 then R 90 → (−1, 2) (−1, 4) (−2, 4) (−2, 2), the other order (2, 1) first; R 30 about (1, 1) of (3, 1) = (√3 + 1, 2); S then F y=x: det −1, mirrored; engine',
    x1rows && sp(x1.ans).startsWith('4points:P1′=(-1,2)') && /Checked by the engine/.test(x1.notes[0]) && x1.steps.some((s) => sp(s) === 'x′=-y-1,y′=x+2') &&
    sp(x2.ans).startsWith('4points:P1′=(2,1)') && near(w3[0], Math.sqrt(3) + 1) && sp(x3.ans) === 'P1′=(√3+1,2)≈(2.73205,2)' &&
    /det = −1/.test(x4.notes[0]) && /mirrored/.test(x4.notes[0]) && sp(x4.ans).startsWith('3points:P1′=(0,2)'), [x1.ans, x1.rows, x1.steps, x2.ans, x3.ans, x4.notes, x4.ans]);
  // GX02 3D
  await H.mode('xf3');
  const y1 = await H.set({ ops: 'Rz 90\nT 0 0 1', p: '1 0 0\n0 1 0\n0 0 1' });
  const want1 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((p) => rod([0, 0, 1], 90, p).map((x, i) => x + (i === 2 ? 1 : 0)));
  const y1ok = y1.rows.slice(1).every((r, i) => [4, 5, 6].every((c, j) => near(Number(sp(r[c])) || 0, want1[i][j], 1e-9) || (Math.abs(want1[i][j]) < 1e-12 && sp(r[c]) === '0')));
  const y2 = await H.set({ ops: 'Rx 90', p: '0 1 0' });
  const y3 = await H.set({ ops: 'R 120 1 1 1', p: '1 0 0\n0 1 0\n0 0 1' });
  const y4 = await H.set({ ops: 'R 45 0 0 1', p: '1 0 0' });
  const r2 = rod([1, 0, 0], 90, [0, 1, 0]), r3 = rod([1, 1, 1], 120, [1, 0, 0]), r4 = rod([0, 0, 1], 45, [1, 0, 0]);
  check('GX02', '3D: Rz 90 then T 0 0 1; Rx 90 of (0, 1, 0) = (0, 0, 1); R 120 about (1, 1, 1): x → y; R 45 about z = (√2/2, √2/2, 0); against Rodrigues here',
    y1ok && sp(y1.ans).startsWith('3points:P1′=(0,1,1)') && vecNear(y2.ans, r2) && sp(y2.ans) === 'P1′=(0,0,1)' && vecNear(y3.ans, r3) && sp(y3.ans).startsWith('3points:P1′=(0,1,0)') &&
    sp(y4.ans) === 'P1′=(√2/2,√2/2,0)≈(0.707107,0.707107,0)' && vecNear(y4.ans, r4) && y4.notes.some((n) => /Checked by the engine/.test(n)), [y1.ans, y1.rows, y2.ans, y3.ans, y4.ans]);
  // GX03 vectors
  await H.mode('vec');
  const v1 = await H.set({ a: '1 2 3', b: '4 5 6' });
  const th = Math.acos(32 / Math.sqrt(14 * 77)) * 180 / Math.PI;
  const v2 = await H.set({ a: '2 1', b: '-1 2' });
  const v3 = await H.set({ a: '3 1', b: '1 2' });
  const v3b = await H.set({ a: '1 2', b: '3 1' });
  const v4 = await H.set({ a: '1 2 3', b: '2 4 6' });
  check('GX03', 'vectors: a·b = 32, |a| = √14, θ = ' + th.toFixed(4) + '°, a × b = (−3, 6, −3), area 3√6; 2D perpendicular; left (+5) and right (−5); parallel',
    sp(v1.ans) === 'a·b=32,θ≈' + th.toFixed(4) + '°' && sp(row(v1, '|a|')) === '√14≈3.74166' && sp(row(v1, 'a × b')) === '(-3,6,-3)' && sp(row(v1, 'Parallelogram area |a × b|')) === '3√6≈7.34847' && sp(row(v1, 'cos θ')) === '16√22/77≈0.974632' && /Checked by the engine/.test(v1.notes[0]) &&
    /perpendicular/.test(v2.sub || v2.ans + (await H.state()).ans) && sp(row(v2, 'Angle θ')) === '90°' && v3.steps.some((s) => /= 5 → b is to the left of a/.test(s)) && v3b.steps.some((s) => /= −5 → b is to the right of a/.test(s)) &&
    sp(row(v3, 'Angle θ')) === '45°' && sp(row(v4, 'a × b')) === '(0,0,0)' && sp(row(v4, 'Angle θ')) === '0°', [v1.ans, v1.rows, v2.ans, v2.rows, v3.steps, v3b.steps, v4.rows]);
  // GX04 point and line
  await H.mode('pl');
  const p1 = await H.set({ p: '4 5', a: '0 1', b: '6 4', eq: '' });
  const p2 = await H.set({ p: '1 2', a: '', b: '', eq: '3x + 4y - 12 = 0' });
  const p3 = await H.set({ p: '8 1', a: '0 0', b: '4 2', eq: '' });
  const p4 = await H.set({ p: '1 2 3', a: '0 0 0', b: '1 1 0', eq: '' });
  const p5 = await H.set({ p: '0 0', a: '', b: '', eq: 'y = 2x + 1' });
  check('GX04', 'point and line: d = 4√5/5 = ' + (4 / Math.sqrt(5)).toFixed(5) + ', H (4.8, 3.4); 3x + 4y − 12 = 0: 0.2; segment t = 1.7, B at √17; 3D √38/2; y = 2x + 1: √5/5',
    sp(p1.ans).startsWith('d=4√5/5≈1.78885(H(4.8,3.4)') && sp(row(p1, 'Foot of the perpendicular H')) === '(4.8,3.4)' && /Checked by the engine/.test(p1.notes[0]) && sp(p2.ans).startsWith('d=0.2(H(1.12,2.16)') && sp(row(p2, 'The line')) === '3x+4y-12=0' &&
    sp(row(p3, 't')) === '1.7' && sp(row(p3, 'Nearest point of the segment')) === '(4,2)' && near(Number(sp(row(p3, 'Distance to the segment AB')).replace('≈', '')), Math.sqrt(17), 1e-5) &&
    sp(p4.ans).startsWith('d=√38/2≈3.08221') && near(Math.sqrt(38) / 2, 3.082207, 1e-6) && sp(p5.ans).startsWith('d=√5/5≈0.447214'), [p1.ans, p1.rows, p2.ans, p3.rows, p4.ans, p5.ans]);
  // GX05 lerp
  await H.mode('lerp');
  const l1 = await H.set({ a: '10', b: '20', t: '0 0.25 0.5 0.75 1', v: '' });
  const l2 = await H.set({ a: '#FF0000', b: '#0000FF' });
  const mix = (t) => '#' + [[255, 0], [0, 0], [0, 255]].map(([a, b]) => Math.round(a + (b - a) * t).toString(16).padStart(2, '0')).join('').toUpperCase();
  const l3 = await H.set({ a: '0', b: '100', ease: 'smooth' });
  const l4 = await H.set({ a: '10', b: '20', t: '0.5', ease: 'lin', v: '17' });
  const l5 = await H.set({ a: '#FF0000', b: '5', v: '' });
  check('GX05', 'lerp: 10 → 20 by quarters; colours ' + [0, 0.25, 0.5, 0.75, 1].map(mix).join(' ') + '; smoothstep 15.625, 84.375; inverse 0.7; a colour and a number refused',
    sp(l1.ans) === '10,12.5,15,17.5,20' && l2.rows.slice(1).every((r, i) => r[1] === mix(i / 4)) && sp(l3.ans) === '0,15.625,50,84.375,100' && near(100 * (3 * 0.0625 - 2 * 0.015625), 15.625) &&
    sp(l4.ans) === 't=0.7forv=17' && /two numbers, two points or two colors/.test(l5.msg + l5.err), [l1.ans, l2.rows, l3.ans, l4.ans, l5.msg, l5.err]);
  // GX06 Bézier, and a control point dragged
  // ((2.2.1) waited for: the answer worked out again (it asks the engine), not a fixed 1.2 s: under qemu the answer of before was read,
  // and GX06 and GX10 failed there while they passed with the engine of a PC)
  const until = async (f, ms) => { for (let t = 0; t < (ms || 20000); t += 200) { if (await f()) return true; await sleep(200); } return false; };
  await H.mode('bez');
  const bern = (P, t) => { const n = P.length - 1, bc = (k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }; return [0, 1].map((d) => P.reduce((s, p, i) => s + bc(i) * (1 - t) ** (n - i) * t ** i * p[d], 0)); };
  const simpson = (P) => { const n = P.length - 1, d = (t) => { const Q = P.slice(1).map((p, i) => [n * (p[0] - P[i][0]), n * (p[1] - P[i][1])]); const v = bern2(Q, t); return Math.hypot(v[0], v[1]); }; let s = 0; const N = 2000; for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * d(i / N); return s / (3 * N); };
  const bern2 = (Q, t) => (Q.length === 1 ? Q[0] : bern(Q, t));
  const P0 = [[0, 0], [1, 3], [4, 3], [5, 0]];
  const b1 = await H.set({ p: '0 0\n1 3\n4 3\n5 0', t: '0.5' });
  const L0 = simpson(P0);
  // drag P1 up by 40 px with a finger
  const before = await field('p');
  await ev((form) => {
    const f = eval(form), s = f.querySelector('svg.it-gx'), h = s.querySelector('[data-h="1"]'); h.scrollIntoView({ block: 'center' });
    const r = h.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const pe = (el, t, yy) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: yy, pointerId: 7, pointerType: 'touch', isPrimary: true }));
    pe(h, 'pointerdown', y); pe(s, 'pointermove', y - 20); pe(s, 'pointermove', y - 40); pe(s, 'pointerup', y - 40);
  }, form);
  await until(async () => (await field('p')) !== before && (await H.state()).ans && (await H.state()).ans !== b1.ans);
  const after = await field('p'), b2 = await H.state();
  const P2 = after.split('\n').map((l) => l.trim().split(/\s+/).map(Number));
  const w2 = bern(P2, 0.5);
  // the arrow key moves P0 to the right
  await ev((form) => { const h = eval(form).querySelector('svg.it-gx [data-h="0"]'); h.focus(); h.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); h.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight', bubbles: true })); }, form);
  await until(async () => (await field('p')) !== after);
  const after2 = await field('p');
  check('GX06', 'Bézier: B(0.5) = (2.5, 2.25), length ' + L0.toFixed(6) + ' (Simpson here), 3 de Casteljau levels, box (0, 0) – (5, 2.25); P1 dragged up → ' + JSON.stringify(P2[1]) + ', the answer worked out again; an arrow key moves P0',
    sp(b1.ans).startsWith('B(0.5)=(2.5,2.25)') && near(Number(sp(row(b1, 'Length of the curve')).replace('≈', '')), L0, 2e-7) && b1.steps.filter((s) => /^de Casteljau \d/.test(s)).length === 3 && sp(row(b1, 'Bounding box')) === '(0,0)–(5,2.25)' && /Checked by the engine/.test(b1.notes[0]) &&
    before !== after && P2.length === 4 && P2[1][1] > 3 && P2[0].join() === '0,0' && vecNear(row(b2, 'B(0.5)'), w2, 1e-6) && sp(b2.ans).startsWith('B(0.5)=(2.5,') && after2.split('\n')[0] !== after.split('\n')[0], [b1.ans, b1.rows, before, after, b2.ans, w2, after2]);
  // GX07 quaternions
  await H.mode('quat');
  const q1 = await H.set({ ax: '0 0 1', th: '90', v: '1 0 0', ax2: '', th2: '' });
  const q2 = await H.set({ ax: '1 1 1', th: '120' });
  const q3 = await H.set({ ax: '0 0 1', th: '90', ax2: '1 0 0', th2: '90' });
  const q4 = await H.set({ ax: '0 1 0', th: '60', v: '0 0 2', ax2: '', th2: '' });
  const qa = [Math.SQRT1_2, 0, 0, Math.SQRT1_2], qb = [Math.SQRT1_2, Math.SQRT1_2, 0, 0], qab = qm(qb, qa);
  const rv = (q, v) => qm(qm(q, [0].concat(v)), [q[0], -q[1], -q[2], -q[3]]).slice(1);
  check('GX07', 'quaternions: 90° about z: q = (√2/2, 0, 0, √2/2), v′ = (0, 1, 0); 120° about (1, 1, 1): q = (0.5, 0.5, 0.5, 0.5); two rotations: v″ = (0, 0, 1), 120° about (1, −1, 1)/√3; 60° about y: (√3, 0, 1)',
    sp(q1.ans).startsWith('v′=(0,1,0)(q≈(0.707107,0,0,0.707107))') && sp(row(q1, 'q (w, x, y, z)')).startsWith('(√2/2,0,0,√2/2)') && vecNear(row(q1, 'v′ = q v q*'), rv(qa, [1, 0, 0])) && /Checked by the engine/.test(q1.notes[0]) &&
    sp(row(q2, 'q (w, x, y, z)')) === '(0.5,0.5,0.5,0.5)' && sp(q2.ans).startsWith('v′=(0,1,0)(q=(0.5,0.5,0.5,0.5))') && sp(row(q3, 'v″')) === '(0,0,1)' && vecNear(row(q3, 'v″'), rv(qab, [1, 0, 0])) &&
    /^120°·≈\(0\.57735,-0\.57735,0\.57735\)$/.test(sp(row(q3, 'As one rotation'))) && sp(q4.ans).startsWith('v′=(√3,0,1)≈(1.73205,0,1)') && vecNear(row(q4, 'v′ = q v q*'), rod([0, 1, 0], 60, [0, 0, 2])), [q1.ans, q1.rows, q2.rows, q3.rows, q4.ans]);
  // GX08 linking
  await H.mode('xf2');
  await H.set({ ops: 'T 2 1\nR 90', p: '0 0\n2 0\n2 1\n0 1' });
  await clickLk('p2', 'tr');
  const k1 = await lit();
  await clickLk('p2', 'tr');
  await H.mode('vec');
  await H.set({ a: '1 2 3', b: '4 5 6' });
  await clickLk('dot', '.it-ans ');
  const k2 = await lit();
  await clickLk('dot', '.it-ans ');
  check('GX08', 'linking: the row of P3 lights P3 in the drawing; the answer lights the a · b row', k1.includes('tr:p2') && k1.includes('g:p2') && k2.includes('tr:dot') && k2.includes('span:dot'), [k1, k2]);
  // GX09 Keep in the history
  await ev((form) => Array.from(eval(form).querySelectorAll('.it-abtn'))[1].click(), form);
  await sleep(500);
  const hl = await ev(() => { const h = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); return h ? h.textContent : ''; });
  check('GX09', 'Keep in the history: “a (1, 2, 3), b (4, 5, 6): a · b = 32, θ ≈ 12.9332°”', /a \(1, 2, 3\), b \(4, 5, 6\): a · b = 32, θ ≈ 12\.9332°/.test(hl.replace(/[  ]/g, ' ')), [hl]);
  // GX10 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('gfx');
  const res = [];
  for (const m of ['xf2', 'xf3', 'vec', 'pl', 'lerp', 'bez', 'quat']) {
    await G.mode(m); await sleep(600);
    await until(async () => { const q = await G.state(); return !!(q.ans || q.msg); });
    const r = await G.page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), W = document.documentElement.clientWidth, o = { texts: 0, cut: [] };
      for (const s of p.querySelectorAll('.it-form:not([hidden]) svg.it-mgd')) {
        s.scrollIntoView({ block: 'center' });
        const sb = s.getBoundingClientRect();
        if (sb.right > W + 0.5) o.cut.push('svg wider');
        for (const t of s.querySelectorAll('text')) { if (!t.textContent.trim()) continue; o.texts++; const q = t.getBoundingClientRect(); if (q.left < sb.left - 0.5 || q.right > sb.right + 0.5 || q.top < sb.top - 0.5 || q.bottom > sb.bottom + 0.5) o.cut.push(t.textContent); }
      }
      return o;
    });
    const st = await G.state();
    res.push([m, r, await G.wide(), st.msg, st.ans]);
  }
  const bad = res.filter(([, r, w, msg, ans]) => r.cut.length || w.bad.length || w.sw > w.W + 1 || msg || !ans);
  const gv = res.find((x) => x[0] === 'vec');
  check('GX10', 'German, 360 px, dark, text 200 %: all 7 examples answered (θ ≈ 12,9332°), ' + res.reduce((t, [, r]) => t + r.texts, 0) + ' diagram texts none cut, nothing wider; no page errors',
    bad.length === 0 && /θ ≈ 12,9332°/.test(gv[4]) && C.errors.length === 0, [bad, gv && gv[4], C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
