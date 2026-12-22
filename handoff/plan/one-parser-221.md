# 式の読み方を 1 つの構文木にする（根本の直し、2.2.1）

- オーナーの依頼：12-23 03:00「根本的なバグの解決をお願いします」（D-133）。書いた人：レビュー担当。基点：束 gg（a5f52aaf）。
- この計画が、これからの「式の読み方」の直しの元になる。正規表現の書き換えは、もう足さない。

## 1. 大もとの原因

12-21〜23 に見つかった重い不具合（高）の記録 39 件を分けると、次のとおり。

| 種類 | 件数 | 例 |
|---|---|---|
| A. 式の読み方 | 26 | `2²3²!` = 36、`2\|\|-3\|-5\|` = 1、`integrate(2x; x)` = −∞、`(7)rem 5` = 35 rem、`min(0.5, 2)!` |
| B. 道具の欄・一覧・座標 | 8 | `1,000`、`-1,000 300 400`、0 桁の面積 0 |
| C. エンジン（libqalculate）の中の誤り | 5 | `diff(x!, x)`、`normdist(2, 2%, 2)`、度の `max(2, atan(2))`・`\|2 − atan(2)\|`、グラフの `\|(x − 8) rem 1\|` |

A の原因は 1 つ：**式を木にせず、文字のまま何度も書き換えている。**

