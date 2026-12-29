# BS-1 を 2.3.1 に入れる（fix/bs1-231、QCalc実装4、2026-12-27）

基点：feature/names-231 = 5b9563f24。21:1x に新しい先端 48393bd59 を合わせた（合わせた後に npm test、check の 5 つ、basedigits-n44・hexexp221・moneykept231・copythird231 を流し直して不合格 0。ほかの結果は合わせる前の物）。D-211 の例外として、2.3.1 に入れてよいと返事をもらった（12-27 20:41）。

- 不具合：結果の進数が 12 で近似値の時、A・B の前の 0 が消える。`sqrt(206)` が 12.42957A（正しくは 12.429570A）。2.3.0 も同じ。エンジンと保存した値は正しい。
- 9 項目の記録は feature/next-44 の handoff/integration/next-44.md（BS-1）。直しは同じ物。
- 変わるアプリのファイルは app/assets/app.js だけ（部品は page/app/0090-elements-2.js の 3 か所）。エンジン、core、言葉は変わらない。

## 流した試験（PC の画面と qemu のエンジン）
- npm test 675 合格。check:app・check:core・check:map・check:types・ratchet、failed-not-kept-221・function-names-221・list-args-221 合格。
- 画面：basedigits-n44 13、hexexp221 10、hiddenwide231 4、uifix221 11、walklast221 10、copythird231 9、moneykept231 9。不合格 0。
- 20 万桁：`sqrt(2)`・`pi^2`・`1/7`・`2^600000` の保存した値と画面の文が、5b9563f24 と全部同じ。
- 無作為の式：進数 204、10 進 206 で、値の違いは 0（どちらの組も 288 の予定で、時間の制限で途中まで）。「≈ −1.660 714 285 714 29π」の 1 つは道具が判定できない形で、手で見て正しい。
- sweep221：25 分の制限時間で止まった。そこまでの 66 項目は合格で、残りは流していない（止まった時の 2 件の不合格は、制限時間でブラウザーが閉じたため）。全体試験で最後まで流れる。
- **流していない**：全体試験、実機。
