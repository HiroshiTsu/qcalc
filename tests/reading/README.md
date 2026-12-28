# 読み方の突き合わせ（F-1、2.2.1）

乱数で作った式を 3 つの読み方で計算し、値が同じかを比べる。計画：handoff/plan/refactor-prevention-221.md の付録 F。

1. **計算**：打った式 → normalizeExpr・engineForm → 計算エンジン。
2. **数式の表示**（drawn）：打った式 → QMath.toTeX（mathview.js）→ QalcLatex.toExpr（mltex.js）→ 計算エンジン。
3. **道具の f(x)**（tool）：fxParse（it.js）。x は 3 点。
4. **画面が先に計算しない形**（asked）：gcd か lcm のある式を、engineForm を通さずにエンジンに聞く。画面の置き換えが答えを変えないことを見る（GC-1、2.2.1）。

```
node tests/reading/reading-cross.cjs --n 3000 --seed 5     # 種を変えて流す
node tests/reading/reading-cross.cjs --expr "1/2 x^2"      # 1 つの式
```

- 違いは、いちばん短い式にして出す。終了コード 0 は「新しい違いがなく、比べた式が十分にある」ときだけ。
- 読めないと断るのは違いに数えない（refused）。
- `known.json`：直さない（決めを待つ）違いの形と理由。形はできるだけ狭く書く。計算の側を直したら、その行を消す。
- **式を読む関数を新しく作ったら、READERS に足す。**
- **読み方を決めたら、先に `decided.cjs` に 1 行足す**（打った式、値、決定の番号）。値は、かっこを全部付けた式を JavaScript で計算したもの。乱数の式の前に、いつも全部を比べる。読み手がみな同じ関数（core/src/forms.ts）を通るので、そろって誤ると突き合わせでは見つからないため。
- **`--door settings`（作りかけ、12-23 03 時台で中断）**：設定（桁数・小数の桁・分数・指数・進数・厳密と近似・複素数の形）を変えても、見せた答えと #n が木の値と合うかを見る。2 進の負の数（2 の補数）の扱いがまだ。CI には入れていない。
- 見ない所：単位、行列、積分・微分・極限（例の試験 tests/mathview、tests/refactor/mathview-221.cjs が見る）、小数点「,」。
- 道具は JavaScript の数で計算するので、途中が実数でない所と、大きい数の sin などは比べない。

## 式の木から正しい値を出す試験（tree-oracle.cjs、2.2.1）

上の突き合わせは画面の読み手どうしを比べるので、みな同じように間違える式は見つからない。こちらは、正しい値を画面の読み方を通さずに出す。

1. `tree-write.cjs`：式の木を乱数で作り、人が打ついろいろな書き方で書く（空白、書かない掛け算、^ と ²、|…|、√、!、%、mod・rem、「.」「,」、「,」「;」、全角、関数 189 の名前）。
2. `tree-oracle.py`：木だけを受け取り、mpmath（40 桁、有理数は正確なまま）で値を出す。文字の式は渡さない。PC の試験だけで使い、アプリには入れない。
3. `tree-oracle.cjs`：書いた式を画面の読み方とエンジンに通し、値を比べる。

```
node tests/reading/tree-oracle.cjs --n 50000 --seed 21            # 約 2 分半
node tests/reading/tree-oracle.cjs --n 20000 --seed 5 --refused   # 断った式と、知らせのある違いも出す
```

