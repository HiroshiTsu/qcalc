# エンジンの中の誤りを、エンジンで直す案（枝 spike/engine-fixes-221、QCalc実装3、2026-12-23）

**追記（12-23）：** NG-41（度のときの積分・微分・極限）の案 calculus-angle を足した。直し方の比べと結果は [angle-ways.md](angle-ways.md)。試験は 94 になった（今 51/94、全部当てて 94/94）。下の表と数は、前の 6 つだけのときのもの。

- 依頼：レビュー担当 12-23 03:07。対象は NG-18・19・24・27・28・30 と subtract()。
- **案だけ。** patches/（製品のパッチ）、build-engine.sh、エンジンの .so は変えていない。エンジンを変えるかは、オーナーが決める。
- 7 件を 6 つのパッチに分けた（NG-27 と NG-28 は同じ原因）。互いに独立で、どれか 1 つだけでも当てられる。
- **本家（Qalculate/libqalculate の main、4146526、2026-12-18）では、どれもまだ直っていない。** 6 つとも、そのまま本家にも当たる。

## 案の一覧

行は、libqalculate 5.13.2 に今のパッチ（arb・units）を当てた後の番号（libqalculate/ の中）。

| 番号 | パッチ（patches/libqalculate-5.13.2-…） | 原因の行 | 原因 | 直し方 | 直す前 → 後 |
|---|---|---|---|---|---|
| NG-24 | frac-sign | Number.cc 5440（frac）、5409（mod） | 整数をまたぐ区間の小数部分を、負の側でも [0, 1] と答える。それで rem・frac が「いつも 0 以上」になり、絶対値が外れる | 負なら [−1, 0]、両方なら [−1, 1]。それに頼っていた mod は、今までどおり [0, 1] | x = −3.37 で abs(rem(x, 1))：−0.37 → 0.37 |
| NG-18 | factorial-diff | MathStructure-differentiate.cc 310 | digamma のための +1 を、階乗の引数そのものに足している | digamma の写しだけに足す | diff(x!, x, 1, 3)：30.147 → 7.5367 |
| NG-19 | percent-args | Function.cc 974（UserFunction::calculate） | 公式に引数を入れてから読むので、「1 − x」の x が 2% だと「1 の 2% 引き」になる | 引数の中の %・‰・‱ を、先に 1/100・1/1000・1/10000 にする | rect_perimeter(2, 3%)：4.12 → 4.06 |
| （番号なし） | subtract | data/functions.xml.in 819 | sum の 4 つ目の引数 "i" が抜けていて、値の中の x を数え上げの文字にする。ほかの公式には全部ある | `,"i"` を足す | diff(subtract(x^2, x), x, 1, 3)：6 → 5 |
| NG-27・28 | compare-angle | MathStructure.cc 2218（compare） | 大小の比較に計算の設定が渡らず、いつもラジアンで atan などを計算する | 今の計算の角度の単位を eval・calculateFunctions が覚え、compare が使う。2 rad のような単位つきの角も、その単位に直して比べる | 度で max(2, atan(2))：2 → 63.43、\|2 − atan(2)\| の形：2 − arctan(2) → arctan(2) − 2 |
| NG-30 | betainc-interval | Number.cc 8543（betainc） | a・b が無理数（区間）だと級数を使わず、数値積分だけになる | 0 ≤ x ≤ 1、a・b > 0 なら、a・b について単調なので、両端の級数の値ではさむ | betainc(0.6, log(4, 3), 2)：0.79 → 0.789806328960… |

## 試験

    bash handoff/poc/engine-fixes/build-pc.sh /tmp/x all        # 案を全部当てた PC 用のエンジン（none、または名前を並べる）
    node handoff/poc/engine-fixes/engine-fixes.cjs /tmp/x/all/engine

答えは mpmath（60 桁）か手計算。式 49 と、グラフ 24 本（全部の点）。

