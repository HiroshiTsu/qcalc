# fix/result-rounding（QRF-26・QRF-27・QRF-30、2.2.0、12-19、QCalc実装）

- 指示：レビュー担当 12-19 21:55【１】（Result 型で QRF-27・QRF-30 を直す。直す前に落ちる試験を先に）、【２】（QRF-26）。基点：integration/2.2.0 c350b8f。
- 対象：core/src/numbers.ts（fitsShown の丸め方）、core/src/result.ts（roundingOf）、core/src/history.ts（shownHow の型）、core/src/engine.ts・numbers.ts（指数の数の印）、page/app/0510-result-actions.js（keepResult）、0550-export.js（履歴の CSV）、0430-display-digits-per-screen.js（shownBeforeValue）、0440-everyday-calculations.js（道具の行）。

### QRF-30（P1、原因の種類：主 D、副 P）表示を切り捨て・切り上げで丸めた値は、履歴のファイルから読み戻すと #n の値を失った

1. 発生原因：まとめた桁の設定（solids の組）は丸め方に切り捨て・切り上げを選べる。道具の値 2.785561 を小数 2 桁の切り捨てで 2.78 と表示して履歴に残し、履歴を書き出して読むと、parseHistoryFile の histValueFits → fitsShown が「表示の四捨五入の範囲（±0.005）」だけを見るので、値 2.785561 を捨て、#n は 2.78 を使った。
2. 根本原因：表示の丸め方を値（行）が持っていなかった。fitsShown は四捨五入を前提にした（パイロットの記録で「残るリスク」とした）。
3. 既存の試験で見つからなかった理由：CSV の行き帰りの試験（test-csvkept210 ほか、history-csv HC05）は四捨五入の表示だけを使った（M2）。
4. 暫定対策：下のコミット。
5. 恒久対策：(a) 行が丸め方を持つ：keepResult が値と表示から丸め方を求め（QalcCore.result.roundingOf：四捨五入で合えば near、だめなら down か up）、near でない時は h.shownHow に残す (b) 履歴のファイルの「QCalc 2.1 kind」の列に down・up の語を書き、読む時は fitsShown(値, 表示, その丸め方) で確かめる。2.1 の形のファイル（語なし）は今までどおり四捨五入 (c) result-fixes RR01〜RR03、rounding.test.ts。
6. 横展開：バックアップの JSON は行をそのまま持つので shownHow も残る（試験は未実施）。値段・割り勘の画面の桁（まとめた組の外）は四捨五入だけ（digitsChosen が 'half' を返す）。
7. 再発防止試験：result-fixes RR01（切り捨て：直す前は読み戻しで値なし）、RR02（切り上げ、四捨五入は前と同じ）、RR03（2.1 のファイルは前と同じ）。core：rounding.test.ts（fitsShown の down・up、符号、0、整数の末尾の 0、roundingOf、乱数の 1〜20,000 桁）。
8. 効果確認：result-fixes 直す前 1/3 → 後 3/3（PC の Node、page-vm）。
9. 残存リスク：Number で計算する道具の値（exact.input が 17 桁まで）は、その文字の桁で丸め方を求める。画面で丸め方を選んで残した行を、選ぶ前の版の QCalc で読むと、語を知らないので四捨五入で確かめる（値を捨てる）。

### QRF-27（P2、原因の種類：主 D、副 —）同じ表示の行が 2 つあると、どちらも「丸める前の値」を出さなかった

1. 発生原因：道具の行をタップした時の「丸める前：…」は、shownBefore が表示の文字で digitsSeen を探して作る。割り勘を有効 1 桁にすると、切り上げの 3,400円 と切り捨ての 3,300円 が両方「3,000円」になり、同じ文字に 2 つの値があるので、どちらも null にした。
2. 根本原因：行が自分の正確な値（row.exact、QRF-03 で入れた）を持っているのに、表示の文字から値を探していた。
3. 既存の試験で見つからなかった理由：test-priceshown210 は表示が 1 つずつ違う場合だけ（M2）。
4. 暫定対策：下のコミット。
5. 恒久対策：(a) 正確な値（10 進の文字）を持つ行は、その値から「丸める前」を作る（shownBeforeValue：表示の数が値と違う時だけ）。値のない行と m × 10^e の表示は今までどおり shownBefore (b) — (c) test-result220 RS01。
6. 横展開：row.exact を持つのは値段と割り勘（パイロット）。ほかの道具は R5 の移し替え（FieldPolicy・Result）で row.exact を持たせる時に同じ道を通る。
7. 再発防止試験：test-result220 RS01（直す前は失敗：両方とも丸める前の値なし）、RS02（値段の 1,648円：前と同じ）。
8. 効果確認：直す前（integration、8904）2/3、直した後（8916）3/3。
9. 残存リスク：「JavaScript で計算した値です（有効 15 桁ほど）」の注意は、正確な値の行でも出る（文の直しは別）。

### QRF-26（検査）core の Number への変換と legacy への依存

- core/test/deps.test.ts：core/src の legacy.ts 以外のモジュールを構文の木で読み、Number(…)・parseFloat・parseInt・単項の +・.toFixed・Math.round が `// num-ok: count|index` の行の外にないこと、legacy.ts を import しないこと。npm test（CI）に入る。今ある 3 つ（指数の数：numbers.ts の expOf、engine.ts の parts と settlePM）に印を付けた。

## 試験

| 試験 | 結果 |
|---|---|
| npm test（deps・rounding を含む 69） | 合格 |
| result-fixes.cjs | 3/3（直す前 1/3） |
| test-result220（8916） | 3/3（直す前 2/3） |
| 影響範囲（8916）：test-priceshown210 9、test-priceexact210 6、test-splitexact210 7、test-csvkept210 7、test-unithist210 5、test-histexport220 5、test-fitkept210 6、test-csvappend210 10 | 55/55 |
| price-split、history-csv、r2-fixes、long-answer、check6-strict、check:app | 終了コード 0 |
| 未実施 | 800 問・20 万桁・全体試験（最後に 1 回） |