- 失敗は「違う答えで、読み違えたという知らせがない」式。いちばん小さい木にして出す。断った式、答えが数にならない式、知らせのある違いは数えるだけ。
- `tree-known.json`：担当に渡して、まだ直っていない物。**直したら、その行を消す**（消さないと、同じ形の別の誤りを隠す）。
- 決まりのない形は書かない（`Undecided`）。**読み方を決めたら、decided.cjs の後に tree-write.cjs も直す。** 今、作らない形：かっこに入れた % の足し引き（`2 - (3%)`）、% で始まる和に % を足す形、かっこのない関数の後の ÷ と ! と ^、割り算の後の空白の掛け算、縦棒の組み方が 2 通りある式（`|2|-3|+1|`）、`min²`・`lb²`（単位）。
- 角度はラジアン（`--kind deg` は度）、x は 1.7。
- **入口**（`--door`、`tree-doors.cjs`）：同じ木と正しい値を、アプリのほかの入口でも比べる。画面のコード（`Bridge.send` まで全部）とアプリのエンジンを、そのまま通す。
  `calc`（入力欄と =）、`textbook`（教科書ふうの入力。木を MathLive の LaTeX に書く、`tree-latex.cjs`）、`tool`（道具の f(x)）、`graph`、`table`（値の表の欄に打った式）、`refs`（1 行目の答えを #n・ans で使う）、`giac`（Giac に渡す式）。
- mpmath がないときは、理由を書いてすぐに終わる（終了コード 2）。日付と読む形（`8281-9-2`）は作らない。
- **種類**（`--kind`、`tree-kinds.cjs`）：`deg`（度）、`base`（16 進・2 進・8 進）、`complex`、`matrix`、`unit`。入口は calc だけ（deg は refs も）。
- `--old DIR,…`：この版で正しくない式を、古い版の木（git worktree）にも計算させ、古い版だけが正しい物（LOST）を失敗にする。

## まれな形、少しだけ壊れた式、通った割合（2.2.1、methods-221.md の M1・M2）

```
node tests/reading/tree-oracle.cjs --kind forms --n 8000      # 木の葉に、まれな形（tree-forms.cjs）を置く
node tests/reading/tree-oracle.cjs --kind names --n 2000      # 自分で決めた名前（ab、si、ma など）が入った式
node tests/reading/tree-oracle.cjs --kind letters --n 3000    # 計算の変数と where の名前：x₁、α、rate、day など
node tests/reading/tree-broken.cjs --n 20000 [--said]         # 正しい式の 1 か所を消す・重ねる・入れ替える
node tests/reading/cover.cjs [--list DIR] [--set]             # 上の試験が tree.ts・write.ts を通る割合
```

- `tree-broken.cjs`：断る、知らせる、式どおりの値、のどれかなら合格。値は、中にある小さな厳しい読み手が出す（決まりの分かれる形は比べない：unclear）。単位や文字が残った答えは、読み違いが見えるので数えるだけ（shape）。
  - `KNOWN`：板に載せて、まだ直っていない型。直ったら行を消す。`HAND`：断る式と、木が読めなくても今は正しく計算できる式。`LATER`：これから断る式（断るようになると試験が知らせる）。
- `cover.cjs`：割合が `cover.json` より下がったら不合格。上がったら `--set` で上げる。届かない所の理由も `cover.json` にある。

## 公式で確かめる試験（formulas.cjs、2.2.1、methods-221.md の M4）

```
node tests/reading/formulas.cjs --n 20 --seed 3               # 全部（関数の公式と、微積分）
node tests/reading/formulas.cjs --only special,anti --none    # 一部だけ。答えの出ない式も出す
node tests/reading/formulas.cjs --giac --only anti            # 不定積分をアプリの Giac で
```

- 答え合わせの相手がない物を、公式で確かめる。`formulas-list.cjs`：特殊関数（DLMF の番号つき）、分布、行列、統計、整数、日付、金融、端の値（edges）、図形。右辺は、恒等式のもう一方か、JavaScript で別に計算した値。
- 微積分：不定積分は、答えを式として読み直して 45 桁で微分する（度とグラードも）。方程式は、解を代入し、−20〜20 に抜けた解がないかも見る。極限は近くの値と、微分方程式・級数・極値は元の式と比べる。
- 直っていない物は `formulas-known.json`。半分より多く答えが出ない公式も不合格にする。

## 前の道と新しい道を並べる試験（tree-shadow.cjs、2.2.1 の G）

handoff/plan/one-parser-221.md の G。同じ式を、画面の道の全部（formatProblem → normalizeExpr → engineForm → Bridge.send）に 2 回通す。1 回は Bridge.READ.way = 'old'、もう 1 回は 'tree'。エンジンに届く文字が違えば、両方を計算させて答えを比べる。

