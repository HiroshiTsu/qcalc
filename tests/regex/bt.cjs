// The matcher that goes back (it-rxbt.js) against JavaScript's RegExp: random expressions with looks, \1, lazy repeats: the matches, their
// places and their groups. node tests/regex/bt.cjs [--n 20000]
const { conv: C, w, bt: BT } = require('./load.cjs')(); void w;
const N = Number((process.argv.join(' ').match(/--n (\d+)/) || [])[1] || 20000);
const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let done = 0, cmp = 0, hits = 0, slow = 0; const bad = [];
for (let seed = 1; done < N && bad.length < 6; seed++) {
  const r = rng(seed), pick = (a) => a[Math.floor(r() * a.length)];
  const q = () => pick(['', '', '', '*', '+', '?', '{2}', '{1,3}', '*?', '+?', '??', '{0,2}?']);
  const g = (d) => { const x = r(); if (d <= 0 || x < 0.3) return pick(['a', 'b', '[ab]', '[^a]', '.', '\\w', 'é', '-']) + q(); if (x < 0.55) return g(d - 1) + g(d - 1); if (x < 0.65) return '(?:' + g(d - 1) + '|' + g(d - 1) + ')' + q(); if (x < 0.8) return '(' + g(d - 1) + ')' + q(); if (x < 0.86) return '(?=' + g(d - 1) + ')'; if (x < 0.92) return '(?!' + g(d - 1) + ')'; if (x < 0.95) return '(?<=' + pick(['a', 'b', 'ab', '[ab]-', 'a|b-']) + ')'; if (x < 0.97) return '(?<!' + pick(['a', 'b', 'ab']) + ')'; return pick(['\\b', '\\B', '^', '$']); };
  let e = g(4); if (/\((?!\?)/.test(e) && r() < 0.5) e += '\\1' + q();
  let t, re; try { t = C.rxParse(e); re = new RegExp(e, 'gu'); } catch (x) { continue; }
  let M; try { M = BT.compile(t, { js: true }); } catch (x) { if (x.large) continue; throw x; }
  done++;
  for (let k = 0; k < 12; k++) {
    const s = Array.from({ length: Math.floor(r() * 9) }, () => pick(['a', 'b', 'a', '-', 'é', ' ', '\n'])).join('');
    const want = [...s.matchAll(re)].map((m) => [m.index, m.index + m[0].length].concat(m.slice(1).map((y) => (y === undefined ? null : y))));
    let got; try { const x = BT.matches(M, s, false, 1000, 400000); got = x.list.map((m) => [m.s, m.e].concat(Array.from({ length: M.G }, (y, i) => (m.caps[2 * i + 2] < 0 || m.caps[2 * i + 3] < 0 ? null : String.fromCodePoint(...x.cps.slice(m.caps[2 * i + 2], m.caps[2 * i + 3])))))); } catch (x) { if (x.steps) { slow++; continue; } throw x; }
    cmp++; if (want.length) hits++;
    if (JSON.stringify(want) !== JSON.stringify(got)) { bad.push([seed, e, s, want, got]); break; }
  }
}
console.log((bad.length ? 'FAIL ' : 'PASS ') + 'BT01 ' + done + ' expressions, ' + cmp + ' strings (' + hits + ' with a match, ' + slow + ' stopped by the limit): the places and the groups of RegExp ' + JSON.stringify(bad).slice(0, 1200));
process.exit(bad.length ? 1 : 0);
