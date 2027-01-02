// QCalc 2.5.0 (feature/tools-250, T-3, D-244 no. 11): the numeric answers of the tools of IT are values for the next calculation (#n), with their unit.
//   IV01 every mode of every tool of IT, with its first values, kept in the history: where the line has a value it is a number of the answer
//        (as many digits as are shown); the modes named here have one (the amount of data, times, probabilities, entropy …)
//   IV02 #n × 2 with the engine: bytes, a time, a probability, an entropy, a fraction; ≈ when the value is approximate; ans is not moved by the line
//   IV03 an answer that is no number (an address, a sorted list, a truth table) has none, and #n says so as before
//   IV04 the page opened again, and the CSV file written and read: the same values, #n × 2 the same
//   IV05 the sheet of such a line has "Insert #n"; that of one without a value has not
//   IV-- no page errors
// Run: node tests/ui/test-itvalue250.js http://127.0.0.1:PORT/
const ARGS = require('../lib/testrun.cjs');
const INV = require('./lib-invariants.js');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787), C = counter();
const TOOLS = ['pcm', 'sets', 'numrep', 'circuit', 'coding', 'syntax', 'algo', 'sysperf', 'mgmt', 'ntheory', 'prac', 'emb', 'gfx', 'prob', 'ml', 'linalg'];
const MUST = ['pcm', 'prob bayes', 'prob exp', 'prob corr', 'prob mc', 'coding info', 'sysperf', 'mgmt', 'ntheory', 'ml', 'linalg', 'prac size'];
// by hand, for the first values of each: 44,100 Hz × 16 bit × 2 × 60 s ÷ 8; 0.6 ÷ 0.4 × 6 min; 0.9 × (1 − 0.2²) × 0.95; 3 disks × 4 TB; 500 MB × 8 ÷ 80 Mbit/s
const WANT = { 'prac size': '2000000000000 byte', pcm: '10584000 byte', 'coding info': '1.75 bit', 'coding huff': '2.2 bit', 'algo rec': '7', 'algo knap': '90', 'sysperf mm1': '9 min', 'sysperf rel': '513/625', 'sysperf cpu': '400', 'sysperf cache': '14 ns', 'sysperf disk': '17 ms', 'sysperf raid': '12 TB', 'sysperf xfer': '50 s', 'mgmt bep': '3750', 'ntheory gcd': '18', 'linalg interp': '29', 'prob exp': '680' };
const NONE = { prac: /VLSM/, algo: /Bubble/ };
// the numbers an answer shows, their groups off (a / b and × 10^n worked out, a % as its share)
const shownNumbers = (t) => {
  const s = String(t).replace(/(\d)[\s\u202f\u00a0\u2009\u200b,](?=\d{3})/g, '$1').replace(/(\.\d+)[\s\u202f\u00a0\u2009](?=\d)/g, '$1').replace(/−/g, '-');
  return Array.from(s.matchAll(/(-?\d+(?:\.\d+)?)(?:\s*\/\s*(\d+))?(?:\s*×\s*10\^(-?\d+))?(\s*%)?/g), (m) => Number(m[1]) / Number(m[2] || 1) * 10 ** Number(m[3] || 0) / (m[4] ? 100 : 1));
};
const valueNumber = (v) => { const m = /^\(?(-?[\d.]+(?:E-?\d+)?)(?:\/(\d+))?/.exec(v); return m ? Number(m[1]) / Number(m[2] || 1) : NaN; };
(async () => {
  const browser = await chromium.launch(), bad = { IV01: [], IV02: [], IV03: [], IV04: [], IV05: [] }, have = [], none = [];
  const H = await open(browser, BASE, C, { lang: 'en' }), p = H.page;
  const hist = () => p.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'));
  await H.calc('41+1');
  for (const id of TOOLS) {
    await H.tool(id);
    const modes = await p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), s = P.querySelector('.it-mode-pick'); return s ? Array.from(s.options).map((o) => o.value) : Array.from(P.querySelectorAll('.it-modes [data-k]')).map((x) => x.dataset.k); });
    for (const m of modes.length ? modes : ['']) {
      const n0 = (await hist()).length;
      await p.evaluate((m) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), s = P.querySelector('.it-mode-pick'); if (s) { s.value = m; s.dispatchEvent(new Event('change', { bubbles: true })); } else if (m) P.querySelector('.it-modes [data-k="' + m + '"]').click(); }, m);
      const kept = await p.evaluate(async () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 150)); const b = Array.from(P.querySelectorAll('.it-abar')).find((x) => x.offsetParent && x.querySelectorAll('.it-abtn').length >= 3); if (b && i > 3) { b.querySelectorAll('.it-abtn')[1].click(); return true; } } return false; });
      const name = (id + ' ' + m).trim(); let h = null;
      for (let i = 0; kept && !h && i < 30; i++) { await sleep(100); h = (await hist()).slice(n0).pop(); }
      if (!h) { if (kept) bad.IV01.push([name, 'not kept']); continue; }
      if (typeof h.input !== 'string') { none.push([name, h.n, h.result.slice(0, 60)]); continue; }
      const a = shownNumbers(h.result), v = valueNumber(h.input);
      have.push([name, h.n, h.result.slice(0, 70), h.input]); if (name in WANT && h.input !== WANT[name]) bad.IV01.push([name, h.input, WANT[name]]);
      if (WANT[name] !== h.input && !a.some((x) => Math.abs(x - v) <= 1e-4 * Math.abs(v))) bad.IV01.push([name, h.result.slice(0, 90), h.input, v]);
    }
  }
  if (process.env.SHOW) { for (const x of have) console.log('  ', x.join(' | ')); console.log('without:'); for (const x of none) console.log('  ', x.join(' | ')); }
  for (const w of MUST) if (!have.some((x) => (x[0] + ' ').startsWith(w))) bad.IV01.push([w, 'has no value']);
  const of = (w) => (have.find((x) => x[0].startsWith(w)) || [])[1];
  const ask = async (P2) => { const out = {}; for (const [k, w, re] of [['bytes', 'pcm', /21\.168 MB/], ['probability', 'prob bayes', /[≈=].*0\.3\d/], ['entropy', 'coding info', /3\.5 bit/], ['time', 'sysperf mm1', /18/]]) { const n = of(w), r = n ? await P2.calc('#' + n + ' × 2') : null; out[k] = r && r.shown; if (!r || !r.added || !re.test(r.shown.replace(/\s+/g, ' '))) bad.IV02.push([k, n, r]); } return out; };
  const a1 = await H.calc('ans × 2'); if (a1.result !== '84') bad.IV02.push(['ans', a1]);
  const one = await ask(H);
  for (const [w, re] of Object.entries(NONE)) { const x = none.find((q) => q[0].startsWith(w) && re.test(q[2])); if (!x) { bad.IV03.push([w, 'none found']); continue; } const r = await H.calc('#' + x[1] + ' × 2'); if (r.added || !/cannot be used in a calculation/.test(r.msg)) bad.IV03.push([w, x, r]); } // text-ok: the page is opened in English
  // the sheets
  for (const [n, want] of [[of('pcm'), true], [(none[0] || [])[1], false]]) {
    const t = await p.evaluate(async (n) => { const it = Array.from(document.querySelectorAll('#history .h-item')).find((x) => x._h && x._h.n === n); if (!it) return 'no line'; const b = it.querySelector('.h-more'); if (!b) return 'no button'; b.click(); await new Promise((r) => setTimeout(r, 500)); const t = document.querySelector('#sheet').innerText; window.qalcBack(); await new Promise((r) => setTimeout(r, 400)); return t; }, n); // text-ok: the page is opened in English
    if (/Insert #/.test(t) !== want || !/Open in the tool/.test(t)) bad.IV05.push([n, want, t.slice(0, 200)]); // text-ok: the page is opened in English
  }
  // opened again
  const before = (await hist()).filter((h) => h.tool && h.input).map((h) => [h.n, h.input, !!h.approx]);
  await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800);
  const two = await ask(H); if (JSON.stringify(one) !== JSON.stringify(two)) bad.IV04.push(['opened again', one, two]);
  // the CSV file written and read into an empty history
  const G = await INV.open(browser, BASE, C, { settings: {}, store: { history: await hist(), histno: 200 } }); let csv = '', why = '';
  try { csv = await G.exportCsv(); } catch (e) { why = await G.page.evaluate(() => (document.querySelector('#sheet') || {}).innerText || ''); }
  if (why) { const no = Number((/#(\d+)/.exec(why) || [])[1]); bad.IV04.push(['not written', why.slice(0, 120), (await hist()).filter((h) => h.n === no).map((h) => JSON.stringify(Object.assign({}, h, { state: 0 })).slice(0, 700))]); }
  await G.ctx.close();
  const N = await INV.open(browser, BASE, C, { settings: {} }); await N.readCsv(csv);
  const after = ((await N.kept(['history'])).history || []).filter((h) => h.tool && h.input).map((h) => [h.n, h.input, !!h.approx]);
  if (JSON.stringify(after.map((x) => x.slice(1))) !== JSON.stringify(before.map((x) => x.slice(1)))) bad.IV04.push(['csv', before.length, after.length, before.find((x, i) => JSON.stringify(x.slice(1)) !== JSON.stringify((after[i] || []).slice(1)))]);
  await N.ctx.close();
  C.check('IV01', have.length + ' modes with a value, a number of their answer; ' + none.length + ' without', have.length >= 45 && !bad.IV01.length, bad.IV01.slice(0, 12));
  C.check('IV02', '#n × 2 with the engine', !bad.IV02.length, bad.IV02.length ? bad.IV02 : one);
  C.check('IV03', 'an answer that is no number', !bad.IV03.length, bad.IV03);
  C.check('IV04', 'opened again; written and read as CSV (' + before.length + ' lines)', !bad.IV04.length, bad.IV04);
  C.check('IV05', 'the sheet of the line', !bad.IV05.length, bad.IV05);
  C.check('IV--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