- 'tree' でも、木にできない形（other）は画面が前の道に戻すので、比べずに数える。
- Bridge.READ がない版では、比べずに終了コード 3。`--new DIR` で、別の版の木を新しい道の代わりに入れて試せる。`--answers` は、前の道（`--tree` なら新しい道）の答えだけを書き出す。
- 式の集まり（`shadow-texts.cjs`）：decided、手で書いた 683 の式（単位・換算・where・行列・日付・論理・16 進・関数・打ちかけなど）とその小数点「,」版、800 の問題、説明書 10 言語、記号の辞書、アプリの中の例、2.1.1 のキーの式（typed-before の作り方）、式の木（6 種類）。
- 違いの判定：decided.cjs の値、木の値（mpmath）、手で決めた理由（`shadow-why.json`：`form` 正規表現、`right` は new・old・both、`why`）の順。どれにも当たらない違い（NOT JUDGED）と、新しい道が誤る違いがあれば失敗。前の道も新しい道も断るか注意を出す形は、saidByBoth に数えるだけ。
- `--other`：木にできない形を、理由ごとに一覧にする。
- `engine-read.cjs`：エンジンへ渡す文字に省略がないこと（かっこの中の記号は 1 種類、掛け算は全部 `*`）と、エンジンが「こう読んだ」と返した式（parsed）が、渡した木と同じこと（R19）。読み手は 2 つとも、アプリの物とは別に書いた。
- `read-twice.cjs`：木が書いた文字は、出口でもう一度読まれる。2 回目に別の値にならないこと。
- `function-forms.cjs`：関数の名前の全部（約 490）× 引数の種類 × 式の中での書き方（2f(x)、f(x)!、f(x)²、f(x) to cm …）。かっこと記号を全部書いた式をエンジンに直接聞いた答えと比べる（NG-412〜415）。
- 2.2.1 の決まり D-137（`ln 5!`、`2 − (3%)`、`diff(2t)`）は、式の木（tree-write.cjs）と `--groups d137` にある。`√5!` は決まっていないので作らない。

## accepted.cjs：目で読んで認めた答え（2.2.1、D-155）

記号 × 値の組（grid-old.cjs の表、€ と $ を除く）と、人が打つ書き方（people.txt）、合わせて約 11,000 式の答えを accepted.tsv に残してある。1 つでも変わると、式・前の答え・今の答えを出して不合格になる。

- 直しで答えが変わったら、出た行を**全部読み**、どれも今の答えが正しい時だけ `node tests/reading/accepted.cjs --accept` で書き直す。記録に、変わった数と理由を書く。読まずに `--accept` しない。
- 新しい書き方を見つけたら people.txt に足す（日付・乱数・通貨の式は入れない）。
- 正しさの元：12-23 に 2.2.0 と並べて、違いを全部目で読んだ。両方の版が同じ間違いをする式は、ここでは分からない（tree-oracle.cjs と formulas.cjs の役目）。

## same-ways.cjs：1 つの意味を、いくつもの書き方で（2.3.2、WR）

`$100 ÷ $20/h`・`USD 100 ÷ USD 20/h`・`100 dollars divided by 20 dollars an hour` のように、意味（単位の付いた値）を先に無作為に作り、値を Python の分数で求め、人が書く書き方で 6 通りずつ書いて（same-ways.py）、画面のコードとエンジンに打つ。どれも同じ値でなければ不合格。断る物（`1 1/2`、`12 sec`）は数だけ。答えの表示を打ち直した値も比べる。`--comma`（小数点が「,」の画面）、`--tex`（テキストブック入力の LaTeX）、`--words 0.7`（英語の言葉だけの文）、`--long 0.8`（3〜4 段の式）。
決まりで 1 通りに読む形（`9/2 g` = (9/2) g、`60 km/h × 1/2 h`）は、かっこを付けて書く。

## まだ通っていない所へ進む式を自動で作る試験（explore.cjs、2.2.1、D-154）

