# fix/before-note-220：10 進で計算した値にも「JavaScript で計算した値です（有効 15 桁ほど）」と出ていた（QCalc実装、2026-12-20）

- 担当：QCalc実装。依頼：レビュー担当 12-20 18:56（オーナーの決定 ①②）。基点：integration/2.2.0 e9fc8f7d。
- 見つけた所：最後の試験（f587d6d）の test-roundedvalues210 の 6 件の失敗。原因を調べると、試験の古い期待値だけでなく、画面の文にも誤りがあった（①）。
- 直し方：落ちる試験を先に書いた（tests/refactor/before-note.cjs、2 件。e9fc8f7 では 0/2）。新しい文は作らず、10 言語の訳もそのまま。
- CI に before-note.cjs を足した。
- 通した試験：before-note 2/2、money-review220 6/6、keep-exact 2/2、input-review-220 18/18、history-review-220 40/40（Node の vm）。test-roundedvalues210 17/17、test-sharemark122 12/12、test-ansprec201 15/15（試験用のサーバー：PC のエンジン x86-new と Giac）。ratchet・parts・types は上がっていない（parts.md は行の範囲だけが変わった）。

## ① 10 進で計算した値の「丸める前」に、JavaScript の行が出る（MEDIUM、原因の種類：主 S）〔継続〕

1. 発生原因：0510 の beforeNote は、「丸める前：…」の下に、いつも「JavaScript で計算した値です（有効 15 桁ほど）」の行を足していた。
   - 道具の多く（割合、単価など）は、D-060【３】から 10 進で計算する（fmtDigitsDec）。その値の丸める前は 20 桁ほどある（33.333333333333333333 %）。
   - そのため、20 桁の値の下に「有効 15 桁ほど」「JavaScript で計算」と、事実と違う文が出ていた。
2. 根本原因：shownBefore に 10 進の値の道（fix/pilot-price-split-reading、QRF-02）を足した時、丸める前の値が何で計算されたかを、シートに伝える手段を作らなかった。
   - beforeNote の文は、道具がすべて JavaScript の数で計算していた 2.1.0 の時の前提のままだった。
3. 既存の試験で見つからなかった理由：M2（文の有無を確かめる試験の期待値が古い前提のままだった）。
   - test-roundedvalues210 の RV04 は「JavaScript」の文があることを期待していた。10 進になった後、試験は 15 桁の値の所で落ちていた。
   - そのため、文の誤りは、値の桁の違いに隠れて見えなかった。
4. 暫定対策：このブランチのコミット。
5. 恒久対策：
   (a) 0430 の shownBefore に 3 つ目の引数 how を足した。JavaScript の数の道で値を返す時だけ how.js = true にする。10 進の道（文字列の値）と shownBeforeValue（row.exact の 10 進）は付けない。
   (b) 0440（道具の行）と 0470（統計の行、2 つの値の行）は、how.js を o.js として valueSheet と resultSheet に渡す。
   (c) 0510 の beforeNote(full, expr, js)：js の時だけ JavaScript の行を出す。「丸める前：…」と「設定の有効桁数で求めるには…」の行は前と同じ。
6. 横展開：o.full を渡す所をすべて見た（0440 の 430 行、0470 の 402 行と 417 行の 3 か所だけ）。beforeNote を呼ぶのは valueSheet と resultSheet だけ。
   - JavaScript の数のままの値（統計の平均、ローンの利息など）は、前と同じく JavaScript の行が出る（RV07、RV12）。
7. 再発防止試験：
   - before-note.cjs BN1：10 進の値（fmtDigitsDec の記録）は how.js なし、JavaScript の数（fmtDigits の記録）は how.js = true。
   - before-note.cjs BN2：beforeNote は JavaScript の値だけに行を出す。値がなければ何も出さない。
   - test-roundedvalues210：RV04・RV05・RV08・RV09 は JavaScript の行がないこと、RV12 は統計の平均にあることを確かめる。
8. 効果確認：before-note.cjs は直す前 0/2、直した後 2/2。test-roundedvalues210 は 17/17。
   - 画面の文（RV04）：「A is … % of B = 33.333 % / Before rounding: 33.333333333333333333 % / For the digits of the precision setting, …」。JavaScript の行はない。
   - 統計（RV12）：「Mean = 1.67 / Before rounding: 1.66666666666667 / Worked out in JavaScript (about 15 significant digits).」。
