# 不具合が起きにくいコードへのリファクタリング設計 第 7 版（2026-12-15、D-042・D-044）

> **この文書だけを読めばよい（第 7 版、12-15）。** 第 6 版までの refactor-design.md、[design-review-20261214.md](design-review-20261214.md)〜[design-review-5-20261214.md](design-review-5-20261214.md)、[modernization-plan.md](modernization-plan.md)、QCalc実装の見直し（design-review-impl-20261215.md、refactor/pilot-price-split にある）、ChatGPT の独立レビュー（[handoff/reviews/chatgpt-20261215-refactor-review/review.md](../reviews/chatgpt-20261215-refactor-review/review.md)）を、1 つの設計にまとめた。古い文書は記録として残す。**食い違う所は、この文書が優先する。** 何をなぜ変えたかは、最後の「版の記録」に書いた。

- 書いた人：QCalc実装2（レビュー担当 12-15 13:39 の依頼、D-042・D-044）。基点：integration/2.0.1-codex b05655d。
- 測った数（行数、呼び出しの数、共有の変数）は、b05655d の app/assets/app.js（33,971 行）と it.js（5,791 行）を構文の木（acorn）で数えたもの。測り方は付録 B。
- 一緒に読むもの：不具合 83 件の一覧表 [defect-prevention-matrix.md](defect-prevention-matrix.md)（どの部品がどの不具合を防ぐか）、パイロットの記録 pilot-price-split.md（refactor/pilot-price-split と fix/pilot-price-split-reading）、決めたこと [handoff/plan/decisions.md](../plan/decisions.md)。

## 0. 答え（オーナーの質問 12-14「バグは発生しないソースコードにリファクタリングできますか」）

- **不具合がまったく起きないコードにはできない。** 仕様の決めごと（C2 の午前12時）、数学の境目（A）、状態と時間の競合（S）、文言（T）、エンジン本体の不具合は、コードの形では防げない。
- **原因の多い 7 種類（N・P・R・V・L・E・D、83 件中 67 件、81 %）は、仕組みで「書けない」か「境目で止まる」形にできる。** 正しい書き方を core に 1 か所だけ用意し、全部の道具がそれを使う。違う書き方は検査で止める。
- 残りの 16 件（A・S・T・O）は、独立した期待値の試験、10 言語の試験、レビュー、チェックリストで防ぐ。
- 進み具合は [defect-prevention-matrix.md](defect-prevention-matrix.md) の「確認の状況」で測る。今は、直しは 83 件とも確認済み、**仕組みで防いだことを確かめたものは 0 件**（13 件は一部の場所だけ、58 件は部品がまだない、12 件は仕組みの対象外）。

## 1. 前提（決まっていること）

| 項目 | 決まり | 出どころ |
|---|---|---|
| 時期 | 2.1.0 の公開の後に行う | D-042、D-044 |
| 製品のライブラリ | 増やさない（BigInt とエンジンで作る）。製品に入れてよいのは ARCore、occt-import-js、Giac、MathLive、MathJax 4、Filament だけ | AGENTS.md、D-004・D-013・D-014 |
| 開発用の道具 | TypeScript（6.0.3）と @types/node（22.20.8）だけ。版まで固定し package-lock.json を置く。ESLint・esbuild などは入れない | D-045、D-046、パイロット |
| core の言語 | 新しい core は .ts（消すだけで JavaScript になる書き方 erasableSyntaxOnly だけ）。app.js などの古いファイルは JavaScript のまま | D-046 |
| 読み込み方 | 画面は file:///android_asset/index.html から、ふつうの script で読む。ES モジュール（import）は使えない。core は 1 つのふつうの script（app/assets/qalc-core.js）にして window.QalcCore に出す | 見直し 1 #1、見直し 2 #3、パイロット |
| 文法の水準 | 今は ES2020 で、`?.`・`??`・`#` を使わない（BigInt は可）。「Chrome 119 で動く」まで上げることは決まったが、上げる前に Play Console の数で古い端末の割合をオーナーと確かめる。確かめるまでは今の水準。水準は build の設定 1 か所で決め、検査が止める | D-046 |
| 精度 | 最大 200,000 桁を落とさない。エンジンとの受け渡しは文字。計算値・正確な結果・履歴の値・保存の値を JavaScript の Number にしない | AGENTS.md「高精度計算の必須要件」 |
| 保存 | 今の store（ネイティブのファイルと localStorage に世代の番号つきで 2 つ写す）を使う。新しい保存の仕組みは作らない | 見直し 3 #3 |
| 欄の道具 | 今の simpleTool（15 の道具）を育てる。欄の部品は simpleTool 以外の道具（図形、換算、統計、IT など約 40）も使う | 見直し 2 #1、見直し 3 #1 |
| 課金の境目 | PRO_GATES（第 4 版の数え方で 67 か所）を変えない。特性試験は無料と Pro の両方で流す | AGENTS.md、見直し 3 #4 |
| Android | デバイス保護 ON を保つ。Android のビルドの手順は変えない | AGENTS.md |
| 担当 | core の持ち主は QCalc実装（変えたい人は持ち主に頼む）。網と試験の道具は QCalc実装2。設計とレビューは指示役 | 見直し 3 #9、D-042 |
| CI | GitHub Actions の設定はオーナーと一緒に有効にする。それまでは同じ検査を手元で流して記録する | D-045、§7 |

## 2. 考え方（7 つ）

1. **数は境目で 1 回だけ読み、中では数の型で持つ。** 欄・CSV・JSON・エンジンの答えという入口で 1 回だけ読み、§3 の 4 つの型（Decimal、Rational、ExactExpression、ApproximateValue）のどれかにする。JavaScript の Number は描画と、確かめ済みの個数・桁数・添字だけに使う。
2. **読み取りは必ず 3 つの答え**：空欄／数／数でない（理由と場所つき）。「数でない」を空欄として扱う道はない。欄ごとに許す書き方（FieldPolicy）を宣言する。
3. **答えは 1 つの入れ物（Result）**：正確な値、近似の値、表示の文字、丸め方、利用者が選んだ端数処理を一緒に持つ。#n と ans は入れ物の valueForNext() から取る。表示の文字からは取らない。
4. **保存の形は種類ごとに対で 1 か所（Codec）**：書く（encode）と読む（decode）を対で登録する。書く前に読み戻して同じかを確かめる。読むのは全部成功してから入れ替える（SafeStore）。
5. **エンジンとの出入りは 1 つの門（EngineGate）**：渡すのは文字だけ。受けた答えは ±の幅・桁不足・近似の 0 を確かめ、必要なら桁を上げて計算し直す（FE-01 の仕組みを全部の道具へ）。
6. **共有の状態は 1 つずつ持ち主に渡す**：app.js の 140 の共有の変数を、§5 の順で、読むだけの写し・入れ物・持ち主のオブジェクトに移す。core は共有の変数を読まない。
7. **網を先に作り、独立した期待値で確かめる**：移す前の答え（golden）を変えずに残し、移した後と比べる。期待値は試すコードと別の方法（mpmath、BigInt の有理数、手計算）で作る。試験の強さはミューテーションで測る。