```
node tests/reading/explore.cjs --n 3000 --seed 1        # CI と同じ。people.txt の全部と、作った式 3,000
node tests/reading/explore.cjs --minutes 10 --seed 77   # 長く探す。--live で見つけたそばから出す
node tests/reading/explore.cjs --expr "2x^2" "5 ± 1"    # 1 つの式の、書き方ごとの読み方
```

- もとの式は people.txt。単語を消す・足す・入れ替える・ほかの式の一部を入れる。**qalc-core.js と mathview.js の、まだ通っていない所を通った式**（V8 の coverage、node:inspector）を残して、そこからさらに変える。新しいライブラリはない。
- 正しい値は知らなくてよい事だけを見る：落ちない、遅くない（300 字までは 60 ms）、書いて読み戻して同じ（back）、描いて教科書入力で読んで同じ（drawn）、かっこ・空白・記号の書き方・小数点「,」を変えて同じ。エンジンに届く文字が違う時だけ、エンジンに両方を聞く。
- **不合格（終了コード 1）**：people.txt の式で見つかった物と、どの式でも、落ちる・遅い物。作った式で見つかったほかの物は、読むために出すだけ（人の打たない形が多く、people.txt やコードが変わるたびに別の式になるため）。`--strict` なら全部を不合格にする。
- 見つけた式は、同じ失敗のまま一番短くして出す。直さないと決めた形は `explore-known.json` に理由を書く。直したら、その式を people.txt に足す（accepted.cjs も見る）。

## manual-answers.cjs：説明書に書いてある式と答え（2.2.1、docs/manual-221）

説明書（manual/src、10 言語）、「学ぶ」、例、関数の例、記号の辞典に書いてある式と答えを全部取り出し、その言語の小数点で QCalc に計算させて比べる。約 10 秒。

- 読み方を変えて不合格になったら：説明書の文を 10 言語とも直し、`manual-says.cjs`（式、説明書が言っている答え）を合わせる。
- 説明書に新しい式を足したら：計算できればそのままでよい。文で答えを言っているなら `manual-says.cjs` に 1 行足す。計算する式でない物（道具の書き方、名前）は `NOT_ONE` に理由と一緒に書く。
- 「学ぶ」や例の式を変えたら：出た行を**読んで**から `--accept`（manual-examples.tsv）。
- `manual-equations.json` は、文から切り出した所が式の途中だった物。1 つずつ見た。本当の誤りをここに入れない。

## 更新した人の、自分で決めた名前（own-since.cjs、2.3.1 の後）

前の版で決めた変数・関数の名前を、新しい版が単位・言葉・関数として知るようになっても、答えが変わらない事を見る（OF-1：2.3.0 で決めた sen(x) が、2.3.1 で sin になった）。words-*.js の全部の言葉と、学校の名前・別名を、変数と関数にして、エンジンに送る式を 2 つの版で比べる。10 言語、84,021 の式で 20 秒。**言葉・単位・関数の名前を足したら流す。**

```
mkdir -p /tmp/old && git archive origin/release/2.3.0 app/assets | tar x -C /tmp/old
node tests/reading/own-since.cjs /tmp/old
```

## 公開中の版との比べ（against-last.cjs、2.3.2 から）

「今できている計算を壊さない」を確かめる。同じ式を、公開中の版と今の版で計算し、違いを全部出す（値、`#n × 3`、メモリ × 3、`=` と `≈`、言葉、断る・読める）。違いには against-last.tsv に理由（mended か neither、番号）が要る。理由のない違いがあれば不合格。

```
mkdir -p /tmp/out && git archive fd2531b7 app/assets app/jniLibs/arm64-v8a version.properties | tar x -C /tmp/out
node tests/reading/against-last.cjs /tmp/out 式のファイル…
```

- 違いが出たら：まず、公開中の版の答えが正しいかを見る。正しければ、もとの所を直す。tsv に足すのは、直した物とどちらでもない物だけ。
- 画面のメモリのキーと、英語のほかの言語は見ない。そこは tests/ui/test-lastmem232.js と、その言語のページで見る（BR-2・BR-4 は、そこでしか見えなかった）。
- 次の版を出したら、相手をその版に替え、tsv を空から始める。
