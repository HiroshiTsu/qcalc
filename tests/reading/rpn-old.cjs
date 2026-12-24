// RPN in the version that is out and in this one: every two values with every operation of the keypad, and the operations of one value. What differs is printed, to be read by eye.
//   NODE_PATH=$(npm root -g) node tests/reading/rpn-old.cjs OLD_URL NEW_URL   (two dev servers, each with its own page and engine)
'use strict';
const { chromium } = require('playwright');
const V = ['5', '-2', '1/3', '√2', '10%', '9 m', '50 cm', '2^0.5', '3!', '2e3', '-2²', '1h30m', '20 °C', '30°', '3±0.1', '1+2', '6/2', '2+3i', 'x', '#1'], BIN = ['+', '−', '×', '÷', 'xʸ', '%'], ONE = ['√', '%'];
async function run(url) {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 411, height: 860 }, locale: 'en-US' })).newPage(), out = {};
  await p.addInitScript(() => { const s = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v)); s('lang', 'en'); s('moved112', true); s('news', '9.99'); s('defaults115', true); s('tips', false); s('settings', { natural: false, auto_rates: false, numfmt: 'dot', rpn: true, angle: 'rad' }); });
  await p.goto(url + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await p.waitForTimeout(800);
  const keys = await p.evaluate(() => Array.from(document.querySelectorAll('#grid .key'), (k) => k.textContent.trim()));
  const ask = (steps) => p.evaluate(async (steps) => {
    const x = document.getElementById('expr'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const rows = () => Array.from(document.querySelectorAll('#rpnstack .rpn-row:not(.empty)'), (r) => (r.querySelector('.rpn-v') || {}).textContent.replace(/[\u202f\u2009\u00a0]/g, ' ')).join(' | ');
    for (const s of steps) {
      if (s.startsWith('type ')) { x.value = s.slice(5); x.dispatchEvent(new InputEvent('input', { bubbles: true })); continue; }
      const k = Array.from(document.querySelectorAll('#grid .key')).find((q) => q.textContent.trim() === s); if (!k) return 'no key ' + s; // text-ok: the signs of the keys
      const was = rows(); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
      for (let i = 0; i < 60 && (rows() === was || (window.QalcBusy && window.QalcBusy())); i++) await wait(25); await wait(120);
    }
    const r = rows(), t = x.value; localStorage.removeItem('qalc.rpn'); return r + (t ? ' [left: ' + t + ']' : '');
  }, steps);
  out.keys = keys.join(' ');
  for (const a of V) for (const o of ONE) out[a + ' ' + o] = await ask(['type ' + a, o]);
  for (const a of V) for (const c of V) for (const o of BIN) out[a + ' ENTER ' + c + ' ' + o] = await ask(['type ' + a, 'ENTER', 'type ' + c, o]);
  await b.close(); return out;
}
(async () => {
  const [a, b] = await Promise.all([run(process.argv[2]), run(process.argv[3])]); let n = 0, d = 0;
  // (the stack grows from case to case: its rows from the bottom)
  const last = (s) => String(s).split(' | ').slice(-1)[0];
  for (const k in a) { n++; if (last(a[k]) !== last(b[k])) { d++; console.log(k + ' ▏' + last(a[k]) + ' ▏' + last(b[k])); } }
  console.log(JSON.stringify({ asked: n, differ: d }));
})().catch((e) => { console.log(e); process.exit(1); });
