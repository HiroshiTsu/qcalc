# Google Play の文の書き直し（D-193、QCalc実装2、12-26〜27）

- `<掲載情報>.md`：名前、短い説明 2 案、説明、文字数、検索の言葉、日本語訳、例の答え。`text/` から作る（`python3 build.py`）。Play Console に貼る物は `text/<掲載情報>.txt` と同じ。
- できた物：es-419、en-US、ja。残り（en-GB、es-ES、pt-BR、de、fr、it、id、ko、zh-TW と、en-IN・hi-IN の最初の段落）は、レビュー担当が見た後。
- `spell.py`：つづりの点検（`pip install phunspell`。store/ だけの道具で、製品には入れない）。辞書にないが正しい語は `allow.json` に理由つき。
- `answers.cjs`：例の式を 2.3.0（730dbd4f）に打って、答えを `answers.json` に書く。
- 名前はどれも今のまま（検索の言葉が入っていて、順位が動く理由を作らない）。

## 今の文と変えた事
- 順番：何のアプリで誰に役立つか → 学校・仕事・毎日の例（式と答え）→ できること → Pro → プライバシー・GPL・端末。「New in 2.0」はなくし、IT・CAD・AR は後ろの 1 行ずつにした。
- QCalc Pro：境目は変えていない。今の文は「ほかはすべて無料」と書きながら、回帰曲線・株の信用取引と建玉・自分の物理の公式・練習プリント・計算メモの表モードを Pro に数えていなかったので、足した（PRO_GATES のとおり）。3D グラフを 1 回試せる事も書いた。
- オープンソース：2.3.0 で使う Giac（GNU GPL v3 以降）を足した。

## 調べた所
Google Play の公開ページ（WebSearch で play.google.com だけを検索）：HiPER Scientific Calculator（en-US、ja）、Calculadora científica Pro、Keymath、NexusCal、Symbolic Calculator（es）、関数電卓（com.buta.caculator）、Mathlab、Calc300、Desmos（ja）。スペイン語は、QCalc実装6 の handoff/growth-1226/search-es.md も使った。cz.hipercalc の es-419・MX と com.scientificCalculator のページは開けなかった（許可の待ち）。
検索の回数や候補の言葉は未確認。
