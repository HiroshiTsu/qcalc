# feature/next-40c：40 番の残り（英語の短い用語）

- 担当：QCalc実装8。2026-12-28。向け先は 2.3.2。
- 基点：feature/next-40（69edf6a7c）に、実装2 の feature/next-40b（48bc35295）を合わせた 7848776bf。
- 対象：英語で 45 字より短い用語を全部読み、不自然な 201 件を直した。ID は変えていない。ほかの言語の訳は変えていない（意味は同じ）。
- 説明書 9 言語の `[[英語の見出し]]` を新しい見出しに合わせ、英語の説明書の本文も 3 か所直した。
- zh-TW の説明書「畫面更寬」の 1 行は、幅 360 px・文字 200% で 5 px はみ出していたので、かっこを減らして直した。

## 決めたこと

- 見出しは「Annual …」「Total …」「… per …」にそろえた。文の中の「a month」「a year」は、自然なので残した。
- 「Export」と組になる言葉は「Import」にした。「see-through」は「Transparent / Opacity」、「sign」は「symbol」にした。

## 合わせるときに見つけた誤り

- 7848776bf の合わせ方（インドネシア語の言葉の置き換え）が、ID 2 個（t.no-elements.91bfd8、t.tap-an-element-a-region-or-a.af220e）まで変えていた。インドネシア語だけ、その 2 つの文が英語で出る状態だった。push の前に見つけて戻した。9 つの訳の全部の ID が 69edf6a7c と同じことを確かめた。
- 見つけた道具は core/tools/ratchet.mjs（orphans と tools が 0 から 2 に増えた）。原因の種類は T（言葉の作業）。言葉の置き換えは、ID を除いた訳文だけにかける。
- 40 番の 1 回目（255efd0dc）で、韓国語の説明書の例 `1/3 "≈ 0.333"` の引用符を ‘’ に変えていて、その例は入れても計算できなかった。戻した。10 言語の説明書の `…` の例は、全部 e97ab228 と同じになった。見つけた試験は tests/reading/manual-answers.cjs。

## 試験

- 素早い試験 95 個：全部通った（そのあとに「yearly」→「annual」と説明書の文だけを変え、下の試験をもう一度流した）。
- もう一度流したもの：typecheck、ratchet、i18n-forms、formula-signs、money-tools、price-split、manual-says、manual-answers（違い 0）、test-mgmt200、test-aria230（英語）、test-wordslang231（en・id・zh-TW、各 9）。
- money-tools 790 件・price-split 66 件の期待値を W40 で変えた。変わったのは言葉だけで、数は 1 つも変わっていない（全部の値を比べた）。
- 画面の試験：circ200、num200、code200、pcm200、sys200、itlast200、copythird231、next8、targetnote231、unitlist231、backup210、backupdigits210、notememos210、toolkeep221、undodefs221、ansafter210、statcsv210、statguard210、statprop210、geoexpr、shapesizes221、input200、symdict220、copyexpr221、datetool210、cadfix200、cadstep200、cad3d200、cadm200、algo200、loan210、csvkept210、toolcsv210、fitkept210、manual200、csvappend210、csvresults210、histcsvrefs210、priceshown210、review6-top210 は通った。言葉が変わったので期待する文字を直したものがある。
- test-render3d は 8 つ通り、ドーナツ形の 1 つが「2 画素だけ 1 ちがう」で不合格。前の版（eff2d2d13）でも同じ 2 画素なので、今回の変更のせいではない。
- 幅 320 px で道具 10 個を撮って見た：見出しの重なり・はみ出しなし。
- 流していない：全体試験、20 万桁の試験、実機。

## 前・後・理由

