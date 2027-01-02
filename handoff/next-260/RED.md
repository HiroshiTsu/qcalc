# まとめた物（stage/next-260-3 = bda0249ee）で落ちる試験（レビュー担当、2027-01-02 21:45）

できた枝を全部つないだ：fix/define-260、feature/history-260、feature/tools-260、feature/input-260、fix/screens-hist-260、fix/screens-words-260、feature/ac-stop-260、fix/left-hist-260、fix/left-words-260、feature/katex-260、feature/typing-260、feature/field-kinds-260、feature/regex-build。**食い違いは、両方の足した物を残して直した。** この後の仕事は、**自分の枝に stage/next-260-3 を取り込んでから**続ける。

**新しい道具：`node tests/ci/here.mjs`** ＝ GitHub の check の仕事「check」と同じ 110 の段を、手元で約 6 分。`--only 言葉` でその段だけ。今日、push してから 1 時間後に見つかる「試験の側の書き忘れ」が 2 回続いたので作った。**枝を渡す前に、必ず 1 回流す。**

下の物は、`node tests/ci/here.mjs --only 試験の名前` で見られる。試験の期待を変える時は、理由を試験の中に書く。製品の誤りなら、製品を直す。直したら、番号の後に「→ 済み（コミット）」。

| 番号 | 誰 | 試験 | 見えた事 |
|---|---|---|---|
| E1 → 済み（01eab21b4） | 実装3 | tests/perf/regex-scan.cjs | vars.ts の withFunction の `/[\d₀-₉]+$/` が、長い数字の列で 2 乗の時間（16,000 字で 100〜800 ms） |
| E2 → 済み（01eab21b4） | 実装3 | k4b-readers（T3〜T7）、note-angle-221（NA-04）、reply-kinds-221（AK05：表の行が「…」でなく「—」） | 止める仕組みの後、答えの来ない依頼が終わらない・違う印になる |
| E3 → 済み（01eab21b4） | 実装3 | requests-wellformed-231 | `send(msg)` が `send(q.line)` になった。2 つのエンジンに同じ文字が行く事を、まだ守っているか |
| E4 → 済み（01eab21b4） | 実装3 | tests/ui/test-acstop260.js の AS06 | 表を途中で止めた後の行が空（手元で 2 回とも） |
| E5 → 済み（681e3f01a） | 実装4 | review7-stats-input（A10 の 4 つ）、history-review-220（IH-6）、k4-waits（W5・W6）、chatgpt-review-221（A10） | 合計の判定が、エンジンに 1 回でなく 3〜6 回聞く（行ごとにも聞く）。**単位の同じ行だけの時は 1 回で済ませる**のがよい。合わない時だけ、行ごとに |
| E6 → 済み（681e3f01a） | 実装4 | codec-tools（backup の 5 つ） | バックアップの中身が前と違う（履歴の行に足した物か）。前の版で読めるかも確かめる |
| E7 → 済み（9b4db9c9f） | 実装5 | price-split（406 の違い） | 「1 円未満は切り捨て」の言葉が増えた。理由を付けて承認（値が同じ事を数えてから） |
| E8 → 済み（9b4db9c9f） | 実装5 | min-checks に test-fieldkinds260 の行 | |
| E9 → 済み（2d7647034） | 実装7 | paste-decimals-231 | 平均取得単価の新しい貼り付け（0445）が、1 つの入口（tableIn）を通っていない。ドイツ語の 1.234,5 などで数が変わらないか |
| E10 → 済み（426320d70） | 実装 | undo-format-221（UF-02）、old-kept-221（qalc.units.typed）、k4-fresh-persist | 新しく保存する物の表と、古い版の物から始める試験 |
| E11 → 済み（2d6aaf470、fix/screens-it-260） | 実装8 | ratchet（訳されていない古い文 59 × 8 言語、it.js の caches 68 > 67、testTexts 6 > 5）、one-next8（「{0} boxes」「{0} forms」が 1 の時）、answer-names-221 の LA01（it-rxmake.js 528 の `.map(rowOf)`）、min-checks に test-drawings260・rxbuild260・rxmake260・rxpics260・rxscreens260 | **実装6（22:55）：ratchet（古い文 59 を外し、新しい文 63 を 8 言語に訳した。caches と testTexts も）と one-next8 は fix/screens-it-260 で直した。残りは answer-names-221 の LA01 と min-checks の 5 行だけ** |
| E12 → 済み（fix/screens-it-260 = 6ab998451） | 実装8（実装6 の手が空いたら実装6） | manual/build.py --check：説明書の章 regex-build の言葉（Give an example、Answer one by one、Choose a sample）が、今の画面に無い。新しい文の 8 言語の訳 | |

## GitHub の check で見つかった物（run 53306911540、3bbff84db、レビュー担当 01-02 23:50）。**ほかの仕事より先に**

手元で流す時は、ジョブの記録（`gh api repos/HiroshiTsu/qcalc/actions/jobs/<番号>/logs`）の最後の方に、落ちた所がある。直したら、その試験を手元で通してから push。土台は feature/next-260 の先端。

