// The alternative texts of the pictures for Google Play (140 characters at most): the headline, the small line, and what is worked out on the picture. node alt.cjs > final/alt-texts.md; those of the two pictures of D-202: node alt.cjs add > add-1227/alt-texts.md
const { D } = require('./texts-design.cjs'), { V } = require('./texts.cjs');
const ON = { 1: '1/3 + 1/4 = 7/12', 2: 'x² − 5x + 6 = 0', 5: 'y = √x; z = sin x · cos y', 6: '{inch} = {cm} cm' };
const J = { ja: '。', 'zh-TW': '。' };
let bad = 0; const add = process.argv[2] === 'add', out = []; console.log('# 代替テキスト（alt）\n\nalt.cjs が作った。Play Console の画像の「代替テキスト」に入れる。' + (add ? 'タブレットも同じ文。' : 'タブレットは、同じ番号の電話の文を使う（t7・t10 の 1〜6 = 電話の 1・2・3・5・6・7）。custom- の 4 つは、タブレットも電話と同じ番号。'));
const line = (n, l) => { if (l.length > 140) { bad++; console.error('too long', n, l.length); } return l; }, MAIN = {};
for (const id in D) { const t = D[id], v = V[id], dec = (12.7).toLocaleString(v.locale), sp = J[id] ? '' : ' ', stop = J[id] || '.', join = J[id] || id === 'ko' ? (id === 'ko' ? ' ' : '') : ' ';
  if (!add) console.log(`\n## ${id}\n`); const row = (n, [a, s], x) => { const h = a.join(J[id] || id === 'ko' ? { 5: ' ', 6: id === 'ko' ? ' · ' : '・' }[n] || join : join), l = line(id + ' ' + n, ['QCalc: ' + h + (/[?？]$/.test(h) ? '' : stop), s.replace('{vat}', v.vat) + stop, x ? x.replace('{inch}', v.inch).replace('{cm}', dec).replace('{vat}', v.vat) : ''].filter(Boolean).join(sp)); MAIN[id + n] = l; if (!add) console.log(`- ${n}：${l}`); };
  row('大きな絵', t.big, ON[1]); for (const n in t.p) row(n, t.p[n], ON[n]); }
// the custom listings and the two pictures of D-202 (texts-custom.cjs): what each card answers, in English (Spanish) and Japanese
const X = require('./texts-custom.cjs'), VAL = { digits: ['π: 200000', 'π を 200000 桁'], subnet: ['10.20.0.0/22: 4 {subnets}', '10.20.0.0/22：サブネット 4 個'], bases: ['255 = 11111111 (2)', '255 = 11111111 (2)'], circuit: ['Y = (A ∧ B) ∨ ¬C', 'Y = A・B + C̄'], karnaugh: ['(¬B ∧ ¬D) ∨ (B ∧ D)', 'B̄・D̄ + B・D'], regex: ['\\d{4}-\\d{2}-\\d{2}: 2026-12-27', '\\d{4}-\\d{2}-\\d{2} は 2026-12-27 に一致'], compl: ['−5 = 1111 1011', '−5 = 1111 1011'],
  dxf: ['Diameter = 32 mm. QCalc Pro', '直径 = 32 mm。QCalc Pro'], step: ['80 × 50 × 10 mm. QCalc Pro', '80 × 50 × 10 mm。QCalc Pro'], profile: ['Weight ≈ 109.497 g. QCalc Pro', '重さ ≈ 109.497 g。QCalc Pro'], solid: ['Volume ≈ 1696.46 L', '体積 ≈ 1696.46 L'], protractor: ['60.0°', '60.0°'] };
for (const kind of add ? ['add'] : ['it', 'cad']) for (const id of add ? ['ja', 'es-419'] : ['en-US', 'ja']) { const d = X.D[id], ja = id === 'ja', stop = ja ? '。' : '.', sp = ja ? '' : ' ', text = (n, [a, s], x) => line(kind + id + n, ['QCalc: ' + a.join(sp) + stop, s + stop, x || ''].filter(Boolean).join(sp));
  console.log(`\n## ${add ? '' : 'custom-' + kind + '-'}${id}\n`); if (!add) console.log(`- 大きな絵：${text(0, d.big[kind])}`);
  X.K[kind].p.forEach((e, i) => { const n = e.n || i + 1; console.log(`- ${n}：` + (e.main ? MAIN[id + e.main] : text(n, d.p[e.t || e.k], VAL[e.k][ja ? 1 : 0].replace('{subnets}', id === 'es-419' ? 'subredes' : 'subnets')))); }); }
process.exit(bad ? 1 : 0);