| ID の末尾 | 前 | 後 | 理由 |
|---|---|---|---|
| 239700 | Length around | Perimeter | ['見出し・ボタンの普通の言い方'] |
| ed6dfd | around {0} | perimeter {0} | ['見出し・ボタンの普通の言い方'] |
| 6ba206 | The cut: area ≈ {0} {1}², around ≈ {2} {1} | The cut: area ≈ {0} {1}², perimeter ≈ {2} {1} | ['見出し・ボタンの普通の言い方'] |
| a6c4bc | Angle around | Sweep angle | ['円弧の角度の用語'] |
| 48b77d | Edge all around | Closed edge | ['見出し・ボタンの普通の言い方'] |
| f3b21d | Outside round ⌀ (× {0}) | Outer diameter (× {0}) | ['見出し・ボタンの普通の言い方'] |
| afe766 | Holes ⌀ (× {0}) | Hole diameter (× {0}) | ['見出し・ボタンの普通の言い方'] |
| 7eff75 | The start | Start | ['見出し・ボタンの普通の言い方'] |
| 36a47a | 4 items, 7 | 4 items, capacity 7 | ['7 が何かを書く'] |
| 343e80 | Which | Breakdown | ['見出し・ボタンの普通の言い方'] |
| 1b4a70 | Way | Method | ['見出し・ボタンの普通の言い方'] |
| b20cb2 | Steps a second | Steps per second | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 803f5d | The steps of each order for n, and the time at the given speed (10⁹ steps a second: roughly what a computer of today does). 2ⁿ and n! grow so fast that n = 50 is already beyond the age of the universe. | The steps of each order for n, and the time at the given speed (10⁹ steps per second: roughly what a computer of today does). 2ⁿ and n! grow so fast that n = 50 is already beyond the age of the universe. | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 9b81e6 | (on average {0} tries a key; load {1}) | (on average {0} tries per key; load {1}) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| f2b227 | turn over | toggle | ['JK・T フリップフロップの用語'] |
| 86dd47 | Up to 4 inputs a gate | Up to 4 inputs per gate | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| f55ceb | Turned over: {0} | Inverted: {0} | ['ビットの反転は「invert」'] |
| 70a3ba | (the sum {0} turned over) | (the sum {0} inverted) | ['ビットの反転は「invert」'] |
| bc2873 | Turn every bit over (1’s complement): {0} | Invert every bit (1’s complement): {0} | ['ビットの反転は「invert」'] |
| f265db | Weights of your own | Custom weights | ['見出し・ボタンの普通の言い方'] |
| 6020b7 | Weights and modulus (own) | Weights and modulus (custom) | ['見出し・ボタンの普通の言い方'] |
| e333a7 | Own: mod 11 | Custom: mod 11 | ['見出し・ボタンの普通の言い方'] |
| bd6b0e | Rows of bits (one row a line) | Rows of bits (one row per line) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 05cf4d | (entropy, bits a symbol) | (entropy, bits per symbol) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 6e48ef | {0} bits a symbol on average | {0} bits per symbol on average | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| e85382 | It stands for | Voltage it stands for | ['何の値かを書く'] |
| b4eb50 | {0} ÷ {1} = {2} clocks a period | {0} ÷ {1} = {2} clocks per period | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 49237e | Rotate about z, lift | Rotate about z, then lift | ['見出し・ボタンの普通の言い方'] |
| e0c833 | Augmented matrix [A \| b] (one row a line) | Augmented matrix [A \| b] (one row per line) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| e70e76 | Matrix (one row a line) | Matrix (one row per line) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 4dcb58 | Observed (one row a line) | Observed (one row per line) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 145caf | Due | Deadline | ['期限の普通の言葉'] |
| 017574 | Drag to set the due time | Drag to set the deadline | ['期限の普通の言葉'] |
| 7ed4eb | Due (to find the probability, optional) | Deadline (to find the probability, optional) | ['期限の普通の言葉'] |
| 286d67 | Simplex table {0} | Simplex tableau {0} | ['線形計画法の用語'] |
| 8bbc8d | Order point {0} (a day {1}) | Order point {0} ({1} a day) | ['語順'] |
| 9cfd74 | A unit | Per unit | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 306a2b | Sales (or the price of a unit) | Sales (or the price per unit) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 3657fa | Variable costs (or of a unit) | Variable costs (or per unit) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| fcd22d | Units sold (for a unit) | Units sold (when given per unit) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 658af0 | Late and over | Behind, over budget | ['見出し・ボタンの普通の言い方'] |
| 6d4c47 | Ahead and under | Ahead, under budget | ['見出し・ボタンの普通の言い方'] |
| e8a98a | Demand a year | Annual demand | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 1dd0fb | Cost of an order | Cost per order | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 73f53d | Holding cost a unit a year | Annual holding cost per unit | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| b222af | Days a year (working) | Working days per year | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 9e8c4f | FP a person-month (optional) | FP per person-month (optional) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| f7697e | Productivity {0} lines a person-month | Productivity {0} lines per person-month | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| e2d778 | Items: name and value a line | Items: a name and a value per line | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 30799e | Data: x₁ x₂ and the class (1 or 0) a line | Data: x₁ x₂ and the class (1 or 0) per line | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 61e9c4 | Secret of A | A’s secret | ['見出し・ボタンの普通の言い方'] |
| eae700 | Secret of B | B’s secret | ['見出し・ボタンの普通の言い方'] |
| 3f9fca | {0} digits, cut | {0} digits, truncated | ['「cut」は話し言葉'] |
| b08d1f | More than {0} digits: cut | More than {0} digits: cut off | ['「cut」は話し言葉'] |
| 822377 | Value kept | Stored value | ['見出し・ボタンの普通の言い方'] |
| 035842 | Error (kept − typed) | Error (stored − typed) | ['見出し・ボタンの普通の言い方'] |
| fae725 | Addresses in a row | Consecutive addresses | ['見出し・ボタンの普通の言い方'] |
| 5ba686 | Each line apart | Each line separately | ['見出し・ボタンの普通の言い方'] |
| a4720f | ({0} a year down) | (down {0} a year) | ['語順'] |
| fba431 | Accents read wrong | Garbled accents | ['見出し・ボタンの普通の言い方'] |
| 84dead | SHA-256 and the avalanche | SHA-256 and the avalanche effect | ['用語'] |
| 294137 | Subnets: a number (8), a prefix (/26), or each subnet’s hosts a line (name and hosts, VLSM) | Subnets: a number (8), a prefix (/26), or each subnet’s hosts, one per line (name and hosts, VLSM) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 0d5ca3 | Mix: ratio and cycles a line (40 % 4), or the CPI alone | Mix: ratio and cycles per line (40 % 4), or the CPI alone | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| d5cae8 | Or a record: hours up and hours down, a line each | Or a record: hours up and hours down, one per line | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 1b8f29 | Rotations a minute | Rotations per minute | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 3b03e9 | Bytes a track | Bytes per track | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 976f8f | Bytes a track, or MB/s (1 MB = 10⁶ B) | Bytes per track, or MB/s (1 MB = 10⁶ B) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 193623 | Bits a pixel (24 = full color) | Bits per pixel (24 = full color) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 2f5449 | Frames a second (empty: a still image) | Frames per second (empty: a still image) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 2f6b1d | an instruction | per instruction |  |
| 2d1923 | Down a year: (1 − {0}) × 8,760 h = {1} h | Downtime per year: (1 − {0}) × 8,760 h = {1} h | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 6ec0c5 | λ: per a time (6/h) or a time (10 min) | λ: a rate (6/h) or a time (10 min) | ['「per a time」は誤り'] |
| 919003 | Tested | Address tested | ['見出し・ボタンの普通の言い方'] |
| 9c6b9a | 2 a boundary | 2 per boundary | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 83829e | 3 a boundary | 3 per boundary | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 8122b9 | Tests: the values of the conditions, one test a line (optional) | Tests: the values of the conditions, one test per line (optional) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 1da56e | Say where {0} runs: {{0} ∈ U \| …} | Give the range of {0}: {{0} ∈ U \| …} | ['見出し・ボタンの普通の言い方'] |
| d42a49 | By an accepting state | Accepting state | ['「Accepted by: By …」と重なる'] |
| 0ba644 | By the empty stack | Empty stack | ['「Accepted by: By …」と重なる'] |
| 323b2b | Four ways to keep it | Four ways to store it | ['見出し・ボタンの普通の言い方'] |
| 942274 |  (either case) |  (ignoring case) | ['用語'] |
| 3b7e54 | E-mail (the shape) | E-mail (format only) | ['見出し・ボタンの普通の言い方'] |
| 45d381 | Taken away | Removed state | ['見出し・ボタンの普通の言い方'] |
| 591e46 | (?> ) as (?=( ))\N: the group numbers move | (?> ) as (?=( ))\N: the group numbers shift | ['見出し・ボタンの普通の言い方'] |
| e3929f | Bits a sample (quantization) | Bits per sample (quantization) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| ebe47a | Bits a sample: a whole number from 1 to {0} | Bits per sample: a whole number from 1 to {0} | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 3ff346 | The states, one step a row | The states, one step per row | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| a05433 | Signs | Symbols | ['「sign」は + − の事。記号は「symbol」'] |
| a20b23 | Used when WebGL 2 cannot be | Used when WebGL 2 is not available | ['文が途中で切れて見える'] |
| 6a9b86 | The GPU adapter could not be asked for | Could not get a GPU adapter | ['見出し・ボタンの普通の言い方'] |
| 594e5e | WebGPU is there, but no GPU adapter is given | WebGPU is there, but no GPU adapter was found | ['見出し・ボタンの普通の言い方'] |
| 925734 | This WebView gives no WebGL 2 | WebGL 2 is not available in this WebView | ['見出し・ボタンの普通の言い方'] |
| 8819c8 | on the processor | on the CPU | ['見出し・ボタンの普通の言い方'] |
| 7c971b | The field before | Previous field | ['見出し・ボタンの普通の言い方'] |
| 52892b | The field after | Next field | ['見出し・ボタンの普通の言い方'] |
| 5faf9e | Nothing to take back | Nothing to undo | ['見出し・ボタンの普通の言い方'] |
| 70eb46 | Drop: take X away | Drop: remove X | ['見出し・ボタンの普通の言い方'] |
| 21b0cf | no whole number | not a whole number | ['見出し・ボタンの普通の言い方'] |
| 2005f8 | View whole | View in full | ['「View whole」は言わない'] |
| dd7512 | #{0}: view whole | #{0}: view in full | ['「View whole」は言わない'] |
| 31acd1 | one over it | reciprocal | ['用語'] |
| b8bc8d | Put them in | Add them | ['見出し・ボタンの普通の言い方'] |
| a50d67 | {0} lines put into the history | {0} lines added to the history | ['見出し・ボタンの普通の言い方'] |
| 29a627 | {0} lines taken out of the history | {0} lines removed from the history | ['見出し・ボタンの普通の言い方'] |
| 09d535 | Make a matrix of them | Make a matrix from them | ['見出し・ボタンの普通の言い方'] |
| 31349d | A square is the sum times itself | A square is the expression times itself | ['和とは限らない'] |
| 66dd83 | Way of solving | Method | ['見出し・ボタンの普通の言い方'] |
| c77774 | Read a history file (CSV file) | Import a history file (CSV file) | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| c46933 | Read data… | Import data… | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| caf2db | Read data: choose what to bring back | Import data: choose what to restore | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 022eb0 | Data read in | Data imported | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 9ae18d | Not put back: {0}. | Not restored: {0}. | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 0d3a9d | There is nothing in this file to read back | There is nothing to restore in this file | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 043341 | Read a CSV file | Import a CSV file | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 7f84fc | Read {0} rows | Import {0} rows | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 398f50 | Read “{0}” into the table | Import “{0}” into the table | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| d7f04c | Read {0} rows from “{1}” | Imported {0} rows from “{1}” | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| bfa3f9 | Read “{0}”: {1} lines | Import “{0}”: {1} lines | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 6fc440 | Read into “{0}”: {1} lines | Imported into “{0}”: {1} lines | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 96ee1e | Use them in place of the history | Replace the history with them | ['見出し・ボタンの普通の言い方'] |
| d1630d | Move {0} to and fro | Move {0} back and forth | ['見出し・ボタンの普通の言い方'] |
| c9d165 | Moving picture (GIF) | Animation (GIF) | ['動く画像は「animation」'] |
| 07ed71 | Making the moving picture… | Making the animation… | ['動く画像は「animation」'] |
| 169cb9 | The moving picture would be too large | The animation would be too large | ['動く画像は「animation」'] |
| 5a9bee | Kind of line | Kind of curve | ['グラフの線は「curve」'] |
| 37a6ba |  (0: a top or a bottom) |  (0: a maximum or a minimum) | ['数学の言葉'] |
| 938090 | A throw | Projectile motion | ['物理の用語'] |
| a20879 | {0} a month, {1} of interest in all | {0} a month, {1} interest in total | ['「… in all」は、見出しでは「Total …」が普通'] |
| a09334 | See-through | Transparent | ['「see-through」は、設定では「transparent / opacity」'] |
| bb24f6 | See-through: what | What to make transparent | ['「see-through」は、設定では「transparent / opacity」'] |
| 32d762 | What is see-through: | Make transparent: | ['「see-through」は、設定では「transparent / opacity」'] |
| dc9b23 | Seen when the container is see-through | Seen when the container is transparent | ['「see-through」は、設定では「transparent / opacity」'] |
| e71c63 | How opaque (%) | Opacity (%) | ['「see-through」は、設定では「transparent / opacity」'] |
| d7b23e | How opaque | Opacity | ['「see-through」は、設定では「transparent / opacity」'] |
| e9ac64 | Cut across | Cut direction | ['見出し・ボタンの普通の言い方'] |
| c614cd | Where the cut is | Cut position | ['見出し・ボタンの普通の言い方'] |
| 89564e | Each kind of quantity on its own | Set for each kind of quantity | ['見出し・ボタンの普通の言い方'] |
| bb39dd | each kind on its own | set for each kind | ['見出し・ボタンの普通の言い方'] |
| 575e9f | Cylinder lying down | Horizontal cylinder | ['タンクの普通の言い方'] |
| b91448 | Cylinder standing | Vertical cylinder | ['タンクの普通の言い方'] |
| 304500 | The profile turned about its axis | The profile rotated about its axis | ['見出し・ボタンの普通の言い方'] |
| a7af2c | Send the turning 3D graph as a GIF | Send the rotating 3D graph as a GIF | ['見出し・ボタンの普通の言い方'] |
| 6f83a1 | The definition of {0} was taken back | The definition of {0} was undone | ['見出し・ボタンの普通の言い方'] |
| 005686 | Paid too much | Extra collected | ['集めすぎた額'] |
| 8246a8 | Paid in all | Total paid | ['「… in all」は、見出しでは「Total …」が普通'] |
| e5c0e3 | Interest in all | Total interest | ['「… in all」は、見出しでは「Total …」が普通'] |
| 947627 | Put in | Total deposits | ['見出し・ボタンの普通の言い方'] |
| d94fc7 | At the start | Starting amount | ['見出し・ボタンの普通の言い方'] |
| b7bc73 | At the end | Final amount | ['見出し・ボタンの普通の言い方'] |
| 8ae1c3 | Left | Balance | ['返済表の普通の見出し'] |
| 3b6fe1 | Interest a year (%) | Annual interest rate (%) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 86b867 | Return a year (%) | Annual return (%) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 755f63 | Rate a year (%) | Annual rate (%) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| aba376 | Dividend a year (a share) | Annual dividend (per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| a8ce2c | EPS (earnings a share) | EPS (earnings per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| a97f1e | BPS (book value a share) | BPS (book value per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| f746c7 | Price (a share) | Price (per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| ea61e9 | Bought at (a share) | Bought at (per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 4b5432 | Sold at (a share) | Sold at (per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 94cc21 | Buy at (a share) | Buy at (per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 7275eb | A share | Per share | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 4395be | Growth a year | Annual growth | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 165277 | Risk of a trade (%) | Risk per trade (%) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| d7a33c | Shares (for a share) | Shares (for the amount per share) | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| a43f32 | Buys: price and shares, one to a line | Buys: price and shares, one per line | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 2fb959 | Fees in all | Total fees | ['「… in all」は、見出しでは「Total …」が普通'] |
| b568da | Shares in all | Total shares | ['「… in all」は、見出しでは「Total …」が普通'] |
| 93a6ba | Growth in all | Total growth | ['「… in all」は、見出しでは「Total …」が普通'] |
| 285b76 | Monthly payment, interest in all, table | Monthly payment, total interest, table | ['「… in all」は、見出しでは「Total …」が普通'] |
| 4b1a04 | Loss it can still take | Loss it can still absorb | ['見出し・ボタンの普通の言い方'] |
| 85ce8e | Price now (in it) | Price now (in that currency) | ['「in it」では何か分からない'] |
| 9ee796 | Bought at (in it) | Bought at (in that currency) | ['「in it」では何か分からない'] |
| f6b1b5 | n days after | n days later | ['日数の計算は「later / earlier」'] |
| 13dc64 | {0} days after | {0} days later | ['日数の計算は「later / earlier」'] |
| f88725 | {0} days before | {0} days earlier | ['日数の計算は「later / earlier」'] |
| 3247c2 | Days between, n days after, age | Days between, n days later, age | ['日数の計算は「later / earlier」'] |
| 7febb8 | Pay an hour | Hourly pay | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 49defc | Used last | Recently used | ['通貨の一覧の言葉と同じに'] |
| dc7bc0 | Used last:  | Recent:  | ['通貨の一覧の言葉と同じに'] |
| f03bb9 | A mistake often made:  | Common mistake:  | ['見出し・ボタンの普通の言い方'] |
| d67a00 | A mistake often made | Common mistake | ['見出し・ボタンの普通の言い方'] |
| 3068d2 | When it may be used:  | When it applies:  | ['見出し・ボタンの普通の言い方'] |
| 3903e6 | Signs of sets | Set symbols | ['「sign」は + − の事。記号は「symbol」'] |
| e217c3 | Signs of logic | Logic symbols | ['「sign」は + − の事。記号は「symbol」'] |
| ea6307 | Signs of logic and sets (IT tools) | Logic and set symbols (IT tools) | ['「sign」は + − の事。記号は「symbol」'] |
| a21644 | A sign for writing:  | A symbol for writing:  | ['「sign」は + − の事。記号は「symbol」'] |
| 2911db | The solids in "Tools" include a frustum of a cone, a hemisphere, a spherical cap, an ellipsoid, prisms and a pipe, and "Tanks: liquid and level" gives the amount of liquid in a tank lying down or standing, a sphere or a cone with its point down from the height of the liquid (with how full it is), and the height for an amount (1000 L). Round sizes can be typed as diameters; volumes can be shown in L, mL, m³, cm³, US gal or ft³, and a material (water, concrete, iron…) gives the weight. | The solids in "Tools" include a frustum of a cone, a hemisphere, a spherical cap, an ellipsoid, prisms and a pipe, and "Tanks: liquid and level" gives the amount of liquid in a horizontal or vertical tank, a sphere or a cone with its point down from the height of the liquid (with how full it is), and the height for an amount (1000 L). Round sizes can be typed as diameters; volumes can be shown in L, mL, m³, cm³, US gal or ft³, and a material (water, concrete, iron…) gives the weight. | ['タンクの普通の言い方'] |
| 01875f | Data read in ({0} of your variables and functions could not be made) | Data imported ({0} of your variables and functions could not be made) | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| f9b8be | Characters in a line | Characters per line | ['「a day」のような言い方は、見出しでは「per」か「annual」が普通'] |
| 860719 | {0} parameters, {1} combinations in all | {0} parameters, {1} combinations in total | ['「in total」が普通'] |
| b6ec75 | There is nothing to read in it | There are no rows in it to import | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| db1ba0 | Columns with names and a formula (amount = qty × price), the total and the average of each column with units, CSV files read in and saved | Columns with names and a formula (amount = qty × price), the total and the average of each column with units, CSV files imported and saved | ['「書き出す」が「Export」なので、読み込みは「Import」'] |
| 62131b | Monthly payments, with the yearly interest rate divided by 12. Equal principal: the first payment is the largest. | Monthly payments, with the annual interest rate divided by 12. Equal principal: the first payment is the largest. | ['欄の名前「Annual …」と同じ言葉に'] |
| 088a9b | Interest is added every month (the yearly rate divided by 12), and the saving is paid in at the end of each month. | Interest is added every month (the annual rate divided by 12), and the saving is paid in at the end of each month. | ['欄の名前「Annual …」と同じ言葉に'] |
| 5cce5e | Yield = dividend / price; PER = price / EPS; PBR = price / BPS; ROE = EPS / BPS. Compounded once a year, a month grows by (1 + r)^(1/12); monthly, by 1 + r/12. Growth a year = (end / start)^(1 / years) − 1. | Yield = dividend / price; PER = price / EPS; PBR = price / BPS; ROE = EPS / BPS. Compounded once a year, a month grows by (1 + r)^(1/12); monthly, by 1 + r/12. Annual growth = (end / start)^(1 / years) − 1. | ['欄の名前「Annual …」と同じ言葉に'] |
| 909812 | Using the yearly rate as the monthly one: divide it by 12. | Using the annual rate as the monthly one: divide it by 12. | ['欄の名前「Annual …」と同じ言葉に'] |
| e3a019 | Amount × yearly rate × days / 365. | Amount × annual rate × days / 365. | ['欄の名前「Annual …」と同じ言葉に'] |
| 0cac3c | EOQ = √(2DS ÷ H): the order size where the yearly ordering cost DS/Q equals the holding cost HQ/2, and their total is least. Order point = demand per day × lead time + safety stock; safety stock = k × σ × √(lead time), k from the service level (95 %: 1.645). | EOQ = √(2DS ÷ H): the order size where the annual ordering cost DS/Q equals the holding cost HQ/2, and their total is least. Order point = demand per day × lead time + safety stock; safety stock = k × σ × √(lead time), k from the service level (95 %: 1.645). | ['欄の名前「Annual …」と同じ言葉に'] |
| acc6fa | Orders a year D ÷ Q = {0}; yearly cost DS/Q + HQ/2 = {1} | Orders a year D ÷ Q = {0}; annual cost DS/Q + HQ/2 = {1} | ['欄の名前「Annual …」と同じ言葉に'] |
| db5d97 | (yearly cost {0}) | (annual cost {0}) | ['欄の名前「Annual …」と同じ言葉に'] |
| 9629ec | Averaging yearly growth rates plainly: +50% then −50% is −25%, not 0. | Averaging annual growth rates plainly: +50% then −50% is −25%, not 0. | ['欄の名前「Annual …」と同じ言葉に'] |
