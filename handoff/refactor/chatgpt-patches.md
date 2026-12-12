# ChatGPT のパッチ 2 つの取り込み（2026-12-12、Claude 指示役）

- ブランチ：refactor/chatgpt-patches（integration/2.0.1-codex 5705a19 から）
- もと：ChatGPT が作ったパッチ（qcalc-refactoring-01.patch、qcalc-refactoring-02-bridge-tests.patch）。オーナーが添付したもの。
- 2.0.1 には入れない（決定 D-001、2.0.1 の全体試験をやり直さないため）。release/2.0.1 を作った後で integration に入れる。

## 中身

1. app/assets/mathview.js：動作を変えない整理（ChatGPT のパッチ 01 のまま）。
   - 構造として描くトークン（分数の「/」、べきの「^」、√ の名前と括弧など）をたどる処理が 2 か所に重複していたのを、forEachStructuralToken にまとめた。
   - toTeX の中で「足りない ) を足して tokenize と parse をする」処理を、同じことをしている read() の呼び出しに替えた。read() の中身は消した処理と同じ（深さを数え、最大 20 個の ) を足し、空なら null）。
2. tests/ui/test-mathview-refactor.js：変更の前と後の QMath（toTeX、stops、backspace）を 145 式・5 種類の数の書き方で比べる試験（ChatGPT のパッチ 01）。
3. tests/ui/test-engine-bridge.js：通信（engine-bridge.js）の試験（ChatGPT のパッチ 02）。統合版の通信は応答のたびにタイマーを解放するので、偽の時計に clearTimeout を足し、タイマーが残らないことを確かめる BR13 を加えた。

## 試験（12-12 21:45〜、この作業環境で実行）

| 試験 | 結果 |
|---|---|
| node tests/ui/test-mathview-refactor.js HEAD（基準 5705a19） | 145 式、5,141 件の比較がすべて同じ |
| node tests/ui/test-mathview-refactor.js（基準 d98bd38） | 同上（mathview.js は d98bd38 と統合版で同じ） |
| node tests/ui/test-engine-bridge.js | 13 項目合格（BR01〜BR13）。パッチのままでは clearTimeout がなく BR01 で止まったので、試験の側を直した |
| test-boot200 | 7 合格、0 失敗 |
| test-entry200 | 5 合格、0 失敗 |
| test-comma200 | 4 合格、0 失敗 |
| test-graph200 | 13 合格、0 失敗 |
| test-review201（英語・日本語） | 各 10 合格、0 失敗 |
| tests/phase4/precision.sh（20 万桁、QEMU） | PASS 200000 digits（基準と同じ sha256） |

画面試験は、PC の試験用サーバー（QEMU で arm64 のエンジンを動かす）で流した。

## 未実施

- 全体試験（約 3,000 項目）、APK・AAB、実機（SH-M26、デバイス保護 ON）。integration に入れる時と、次の版の AAB の前に流す。

## レビュー

- ChatGPT が書いたコードを、指示役（Claude）が読んで確かめた。read() が消した処理と同じであること、トークンをたどる順番（先に親、後で子。後から書いたものが残る）が変わっていないことを確認した。
