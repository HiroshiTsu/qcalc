# refactor/k4-fresh-persist：段 3（K4）覚えた結果と保存を「今」に合わせる

- 担当：QCalc実装2。
- 頼み：レビュー担当の 12-21 14:37【２】（段 3 は K4：defsVersion、settingsKey、derivedCache、persist。caches と rawStores を 0 に）。16:46【２】【３】（付録 A、N-2 を段 3 で直して 2.2.1 に入れる）。
- 案：plan/refactor-prevention-221 の handoff/plan/refactor-prevention-221.md §3「K4」と付録 A（afdfbf8c）。
- 基点：refactor/k2-ask-commit の 815f20b7（段 1）。段 0 の 0103d282（CI の直しと I2-05・I2-06）を取り込んだ（795b71ef）。
- 移すだけ（動きを変えない）コミットと、動きを変えるコミットを分けた。

## コミット

| コミット | 種類 | すること |
|---|---|---|
| 8248414c | 試験 | core/test/k4.test.ts、tests/refactor/k4-fresh-persist.cjs（8 件。815f20b7 では 8 件とも落ちる）。I4-05・I4-06 は、値をページの手で「,」のまま残してから「.」で読む形にした（下の「試験の期待値を変えた所」）。graph-review8 の WW-5 は、ページが使う鍵で比べる |
| cbdac76a | core | core/src/fresh.ts と core/src/persist.ts。ページはまだ使わない |
| 98220fc5 | 動きを変えない | 保存は全部 store.persist（0020）を通す。鍵の種類は QalcCore.persist.PAGE_KEYS。式・表の鍵は store.kept で読む（この時点では store.get と同じ）。rawStores 152 → 0 |
| be6c7519 | 動きを変える（WW-2） | 打った式・数（expr）と、打った文字を持つ表（table）は、エンジンの形と数の書き方を一緒に保存し、今の書き方で読む |
| 9eaa30e3 | 動きを変えない | 覚えた答えを Bridge.fresh.derivedCache にした（8 つ）。invalidateCatalogs は定義の版を進めるだけになった。core の defCache・clearDefCaches を外した。caches の数え方を「呼び出しより長く生きる Map・Set」に絞った（122 → 2）。shared 636 → 634。core の大きさの上限 250,000 → 275,000 |
| 5c54e2a4 | 動きを変える（N-2、I4-01） | グラフ・3D の標本と回転体の答えに、定義の版を付けた。式を変える Bridge.commit で版を進める。計算メモの表の値と単位の次元も derivedCache にした（caches 2 → 0） |
| 795b71ef | 取り込み | 段 0（refactor/guards-221）の CI の直しと I2-05・I2-06 |
| 36a7cffe | 見張り | invariants-known.json から I4-01・I4-05・I4-06 を外した。k4-fresh-persist を CI の段に足した。fresh.ts と persist.ts を変異試験に入れた |
| f92e2352 | 記録 | この記録。ratchet-guard の件数の確かめを 34 にした |
| e56cbc2c | 取り込み | integration/2.2.1 の 621904cc（段 0・1、1E、G2）。G2 の qalc.angle221（0040）を store.persist にして flag で登録した（レビュー担当 17:3x：rawStores 153 → 0）。0060 の評価の行も persist にした |

## 仕組み

### 定義の版（defsVersion）と設定の鍵（settingsKey）

- Bridge.fresh = QalcCore.fresh.scope()（0030）。ページに 1 つ。試験のページはそれぞれ自分のものを持つ。
- **版を進める所は 2 つ**（どちらも Bridge.fresh.defsChanged()）。
  - invalidateCatalogs（0380）。定義の作成・変更・取り消し、定義の画面、CSV の読み込み、エンジンの起動し直し、為替の読み直しは、どれもここを通る。
  - Bridge.commit（0030）。式が何かを変える（isAutoSafe が偽）とき、その答えの後に進める。
    - 答えの後にする理由：その前に頼んだもの（エンジンは順に答える）は、前の版のまま覚えさせる。
    - 先出し（Bridge.ask）は、版を進めない。
- 設定の鍵：settingsKey(fields, SettingsSnapshot)。選べる設定は angle、precision、approx、complex、units、numfmt、fraction の 7 つ。
  - 今の設定は Bridge.fresh.useSettings(settingsNow) で渡す（0470。settingsNow と Bridge の両方を知っている部品なので、部品をまたぐ名前を増やさない）。
- **グラフの標本の鍵**：Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES)。
  - SAMPLES の中身は、定義の版と、角度・複素数・単位の 3 つ（WW-5 の 3 つ）。
  - P.fresh と Q3.fresh は、この鍵が違えば描き直してから、零点・極値・接線・測ることをする。
  - core の settings.sampleKey は SAMPLES に移した（試験も k4.test.ts に移した）。

