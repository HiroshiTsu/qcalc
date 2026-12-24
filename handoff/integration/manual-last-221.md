# feature/manual-last-221：説明書 10 言語を 12-22 の直しに合わせる（文だけ）

- 担当：QCalc実装4。基点：review/integ-221-z 7c87b404。触ったもの：manual/src の 10 言語と、build.py で作る app/assets/manual・docs/manual。写真と PDF は QCalc実装5 が後で作る。

| 節 | 直した文 |
|---|---|
| new-2-2-1 | 読み方に `√\|-16\|` = 4。#12・統計・グラフは全部の桁の値 |
| reading | かっこのない log（`log x + 1`）。\|…\|・!・% の行を 1 つ（`2\|-3\|+1`、`5\|3`、`sin(0.5)!`、`sin(0.5!)`、`5%3`、`5% × 3`） |
| number-format | 道具の数の並びでは桁を区切らない |
| cad-open | 読めなかった物・描けなかった物の知らせ |
| calculus | 使えない Giac の命令 |
| hist-refs | #12 は全部の桁の値。グラフ・図形から残した値も |
| 教科書入力 | **食い違いの直し**：`mod` は今は描ける。`\|x\|` も fix/draw-bars-221 で描ける。描けない例は単位の換算だけにした |
| de の number-format | Ihres → deines（du にそろえた） |

- **入れる順：fix/bars-joined-221 の後（または一緒）。** 縦棒の 3 つの例と、教科書入力の \|x\| は、束 z だけでは文と合わない（束 z の `√|-16|` は −16）。
- **NG-5（review/qcalc-impl4-night）が直るまで**、「グラフや図形から残した値も全部の桁」は、丸めて末尾が 0 の整数で見せた値では合わない。
- 例の確かめ（PC の試験サーバー、画面で打って =）：縦棒の例は fix/reading-bars-221 6671253b と fix/draw-bars-221 cbdf7ece で、ほかは束 z で。小数点「.」と「,」の両方。`sin(0.5)!` 0.88574、`sin(0.5!)` 0.77469 は別に計算した値とも一致。小数 2 桁の設定で `1/7`（0.14）→ `#1 × 7` = 1。グラフ・図形の値は test-fullvalue221 8/8。道具の並びは algo の探索木で 3 つの書き方。CAD の知らせは DXF で位置と文。
- 流した試験：build.py --check、test-manual200 23/23、address-forms。実機は流していない。
