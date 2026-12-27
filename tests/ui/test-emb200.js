// QCalc 2.0.0 (group 3, item 25): embedded, control and signals; the answers worked out again here (or checked before with Python and NumPy)
//   EM01 Q format: π in Q3.12 → word 0x3244 (3.1416015625); Q15 −0.333 → 0xD560 and × 0.5 → −5456 (shift with rounding); the raw word
//        0xE000 → −0.25; 200 in UQ4.4 saturates at 0xFF (15.9375)
//   EM02 integer overflow: int8 100 + 50 → −106 (signed: undefined in C); uint8 3 − 5 → 254 (defined wrap); int32 50,000² →
//        −1,794,967,296; −(−128) in int8 → −128; the bits of the result 1001 0110 = 0x96
//   EM03 A/D, D/A: 12 bits 3.3 V: LSB 0.805 664 mV, 1.65 V → 2048, code 3000 → 2.416 992 2 V, SNR 74 dB; 16 bits ±5 V rounded:
//        −1.234 V → 24,681; the staircase drawn
//   EM04 dB: 20 dBm + 15 − 3 − 2.5 dB → 29.5 dBm (35, 32, 29.5 by stage); 2 W = 33.0103 dBm; a voltage ratio of 10 = 20 dB; −3 dB =
//        power × 0.501 187 23
//   EM05 baud rate: 16 MHz, 115200, ×16 → divisor 9, −3.549 % ✗; ×8 → 17, +2.124 %; 18.432 MHz → 10, 0 % ✓; 72 MHz fractional 921600
//        → 4.875, +0.1603 %; every row of the table worked out here; a row tapped lights its bar
//   EM06 timer: 16 MHz, 1 kHz, 8 bits → prescaler 64, N 250 (register 249); 1 s, 16 bits → 256, 62,500; any prescaler at 72 MHz,
//        50 Hz → 24, 60,000 (exact, largest N), checked by searching every prescaler here; 1 Hz on 8 bits → no prescaler
//   EM07 DFT, FFT: every |X[k]| of three signals against a DFT worked out here; the square wave X[1] = 2 − 4.828 43i; the two tones
//        10.6325 (100 Hz), 4.828 45, 2.728 36; Parseval; 6 samples → the DFT only
//   EM08 moving average and IIR: every output worked out here; τ = 2.8037 samples, fc = 5.676 66 Hz at 100 Hz; a spike 50 → MA 20
//   EM09 sampling: 7 kHz at 8 kHz → alias 1 kHz; 1 kHz kept; 23 Hz at 24 fps → 1 Hz; 20 kHz at 44.1 kHz kept; the alias drawn
//   EM10 PID (checked with steps 1000 times finer, tests/it-review/shown/pid.c; until 2.3.1 the coarse steps of Euler, in the tool and in the check, gave 4.285 % and 13.06 s): overshoot 4.215 %, settling 13.05 s; P only: offset 0.2941 = 1/(1 + 2.4);
//        Kp 6, Ki 2: unstable (no rise, overshoot or settling time)
//   EM11 Keep in the history: the baud-rate line, which opens the tool again
//   EM12 German at 360 px, dark, text 200 %: every mode with its first example, no diagram text cut, nothing wider; no page errors
// Usage: node test-emb200.js <url>
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.argv[2] || 'http://127.0.0.1:8787/';
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '').replace(/−/g, '-');
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9) * Math.max(1, Math.abs(b));
const numOf = (t) => Number(sp(t).replace(/,/g, '').replace(/[^0-9eE+\-.]/g, ''));
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900 });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const form = 'Array.from(document.querySelectorAll(".panel.open")).pop().querySelector(".it-form:not([hidden])")';
  const lit = () => ev((form) => Array.from(eval(form).querySelectorAll('.lk-on')).map((x) => x.tagName.toLowerCase() + ':' + x.dataset.lk), form);
  const clickLk = (k, where) => ev(([k, where, form]) => { const x = eval(form).querySelector((where || '') + '[data-lk="' + k + '"]'); x.scrollIntoView({ block: 'center' }); x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, [k, where || '', form]);
  const svgs = () => ev((form) => Array.from(eval(form).querySelectorAll('.it-out svg.it-mgd')).map((s) => Array.from(s.querySelectorAll('text')).map((t) => t.textContent).join('|')), form);
  await H.openTool('emb');
  // EM01 Q format
  await H.mode('q');
  const q1 = await H.set({ x: '3.14159', f: 'Q3.12', y: '' });
  const q2 = await H.set({ x: '-0.333', f: 'Q15', y: '0.5' });
  const q3 = await H.set({ x: '0xE000', f: 'Q15', y: '' });
  const q4 = await H.set({ x: '200', f: 'UQ4.4', y: '' });
  const w1 = Math.round(3.14159 * 4096), w2 = Math.round(-0.333 * 32768), p2 = w2 * 16384, r2 = Math.floor(p2 / 32768 + 0.5);
  check('EM01', 'Q format: π in Q3.12 → 0x3244 = 3.1416015625; Q15 −0.333 → 0xD560, × 0.5 → −5456; 0xE000 → −0.25; 200 in UQ4.4 saturates at 0xFF',
    w1 === 0x3244 && /word 0x3244/.test(q1.ans) && q1.rows.some((r) => r[0] === 'Value' && sp(r[1]) === '3.1416015625') &&
    ((w2 + 65536) & 0xffff) === 0xD560 && /word 0xD560/.test(q2.ans) && r2 === -5456 && q2.steps.some((s) => sp(s).includes('-178,782,208') && sp(s).includes('30fractionbits')) && q2.steps.some((s) => /Shift right by 15/.test(s) && sp(s).includes('-5456→-0.1665039063')) &&
    sp(q3.ans) === '0xE000→-0.25(word0xE000)' && /two’s complement/.test(q3.steps[0]) &&
    sp(q4.ans) === '200→15.9375(word0xFF)' && /Out of range: held at 255 \(saturation\)/.test(q4.notes.join(' ')), [q1.ans, q1.rows, q2.ans, q2.steps, q3.ans, q4.ans, q4.notes]);
  // EM02 integer overflow
  await H.mode('ovf');
  const o1 = await H.set({ t: 'int8', a: '100', op: '+', b: '50' });
  const o2 = await H.set({ t: 'uint8', a: '3', op: '-', b: '5' });
  const o3 = await H.set({ t: 'int32', a: '50000', op: '*', b: '50000' });
  const o4 = await H.set({ t: 'int8', a: '-128', op: 'neg', b: '' });
  const wrap = (x, w, s) => { const m = 2n ** BigInt(w); let r = ((BigInt(x) % m) + m) % m; if (s && r >= m / 2n) r -= m; return r; };
  check('EM02', 'overflow: int8 100 + 50 → −106 (signed: undefined in C); uint8 3 − 5 → 254 (defined); int32 50,000² → −1,794,967,296; −(−128) → −128; 1001 0110 = 0x96',
    wrap(150, 8, true) === -106n && sp(o1.ans) === 'Overflow:150isstoredas-106' && /undefined behavior/.test(o1.notes[0]) && o1.rows[3].slice(1).join('|') === '−106|1001 0110|0x96' &&
    wrap(-2, 8, false) === 254n && sp(o2.ans) === 'Overflow:-2isstoredas254' && /defined in C/.test(o2.notes[0]) &&
    wrap(2500000000, 32, true) === -1794967296n && sp(o3.ans) === 'Overflow:2,500,000,000isstoredas-1,794,967,296' && o3.rows[3][3] === '0x9502F900' &&
    sp(o4.ans) === 'Overflow:128isstoredas-128', [o1.ans, o1.notes, o1.rows, o2.ans, o2.notes, o3.ans, o3.rows, o4.ans]);
  // EM03 A/D, D/A
  await H.mode('adc');
  const a1 = await H.set({ n: '12', r: '3.3', v: '1.65', c: '3000', how: 'floor' });
  const a1s = await svgs();
  const a2 = await H.set({ n: '16', r: '-5..5', v: '-1.234', c: '', how: 'round' });
  const lsb = 3.3 / 4096, row = (st, k) => (st.rows.find((r) => r[0] === k) || [])[1] || '';
  check('EM03', 'A/D: 12 bits 3.3 V: LSB 0.805 664 mV, 1.65 V → 2048, D/A 3000 → 2.416 992 2 V, SNR 74 dB; ±5 V 16 bits rounded −1.234 V → 24,681; staircase drawn',
    Math.floor(1.65 / lsb) === 2048 && sp(a1.ans) === '1.65V→code2048(LSB0.805664mV)' && sp(row(a1, 'D/A of code 3000')) === '2.4169922V' && near(3000 * lsb, 2.4169921875) && sp(row(a1, 'Ideal SNR')) === '74dB' &&
    Math.round((-1.234 + 5) / (10 / 65536)) === 24681 && sp(a2.ans) === '-1.234V→code24,681(LSB0.152588mV)' && a1s.length >= 1 && /Transfer staircase|code/.test(a1s.join(' ')), [a1.ans, a1.rows, a2.ans, a1s.length]);
  // EM04 dB
  await H.mode('db');
  const d1 = await H.set({ x: '20 dBm', kind: 'p', g: '+15 −3 −2.5' });
  const d2 = await H.set({ x: '2 W', kind: 'p', g: '' });
  const d3 = await H.set({ x: '10', kind: 'v', g: '' });
  const d4 = await H.set({ x: '-3 dB', kind: 'p', g: '' });
  check('EM04', 'dB: 20 dBm + 15 − 3 − 2.5 → 29.5 dBm (35, 32, 29.5); 2 W = 33.0103 dBm; voltage ratio 10 = 20 dB; −3 dB = power × 0.501 187 23',
    sp(d1.ans) === '20dBm=100mW→29.5dBm' && ['35', '32', '29.5'].every((x, i) => d1.rows.some((r) => r[0] === 'Stage ' + (i + 1) && r[2] === x)) &&
    near(10 * Math.log10(2000), 33.0103, 1e-6) && /33\.0103 dBm/.test(sp(d2.ans).replace('33.0103dBm', '33.0103 dBm')) && sp(d3.ans) === '10timesthevoltage=20dB' && sp(d4.ans) === '-3dB=power×0.50118723' && near(Math.pow(10, -0.3), 0.50118723, 1e-8), [d1.ans, d1.rows, d2.ans, d3.ans, d4.ans]);
  // EM05 baud rate
  await H.mode('baud');
  const bcalc = (f, os, b, frac) => { const d = f / (os * b); let dd = frac ? Math.round(d * 16) / 16 : Math.round(d); if (dd < (frac ? 1 / 16 : 1)) dd = frac ? 1 / 16 : 1; const act = f / (os * dd); return { dd, act, err: (act - b) / b * 100 }; };
  const STD = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600];
  const tblOk = (st, f, os, frac) => st.rows.slice(1).every((r, i) => { const c = bcalc(f, os, STD[i], frac); return Number(r[1]) === c.dd && near(numOf(r[2]), c.act, 1e-6) && (Math.abs(c.err) < 5e-10 ? r[3] === '0 %' : near(numOf(r[3]), c.err, 5e-3)); });
  const b1 = await H.set({ f: '16 MHz', b: '115200', os: '16', fr: 'int' });
  const t1 = tblOk(b1, 16e6, 16, false);
  await clickLk('b57600', 'tr');
  const l5 = await lit();
  await clickLk('b57600', 'tr');
  const b2 = await H.set({ os: '8' });
  const t2 = tblOk(b2, 16e6, 8, false);
  const b3 = await H.set({ f: '18.432 MHz', os: '16' });
  const b4 = await H.set({ f: '72 MHz', b: '921600', fr: 'frac' });
  const t4 = tblOk(b4, 72e6, 16, true);
  check('EM05', 'baud: 16 MHz ×16 → 9, −3.549 % ✗; ×8 → 17, +2.124 %; 18.432 MHz → 10, 0 % ✓; 72 MHz fractional → 4.875, +0.1603 %; all 44 rows worked out here; a row lights its bar',
    sp(b1.ans) === 'Error-3.549%✗(real111,111.1baud,divisor9)' && sp(b2.ans) === 'Error+2.124%✗(real117,647.1baud,divisor17)' && sp(b3.ans) === 'Error0%✓(real115,200baud,divisor10)' &&
    sp(b4.ans) === 'Error+0.1603%✓(real923,076.9baud,divisor4.875)' && t1 && t2 && t4 && tblOk(b3, 18.432e6, 16, false) && l5.includes('tr:b57600') && l5.some((x) => /^(rect|g|path):b57600$/.test(x)), [b1.ans, b2.ans, b3.ans, b4.ans, t1, t2, t4, l5]);
  // EM06 timer
  await H.mode('timer');
  const tm1 = await H.set({ f: '16 MHz', want: '1 kHz', bits: '8', pre: '1 8 64 256 1024' });
  const tm2 = await H.set({ want: '1 s', bits: '16' });
  const tm3 = await H.set({ f: '72 MHz', want: '50 Hz', pre: '' });
  let best = null;
  for (let p = 1; p <= 65536; p++) { const N = Math.round(72e6 / (p * 50)); if (N < 1) break; if (N > 65536) continue; const e = Math.abs(72e6 / (p * N) - 50); if (!best || e < best.e - 1e-12 || (Math.abs(e - best.e) <= 1e-12 && N > best.N)) best = { p, N, e }; }
  const tm4 = await H.set({ f: '16 MHz', want: '1 Hz', bits: '8', pre: '1 8 64 256 1024' });
  check('EM06', 'timer: 1 kHz on 8 bits → 64, N 250 (register 249); 1 s on 16 bits → 256, 62,500; any prescaler at 72 MHz 50 Hz → ' + (best && best.p) + ', ' + (best && best.N) + ' (searched here); 1 Hz on 8 bits → none',
    sp(tm1.ans) === 'Prescaler64,N=250(1kHz,error0%;register249)' && tm1.rows.some((r) => r[0] === '8' && r[1] === 'out of range') && sp(tm2.ans) === 'Prescaler256,N=62,500(1Hz,error0%;register62,499)' &&
    best.p === 24 && best.N === 60000 && sp(tm3.ans) === 'Prescaler24,N=60,000(50Hz,error0%;register59,999)' && /No prescaler reaches it with a 8-bit counter/.test(tm4.msg + tm4.err), [tm1.ans, tm2.ans, tm3.ans, best, tm4.msg, tm4.err]);
  // EM07 DFT
  await H.mode('dft');
  const dft = (x) => { const N = x.length, out = []; for (let k = 0; k <= N / 2; k++) { let re = 0, im = 0; for (let n = 0; n < N; n++) { re += x[n] * Math.cos(2 * Math.PI * k * n / N); im -= x[n] * Math.sin(2 * Math.PI * k * n / N); } out.push(Math.hypot(re, im)); } return out; };
  const magOk = (st, x) => { const m = dft(x), ci = st.rows[0].indexOf('|X[k]|'); return st.rows.length - 1 === m.length && st.rows.slice(1).every((r, k) => near(numOf(r[ci]), m[k], 1e-5) || (m[k] < 1e-9 && numOf(r[ci]) === 0)); };
  const X1 = [1, 1, 1, 1, -1, -1, -1, -1], X2 = '0 1.38 1.71 1.17 0.71 0.83 1.06 0.71 0 -0.71 -1.06 -0.83 -0.71 -1.17 -1.71 -1.38'.split(' ').map(Number), X3 = [3, 1, 4, 1, 5, 9];
  const f1 = await H.set({ x: X1.join(' '), fs: '' });
  const f2 = await H.set({ x: X2.join(' '), fs: '1600 Hz' });
  const f2s = await svgs();
  const f3 = await H.set({ x: X3.join(' '), fs: '' });
  const pars = X2.reduce((t, v) => t + v * v, 0);
  check('EM07', 'DFT: all |X[k]| of 3 signals worked out here; square X[1] = 2 − 4.828 43i; two tones 10.6325 @ 100 Hz, 4.828 45, 2.728 36; Parseval ' + pars.toFixed(4) + '; 6 samples → DFT only',
    magOk(f1, X1) && magOk(f2, X2) && magOk(f3, X3) && f1.steps.some((s) => sp(s).endsWith('=2-4.82843i')) && sp(f2.ans) === 'Largestat100Hz:|X|=10.6325(300Hz:4.8285,200Hz:2.7284)' &&
    f2.steps.some((s) => sp(s) === 'Parseval:Σx²=' + pars.toFixed(4) + ',Σ|X|²÷N=' + pars.toFixed(4)) && /FFT and DFT agree/.test(f2.notes[0]) && /N is not a power of 2/.test(f3.notes.join(' ')) && f2s.length >= 1, [f1.steps, f2.ans, f2.steps, f2.notes, f3.notes]);
  // EM08 moving average, IIR
  await H.mode('filt');
  const filt = (x, n, a) => { const ma = [], ii = []; let y = x[0]; x.forEach((v, i) => { const w = x.slice(Math.max(0, i - n + 1), i + 1); ma.push(i < n - 1 ? w.reduce((t, u) => t + u, 0) / w.length : w.reduce((t, u) => t + u, 0) / n); if (i) y = y + a * (v - y); ii.push(y); }); return { ma, ii }; };
  const FX1 = [0, 0, 0, 10, 9, 11, 10, 12, 9, 10, 11, 10, 3, 10], FX2 = [5, 5, 5, 5, 50, 5, 5, 5, 5, 5];
  const fl1 = await H.set({ x: FX1.join(' '), n: '4', a: '0.3', fs: '100 Hz' });
  const fl2 = await H.set({ x: FX2.join(' '), n: '3', a: '0.2', fs: '' });
  const r1 = filt(FX1, 4, 0.3), r2b = filt(FX2, 3, 0.2);
  const rowsOk = (st, r) => st.rows.slice(1).every((row, i) => near(numOf(row[2]), r.ma[i], 1e-5) && near(numOf(row[3]), r.ii[i], 1e-5));
  const tau = -1 / Math.log(0.7), fc = 100 * -Math.log(0.7) / (2 * Math.PI);
  check('EM08', 'moving average and IIR: every output worked out here (the first ' + Math.min(FX1.length, fl1.rows.length - 1) + ' rows); τ = ' + tau.toFixed(4) + ' samples, fc = ' + fc.toFixed(5) + ' Hz; a spike of 50 → MA 20',
    rowsOk(fl1, r1) && rowsOk(fl2, r2b) && fl1.rows.length >= 11 && fl1.steps.some((s) => sp(s) === 'τ=-1÷ln(1-0.3)=' + tau.toFixed(4) + 'samples') && /fc = 5\.676 66 Hz/.test(fl1.notes[0].replace(/[  ]/g, ' ')) &&
    /MA: first zero at 25 Hz/.test(fl1.notes[0]) && fl2.rows.find((r) => r[0] === '4')[2] === '20', [fl1.rows.slice(0, 8), fl1.steps, fl1.notes, fl2.rows]);
  // EM09 sampling, aliasing
  await H.mode('samp');
  const alias = (f, fs) => Math.abs(f - Math.round(f / fs) * fs);
  const s1 = await H.set({ f: '7 kHz', fs: '8 kHz' });
  const s1s = await svgs();
  const s2 = await H.set({ f: '1 kHz', fs: '8 kHz' });
  const s3 = await H.set({ f: '23 Hz', fs: '24 Hz' });
  const s4 = await H.set({ f: '20 kHz', fs: '44.1 kHz' });
  check('EM09', 'sampling: 7 kHz at 8 kHz → 1 kHz; 1 kHz kept; 23 Hz at 24 fps → 1 Hz; 20 kHz at 44.1 kHz kept (Nyquist 22.05 kHz); the alias drawn',
    alias(7000, 8000) === 1000 && sp(s1.ans) === '7kHzlookslike1kHz(alias)(sampleatmorethan14kHz)' && /alias 1 kHz/.test(s1s.join(' ').replace(/[  ]/g, ' ')) &&
    /^1 kHz is below the Nyquist frequency 4 kHz: kept/.test(s2.ans) && alias(23, 24) === 1 && sp(s3.ans).startsWith('23Hzlookslike1Hz(alias)') && /^20 kHz is below the Nyquist frequency 22\.05 kHz: kept/.test(s4.ans.replace(/[  ]/g, ' ')), [s1.ans, s1s, s2.ans, s3.ans, s4.ans]);
  // EM10 PID
  await H.mode('pid');
  const pd1 = await H.set({ K: '2', tau: '5 s', L: '1 s', kp: '1.2', ki: '0.25', kd: '0.5', sp: '1', lim: '0..2' });
  const pd1s = await svgs();
  const pd2 = await H.set({ ki: '0', kd: '0', lim: '' });
  const pd3 = await H.set({ kp: '6', ki: '2' });
  const prow = (st, k) => (st.rows.find((r) => r[0] === k) || [])[1];
  check('EM10', 'PID: overshoot 4.215 %, settling 13.05 s (steps 1000 times finer); P only: steady error 0.2941 = 1/(1 + 2.4); Kp 6 Ki 2: unstable, no rise/overshoot/settling time',
    sp(prow(pd1, 'Overshoot')) === '4.215%' && prow(pd1, 'Settling time (±2 %)') === '13.05 s' && /^Overshoot 4\.22 %, settles in 13\.05 s/.test(pd1.ans) && pd1s.length >= 1 &&
    prow(pd2, 'Steady-state error') === '0.2941' && near(1 / 3.4, 0.294118, 1e-5) && pd2.steps.some((s) => sp(s).endsWith('=0.29412ofthestep')) &&
    pd3.ans === 'Unstable: it does not settle' && ['Overshoot', 'Rise time (10 → 90 %)', 'Settling time (±2 %)', 'Steady-state error'].every((k) => prow(pd3, k) === '—'), [pd1.ans, pd1.rows, pd2.rows, pd2.steps, pd3.ans, pd3.rows]);
  // EM11 Keep in the history, and the line opens the tool again
  await H.mode('baud');
  await H.set({ f: '16 MHz', b: '115200', os: '16', fr: 'int' });
  await ev((form) => Array.from(eval(form).querySelectorAll('.it-abtn'))[1].click(), form);
  await sleep(500);
  const hl = await ev(() => { const h = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); return h ? h.textContent : ''; });
  await H.set({ b: '9600' });
  await ev(() => { const it = Array.from(document.querySelectorAll('#history .h-item.h-tool')).pop(); const r = it.querySelector('.h-res'); const b = r.getBoundingClientRect(); const e = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); e('pointerdown'); e('pointerup'); r.click(); });
  await sleep(1500);
  const hb = await H.state();
  check('EM11', 'Keep in the history: the line “115,200 @ 16 MHz: Error −3.549 % ✗”, and a tap on it opens the tool again with 115200',
    /115,200 @ 16 MHz: Error −3\.549 % ✗/.test(hl.replace(/[  ]/g, ' ')) && sp(hb.ans).startsWith('Error-3.549%'), [hl, hb.ans]);
  // EM12 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('emb');
  const res = [];
  for (const m of ['q', 'ovf', 'adc', 'db', 'baud', 'timer', 'dft', 'filt', 'samp', 'pid']) {
    await G.mode(m); await sleep(500);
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
  const gb = res.find((x) => x[0] === 'baud');
  check('EM12', 'German, 360 px, dark, text 200 %: all 10 examples answered (baud: “Fehler −3,549 %”), ' + res.reduce((t, [, r]) => t + r.texts, 0) + ' diagram texts none cut, nothing wider; no page errors',
    bad.length === 0 && /^Fehler −3,549 %/.test(gb[4].replace(/[  ]/g, ' ')) && C.errors.length === 0, [bad, gb && gb[4], C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
