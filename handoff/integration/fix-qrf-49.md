# fix/qrf-49（12-20、QCalc実装2）

- 担当：QCalc実装2。基点：integration/2.2.0 e714fec。対象：page/app/0490-tools-2.js（cardExample に送る式の引数 sent、辞典の Σ のスライダー）、tests/ui/test-symdict220.js（SD09）。

## QRF-49（MEDIUM、原因の種類：主 E）辞典の Σ のスライダーだけ、総和の引数の順がエンジンと違い、答えが出なかった〔2.2.0〕

1. 発生原因：辞典の Σ のカードのスライダー（S3、symSlider）が `sum(k^2, k, 1, n)`（QCalc の入力欄の形）をそのままエンジンに送った。入力欄では engineForm が `sum(\k^2, 1, n, \k)`（エンジンの順：式、下、上、変数）に替えるが、cardExample は engineForm を通さない。エンジンは「"k" is not a valid variable … Argument 4 … must be an unknown variable」と言い、cardExample は答えの行を消したので、Σ のスライダーは何も出していなかった（棒の図だけ動いた）。
2. 根本原因：辞典の例とスライダーの式を、入力欄と同じ道（engineForm）で送らなかった。∫（integrate(x^2, 0, b)）はエンジンと同じ形なので気づかなかった。
3. 既存の試験で見つからなかった理由：SD02 は ∫ のスライダーだけを見た。
4. 暫定対策：なし。
5. 恒久対策：(a) cardExample に、送る式が見せる式と違う時の引数 sent を足した。Σ のスライダーは `sum(\k^2, 1, n, \k)` を送り、見せる式とタップで入力欄に入れる式は `sum(k^2, k, 1, n)` のまま。(c) SD09（1・3・10 で 1・14・385、タップで入力欄に入れて = 14）。
6. 横展開：cardExample のほかの呼び出し（学ぶのカードの例、辞典の例 symExample）は、エンジンの形の式（integrate、comb、readSymbols を通した辞典の例）で、tests/symbols/dict-examples.mjs（122/122）と学ぶのカードの試験で答えを確かめている。辞典の sum の例は `sum(x^2, 1, 10, x)`（エンジンの順）で、入力欄の engineForm もこの順はそのまま送る（ページの VM で確かめた）ので、タップしても同じ答え。
7. 再発防止試験：SD09（直す前は 3 つとも答えなし、入力欄も空で落ちた）。
8. 効果確認：8820（このブランチ）で test-symdict220 11/11。エンジン：`sum(k^2, k, 1, 3)` は誤り（上の文）、`sum(\k^2, 1, 3, \k)` = 14。実機は未実施。
9. 残存リスク：エンジンの形を symSlider に書いた（engineForm を 0490 から呼ぶと部品をまたぐ名前が増えるため）。engineForm の sum の形が変わったら、SD09 のタップの比べ（入力欄の答え = スライダーの答え）が落ちて知らせる。

## 試験（流したもの）
| 試験 | 結果 |
| --- | --- |
| tests/ui/test-symdict220.js（SD09 を足した） | 11/11（8820）。直す前（8811）SD09 が落ちる |
| check の全部の段（手元） | 終了コード 0 |
未実施：実機、GitHub の check。

担当解除：integration に入れた時。
