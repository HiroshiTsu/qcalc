# feature/symbols-d054（D-054 ③ の始め、2.2.0、12-19、QCalc実装 → QCalc実装2 へ引き渡し）

- 基点：integration/2.2.0 c0b1698（R1〜R4 の後）。レビュー担当 12-19 21:55【７】で、ここまでを push して QCalc実装2 に渡す。QCalc実装 はこのブランチをこれ以上直さない（担当解除）。
- integration/2.2.0 には**まだ入れていない**（QCalc実装2 が続きを入れてから）。

## 入れたもの

| 物 | 中身 |
|---|---|
| core/src/symbols.ts（window.QalcCore.symbols） | `toEngine(expr)`：台帳（plan/symbols-d054）の計測で 2.1.1 が間違えた・読めなかった記号を、エンジンの書き方にする。≦ ≧ → ≤ ≥、¬(比べか論理) → !(…)、₅C₂ ₅P₂ ₃H₂ → comb・perm・comb(n + r − 1, r)、log₂(8) → log(8, 2)、Γ( → gamma(、∜ → root(…, 4)、ℯ ⅇ → e、ⅈ → i、‖v‖ → norm(v)。文字だけを扱い（数を読まない）、入力の長さに比例する時間（各段で 1 回読む、かっこの対は 1 回で求める、¬ の中の論理の字は 1 回で数える）。どれもない式は同じ文字のまま |
| page/app/0090-elements-2.js | normalizeExpr が toEngine を通す（toInternal の後、nCr( の前） |
| core/test/symbols.test.ts | 規則ごとの例（台帳の例と README の「見つかった問題」）、ない式は同じ文字、20 万桁・深い入れ子・長い ¬( の列が 2 秒以内（npm test に入る） |
| tests/ui/test-symbols220.js | 画面で打って = ：SY01〜SY07（英語とドイツ語、#n）。直す前（integration c0b1698、8904）1/8、直した後（8915）8/8 |

## 決めたこと（オーナーの判断が要るなら直す）

- **¬ の意味は割れる**：2.0.0 の試験 IN05（test-input200）は「¬5 はエンジンのまま（ビットの否定 −6）」と決めている。台帳は ¬ を論理の否定としている。そこで、¬ の後のかっこの中に比べか論理の字（< > ≤ ≥ = ≠ ∧ ∨ ⊻ ⇒ ⇔、and or xor not true false）がある時だけ論理の否定（!）にし、¬5・¬(5) はそのまま。test-input200 10/10。台帳の「割れる」に入れて、オーナーに確かめてほしい。
- ₅C₂ の行の式は、エンジンの書き方（comb(5, 2)）で履歴に残る（nCr( と同じ）。#n は 10 を使う（SY07）。

## 試験（流したもの、PC の模擬、engine-x86-211）

| 試験 | 結果 |
|---|---|
| npm test（symbols.test.ts を含む） | 合格 |
| regex-scan（qalc-core.js の正規表現に 2 乗の時間なし） | 合格 |
| test-symbols220（8915） | 8/8（直す前 1/8） |
| test-input200、test-lang122、test-num200、test-casfirst210、test-hp200k、test-ansprec201、test-langinput210 ja・en（8915） | 10/10、30/30、12/12、7/7、6/6、15/15、4/4・4/4 |
| 未実施 | 800 問・20 万桁（統合の前に）、全体試験、mutate-core に symbols.ts を足すこと（下） |

## 残り（QCalc実装2 へ）

1. **変異の試験**：tests/refactor/mutate-core.mjs の FILES に 'symbols.ts'（試験は core/test/symbols.test.ts）を足して流すと、102 件のうち次が残った（同じ動きか、試験を足すかを決める）：`closers` の `i < s.length`（<=）、`apply` の sort の `a.at - b.at`、logBase の `while (j < s.length && SUB… && /\d/…)`（&&→||、<→<=）、空白を飛ばす `k < s.length`（<=）、`close[k] < 0`（<=）、`k - i`（+）、fourthRoot の `close[k] >= 0`（>）と `&&`、`k - i`、語の続き `e < s.length`・`||`、`e > k` の `k - i`、notOfLogic の `m.index + 1`（-）、`i <= s.length`（<）、`close[k] >= 0`（>）、`before[close[k]] - before[k + 1]`（+ と -）、norms の `j < 0`（<=）。多くは文字の端（s[s.length] は undefined）で同じ動きになる。理由を EQUIVALENT に書くか、端の例を足す。
2. 台帳の README の「見つかった問題」の残り：′ ″（フィート・インチか角の分・秒か）、rank（行列の階数）、[1, 2] · [3, 4]（内積）、教科書入力（mltex.js）の \leqq \geqq \in \notin \binom \partial、{}_{5}\mathrm{C}_{2}、表示（mathview.js）で描けない形。
3. オーナーの 5 つの決め（底のない log、6÷2(1+2)、ギリシャ文字ひとつ、≈ ≒、0^0）と ¬ の決め。
4. 台帳を core に移すこと（設計 §1：core/src/symbols/ は build-core がサブフォルダを読まないので、core/src の 1 つのファイルか、別の生成物）、辞典（「📖 学ぶ」）、新しい構文の解析（設計 §2）、8 言語の文。

## 部品がぶつかる所（QCalc実装 の 2.2.0 のリファクタリングと）

- QCalc実装 は 12-19 21:55 の【１】〜【５】で page/app の多くの部品（道具、統計、計算メモ、バックアップ、エンジンの問い合わせ）と core/src を直す。このブランチが触ったのは page/app/0090-elements-2.js の normalizeExpr の 3 行と core/src/symbols.ts だけ。
- R4 の後、app.js は部品から作る：部品を直したら `npm run build:app`。integration の新しい版を取り込んだ時に app.js がぶつかったら、部品を合わせてから build:app で作り直す（app.js を手で合わせない）。

---

# D-054 S1：記号の読み（QCalc実装2、2026-12-19、上の引き渡しの続き）

- 担当：QCalc実装2（開発チャット）。依頼：レビュー担当 12-19 21:56（D-054 の実装）、同 22:00・22:05（D-058 の答えと訂正）、22:09（補足）、22:11（¬、D-059 ②）。
- 基点：origin/integration/2.2.0 c0b1698c（R1〜R4 の後）。ブランチ feature/symbols-d054。始めたとき、手元の取得の設定（remote.origin.fetch が
  integration/2.0.1-codex だけ）のために QCalc実装 の push（22:02、上の 3 コミット）が見えず、同じ名前のブランチを c0b1698c から作って進めた。
  push の時に気づき、QCalc実装 のコミットをマージした（強制 push なし、QCalc実装 の物は消していない）：
  - core/src/symbols.ts は 1 つにまとめた。QCalc実装 の toEngine の作り（1 回の読みでかっこを対応させる closers と edits、¬ の前の数え上げ：
    30,000 重のかっこでも線形）を土台にし、S1 の規則（log₂ 8 のかっこなし、5 nCr 2、ギリシャ文字、定義、readings、止める記号）を同じ作りで足した。
    書き方は toEngine に合わせた（!(…)、2 e、root((16), 4)、comb(3 + 2 - 1, 2)。エンジンの答えは同じ）。toEngine は readSymbols の最初の名前として残した。
  - core/test/symbols.test.ts は両方の試験を残した。QCalc実装 の試験の期待値で変えたのは toEngine('log₂ 8') の 1 つ（'log₂ 8' → 'log(8, 2)'。
    教科書はかっこなしで書く。前はエンジンがエラー）。理由はその行に書いた。
  - tests/ui/test-symbols220.js は QCalc実装 の物をそのまま残し、S1 の画面の試験は tests/ui/test-readings220.js（RD01〜RD13）にした。
- 段：S1（core の台帳と読み、入力欄の読みと理由、新しいこと・説明書）。S2（入力：記号のキー、名前の候補、ひな形、最近とピン留め、置き換え）、S3（📖 学ぶの辞典、§7）、S4（10 言語の名前・読み・説明）は次。
- 対象のパス：core/src/symbols.ts（新）、core/test/symbols.test.ts（新）、page/app/0050・0090・0100・0180・0420・0480、app/assets/style.css（1 行）、
  app/assets/i18n-{de,es,fr,it,pt-BR,id,ko,zh-TW}.js（34 文と log の文）、manual/src/*.txt（2 節 × 10 言語）と作った app/assets/manual・docs/manual、
  tests/ui/test-readings220.js・test-news220.js（新）、test-news210.js（置き換えの印）、tests/ui/README.md、tests/refactor/mutate-core.mjs、ui-review/sym-*.png。
- 状態：integration/2.2.0 の 9ce4dbb9（R5 Clock、使われない関数の削除、丸め、回帰の残差、FieldPolicy の規則）をこの枝にマージした
  （ぶつかったのは tests/refactor/mutate-core.mjs の FILES と TESTS だけ：clock.ts と symbols.ts の両方を残した。app.js と qalc-core.js は部品から作り直した）。
  マージの後に流した：check.yml の 20 手順（money-tools、result-fixes を含む）すべて exit 0、mutate-core 784 個 ok（exit 0）、npm test、
  test-symbols220 8/8、test-readings220 14/14、test-news220 7/7（ja）、input200 10/10、hp200k 6/6、varorder210 10/10。
  そのあと integration/2.2.0 に入れた。担当は S2 に続く。
- 25d9f365（訳の孤児の検査）をマージした後：止める理由を台帳に 10 言語で入れ、i18n から外した（24 文 × 8 言語）。新しいことを 2.2 にして使わなくなった
  2.1 のカードの 4 文の訳も外した（8 言語、git の履歴に残る）。ratchet の orphans 0、ratchet-guard 16/16、symbols.test.ts 23/23（止める理由が 10 言語そろう試験を足した）、
  test-readings220 14/14、test-symbols220 8/8。qalc-core.js は 148,409 バイトになった（理由の訳の分）。
- 手元の注意：この clone の取得の設定（remote.origin.fetch）は integration/2.0.1-codex だけを取る。ほかの枝は
  `git fetch origin '+refs/heads/<枝>:refs/remotes/origin/<枝>'` で取ってから見る（これで QCalc実装 の push を見落とした）。

## QCalc実装 へ（部品がぶつかりそうな所）

- 変えた部品：0050（formatProblem の最後に止める記号）、0090（normalizeExpr、MESSAGES の log-base と英語、localMessage の英語）、0100（engineForm の letterOf、
  undoneMessage の 0⁰、showPreviewIn の読み方の 1 行、commitWork の止める記号、zeroPowIn・symbolNote）、0180（POLAR_VAR）、0420（新しいこと 2.2）、
  0480（自分の公式の put）。どれも数行の差し込みで、移す・分けるリファクタリングと重なっても、場所を合わせれば済む。
- normalizeExpr の結果が変わる：π 以外のギリシャ文字の小文字は \α になる（x キーの文字 \θ と同じ）。normalizeExpr の後で文字を見ている所は
  POLAR_VAR と自分の公式の put の 2 つで、どちらも \ を受けるようにした。ほかに見つけたら \? を足す。
- D-059 ① で消す decOfText などには触れていない。
- 新しいこと（NEWS_VERSION）を 2.2 にした。2.2 のほかの新しいことは、このカードの NEWS と説明書の new-2-2 に足す（行の数を変えたら test-news220 の NW01・NW04・NW06 も）。

## QCalc実装 の notes-qcalc-impl-2.2.0.md（12-20）への答え

- D-054 の続き（S2〜S4）を integration/2.2.0 に入れる前に、handoff で先に知らせる。
- FP-D1（起動の途中で後の部品の const を読まない）：normalizeExpr は 0100 の definedVars を try/catch で読む（宣言の前なら null として
  扱う）。動きは正しいが FP-D1 の書き方ではないので、S2 で definedVars を渡す形（normalizeExpr の呼び手から、または QC の名前空間）に直す。
- 新しい検査（function-map、parts、types 221、engine、orphans、金の網）は S1 の統合で通した。訳はキーの英語を変えたら 8 言語のキーも変える
  （止める理由は台帳に 10 言語で持つので i18n にない）。

## 1. 決めたことと実装

| 項目 | 決定 | 実装 | 根拠（測った値、2.1.1 のエンジン） |
| --- | --- | --- | --- |
| 底のない log | D-058 ①（22:05 の訂正）：自然対数のまま。log キーは log₁₀ | エンジンの注意 log-base の文を「自然対数として計算（常用対数は log₁₀ か lg）」に（10 言語。英語も表から出す）。log キーはもう label log₁₀・ins log10()、教科書入力も \log_{10}、📖 学ぶも log₁₀ でそろっていた | log(100) = 4.605…（注意つき）。lg(1000) = 3、lb(8) = 3 はエンジンに前からある（新しい名前は足していない）。5 lb to kg = 2.26796185 kg（ポンドのまま） |
| ギリシャ文字の小文字 | D-058 ②：π 以外は文字（未知数）。定数は名前（fine_structure など） | readSymbols が \α にする（x キーの \θ と同じ形）。文字の並びで決める：αβ = α·β、αx = α·x。μ のすぐ後が英字なら単位（μm、μs）。大文字やアクセントのあるギリシャ文字を含む並び（Δθ、Δέλτα）、θ( δ( φ(、α₁、\α、'α'、引用の中、決めた文字（β = 5 の後の β、定義の左の β）はそのまま。読み方「α, β は文字（未知数）です。定数は名前で…」 | エンジンは α→微細構造定数、γ→オイラー定数、ρ→プラスチック数、σ→シュテファン＝ボルツマン定数、τ→2π、φ→黄金比、θ→heaviside()、δ→dirac()。ほかの小文字はエラー。αβ は FineStructure と「β は無効」、\α\β は α × β |
| かっこの付いた形 | D-058 ②：表で案（下の §4） | S1 は θ( δ( φ( だけエンジンの関数のまま。ほかの文字は a(2 + 3) と同じく文字 × かっこ | σ(12) は stefan × 12、τ(12) は 12τ、ρ(2) は plastic × 2 だった（定数が残る）。λ(2)、ζ(2) などはエラー |
| 0⁰ | D-058 ③（訂正）：値にせず理由 | undoneMessage の G1 の前に、オーナーの文（10 言語）。.has-sym で全部見せる | エンジンは 0⁰ のまま（1 + 0⁰、2 × 0⁰ も）。前の表示は「計算できませんでした（0⁰ は定まりません）」 |
| 6÷2(1+2) | D-058 ④：1 のまま。読み方を見せ、空白の時も | エンジンの注意（前から訳あり）と、割り算を詰めて書いて後ろに空白がある時の読み方の 1 行 | 測った（12-19）：6÷2(1+2) = 1（注意）、6÷2 (1+2) = 9、**6 ÷ 2 (1 + 2) = 1（注意）**、6 ÷2 (1+2) = 1、6/2 (1+2) = 9、1/2 π = π/2、**1 / 2 π = 1/(2π)**。ADAPTIVE は「÷ の前後に空白がなく、後ろに空白」の時だけ左から。説明書と新しいことはこの通りに書いた（最初に書いた「空白があれば左から」は誤りで、直した） |
| ≈・≒ など | D-058 ④（D-054 ⑧）：計算欄では理由を出して止める。メモ（引用符の中）では使える | stopSymbol を formatProblem の最後（itKindOf の後）。理由は台帳の why（24 種、35 項目）を 10 言語で台帳に持ち、textIn で出す（integration の訳の孤児の検査（25d9f365）は qalc-core.js の文字を数えないので、i18n に置くと孤児になった） | ≈ ≒ ≡ ≪ ≫ ∓ ∝ ∣ ∘ ⊗ ∶ ∼ は「Trailing characters」で後ろを黙って捨てていた。ℕ ℤ ℚ ℝ ℂ ∅ ∇ ⟨ などは「無効」で 0 にしていた |
| ¬ | D-059 ②：かっこの中が比べか論理なら not、数ならビットの反転（IN05 そのまま） | readSymbols で ¬(比べ・論理) と ¬true を「not 」に。¬5、¬(5) は ¬ のまま（エンジンの ~）。¬p は論理の道具（itKindOf が先） | ¬(1>2) = −1（0 のビットの反転）だった → 1。¬5 = −6 のまま |
| ∠ と ∖（台帳の訂正） | — | 止めない（plan の台帳では「書くだけ」にしていた） | 5∠30° = 5 cis(30°)（極形式の複素数）、{1,2} ∖ {2} = setdiff。止めると今の計算が壊れる |
| ↦ の理由（台帳の訂正） | — | 「f(x) := x² で決める」に（plan の台帳は f(x) = x²） | QCalc の関数の定義は :=（0100 の definedVars の注） |
| 教科書の書き方 | D-054 | ≦ ≧ → ≤ ≥、₅C₂ ₅P₂ ₃H₂、5 nCr 2、log₂ x、log₁₀ x、∜x、‖v‖、Γ(x)、ℯ ⅈ | ≦ ≧ は後ろを捨てていた（2 ≦ 3 が 2）。₅C₂ は単位の扱いで答えなし |

- 計算はエンジンのまま、文字で渡す。readSymbols は文字の置き換えだけで、数を Number にしない。
- 置き換える文字のない式（800 問、20 万桁）は 1 文字も変えない（readSymbols の最初の NEEDS で返す）。

## 2. 期待値を変えた所と理由

- core の表（symbols.test.ts）の λ = 500：計画のときは \λ = 500 にしていたが、エンジンは β = 5 を定義（変数）として受けるので、定義の左は変えない（\β = 5 は方程式になる）。
- test-news210.js：2.1 のカードの試験。新しいことを 2.2 にしたので、test-news200 と同じく「置き換えた」と出して通るだけにし（NEWS210_FORCE=1 で前のまま動く）、test-news220.js を足した。
- 今までの UI 試験の期待値は変えていない（§3 の一覧はどれも前のまま通った）。
- 利用者に見える答えの変化（決定どおり）：α + α が 0.0146 → 2α、σ(12) が stefan × 12（単位つき） → 12σ、¬(1 > 2) が −1 → 1、2 ≦ 3 が 2 → true、₅C₂ が答えなし → 10、
  integrate(θ^2, θ, 0, 3) がエラー → 9（sum(σ, σ, 1, 4) = 10、limit(sin(θ)/θ, θ, 0) = 1、diff(θ^3, θ) = 3θ²）、≈ を含む式が後ろを捨てた答え → 理由を出して止める、
  0⁰ と log の文。
- 800 問（spike/cas-eval の development-800.json）：qcalc_candidate の入力 782 本のうち readSymbols で変わるものは 0 本。エンジンの答えは変わらない。

## 3. 試験（流したもの）

| 試験 | 結果 | 直す前（c0b1698c） |
| --- | --- | --- |
| core/test/symbols.test.ts（S1 の 15 件と QCalc実装 の 6 件。表、ランダムな ASCII、20 万桁 8 形、止める記号、0⁰、置き換え、名前の検索の順と 16 ms、境目、定義） | 15/15 | 書いた時に落ちることを確かめた（readings がない、log の行、20 万桁の 54 秒 など） |
| npm test（core の全部） | 通った | — |
| mutate-core（全体） | exit 0（676 個、残りは同値の一覧だけ） | — |
| mutate-core（symbols.ts だけ、最後の版） | 144 個、143 殺した、同値 1（NEEDS の早い出口、理由つきで一覧に） | — |
| check.yml の 18 手順を手元で（typecheck、check:core、check:app、build-app-guard、npm test、price-split 2 つ、engineform-long、long-answer、regex-scan、regex-same、review-rules、history-csv、r2-fixes、ratchet、ratchet-guard、build-core-guard、check6-strict） | 全部 exit 0 | — |
| tests/ui/test-readings220.js（RD01〜RD13、RD--。マージの前の名前は test-symbols220.js の SY） | 14/14 | 最後の版の試験を c0b1698c で流して 10 落ち（RD01、02、04〜09、11、13）、4 通る（RD03・RD10・RD12・RD-- は今までの動きが続くかの試験）。RD13 はこの枝でも letterOf を直す前に落ちた |
| tests/ui/test-news220.js（en、ja） | 7/7、7/7 | 2.1 のカード |
| 関係する既存の UI 試験：input200 10/10、logic200 12/12、inch200 10/10、la200 10/10、gfx200、code200、emb200、nt200、sys200（どれも exit 0）、varorder210 10/10、mathlive210 17/17、hp200k 6/6（20 万桁の答え、#n、履歴） | 全部通った | — |

- 16 ms：findSymbols を 20,000 回、一番遅い 1 回が 16 ms 未満（symbols.test.ts の 9 番目）。
- 20 万桁：readSymbols と stopSymbol は 20 万桁の 8 つの形で各 200 ms 未満（手元 0.2〜22 ms）。1 つ目の版は 20 万桁 + ₂ で 54 秒かかった
  （`(\d+)\s*n([CP])r` が数字の並びの各位置から始まっていた）。数字の並びは最初の数字からだけ試すようにして直した（試験に入れた）。
- エンジンは変えていない（app/jniLibs に差分なし）ので、tests/phase4/precision.sh は流していない（同じバイナリ）。ページの 20 万桁の道は test-hp200k で確かめた。
- 大きさ：qalc-core.js 44,239 → 123,932 バイト（台帳 183 項目）。読み込みは手元で中央値 0.06 → 1.75 ms（最大 7.9 ms）。app.js +5.2 KB、
  i18n-de.js +4.8 KB、説明書（アプリ内 10 言語）3,264,643 → 3,313,084 バイト。S2 で名前の候補を足す時、起動を測り、必要なら名前・読みを開いた時に読む別ファイルに分ける。
- 画面：ui-review/sym-before-* と sym-after-*（ja・en・de、360 px：α + β、6÷2 (1+2)、0^0、1 ≈ 1、ja の新しいことのカード）。タップ数は変わらない
  （読み方の 1 行は打つと出る。新しいことは「試す」1 回）。2 行に入らない理由（ドイツ語の 0⁰ は 3 行、≈ は 4 行）は .has-sym で全部見せる
  （前は 2 行で切れて、3 行目が見えなかった。RD11 で縦の切れも確かめる）。
- 未実施：全体試験（約 3,000 項目、GitHub Actions の全体試験と公開前）、実機（オーナー）、Giac の答えの全部の確かめ（integrate・sum は Giac とエンジンで
  答えが合うことを RD13 の 4 つで見ただけ）。

## 4. かっこの付いたギリシャ文字の案（D-058 ②、オーナーに決めてもらうこと）

| 形 | 今のエンジン | S1 | 案（おすすめ） |
| --- | --- | --- | --- |
| θ(x) | heaviside(x)（階段関数、θ(0) = 1/2） | そのまま | A：そのまま。読み方に「θ(x) はヘビサイドの階段関数」と出す（物理・工学の書き方）。B：θ·x（角の θ）にする |
| δ(x) | dirac(x) | そのまま | A：そのまま、読み方を出す |
| φ(n) | totient(n)（オイラーの φ 関数） | そのまま | A：そのまま、読み方を出す。φ(x) を関数の名前に使う教科書もあるので、x が整数でない時は注意 |
| σ(n)、τ(n) | 定数 × n（stefan、2π） | 文字 × かっこ | 数論の約数の和・個数にするかは決めない（エンジンに 1 つの関数がない。sum(divisors(n)) は今エラー）。今のまま文字 × かっこ |
| ζ(s) | エラー | 文字 × かっこ | zeta(s) に読む（エンジンにある：zeta(2) = 1.6449…） |
| β(a, b) | エラー | 文字 × かっこ | 2 つの引数の時だけ beta(a, b)（beta(2, 3) = 1/12） |
| ψ(x) | エラー | 文字 × かっこ | digamma(x)（digamma(1) = −0.5772…） |
| Γ(x) | エラー | gamma(x)（S1 で読む） | — |
| μ(n)、λ(x) ほか | エラー | 文字 × かっこ | 今のまま（エンジンに メビウス関数がない：moebius(6) は複素数になる） |

- どの形も、読み方の 1 行で何と読んだかを出す。決まったら core の台帳と readSymbols、試験の表、説明書の「式の読み方」を直す。

## 5. 残り・気づいたこと

- 読み方の上の行（エンジンの読み）は未知数を 'α' と引用符つきで出す（x キーの \t と同じ、前から）。引用符を外すかは表示の決まりなので S2 で案を出す。
- α₁ のような添え字の付いた文字は、エンジンが ₁ を単位と読むので、今のまま（前もエラー）。S2 で α_1 などに読む案を出す。
- 2.0 以前を使った人には 2.1 のカードが出なくなる（カードは最新の 1 枚）。2.1 の行を 2.2 のカードにも入れるかはオーナーに聞く（tryTextbook は残した）。
- 新しい機能のチェックリスト（handoff/quality/checklist-new-feature.md）：下の表。

## 6. 新しい機能のチェックリスト

| 項目 | 答え |
| --- | --- |
| N 計算に使う値を Number にしていない | はい（文字の置き換えだけ） |
| N 10⁹⁰、13 桁以上の整数などで試した | はい（20 万桁の 8 形、ランダムな ASCII、800 問は変わらない） |
| N 許容差を入れていない | はい |
| N お金や個数の判断 | 該当なし |
| L 数は共通の読み方の関数で読む | 該当なし（数を読まない。数字の並びは置き換えない） |
| L 小数点「,」の言語で試した | はい（RD11 の de・fr・it・pt-BR・id。normalizeExpr の toInternal の後に読む） |
| L 指数表記、全角、桁区切り | はい（normalizeJa・toInternal の後。全角は前のとおり） |
| L 入力例がその書き方で使える | はい（説明書の例は言語の小数点で） |
| V 空欄・数・数でないを分ける | 該当なし（欄を足していない） |
| V 1.2.3 などを黙って読まない | はい（止める記号は理由を出す。≈ などで後ろを黙って捨てていたのを止めた） |
| V 上限を超えるものを黙って切らない | はい |
| V 隠れている欄 | 該当なし |
| P 保存・復元 | 該当なし（何も保存しない。履歴は打った式のまま） |
| R 履歴の参照 | はい（#n は expandHistRefs が normalizeExpr の後で展開。hp200k で確かめた） |
| D 表示と計算の値 | はい（表示の文字を式に戻していない） |
| E エンジンへは文字で渡す | はい |
| E 角度などの設定 | はい（sin(θ) は設定の角度で。読み方に radians が出る、前から） |
| E ± の幅・桁不足 | 該当なし |
| A・S・T・O 境目の値 | はい（0⁰、空、引用、定義、20 万桁） |
| 古い結果が残らない | はい（runPreview の世代はそのまま。試験は答えが変わるまで待つ） |
| 例のボタン | はい（新しいことの「試す」は前の式を消してから入れる） |
| 10 言語 | はい（RD11、NW06、説明書のビルドの確かめ） |
| 試験：期待値は表示の文字で比べる | はい |
| 試験：終了コードで判定 | はい（test-readings220・news220 は落ちれば exit 1） |
| 試験：直す前の版で落ちる | はい（§3） |