9. 残存リスク：
   - 1 つの行の値を、10 進と JavaScript の数の両方で計算する道具はない（今の 3 か所はどちらか一方）。今後そういう行を作る時は、how を渡すこと。
   - 「設定の有効桁数で求めるには、式を入力欄に入れてください。」の行は、10 進の値でも出る（オーナーの決定の範囲外。設定の桁数が 20 桁より多い時は、今も役に立つ）。

### 画面の前後（ui-review/）

- 問題：割合の道具で 1 と 3 を入れ、答え（33.333 %）をタップしたシートに、20 桁の値の下で「JavaScript で計算した値です（有効 15 桁ほど）」と出ていた。
- 対策：10 進で計算した値では、その行を出さない。ほかの行とボタンは同じ。
- 画面：tests/ui/shots-rounded210.js の rv-sheet。前は f587d6d、後は 9022e4a（どちらも試験用のサーバー、PC のエンジン x86-new と Giac）。
  - rv-sheet-note220-before-360-ja.png ／ rv-sheet-note220-after-360-ja.png（360 × 740、日本語）
  - rv-sheet-note220-before-320-de-dark.png ／ rv-sheet-note220-after-320-de-dark.png（320 × 640、ドイツ語、ダーク）
  - rv-sheet-note220-before-640-en.png ／ rv-sheet-note220-after-640-en.png（640 × 900、英語）
- タップ数：変わらない（答えをタップしてシートを開く 1 回）。シートの文が 1 行短くなった。

## ② 古い期待値の試験 3 本（オーナーの決定 ②）

### test-roundedvalues210（RV04、RV05-pre、RV05、RV08、RV09、RV10。RV12 に 1 つ確かめを足した）

- 変えた理由：
  - 割合の道具は D-060【３】（refactor/tools-decimal）から 10 進で計算する。丸める前の値は、道具が持つ桁（20 桁）になった。
    - 15 桁の 33.3333333333333 % ではなく、33.333333333333333333 %。とても小さい値は 0.0000033333333333333333333 %。
  - RV10：QRF-33（ChatGPT の 2.2.0 のレビュー）から、道具の値を履歴に入れると、丸める前の値を持つ。
    - 2 桁（33.33 %）で入れた行の #1 × 1 は、その正確な値 1/3（≈ 0.3333…）になる。前は表示の 0.3333 だった。
    - 入れた行そのもの（33.33 %）が、桁を変えても変わらないことは、前と同じに確かめる。
- 根拠：
  - f587d6d の最後の試験の失敗の値：RV04 の title が「Before rounding: 33.333333333333333333 %」、RV10 の h3 が「1/3 ≈ 0.333333333…」。
  - QRF-33 の記録（handoff/integration/fix-qrf-money.md）。
  - D-060【３】の決定（道具の 10 進の値）。
- 試験の頭の説明にも、この理由を書いた。

### test-sharemark122 SM07

- 変えた理由：D-060【１】（refactor/i18n-ids）から、文は tr('t.<ID>', '英語', '日本語') の形で書く。
  - 試験は tr('GIF and pictures at full resolution' の形だけを探していたので、文があっても見つからず落ちていた。
  - ID のある形を先に、ない形も前と同じに探す。
- 根拠：app.js に tr('t.gif-and-pictures-at-full.cc3895', 'GIF and pictures at full resolution' がある。「GIF and pictures without the mark」は 0 件（前と同じ）。

### test-ansprec201 AP07

- 変えた理由：set_ans は、起動の時でも、ans を初めて使う時でもよい（オーナーの決定 ②。AP01、AP04、AP05 と同じ決まり：fix/ans-restore、MEDIUM-1）。
  - 前の AP07 は、送ったものを「ans」の前に読んでいた。
  - 2 本の画面の試験を同時に流すと、set_ans が ans を使う時に送られて、1 回落ちた。1 本だけで流すと 2 回とも通った。ans の値は正しかった。
  - 今は「ans」の後に読む。200,000 桁の set_ans が 1 つ送られていることを確かめる。
- 根拠：f587d6d の最後の試験の AP07 の失敗（同時に流した時だけ）と、1 本だけで流した 2 回の合格。今回の 1 本の実行：PASS、1 + 1 が 22 ms、ans 199,999 桁、送ったもの 1 つ（precision 200000）。