| 番号 | 担当 | 試験（ジョブ） | 中身 |
|---|---|---|---|
| E13 | 実装3 | tree-oracle --kind forms（165085138263） | **答えの間違い**：`2^((8° − 18′) / (1°))` が `256 × 3.47E−311^arcmin`（正しくは 207.936…）。分・秒の入った指数で、角度どうしの割り算が約分されない。3 つの例。2.5.1 でも起きるかを先に見る |
| E14 | 実装3 | against-old の表（165085138328）、changed（35） | 前の版と違い、理由の無い物。`2cos(2 m)`・`ln(5 m) + 1`（単位の付いた数を断る）が多い。狙いどおりなら理由を書く |
| E15 | 実装3 | define-same（2 つのジョブ）、leftover-231 | `vol = as code` と `2 × (2 回)` が、決めた物がある時とない時で分かれる。`set_ans (47 593.372 593)^(11:42:35)` の後の ans が 1 と出る（断っている事を言わない） |
| E16 | 実装3 | invariants の letternotice221 LN03、walk の IN08 | IN08：`k = 5 m to cm` の後の `k × 2` が `10 m`。試験が古いのか、表示が変わったのか |
| E17 → 済み（c408fb6b5） | 実装 | walk 3：caretseen CS01・CS03 | 自然表示で、低い画面（320×568、360×560）：欄が見えない（65 px の所に 14〜18 px）。候補の列か、列の高さ |
| E18 → 済み（c408fb6b5） | 実装 | walk 11：modetap230 MT05・「cannot be touched: #chip-angle」（411×926）、walk 4：aria | 「計算中… 中止」の知らせは、レビュー担当が下に移した（上の帯の ⋯ と名前を隠していた）。MT05 はその後で見る。aria は記録で中身を見る |
| E19 | 実装4 | shape 1〜3：SS01、ES01（line-details・line-details-row で「opened」を 20 秒待って終わる）、ES02（4・5・6）、ES03（5・5） | 行の「詳しく」が開かない、または名前が変わった。読み上げの名前、2 度押し |
| E20 | 実装5 | walk 12：TU02（欄を押した時に動く：pnl・margin・edge、320 と 360 で 46〜152 px）、TU03（税のボタン） | 欄を押した時に、その欄が動かない事。キーの列が出る所と、上に出た候補の列 |
| E21 | レビュー担当 | ui 1〜3、guard RG20、mutate の表、walk 10 | 直した：候補の列を 48 px に、「°」の名前、「元に戻す」が候補の列に重なる、分類の列の測り方、正規表現の 2 列 |

## 絵で見えた物（QCalc実装6、01-03 01:15。shots.cjs ALL=1、日本語 360 px）

| 番号 | 担当 | 所 | 中身 |
|---|---|---|---|
| E30 | 実装5 | 単価の比較 | 「1 個あたり 497.404安い」：数と「安い」の間に空きと通貨が無い。A の単価は 0.5960、B は 498.000 と、桁のそろえ方が違う |
| E31 | 実装5 | 値段 | 「0.01 USD未満は切り捨て」：ほかの所は「USD 未満」のように空ける |
| E32 | 実装5 | 測った値から体積 | 「22000 L」「21333.3 L」：5 桁以上の区切り（22,000）が無い。ほかの道具は付く |
| E33 | 実装5 | 株の損益、信用取引 | 名前と説明が、語の途中で折れる（「手取／り」「引いたあ／と」「損／失」）。IT の道具では `word-break: auto-phrase`（日本語だけ。古い WebView では今まで通り）で直った |
| E34 | 実装4 | 物理の公式 | 公式を選ぶ所が「等加速度運動：時間を使わない式　v² −」で切れる。IT の道具では、選んだ名前が入る大きさまで字を小さくした（it.js の fitPick） |
| E35 | 実装4 | test-staleshape222 | `--only` の graph-2d-calculus と graph-sliders が違う。直す前の f4fa18236 でも同じ |

## 2 回目の check（run 53315301139、0246c307c、レビュー担当 01-03 01:36）。1 回目の 20 余りから減って、残りは下だけ

| 番号 | 担当 | 試験 | 中身 |
|---|---|---|---|
| E13・E15 | 実装3 | reading 1・2（tree-oracle forms、leftover-231、against-old の表） | 残り：`sinh(2 m)` とその形 10（ln・cos と同じ決まりなら理由を書く）、`(47 593.372 593)^(11:42:35)`（11:42:35 は時間の単位の付いた数か。今までは答えが出た）、`2^((8° − 18′) / (1°))` の答えの間違い |
| E14 | 実装3 | changed | REASON と出た物は理由がある（不合格ではない）。終わり方だけ見る |
| E19 | 実装4 | shape 1〜3：SS01、ES01（line-details-row）、ES02、ES03 | そのまま残っている。見直しより先に |
| E20 | 実装5 | walk 5：TU02・TU03 | そのまま残っている。E30〜E33 と一緒に |
| E36 | 実装 | mutate：digits.ts（`a > 0` の後の `s[a − 1]` の所 2 つ）、numbers.ts（`bigWords` の `&&`）、measures.ts／unitwhy.ts（`inside`・`known`・`has`・`number` の 5 つ） | 生き残った変え方。試験を足すか、同じ意味なら理由を書く。unitForNumber は core/src/unitwhy.ts に 1 つにした（実装3 の unitplace.ts は入れていない：中身は unitwhy.ts が全部持つ） |

