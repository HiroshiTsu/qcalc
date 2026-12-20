# fix/key-page-count（12-20、QCalc実装2）

- 担当：QCalc実装2（レビュー担当の 12-20 08:20 の指示。初めは QCalc実装 に割り当て、連絡板で持ち替えを宣言した）
- 基点：integration/2.2.0 ea55cf5（S3・S4 が入った後）
- 対象：manual/src/*.txt（10 言語）の key-pages・画面の表の 6 番・key-pages への見出しのリンク、page/app/0520-settings.js のビットの設定の説明 1 文（ID はそのまま）と i18n-*.js 8 言語の訳、作ったもの（app.js、manual、docs/manual、function-map.md）
- 目的：記号のページ ≦∈α（D-054 S2）が入って、キーのページは 5 つ、ビットは 6 つ目になった。それを数える文を合わせる。

## したこと
| 所 | 前 | 後 |
| --- | --- | --- |
| 説明書 key-pages の見出し（10 言語）と、そこへのリンクの文（「1.17.1 の新しい機能」の 1 か所） | The four pages of keys / 4 つのキーのページ | The pages of keys / キーのページ（数を見出しに入れない。ビットを出すと 6 つになるため） |
| key-pages の :what: | four pages / 4 つのページ | five pages / 5 つのページ |
| key-pages の表 | 123・Functions・Calculus・Matrix の 4 行 | ≦∈α の行を足した（分野ごとの記号、最初は「よく使う記号」、[記号のキーと辞典](#symbol-keys) へのリンク） |
| key-pages のビットの :tip: | A fifth page / 5 つ目のページ | A sixth page / 6 つ目のページ |
| 画面の表の 6（キーのページ） | the four pages 123, Functions, Calculus and Matrix | the five pages 123, Functions, Calculus, Matrix and ≦∈α (symbols) |
| 0520 の設定「ビットのページを出す」の説明（10 言語） | A fifth tab: … / 5 つ目のタブ | A sixth tab: … / 6 つ目のタブ（文の ID t.a-fifth-tab-and-or-xor-not.9877e8 はそのまま：ID の決まりどおり、英語が変わっても訳を落とさない） |

そのままにした所：「1.22 の新しい機能」の「5 つ目のタブ」（その版の時の説明。履歴の節は書き換えない）。画面の図（svg main）の数字の 6（ページの名前を書いていない）。
生成：/home/claude/gen-backup/s4/pages_fix.py（それぞれの置き換えが決まった回数だけ見つかることを確かめてから置き換える）。

## T-PC1（低、原因の種類：主 T）キーのページの数を言う文が、記号のページを入れた後も「4 つ」「5 つ目」のままだった

1. 発生原因：D-054 S2（c09e0514）で PAGES・PAGE_TABS に記号のページ ≦∈α を足したが、ページの数を言う文（説明書の key-pages・画面の表、設定のビットの説明）は直さなかった。
2. 根本原因：ページを足す時に、ページの数や順番を書いた文を探す手順がなかった（新しい機能の点検表に「既にある文の中の数」の項目がない）。
3. 既存の試験で見つからなかった理由：説明書の build --check は [[…]] の名前と ID しか見ない。文の中の数を確かめる試験がなかった。test-prog122 の PG01・PG11（タブの数 5・4）は落ちていたが、S2 では流していなかった（手元では関係する試験だけ流す決まりで、ビットの試験を関係ありと見なかった）。
4. 暫定対策：なし。
5. 恒久対策：(a) 見出しから数を外した（キーのページの見出しは数を言わない）。(b) なし。(c) test-symkeys220 SK08（説明書の en・ja の key-pages が 5 つ・≦∈α・6 つ目、設定の説明が A sixth tab / 6 つ目のタブ）。
6. 横展開：ページを数える文を全部探した（page/app、app/assets、manual/src の four/fifth/4 つ/5 つ目、ほかの 8 言語は節ごとに）。ほかは「1.22 の新しい機能」（履歴、そのまま）だけ。**test-prog122 の PG01（ビットを出した 6 つのタブが 360 px に入るか）と PG11（タブの数）が S2 から落ちている**：タブの数の期待値と、360 px で「Functions」などが「…」で切れること（S2 の不具合）は、別のブランチ fix/tabs-crowded で直す（この記録の残課題）。
7. 再発防止試験：SK08（直す前の integration ea55cf5 では en・ja・設定の 3 つとも false で落ち、後は通る）。
8. 効果確認：8813（このブランチ）で test-symkeys220 9/9、8811（ea55cf5）で SK08 だけ落ちる。`python3 -I manual/build.py --check` 終了コード 0。check の全部の段（手元）終了コード 0。実機は未実施。
9. 残存リスク：ほかの言語の説明書の文は SK08 では見ていない（置き換えは 10 言語とも 1 回ずつ見つかったことを生成のスクリプトで確かめた）。

## 試験（流したもの）
| 試験 | 結果 |
| --- | --- |
| tests/ui/test-symkeys220.js（SK08 を足した） | 9/9（8813）。直す前 8/9（SK08 が落ちる） |
| check の全部の段（手元） | 終了コード 0 |
未実施：実機、GitHub の check（push の後に見る）。

## 残課題
- fix/tabs-crowded（次）：記号のページで、タブが 6 つ（ビットを出した時）の 360 px と、5 つの 320 px で、Functions・Calculus などの名前が「…」で切れる（S2 の不具合）。test-prog122 の PG01・PG11 も合わせる。

担当解除：このブランチを integration に入れた時。
