// Makes symbols.md (the table of D-054 ①, in Japanese) from the ledger and the measurement. Nothing in the table is typed by hand.
// Usage: node handoff/plan/symbols-d054/tools/render.mjs measured.json ref.json > handoff/plan/symbols-d054/symbols.md
import fs from 'node:fs';
import { ALL } from '../src/ledger.ts';
import { FIELDS } from '../src/types.ts';

const [, , mPath, rPath] = process.argv;
const M = JSON.parse(fs.readFileSync(mPath, 'utf8'));
const R = JSON.parse(fs.readFileSync(rPath, 'utf8'));
const byId = new Map(M.results.map((r) => [r.id, r]));
const mark = { ok: '✓', differs: '△', no: '✗', na: '—' };
const stage = { elem: '小', jhs: '中', hs: '高', univ: '大', adv: '専' };
const kind = { compute: '計算', split: '割れる', notation: '計算しない' };
const iso = { listed: '○', other: '別', absent: '−', unverified: '？' };
const jp = { same: '同', differs: '違', absent: '−' };
const field = { arith: '基本の計算', relation: '関係（等号・不等号）', number: '数と定数', set: '集合', logic: '論理', function: '関数', trig: '三角関数・角度',
  explog: '指数・対数', calculus: '解析（極限・和・微分・積分）', vector: 'ベクトル', matrix: '行列', complex: '複素数', combinatorics: '場合の数',
  probability: '確率・統計', geometry: '図形', greek: 'ギリシャ文字', bracket: 'かっこ', misc: 'その他' };
