// The words of the new scenes of the nine listings as a list to be read (words-new-scenes.md).   Usage: LONG=es-ES,en-US,pt-BR,de,fr,it,id,ko,zh-TW node list.cjs
const M = require('./more.cjs'), N = { digits: '0:13 の 1 コマ', it: '0:27 の 1 コマ', d9: '20 万桁', d10: 'サブネットと SLA', d11: '2 進数と浮動小数点数', d12: 'ソート', d13: '正規表現', d14: 'ボーレート' };
const f = (s) => s.replace(/\u00a0/g, ' ').replace(/\n/g, ' ⏎ ').replace(/\|/g, '\\|');
let o = '# 新しい場面の言葉（9 言語、2026-12-27）\n\n元は tools/more.cjs の NEW（直すのは元の方。この一覧は tools/list.cjs で作る）。QCalc実装2 が読んだ直し（WORDS-231-2.md の 6）は入れた。まだ撮っていない。\n';
for (const l of process.env.LONG.split(',')) { const m = M[l]; o += `\n## ${l}\n\n- 題：${m.t}\n- 説明の始め・終わり：${m.i.join(' … ')}\n- 目次：${m.c.join(' ／ ')}\n\n| 場面 | 見出し | 小さい行 | 字幕 |\n|---|---|---|---|\n` + Object.keys(N).map((k) => `| ${N[k]} | ${f(m.d[k][0])} | ${f(m.d[k][1])} | ${m.say[k].map(f).join('<br>')} |`).join('\n') + '\n'; }
require('node:fs').writeFileSync(require('node:path').join(__dirname, '../words-new-scenes.md'), o);