### 覚えた答え（derivedCache）

- `Bridge.fresh.derivedCache(名前, { defs, settings })` は、版か設定の鍵が変わると、次に使うときに自分で空になる。
  - 同じ名前を 2 回作ると TypeError になる。どれも start() の中で 1 回だけ作る（K4-07 で確かめる）。
- 登録した 10 個：

  | 名前 | 依存するもの |
  |---|---|
  | exact、realParts、realRegion、enclosed、tankHead、callKind | 定義 |
  | revArc、revSolve | SAMPLES（定義 ＋ 角度・複素数・単位）。前は鍵の頭に sampleKey を付けていた |
  | notesTable（計算メモの表のセル） | 定義 ＋ 角度・精度・近似・複素数・単位・分数・数の書き方 |
  | unitDims（単位の次元） | 定義（利用者の単位、為替の読み直し） |

- **見張り caches**：page の Map・Set のうち、呼び出しより長く生きるものだけを数える。
  - 数えるもの：start() の中や一番外で作るもの、物や外の変数に置くもの、後で動く関数（イベント、タイマー、渡した関数）が持つもの。
  - 1 回の仕事で捨てる一時のもの（重なりを除く Set など）は数えない。前の 122 のうち 88 がこれだった。
  - 数えるもののうち、答えでないもの（状態、画面の要素、指、定数、1 回の仕事）には、宣言の行に `// cache-ok: 理由` の印を付けた（29 行）。
  - 上限は 0。

### 保存（persist）

- **store.persist(鍵, 値)**（0020 の store のメソッド）だけが store.set を呼ぶ（rawStores 0）。
  - 登録していない鍵や、種類に合わない値は store.misfits に入れ、console.warn も出す。試験では 0 件。
  - 第 3 の引数 asKept：データのファイルやリセットの取り消しで、保存した形のまま戻すとき。
- **鍵の種類**（QalcCore.persist.PAGE_KEYS、87 個）：flag、count、text、data、expr、table。
  - **expr**：グラフの欄と範囲（2D、t・θ、3D）。
    - `{ kept: 1, nf: 数の書き方, e: エンジンの形 }` で保存する。読むとき（store.kept）は、今の書き方の toDisplay で出す。
  - **table**：fields に書いた所の文字だけを、エンジンの形にする。
    - 該当：換算（va）、値の表（a・b・step）、回転体（k・sk・own）、体積（vals.*.*）、図形（v.*.*・amt.*・dv）、輪郭（shrink・rows・inner・dv）、測った値（rows・a・b・grid）、物理の公式（vals・own）、自分の公式（*.eq）、STL（mm）、2D・3D の縦横の比の鍵（exprs）。
  - **table（own）**：自分で数の書き方を持つもの。道具（f）と統計（fmt）。今までどおり。
  - **data**：エンジンの形で持つもの（履歴、メモリー、入力欄の下書き、RPN）と、数を打たないもの。
  - 2.2.1 より前に保存した値（kept が付かないもの）は、今までどおり読む（今の書き方の文字として）。
- 数の書き方とその 2 つの変換（toInternal、toDisplay）は、0050 が store.form として渡す。
  - 数の書き方の名前は、ここ 1 か所で作る。道具の fmt0 と統計の fmt もここから取る。

## 不具合の記録（9 項目）

### N-2（中、段 0 で見つけた）定義し直した後も、描いた標本と回転体が前の関数のまま（I4-01）

1. 発生原因：`ff(x) := x` で ff の回転体（0〜1）を出した後、`ff(x) := 2x` にしてもう一度開くと、前の ff の値が出た。
   - 出た値：体積 1.047、表面積 4.443、7.584。
   - 新しく開いたページの値：4.189、14.050、26.616。
2. 根本原因：グラフの標本は、作ったときの設定（WW-5）だけを持ち、定義の版を持っていなかった。そのため、描き直されなかった。
3. 既存の試験で見つからなかった理由：WW-4 の試験は、覚えた答えが空になるかだけを見ていた。標本は見ていなかった。段 0 の I4-01 で見つけた。
4. 暫定対策：なし。
5. 恒久対策：
   - 標本の鍵を freshKey(SAMPLES) にした。定義の版を含む。
   - 版は invalidateCatalogs と、式を変える Bridge.commit の答えの後に進める。
   - 回転体の revArc と revSolve も、SAMPLES に依存する derivedCache にした。
6. 横展開：
   - 計算メモの表のセル（TB.calc）は、表を開いている間、定義や設定が変わっても前の値を出していた。notesTable にした。
   - 単位の次元（unitDims）は、為替や利用者の単位が変わっても前のままだった。derivedCache にした。
