// (2.2.2, NG-439) A definition keeps the answers it uses as they are when it is made: ans, ans2 … are other ones after the next calculation, and k := ans × 2 went with them (1/3, kk := ans*2, 5: kk was 10,
// not 2/3). Each line in a new page: its calculations one after another, then the last answer.
//   PORT=8802 node tests/ui/test-defineans222.js
const { chromium, counter, open } = require('./lib-invariants.js');
const C = counter('DA');
const URL_ = process.env.BASE || process.argv[2] || `http://127.0.0.1:${process.env.PORT || 8802}/`;
const all = [
  [['1/3', 'kk := ans*2', '5', 'kk*3'], '2'], [['e^2.5', 'kk := ans', '5', 'kk-e^2.5'], '0'], [['sqrt(2)', 'kk := ans', '5', 'kk^2'], '2'], [['3', '4', 'kk := ans*10+ans2', '9', '9', 'kk'], '43'],
  [['4', 'kk := ans²', '9', 'kk'], '16'], [['3', 'kk := ansπ', '9', 'kk/π'], '3'], [['2', '3', 'save(ans*2, "kk")', '9', 'kk'], '6'], [['9', 'gq(x) := x*ans', '5', 'gq(2)'], '18'],
  [['x+1', 'kk := ans*2', '5', 'kk'], '2x + 2'], [['5 cm', 'kk := ans*2', '5', 'kk'], '100 mm'], [['[1 2]', 'kk := ans*2', '5', 'kk'], '[2  4]'],
  // (no exact form: every digit the engine has, not the fifteen shown; 1E20 times the difference is still 0)
  [['integrate(e^(-x^2)*sin(x^3)/(1+x), 0, 1)', 'kk := ans', '5', 'abs(kk-#1)*10^14 < 1'], 'true'],
  [['2', 'aq := 3', 'integrate(e^(-x^2)*sin(x^3)/(1+x), 0, 1)', 'kk := ans*aq', '5', 'aq := 1', 'abs(kk-#3)*10^14 < 1'], 'true'], [['integrate(e^(-x^2)*sin(x^3)/(1+x), 0, 1)', 'gq(x) := x*ans', '5', 'abs(gq(1)-#1)*10^14 < 1'], 'true'],
  [['3', 'gq(x) := x*ansπ', '9', 'gq(2)/π'], '6'],
  // (a text cannot be written into it: the engine gives the value), name = … and other names as before
  [['7', 'kk = ans', '5', 'kk'], '7'], [['3', 'aq := 5', 'bq := aq*2', 'aq := 7', 'bq'], '14'], [['3', 'aq := 5', 'bq := aq*ans', 'aq := 7', '1', 'bq'], '35'], [['2', '#1', 'kk := #1*2', '9', 'kk'], '4'],
];
(async () => {
  const browser = await chromium.launch();
  let no = 0;
  for (const [list, want] of all) {
    const H = await open(browser, URL_, C, { settings: { angle: 'rad' } });
    let r = null; const seen = [];
    for (const t of list) { r = await H.calc(t); seen.push(String(r.result)); }
    C.check('DA' + String(++no).padStart(2, '0'), list.join('; ') + ' → ' + want, String(r.result).replace(/\u00a0/g, ' ') === want, seen);
    await H.page.close();
  }
  // the page read again: the answers come from the history, the engine's ans is given back
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), H = await open(browser, URL_, C, { settings: { angle: 'rad' } });
  await H.calc('6');
  // the screen of definitions: Save variable, Save function
  const save = (i, name, text) => H.page.evaluate(async ([i, name, text]) => {
    const w = (ms) => new Promise((r) => setTimeout(r, ms)); document.querySelector('#varsbtn').click(); await w(1500);
    const p = document.querySelector('.panel.open'); p.querySelectorAll('details').forEach((d) => { d.open = true; });
    const f = p.querySelectorAll('input'); f[i].value = name; f[i + 1].value = text; p.querySelectorAll('button.primary')[i / 2].click(); await w(1500);
  }, [i, name, text]);
  await H.calc('vz := 1'); await H.calc('6'); // (the button "Variables" is there with a variable)
  await save(0, 'vq', 'ans+1'); await H.back(); await save(2, 'fq', 'x+ans'); await H.back();
  await H.calc('100'); const r1 = await H.calc('vq+fq(1)');
  C.check('DA31', 'Save variable vq = ans+1, Save function fq = x+ans, then 100: vq+fq(1) → 14', String(r1.result) === '14', r1);
  await H.calc('integrate(e^(-x^2)*sin(x^3)/(1+x), 0, 1)'); const a = await H.calc('sqrt(3)');
  await H.page.reload(); await wait(4000);
  await H.calc('kk := ans^2+ans2'); await H.calc('5'); const r2 = await H.calc('abs(kk-3.0722198553350596)*10^12 < 1');
  C.check('DA32', 'after the page is read again: kk := ans^2+ans2 → 3.072219855335…', String(r2.result) === 'true', [a, r2]);
  C.check('DA--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