const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const code = (s) => (s ? '`' + String(s).replace(/`/g, 'ˋ').replace(/\|/g, '\\|') + '`' : '');

function today(e) {
  const m = byId.get(e.id);
  if (!m) return '（未計測）';
  const parts = [];
  for (const d of m.detail) {
    if (d.expect) {
      const bad = d.plain !== 'ok';
      parts.push(code(d.input) + ' → ' + (bad ? '**' + cell(d.got || '（なし）').slice(0, 40) + '**' : cell(d.got).slice(0, 30)) + (bad && d.msgs.length ? '（' + cell(d.msgs[0]).slice(0, 50) + '）' : ''));
      if (d.textbook === 'no' || d.textbook === 'differs') parts.push('教科書：' + code(d.tex) + ' → ' + cell(d.textbookExpr).slice(0, 40));
    } else {
      parts.push('単独 ' + code(d.input) + '：' + (d.probe === 'error' ? 'エラー' : d.probe === 'reads' ? '読む（' + cell(d.parsed).slice(0, 24) + '）' : '何もしない'));
    }
  }
  return parts.join('<br>');
}

const lines = [];
const S = M.summary;
lines.push('# 数学の記号の表（D-054 ①、高校まで＋大学の基礎）', '');
lines.push('この表は台帳（src/ledger.ts）と計測（measured.json）から tools/render.mjs が作る。手で直さない（直すのは台帳）。', '');
lines.push('- 計測した QCalc：' + cell(M.summary.tree) + '（公開中の 2.1.1）。エンジンと Giac はアプリと同じ arm64 の実行ファイル（試験用のサーバー、qemu）。');
lines.push('- 例の答えは mpmath で別に確かめた：' + R.filter((r) => r.ok).length + '/' + R.length + ' 一致（tools/ref.py）。');
lines.push('- 項目 ' + ALL.length + '、字 ' + ALL.reduce((n, e) => n + e.chars.length, 0) + '、例 ' + R.length + '。', '');
lines.push('## 印', '');
lines.push('| 列 | 意味 |', '|---|---|');
lines.push('| 段階 | 小・中・高・大（大学の基礎）・専（専門） |');
lines.push('| 種類 | 計算（QCalc で計算する）、割れる（国・段階・分野で意味が違う。QCalc の決まりを決めて読み方を見せる）、計算しない（書くための記号。計算欄では理由を出す） |');
lines.push('| 規格 | ISO 80000-2:2019（＝ JIS Z 8000-2:2022）に この意味で ○ ある、別 の記号を使う、− ない、？ 規格の本文で未確認 |');
lines.push('| 日本 | 日本の教科書：同 規格と同じ、違 書き方が違う、− 習わない |');
lines.push('| 入力・教科書・表示 | 計測：✓ 正しい答え（表示は描けた）、△ 答えは出るが違う意味、✗ 読めない・後ろを捨てる・エラー、— 例がない |');
lines.push('| キー | その記号のキーがある画面（num・fn・calc・mat・prog。長押しの中は数えていない） |', '');
lines.push('## 計測の合計（' + S.entries + ' 項目）', '');
lines.push('| | ✓ | △ | ✗ | — |', '|---|---|---|---|---|');
for (const k of ['plain', 'textbook', 'display']) lines.push('| ' + { plain: 'ふつうの入力', textbook: '教科書入力', display: '表示（数式の表示）' }[k] + ' | ' + (S[k].ok || 0) + ' | ' + (S[k].differs || 0) + ' | ' + (S[k].no || 0) + ' | ' + (S[k].na || 0) + ' |');
lines.push('', 'キーがある項目：' + S.withKey + '。ふつうの入力とエンジン単独の結果は同じだった（今のページは、これらの記号を書き換えずにエンジンへ送る）。', '');

// the wrong answers first
lines.push('## 間違った答え・読めない記号（2.1.1、例のあるもの）', '');
lines.push('| 記号 | 例 | 期待 | 今の QCalc | 何が起きたか |', '|---|---|---|---|---|');
for (const e of ALL) {
  const m = byId.get(e.id);
  for (const d of (m ? m.detail : [])) if (d.expect && d.plain !== 'ok') lines.push('| ' + cell(e.chars[0]) + ' ' + cell(e.name.ja) + ' | ' + code(d.input) + ' | ' + cell(d.expect) + ' | ' + mark[d.plain] + ' ' + cell(d.got).slice(0, 40) + ' | ' + cell(d.parsed ? 'エンジンの読み：' + d.parsed : '').slice(0, 60) + (d.msgs.length ? '。' + cell(d.msgs.join('；')).slice(0, 80) : '') + ' |');
}
lines.push('');
lines.push('## 教科書入力（mltex.js）で読めない LaTeX', '');
lines.push('| 記号 | LaTeX | 結果 |', '|---|---|---|');
for (const e of ALL) {
  const m = byId.get(e.id);
  for (const d of (m ? m.detail : [])) if (d.tex && (d.textbook === 'no' || d.textbook === 'differs')) lines.push('| ' + cell(e.chars[0]) + ' ' + cell(e.name.ja) + ' | ' + code(d.tex) + ' | ' + mark[d.textbook] + ' ' + cell(d.textbookExpr).slice(0, 50) + (d.textbookGot ? ' → ' + cell(d.textbookGot).slice(0, 30) : '') + ' |');
}
lines.push('');

for (const f of FIELDS) {
  const es = ALL.filter((e) => e.field === f);
  if (!es.length) continue;
  lines.push('## ' + field[f] + '（' + es.length + '）', '');
  lines.push('| 記号 | 名前（読み） | 段階 | 種類 | 規格 | 日本 | 意味 | 入力 | 教科書 | 表示 | キー | 今の QCalc（例 → 答え） |');
  lines.push('|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const e of es) {
    const m = byId.get(e.id) || {};
    const rule = e.meaning.kind === 'split' ? '<br>決まり：' + cell(e.meaning.rule.ja) : e.meaning.kind === 'notation' ? '<br>理由：' + cell(e.meaning.why.ja) : '';
    const note = e.std.note ? '<br>注：' + cell(e.std.note.ja) : '';
    const trap = e.trap ? '<br>落とし穴：' + cell(e.trap.ja) : '';
    lines.push('| ' + e.chars.map(cell).join(' ') + ' | ' + cell(e.name.ja) + '（' + cell(e.reading.ja) + '） | ' + stage[e.stage] + ' | ' + kind[e.meaning.kind] + ' | ' + iso[e.std.iso] + ' | ' + jp[e.std.jp]
      + ' | ' + cell(e.summary.ja) + rule + note + trap + ' | ' + mark[m.plain || 'na'] + ' | ' + mark[m.textbook || 'na'] + ' | ' + mark[m.display || 'na'] + ' | ' + cell((m.keys || []).join(' ')) + ' | ' + today(e) + ' |');
  }
  lines.push('');
}
process.stdout.write(lines.join('\n') + '\n');