## 3. 数の型（Decimal・Rational・ExactExpression・ApproximateValue と、描画の Number）

ChatGPT の QRF-04・QRF-06、QCalc実装の見直しの 1 を受けて、第 6 版の QNumber（有限の 10 進だけ）を 4 つの型に分けた。

### 3.1 4 つの型

| 型 | 何を持つか（例） | 中の形 | 不変条件（core が保証する） | 作れる所 |
|---|---|---|---|---|
| **Decimal** | 有限の 10 進の数（打った値、CSV のセル、お金、個数、統計のデータ） | 凍ったオブジェクト `{ sign, coef: bigint, exp: number }`（exp は上限を確かめた整数なので Number でよい）。文字の正規形 "-1234.5"、"1.5e-90" | coef ≥ 0、末尾の 0 なし。0 は coef 0・exp 0・符号 +（−0 は 0）。有効桁数 ≤ MAX_DIGITS。｜exp｜ ≤ MAX_EXP（§3.4） | readAmount（§4.1）、Decimal.parse（正規形だけ）、Rational から（割り切れる時だけ）、EngineGate（エンジンが有限の厳密な答えを返した時） |
| **Rational** | BigInt の分数（税込から税抜、割引、割り勘の途中） | `{ num: bigint, den: bigint }` | den > 0。0 は 0/1。比べるときは交差して掛ける（既約でなくてよい） | Decimal から、Rational どうしの四則 |
| **ExactExpression** | エンジン（libqalculate・Giac）の厳密な形の文字（π/6、√2、1/3、20 万桁の整数） | 文字（エンジンの形）と文脈（角度・単位） | JavaScript の中では計算しない。文字のままエンジンに渡す。20 万桁の行（big・cut の印）も持てる | EngineGate の答え、履歴の行の input |
| **ApproximateValue** | 近似の値（√・log・exp、回帰の係数、Number で計算した分散、エンジンの近似の答え） | `{ dec: string, digits: number, source }`（dec は 10 進の文字、digits は確かな有効桁数、source は engine・float・series など） | digits は確かめた桁だけ（Number の計算は最大 15 桁と明示、エンジンの答えは EngineGate が確かめる）。表示は ≈ と確かな桁まで。「=」で出さない。Decimal に格上げしない | EngineGate、ApproximateValue.fromFloat(x, digits)（統計・回帰の出口） |

**描画の Number**（型ではなく、使い道の決まり）：グラフ・3D・画面の大きさ、確かめ済みの個数・桁数・配列の添字だけ。作るのは `toFloatForDrawing(x)`（名前で使い道を明示）、`asIndex(d)`・`asCount(d)`（2⁵³ 未満の整数だと確かめてから）だけ。計算値・正確な結果・履歴の値・保存の値に Number を使わない（ChatGPT §6 の禁止事項）。

### 3.2 型の間の変換（許すものだけ）

| から → へ | 許すか | 条件 |
|---|---|---|
| Decimal → Rational | 可 | いつでも（正確） |
| Rational → Decimal | 条件つき | 分母が 10ᵏ を割り切る時だけ正確に。それ以外は丸め方（RoundingRule：向き、単位、利用者が選んだか）を必ず渡し、Result.rounding に残す |
| Decimal・Rational → ExactExpression | 可 | toEngine()（文字。全部の桁） |
| ExactExpression → Decimal | 条件つき | EngineGate を通し、エンジンが「厳密で、有限の小数」と答えた時だけ |
| どれでも → ApproximateValue | 可 | 確かな桁数をつけて |
| ApproximateValue → Decimal | **不可** | 表示のために確かな桁で丸めた文字は作れるが、それは Decimal（正確）にしない |
| どれでも → Number | 描画だけ | toFloatForDrawing・asIndex・asCount |
| Number → Decimal | 条件つき | 確かめ済みの整数（安全な整数の範囲）だけ。それ以外の Number は ApproximateValue.fromFloat |

### 3.3 金額・人数・比率・通貨の単位（QRF-06）

| 部品 | 不変条件 |
|---|---|
| Money | `{ amount: Decimal, cur, minor }`（cur は通貨の符号、minor は最小単位の桁 0〜3、SettingsSnapshot.money から）。通貨の違う Money どうしは計算しない。「精算した」額は 10⁻ᵐⁱⁿᵒʳ の整数倍（割り切れの判定は最小単位の整数で：R6-14） |
| Count（人数・株数・個数） | 整数の Decimal。打った文字の小数点のあとに 0 でない数字があれば数でない（R5-07）。下限は欄ごと（人数・株数は 1 以上）。とても大きな人数も BigInt で扱う（P3） |
| Ratio（税率・割引・手数料の割合） | Decimal の割合（10 % → 0.1、3割 → 0.3）。範囲は欄ごと（割引 0〜1、割合の手数料 < 1：R5-08） |
| 通貨の単位 | SettingsSnapshot.money の { cur, dec } だけから。道具が地域から自分で決めない |

### 3.4 計算の資源の上限（QRF-05）

- **200,000 桁の正しい入力を断らない。** 欄・式の数字は有効 200,000 桁まで、無料・Pro とも必ず受け付ける（読み取りは課金の境目ではない。計算の精度の上限 maxPrecision() は今のまま別に効く）。それを超える欄の数字は「長すぎます」（理由つきの数でない）。
- 指数の文字は 9 桁まで（｜exp｜ < 10⁹）を整数として読む。読む前に桁数を確かめる（今の `Number(m[4])` はこの確かめのあとにだけ許す：確かめ済みの桁数）。超えたら「範囲の外」。
- 大きな BigInt を作る前に、作る桁数を見積もる。10^｜Δexp｜ をそろえる計算は、作る桁数が MAX_MATERIAL（例：2 × 200,000 + 64 桁）を超えるなら作らない。比べるだけなら、桁数と指数で大小を決める（作らない）。
- 上限の値は core の 1 か所（numbers.ts の定数）で決め、UNIT-numbers の資源の試験（20 万桁の入力が時間内に通る、1e999999999 で止まらない、10^(10⁹) は「範囲の外」）で確かめる。

### 3.5 古い Number の API と新しい API を分ける（QRF-04）

- core/src/legacy.ts に、古い呼び出し元のための Number を返す関数だけを置く（名前に Float をつける：boxNumFloat、unitsValueFloat など）。新しい API（numbers.ts、money.ts）は Number を返さない。roundExact の答えから `v: Number(...)` を外す。
- legacy.ts の関数の呼び出しは、lint-numbers（§9.3）の数に入れ、R4 で 0 にする。

### 3.6 精度の約束（道具ごとに、正確か近似か）

