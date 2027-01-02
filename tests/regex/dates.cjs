// Dates that exist (it-rxb.js, R.dateSrc): every day of 1900 to 2100 and the days that do not exist (0–13 months, 0–32 days), in every order
const { rxb: R } = require('./load.cjs')();
const bad = []; let n = 0; const p2 = (x) => String(x).padStart(2, '0');
const real = (y, m, d) => m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(y, m, 0)).getUTCDate();
for (const order of ['ymd', 'dmy', 'mdy', 'md', 'dm']) for (const [sep, zero, leap] of [['-', 'pad', true], ['/', 'opt', true], ['', 'pad', true], ['.', 'opt', false]]) {
  const p = { order, sep, zero, leap }, src = R.dateSrc(p), re = new RegExp('^(?:' + src + ')$');
  const k = R.read(src).segs; if (k.length !== 1 || k[0].k !== 'date' || k[0].p.order !== order) bad.push(['not read back', p]);
  for (let y = 1900; y <= 2100; y += order.length === 3 ? 1 : 200) for (let m = 0; m <= 13; m++) for (let d = 0; d <= 32; d++) {
    const ok = real(leap && order.length === 3 ? y : 2000, m, d);
    for (const f of zero === 'opt' ? [p2, String] : [p2]) { const s = Array.from(order).map((c) => (c === 'y' ? y : c === 'm' ? f(m) : f(d))).join(sep); n++; if (re.test(s) !== ok && bad.length < 5) bad.push([p, s, ok]); }
  }
}
console.log((bad.length ? 'FAIL ' : 'ok   ') + 'DT01 ' + n + ' dates of 1900 to 2100, those that do not exist too ' + JSON.stringify(bad)); process.exit(bad.length ? 1 : 0);
