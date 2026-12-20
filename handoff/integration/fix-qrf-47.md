# fix/qrf-47（12-20、QCalc実装2）

- 担当：QCalc実装2。基点：integration/2.2.0 8309e5c。対象：page/app/0100 の symbolNote（923 行の近く。990〜1010 行は触らない）、core/src/symbols.ts の LOGIC、試験（symbols.test.ts、qrf-symbols.cjs）。

## QRF-47（MEDIUM、原因の種類：主 L、副 E）答えの下の読み方の説明が、計算した読み方と逆になった〔2.2.0〕

1. 発生原因：
   - 小数点「,」の設定で `β(1,5)` は、計算では内部の形 `β(1.5)`（引数 1 つ：文字 × かっこ、`\β(1.5)`）を送ったが、説明は打ったままの文字を readings に渡し、「,」を引数の区切りと見て「β(1;5) は beta(1;5) として計算しました」と言った。`ψ(1,5)` は逆（計算は digamma(1.5)、説明は「文字 × かっこ」）。
   - `¬(1≦2)` は計算では ≦ を ≤ にしてから ¬ を見る（`!(1≤2)`、not）が、readings は ≦ を比べと見ず「ビットの反転」と言った。
2. 根本原因：計算（normalizeExpr → readSymbols）と説明（readings）が、別の形の文字を別の手順で読んでいた（説明は打った形、計算は内部の形で ≦ を直した後）。
3. 既存の試験で見つからなかった理由：読み方の試験（test-readings220、symbols.test.ts）は小数点「.」の設定と ≤ だけ。
4. 暫定対策：なし。
5. 恒久対策：(a) symbolNote は、計算と同じ内部の形（normalizeExpr(expr, true)：小数点「,」→「.」、「;」→「,」、readSymbols の前）で readings を作り、見せる部分は今までどおり toDisplay で打った形に戻す。core の LOGIC（¬ のかっこの中が比べか）に ≦ ≧ を足した。(c) symbols.test.ts の QRF-47、qrf-symbols.cjs の QRF-47（ドイツ語、小数点「,」：送る式と説明の組を比べる）。
6. 横展開：説明のほかの種類（greek、greek-fn、greek-times、not-bits、spaced-div、lb-log、ncr）も同じ内部の形で読むようになった。止める記号（stopSymbol）は 0050 で内部の形で調べる（QRF-46 で直した）。
7. 再発防止試験：上の 2 つ。直す前は β(1,5) の説明が「beta(1;5)」、ψ(1,5) が「ψ × (1;5)」、¬(1≦2) が「ビットの反転」で落ちた。
8. 効果確認：core の試験 127/127、qrf-symbols.cjs 5/5、test-readings220 15/15・test-qrf220 3/3・test-names220 4/4（8823）、check の全部の段（手元、37 段）終了コード 0。実機は未実施。
9. 残存リスク：なし（説明と計算が同じ形を読む）。

## 試験（流したもの）
| 試験 | 結果 |
| --- | --- |
| core の試験全部 | 127/127（直す前 QRF-47 が落ちる） |
| tests/refactor/qrf-symbols.cjs | 5/5（直す前 QRF-47 が落ちる） |
| tests/ui/test-readings220・qrf220・names220（8823） | 15/15、3/3、4/4 |
| check の全部の段（手元、37 段） | 終了コード 0 |
未実施：実機、GitHub の check・mutate。

担当解除：integration に入れた時。
