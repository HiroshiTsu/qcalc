# refactor/k9-engine-table-221：K9、エンジンの命令の表と、Giac は RULES のほかは何も残さない（QCalc実装、2026-12-21）

- 担当：QCalc実装。依頼：レビュー担当 12-21 18:26【３】（オーナーの判断）。2.2.1 に入れる（19:24【１】）。
- 計画：handoff/plan/refactor-prevention-221.md の K9。
- 基点：integration/2.2.1 の ffe593b8（段 2 のマージ）。
- コミット：
  - 05d21033：試験を先に入れた（engine-defs SD26・SD27、tests/phase1/giac-store.py）。
  - 9fa35247：計算エンジンの命令の表。
  - b259c596：Giac の代入を断る。
- 触ったもの：
  - bridge/qalc-engine.cc、bridge/giac-engine.cc
  - app/jniLibs/arm64-v8a/libqalcengine.so、libgiacengine.so
  - tests/phase1/engine-defs.py、tests/phase1/giac-store.py（新）、tests/sanitize/requests.py
- ページは変えていない。

## 9 項目（K9。中、原因の種類：主 E）〔完了〕

1. 発生原因：
   - 計算エンジンでは、命令ごとに「利用者の式を計算するか、状態を変えてよいか、時間の上限」を、それぞれの関数で決めていた。
     - plot・plot3d・set_ans には定義を止める確かめが別々にあった。
     - 見張り（watchdog）の対象は watched_command() の if の並びにあった。
     - 新しい命令を足すと、どれかを忘れうる（WW-3 の plot はこれで漏れた）。
   - Giac エンジンは、送られた式をそのまま計算していた。
     - k := 3、3 => k、f(x) := x^2、purge(x)、assume(x > 0) が、次の依頼まで残った（RF-1）。
     - ページは fix/giac-store-221 で止めているが、エンジンには防ぎがなかった。
2. 根本原因：命令の性質を 1 か所に書いていなかった。そのため、確かめが命令ごとの書き足しになっていた（K9）。
3. 既存の試験で見つからなかった理由：
   - engine-defs は、命令の名前をソースの文字（watched_command）から読んでいた。
   - Giac の試験（cas-rules）は答えだけを見ていて、依頼の後に何が残ったかを見ていなかった。
4. 暫定対策：なし（段 1E の N-1 と、ページの確かめで足りていた）。
5. 恒久対策：
   (a) qalc-engine.cc に命令の表（COMMANDS）を作った。
       - 1 行に 1 つの命令。
       - 利用者の式の扱い：none／pure（計算するが何も残さない）／calc／defines。
       - 読む欄の名前。
       - 見張るか、止めたときの文。
       - 既定の時間と最大の時間。
       - main は表で命令を探す。pure の命令は、表の欄に save( と := があれば、命令を動かす前に一つの確かめで断る。
       - 文は今までのものを使う。グラフは "A graph cannot define or save anything…"。set_ans は新しく "A value given back as ans cannot define or save anything"。
       - 見張りの対象と時間も表から取る。
       - 新しい命令 commands は表をそのまま返す（試験が使う）。
   (b) giac-engine.cc は、計算する前に、parse した式を見る（keeps_something）。
       - 次の形が中にあれば断る："A calculation in Giac cannot define or save anything"。
         - sto（:=、=>、関数の定義）
         - array_sto（=<）
         - purge、assume、additionally
       - 入れ子の中の形も断る（1 + (k := 3) など）。
       - 例外は cas.js の RULES。名前が qr_… と qcalc_… の関数の定義は通し、その本体（local の変数）は見ない。
       - 入れ子が 300 段を超える式も断る。
       - restart は、この Giac の版に at_restart がないので外した。
   (c) engine-defs を表から作った。
       - SD01 は、見張る命令の名前を commands から読む。
       - SD26：表の命令がどれも答え、扱いの種類を持つ。
       - SD27：pure の命令は、どの欄でも save( と := を断る。
6. 横展開：
   - 計算エンジンの 15 の命令は、すべて表に入れた。
     - calc, set_ans, unstore, set_tz, plot, plot3d, catalog, rates_info, rates_reload
     - define_var, define_func, delete_def, user_defs, init, commands
   - Giac の命令は eval だけ。
7. 再発防止試験：
   - engine-defs SD26・SD27。前のエンジン（c4f158e0、PC 版 x86-n1）では落ちる。
   - SD01 の期待値を変えた。理由：読み先を watched_command のソースから表に変えたため。見張る名前の集まりは前と同じ。
   - giac-store GS01〜GS04。前の Giac（e3e0a168、PC 版 024fcbf6）では GS02 と GS03 が落ちる。
   - 命令を足すときは表に 1 行足す。表にない命令は "unknown command" になる。
8. 効果確認：

   | | 前（ffe593b8） | 後 |
   |---|---|---|
   | 計算エンジン（電話） | c4f158e0 | 0eec1f13（13,328,192 バイト）。PC 版 b45b432a |
   | Giac エンジン（電話） | e3e0a168（同じ手順で作り直して同じになった） | 0f071089（12,932,072 バイト）。PC 版 ebefdfd8 |
   | engine-defs（qemu） | SD01・SD26・SD27 が落ちる | 32/32（PC 版も 32/32） |
   | giac-store（qemu と PC） | 2/4（GS02・GS03 が落ちる） | 4/4 |
   | cas-rules の 3 つの表（PC、112 件） | — | 答えは前と同じ（時間の欄を除いて diff なし） |
   | 20 万桁：直接比べた（qemu、sqrt(2)、3 回） | 1.67〜1.74 s、31.5 MB | 1.71〜1.79 s、31.5 MB。出力は 3 回とも同じ（cmp） |
   | 20 万桁：tests/phase4/precision.sh | — | PASS |
   | サニタイザー：同じ 88 の依頼（前は ffe593b8 の bridge から同じ手順で作った） | メモリ 0・未定義 0・リーク 0、refcheck 690/693 | 同じ |
   | 88 の依頼の答え | — | 違うのは commands（前は unknown command）だけ。ほかの 87 は ok も止まったかも同じ |
   | 時間（PC、3 回） | plot sin x 500 点 0.024〜0.041 s。1 万項の plot 0.47 s。set_ans 20 万桁 0.036 s。calc 20 万桁 0.21〜0.22 s | 0.026〜0.037 s。0.46 s。0.036 s。0.22〜0.23 s（揺れの中） |

   - 画面の試験（後の 2 つの PC 版エンジンで）：
     - test-casrules210 8/8、test-casinput210 7/7、test-casfirst210 7/7、test-casverify210 12/12
     - test-giacstop210 4/4、test-review8graph 10/10
     - giac-no-store.cjs 31/31
   - 付録 A の区別：
     - 本物のエンジン：PC 版と、電話の版を qemu で。
     - 画面：PC のブラウザーでの試験だけ。実機ではまだ確かめていない。
9. 残り：
   - 動きの違いが 1 つある。pure の命令（plot・plot3d・set_ans）では、表の確かめが命令自身の確かめ（式が多すぎる、など）より先に動く。
     - 定義を含み、しかも別の誤りもある依頼では、返る文が定義の文になる。
     - どちらも ok: false で、ページの扱いは変わらない。
   - 実機での確かめは、全体の試験（最後に 1 回）の後に本人と。
