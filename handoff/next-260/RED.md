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
| E11 | 実装8 | ratchet（訳されていない古い文 59 × 8 言語、it.js の caches 68 > 67、testTexts 6 > 5）、one-next8（「{0} boxes」「{0} forms」が 1 の時）、answer-names-221 の LA01（it-rxmake.js 528 の `.map(rowOf)`）、min-checks に test-drawings260・rxbuild260・rxmake260・rxpics260・rxscreens260 | **実装6（22:55）：ratchet（古い文 59 を外し、新しい文 63 を 8 言語に訳した。caches と testTexts も）と one-next8 は fix/screens-it-260 で直した。残りは answer-names-221 の LA01 と min-checks の 5 行だけ** |
| E12 → 済み（fix/screens-it-260 = 6ab998451） | 実装8（実装6 の手が空いたら実装6） | manual/build.py --check：説明書の章 regex-build の言葉（Give an example、Answer one by one、Choose a sample）が、今の画面に無い。新しい文の 8 言語の訳 | |
