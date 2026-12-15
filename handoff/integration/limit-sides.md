# 左右の極限が違う時は「極限はありません（左、右の値）」（fix/limit-sides、D-031 の残り、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/limit-sides（fix/giac-stop e243e9c の上。もとは 52fbd9a（dbe3639 の上、未提出）を載せ直した）。integration、release、main には入れていない。
指示：D-031（左右の極限が違えば「極限はありません（左、右の値）」、10 言語）。レビュー担当 12-13 21:08・21:35（D-031 の残り fix/limit-sides）。

fix/giac-stop（M02）の上に載せたのは、どちらも casTry の始め（Giac の答えを受け取った直後）を変えるため。統合は fix/giac-stop の後にこのブランチを入れると衝突しない。

## B-10 の表

| ID | 重要度 | 再現（実エンジン・模擬・実機） | 原因 | 直したこと | 変えたファイル | 前後の試験結果 | コミット | 未実施 | 残るリスク |
|---|---|---|---|---|---|---|---|---|---|
| D-031 の残り（B-9 one_sided_limit、800 問の N22） | 中（答えが出ない） | 実エンジン（試験用サーバーの画面、PC 用のエンジンと Giac）：limit(2·\|x\|/x, 0)、floor(x) を 0 で、arctan(1/x)、e^(1/x) が「Unable to find limit.」（日本語「極限を求められませんでした」）。計算メモでも同じ | エンジンは左右で違う極限を求められず、Giac は「the one-sided limits are distinct」（エラー）か undef を返し、どちらも答えにならなかった | Giac に両側の極限がない時（エラー、undef）、左右の片側の極限を Giac に聞き、違う時は「極限はありません（左から −2、右から 2）」（10 言語）。片側に極限がない時、左右が同じ時、比べられない時は前と同じ（何も言わない）。片側を指定した limit(…, 1) や sin(1/x) は前と同じ | app/assets/app.js、i18n 8 言語（文 1 つ） | test-limitsides210 前（integration b58825c）2/5 → 後 5/5。800 問は下 | 259d01d（もとの 52fbd9a を載せ直し。衝突は casTry の始めの 1 か所と関数の並びだけ） | 実機（SH-M26） | sgn(x)・heaviside(x) の 0 での両側の極限は、エンジンが点の値（0、1/2）を答える（前からの誤答。12-13 に報告済み、ここでは変えていない） |

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-cw/qalc-engine、Giac giacbuild/prod/giac-engine-x86_64）

| 試験 | 前（integration b58825c） | 後（このブランチ） |
|---|---|---|
| tests/ui/test-limitsides210.js（5 項目） | 2/5（LS01・LS03・LS04 が ×） | **5/5** |
| test-giacstop210、test-giac210、test-caswrong210、test-casfirst210、test-interiorpole210、test-giaceverywhere210 | — | 4/4、16/16、5/5、7/7、5/5、9/9 |
| 開発用 800 問（spike/cas-eval の run-eval.js と grade.py、development-800-qcalc.json。評価だけに使う 200 問は使っていない） | 正答 794、**誤答 0**、未解答 6（N22。integration b58825c と fix/giac-stop で同じ） | **正答 800**、**誤答 0**、未解答 0。変わったのは N22 の 6 問（未解答 → 正答）だけ |

- LS01 limit(2·|x|/x, 0) → 「The limit does not exist (from the left −2, from the right 2)」、floor(x)（−1 と 0）、arctan(1/x)（−π/2 と π/2）、e^(1/x)（0 と +∞）。
- LS02 前と同じ：limit(3·|x|/x, 0, x, 1) = 3、limit(sin(1/x), 0) は「極限はありません」、limit(sin(x)/x, 0) = 1。
- LS03 日本語・ドイツ語・韓国語の文。LS04 計算メモでも同じ文。

## 画面（WORK-IN-PROGRESS.md の「UI 改良の記録」44）

ui-review/ls-before-*.png → ls-after-*.png（360 ja、320 de ダーク、640 en）。入力欄の下の文が「極限を求められませんでした」から「極限はありません（左から −2、右から 2）」に。前の写真は dbe3639、後の写真は 52fbd9a で撮ったもの（文の出る場所と形は今も同じ）。タップ数は変わらない。

## 未実施

- 実機（SH-M26、Android 16 のデバイス保護 ON）。全体試験（最後に 1 回）。

担当解除：この作業の担当を外す（レビュー待ち）。