7. 再発防止試験：k4-fresh-persist の K4-06（2 件）と K4-07（2 件）、I4-01、core の k4.test.ts（freshKey、derivedCache、SAMPLES）。
8. 効果確認：
   - I4-01 は、815f20b7（段 1）で落ちた（上の値）。このブランチでは通る（4.188 790 2、14.049 629、26.616 と同じ）。
   - K4-06 と K4-07 は、815f20b7 では 4 件とも落ちる。
9. 残存リスク：
   - await の間に定義が変わり、古い版の答えが新しい版の鍵で覚えられることは、まだ起こりうる。エンジンは順に答えるので、Bridge.commit の経路では起きない。ほかの経路（invalidateCatalogs だけを呼ぶ所）で、答えを待っている間に定義を変えたときに起こりうる。
   - これは段 2（K3、通り道と世代番号）の範囲。

### WW-2（中、全体の見直し 12-21）「,」で打ったグラフの欄と範囲、換算の値が、「.」にすると違う式で読まれた（I4-05、I4-06）

1. 発生原因：数の書き方「,」で `x^2 + 1,5`、範囲 `-0,5`〜`2,5` を描いた後、「.」にしてからグラフを開くと、違う式で描かれた。
   - 送られた式は `x^2 + 1;5`（2 つの式）だった。
   - 換算の 1,5 は、値が出なかった。
2. 根本原因：欄の文字を、見えるとおりに保存していた。数の書き方を一緒に持っていなかった。同じ画面の中で書き方を変えたときは書き直していたが、次に起動したときには直されなかった。
3. 既存の試験で見つからなかった理由：数の書き方の試験は、1 つのページの中で書き方を変えていた。保存してから別の書き方で読む往復はなかった。
4. 暫定対策：なし。
5. 恒久対策：
   - 保存は全部、鍵の種類を知る store.persist を通す。
   - expr と table は、エンジンの形と書き方を一緒に保存し、store.kept で今の書き方にして読む。
6. 横展開：同じ形の保存を、全部 table にした。
   - 図形、輪郭、測った値、回転体の k・断面、体積、値の表、STL、物理の公式、自分の公式、縦横の比の鍵。
   - 前の I4 の頭書きで「未実施」としていたもの（図形、測った値、輪郭）も、これで同じになった。
7. 再発防止試験：
   - K4-01（store.set は persist だけ）、K4-02（鍵は全部登録してある）、K4-03（式・表の鍵は kept で読む）。
   - K4-04（「,」で保存して「.」で読み、また「,」に戻す）、K4-05（前の版の値）。
   - I4-05、I4-06、core の persist の試験。
   - 見張り rawStores 0。
8. 効果確認：
   - I4-05：815f20b7 では `["x^2 + 1;5","-0,5","2,5"]` で落ちた。このブランチでは `["x^2 + 1.5","-0.5","2.5"]` で、新しいページと同じ。
   - I4-06：815f20b7 では値が空で落ちた。このブランチでは 0.93205679 で、同じ。
9. 残存リスク：
   - **計算メモ（qalc.notes）と式のフォームの下書き（qalc.forms）は、打ったとおりで書き方を持たない（未実施）**。メモの行は文と式が混ざるので、toInternal では書き換えられない。行ごとに書き方を持たせるのは、次の作業にした。
   - 2.2.1 のデータのファイルを 2.2.0 で読むと、グラフの欄が `{ kept: … }` のまま入る（古い版は新しい形を知らない）。2.2.1 で 2.2.0 のファイルを読むのは、そのまま通る。

## 試験の期待値を変えた所

- **I4-05・I4-06（test-i4-fresh.js）**：前は、保存の中身を「,」の文字で直接入れていた（`'x^2 + 1,5'`）。
  - しかし、その文字だけでは、どの書き方で打ったかが分からない。「,」で打った 1,5 と、「.」で打った値の並びを、どのコードも見分けられない。
  - そこで、ページを「,」で開いて欄に打って描き、ページが保存したものをそのまま「.」のページに渡す形にした。利用者がすることと同じ。
  - 815f20b7 と 780b83fe では、前と同じに落ちる（上の 8）。
- **graph-review8 の WW-5**：P.sampleKey と比べる鍵を、ページが使う形にした。ページのソースに QalcCore.fresh.SAMPLES があれば、その freshKey を使う。なければ、前の settings.sampleKey を使う。
- **budget.test.ts**：core の大きさの上限を 250,000 から 275,000 バイトにした。
  - 大きさは 246,959 から 260,821 バイトになった。
  - キーが描かれるまでの時間（PC、試験のサーバー、5 回の中央値）：前は 426 ms と 354 ms、後は 345 ms と 374 ms。揺れより大きな差はない。