| 範囲 | 約束 | 使う型・計算 |
|---|---|---|
| お金（値段、割り勘、単価、損益、平均単価、信用取引、手数料） | 正確（最小単位の丸めは利用者が選んだ向き） | Decimal・Rational・Money |
| 個数・人数・割り切れの判定 | 正確 | Count、BigInt |
| 統計の合計・平均 | 今の補正つきの足し算（statSum、Neumaier）のまま。答えを変えない。同じ値だけなら正確に 0（R6-09） | ApproximateValue（≈） |
| 分散・回帰・相関・分布 | 誤差を抑える計算（平均の周り、最大で割る、2 回通し）で近似し、≈ と確かな桁 | ApproximateValue。正確さが要る量はエンジン |
| エンジンの答え | 厳密な形か、確かめた桁の近似 | ExactExpression・ApproximateValue（EngineGate） |
| ローン・積立・利回り | 近似（expm1・log1p で打ち消しを避ける）、表の合計の差は 1 行で知らせる | ApproximateValue |
| グラフ・3D | 描画だけ | 描画の Number |

## 4. 部品（core/src の .ts と、今の app.js の中の外側の層）

| 部品 | 置き場 | 中身 | 置き換える今の所（例） | 防ぐ種類 |
|---|---|---|---|---|
| 数の型 | core/src/numbers.ts、rational.ts、legacy.ts | §3 の Decimal・Rational、比較・四則・丸め・正規形、資源の上限 | decOf・decAdd・decCmp・exactDec・roundExact、statVal・statPlain・exprNum・exprIn の数の部分 | N、L |
| FieldPolicy・readAmount | core/src/fields.ts | §4.1 | boxNum（75 か所）、statVal、numOf、道具ごとの読み方 | V、L、N |
| Money・Count・Ratio | core/src/money.ts（パイロットの shop.ts を分ける） | §3.3 | splitExact、countExact・shareCount、feeOf | N、V、D |
| Result・ShownRecord | core/src/result.ts（表示の文字を作るのは外側の fmtDigitsDec） | §4.2 | keepResult、insertText、digitsSeen・shownBefore、道具の行の値 | D、R |
| Codec・SafeStore | core/src/codec.ts（今の store の上） | §4.3 | historyCsv・parseHistoryFile、statCsvRows・saveTableCsv、道具の欄（qalc.tool.<id>）、バックアップの JSON | P |
| HistoryRow・RowIdentity・HistoryStore | core/src/history.ts | 行の型と版（今は 14 の欄が型なしで使われている）、行の同一性、履歴の唯一の書き手 | histFileSame・histSameLine、番号の付け直し、ans の対象の数え方 | R |
| EngineGate | core/src/engine-gate.ts（エンジンは注入） | 渡すのは文字だけ。答えの ±の幅・桁不足・近似の 0 を確かめ、桁を 4 倍＋20 で最大 3 回、時間の上限の中で上げる（settleLoss を共通に） | resultNumbers（今は precision 12 で Number にする）、道具がエンジンに聞く所、casTry | E、N |
| SettingsSnapshot | core/src/settings.ts | §5.2 の 1 | S・NF・commaMode・PRO・moneyCur を関数が直接読む所 | S、L、D |
| Latest・Loader | core/src/async.ts | 世代の番号で最後の依頼だけを生かす（世代を手で確かめる所。第 2 版の数え方で 69 か所）。一度だけ読み込む約束（casLoading など 8 つの `…Loading`） | §5.2 の 5 | S |
| Clock | core/src/clock.ts | 時刻を外から渡す（b05655d の app.js で new Date( と Date.now() が 106 か所） | 日付の道具、履歴の時刻 | S（試験を安定に） |
| 検査の道具 | core/build-core.mjs、core/tools/（/tools/ は .gitignore にあるため core の下） | §9 | — | 全部 |

### 4.1 FieldPolicy と readAmount（QCalc実装の見直し 3、ChatGPT §3）

- 欄ごとに許す書き方を宣言する：`{ kind: 'number'｜'expr'｜'choice'｜'text'｜'date'｜'time', optional, int, min, max, percent, wari（割）, bigWords（億・万・千）, currencyWords, countWords（個・株・Stück など）, exponent, maxDigits }`。
- `readAmount(text, policy, snapshot)` の答えは 3 つだけ：`{ kind: 'empty' }`／`{ kind: 'num', dec: Decimal, unit }`／`{ kind: 'bad', why, at }`。
- 空白は「その数の書き方の 3 桁ごとの区切り」の時だけ認める（「2 3」は数でない：R6-15、P1）。小数点と区切りは SettingsSnapshot.nf から。全角の数字・−（U+2212）は読める。
- 式の欄（kind: 'expr'）は数として読まない。文字のまま EngineGate に渡す（R3-13）。日付・時刻の欄は数の書き方で変換しない（A03-b）。
- **同じ読み方を、欄だけでなく設定の変更・保存・復元にも使う**（ChatGPT §3）：道具の欄の書き直し（toolSaved・convertBox）、統計の表の保存、CSV のセル、バックアップの値。
- 移すときは 2 歩：(a) 今の動き（boxNum の「空白を消す」も）を写すだけ、(b) 次のコミットで決まりを当て、変わる答えを「意図した変更の一覧」に書く（§8.1）。

### 4.2 Result と ShownRecord（QRF-01〜03）

- `Result = { exact: Decimal｜Rational｜ExactExpression｜null, approx: ApproximateValue｜null, shown: string, rounding: { mode, unit, digits, byUser }, kind, unit, big, cut }`。
- `valueForNext(r)`：#n・ans・履歴の input に入れる値。利用者が選んだ端数処理（byUser：税の切り捨てなど）はその値、そうでなければ exact、exact がなければ approx（≈ の印つき）。表示の文字からは取らない。
- `isShownRounded(r)`：表示が丸めたかを、**10 進の文字か BigInt で**比べて決める（今の keepResult は `Number(exact.value)` と表示を相対 1e-12 で比べ、17 桁を超えると丸めを見落とす：QRF-01）。
- 割り勘の結果の行にも exact を入れる（QRF-03）。表示の値を履歴の計算の値に使わない。
- ShownRecord（今の digitsSeen・shownBefore）：表示した数ごとに `{ shown, before: Decimal の文字, rounding }` を持つ。Number を積まない（QRF-02）。表示の文字は外側の fmtDigitsDec が Decimal の文字から作る。

### 4.3 Codec と SafeStore

- 種類ごとに `{ kind, version, encode(obj, snapshot), decode(text), normalize(obj) }` を登録する：HistoryCsv、HistoryJson（バックアップ）、StatsCsv、StatsTable（保存した表）、MemoTableCsv、ToolRowsCsv（返済表など）、ToolBoxes（道具の欄 qalc.tool.<id>、書いた時の数の書き方つき：QCalc実装の見直し 4）、Settings（R6-13）。
- `saveChecked(kind, obj)`：encode → decode → normalize して比べ、違えば保存しない（J6-03 を全部へ）。比べるのは 10 進の文字（Number で比べない）。
- `restoreSafely(kind, text)`：decode が全部成功してから入れ替える（H01・H02）。古い版の形も decode できる（1.12.0〜2.1.0 の見本ファイルで試験）。
- 決まり：表計算ソフトで式として読まれない印、大きさの上限（H03：読む側の上限を書く側も使う）、decode は何も実行しない、20 万桁の行（big・cut）はそのまま行き帰り。
- 履歴の CSV の結果の列の桁区切りが、書く → 読む → 書くで消える（パイロットの P4）は、HistoryCsv の正規形で直す（R3 の段）。

### 4.4 オブジェクトと関数の分け方（第 6 版 §6 を直したもの）

- 状態と決まり（不変条件）を持つものはオブジェクトに閉じ込め、計算の式は純粋な関数にする。深い継承は使わず、組み合わせで作る。
- 値のオブジェクト（Decimal、Rational、Result、SettingsSnapshot）は閉包と Object.freeze で変えられなくする（文法の水準が上がるまで `#` は使わない）。
- 状態を持つもの：HistoryStore（行の追加・置き換え・元に戻す・番号の付け直しはこのメソッドからだけ）、SafeStore、Latest。
- インターフェースで差し替えるもの：EngineGate のエンジン（本物、試験用の偽物）、Clock、store。
- 欄の道具は simpleTool を育てる：欄の定義に FieldPolicy を足し、読み取り・検証・丸め・Result・保存・Latest は simpleTool の中の共通の処理に。道具の run は計算だけを書く。simpleTool でない道具は、欄を作る所で同じ欄の部品を使う。
- 画面（DOM）の操作は外側の薄い層（今の app.js、のちに ui/）だけ。core は画面に触らない。

## 5. 140 の共有の変数の整理

### 5.1 測った数

app.js の外側の関数（255 行目から 33,703 行）の中の、書き換えられる共有の変数（let）は **140**。それを読み書きする内側の関数の数を「使い手」、代入する関数の数を「書き手」と呼ぶ（1 つの関数が 3 つの変数に触れれば 3 と数える）。ChatGPT の順に 6 つに分けた（変数ごとの一覧は付録 A）。

| 順 | 分け | 変数の数 | 使い手 | 書き手 | 主なもの（使い手の数） |
|---|---|---|---|---|---|
| 1 | 設定の読むだけの写し | 7 | 333 | 15 | S（191）、NF（66）、commaMode（57）、PRO（7）、rpnKeys（7）、lastSaved（4）、moneyCur（1） |
| 2 | 結果の状態 | 12 | 115 | 26 | kept（80）、ansLater（8）、tapMarks（6）、digitsSeen（3）、memory（2）、nextOpts（2） |
| 3 | 機能ごとの状態 | 21 | 79 | 44 | ratesTime（14）、savingWhat（8）、statImport（7）、rpnBusy（6）、engineName（5） |
| 4 | 履歴 | 13 | 240 | 56 | history（102）、histEdit（43）、histPinned（21）、histSel（19）、histNo（17）、ansNos（12） |
| 5 | 非同期の状態 | 31 | 128 | 84 | sheetResolve（35）、engineReady（15）、stopping（9）、committing（8）、15 の `…Seq`・`…Loading` |
| 6 | 画面・キャッシュ | 56 | 200 | 109 | editTarget（25）、keysFolded（12）、liveCellOn（11）、sugData（10）、指の動きの 20 ほど |

### 5.2 順番と、それぞれの持ち主

| 順 | 分け | 何に変えるか | 決まり | 終わりの基準 | 段 |
|---|---|---|---|---|---|
| 1 | 設定の読むだけの写し | **SettingsSnapshot**：`{ nf: { dec, group }, money: { cur, dec }, lang, angle, display: { digits, grouping, math }, calc: { precision, approx }, pro }` の凍ったオブジェクト | 計算・読み取り・保存の入口で 1 回作り、引数で渡す。途中で設定が変わっても、その計算は作った写しのまま。設定を書くのは setSetting() 1 か所だけ（今の書き手 6）。表示の設定と計算の設定を分ける（M04） | core が S・NF を読まない。app.js の S・NF・commaMode の使い手が段ごとに減る（ラチェット） | P（nf・money）、R1（全部） |
| 2 | 結果の状態 | Result と ResultState（今の答え kept、ans の待ち ansLater・ansLaterGiven・ansFromPage、メモリー、次の計算の設定） | 答えは Result で持ち、#n・ans は valueForNext() から | kept の使い手 80 → 道具と = の道は ResultState のメソッドだけ | R2 |
| 3 | 機能ごとの状態 | 道具・機能ごとのモジュールの閉包（為替の時刻、統計の読み込み、3D、IT の帯など） | 機能の状態はその機能のファイルの中だけ。ほかの機能は読まない | 使い手がその機能の関数だけ | R2（危ない道具）、R3（ほか） |
| 4 | 履歴 | HistoryStore（history、histNo、ansNos、histEdit、選ぶ・探す・ピン） | 行の追加・置き換え・元に戻す・番号の付け直し・ans の対象は HistoryStore のメソッドからだけ。保存は 1 つの変更で 1 回（H08） | history の書き手 13 → 1（HistoryStore） | R2 |
| 5 | 非同期の状態 | Latest（世代）、Loader（一度だけ読み込む）、計算中の状態（committing・stopping・commitWaiting・commitGen を 1 つの状態の機械に） | 例外でも必ず状態を戻す形を 1 か所に（M01）。古い答えは世代で捨てる（M02、R5-11） | 世代を手で確かめる所（第 2 版の数え方で 69 か所）→ Latest | R3 |
| 6 | 画面・キャッシュ | ui の層の部品ごとの閉包（指の動き、キーの折りたたみ、帯、控え） | core と道具の計算は読まない | 画面の部品ごとのファイルの中だけ | R4 |

- 1 から始める理由：使い手がいちばん多く（333）、読むだけなので写しに替えても動きが変わりにくい。A11・M04・A04・R5-09 の型を防ぐ。
- 毎段の終わりに付録 B の道具で数え直し、表の「使い手」と「書き手」が増えていないことを確かめる（ラチェット）。

## 6. 進め方（段）と工数

### 6.1 段

| 段 | 内容 | 担当（案） |
|---|---|---|
| P パイロット（値段・割り勘） | 網（1,329 件）、core の数の型・readAmount・Money の一部、移すだけ（301c924）、動きの直し（fix/pilot-price-split-reading）、**QRF-01〜06 と ChatGPT §3 の品質の直し**（§10.1） | QCalc実装（網は QCalc実装2 と） |
| 関門 G-P | パイロットの結果（日数・利用量、見つかった不具合、答えの差、残った危ないこと）で、全体の範囲と工数と、この設計の直しをオーナーと指示役が決める | オーナー、指示役 |
| R1 土台 | HistoryRow の型と版、関数の地図（開発チャットがまず読む）、C-2 の続き（numtext.js・stats.js ほか、移すだけ）、AST の build（§9.1）、lint-numbers・文法の水準・訳のキーのラチェット、ミューテーションの道具（§8.4）、乱数の生成器（§8.5）、網の厳しい判定（§8.2）、CI（オーナーと有効に）、**SettingsSnapshot（§5 の 1）** | QCalc実装（道具は QCalc実装2） |
| R2 数・答え・履歴（危ない所） | Result・ExactExpression・ApproximateValue・ShownRecord、FieldPolicy を全部のお金の道具（残り 13）と統計・分布へ、Codec・SafeStore（全部の CSV と JSON、道具の欄）、HistoryRow・RowIdentity・HistoryStore、計算メモ。**§5 の 2・3（移した道具の分）・4** | 2 人（道具ごとに担当を宣言） |
| R3 エンジンと非同期、そのほかの道具 | EngineGate を道具の問い合わせ全部へ（FE-01 の横展開）、Latest・Loader・計算中の状態の機械、図形・換算・IT の道具は触るときに共通の部品へ。**§5 の 3（残り）・5** | 2 人 |
| R4 画面と仕上げ | ui の層を分ける（1 ファイル 1,500 行以下）、型を厳しく、legacy.ts を 0 に、使われない古い関数を消す（オーナーの承認）、訳を文の ID に、Java と C++ の検査、説明書。**§5 の 6** | QCalc実装、QCalc実装2、指示役 |

- 1 回の変更は 1 つの道具か 1 つの部品（見直し 4）。動作の変更（fix/）とコードの移動（refactor/）、依存の更新、WebView の水準の変更を同じコミットに入れない（ChatGPT §6）。
- 道具ごとに「仕様（golden と意図した変更の一覧）→ 計画 → 作業 → 試験」の順。
- 作り直しの間に急ぎの不具合が出たら、release/2.1.0 から直して 2.1.x として出すかをオーナーが決める（見直し 2 #8）。

### 6.2 工数（パイロットの実績が出たら見直す欄つき）

「日」は 1 つの開発チャットが集中して進めたときの目安（第 6 版までと同じ単位）。実際の制約はオーナーの利用の上限なので、実績は「かかった時間」と「チャットの回数（会話を新しくした回数）」でも記録する。

| 段 | 第 6 版の目安 | 第 7 版で足した作業（仮の目安） | パイロットの実績（記入） | 見直した見積もり（関門 G-P で記入） | 見直しの根拠（記入） |
|---|---|---|---|---|---|
| P | 7〜10 日 | QRF-01〜06、golden の残し方、厳しい判定（＋2〜4 日） | 途中：12-15 12:38 の依頼から、網・道具・移すだけ・動きの直しのコミットが 13:22 まで（1 つのチャット）。QRF の直しはこれから | | |
| R1 | 7〜11 日 | AST の build、ミューテーションの道具、乱数の生成器、網の厳しい判定（＋2〜4 日） | — | | |
| R2 | 12〜18 日 | 型を 4 つに分けた分、道具の欄の codec（＋1〜2 日） | — | | |
| R3 | 随時（決まった日数なし） | EngineGate の横展開、非同期の状態（3〜5 日） | — | | |
| R4 | 5〜8 日 | — | — | | |
| 合計 | 31〜47 日（第 6 版は 30〜46 日と書いたが、P を 6〜9 から 7〜10 に変えた 1 日が合計に入っていなかった） | ＋8〜15 日 → **39〜62 日（仮）** | | | |

- 見直しの決まり：関門 G-P で、パイロットの実績（段 P の時間・チャットの回数・見つかった不具合の数・答えの差の数）から 1 つの道具あたりの手間を出し、R2・R3 の道具の数を掛けて見積もり直す。見積もりと実績が 1.5 倍以上違った段は、次の段の前にもう一度見直す。

## 7. 統合の条件（ChatGPT §5）

「段の統合」＝ refactor/ と fix/ の 1 つの段（P、R1〜R4）を integration/ に入れること。段の中の小さなブランチは、今までどおり D-037 の関係する試験で統合する。**D-050（12-15）**：段ごとには全体試験を流さず、変えた関数を呼んでいる所を一覧にして、その試験（影響範囲の試験）を流す。800 問と 20 万桁は、数の読み方・計算に触った段だけ。全体試験は公開の前に 1 回、GitHub Actions で（ci/full-test）。段は別のコミットで integration に入れ、全体試験で落ちたら段を戻して確かめられるようにする。

| # | 条件 | いつ | どう確かめる | 今 |
|---|---|---|---|---|
| 1 | 網の比較試験の全件が合格（パイロットは 1,329 件。段ごとに、触れた範囲の網） | 段の統合のたび | 網の終了コード 0。全部の ID がそろい、重なり・欠け・余分・例外が 0（§8.2） | パイロットの網あり |
| 2 | 独立した期待値による正確性の試験に合格 | 段の統合のたび | ORACLE（mpmath、BigInt の有理数、手計算。試すコードを使わずに作った期待値） | 未作成（R1） |
| 3 | 重大なミューテーションを全部見つける | core を変えた段の統合のたび | §8.4 の道具 | 未作成（R1） |
| 4 | 開発用 800 問の誤答 0 | 数の読み方・計算に触った段の統合のたび（D-050） | spike/cas-eval の採点 | 運用中 |
| 5 | 20 万桁の精度の試験 | 数の読み方・計算・表示に触った段の統合のたび（D-050） | tests/phase4/precision.sh、test-state201、test-ansprec201（変更の前と後の版を比べる） | 運用中 |
| 6 | 10 言語・数の書き方・保存の互換の試験 | 段の統合のたび | NET-LANG、1.12.0〜2.1.0 の保存ファイルの見本を新しい decode で読む | 言語の試験はある。見本は未作成（R1） |
| 7 | 全体の回帰試験（約 3,000 項目） | **公開の前に 1 回**（D-050）。段の統合のたびには、影響範囲の試験（変えた関数を呼ぶ所の試験） | 全体試験は GitHub Actions の full-test（ci/full-test、tests/ci/README.md）。影響範囲の試験は、変えた関数の呼び出し元の一覧と、その試験の結果を記録に | 全体試験の workflow は ci/full-test に用意（Actions はオーナーと有効に） |
| 8 | CI（GitHub Actions）に合格 | **オーナーと Actions を有効にした後の段から**。それまでは同じコマンド（型チェック、check:core、単体、網、check6-strict）を手元で流し、記録に出力と終了コードを書く（「CI 相当」） | .github/workflows/check.yml（パイロットで置いた。SHA で固定、読み取りだけの権限、鍵なし） | ファイルだけ |
| 9 | Android の実機の試験 | **公開の前**（release/ を作った後）。段の統合のたびではない（オーナーの判断 12-15） | 実機（SH-M26、Android 16、デバイス保護 ON） | — |
| 10 | 重さ P0 の未解決が 0 | 段の統合のたび | review-tracker.md と defect-prevention-matrix.md | — |

**重さ P0**：計算値・正確な結果・履歴の値・保存の値が、正しいかのように黙って違う（誤答、精度の欠け、保存の値の欠け）、またはデータが消える。P1：近似の印つきの違い、正しい入力を断る、落ちる・止まる。P2：画面と文言。

加えて、段ごとに：不具合の一覧表の、その段で扱う種類の行の「仕組み」が「確認済み」か「対象外」になっていること。9 項目の記録とチェックリスト。

## 8. 試験（網）の作り方

### 8.1 golden を残し、承認した差だけを管理する（ChatGPT §3）

- 移す前の版で記録した答え（golden）は**書き直さない**（今のパイロットは `--write` で書き直している。これを改める）。
- 動きを変えたときは「意図した変更の一覧」（intended-changes.json：件の ID、前の答え、新しい答え、理由、承認した人と日時）に足す。網は「一覧にあれば新しい答え、なければ golden」と比べる。
- 一覧にあって使われない件、一覧の前の答えが golden と違う件は、網を落とす（古い承認が残らない）。
- 試験を通すためだけに期待値を書き換えない（ChatGPT §6）。

### 8.2 厳しい判定

- 全部の試験 ID がそろい、重なりがなく、欠けがなく、余分がなく、例外が 0 で、終了コードが 0 の時だけ合格（check6-strict と同じ形）。出力の文字だけを読んで合格にしない（分析 §4 の M6）。
- 流していない試験を合格として書かない。

### 8.3 網の種類（不具合の一覧表の「試験（足す）」と同じ名前）

| 名前 | 中身 |
|---|---|
| NET-IN | 全部の数の欄に意地悪な入力（D-043 の基本セット：空欄、0、−0、1.2.3、2個3個、2 3、1e-3、10⁹⁰、10⁻⁹⁰、13 桁、17 桁、0.1 を 3 つ、全角、小数点「,」、区切り 3 通り、20 万桁） |
| NET-RT | 保存の行き帰り：書く → 読む → #n・ans で次の計算 → もう一度書く。全部の Codec の種類で |
| NET-SHOWN | 表示の桁を変えても #n・ans・保存の値が同じ。利用者が選んだ端数処理は保つ |
| NET-LANG | 10 言語 × 数の書き方（ピリオド、コンマ、空白）。例のボタン、保存した欄の開き直し |
| UNIT-〈部品〉 | core の単体と性質の試験（node --test で .ts をそのまま） |
| ORACLE | 独立した期待値 |
| ENG-FAKE | 偽のエンジン（桁を失う、例外、遅い、止まる） |
| RACE | 時間差の模擬（待ちを入れて順を入れ替える） |
| MUT-〈部品〉 | ミューテーション（§8.4） |

### 8.4 ミューテーション試験（新しい依存なし）

- core/tools/mutate.mjs：TypeScript の API で core/src/*.ts を読み、決まった種類の変異（`<` と `<=`、`+` と `-`、`===` と `!==`、真偽の反転、指数のそろえの ±1、丸めの向きの入れ替え、「数でない」を返す枝を「空欄」に）を 1 つずつ入れてメモリの中で作り直し、node --test を流す。試験が落ちれば「見つけた」。
- 「重大」は、`/** @critical */` を付けた関数（readAmount、Decimal の比較とそろえ、丸め、Money の精算と割り勘、Codec の encode と decode、valueForNext、EngineGate の確かめ）の変異。統合の条件 3 は重大の全部を見つけること。全体の割合は記録してラチェットにする。

### 8.5 乱数の生成器（17 桁から 20 万桁まで）

- 種（seed）を固定できる自前の生成器（xorshift など、ライブラリなし）。落ちたときは種と件の番号を出す。
- 桁数の階級：1〜16、17〜19（Number の境目）、20〜40、41〜1,000、1,001〜20,000、199,990〜200,000。符号、指数（上限の内と外）、数の書き方 3 つ、全角、言葉（円、割、万、個）を混ぜる。
- 性質の試験：書く → 読むで同じ、Decimal の比較が BigInt の参照と同じ、足して引くと元に戻る、Rational → Decimal は割り切れる時だけ。大きな階級は件数を少なくし、CI の時間（10 分）に収める。

## 9. 作る手順と検査（新しい依存を足さない）

### 9.1 TypeScript から WebView の script を作る（ChatGPT §4、指示役の確認）

- 今のパイロットの core/build-core.mjs は、tsc で JavaScript を出したあと、import と export の行を**正規表現**で書き換えている。これを **TypeScript の API の変換（AST の transformer）** に替える：`program.emit(undefined, write, undefined, false, { before: [qalcModule] })`。
  - qalcModule は、core/src の別のモジュールからの名前つきの import（`import { a } from './x.js'`）を `var a = core.x.a;` に替え、`export function`・`export const` の export を外して名前を集める。それ以外の import・export（default、*、副作用だけ、外のパッケージ）は誤りとして止める。
  - できた script をもう一度 TypeScript の構文の木（ts.createSourceFile、ES2020）で調べ、文法の水準（§1）にないもの（`?.`、`??`、`#`、import、export ほか）がないことを確かめ、vm でふつうの script として動かす。
  - `--check`：コミットした app/assets/qalc-core.js と同じかを確かめる（TypeScript の版は package-lock.json で固定）。
- 開発用のまとめる道具（esbuild など）と比べた：

| | TypeScript の API（採る） | esbuild など |
|---|---|---|
| 依存 | 今の typescript だけ | 新しい依存（D-045 で入れないと決めた）。版ごとにバイナリを取ってくる |
| 決まった形しか通さない検査 | 構文の木で書ける | 別に書く |
| 出力の安定 | 版を固定すれば同じ | 同じく固定が要る |
| 手間 | 変換を自分で書く（100 行ほど） | 設定だけ |

### 9.2 文法の水準・訳のキー・型

- 文法の水準：§9.1 の構文の木の検査。水準は 1 か所の設定。
- 訳のキー：tr() の英語の文が 8 言語のファイル全部にあるか。今足りない数を上限にしたラチェットで始める。
- 型：tsconfig は strict、erasableSyntaxOnly、verbatimModuleSyntax、target es2020（パイロットのまま）。

### 9.3 lint-numbers（Number のラチェット）

- core/tools/lint-numbers.mjs：構文の木で、Number(、parseFloat、parseInt、単項の +、.toFixed、exprNum、legacy.ts の Float 関数、比べ方の中の小さな数の定数（固定の許容差：R4-14、R6-11）を数える。描画・個数・添字の所は `// num-ok: draw｜count｜index｜approx` の印が要る。
- 今の数（b05655d、構文の木で数えた。印はまだない）：app.js で Number( 283、Math.round 183、exprNum 180、単項の + 110、boxNum 75、.toFixed 43、statVal 26、Number.isFinite 23、exprIn 14、parseFloat 12、parseInt 10。it.js で Number( 69。
- 増えたら落とし、減ったらその数を新しい上限にする。移した道具の中は、印のない Number が 0。

### 9.4 CI

- パイロットの .github/workflows/check.yml：push と pull_request で、npm ci（install の台本を動かさない）→ 型チェック → check:core → 単体 → 網 → check6-strict。権限は読み取りだけ、actions は SHA 全桁で固定、鍵やシークレットなし、10 分で止める。
- 足すもの（R1）：lint-numbers・訳のキーのラチェット、ミューテーション（重大だけ）、ORACLE のうち速いもの。
- 有効にするのはオーナーと一緒（Actions、SHA で固定していない actions を止める設定）。それまでは「CI 相当」（§7 の 8）。

## 10. パイロットへの指示（ChatGPT §2・§3 と設計の対応）

### 10.1 最優先の直し（QRF）

| ID | 中身 | 設計の部品 | 状態（12-15 の指示役の照合） |
|---|---|---|---|
| QRF-01 | 値段の kept の `value: Number(x)` をやめ、keepResult の「表示で丸めたか」の判定を 10 進の文字か BigInt で | Result.isShownRounded、valueForNext | 正しい（#n は input の正確な文字なので正確。≈ の付け方が 17 桁を超えると誤る） |
| QRF-02 | fmtDigitsDec・digitsSeen・shownBefore を文字で | ShownRecord | 正しい |
| QRF-03 | 割り勘の結果の行にも exact。表示の値を履歴の値に使わない | Result、Money | — |
| QRF-04 | 古い Number の API と新しい API を分け、roundExact から Number の戻り値を外す | legacy.ts（§3.5） | 正しい（numbers.ts 66・72 行） |
| QRF-05 | 指数・桁数・BigInt を作る時の資源の上限。20 万桁の正しい入力は断らない | §3.4 | 正しい（numbers.ts 53・90 行、上限の試験がない） |
| QRF-06 | Decimal・Rational・金額・人数・比率・通貨の単位の不変条件を core で | §3.1・§3.3 | — |

### 10.2 品質の直し（ChatGPT §3）

| 中身 | 設計の場所 |
|---|---|
| readAmount の書き方を欄ごとの FieldPolicy に | §4.1 |
| 設定の変更・保存・復元にも同じ読み方 | §4.1 |
| 割り勘の固定の許容差をやめた影響を、意図した変更の一覧に足す | §8.1 |
| keepResult の正確な比べ方から Number と相対の許容差をなくす | §4.2（QRF-01） |
| 元の golden を残し、承認した差だけを管理 | §8.1 |
| 全部の試験 ID、重なり、欠け、例外の数、終了コードを厳しく | §8.2 |
| ミューテーション試験 | §8.4 |
| 乱数の生成器で 17 桁から 20 万桁 | §8.5 |

- パイロットの直しは QCalc実装 が fix/pilot-price-split-reading で行っている（この設計の作業ではコードを変えない）。報告は、指摘ごとに直したこと・根本原因・恒久対策・横展開・試験の結果・残る危ないこと・コミットの SHA（ChatGPT §7）。

## 11. 禁止事項（ChatGPT §6）

- 計算値、正確な結果、履歴の参照の値、保存の値を JavaScript の Number にして精度を失わない。
- 描画の Number、確かめ済みの桁数や配列の添字などは、計算値とはっきり分ける（§3.1、`// num-ok:` の印）。
- 表示のための丸めと、計算や利用者が指定した端数処理を混同しない（Result.rounding の byUser）。
- 試験を通すためだけに期待値を書き換えない（§8.1）。
- 動作の変更、コードの移動、依存の更新、WebView の水準の変更を同じコミットに混ぜない。

## 12. 危ないこと・まだ分からないこと

| 危ないこと | 対策 |
|---|---|
| 計算が遅くなる（10 進の文字と BigInt） | 段 P と R1 で測る。基準：入力中の先出し 100 ms 以内、統計 2,000 行 200 ms 以内、起動は今の ±10 %、20 万桁の欄の読み取りは 1 秒以内 |
| すべてを正確にはできない | 近似の所は ApproximateValue と ≈、確かな桁まで（§3.6） |
| 移し替えが不具合を生む | 1 つの道具・1 つの部品ずつ、golden と比べる。並べて走らせる比べ（shadow）は Node の試験の中だけ |
| 共有の変数を外す手間 | パイロットで測る（§6.2）。§5 の順で、ラチェットで後戻りを止める |
| 古い保存ファイル | 1.12.0〜2.1.0 の見本を作り、新しい decode で読む（R1） |
| 2 人が同じ所を直して衝突 | 道具ごとに 1 本のブランチ、担当を作業記録で宣言。core は持ち主が 1 人 |
| AI の開発チャットが大きなファイルを読み切れない | 新しいファイルは 1,500 行以下。関数の地図を R1 で自動で作る |
| まだ確かめていないこと | `?.` などを使わない理由（古い WebView のためか）、Play Console の古い端末の割合、履歴の保存の大きさの上限と、ネイティブの保存が失敗したときの今の動き |

## 13. オーナーに決めてもらうこと（その段の前に聞く）

1. 関門 G-P：パイロットの結果での範囲と工数（§6.2 の見直し）。
2. CI：GitHub の Actions を有効にする設定と、SHA で固定していない actions を止める設定（一緒に操作）。
3. 文法の水準を上げる時期（Play Console の数を一緒に確かめてから：D-046）。
4. （決まった：D-050）全体試験は段ごとに流さず、公開の前に 1 回 GitHub Actions で流す。Run workflow のボタンを出すため、full-test.yml を main に入れること（オーナーの承認）。
5. 作り直しの間の急ぎの直しを 2.1.x で出すか。
6. R4 の古い関数・ファイルの削除。

## 付録 A 140 の共有の変数（§5 の分けごと、括弧は使い手の数）

測った版：b05655d の app.js、外側の関数は 255 行目から 33,703 行。

1. **設定の読むだけの写し（7）**：S（191）、NF（66）、commaMode（57）、PRO（7）、rpnKeys（7）、lastSaved（4）、moneyCur（1）
2. **結果の状態（12）**：kept（80）、ansLater（8）、tapMarks（6）、ansLaterGiven（3）、ansFromPage（3）、liveRes（3）、digitsSeen（3）、memory（2）、commitUnc（2）、defCount（2）、nextOpts（2）、tapRef（1）
3. **機能ごとの状態（21）**：ratesTime（14）、savingWhat（8）、statImport（7）、rpnBusy（6）、engineName（5）、backupTip（5）、arDrawnLast（4）、casUsed（3）、realLast（3）、statsFmtTo（3）、engineError（3）、skinTip（3）、iRad（2）、EXPT（2）、importPicker（2）、cadPicker（2）、prLastPrint（2）、backupPicker（2）、itBand（1）、itBandKind（1）、widgetSent（1）
4. **履歴（13）**：history（102）、histEdit（43）、histPinned（21）、histSel（19）、histNo（17）、ansNos（12）、histReveal（6）、histQuery（5）、olderLeft（4）、clearUndo（3）、selLast（3）、histImport（3）、selSeq（2）
5. **非同期の状態（31）**：sheetResolve（35）、engineReady（15）、stopping（9）、committing（8）、livePending（4）、cancelTimer（4）、wvCancel（4）、olderJob（3）、detailSeq（3）、stepSeq（3）、sugLoading（3）、sugSeq（3）、toolTextsLoading（3）、itLoading（3）、liveQ（2）、previewTimer（2）、casLoading（2）、busyTimer（2）、commitWaiting（2）、commitGen（2）、wholeSeq（2）、realLoading（2）、cadLoading（2）、arLoading（2）、techLoading（2）、progSeq（1）、previewBusy（1）、previewAgain（1）、mjChain（1）、cadSeq（1）、itSeq（1）
6. **画面・キャッシュ（56）**：editTarget（25）、keysFolded（12）、liveCellOn（11）、sugData（10）、histTouching（9）、page（8）、liveComposing（7）、histUserTill（7）、histStickTill（6）、pinch（6）、page2（6）、newsCard（5）、fromBand（5）、dualKeys（5）、autoFolded（4）、undoText（4）、histFlingTill（3）、histDragged（3）、histFingerY（3）、histWheel（3）、pinchDone（3）、pinchTipTimer（3）、ahOpen（3）、toastTimer（2）、toastHold（2）、refitT（2）、histTouchY（2）、histTouchLow（2）、histStickY（2）、histScrollAt（2）、naturalRow（2）、progLast（2）、progEl（2）、kbdMinH（2）、kbdW（2）、flashTimer（2）、numQ（2）、ahHidden（2）、newsShown（2）、heldTimer（1）、fitScales（1）、histStickT（1）、histLastH（1）、histLastCH（1）、histLastTop（1）、histScrolled（1）、histWheelT（1）、histFitW（1）、rpnEl（1）、mathWordsMade（1）、mathShown（1）、groupShown（1）、wrapShown（1）、appearanceTold（1）、barsTold（1）、skinShown（1）

分け方の判断：rpnKeys（ENTER のキーの形）は設定から作るので 1。tapMarks・tapRef（式に入れた答えの印）は答えへの参照なので 2。ansNos（ans が指す行の番号）は履歴の番号なので 4。olderJob は読み込みの世代なので 5、olderLeft は残りの行の数なので 4。mathShown・groupShown などの「前に当てた設定」は画面の控えなので 6。迷ったものは R1 の棚卸しで持ち主と決め直す。

## 付録 B 測り方

- 共有の変数：spike/qnum-ts の analyze-appjs.cjs と同じ方法（acorn で app.js を読み、いちばん大きい 3 つの関数のうち let の多いもの＝255 行目の関数の本体の let を集め、それに触れる内側の関数（2,000 行以下）を数える）。書き手は、その変数への代入か ++・-- がある関数。
- 呼び出しの数：acorn の構文の木で、呼び出しの名前（Number、parseFloat、boxNum ほか）と単項の + を数えた。注釈と文字列は数えない。第 6 版の「Number 283、boxNum 76」は文字の検索の数で、構文の木では boxNum は 75。
- 関数の名前（不具合の一覧表）：直しのコミットで変わった行を、そのコミットの時のファイルの構文の木で引いた。

## 版の記録（新しい順）

| 版 | 日時 | 主に変えたこと | 理由 |
|---|---|---|---|
| 7.1 | 12-15 14:3x | §7 の統合の条件の 4・5・7 と §13 の 4 を D-050 に合わせた（段ごとは影響範囲の試験、全体試験は公開の前に GitHub Actions で 1 回） | D-050（12-15 14:18） |
| **7** | 12-15 | 1 本の文書にまとめた（古い文書は記録として残し、この版が優先）。数の型を Decimal・Rational・ExactExpression・ApproximateValue に分け、描画の Number と分けた（§3）。不変条件と資源の上限を core に（§3.3・§3.4）。古い Number の API を legacy.ts に分けた（§3.5）。FieldPolicy を設定・保存・復元にも（§4.1）。Result の丸めの判定を 10 進で、ShownRecord を文字で（§4.2）。道具の欄の保存を Codec に（§4.3）。140 の共有の変数を 6 つに分けて順番と持ち主を決めた（§5、付録 A）。段に QRF と品質の直しを入れ、工数に「実績」と「見直し」の欄を作った（§6）。統合の条件 10（§7、実機は公開の前、CI は有効にしてから）。golden を残して承認した差だけを管理、厳しい判定、ミューテーション、乱数の生成器（§8）。build を正規表現から TypeScript の AST の変換へ（§9.1）。83 件の一覧表を別の文書に | ChatGPT の独立レビュー（12-15）、QCalc実装の見直し（12-15）、パイロットで分かったこと、オーナーの判断（12-15：実機は公開の前） |
| 6 | 12-14 17:3x | 140 の共有の変数の棚卸しと設定の写し、数を読む呼び出しの点検表、作り方は tsc の出力 | 道具で測り、試作で確かめた（design-review-5） |
| 5 | 12-14 17:2x | 新しい core は .ts、文法の水準の判断、日付は Clock の後ろ、AGENTS.md は短く、CI は SHA で固定 | 最新の技術の調査（design-review-4） |
| 4 | 12-14 17:1x | 欄の部品は全部の道具に、統計は今の補正つきの計算のまま、今の store を使う、課金の境目、20 万桁の行、危ない所から、パイロットで試してから範囲を決める | 決まり・コード・計画の立て方に当てた（design-review-3） |
| 3 | 12-14 17:1x | 今の simpleTool を育てる、`?.`・`??`・`#` を使わない、window.QalcCore、HistoryRow の型を先に、網の段では製品を変えない、移すと決まりの変更を 2 歩に分ける | コードをもう一段確かめた（design-review-2） |
| 2 | 12-14 17:0x | ES モジュールでなくふつうの script、C-2 と 1 つの計画に、QNumber は有限の 10 進だけ、精度の約束の表、時計を外から、合計 40〜60 日 | コードの事実と照らした（design-review） |
| 1 | 12-14 | 6 つの考え方、core の 5 つの部品、lint-numbers、段 0〜6（19〜31 日） | オーナーの質問「バグは発生しないソースコードにリファクタリングできますか」 |

第 7 版で取り消した古い記述（食い違いの解消）：

| 古い記述 | 第 7 版 |
|---|---|
| ES モジュールで core/ を import（第 1 版） | ふつうの script、window.QalcCore（§1） |
| 名前空間 QC（第 2 版） | window.QalcCore |
| Tool のインターフェースを新しく作る（第 1・2 版） | simpleTool を育て、欄の部品は全部の道具に（§4.4） |
| 統計の合計・平均を BigInt で正確に（第 2・3 版） | 今の補正つきの足し算のまま（§3.6） |
| Storage の口を新しく作る（第 2・3 版） | 今の store（§1） |
| 値のオブジェクトを `#` で守る（第 2 版） | 閉包と Object.freeze。`#` は水準を上げてから（§4.4） |
| JSDoc と checkJs だけ（D-045、第 4 版） | core は .ts（D-046） |
| QNumber は有限の 10 進だけ（第 2〜6 版） | 4 つの型（§3） |
| 設定の写しは数の書き方・角度・桁・言語（第 6 版） | お金・表示と計算の分け・Pro を足した（§5.2） |
| lint-numbers を正規表現で数える（第 1 版） | 構文の木で数える（§9.3） |
| 工数 19〜31 日（第 1 版）、36〜55 日（modernization-plan）、40〜62 日（第 3 版）、28〜43 日（第 4 版）、30〜46 日（第 6 版） | §6.2 の表 1 つ。パイロットの実績で見直す |
| 段の名前 0〜6（第 1 版）、R0〜R7（modernization-plan、第 2・3 版）、P・R1〜R4（第 4〜6 版） | P・G-P・R1〜R4（§6.1） |
