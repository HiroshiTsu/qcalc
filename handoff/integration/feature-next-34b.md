# feature/next-34b：グラフの札の数と点の書き方（GN-1、低）【次の版】

- 担当：QCalc実装6（2026-12-27）。基点：feature/names-231 4cb8e917。計算の値・エンジン・文は変えていない。
- 対象：page/app/0110-giac-2.js（pairText）、0120-giac-3.js、0200-calculus-in-the-2d.js、0230-area.js（short）、app.js、tests/ui/test-graphwritten234.js。

| 所 | 前 | 今 |
|---|---|---|
| 零点・極値の札 | `zero x = -2.5811` と `zero x = −0.4`（マイナスの記号が 2 種類） | どちらも `−` |
| 小数点が「,」の言語の点 | `Max (0,13452, 0,6483)` | `Max (0,13452; 0,6483)` |
| 極限・y(0) の札（小数点が「,」の言語） | `0.5` のまま | `0,5` |
| とても小さい零点 | `1.2346e-7` | `1.2346E−7` |

原因：JavaScript の数を、そのまま文字にしていた。直し：`short()` の 1 か所で、電卓の書き方にする。点は `pairText()` の 1 か所で書く。

試験：test-graphwritten234（4 合格。直す前は 3 不合格）、graphvalues230 の zeros、listorder231、grapharea221、graphlow221、graph200、calcarea200 が合格。npm test・typecheck・ratchet 合格。極限と y(0) の札は、コードを読んで直した（画面では未確認）。全体試験・実機は流していない。
