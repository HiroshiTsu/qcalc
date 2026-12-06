# tests/ui — tests of the page in a browser

**English** | [日本語](#日本語)

Tests of what the app's page shows, run with [Playwright](https://playwright.dev/) in Chromium against the page served by the
test server (the app's `app/assets` with the engine built for the computer). They are part of the full test run made before an
AAB is built. Playwright is used only by the tests, not by the app.

| File | What it checks |
| --- | --- |
| `test-histtop.js` | The bar and the history never overlap: at 360 × 780 (a Galaxy S22), 360 × 732, in German and English and sideways, at every scroll position of the history, the bar is seen above the line between them and the history below it. A line cut at the top is cut by the history's own edge (HT01–HT04). With `overlap` as the third argument it checks itself: the history put 20 px over the bar must fail. |
| `test-histshade.js` | The thin shadow at the top of the history: none at its top, there when it is scrolled down (by 1 px already), after an answer; drawn only in the top 8 px of the history, over its whole width; seen and thin in the standard look (light and dark) and in the six themes; at 360 × 640, 360 × 780, 411 × 891, sideways, on a tablet with two columns (not over the keys) and with the phone's text at 200 %; the class changes only when the history leaves its top or comes back (SH01–SH05). |
| `test-natdef122.js` | (1.22.0) The natural display (fractions, roots and powers in boxes) on for a new phone, off for a phone with settings or a history from before; the line on the first screen that leads to its setting; with it on, the examples, xʸ and fractions, `#n`, pasting, units with `to` and a line edited in place. The tests written before 1.22.0 type on one line: they write the setting `natural: false` (or settings of their own) |
| `test-latex122.js` | (1.22.0) "Copy as LaTeX" in the menu of a line of the history: fractions, roots, an integral, = and ≈ as shown, matrices, units as `\mathrm{…}`, the decimal comma as `{,}`; no command that only the screen knows, braces balanced |
| `test-vtable122.js` | (1.22.0) The table of values of a function of x: from the next steps and the menu of a line; the values as in the history (= and ≈); "—" where there is no real value; decimal steps exactly and steps such as π/6; at most 201 rows; copy as a table, the notes, the graph as points, the statistics, CSV (QCalc Pro); German at 360 px |
| `test-sharemark122.js` | (1.22.0) The small "QCalc" in the corner of the pictures shared or saved (graphs, tables, answers): the setting under More settings, on at first, for everyone; with it off no mark; no address in the picture or its text; QCalc Pro: full resolution |
| `test-prog122.js` | (1.22.0) The programmer's page of keys (Bits, a setting, also from Tools): the fifth tab at 320 and 360 px, 30 keys in 6 columns; AND, OR, XOR, NOT and shifts; digits typed in 10, 16, 2 or 8 (0x…, 0b…, 0o… put in front), the keys of other bases off; the band with the answer in 16, 10, 8 and 2 with its bits, 8 to 64 bits, signed or not, and when it does not fit; whole numbers only; copying a value; `#n`; German and dark (PG01–PG11) |
| `test-rpn122.js` | (1.22.0) RPN (a setting, QCalc Pro): off at first and asking for Pro; ENTER in the place of =; the stack (X, Y, Z, T …) above the field with x↔y, Drop and ↶; + − × ÷ and the functions on the stack, each step a line of the history (`#n` for a value from the history); an error leaves the stack as it was; kept after opening again; German and dark (RP01–RP11) |
| `test-steps122.js` | (1.22.0) More steps of the working: fractions (a common denominator, reducing, the reciprocal), expanding (each term by each term, the formulas), factoring (the common factor, the two numbers, the factor theorem, cubes), integrals (the sum, the constant factor, the table, the substitution u = ax + b, by parts, definite with the limits); every line checked by the engine; what cannot be written gets no "Steps" (SX01–SX12) |
| `test-boot200.js` | (2.0.0, 0-A-1) The steps of expanding a product of three sums or more (they threw, and the start stopped when such a line was the last one): the steps step by step and checked, the examples of the review, the start with such a line last and with a broken history (the engine starts, 1 + 1 = 2), 1,500 random products without an error, RPN after such a line (BT01–BT06) |
| `test-rpn200.js` | (2.0.0, 0-A-2) A value of the RPN stack keeps the number and the time of its line: after Clear the whole history, its Undo, Reset (the history) and its Undo, and a data file read in, it never takes the line that has its number now (3 ENTER 7 ÷, clear, 5+5 ENTER, × = 30/7); an approximate value with no exact form whose line is gone gives a ≈ answer with no more digits; a long answer is kept short on the stack (RA01–RA07) |
| `test-prec200.js` | (2.0.0, 0-B) A line with no exact form used with other digits: worked out again with the digits of now when it can be (the lines it uses first), else its decimal give or take half a unit of its last digit with only the right digits and a note; a line of 25,000 digits usable with 15; an answer from an approximate line always ≈; the same for the RPN stack (PB01–PB06) |
| `test-latex200.js` | (2.0.0, 0-C) Copy as LaTeX: an answer with functions as math TeX (\operatorname{erf}), < > \| in a text as \textless{} \textgreater{} \textbar{}, #n of an expression as the value of that line (LT01–LT03) |
| `test-vtable200.js` | (2.0.0, 0-C) The table of values: a row that took too long is “…” (it took too long, so it was stopped), not “—”; another letter (x*y): “Use an expression in x only” (VTB01–VTB02) |
| `test-bits200.js` | (2.0.0, 0-C) A bit operation on a number that is not whole (5.5 & 3, \|, xor, ~, <<): “AND, OR, XOR and the shifts work on whole numbers”, no line; DEC of the band copies “-13” (BI01–BI02) |
| `test-steps200.js` | (2.0.0, 0-C) The steps: no line that shows the same as the line before it (−1/3 + 1/4, (−2/3) × (9/4)); 1,000 random fractions, equations and expansions without a line twice in a row (SP01–SP02) |
| `test-comma200.js` | (2.0.0, 0-C) The decimal comma with “.” between groups (German): 1.000.000,25, 1.000,5 and 1.000.000 taken (their reading is certain); 1.000 and 1.5 refused with the number typed as the example (1000, 1,5); French (CM01–CM03) |
| `test-rpnedit200.js` | (2.0.0, 0-C) RPN while a line of the history is edited: the operation keys type as on any calculator (no new line, the band stays), x↔y and Drop do not take the field, ENTER ends the editing in place (RE01–RE02) |
| `test-sets200.js` | (2.0.0, group 1, 1) Sets and Venn diagrams (it.js): the tool in Tools › IT and computing, (A ∪ B) ∩ C with the diagram, 300 random expressions against the engine's union/intersect/setdiff/setxor, complement, |A|, P( ), ×, ∈ ⊆ ⊂, errors, the JavaScript and Python written run and agree, the two kinds of signs, German at 360 px (SE01–SE07) |
| `test-logic200.js` | (2.0.0, group 1, 2) Logic and truth tables: the table with the columns between, tautology, 1,000 random expressions against the JavaScript written and 100 rows against the engine, the signs understood, converse/inverse/contrapositive, arguments with counterexamples, the truth set, bit strings to the Bits page, the Python written runs, the two kinds of signs, German at 360 px (LO01–LO08) |
| `test-simp200.js` | (2.0.0, group 1, 3) Simplifying logic: the smallest sum and product (Quine–McCluskey and an exact search), the Karnaugh map with frames, the canonical forms, 600 random functions checked on every row and the fewest terms against every set of primes, the steps with laws each checked, don't-cares, ΠM, errors, German at 360 px (SI01–SI06) |
| `test-auto200.js` | (2.0.0, group 1, 4) Finite automata: ⟨K, Σ, δ, q₀, F⟩, the diagram (◎, the start arrow, loops), the tape step by step, an NFA with its sets of states, ε, the strings accepted, 200 random automata against the JavaScript written and the Python written, a state moved with a finger, errors, the note of the example in Japanese and German, events as words with the check of the specification and the tests passing every transition, no arrow through a state (15 automata), Play with the arrow lit, a dot and the log growing, German at 360 px (AU01–AU11) |
| `test-conv200.js` | (2.0.0, group 1, 5, and the review of 12-06, 1 and 7) Regular expressions, test, read and convert: the phone number example (lines ✓/✗ with the parts in colours, the railroad diagram, the meanings), the NFA of Thompson, the subsets, the smallest DFA, the expression back, 500 random expressions against JavaScript's RegExp (u: whole, every match with groups, replace; automata), the same language with classes, what is not supported said, German at 360 px, the diagrams in layers, find with every match and CSV, replace with $3/$2/$1, a line tapped and played, Japanese meanings (CV01–CV11) |
| `test-mach200.js` | (2.0.0, group 1, 6) Sequential machines, Mealy and Moore: ⟨K, Σ, Λ, δ, λ, q₀⟩, the diagram (1/0 on the arrows, A /0 in the states), the state table B/1 or B1 (the exam’s signs), the outputs of an input string step by step with the table of the states, written as lines, a table, δ( ) λ( ), arrows; words as inputs and outputs, 200 random machines against the JavaScript and the Python written, Mealy ↔ Moore, errors, the check of the specification and the tests with their outputs (a traffic light), Play with the arrow lit and the table growing, German at 360 px (MA01–MA10) |
| `test-pcm200.js` | (2.0.0, group 1, 7) PCM, the amount of data of sound: the CD example (bytes, bits, MB and MiB, the three lines of steps, the bit rate, the period, 2ⁿ, fs/2, the sampling theorem ✓/✗), 60 random sets of values with units against exact fractions, errors, German with the decimal comma at 360 px (PC01–PC05) |
| `test-reuse200.js` | (2.0.0, the review of 12-06, 3) The answers of the tools of IT used again: kept in the history (a line with the tool's mark, the input and the answer; a tap opens the tool so; its menu), Copy and Copy as a table, To the notes and Into the notes as a table, #n of a tool's line refused, Regular expressions and Finite automata opened again from the history, the lines after a start again, German at 360 px without Pro (RU01–RU08) |
| `test-input200.js` | (2.0.0, the review of 12-06, 4) Sets and logic in the input field: {1,2,3} ∪ {3,4} worked out as sets before “=” (no word of vectors), the band of signs and its button to the tool, the line of the history with a small Venn diagram or a strip of the rows of the truth table, sets kept with A = {…} (also after a start again), (在庫あり ∧ 支払済) ∨ 予約, p → q, 1 ∧ 0, unit conversions and ¬5 still by the engine, {1..1000} ∩ {3, 6, …, 3000} checked element by element, mistakes, German with the decimal comma at 360 px, large text and dark (IN01–IN09) |
| `test-link200.js` | (2.0.0, the review of 12-06, 11:50) The pictures linked to the calculation, both ways: an element of the answer ↔ the Venn diagram and the circles of its sets, the 8 regions of 3 sets checked against the definitions, a name in the expression lights its circle, the 8 rows of a truth table ↔ the regions of the truth set, a term of the smallest sum ↔ its frame and minterms of the Karnaugh map (a cell of two frames: one, the other, both), a state ↔ its row of the transition table (automata, machines, the NFA of a regular expression; not when moved; Enter on a row), German at 360 px in dark (LK01–LK08) |
| `test-graph200.js` | (2.0.0, group 2, item 8 with the review of 12-06, 12:04) Graph theory and PERT: Dijkstra step by step against every simple path, the kinds by the buttons (K5, C6, C5, a grid; K13 refused), the four representations linked and edited, Mᵏ by the engine and the walks of a cell (M³ counted by the test), the Euler circuit played, unreached screens and the topological order, negative weights (Bellman–Ford, a negative cycle), walks, paths and cycles, the forms of input and their mistakes, the edges copied as a table, PERT on working days with a holiday (the finish date in the CSV) and three-point estimates, 1222 random graphs against exhaustive searches, German at 360 px in dark with text 200 % (GR01–GR12) |
| `test-pdatm200.js` | (2.0.0, group 2, item 9) Pushdown automata and Turing machines: aⁿbⁿ deterministic with the stack drawn top first step by step and the rule lit, three PDAs against their languages (every string up to length 10), the even palindromes searched breadth first and the strings accepted, acceptance by the empty stack, three Turing machines checked on 2491 inputs, the tape around the head with steps back and forwards, a machine without end stopped at the limit, two rules for one state and symbol said, the configurations copied as a table, German at 360 px in dark (PT01–PT07) |
| `test-lang122.js` | (1.22.0) Portuguese of Brazil, Indonesian and Italian: chosen from the device (pt-PT, in-ID too); no English left on the first screen, Settings, Tools, the converter and the notes; the decimal comma ("," key, ";" between arguments, groups with "."); the manual in English; 360 px light and dark with no words cut; the currency of the region; the examples of the first screen; a message of the engine; the example memo (NL01–NL09) |
| `test-news122.js` | (1.22.0) The card of what is new in 1.22 for those who used an earlier version: 6 rows (steps, table of values, programmer keys, RPN, pictures, languages), each button doing what it says (the steps of an integral, a table of values, the Bits page, the settings at RPN, at the small "QCalc", at the language), once only, the link to the manual, none for a new user; German and Italian at 360 px (NW01–NW09) |

## Running them

```sh
# the test server on port 8787 (the page and the engine), then for example
node tests/ui/test-histtop.js http://127.0.0.1:8787/ ja
node tests/ui/test-histshade.js http://127.0.0.1:8787/ en
```

Each prints one line per check (`PASS` or `FAIL`, its id, what it checks, and what was measured) and at the end
`N passed, M failed`; it exits with 1 when a check failed.

---

## 日本語

アプリの画面（ページ）を、Playwright で Chromium に出して確かめる試験です。試験用のサーバー（アプリの `app/assets` と、
パソコン用に作ったエンジン）のページに対して動かします。AAB を作る前の全体テストに入っています。Playwright は試験だけで使い、
アプリには入りません。

| ファイル | 確かめること |
| --- | --- |
| `test-histtop.js` | 上のバーと履歴が重ならないこと。360 × 780（Galaxy S22）、360 × 732、ドイツ語と英語、横向きで、履歴をどこまで動かしても、境目のすぐ上はバー、すぐ下は履歴（HT01〜HT04）。いちばん上の行が切れるのは、履歴そのものの枠の上の辺。3 つ目の引数に `overlap` を付けると、履歴をバーに 20 px 重ねて、試験が落ちることを確かめる。 |
| `test-histshade.js` | 履歴の上の端の薄い影。履歴がいちばん上にあるときは出ず、少しでも（1 px）下に動いたら出る。計算のあとも出る。影は履歴の上の 8 px だけで、履歴の幅いっぱい。スタンダード（ライト・ダーク）と Pro の 6 つのテーマで、見えて、濃すぎない。360 × 640、360 × 780、411 × 891、横向き、タブレットの 2 列（キーの上には出ない）、文字 200 %。クラスが変わるのは、履歴がいちばん上を離れたときと戻ったときだけ（SH01〜SH05）。 |
| `test-natdef122.js` | （1.22.0）自然表示（分数・根号・べきを箱で入れる）が、新しく入れた電話ではオン、前の版の設定や履歴がある電話ではそのまま（オフ）。最初の画面の、設定へ行く 1 行。オンのときの例・xʸ と分数・`#n`・貼り付け・`to` の単位・履歴の行の直し。1.22.0 より前の試験は 1 行で入れるので、設定に `natural: false`（または自分の設定）を書きます |
| `test-latex122.js` | （1.22.0）履歴の行のメニューの「LaTeX でコピー」。分数・根号・積分、表示どおりの = と ≈、行列、単位は `\mathrm{…}`、小数点の「,」は `{,}`。画面だけで使う命令がなく、かっこの数が合うこと |
| `test-vtable122.js` | （1.22.0）x の式の値の表。次の操作と行のメニューから開く。値は履歴と同じ（= と ≈）、実数の値のない点は「—」、小数のきざみは正確に、π/6 のようなきざみも。201 行まで。表としてコピー・計算メモ・グラフの点・統計・CSV（QCalc Pro）。ドイツ語の 360 px |
| `test-sharemark122.js` | （1.22.0）共有・保存する画像（グラフ・表・答え）の隅の小さな「QCalc」。詳しい設定の行（初めはオン、だれでも切り替えられる）、オフで入らないこと、画像と添える文に URL がないこと、QCalc Pro は高解像度 |
| `test-prog122.js` | （1.22.0）プログラマー向けのキーのページ（ビット。設定で出す。ツールからも）。320・360 px の 5 つ目のタブ、6 列 30 個のキー。AND・OR・XOR・NOT・シフト。10・16・2・8 進の入力（前に 0x・0b・0o を付ける）、ほかの進数のキーはオフ。答えを 16・10・8・2 進とビットで出す帯（8〜64 ビット、符号あり・なし、入らないときの知らせ）。整数だけ、値のコピー、`#n`、ドイツ語とダーク（PG01〜PG11） |
| `test-rpn122.js` | （1.22.0）RPN（設定、QCalc Pro）。初めはオフで、Pro を求めること。= の場所に ENTER。入力欄の上のスタック（X・Y・Z・T …）と x↔y・ドロップ・↶。+ − × ÷ と関数をスタックで計算し、1 回ごとに履歴の行（履歴から来た値は `#n`）。エラーのときスタックはそのまま。開き直しても残る。ドイツ語とダーク（RP01〜RP11） |
| `test-steps122.js` | （1.22.0）途中式の追加：分数（通分・約分・逆数）、展開（各項どうし・公式）、因数分解（共通因数・2 つの数・因数定理・3 乗）、積分（和・定数倍・基本の積分・置換 u = ax + b・部分積分・定積分の上端と下端）。各行をエンジンで確かめること、出せない式には「途中式」が出ないこと（SX01〜SX12） |
| `test-boot200.js` | （2.0.0、0-A-1）かっこ 3 つ以上の積の展開の途中式（例外が出て、その行が最後だと起動が止まった）：1 段ずつの途中式と確かめ、レビューの例、その行を最後にした起動と壊れた履歴での起動（エンジンが起動し 1 + 1 = 2）、ランダムな積 1,500 個で例外なし、その行のあとの RPN（BT01〜BT06） |
| `test-rpn200.js` | （2.0.0、0-A-2）RPN のスタックの値は行の番号と時刻を持つ：履歴をすべて消去・その元に戻す・リセット（履歴）・その元に戻す・データの読み込みのあとも、今その番号の別の行にすり替わらない（3 ENTER 7 ÷、消去、5+5 ENTER、× = 30/7）。行が消えた正確な形のない近似値は ≈ で、桁を増やさない。長い答えはスタックに短く持つ（RA01〜RA07） |
| `test-prec200.js` | （2.0.0、0-B）正確な形のない行を別の桁数で使う：計算し直せるときは今の桁数で（その行が使う行から）、できないときは最後の桁の半分の誤差付きで正しい桁だけと注意。25,000 桁の行を 15 桁で使える。近似値の行を使った答えは必ず ≈。RPN のスタックも同じ（PB01〜PB06） |
| `test-latex200.js` | （2.0.0、0-C）LaTeX でコピー：関数を含む答えを数式の TeX に（\operatorname{erf}）、文字の中の < > \| を \textless{} \textgreater{} \textbar{} に、式の #n をその行の値に（LT01〜LT03） |
| `test-vtable200.js` | （2.0.0、0-C）値の表：時間切れの行は「—」でなく「…」（時間がかかるので止めました）、x 以外の文字（x*y）は「x だけの式にしてください」（VTB01〜VTB02） |
| `test-bits200.js` | （2.0.0、0-C）整数でない値のビット演算（5.5 & 3、\|、xor、~、<<）：「AND・OR・XOR・シフトは整数で使えます」、行は作らない。帯の 10 進のコピーは「-13」（BI01〜BI02） |
| `test-steps200.js` | （2.0.0、0-C）途中式：前の行と同じに見える行は出さない（−1/3 + 1/4、(−2/3) × (9/4)）。ランダムな分数・方程式・展開 1,000 個で同じ行が続かない（SP01〜SP02） |
| `test-comma200.js` | （2.0.0、0-C）小数点が「,」で区切りが「.」（ドイツ語）：1.000.000,25・1.000,5・1.000.000 は読み方が 1 つに決まるので受け付ける。1.000 と 1.5 は拒み、例は打った数に合わせる（1000、1,5）。フランス語も（CM01〜CM03） |
| `test-rpnedit200.js` | （2.0.0、0-C）RPN で履歴の行を直している間：演算キーは普通の電卓と同じく記号を入れる（新しい行を作らず帯も残る）、x↔y とドロップは入力欄を取らない、ENTER でその場の直しを終える（RE01〜RE02） |
| `test-sets200.js` | （2.0.0、まとまり 1、1）集合とベン図（it.js）：道具 › IT・情報、(A ∪ B) ∩ C とベン図、ランダムな式 300 個をエンジンの union・intersect・setdiff・setxor と比べる、補集合・|A|・P( )・×・∈ ⊆ ⊂、誤りの知らせ、書き出した JavaScript と Python を実行して一致、記号の 2 通り、ドイツ語 360 px（SE01〜SE07） |
| `test-logic200.js` | （2.0.0、まとまり 1、2）論理と真理値表：途中の列つきの表、恒真式、ランダムな式 1,000 個を書き出した JavaScript と、100 行をエンジンと比べる、読める記号、逆・裏・対偶、推論と反例、真理集合、ビット列からビットのページへ、書き出した Python を実行、記号の 2 通り、ドイツ語 360 px（LO01〜LO08） |
| `test-simp200.js` | （2.0.0、まとまり 1、3）論理式の簡略化：最小の積和形・和積形（クワイン・マクラスキー法と全探索）、枠つきのカルノー図、標準形、ランダムな関数 600 個を全行で確かめ、項の数を主項のすべての組み合わせと比べる、法則つきの途中式をそれぞれ確かめる、ドントケア、ΠM、誤りの知らせ、ドイツ語 360 px（SI01〜SI06） |
| `test-auto200.js` | （2.0.0、まとまり 1、4）有限オートマトン：⟨K, Σ, δ, q₀, F⟩、状態遷移図（◎・初期の矢印・ループ）、テープで 1 文字ずつ、状態の集合で進む NFA、ε、受理する文字列、ランダムなオートマトン 200 個を書き出した JavaScript と Python と比べる、状態を指で動かす、誤りの知らせ、例の注記の日本語とドイツ語、語のイベントと仕様の点検・すべての遷移を通るテスト、矢印が状態を通り抜けない（オートマトン 15 個）、再生（矢印が光り点が動きログが増える）、ドイツ語 360 px（AU01〜AU11） |
| `test-conv200.js` | （2.0.0、まとまり 1、5、12-06 のレビュー 1・7）正規表現：試す・読む・変換する。電話番号の例（行ごとの ✓/✗ と部品の色、構文図、意味の表）、トンプソンの NFA、部分集合、最小 DFA、正規表現に戻す、ランダムな式 500 個を JavaScript の RegExp（u）と比べる（全体・すべての一致とかっこ・置換・オートマトン）、分類つきの同じ言語、使えない書き方の知らせ、ドイツ語 360 px、段に並べた図、すべての一致と CSV、$3/$2/$1 の置換、行のタップで再生、日本語の意味（CV01〜CV11） |
| `test-mach200.js` | （2.0.0、まとまり 1、6）順序機械（ミーリー型・ムーア型）：⟨K, Σ, Λ, δ, λ, q₀⟩、状態遷移図（矢印に 1/0、円に A /0）、状態遷移表 B/1 か B1（試験の記号）、入力の列から出力の列を 1 手ずつと状態の表、行・表・δ( ) λ( )・矢印の書き方、入力と出力に語、ランダムな機械 200 個を書き出した JavaScript と Python と比べる、ミーリー ↔ ムーア、誤りの知らせ、仕様の点検と期待する出力つきのテスト（信号機）、再生（矢印が光り表が増える）、ドイツ語 360 px（MA01〜MA10） |
| `test-pcm200.js` | （2.0.0、まとまり 1、7）PCM（音のデータ量）：CD の例（バイト・ビット・MB と MiB・3 行の途中式・ビットレート・周期・2ⁿ・fs/2・標本化定理の ✓/✗）、単位つきのランダムな値 60 組を正確な分数と比べる、誤りの知らせ、小数のカンマのドイツ語 360 px（PC01〜PC05） |
| `test-reuse200.js` | （2.0.0、12-06 のレビュー 3）IT の道具の答えの使い回し：履歴に残す（道具の印・入力・答えの行、タップで同じ入力の道具が開く、メニュー）、コピーと表としてコピー、計算メモへと計算メモの表へ、道具の行の #n は使えないと知らせる、正規表現と有限オートマトンを履歴から開き直す、起動し直したあとの行、Pro なしのドイツ語 360 px（RU01〜RU08） |
| `test-input200.js` | （2.0.0、12-06 のレビュー 4）入力欄の集合と論理：{1,2,3} ∪ {3,4} を＝の前に集合として計算（ベクトルの話を出さない）、記号の帯と道具を開くボタン、小さなベン図や真理値表の行の帯が付いた履歴の行、A = {…} で集合を残す（起動し直しても）、(在庫あり ∧ 支払済) ∨ 予約、p → q、1 ∧ 0、単位の換算と ¬5 はこれまでどおりエンジン、{1..1000} ∩ {3, 6, …, 3000} を要素ごとに確かめる、間違い、小数点がコンマのドイツ語で 360 px・大きい文字・ダーク（IN01〜IN09） |
| `test-link200.js` | （2.0.0、12-06 のレビュー 11:50）図と計算を両方向につなぐ：答えの要素 ↔ ベン図とその要素の集合の円、3 つの集合の 8 領域を定義と照合、式の名前で円が光る、真理値表の 8 行 ↔ 真理集合の領域、最小の積和形の項 ↔ カルノー図の枠と最小項（2 つの枠に入るマスは片方・もう片方・両方）、状態 ↔ 状態遷移表の行（オートマトン・順序機械・正規表現の NFA、動かしたときは選ばない、行で Enter）、ダークのドイツ語 360 px（LK01〜LK08） |
| `test-graph200.js` | （2.0.0、まとまり 2 の項目 8、12-06 のレビュー 12:04）グラフ理論と PERT：ダイクストラ法を 1 手ずつ、すべての単純な道と照合、ボタンで作ったグラフの種類（K5・C6・C5・格子、K13 は断る）、4 つの表し方のつながりと編集、エンジンの Mᵏ とマスの歩道（M³ はテストで数える）、オイラー閉路の再生、行けない画面とトポロジカル順、負の重み（ベルマン・フォード、負の閉路）、歩道・道・閉路、入力の形とその間違い、辺を表としてコピー、休日のある稼働日の PERT（CSV の終了日）と三点見積り、ランダムなグラフ 1222 個を全探索と照合、ダークで文字 200% のドイツ語 360 px（GR01〜GR12） |
| `test-pdatm200.js` | （2.0.0、まとまり 2 の項目 9）プッシュダウン・オートマトンとチューリング機械：決定性の aⁿbⁿ をスタック（上から）と光る規則で 1 手ずつ、3 つの PDA を言語と照合（長さ 10 までのすべての文字列）、偶数の回文を幅優先で探す・受理する文字列、空のスタックでの受理、3 つのチューリング機械を 2491 個の入力で確かめる、ヘッドのまわりのテープと前後の手、止まらない機械を上限で止める、同じ状態と記号の規則が 2 つあると知らせる、状況の列を表としてコピー、ダークのドイツ語 360 px（PT01〜PT07） |
| `test-lang122.js` | （1.22.0）ポルトガル語（ブラジル）・インドネシア語・イタリア語。端末の言語から選ばれる（pt-PT、in-ID も）。最初の画面・設定・ツール・換算・計算メモに英語が残らない。小数点の「,」（「,」のキー、引数の区切りは「;」、桁区切りは「.」）。説明書は英語で開く。360 px のライトとダークで文字が切れない。地域の通貨、最初の画面の例、エンジンのメッセージ、計算メモの例（NL01〜NL09） |
| `test-news122.js` | （1.22.0）前の版を使った人への 1.22 の新しい機能のカード。6 行（途中式・値の表・プログラマー向けのキー・RPN・画像・言語）、ボタンがそれぞれのことをする（積分の途中式、値の表、ビットのページ、設定の RPN・小さな「QCalc」・言語の行）、1 回だけ出る、説明書へのリンク、新しく入れた人には出ない。ドイツ語とイタリア語の 360 px（NW01〜NW09） |

## 動かし方

```sh
# 試験用のサーバーを 8787 で動かしてから、たとえば
node tests/ui/test-histtop.js http://127.0.0.1:8787/ ja
node tests/ui/test-histshade.js http://127.0.0.1:8787/ en
```

確かめることごとに 1 行（`PASS` か `FAIL`、番号、確かめること、測った値）、最後に `N passed, M failed` を出します。
落ちたものがあると、終わりのコードは 1 です。
