# fix/svg-nested-221：SVG の図面を、ブラウザーと同じ位置・見え方で読む（SV-6〜SV-11、2.2.1、D-130【3】）

- 担当：QCalc実装4。基点：fix/result-callers-221 caf48035（review/integ-221-u の上）。対象：app/assets/cad.js の readSvg。

| 番号 | 重さ | 場面 | 前 | 後 |
|---|---|---|---|---|
| SV-6 | 中 | 図面の中の `<svg>` の x・y・幅・高さ・viewBox | 見ない。中の図形の位置と大きさが違う | ブラウザーと同じ |
| SV-7 | 中 | `<style>` の display・visibility・stroke・大きさ・transform | 読まない。隠した図形が出て、色と大きさがない | 読む（重み、順、!important、@media print） |
| SV-8 | 中 | 外側の width と height の比が viewBox と違う | 幅だけで縮尺を決める。測った長さが違う | 小さい方の縮尺（none、slice も） |
| SV-9 | 中 | % の大きさ（width="50%"） | 0 と読み、図形が消える（知らせもない） | 入れものの大きさから求める |
| SV-10 | 低 | visibility を子で戻す、色の名前（red）、親の文字の大きさ | 子も消える、色がない、16 px | 引き継ぐ |
| SV-11 | 低 | 大きさのない `<use>` の symbol、`<use>` の svg | viewBox を使わない | 使う |

1. 発生原因：表の「前」のとおり、読む属性を 1 つずつ足してきて、SVG の「入れもの（viewport）」と CSS の決まりがなかった。
2. 根本原因：読まないものがあっても数えず、知らせない（D-130【4】の型）。
3. 既存の試験で見つからなかった理由：試験の図面は 1 段の svg で、`<style>` がなかった。
4. 暫定対策：なし。 5. 恒久対策：入れものは svgFit、CSS は svgRules（ブラウザーに規則を読ませる。表示しない別の文書なので、図面の中身は画面に入らず、通信もない）の 1 か所ずつ。
6. 横展開：root・svg・symbol・use を同じ道で読む。
7. 再発防止試験：tests/ui/test-cadsvgcss221.js（SN01〜SN10。直す前は SN01〜SN07 が不合格）。SN09 は、乱数で作った 400 枚（四角 1,503 個）を、ブラウザー自身の位置（getScreenCTM）と比べる。
8. 効果確認：cadsvgcss221 11、cadsvg221 7、cad200 6、cadm200 8、cadrev200 8、cadfix200 9、cadload221 4、すべて合格。
9. 残存リスク：入れものからはみ出した部分は切り取らず、そのまま描く。塗りも線もない図形は、今までどおり描く。文字の中の tspan の位置は読まない。実機は流していない。
