# fix/decided-5-231（QCalc実装5、12-27、基点 4cb8e917。試験だけ）

`check` の段「reading-cross」が 4cb8e917 で落ちる（decidedWrong 2）。`5 choose 2` は D-195 で 10（5 nCr 2）と決まり、画面も 10 と答えるが、決めた物の一覧 tests/reading/decided.cjs が D-184（知らない言葉と断る）のままだった。

- 期待値を変えた：`5 choose 2` は 10（D-195）。断る物の一覧の方は、綴りの違う `5 chose 2` に替えた（知らない言葉を断る確かめは残す）。
- 結果：reading-cross（--n 1500 --seed 1、--divided、--names）は不合格 0。
