# fix/all-5-232（QCalc実装5、12-28、2.3.1（65））

基点：merge/8-232 = cb1ca564a（合流して載せた）。頼み：D-227 と SOUDAN 20:55 の「実装5」。

## 直した不具合

### MM-1（高、主 P、副 T）`1 meter 80 cm` が 0.8 m² になる（2.3.0 も同じ）

1. 発生原因：mixed.ts の読み手が短い名前（m、cm）だけを大小の組として見て、長い名前を掛け算のままにした。
2. 根本原因：単位の名前の一覧が、記号だけで作られていた。
3. 見つからなかった理由：試験の文が `1 m 80 cm` の形だけだった。
4. 暫定対策：無し。
5. 恒久対策：(a) metric() が長い名前も読む。KINDS に tonne・kilogram・gram・quart・pint・millisecond・arcminute なども足した。(b) 無し。(c) tree.test.ts。
6. 横展開：同じ KINDS を使う長さ・重さ・体積・時間・角度の長い名前を全部足した。
7. 再発防止試験：core/test/tree.test.ts（直す前は落ちる）。
8. 効果確認：0.8 m² → 1.8 m。npm test と画面。実機は未実施。
9. 残存リスク：英語のほかの言語の長い名前は、別の道（phrases）で読む。

### CU-1（中、主 V、副 T）`v := G` の後の `v × 1` が「1 G」になる

1. 発生原因：answerunit.ts が、変数の中身の G を、打った単位と同じに扱った。
2. 根本原因：中身を見る時も、同じ「名前は単位」の決まりを使っていた。
3. 見つからなかった理由：答えの単位の試験に、変数を通す文が無かった。
4. 暫定対策：無し。
5. 恒久対策：(a) 本人の名前と ans の中身は、名前を単位にしない読み方で見る。(b) 無し。(c) answerunit.test.ts（新規）。
6. 横展開：ans も同じ道に直した。
7. 再発防止試験：core/test/answerunit.test.ts。
8. 効果確認：npm test。実機は未実施。
9. 残存リスク：未確認。

### NW-1（低、主 V、副 T）`rem(9±1, 1 m)` の次の行で、1 に ±0.5 が付く

1. 発生原因：width.ts の nearIn が、± で打った数の幅を、値の近いほかの数にも当てた。
2. 根本原因：近さだけで、どの数の幅かを決めていた。
3. 見つからなかった理由：± の無い数が同じ式にある文を、次の行まで見ていなかった。
4. 暫定対策：無し。
5. 恒久対策：(a) 打った ± の区間は、その数だけに当てる。(b) 無し。(c) width.test.ts。
6. 横展開：nearIn を使う所は 1 つ。
7. 再発防止試験：core/test/width.test.ts。
8. 効果確認：npm test と against-old。実機は未実施。
9. 残存リスク：未確認。

### HO-1（中、主 P、副 N）`5 mod`・`5 nCr` が、注意を出して 5 と計算する

1. 発生原因：tree.ts の opened() が、終わりの演算の言葉を「まだ打っている途中」として外した。
2. 根本原因：`5 +` の決まりを、言葉の演算にも使っていた。
3. 見つからなかった理由：試験（NM08 ほか）が、外す事を正しいと書いていた。
4. 暫定対策：無し。
5. 恒久対策：(a) mod・nCr・nPr・xor・choose などで終わる式は「5 mod の部分に、数か式が足りません」と止める。(b) 値は作らない。(c) names・symbols・tree の試験。
6. 横展開：終わりの言葉の全部（to と本人の名前は除く）。
7. 再発防止試験：上の 3 つと tree-broken.cjs。
8. 効果確認：npm test と画面。実機は未実施。
9. 残存リスク：`5 +` は今まで通り、注意を出して 5（D-227 の外）。

### AD-2（中、主 P、副 T）`add(5)` が読めなくなっていた（全体試験の EN-function-forms で見つかった。2.3.0 には無い）

1. 発生原因：`add (1+3) km and 7 km` を止める直し（AD-1）が、`add(5)`・`add(5)^2`・`add(5) to cm` も止めた。
2. 根本原因：文（後に and が続く）と、関数の呼び出しを分けていなかった。
3. 見つからなかった理由：AD-1 の試験の対照例が、値が 2 つの add(5, 6) とリストだけだった。check の function-forms は 40 本に 1 本しか見ない。
4. 暫定対策：無し。
5. 恒久対策：(a) かっこが名前に付いていて、後に and・by・from・into が無ければ関数。(b) 文の形は今まで通り止める。(c) tree.test.ts の AD1。
6. 横展開：subtract・multiply・divide も同じ所を通る。
7. 再発防止試験：core/test/tree.test.ts AD1（`add(5)`・`add(5)^2` と、止める方の `add(5) and 6`）。
8. 効果確認：function-forms --every 40 で 0、既定（20 本に 1 本、5,466 式）で残り 1（下の times）。実機は未実施。
9. 残存リスク：未確認。

## 直さない物と理由

- `10 sq ft per second`：`10 ft²/s` と同じ答え（0.929 m²/s、2.3.0 も同じ）で、`10 sq ft` も 0.929 m²。揃っている。
- `3 m times([1 2 3])`：2 つの値の間の times は ×（`3 m times (4)` と同じ）で、[3 m 6 m 9 m]。2.2.0 は関数と読んで 18 m。2 通りに読めるので、理由を function-forms.cjs に書いた。
- `2, |`：画面は「値が足りません」と止める（`3 + |` と同じ）。Node の読み手は途中の入力として | を外す。理由を screen-old.cjs に書いた。
- `2×$2/2 h` の次の `ans × 3` が 941.290209175602 ¥/h と桁が多い：お金の 4 けたの丸めが、ans や名前を通すと効かない。値は正しい。お金の表示は実装6（fix/money-typed-232）の所なので SOUDAN に書いた。

## 試験の側

- against-open.json は空（15 行を全部、計算か理由で片付けた）。
- 「what this version changes」の理由の無い 259：worked.py の単位とお金の丸め、against-right.json、since-230.tsv、SAVED_OK。
- phase の組：engine.py・bridge.cjs・ui.cjs・timers.cjs・min-checks.tsv。
- engine-doors の組：screen-old（同じ値で単位や桁の違う物を worked.py で比べる）、doors-old.tsv（注意の文が「; it does not」に変わった 3 行、12:30 の 12 + 1/2 の形が無くなった 1 行、1,5 の 1 行）。
- 期待値を変えた所：names・symbols・tree の試験、tree-broken.cjs、test-unread221.js、still-read.json（HO-1 で `5 mod` などを止める事にしたため）。

## 流した物と、流していない物

- 流した：npm test、型・ratchet・parts、against-right --check、phase の 4 本（手元）、screen-old の落ちた 6 文、doors-old の落ちた 5 行、function-forms。
- 流していない：changed.cjs の全体（最後の先端）、screen-old・doors-old の全部、画面の試験の全部、実機。
