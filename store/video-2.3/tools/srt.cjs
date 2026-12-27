// The subtitle file of the long video and the times of its parts, from the times compose.py wrote.
// Usage: node srt.cjs <…-long-times.json> <listing> <out.srt>
const fs = require('node:fs'), [TF, ID, OUT] = process.argv.slice(2), T = JSON.parse(fs.readFileSync(TF, 'utf8')), M = require('./more.cjs')[ID];
const at = (f) => { const ms = Math.round(f * 1000 / 30), p = (n, w) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000), 2)}:${p(Math.floor(ms / 60000) % 60, 2)}:${p(Math.floor(ms / 1000) % 60, 2)},${p(ms % 1000, 3)}`; };
const { bad } = require('./breaks.cjs'), cues = [];
for (const [k, [start, n, cards = []]] of Object.entries(T)) { const s = M.say[k], a = start + 4, z = start + n - 2; if (!s) throw new Error('no line for ' + k);
  if (s.length === 1) cues.push([a, z, s[0]]); else { const c = start + Math.min(Math.max(cards.length > 1 ? cards[cards.length - 1] - 20 : cards[0] || n / 2, n * .35), n - 75); cues.push([a, c - 2, s[0]], [c, z, s[1]]); } }
const CJK = ID === 'ja' || ID === 'zh-TW';
const wrap = (s) => { if (CJK) { const w = Array.from(s).reduce((n, c) => n + (c > '\u2e80' ? 1 : .5), 0); if (w <= 20) return s; const c = [...s.matchAll(/[、。：，，）]/g)].map((m) => m.index + 1).filter((i) => i >= 5 && i < s.length - 3 && !/[、。：，，）]/.test(s[i])); if (!c.length) return s; const b = c.reduce((x, y) => (Math.abs(y - s.length / 2) < Math.abs(x - s.length / 2) ? y : x)); return s.slice(0, b) + '\n' + s.slice(b).trimStart(); } s = s.replace(/ ([=+−·]) /g, '\u00a0$1\u00a0').replace(/ ([:;])/g, '\u00a0$1').replace(/(\d) %/g, '$1\u00a0%'); if (s.length <= 42) return s; const m = s.length / 2; let b = -1, best = 1e9; // (not between a number and what it counts, nor after an article or a preposition)
  for (let i = 0; i < s.length; i++) if (s[i] === ' ') { const q = Math.abs(i - m) + (bad(s.slice(0, i), s.slice(i + 1)) ? 100 : 0) + (/[.,:;]$/.test(s.slice(0, i)) ? -6 : 0) + (Math.max(i, s.length - i) > 48 ? 40 : 0); if (q < best) { best = q; b = i; } } return s.slice(0, b) + '\n' + s.slice(b + 1); };
fs.writeFileSync(OUT, cues.map((c, i) => `${i + 1}\n${at(c[0])} --> ${at(c[1])}\n${wrap(c[2])}\n`).join('\n'));
console.log(Object.entries(T).map(([k, [s]]) => k + ' ' + Math.floor(s / 1800) + ':' + String(Math.floor(s / 30) % 60).padStart(2, '0')).join('  '));
const wrong = cues.flatMap((c) => { const l = wrap(c[2]).split('\n'); return l.slice(1).map((x, i) => bad(l[i], x)).filter(Boolean); }); if (wrong.length) { console.log(ID, 'SUBTITLES BROKEN AT A WRONG PLACE:', wrong.join(' | ')); process.exit(1); }
