// QCalc 2.3.2 (fix/more-6j-231, RU-1): the unit of an answer that is so much for each of something. 10 USD/h came in ¥/s, 6 L/100 km × 1.2 in μm², 100 MB / 8 s in kB/ms, 3 L/h in mm³/s: right, and of no use.
//   RU03 at random: a value in such a unit, times a number, by itself or as two amounts divided: the unit as typed, and the number worked out here by the sizes of the units alone
//   RU04 #n and ans of such a line go on in its unit, and so does a name of the user's; the value is the same (× the time gives the amount)
//   RU05 what the engine gives well stays: 60 m/min, 20 N/mm², 1000 rpm; a unit asked for with "to"; "Base units" in the settings
//   RU06 the line that says what was read does not say the unit that was not typed     RU-- no page errors
// Run: node tests/ui/test-rateunit232.js http://127.0.0.1:PORT/ [--n 24] [--seed 1]
const { chromium, counter, open } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const BASE = /^http/.test(process.argv[2] || '') ? process.argv[2] : process.env.BASE || 'http://127.0.0.1:8787/', opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : Number(process.argv[i + 1]); };
const C = counter('RU'); let s = opt('seed', 1) * 7919 + 13; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, pick = (l) => l[Math.floor(R() * l.length)];
// the sizes: [unit typed, unit shown, the two parts and their sizes]
const VOL = { L: 1, mL: 0.001, 'm^3': 1000 }, SMALL = { 'μL': 1e-6, 'μg': 1e-6 }, MASS = { g: 1, kg: 1000, mg: 0.001 }, TIME = { min: 60, h: 3600, day: 86400 }, SHOW = { day: 'd', 'm^3': 'm³' };
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b)), norm = (t) => String(t).replace(/[\s\u2009\u202f\u00a0]+/g, ' ').replace(/−/g, '-').trim();
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { lang: 'en', numfmt: 'dot', w: 411, h: 891 }), bad = [];
  for (let i = 0; i < opt('n', 24); i++) {
    const [A, B] = pick([[VOL, TIME], [MASS, TIME]]), a = pick(Object.keys(A)), t = pick(Object.keys(B)), n = pick([2, 3, 5, 7.5, 12, 40]), k = pick([1.2, 2, 3, 0.5]), m = pick([2, 4, 5, 8]);
    const two = R() < 0.5, e = two ? n + ' ' + a + ' / ' + m + ' ' + t : n + ' ' + a + '/' + t + ' × ' + k, want = two ? n / m : n * k;
    // (the engine may choose another usual unit by itself, 60 mL/min: then the number is compared by the sizes)
    const r = norm((await H.calc(e)).result), x = /^(-?[\d.]+(?:E-?\d+)?) (m³|[a-zA-Zμ]+)\/(min|h|d)$/.exec(r), size = (T, u) => SMALL[u] || T[Object.keys(T).find((z) => (SHOW[z] || z) === u)];
    if (!x || !near(Number(x[1]) * size(A, x[2]) / size(B, x[3]), want * A[a] / B[t])) bad.push([e, r, want]);
  }
  for (const [e, want] of [['6 L/100 km × 1.2', '7.2 L / (100 km)'], ['42 L / 600 km', '7 L / (100 km)'], ['100 km / 8 L', '12.5 km/L'], ['300 mi / 10 gal', '30 mi/gal'], ['100 MB / 8 s', '12.5 MB/s'], ['1 GB / 100 s', '10 MB/s'], ['10 Mbps × 2', '20 megabits/s'], ['0.15 €/kWh × 2', '0.3 €/(kW·h)'], ['3 L/h', '3 L/h']]) {
    const r = norm((await H.calc(e)).result); if (r !== want) bad.push([e, r, want]);
  }
  C.check('RU03', 'the unit that was typed, and the right number', !bad.length, bad.slice(0, 8));
  { const got = []; for (const [e, want] of [['60 m/min', '1 m/s'], ['20 N/mm^2', '20 MPa'], ['3 L/h to mL/min', '50 mL/min'], ['60 km/h', '60 km/h'], ['5 €/kg / 1 €', '5 kg^-1']]) { const r = norm((await H.calc(e)).result); if (r !== want) got.push([e, r, want]); } C.check('RU05', 'what is well as it is stays', !got.length, got); }
  await H.ctx.close();
  { const q = await startLines(b, BASE, C), out = []; for (const l of ['6 L/100 km', '#1 × 2', 'ans × 2', 'use := 5 L/100 km', 'use × 3', '#3 × 50 km', '3 L/h', 'ans × 2 h']) out.push(norm(await q.line(l)));
    C.check('RU04', '#n, ans and a name go on in the unit', JSON.stringify(out) === JSON.stringify(['6 L / (100 km)', '12 L / (100 km)', '24 L / (100 km)', '5 L / (100 km)', '15 L / (100 km)', '12 L', '3 L/h', '6 L']), out);
    const rows = await q.lines(); C.check('RU06', 'the line keeps what was typed', rows[0][1] === '6 L/100 km' && !rows.some((x) => / to /.test(x[1])), rows.map((x) => x[1])); await q.H.ctx.close(); }
  { const G = await open(b, BASE, C, { lang: 'en', w: 411, h: 891, settings: { units: 'base' } }), r = norm((await G.calc('3 L/min × 2')).result); C.check('RU05', 'with "Base units" in the settings: those', !/L\/min/.test(r), r); await G.ctx.close(); }
  C.check('RU--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
