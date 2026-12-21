# refactor/k2-ask-commit：段 1（K2）エンジンへの頼み方を 2 つに分ける

- 担当：QCalc実装2。
- 頼み：レビュー担当の 12-21 14:37【２】。段 1 は K2 で、ask・commit、isAutoSafe、effects を 0 にする。エンジンの側は QCalc実装。
- 案：plan/refactor-prevention-221 の handoff/plan/refactor-prevention-221.md §3「K2」。
- 基点：refactor/guards-221 の 9b0d99be（段 0）。
- 移すだけのコミットと動きを変えるコミットを分けた。

## コミット

| コミット | 種類 | すること |
|---|---|---|
| fdf2a91a | 試験 | tests/refactor/k2-ask-commit.cjs（5 件、CI の段に足した）と、core の r3 の isAutoSafe。9b0d99be では 6 件とも落ちる |
| 1d730eb1 | 移すだけ | 0030 に Bridge.ask と Bridge.commit（関数 engineCommit）を足した。状態を変えてよい頼み 5 つを Bridge.commit に移した。どれもエンジンに送る中身は同じ |
| 120e6450 | 動きを変える | Giac の答えの確かめ 8 つと積分の形 2 つを Bridge.ask にした（前は preview: false）。QalcCore.engine.isAutoSafe を、自動で計算するものの判定の 1 か所にした |
| 0de09360 | 移すだけ | 0400 の answerNumber と tableAnswer で同じだった頼みを、1 つの関数 lineDecimal にした |
| 66e30f80 | 見張り | effects の上限を 0 にした。engineCommit の外で、preview が true の字でないもの、store が false の字でないものを数える。engine は Bridge.ask と Bridge.commit も数える。ratchet-guard は 31 件 |

## 仕組み

- **Bridge.ask(cmd, p)**：何も変えない。p に何が書いてあっても、preview: true と store: false で送る。
  - 使う所：道具、先出し、グラフ、計算し直し、統計、Giac の答えの確かめ。
- **Bridge.commit(cmd, p, keep)**：状態を変えてよい（定義、ans）。
  - preview: false で送る。ans として残すかどうか（store）は、3 つめの引数 keep だけで決める（頼みの中身からは取らない）。
  - 使う所：
    - ＝ の部分：Giac を使うときの engineNow と、Giac の答えを残す back の計算
    - 履歴の行を直したとき：recalcLine
    - 履歴をエンジンに戻すとき：engineAsHistory
    - 定義の画面：defineAgain
  - preview: false や store: true を送るのは、関数 engineCommit の中だけ。
- **QalcCore.engine.isAutoSafe(text)**：＝ を押さずに、それだけで計算してよいか（changesSomething の反対）。使う所は次のとおり。
  - #n の計算し直し（refineRefs）。前は definitionLength だったので、式の中の := と `2save(…)` が計算し直されていた。
  - 計算メモと履歴の値（valueNumber、lineDecimal）。
  - グラフの欄と範囲（0030 の Bridge.send の確かめ、0180、0290）。
- **見張り**
  - effects 0：engineCommit の外で preview・store を書くと、CI が止まる。
  - engine 93（段 1 の前と同じ）：Bridge.ask と Bridge.commit も、askEngine の外の頼みとして数える。道具を Bridge.send から Bridge.ask に変えただけでは、数は下がらない。

## 動きの違い（120e6450）

- Giac の答えの確かめ（casSame、casNum、casClose、casCheck、casBoolNum、casTry）と積分の形（fixIntegral）は、今まで preview: false だった。
  - 確かめる式に定義があれば、実行される作りだった。preview にすると、定義があれば計算せずに deferred を返す。そのときは「確かめられない」の扱いになる。
  - 定義のない式では、エンジンの計算は同じ。エンジンの cmd_calc では、preview は「定義なら計算しない」という確かめを足すだけ。
  - 画面からは、定義を含む式は Giac に渡らない（toGiac が `:=` と引用符を断る）。なので、見える違いは見つかっていない（守りを足しただけ）。
- refineRefs は、`a + (b := 2)` や `2save(…)` を含む行を計算し直さなくなった。その行の #n は、行の桁を ± 付きで使う（CW-4 の定義の行と同じ扱い）。

## 試験（移す前後で同じに通ること）

| 試験 | 9b0d99be（段 0） | 段 1 の各コミット |
|---|---|---|
| tests/refactor/k2-ask-commit.cjs | 5/5 落ち | 1d730eb1 で 1/5、120e6450 から 5/5 |
| core の試験（npm test） | isAutoSafe が落ちる | 132/132 |
| refine-221、memory-keys-221、graph-review8、history-review-220、csv-hist-review7、input-review-220、review7-stats-input | 全部通る | 全部通る（数は同じ：5、8、10、40、17、18、27） |
| ratchet | effects 14、engine 93 | effects 0、engine 93 |
| ratchet-guard | 29/29 | 31/31 |
| CI の check の全段（手元、/tmp/runci.py、66e30f80） | — | 48 段すべて exit 0 |
| I1〜I4（tests/ci/invariants.sh） | exit 0（知られた 7 件だけが落ちる） | exit 0。I1 13/16、I2 4/4、I3 3/4、I4 3/6 で、段 0 と同じ（知られた 7 件だけが落ちる） |
| Giac の画面の試験（test-cascheck210、test-casverify210、DEV_GIAC あり） | 8/8、12/12 | 8/8、12/12（CC04 は、確かめがエンジンに頼む値を読む試験。preview にしても同じに通る） |

## 残り

- M+ は、もとから Bridge.send で preview: true（2.2.1 の memAdd）。isAutoSafe の前の確かめは足していない。定義なら、エンジンが deferred を返す（I1-08 が通る）。
- 道具の欄（askEngine）は、もとから preview。isAutoSafe は通していない。
- エンジンの側（plot・plot3d・set_ans）は QCalc実装 の段 1E。I1-E2〜E4 は知られた場合のまま。
- 計画にある「plot・plot3d も engine の数に入れる」はしていない。plot・plot3d は全部 0030 の Bridge.send の確かめを通るので、数えても守りは増えない。必要なら段 3 の後に足す。
