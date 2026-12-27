// I2 "independent of the display" (stage 0 of handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21): a value that goes on to the
// next calculation (memory, #n, ans, an answer of the history tapped into the field) is the same whatever the display: the same steps
// with two sets of display settings, A (precision 12, decimal point ".", fractions) and B (precision 4, decimal comma ",", decimals), must
// send the engine the same expression for the next "=". With the app's engine (tests/server/dev_server.py) and its page.
//   I2-01 M+ then MR^10        I2-02 #1 × 7        I2-03 ans × 7        I2-04 the answer of a line tapped into the field, × 7
//   I2-05 (ChatGPT's plan, the first rule; the reviewer 12-21 16:46) a line shown rounded to 2 significant digits, "≈ 1600", whose value
//         is 1649 (a tool's result kept in the history as keepResult keeps it: shownRound, input 1649): #n + 1 = 1650, and so after the
//         history is written as a CSV file and read into a new page
//   I2-06 the same rounding made a calculation by the user (round(1649 / 100) × 100 = 1600): #n + 1 = 1601, and so after the CSV
//         Each with the display A and B.
// Before the fixes: 2fffed86 fails I2-01 (CW-1: the memory kept the digits shown).
// Not here yet (未実施): the history to a tool and back, the history to the statistics, a CSV file written and read, copy and paste.
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-i2-display.js   (NODE_PATH with playwright; KNOWN=none: no case known)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
const C = counter('I2');
const SETS = {
  A: { numfmt: 'dot', settings: { precision: 12, fraction: 'fraction', memkeys: true } },
  B: { numfmt: 'comma', settings: { precision: 4, fraction: 'decimal', memkeys: true } }
};
// the field: a text typed (in the display's own form) or keys pressed
const type = (H, t) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
const addText = (H, t) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); const p = x.value.length; x.value += v; x.setSelectionRange(p + v.length, p + v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
const key = (H, label) => H.page.evaluate((l) => { const k = Array.from(document.querySelectorAll('#grid .key, #memrow .key, #memrow button')).find((b) => b.textContent.trim() === l); if (!k) return false; k.click(); return true; }, label);
// "=" and the expression the engine was given for it (the newest request that keeps its answer)
async function equals(H) {
  const n0 = (await H.asks()).length;
  await key(H, '=');
  for (let i = 0; i < 60; i++) { await sleep(300); const a = (await H.asks()).slice(n0).filter((r) => r.cmd === 'calc' && r.store); if (a.length) { await sleep(1500); return a[a.length - 1].expr; } }
  return null;
}
async function run(set, steps) {
  const browser = steps.browser;
  const H = await open(browser, BASE, C, Object.assign({ w: 411, h: 891 }, SETS[set]));
  try { return await steps.go(H); } finally { await H.ctx.close(); }
}
const CASES = [
  ['I2-01', 'M+ of 2^0.3, then MR^10', async (H) => { await type(H, '2^0.3'); await sleep(800); await key(H, 'M+'); await sleep(5000); await type(H, ''); await key(H, 'MR'); await sleep(800); await addText(H, '^10'); return equals(H); }],
  ['I2-02', '1/7, then #1 × 7', async (H) => { await type(H, '1/7'); await equals(H); await type(H, '#1*7'); return equals(H); }],
  ['I2-03', '1/7, then ans × 7', async (H) => { await type(H, '1/7'); await equals(H); await type(H, 'ans*7'); return equals(H); }],
  ['I2-04', '1/7, its answer tapped into the field, × 7', async (H) => {
    await type(H, '1/7'); await equals(H); await type(H, '');
    await H.page.evaluate(() => { const r = Array.from(document.querySelectorAll('#history .h-item .h-res')).pop(); if (!r) return; const b = r.getBoundingClientRect(); const ev = (t) => r.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + 5, clientY: b.top + 5, pointerId: 1 })); ev('pointerdown'); ev('pointerup'); r.click(); });
    await sleep(1500); await addText(H, '*7'); return equals(H);
  }]
];

// I2-05 and I2-06: the answer of "#n + 1" for the line of 1649 shown "≈ 1600" (made), then in a new page that read the CSV file of that
// history ("" when there is no answer)
const T0 = Date.UTC(2026, 11, 21, 7, 0, 0);
const ROUNDED = { expr: 'percent: 10 % of 16490', result: '1600', approx: true, base: 10, angle: 'rad', msgs: [], t: T0, noans: true, input: '1649', shownRound: true, n: 1 };
async function plusOne(set, browser, make) {
  const H = await open(browser, BASE, C, Object.assign({ w: 411, h: 891 }, SETS[set], make.store ? { store: make.store } : {}));
  let before = '', after = '', csv = '';
  try {
    const line = await make.go(H);
    if (!line || !line.n) return { line, before, after };
    before = String((await H.calc('#' + line.n + ' + 1')).result || '');
    csv = await H.exportCsv();
  } finally { await H.ctx.close(); }
  const F = await open(browser, BASE, C, Object.assign({ w: 411, h: 891 }, SETS[set]));
  try {
    const toast = await F.readCsv(csv);
    const back = (await F.lines()).find((h) => h.result === '1600');
    if (back && back.n) after = String((await F.calc('#' + back.n + ' + 1')).result || '');
    return { before, after, toast, read: back || null };
  } finally { await F.ctx.close(); }
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const [id, what, go] of CASES) {
      const a = await run('A', { browser, go }), b = await run('B', { browser, go });
      C.check(id, what + ': the same expression for "=" with the display A and B', a !== null && a === b, { A: a, B: b });
    }
    const MAKE = {
      'I2-05': { store: { history: [ROUNDED], histno: 1 }, go: async (H) => (await H.lines()).find((h) => h.result === '1600') },
      'I2-06': { go: async (H) => { await H.calc('round(1649 / 100) × 100'); return (await H.lines()).find((h) => h.result === '1600'); } }
    };
    const WANT = { 'I2-05': '1650', 'I2-06': '1601' };
    const WHAT = { 'I2-05': 'a line of 1649 shown "≈ 1600" (2 significant digits)', 'I2-06': 'a line the user rounded, round(1649 / 100) × 100 = 1600' };
    for (const id of ['I2-05', 'I2-06']) {
      const a = await plusOne('A', browser, MAKE[id]), b = await plusOne('B', browser, MAKE[id]);
      C.check(id, WHAT[id] + ': #n + 1 = ' + WANT[id] + ', and so after the CSV, with the display A and B',
        [a.before, a.after, b.before, b.after].every((x) => x === WANT[id]), { A: a, B: b });
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
