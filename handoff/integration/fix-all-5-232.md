# fix/all-5-232（QCalc実装5、12-28、2.3.1（65））

基点：feature/next-232 = b6c3d66ed（8 回目。合流して載せた）。頼み：D-227 と SOUDAN 20:55 の「実装5」。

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

### FT-1（高、主 A、副 T）新しい人の最初の画面から、割り勘・日付・ローン・方程式・道具のボタンと、最初の 1 行が消える（2.3.0 には無い）

1. 発生原因：最初の画面を描く renderHistory が app-1.js にあり、ボタンを作る KM.first は app-2.js で入れ替わる。描いた時は、まだ仮の関数だった。
2. 根本原因：app.js を 2 つに分けた時に、「後の部分で入れ替わる関数を、起動の時に使う所」を数えていなかった。
3. 見つからなかった理由：first232 の試験は check に無く、全体試験だけが流す。分けた後の最初の全体試験で見つかった。
4. 暫定対策：無し。
5. 恒久対策：(a) app-2.js で KM.first が入った所で、最初の画面を描き直す。(b) 無し。(c) test-first232 FT01・FT02。
6. 横展開：app-1.js が使い、app-2.js が入れ替える物を機械で数えた（KM・QC・QC.give・QC.turn・QC.now）。KM.first、QC.give.tools、QC.findCurrency の 3 つで、後の 2 つは押した時だけ使う。
7. 再発防止試験：test-first232（直す前は 2 つ落ち、後は 7 つ合格）。
8. 効果確認：画面（360×740、英語）と 10 言語の FT01。実機は未実施。
9. 残存リスク：最初の画面は、後の部分が来るまでの短い間だけ、ボタンが無い。

### CF-1（中、主 A、副 T）CAD の知らせが「最大で約 0.3undefined」になる（2.3.0 には無い）

1. 発生原因：cad.js が A.PCT を使うが、cadApi() が渡していなかった。
2. 根本原因：% の書き方を QC.PCT に集めた時に、CAD に渡す表を直していなかった。
3. 見つからなかった理由：渡す物の名前を確かめる試験が無い。
4. 暫定対策：無し。
5. 恒久対策：(a) cadApi() に PCT を足した。(b) 無し。(c) test-cadfix200 CF06。
6. 横展開：cad・ar・tech・it の 6 つのファイルが使う A.名前を、渡す表と比べた。足りない物は PCT だけ。
7. 再発防止試験：test-cadfix200 CF06。
8. 効果確認：test-cadfix200 は直した後に 9 つ合格。
9. 残存リスク：この比べは 1 回だけで、試験にはしていない。

### TB-1（中、主 P、副 T）自然表示の入力で `5°26`・`5′6` と打つと、値も知らせも出ない（5°26 は 2.3.0 には無い）

1. 発生原因：1 行の入力は 5°26 を 5°26′ と読むが、数式の入力の読み手（texread.ts）は 5° × 26 と読んだ。食い違いを見つけた画面が、何も出さなかった。
2. 根本原因：読みの決まりを、2 つの読み手の片方だけに入れた。
3. 見つからなかった理由：deletekey230 DK04 は全体試験だけが流す。
4. 暫定対策：無し。
5. 恒久対策：(a) texread.ts の parted() が同じ決まりで読む（空白・符号・文字がある時は読まない）。(b) 無し。(c) pastedtex.test.ts TB-1。
6. 横展開：5′6（フィートとインチ）も同じに直した。
7. 再発防止試験：core/test/pastedtex.test.ts TB-1、test-deletekey230 DK04。
8. 効果確認：画面で `5°26+1`・`5′6` の値。deletekey230 は直した後に 10 合格。
9. 残存リスク：未確認。

### TT-1（低、主 D、副 T）英語の積立の表が 360 px で 14 px はみ出し、金額の右端が切れる

