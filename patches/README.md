# patches — QCalc's changes to libqalculate

**English** | [日本語](#日本語)

`fetch-sources.sh` unpacks libqalculate 5.13.2 into `src/` and then applies every
`libqalculate-5.13.2-*.patch` here (`patch -p1` in `src/libqalculate-5.13.2`).

| Patch | Files | What it changes |
| --- | --- | --- |
| `libqalculate-5.13.2-arb.patch` | `libqalculate/Number.cc`, `libqalculate/Number.h` | Special functions of real numbers at a precision of 100 digits or more are calculated with Arb (part of FLINT 3.6.0) when `QALC_USE_ARB` is defined (`build-engine.sh` defines it): zeta, gamma, digamma, erf, erfc, erfinv, airy, besselj, bessely, polylog, Ei, li, Si, Ci, Shi, Chi. |
| `libqalculate-5.13.2-units.patch` | `data/units.xml.in` | Two values of units, as libqalculate's main branch has them since commit 92ecde7 (2026-10-19, after 5.13.2): the horsepower is 745.69987158227022 W (5.13.2 has one 9 too many, 745.699987158227022), and the millimetre of mercury 133.322387415 Pa (5.13.2: 1/760 atm, which is the torr, 133.322368… Pa). Only these two; the change of the constants' uncertainties in the same commit is not taken. **Drop it when QCalc takes a release of libqalculate that has 92ecde7.** Found by `tests/refcheck` (G13, G14). |
| `libqalculate-5.13.2-frac-sign.patch` | `libqalculate/Number.cc` | NG-24. The fractional part of an interval that contains an integer has the sign of the value (it was always 0 to 1): a graph of `abs(rem(x, 1))` or `abs(frac(x))` went below 0. `mod()` gives 0 to 1 as before. |
| `libqalculate-5.13.2-factorial-diff.patch` | `libqalculate/MathStructure-differentiate.cc` | NG-18. The derivative of x! is x!·ψ(x + 1); it had (x + 1)! in the place of x!. |
| `libqalculate-5.13.2-percent-args.patch` | `libqalculate/Function.cc` | NG-19. A percentage given to a function that is defined by a formula is a value: `rect_perimeter(2, 3%)` is 4.06. The formula read “+ 3%” as 3 % more (4.12). `100 - 10%` = 90 is as before. |
| `libqalculate-5.13.2-subtract.patch` | `data/functions.xml.in` | The formula of `subtract()` names the variable of its sum: with an x in the arguments, that x was taken for it. |
| `libqalculate-5.13.2-compare-angle.patch` | `libqalculate/MathStructure.cc`, `-support.h`, `-eval.cc`, `-calculate.cc` | NG-27, NG-28. Values are compared in the angle unit in use (they were compared in radians): with degrees `max(2, atan(2))` was 2, not 63.43…, and the exact form of `abs(2 - atan(2))` had the wrong sign. |
| `libqalculate-5.13.2-betainc-interval.patch` | `libqalculate/Number.cc` | NG-30. `betainc(x, a, b)` with an irrational a or b has every digit asked for (it had 2 to 6, or none). |
| `libqalculate-5.13.2-calculus-angle.patch` | `libqalculate/BuiltinFunctions-calculus.cc`, `-algebra.cc`, `MathStructure-differentiate.cc`, `-support.h`, `data/functions.xml.in` | NG-60. `integrate()`, `limit()` and `dsolve()` work in radians, whatever the angle unit, and the derivatives of asin, acos and atan have the factor of the unit: with degrees `integrate(1/(1+x^2), 0, 1)` was 45, not π/4. Also `cauchydist()` and the uncertainty of `atan(2±0.1)`. With radians nothing changes. |
| `libqalculate-5.13.2-integrals.patch` | `libqalculate/MathStructure-integrate.cc` | NG-115, NG-400, NG-401. Antiderivatives that were not ones: the formula of xⁿ·aˣ was used with an x in n (`integrate((2x)^x)`, which now has no answer in closed form); the sign of the antiderivatives of `erf(x^2)`, `x^(-2)*e^(-x^2)` and others was wrong below 0; `1/(x*sqrt(ax²+bx+c))` with a = 1 or c = 0. Checked by `tests/engine/integrals.py`. |
| `libqalculate-5.13.2-complex-forms.patch` | `libqalculate/BuiltinFunctions-number.cc`, `MathStructure-eval.cc`, `MathStructure-print.cc` | NG-203, NG-407 to NG-409. With degrees and gradians `arg(e^(2i))` was 2 (radians), and with it the polar and cis forms had cos(π/5) in the place of cos(36); the exponential form had arctan(5) without π/180. `arg()` of a product is within −180° to 180°. The angle after `cis` is in brackets where it is a product. Checked by `tests/engine/complex-forms.py`. |
| `libqalculate-5.13.2-factorial-gcd.patch` | `libqalculate/BuiltinFunctions-combinatorics.cc`, `BuiltinFunctions-number.cc`, `MathStructure-limit.cc` | R16, NG-410. `factorial()` of a number that is not whole is gamma(x + 1) (`0.5!` stayed as it was); `gcd()` and `lcm()` take a 0 (they were refused); in `limit()` x! grows as gamma(x + 1) does, slower than xˣ (`x!/x` went to 0, `gamma(x)/x^x` to ∞). Checked by `tests/engine/factorial-gcd.py`. |
| `libqalculate-5.13.2-names.patch` | `libqalculate/Calculator-parse.cc`, `data/units.xml.in` | NG-124, NG-406. `aC` is the attocoulomb (it was a second short name of the abcoulomb: 3 aC was 30 C; abC is as before). A whole word that is a prefix and a unit is read so before it is cut at a shorter name: `micronewton` was micron × e × …. Checked by `tests/reading/unit-prefixes.cjs`. |
| `libqalculate-5.13.2-values.patch` | `data/functions.xml.in`, `libqalculate/Number.cc`, `BuiltinFunctions-number.cc`, `-calculus.cc`, `-datetime.cc`, `QalculateDateTime.cc` | NG-86 to NG-90 and what was found with them. Distributions at the ends of their range (0⁰ and 0/0, `binomdist(3, 3, 1, 1)` was 0), `cauchydist()` below 0, a negative σ refused; the functions of loans with an interest of 0, `ipmt()` and `ppmt()` paid at the beginning of a period, `coupnum()` counted by dates; `bmi()` and `geomean()` without and with units; the last day of a month (January 31 + 1 month is February 28, as EDATE of a spreadsheet) and `ymd()`; `rem()` and `mod()` of a multiple are 0, and an interval without a common digit is shown with ±, not as 0; `betainc()` and `betaincinv()` where they gave none. |
| `libqalculate-5.13.2-wide-arguments.patch` | `libqalculate/Number.cc`, `Number.h`, `BuiltinFunctions-calculus.cc`, `-special.cc`, `data/functions.xml.in` | NG-100. Special functions that had no answer, or never ended, for large arguments are calculated with Arb there: the Fresnel integrals above 6, `zeta(x, a)`, `igamma()` above 1 000, `airy()` above 500, `erfi()`, `Shi()`, `Chi()`, `betainc()` with large p or q, the cumulative `poisson()` and `binomdist()` of more than 1 000. A value of e^(10^8) and more is no longer asked of Arb: the engine ended for lack of memory (`Ei(1e12)` with 100 digits or more). |
| `libqalculate-5.13.2-notices.patch` | (the files above) | Comments only: the notice in each changed file that QCalc modified it, and when (GNU GPL). A patch taken out: its line there too. |

`values` and then `wide-arguments` are applied last, each made for the files with all the others before it: to leave one out, leave out those after it first. The other eleven of 2.2.1 and 2.2.2 (frac-sign to names, and complex-forms and factorial-gcd of 2.2.2) correct errors that libqalculate's main branch still has (commit 4146526, 2026-12-18). They do not depend on each other: any of them can be left out (then take its line out of notices). **When QCalc takes a newer release of libqalculate, drop those it has corrected.** `tests/engine/engine-fixes.cjs` checks their answers; the causes are in `handoff/integration/fix-engine-fixes-221.md`.

Why (arb): at a high precision the MPFR functions and the series of libqalculate are slow. With 200,000
digits, for example, zeta(3) and gamma(1/3) did not finish within minutes, and Si(1) gave no result
from 100,000 digits; Arb takes a fraction of a second for these. Arb returns a ball that is guaranteed
to contain the exact value. It becomes the interval of the result, so libqalculate still shows only
digits that are certain. For complex numbers, below 100 digits, and when Arb cannot reach the
precision, libqalculate calculates as before.

To make the patch again after changing the files: unpack the original files from
`third_party/libqalculate-5.13.2.tar.xz` into a folder `a/` and run
`diff -u a/libqalculate/Number.cc src/libqalculate-5.13.2/libqalculate/Number.cc` (and the same for
`Number.h`) with the paths written as `a/…` and `b/…`.

## 日本語

`fetch-sources.sh` は libqalculate 5.13.2 を `src/` に展開したあと、ここにある
`libqalculate-5.13.2-*.patch` をすべて当てます（`src/libqalculate-5.13.2` で `patch -p1`）。

| パッチ | ファイル | 変更内容 |
| --- | --- | --- |
| `libqalculate-5.13.2-arb.patch` | `libqalculate/Number.cc`、`libqalculate/Number.h` | `QALC_USE_ARB` が定義されているとき（`build-engine.sh` が定義します）、精度 100 桁以上の実数の特殊関数を Arb（FLINT 3.6.0 の一部）で計算します：zeta、gamma、digamma、erf、erfc、erfinv、airy、besselj、bessely、polylog、Ei、li、Si、Ci、Shi、Chi。 |
| `libqalculate-5.13.2-units.patch` | `data/units.xml.in` | 単位の値を 2 つ、libqalculate の main（コミット 92ecde7、2026-10-19、5.13.2 のあと）と同じにします。馬力は 745.69987158227022 W（5.13.2 は 9 が 1 つ多い 745.699987158227022）、水銀柱ミリメートルは 133.322387415 Pa（5.13.2 は 1/760 atm で、これはトル（133.322368… Pa））。この 2 つだけで、同じコミットの定数の不確かさの変更は入れていません。**92ecde7 を含む libqalculate のリリースを取り込むときに外します。** `tests/refcheck`（G13、G14）で見つかりました。 |
| `libqalculate-5.13.2-frac-sign.patch` | `libqalculate/Number.cc` | NG-24。整数を含む区間の小数部分の符号を、値に合わせます（いつも 0〜1 だった）。`abs(rem(x, 1))` や `abs(frac(x))` のグラフが 0 より下に出ていました。`mod()` は今までどおり 0〜1 です。 |
| `libqalculate-5.13.2-factorial-diff.patch` | `libqalculate/MathStructure-differentiate.cc` | NG-18。x! の微分は x!·ψ(x + 1) です。x! の所が (x + 1)! になっていました。 |
| `libqalculate-5.13.2-percent-args.patch` | `libqalculate/Function.cc` | NG-19。公式で決まっている関数に渡した % は値です。`rect_perimeter(2, 3%)` は 4.06 です。公式の中で「3% 増し」と読まれて 4.12 になっていました。`100 - 10%` = 90 は変わりません。 |
| `libqalculate-5.13.2-subtract.patch` | `data/functions.xml.in` | `subtract()` の公式の和に、数え上げの文字を書きます。引数に x があると、その x が使われていました。 |
| `libqalculate-5.13.2-compare-angle.patch` | `libqalculate/MathStructure.cc`、`-support.h`、`-eval.cc`、`-calculate.cc` | NG-27・28。大小を、使っている角度の単位で比べます（いつもラジアンだった）。度のとき `max(2, atan(2))` が 63.43… でなく 2 になり、`abs(2 - atan(2))` の厳密な形の符号が逆でした。 |
| `libqalculate-5.13.2-betainc-interval.patch` | `libqalculate/Number.cc` | NG-30。`betainc(x, a, b)` の a・b が無理数でも、指定した桁まで出ます（2〜6 桁か、答えなしだった）。 |
| `libqalculate-5.13.2-calculus-angle.patch` | `libqalculate/BuiltinFunctions-calculus.cc`、`-algebra.cc`、`MathStructure-differentiate.cc`、`-support.h`、`data/functions.xml.in` | NG-60。`integrate()`・`limit()`・`dsolve()` を、角度の単位に関係なくラジアンで計算し、asin・acos・atan の微分に単位の倍数を付けます。度のとき `integrate(1/(1+x^2), 0, 1)` が π/4 でなく 45 でした。`cauchydist()` と `atan(2±0.1)` の誤差も直ります。ラジアンのときは何も変わりません。 |
| `libqalculate-5.13.2-integrals.patch` | `libqalculate/MathStructure-integrate.cc` | NG-115・400・401。元の式に戻らない不定積分：xⁿ·aˣ の公式を、n に x が入っていても使っていました（`integrate((2x)^x)`。閉じた形はないので、答えなしにします）。`erf(x^2)` や `x^(-2)*e^(-x^2)` などの不定積分の符号が、x < 0 で逆でした。a = 1 か c = 0 の `1/(x*sqrt(ax²+bx+c))` も直ります。`tests/engine/integrals.py` が確かめます。 |
| `libqalculate-5.13.2-complex-forms.patch` | `libqalculate/BuiltinFunctions-number.cc`、`MathStructure-eval.cc`、`MathStructure-print.cc` | NG-203・407〜409。度・グラードのとき `arg(e^(2i))` が 2（ラジアン）で、そのため極形式と cis が cos(36) でなく cos(π/5) になっていました。指数の形の arctan(5) には π/180 が抜けていました。積の `arg()` は −180°〜180° に収めます。`cis` の後の角が積なら、かっこを付けます。`tests/engine/complex-forms.py` が確かめます。 |
| `libqalculate-5.13.2-factorial-gcd.patch` | `libqalculate/BuiltinFunctions-combinatorics.cc`、`BuiltinFunctions-number.cc`、`MathStructure-limit.cc` | R16、NG-410。整数でない数の `factorial()` は gamma(x + 1) です（`0.5!` は式のまま残っていました）。`gcd()`・`lcm()` は 0 を受け付けます（断っていました）。`limit()` では x! を gamma(x + 1) と同じ速さで増えるものとして扱い、xˣ よりは遅いとします（`x!/x` が 0、`gamma(x)/x^x` が ∞ になっていました）。`tests/engine/factorial-gcd.py` が確かめます。 |
| `libqalculate-5.13.2-names.patch` | `libqalculate/Calculator-parse.cc`、`data/units.xml.in` | NG-124・406。`aC` はアトクーロンです（abcoulomb の 2 つ目の略号に入っていて、3 aC が 30 C でした。abC は今までどおり）。語の全体が接頭語と単位なら、頭にある短い名前で切る前に、そう読みます（`micronewton` を micron × e × … と読んでいました）。`tests/reading/unit-prefixes.cjs` が確かめます。 |
| `libqalculate-5.13.2-values.patch` | `data/functions.xml.in`、`libqalculate/Number.cc`、`BuiltinFunctions-number.cc`、`-calculus.cc`、`-datetime.cc`、`QalculateDateTime.cc` | NG-86〜90 と、一緒に見つけたもの。分布の端の値（0⁰ や 0/0、`binomdist(3, 3, 1, 1)` は 0 だった）、0 より下の `cauchydist()`、負の σ は断る。利率 0 のローンの関数、期首払いの `ipmt()`・`ppmt()`、日付で数える `coupnum()`。`bmi()`（単位なし）と `geomean()`（単位つき）。月末（1 月 31 日の 1 か月後は 2 月 28 日。表計算の EDATE と同じ）と `ymd()`。割り切れる `rem()`・`mod()` は 0、共通の桁のない区間は 0 でなく ± で出す。答えの出なかった `betainc()`・`betaincinv()`。 |
| `libqalculate-5.13.2-wide-arguments.patch` | `libqalculate/Number.cc`、`Number.h`、`BuiltinFunctions-calculus.cc`、`-special.cc`、`data/functions.xml.in` | NG-100。大きい引数で答えが出ない、または終わらない特殊関数を、そこでは Arb で計算します：6 を超えるフレネル積分、`zeta(x, a)`、1000 を超える `igamma()`、500 を超える `airy()`、`erfi()`、`Shi()`、`Chi()`、p・q の大きい `betainc()`、1000 を超える `poisson()`・`binomdist()` の累積。e^(10^8) 以上になる値は Arb に頼みません（100 桁以上の `Ei(1e12)` で、メモリが足りずエンジンが終わっていました）。 |
| `libqalculate-5.13.2-notices.patch` | 上のファイル | コメントだけ：変えたファイルに、QCalc が変えたことと日付を書きます（GNU GPL）。パッチを外すときは、その行も外します。 |

`values`、`wide-arguments` の順に最後に当たり、それぞれ前の全部を当てたファイルに合わせてあります（どれかを外すときは、先に後ろのものを外します）。2.2.1 と 2.2.2 の残りの 11（frac-sign から names までと、2.2.2 の complex-forms・factorial-gcd）は、libqalculate の main（コミット 4146526、2026-12-18）でも直っていない誤りを直します。互いに独立で、名前の順にどれを外しても当たります（notices はその行を外してください）。**libqalculate の新しいリリースを取り込むときは、直っているものを外します。** 答えは `tests/engine/engine-fixes.cjs` が確かめます。原因と直し方は `handoff/integration/fix-engine-fixes-221.md` にあります。

理由（arb）：高い精度では、MPFR の関数や libqalculate の級数が遅いためです。たとえば 200,000 桁では zeta(3) や gamma(1/3) が数分たっても終わらず、Si(1) は 100,000 桁から結果が出ませんでした。Arb ならどれも 1 秒もかかりません。Arb は真の値を必ず含む「球（区間）」を返し、それが結果の区間になるので、libqalculate は今までどおり確かな桁だけを表示します。複素数、100 桁未満、Arb で精度が足りないときは、これまでどおり libqalculate が計算します。

ファイルを変えたあとにパッチを作り直すには、`third_party/libqalculate-5.13.2.tar.xz` から元のファイルを `a/` に展開し、`diff -u` で `src/libqalculate-5.13.2/libqalculate/Number.cc`（と `Number.h`）と比べます（パスは `a/…` と `b/…` の形にします）。
