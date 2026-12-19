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