1. 打った文字は、readSymbols → engineForm（この中の readForms だけで 13 の書き換え、日付、「% of」、gammas、readCalls…）→ 出口（0030）でもう一度 → エンジンが自分の決まりで読み直す、という順に通る。どの段も、前後の文字だけを見て「どこまでが 1 つの値か」を決め直している。
2. 段どうしの組み合わせで、新しい誤りが出る。片方を直すと、もう片方が変わる（この晩だけで `50%!` = 0、`1 234.5!` = 234.5!、「∏(」が終わらない、が直しの途中で見つかった）。
3. 読み手が 5 つある：計算、数式の表示（mathview.js）、教科書ふうの入力（mltex.js）、道具の f(x)（it.js の fxParse）、Giac に渡す式。同じ式を別々に読む。
4. エンジンに渡す文字に、かっこや × が足りない。知らない並びを、エンジンが単位・接頭語・「または」と推し量り、知らせなしに計算する。

## 2. 直し方

**読むのは 1 回、1 か所。** `core/src/tree.ts` が、打った文字を 1 つの構文木にする。あとは全部、木から作る。

```
打った文字 ─ tree.ts（parse）→ 構文木 ─┬ write.ts → エンジンへの文字（かっこと × を全部書く）→ 計算・グラフ・値の表・定義
                                        ├ → Giac への文字
                                        ├ → 数式の表示（TeX）と「読み方」の 1 行
                                        ├ → 道具の f(x)
                                        └ → 知らせ（1 文字を単位と読んだ、読み方が 2 つある、変数の順）
教科書ふうの入力 ─────→ 構文木（文字に戻さない）
```

木の節（案。S1 で決める）：

```ts
type At = { readonly a: number; readonly b: number };            // 打った文字の場所（誤りの印、表示に使う）
type Node = At & (
  | { k: 'num'; text: string }                                    // 打ったままの文字。Number にしない（20 万桁）
  | { k: 'name'; name: string; as: 'const' | 'var' | 'unknown' | 'unit' | 'own' }
  | { k: 'ref' | 'ans' | 'text' | 'date'; text: string }
  | { k: 'call'; name: string; args: Node[]; bare: boolean }      // sin x（かっこなし）も、√ も
  | { k: 'pow'; base: Node; exp: Node }                           // sin²(x) は pow(call)
  | { k: 'mul'; how: '×' | 'tight' | 'space'; x: Node[] }         // 書かない掛け算は、強さが違うので分ける
  | { k: 'div' | 'mod' | 'rem' | 'compare' | 'logic'; op: string; l: Node; r: Node }
  | { k: 'add'; x: { sign: '+' | '−'; pct: boolean; v: Node }[] } // 100 + 10% − 10%
  | { k: 'neg' | 'post'; op: string; x: Node }                    // −x、x!、x‼、x%、x°
  | { k: 'abs' | 'norm' | 'group' | 'matrix' | 'interval'; x: Node[] }
  | { k: 'to' | 'where' | 'define'; x: Node; by: Node[] | string }
  | { k: 'other' })                                               // まだ読めない形：式の全体を今の道で読む
```

守ること：

- **決まりは tests/reading/decided.cjs と説明書。** 新しい決まりは作らない。今と答えが変わる形は、理由を書き、片方が誤りだと示せるものだけ。
- 文字を 1 回だけ左から読む。時間は長さに比例する。入れ子は 1,000 段まで（超えたら、理由を出して断る）。
- 数は打った文字のまま渡す。Number・小数にしない。`tests/phase4/precision.sh` と 20 万桁の試験で、前の版と比べる。
- write.ts は、かっこ・×・関数の「(」・未知の数の「\\」を全部書く。エンジンに推し量らせない。
- 読めない形（other）は、今の道に渡す。どの形が other かを数えて一覧にし、減らしていく。

## 3. 段階と担当

| 段 | 内容 | 担当 | 枝 | 合格の条件 |
|---|---|---|---|---|
| S1 | tree.ts と write.ts（計算の式）。初めは試験からだけ呼ぶ（画面は変えない） | QCalc実装 | refactor/one-parser-221 | decided の全部、関数 493 の全部の形、式の木 30 万式で、知らせのない誤り 0。長い並びも比例の時間 |
| G | 前の道と新しい道を並べて比べる試験（tests/reading/tree-shadow.cjs） | QCalc実装4 | test/tree-shadow-221 | 800 の問題、説明書とアプリの中の例の全部（10 言語）、typed-before の 45 万式、式の木。答えの違いは全部に理由が付く |
| S2 | 出口（0030）の 1 か所で、計算・グラフ・値の表・定義・set_ans を新しい道にする | QCalc実装 | 同じ | 全体試験、test-upgrade221、20 万桁 |
| S3 | 数式の表示と教科書ふうの入力を、同じ木から作る | QCalc実装2 | refactor/one-parser-draw-221 | 表示 → 読み戻し 60 万式で違い 0 |
| S4 | Giac への文字、道具の f(x)、変数と 1 文字の知らせを、同じ木から作る | QCalc実装3 | refactor/one-parser-giac-221 | tests/cas-text、calculus-sweep、letternotice |
| S5 | 古い書き換え（symbols.ts の読み方の所、forms.ts、vars.ts の文字の置き換え）を消し、tree.ts の外で式を正規表現で読むコードを ratchet で 0 にする | QCalc実装 | 同じ | 全部の試験 |

- 移すだけのコミットと、動きを変えるコミットを分ける。S2 の切り替えは定数 1 つ（`READ = 'tree' | 'old'`）で戻せるようにする。
- **判定**：S1・G・S2 が合格したら 2.2.1 に入れる。間に合わなければ、2.2.1 は今の道（束 gg までの直し）で出し、次の版の最初に入れる。いつ判定するかはオーナーに聞く。

## 4. ほかの 2 種類

- **B（道具の欄）**：数の欄の読み方は 2.2.1 で 1 か所にまとめた（readCell・readNum、readers-say-221.cjs が見張る）。残りは QCalc実装5 の、でたらめな操作の試験で探す。
- **C（エンジンの中の誤り）**：画面で避けると、また別の入口で出る。根本の直しは libqalculate へのパッチ。**案と試験だけを spike/engine-fixes-221 に作り（QCalc実装3）、製品に入れるかはオーナーが決める**（AGENTS.md）。対象：NG-18 `diff(x!, x)`、NG-19 引数の %、NG-24 グラフの `|… rem …|`、NG-27・28 度のときの大小と符号、NG-30 betainc の桁、`subtract()` の微分。

## 5. 今から変えること

- 読み方の不具合は、見つけたら decided.cjs か tree-known.json に行を足す。正規表現の直しは足さず、木で直す。今すでに直している枝（fix/bars-end-221、fix/calls-linear-221）だけは仕上げる。
- fix/forms-everywhere-221（NG-23・29・31）は作らない。S1・S2 で直る。