- **r3 の defCache の試験**：関数を外したので、k4.test.ts の derivedCache・defsChanged に移した。
- **ratchet-guard**：RG24（返した関数が持つ Map）、RG26（derivedCache）、RG32（persist のメソッド）、RG33（1 回の仕事の Set は数えない）、RG34（物に置く Map）。

## 試験

| 試験 | 815f20b7（段 1） | このブランチ |
|---|---|---|
| tests/refactor/k4-fresh-persist.cjs | 8/8 落ち | 9/9（K4-07 の「start() で 1 回」を足した） |
| core（npm test） | k4.test.ts が読めずに落ちる | 144/144（k4 は 14 件） |
| 変異試験（fresh.ts と persist.ts） | — | 111 個すべて殺した |
| refine-221、memory-keys-221、graph-review8、history-review-220、csv-hist-review7、input-review-220、review7-stats-input、k2-ask-commit | 5、8、10、40、17、18、27、5 | 同じ数で全部通る（コミットごとに流した） |
| I1〜I4（tests/ci/invariants.sh、アプリのエンジン、手元） | I4 3/6（I4-01・05・06 が落ちる） | exit 0。I1 13/16（既知 3）、I2 6/6、I3 3/4（既知 I3-03）、I4 6/6 |
| ChatGPT の 37 件（fix/test-chatgpt37-221 の 7af312a4 の試験をこのブランチで） | — | 34 合格、3 件は既知（A5、A6、A9）。レビュー担当の 65205cc7 と同じ |
| 画面の試験（アプリのエンジン。前は 815f20b7、後はこのブランチ）：test-backup210、test-vtable200、test-conv200、test-cadrev200、test-review5tools210、test-review8graph | 14、3、12、8、9、10 で全部通る | 同じ数で全部通る |
| ratchet | rawStores 152、caches 122、shared 636 | rawStores 0、caches 0、shared 634。ほかは同じ |
| ratchet-guard | 31/31 | 34/34 |
| types・parts | 220、cross 2,466 | 220、cross 2,465 |
| CI の check の全段（手元、/tmp/runci.py） | — | 49 段。1 回目は ratchet-guard だけ exit 1（件数の確かめが 31 のままだった）。34 に直して流し直し、exit 0。ほかの 48 段は 1 回目から 0 |
| 20 万桁（tests/phase4/precision.sh） | — | PASS 200000 digits（エンジンは変えていない） |

### integration/2.2.1（621904cc）を取り込んだ後（e56cbc2c）

- CI の check の全段（手元、50 段。37 件の段を含む）：すべて exit 0。
- I1〜I4（段 1E の新しいエンジン）：exit 0。I1 15/16（既知 I1-E4）、I2 6/6、I3 3/4（既知 I3-03）、I4 6/6。
- 20 万桁：PASS。
- k4-fresh-persist 9/9、core 144/144、graph-review8 10/10、ChatGPT の 37 件は 34 合格・既知 3。
- ratchet：rawStores 0、caches 0。

## 付録 A の合格条件（段 3 に関わる行）

- 最初の決まり（I2 に 2 つ）：I2-05 と I2-06 を段 0 に足した（0103d282）。このブランチでも 6/6 で、通った。
- §2.1「元の式の unc と結果の近似の幅は別に持つ」：**決めてもらうことがある（下）**。
  - 段 3 では、履歴の行の unc（元の式の近似の小数）を、今までどおり行の欄として data で保存している。
  - 結果の近似の幅は、保存していない。≈ の答えの最後の桁の半分として、毎回 result の文字から出している。
- §7 の 0（37 件）：このブランチで 34 合格、3 件は既知で、通った。

## 決めてほしいこと

- **§2.1 の「別に保存」の範囲**。案は 2 つ。返事が来るまでは (b) にしている。
  - **(a)** 行に新しい欄（結果の近似の幅、エンジンの形の 10 進）を足して保存し、CSV にも列を足す。
    - 0550 と行の型に触るので、段 4（K1）の Operand・RowValue と重なる。
  - **(b)** 段 3 では、保存の登録で unc と結果を別の欄として扱う（表示の形を混ぜない）だけにする。幅を持つのは段 4 にする。

## 流していない試験（未実施）

- 実機（AQUOS sense8、Android 16 のデバイス保護 ON）。オーナーとの確かめ。
- 全体試験（約 3,000 項目）。段 0〜5 が全部入った後に 1 回（D-013）。
- 計算メモと式のフォームの下書きを、別の書き方で読む往復（上の残存リスク）。
- 10 言語の画面。見た目は変えていないので撮っていない（ui-review なし。画面とタップ数は変わらない）。