| 流したもの（PC 用 x86-64 のエンジン） | 結果 |
|---|---|
| engine-fixes.cjs：今のエンジン | 42/73（不合格 31） |
| 同：1 つだけ当てたもの 6 とおり | どれも、自分の分は全部合格し、ほかの分は変わらない |
| 同：全部当てたもの（まっさらな元から build-pc.sh で作ったものも） | 73/73 |
| 本家の試験 tests/*.batch 17 本 | 直す前と後で出力が同じ。units.batch だけ、どちらも不合格（馬力の値を units のパッチで直したため） |
| 広い比較：全部の関数といろいろな引数・でたらめな式 15,600 × 3 組（種 1・7・9、角度と桁も変える） | 答えが消えた式 0。違ったのは 63〜80 件ずつ。目で見て、どれも上の誤りが直ったものか、時刻が入る関数だった（種 1 は subtract の案を替える前の版） |

### 20 万桁への影響

- 21 の式（√2、π、atan、ln、zeta、gamma、frac、rem、mod、abs、max、normdist、1000! など）を 200,000 桁で比べた。**20 は全部の文字が同じ。** 残る 1 つは、度の max(2, atan(2)) で、直した誤りそのもの（2 → 63.43…）。
- 時間：大きな差はない（どれも 1 回だけの測定）。度の max(2, atan(2)) は、atan の桁を出すようになった分、1.0 → 2.0 秒。
- betainc（NG-30）は、桁も時間も良くなる：1,000 桁で 26 秒・2 桁 → 0.3 秒・1,000 桁（mpmath と末尾 20 桁が同じ）。5,000 桁で 60 秒で答えなし → 18 秒。20 万桁の betainc は流していない（級数の中の精度の上限が 5,000 桁なのは、直す前から）。

### 流していないもの

arm64 のビルド、実機、tests/phase4/precision.sh（製品の .so を比べる試験）、全体試験、画面との組み合わせ。

## 採るときに決めること・気をつけること

1. percent-args は、自分の関数にも効く：f(x) := 100 − x のとき、エンジンの f(10%) は 90 → 99.9（f(0.1) と同じ）。画面は fix/percent-args-221 でもう 99.9 になる書き方で送る決まりなので、同じ側にそろう。公式の中に書いた %（100 − 10%）は変わらない。
2. 画面には、NG-18・19・subtract を避ける書きかえがもうある（core/src/forms.ts の derived・gammas・writtenOut・percentArgs・subtracts、束 ff の後の fix/percent-args-221）。エンジンで直せば外せる。外すのは別の作業で、先にエンジン、次に画面の順にする。
3. compare-angle は 4 つのファイル（MathStructure.cc、-support.h、-eval.cc、-calculate.cc）にまたがり、いちばん広い。比較を使う所全部（max、min、median、range、sort、abs、limit、solve など）が一度に直る代わりに、確かめる範囲も広い。計算の糸（スレッド）ごとの変数を 1 つ使う。
4. 採るときは、patches/README.md の表に足し、変えたファイルの先頭に「Modified for QCalc」を書く（arb のパッチと同じ）。エンジンを作り直すので、20 万桁と全体試験が要る。
5. 本家に知らせれば、いつかパッチを外せる。知らせるかはオーナーが決める（こちらでは何も送っていない）。

おすすめ：frac-sign・factorial-diff・subtract・betainc-interval は変わる範囲が狭いので先に。percent-args は画面の書きかえと同じ答えになることを確かめてから。compare-angle は全体試験と一緒に。

## 途中で見つけた、まだ直していないもの（番号はレビュー担当が付ける）

- `pi mod pi` と `sqrt(2) rem sqrt(2)` は 0 のはずが、幅のある値になる（π mod π は 1.6±1.6）。誤った値ではなく、桁がない。商がちょうど整数のとき、区間が整数をまたぐため。
- 0 をまたぐ細くない区間の mod（mod(interval(−0.2, 0.3), 1)）は、負の値も含む。直す前と同じ。
- subtract([5 6 7], [1 2 3]) は、余分な「element(…)」が付く（elements が中の数まで数えるため）。直す前と同じ。
- betainc の x が 1 より大きいか負のときは、今も 2〜5 桁。
