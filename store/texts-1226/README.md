# Google Play の文の書き直し（D-193、QCalc実装2、12-26〜27）

- `<掲載情報>.md`：名前、短い説明 2 案、説明、文字数、検索の言葉、日本語訳、例の答え。`text/` から作る（`python3 build.py`）。Play Console に貼る物は `text/<掲載情報>.txt` と同じ。
- できた物（12-27）：es-419、en-US、ja、en-GB、es-ES、pt-BR、de、fr、fr-CA、it、id、ko、zh-TW、en-IN、hi-IN（15）。**短い説明は案 A に決定（D-195）**。Play Console に貼るのは `@shortA`。B は記録として残す。
- **オーナーと見る所**：en-IN と hi-IN の説明（ストアの今の説明と名前は、手元に写しがない。名前は en-GB と同じ物を書いた。変えずに今の物を残す）。hi-IN は最初の段落だけヒンディー語。
- 韓国語は辞書が助詞の付いた語を知らないので、辞書では一部しか確かめられない（人の読み直しだけ）。hi-IN と zh-TW は辞書なし。どの言語も、その言葉を母語とする人の確かめは未実施。
- `spell.py`：つづりの点検（`pip install phunspell`。store/ だけの道具で、製品には入れない）。辞書にないが正しい語は `allow.json` に理由つき。
- `answers.cjs`：例の式を 2.3.1（fd2531b7）に打って、答えを `answers.json` に書く。
- 名前はどれも今のまま（検索の言葉が入っていて、順位が動く理由を作らない）。

## 12-27 の足し（D-202）
- 説明文に「IT エンジニアに」と「最大 20 万桁」の段、短い説明の案 C（IT の言葉）。**15 の掲載情報の全部**（レビュー担当 14:35：返事を待たずに作る）。短い説明 A にも 20 万桁と Pro（D-206）。「1000 桁を超えると」とは書かず、「無料版は 1000 桁まで」は 20 万桁の段に 1 回だけ（D-207）。前の文は 487ade33。hi-IN は Play に貼らない。
- 全部の言語で言い方を直し（D-205）、QCalc実装6 の読み合わせ（WORDS-231-6.md）と、日本語はレビュー担当の案（WORDS-231-ja.md）を入れた。母語の人の確かめは、まだ。
- **貼るのは 2.3.1 が出てから**（es・pt-BR の `sen 30°` は 2.3.1 で読めるようになった）。
- 20 万桁と書く所には必ず QCalc Pro と書いた。
- README（英・日）と docs/index.html にも、IT の道具の段を足した。

## 今の文と変えた事
- 順番：何のアプリで誰に役立つか → 学校・仕事・毎日の例（式と答え）→ できること → Pro → プライバシー・GPL・端末。「New in 2.0」はなくし、IT・CAD・AR は後ろの 1 行ずつにした。
- QCalc Pro：境目は変えていない。今の文は「ほかはすべて無料」と書きながら、回帰曲線・株の信用取引と建玉・自分の物理の公式・練習プリント・計算メモの表モードを Pro に数えていなかったので、足した（PRO_GATES のとおり）。3D グラフを 1 回試せる事も書いた。
- オープンソース：2.3.0 で使う Giac（GNU GPL v3 以降）を足した。

## 調べた所
Google Play の公開ページ（WebSearch で play.google.com だけを検索）：HiPER Scientific Calculator（en-US、ja）、Calculadora científica Pro、Keymath、NexusCal、Symbolic Calculator（es）、関数電卓（com.buta.caculator）、Mathlab、Calc300、Desmos（ja）。スペイン語は、QCalc実装6 の handoff/growth-1226/search-es.md も使った。cz.hipercalc の es-419・MX と com.scientificCalculator のページは開けなかった（許可の待ち）。
検索の回数や候補の言葉は未確認。

## 12-28 の直し（QCalc実装8、2.3.1 = fd2531b7 のアプリと見比べた）
- 例の式（14 の掲載情報）を fd2531b7 に打ち直した。答えは全部、文と同じ（`answers.json`）。
- QCalc Pro の段：「ほかはすべて無料」と書きながら、最大解像度の画像と、タンクの早見表（どちらも Pro）が抜けていた（ja だけは書いてあった）。13 の掲載情報に足し、4,000 字に収まるように同じ段の言葉を短くした。タンクの鏡板の言い方は、アプリの言葉に合わせた（de Tankböden、id kepala tangki）。
- README と docs/index.html の本物は docs/count-231 の枝。ここの写しは、それと同じ物。