1. 発生原因：見出しが「Paid in」から「Total deposits」に長くなり、見出しは折り返さない決まりだった。
2. 根本原因：言葉を直した時に、表の幅を見る試験（tablemonths210）を流していなかった。
3. 見つからなかった理由：同じ。
4. 暫定対策：無し。
5. 恒久対策：(a) 表の見出しは、入らない時だけ折り返す。(b) 無し。(c) test-tablemonths210 TM05。
6. 横展開：道具の表の全部が同じ決まりを使う（.tool-tbl）。
7. 再発防止試験：test-tablemonths210（6 つ合格）。
8. 効果確認：画面写真（360 px、英語）。
9. 残存リスク：未確認。

### CI-1（低、主 V、副 T）`9% ± 2i` の M+ が 0.00803±1.98393i になる（2.3.0 は 0.0±2.0i）

1. 発生原因：幅を 1 つだけ持つ答えの両端を聞く所（oneSpread、ER-3）が、和の答えを「単位の付いた 1 つの数」と見て割り算で聞いた。
2. 根本原因：幅の数だけを見て、ほかの項があるかを見ていなかった。
3. 見つからなかった理由：複素数の ± を M+ する文が、ER-3 の試験に無かった。against-last で見つけた。
4. 暫定対策：無し。
5. 恒久対策：(a) ほかの数がある答えには聞かない。(b) 無し。(c) source.test.ts。
6. 横展開：`5 ft + 3.0±0.1 in` の形も同じに止めた。
7. 再発防止試験：core/test/source.test.ts。
8. 効果確認：against-last の 175 文で 0。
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

- 全体試験 52289556402（62808de2a）で落ちた画面の試験の期待値：答えの単位が打った単位（SS03）、「was ignored」の言葉（UR01・TY03）、`1.5 + sin(` と `12 AWG` は値が足りないと断る（LO-1、UR01・MY04）、twelve は 12（FG01）、コロンの後の大文字（TT01・UP）、Total interest（RV07）、% の前の空白（TE1・UP）、読み上げ用の行を数えない（NC21）、区切り ; （SW-convert-C）。待ち方：pendulum221 は app-2.js を待つ。exprboxes230 は 1.5 秒を 4 回まで。
- against-last.tsv：2.3.1 の時の先端と違う 175 文を全部見て、理由を 15 行書いた。
- check（52296588498）で落ちた物：stray231（`5 más o menos 3` は ER-13 から 5±3 と読む）、same-ways（seed 2：`1½ sec` を断る SC-2 で、確かめる文が 171 → 168）、pm-ways（venv の python を使っていなかった）、walk (5/7) の時間（94 %：fieldgate231 を 14 分の (2/7) へ移した）、mutate（engine.ts を見る試験）、regex-scan（NW-1 の式が長い数で 2 乗の時間）。
- 最低の数（min-checks.tsv）：全体試験の記録から 180 行を上げた（下げた物は無い。summary の「180 rows up or new, 0 down」と同じ）。

## 流した物と、流していない物

- 流した：npm test 820、型・ratchet・parts、against-right --check、against-last（落ちた 175 文）、against-old の units・cells、screen-old と doors-old の落ちた文、function-forms、phase の 4 本。画面：first232・unread221・typing221・lastmem232・money148-231・roundedvalues210・cadfix200・tooltexts220・deletekey230・stray231・shapesizes221・pendulum221・tablemonths210・notecolumn・sweep2（convert だけ）・exprboxes230（graph-2d だけ）・upgrade221（QUICK、2.3.0 からは「.」と「,」、2.2.0 からは「.」）。
- 流していない：fieldgate231（手元で途中で止まった）・toolexamples221 の直した後、upgrade221 の 2.2.0 からの「,」の直した後と、IT の道具を含む全部、against-old の全部・defs・saved・old-settings（理由の表は 9 回目の後に 1 回だけ書く決まり）、changed.cjs、実機。
