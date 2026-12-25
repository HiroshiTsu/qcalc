# fix/convert-own-230（QCalc実装2、2026-12-24）

基点：fix/ui-gate-230 a7fc338e（stage/2.3.0-d 1eb4bc59 の上。NG-360 を含む）。

- **NG-361（高、2.3.0 で増えた）** 換算（画面と道具）が、自分の変数と同じ名前の単位を変数として計算した。m := 2 のとき 7.5 m → cm が 3.75。直し：選ばれた単位は unitsKept で単位と分かる名前（meter）にして送る。書き分けられない物（mph という名前の変数がある時の mph）は「換算できません」。
- **NG-362（高、2.3.0 で増えた）** 1 字の変数があると、通貨や 3 字の単位が字の積になった。L := 3 の後の 5 PLN が 1.5 kg²/s³、g := 9.8 の後の mpg、t := 2 の後の tau も同じ。直し：エンジンの名前の表（units.ts、データから作る）に、通貨 FIXED・MONEY と、組み立て単位の短い名前を足し、ownFactors はエンジンが持つ語を割らない（isEngineUnit）。
- **NG-364（2.2.1 も同じ、黙って違う）** 図形・断面の体積・単価・物理の公式で、道具が書く単位と「500 g」のように数に付いた単位が変数になった。直し：unitsBeside（数の隣は単位）、unitsKept、constantsKept（公式の G と c）を core に置いて使う。
- 同じ型を防ぐ試験：core/test/own-units.test.ts（エンジンの単位と通貨の全部の名前を、全部の字を変数にして確かめる）、tests/ui/test-ownunits230.js（名前なしと名前ありで、欄・換算・道具の答えが同じか。直す前 1/4、直した後 4/4。tests/ci/ui-walk.sh で流す）。

流した試験：core 474、check.yml の node --test 129、still-read・same-doors・accepted・words-said・own-units・names-put・given-letters・reading-cross・against-right は悪い 0。前の core と 35,887 式 × 5 組で比べ、違いは dBm の 4 つだけ（直った物）。換算の全部の組 283 と物理の公式 47 は、名前ありとなしで同じ（換算の US_mi だけ「換算できません」）。
20 万桁：precision.sh 合格（エンジンは変えていない）。未実施：CI、全体試験、実機。
残り（2.3.1）：a := 5 の後の「are」「forint」は re・int の語が落ちて a などになる（2.2.1 も同じ）。PCM の「1 min」は m があると「読めません」と出る（2.2.1 も同じ）。
