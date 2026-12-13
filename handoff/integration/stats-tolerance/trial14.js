// (fix/stats-tolerance, R4-14) ChatGPT's trial of the fourth review (check4.cjs: the histogram with + 4ε, the fences with no margin)
// on values exactly on an edge or a fence as decimals. Usage: node handoff/integration/stats-tolerance/trial14.js
// ChatGPT's R4-14 trial: the histogram with + 4ε (absolute), the box fences with no margin. Cases where a value on an edge or a fence
// (exact as decimals) lands on the wrong side
const E = 4 * Number.EPSILON;
const hist = (xs, w) => { const lo = Math.min(...xs); const start = Math.floor(lo / w + E) * w; return xs.map((x) => Math.floor((x - start) / w + E)); };
for (const [x, w, lo] of [[1000.3, 0.1, 1000.3], [1000.3, 0.1, 999.9], [0.3, 0.1, 0], [7, 0.7, 0], [123.45, 0.05, 100], [2.675, 0.025, 0]]) {
  console.log('hist x', x, 'w', w, 'lo', lo, '→ bin', hist([lo, x], w)[1], 'exact', Math.round((x - Math.floor(lo / w + 1e-9) * w) / w * 1e6) / 1e6);
}
// box: a decimal value exactly on a fence made an outlier
let found = [];
for (let a = 1; a < 300 && found.length < 6; a++) for (let b = a + 1; b < a + 60 && found.length < 6; b++) {
  const q1 = a / 100, q3 = b / 100, iqr = q3 - q1, f1 = q1 - 1.5 * iqr, f3 = q3 + 1.5 * iqr;
  // exact fences in hundredths ×2: (3 q3 − ... ) use integers: F3 = q3 + 1.5 (q3 − q1) = (5 b − 3 a)/200
  const F3 = (5 * b - 3 * a) / 200, F1 = (5 * a - 3 * b) / 200;
  if (F3 > f3) found.push(['upper', q1, q3, 'fence', F3, 'computed', f3]);
  if (F1 < f1) found.push(['lower', q1, q3, 'fence', F1, 'computed', f1]);
}
console.log(found);
