// The alternative texts of the pictures for Google Play (140 characters at most): the headline, the small line, and what is worked out on the picture. node alt.cjs > final/alt-texts.md
const { D } = require('./texts-design.cjs'), { V } = require('./texts.cjs');
const ON = { 1: '1/3 + 1/4 = 7/12', 2: 'x² − 5x + 6 = 0', 5: 'y = √x; z = sin x · cos y', 6: '{inch} = {cm} cm' };
const J = { ja: '。', 'zh-TW': '。' };
let bad = 0; console.log('# 代替テキスト（alt）\n\nalt.cjs が作った。Play Console の画像の「代替テキスト」に入れる。タブレットは、同じ番号の電話の文を使う（t7・t10 の 1〜6 = 電話の 1・2・3・5・6・7）。');
for (const id in D) { const t = D[id], v = V[id], dec = (12.7).toLocaleString(v.locale), sp = J[id] ? '' : ' ', stop = J[id] || '.', join = J[id] || id === 'ko' ? (id === 'ko' ? ' ' : '') : ' ';
  console.log(`\n## ${id}\n`); const row = (n, [a, s], x) => { const h = a.join(J[id] || id === 'ko' ? { 5: ' ', 6: id === 'ko' ? ' · ' : '・' }[n] || join : join), l = ['QCalc: ' + h + (/[?？]$/.test(h) ? '' : stop), s.replace('{vat}', v.vat) + stop, x ? x.replace('{inch}', v.inch).replace('{cm}', dec).replace('{vat}', v.vat) : ''].filter(Boolean).join(sp); if (l.length > 140) { bad++; console.error('too long', id, n, l.length); } console.log(`- ${n}：${l}`); };
  row('大きな絵', t.big, ON[1]); for (const n in t.p) row(n, t.p[n], ON[n]); }
process.exit(bad ? 1 : 0);
