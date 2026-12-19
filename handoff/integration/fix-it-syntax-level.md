# fix/it-syntax-level（2.2.0、12-19、QCalc実装）

- 基点：integration/2.2.0 7248f94。対象：app/assets/it.js の 2 行、tests/ui/test-sets200.js（SE08 を足した）。
- 見つけた経緯：R1 のラチェット（core/tools/ratchet.mjs、refactor/r1-foundation）が、ページの文法の水準（`?.`・`??`・`#` を使わない、design-review-2 #2）を自分のスクリプト全部で数えたところ、it.js に `??` が 2 つあった。今までの検査（build-core の水準の検査）は qalc-core.js だけを見ていた。

### SYN-01（P1、原因の種類：主 O、副 —）IT の道具の it.js に、ページの文法の水準にない `??` が 2 つあった

1. 発生原因：it.js の集合の道具が C のコードを書く所（setCode の cx、707 行と 712 行）で `bit.get(…) ?? '?'` と `bit.get(…) ?? 0` を使っていた。`??` は Chrome 80（2020 年）からの文法で、それより古い WebView では it.js 全体が読めず、IT の道具が全部開かない。
2. 根本原因：文法の水準（`?.`・`??`・`#` を使わない）は design-review-2 で決めたが、検査は core の生成物（qalc-core.js）にだけ付いていて、手で書くページのスクリプト（app.js、it*.js、cad.js ほか）には自動の検査がなかった。2.0.0（12-06、bd037dc）で入った。
3. 既存の試験で見つからなかった理由：画面の試験は新しい Chromium（Playwright）で流すので `??` が動き、SE05 は C のコードの形を正規表現で見るだけで ∈・∉ の行を通っていなかった（M3：環境が 1 つだけ）。
4. 暫定対策：`bit.get(k) ?? x` を `bit.has(k) ? bit.get(k) : x` に替えた（bit は要素から 0 始まりの番号への Map で、値は null にも undefined にもならないので、同じ値になる）。
5. 恒久対策：
   (a) R1 のラチェット（core/tools/ratchet.mjs の syntax）が、自分のスクリプト 28 本の `?.`・`??`・`??=`・`#` を構文の木で数え、1 つでもあれば CI を落とす。
   (b) 該当なし（値を作る不具合ではない）。
   (c) SE08：∈・∉ の C を gcc でコンパイルして動かし、要素のビットが出ること。
6. 横展開：ラチェットで自分のスクリプト 28 本（app.js、it*.js 18 本、cad.js、cadp.js、ar.js、cas.js、engine-bridge.js、math3d.js、mathview.js、mltex.js、realview.js、tech.js）を全部数えた。ほかは 0。生成物の qalc-core.js は build-core.mjs が確かめている。i18n-*.js は辞書だけ。
7. 再発防止試験：test-sets200 SE08（3 ∈ A ∩ C → 1、7 ∈ A → 0、7 ∉ A → 1）。直す前のコードも新しい Chromium では通る（文法の違いは古い WebView でだけ出るので、試験はラチェットの syntax が受け持つ）。正常な対照：SE01〜SE07。
8. 効果確認：ratchet の syntax が it.js 2 → 0。test-sets200 9/9（直した後、PC の模擬サーバー 8910、新しいエンジン engine-x86-211）、直す前のコード（サーバー 8904）でも SE08 は同じ 1・0・1。古い WebView（Chrome 79 以前）の実機では未確認。
9. 残存リスク：ラチェットは `?.`・`??`・`#` だけを見る。ほかの新しい文法（`.at()`、`Object.hasOwn` などの新しい関数、正規表現の新しい印）は見ていない。関数の有無は文法では分からないので、minSdk 24 の古い WebView での確かめはオーナーの実機の範囲外（未確認）。

## 試験

| 試験 | 結果 |
|---|---|
| tests/ui/test-sets200.js（直した後、8910） | 9 passed, 0 failed |
| tests/ui/test-sets200.js の SE08（直す前、8904） | PASS（同じ 1・0・1） |
| 未実施 | 全体試験（公開の前に GitHub で 1 回）、古い WebView の実機 |
