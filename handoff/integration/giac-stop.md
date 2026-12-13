# = の中止で Giac も止め、中止の後の答えを残さない（fix/giac-stop、B-10 M02、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/giac-stop（integration b58825c から）。integration、release、main には入れていない。
指示：レビュー担当 12-13 21:35（M02）。ChatGPT のレビュー（handoff/reviews/chatgpt-20261213-qcalc/）の M02。

## B-10 の表

| ID | 重要度 | 再現（実エンジン・模擬・実機） | 原因 | 直したこと | 変えたファイル | 前後の試験結果 | コミット | 未実施 | 残るリスク |
|---|---|---|---|---|---|---|---|---|---|
| M02 | 中 | 実エンジン＋模擬（試験用サーバーの画面。エンジンと Giac は PC 用の実物。Giac への要求を画面の中で 4 秒遅らせて、Giac が計算している間に中止を押す）：7 の後に laplace(sin(t), t, s) を中止すると、その後に Giac の答え 1/(s² + 1) が履歴に入り、ans も変わった（ans + 1 = 1 + 1/(s² + 1)）。integrate(x^4 (1 − x)^5, 0, 1)（エンジンの小数の後に Giac の厳密な形）も中止の後に 1/1260 が入った | 「ここをタップで中止」はエンジンにだけ中止を送り、Giac は計算を続けた。Giac の答えが返ると、そのまま ans にして履歴に入れた | 中止で Giac にも中止を送る（Giac への要求が答えを待っている間だけ。Bridge.giacBusy）。casTry は Giac の答えを受け取った後と、ans にする前に中止を確かめ、中止なら何もしない。= の処理は、Giac の道の途中で中止されたら「計算を中止しました」と出し、行を残さず、ans をこの = の前に戻す（ansAgain） | app/assets/app.js、app/assets/engine-bridge.js、tests/server/dev.js（試験用サーバーの画面でも中止が効くように） | test-giacstop210 前 1/4 → 後 4/4（下） | 938ec54（動作）、96d0434（試験用サーバー）、a75b9e9（試験） | 実機（SH-M26）での中止 | 中止の後も、Giac の計算そのものは端末で少し続くことがある（プロセスを止めるまで）。検算・履歴の書き直し・計算メモの Giac の道には中止のボタンがない（今までどおり） |

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-cw/qalc-engine、Giac giacbuild/prod/giac-engine-x86_64）

| 試験 | 前 | 後（このブランチ） |
|---|---|---|
| tests/ui/test-giacstop210.js（新しい、4 項目） | 1/4（GS-- だけ）。integration b58825c に「中止のボタンを試験用サーバーでも効かせる」1 行だけを足して流した（元のままでは試験用サーバーで中止が効かない） | **4/4** |
| test-giac210、test-caswrong210、test-casfirst210、test-casverify210、test-casrules210、test-antigiac210、test-ansonce210、test-giaceverywhere210、test-ansafter210 | — | 16/16、5/5、7/7、12/12、8/8、6/6、6/6、9/9、8/8 |
| 開発用 800 問（spike/cas-eval の run-eval.js と grade.py、打つ式を直した問題集 development-800-qcalc.json。評価だけに使う 200 問は使っていない） | integration b58825c：正答 794、**誤答 0**、未解答 6（N22 の左右の極限） | 正答 794、**誤答 0**、未解答 6。800 問の判定は前とすべて同じ |

- GS01 7 の後、laplace(sin(t), t, s) を Giac の計算中に中止：行は増えず「計算を中止しました」、Giac に中止を送った。
- GS02 その後 ans + 1 = 8（ans は 7 のまま）。中止しなければ laplace は今までどおり行になる。
- GS03 5 の後、integrate(x^4 (1 − x)^5, 0, 1)（エンジンの小数を先に ans にし、Giac の厳密な形を後から）を中止：行は増えず、ans + 0 = 5。
- 中止しない時の動きは変わらない（casTry の中止の確かめは、中止の関数を渡した = の時だけ。渡さない呼び出し（検算、履歴の書き直し、計算メモ）は前と同じ）。

## 未実施

- 実機（SH-M26、Android 16 のデバイス保護 ON）での中止。全体試験（最後に 1 回）。

担当解除：この作業の担当を外す（レビュー待ち）。
