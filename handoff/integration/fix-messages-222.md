# fix/messages-222（2.2.2、NG-149：エンジンの知らせの訳）

- 担当：QCalc実装6。基点：release/2.2.1 の 5442d501。枝：fix/messages-222（push だけ。統合は指示役）。
- 対象：page/app/0090-elements-2.js（MESSAGES の表、localMessage、kindText）、app/assets/i18n-*.js 8 つ、tests/reading/engine-messages.cjs（新しい試験）、tests/ui/test-messages222.js、.github/workflows/check.yml。
- エンジン、パッチ、橋（bridge/）、core/src は変えていない（qalc-core.js は 1 バイトも変わらない）。計算の答えも変わらない。変わるのは文だけ。

## 何をしたか

- 知らせの文を**エンジンのソースから**全部抜き出した：libqalculate 5.13.2（third_party の tar に patches/ を当てたもの）の `error(…)`・`message(…)`、データの関数の `error("…")`・`warning("…")`、bridge/qalc-engine.cc、bridge/giac-engine.cc、Engine.java・GiacEngine.java・RatesUpdater.java。**203 文**と、引数の種類の言葉（「an integer」「that is nonzero」など、エンジンがつないで作る）**29 個**。
- 直す前は、訳のない文が 9 言語のどれでも **100**。16 は利用者に出ない（下の表）ので訳さず、残りを全部訳した。

| 訳さない文 | 理由（試験が橋のソースで確かめる） |
|---|---|
| RPN の 6 文 | ライブラリーの RPN は使っていない（QCalc の RPN は画面の側） |
| 為替レートの取得の 2 文 | 取得はアプリ（RatesUpdater.java）がする |
| 定義ファイル・データ・角度の単位の 5 文 | 起動のときに読む自分のデータのもので、そこで消す |
| 「… is not allowed in names anymore」の 3 文 | 0.8.1 より前の定義ファイルのもの。アプリにはない |

## 試験（訳のない文が 1 つでもあれば落ちる）

`node tests/reading/engine-messages.cjs`（約 3 秒、CI の check にも入れた）。tar を展開してパッチを当て、文を抜き出し、値を入れて、画面の localMessage に 9 言語で通す。英語のまま返れば終了コード 1、ソースが思ったとおりに読めなければ 2。`--list --lang ja` で全部の文と訳を見られる。

| 流した木 | 結果 |
|---|---|
| 直す前（5442d501 の画面と訳） | 341 件で落ちる |
| 直した後 | 0 件 |
| 表の 1 行を消す、韓国語の 1 語を消す、ソースの文を 1 つ変える（3 通り） | どれも終了コード 1 |

## 不具合の記録

### NG-149（低、原因の種類：主 T、副 S）日本語の画面で、E だけを打つと英語の知らせが出る

1. 発生原因：欄に `E` だけを打つと、エンジンが `Character 'E' was ignored in the number "E" with base 10.` を返す。localMessage（page/app/0090-elements-2.js）の表にその文がなく、英語のまま出た。
2. 根本原因：表は、人の目で見つけた文を 1 つずつ足して作っていた。エンジンが出す文の全体と比べる仕組みがなく、表にない文は黙って英語で返す決まりだった。
3. 既存の試験で見つからなかった理由：訳の試験は画面の文（tr・trf）だけを数え、エンジンの文は数えていなかった。
4. 暫定対策：なし（同じ枝で恒久対策まで行った）。
5. 恒久対策：(a) ソースから抜き出した全部の文に訳を付けた。引数の種類も言葉ごとに訳す（kindText）。(b) 訳のない文があれば CI が落ちる。ライブラリーの更新や新しいパッチで文が増えたときも落ちる。(c) tests/reading/engine-messages.cjs、tests/ui/test-messages222.js。
6. 横展開：同じ型は下の 4 つ（どれも直した）。QuickText・Widget などの Java の側は、エンジンの知らせを出していない。
7. 再発防止試験：上の 2 つ。対照：英語の画面ではエンジンの文のまま（MS03）。
8. 効果確認：下の表。実エンジン（arm64、qemu）と Chromium。実機と全体試験は流していない。
9. 残存リスク：「引数が足りません（Value）」の中の引数の名前は、エンジンの関数の一覧の名前なので英語のまま（関数の一覧の書き方の欄と同じ）。条件の式（`"dimension(Vector 1)==3"`）の中の名前も同じ。これらは知らせの文ではなくライブラリーのデータ。

| 入力 | 前（日本語の画面） | 後 |
|---|---|---|
| `E` | Character 'E' was ignored in the number "E" with base 10. | 「E」の「E」は無視しました。E は、2E3（2 × 10³）のように前と後ろに数を書きます |
| `bin("12")` | Character '2' was ignored in the number "12" with base 2. | 「12」の「2」は 2 進数の数字ではないので無視しました |
| `atom(Xx, mass)` | Object Xx not available in data set. | データの中に「Xx」はありません |
| `root(2, 0)` | …引数が合っていません（a rational number that is nonzero） | …引数が合っていません（必要なもの：有理数（0 でない）） |

### 一緒に見つけて直した 4 つ（低）

どれも、表の正規表現がソースの本当の形と合っていなかったもの（主 T）。1〜9 は NG-149 と同じ。

- **引数が 2 個以上足りないとき**：表は `argument(s)` という文字を待っていたが、エンジンは `arguments` と書く。英語のまま出ていた。
- **上限のある整数**：`must be an integer >= 8 and <= 10000` で上限を落とし、「8 以上の整数」とだけ言っていた。10000 を超えて断られたときに合わない。上限も言う。
- **64 ビットの限り**：`besselj(1.5, -2)` で「-9223372036854775808 以上の整数でなければなりません」と出ていた。「整数でなければなりません」にした。
- **引数の種類**が英語のまま、かっこの中に出ていた（9 言語）。

## 流した試験

- CI の check の仕事の段（96 段、この機械）：95 合格。1 つ（address-forms）がフランス語の言い方（tu の形）で落ち、直して、その段だけ流し直して合格。
- tests/reading/engine-messages.cjs：203 文と 29 語、9 言語、訳なし 0。
- tests/ui/test-messages222.js：20 項目合格（実エンジン、10 言語）。フランス語の 4 文の言い方を直す前の木で流した。
- 流していない：全体試験、実機、reading の仕事（エンジンと core/src を変えていないため）。
