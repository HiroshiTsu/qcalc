# QCalc 2.2.0 公開前の独立コードレビュー

2026年12月20日　｜　[対象 integration/2.2.0 の ea55cf53](https://github.com/HiroshiTsu/qcalc/tree/ea55cf53)　｜　[公開版 release/2.1.1 の 99d4fe82 からの差分](https://github.com/HiroshiTsu/qcalc/compare/99d4fe82...ea55cf53)

**判定は「直してから出す」。** 短い集合式のプレビューでループが終了せず、設定や履歴の復元後に起動処理が止まる。今回の記号変換では関数名が書き換わる。10進移行後の道具には、正しく表示した数と判定が食い違う例がある。

| 重要度 | 件数 | 番号 |
|---|---:|---|
| CRITICAL | 1 | QRF-31 |
| HIGH | 9 | QRF-32〜40 |
| MEDIUM | 10 | QRF-41〜50 |
| LOW | 1 | QRF-51 |

「継続」は公開版にも同じ原因があるもの。「差が表面化」は、2.2.0で一部の値が直っても別の欄に旧計算が残り、同じ画面で矛盾したもの。行番号とリンクはすべて対象コミットを指す。以下の「試験案」は修正後に通す条件。

## CRITICAL

### QRF-31　集合の範囲展開が終了せず、プレビューを止める〔継続〕

[app/assets/it.js L170–174](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/app/assets/it.js#L170-L174)、[app/assets/it.js L180–185](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/app/assets/it.js#L180-L185)、[page/app/0090-elements-2.js L312–315](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0090-elements-2.js#L312-L315)、[page/app/0480-tools-1.js L423–440](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0480-tools-1.js#L423-L440)

- **再現**　`0 ∈ {9007199254740992..9007199254740992}` → 同じ要素を追加し続ける。両版とも隔離したVMで30 ms後に外部から停止した。両端を1小さくすると「偽」で完了。端末で直接試さないこと。
- **原因**　両端の差は0で上限検査を通る。`2 ** 53 + 1 === 2 ** 53` となる精度のため `x += 1` が進まず、終了条件は常に真。`mkSet` の件数検査は展開後で、JavaScriptの同期処理にはC++の監視が届かない。
- **修正**　整数の端点と差を `BigInt` で扱い、両端込みの件数を先に決め、その回数だけ生成する。省略記号のループも進行と総件数を保証する。
- **試験案**　外部で時間を制限した別プロセスで上記を「偽」、負の端点と降順、2,000件を成功、2,001件を上限エラーとして検証する。

## HIGH

### QRF-32　関数名の末尾の大文字 Γ が gamma に変わる〔2.2.0〕

[core/src/symbols.ts L593–603](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L593-L603)、[core/src/symbols.ts L611–619](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L611-L619)、[page/app/0090-elements-2.js L20–23](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0090-elements-2.js#L20-L23)、[page/app/0380-user-definitions.js L205–206](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0380-user-definitions.js#L205-L206)

- **再現**　`a_Γ(x) := x + 1` → 送信式は `a_gamma(x) := x + 1`。呼び出し `a_Γ(2)` も `a_gamma(2)` になる。定義画面の名前欄は `a_Γ` のまま。公開版は式でも元の名前を保つ。
- **原因**　大文字 Γ の関数変換は直後の開きかっこだけを見る。小文字用の名前保護を通る前に置換され、定義済みの名前を渡しても防げない。`ε_0` の修正とは別の置換箇所。
- **修正**　識別子全体を読んで、単独の `Γ` が関数として使われた場合に限り置換する。定義の左辺と利用者の名前は保持する。
- **試験案**　`a_Γ` と `a_gamma` に別の式を定義し、定義画面・`:=`・呼び出しで混同しないこと、`Γ(5)` は `gamma(5)` になることを確認する。

### QRF-33　表示桁数で履歴の計算値が変わる〔継続〕

[page/app/0440-everyday-calculations.js L419–426](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L419-L426)、[page/app/0440-everyday-calculations.js L633–645](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L633-L645)、[page/app/0445-everyday-calculations-2.js L111–113](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L111-L113)、[page/app/0510-result-actions.js L53–89](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0510-result-actions.js#L53-L89)、[page/app/0120-giac-3.js L280–296](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0120-giac-3.js#L280-L296)、[page/app/0550-export.js L26–30](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0550-export.js#L26-L30)、[page/app/0550-export.js L119–131](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0550-export.js#L119-L131)、[page/app/0550-export.js L327–334](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0550-export.js#L327-L334)、[core/src/codec.ts L30–41](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/codec.ts#L30-L41)

- **再現**　割合でA=1、B=3を「履歴に残す」。`#1 × 300` は小数0桁なら `(33 %) × 300`、3桁なら `(33.333 %) × 300` に展開される。CSV保存はどちらも成功し、空の履歴に読み戻しても同じ差が残った。損益でも買値100、売値100.25、1株、手数料なしで `+0円` を残すと `#1 × 4` は `(0) × 4` になる。
- **原因**　道具が丸め前の `row.exact` を渡さない。割合は `input` なし、損益は `input: "0"` で、いずれも `approx: false`。保存時の往復検査はこの時点ですでに失われた値を検出できない。
- **修正**　割合は元の比の分子・分母と百分率の表示規則、損益は正確な10進値を保持する。表示だけを丸めた印を付け、CSVの保存・復元時にも比とパーセントの倍率を照合する。
- **試験案**　0桁・3桁で保存直後、再起動後、CSV復元後の順に再計算し、割合の例は常に100、損益の例は常に1になることを確認する。

### QRF-34　維持率が19.90 %でも20 %の「ライン上」と判定する〔差が表面化〕

[page/app/0440-everyday-calculations.js L36–38](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L36-L38)、[page/app/0445-everyday-calculations-2.js L266–288](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L266-L288)、[page/app/0445-everyday-calculations-2.js L291–314](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L291-L314)

- **再現**　保証金 `10000000000000200`、諸経費 `10000000000000001`、建値と現在値は1,000、買い1株、ライン20 %、他は空欄。公開版の表示は20.00 %。対象版では差額199を正しく19.90 %と表示しながら、「ライン上（20 %）：損失が出ると追証」と表示する。保証金 `19.999999999999999`、建値と現在値100、諸経費なしでも境界を誤る。
- **原因**　判定用の `vsLine` と `roomSign` は `Number` にした値を10進に戻して比較する。表示用の `mD` と `lineD` は入力文字列から直接作るため、両者が別の値になる。
- **修正**　`decCmp(mD, lineD)` と `decCmp(baseD, lineD)` を判定に使い、評価損益の符号と追証株価の分岐も同じ値から決める。
- **試験案**　上例の諸経費を1ずつ変え、差額199・200・201で下・同値・上となることを、表示率と追証株価の説明まで照合する。

### QRF-35　目標平均に届かない買い増し株数と上限価格を示す〔継続〕

[page/app/0445-everyday-calculations-2.js L183–209](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L183-L209)、[page/app/0445-everyday-calculations-2.js L215–231](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L215-L231)

- **再現**　保有100株、平均 `1200.00000000000001`、目標1,000、買値900、100株単位 → 200株と表示。200株追加後の取得総額は `300000.000000000001` で、目標の300,000を超える。必要なのは300株。追加を100株に固定した逆算も、上限表示が799.99であるべきところ800になる。
- **原因**　`boxAmount` で平均が1,200に丸められた後に `decOf` と整数の切り上げを適用する。表示する計算式には元の平均が残る。
- **修正**　目標との比較、切り上げる分数、価格の上限をすべて `boxDec` から求める。単元数の積も整数のまま扱う。
- **試験案**　平均を1,200ちょうどとその直前・直後に変える。提案株数は目標を満たし、1単元減らすと届かないことを整数の交差積で検証する。

### QRF-36　数値への ¬ が論理演算に回り、比較式も誤った処理に入る〔継続・D-059〕

[page/app/0090-elements-2.js L312–315](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0090-elements-2.js#L312-L315)、[page/app/0100-giac-1.js L997–1001](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0100-giac-1.js#L997-L1001)、[page/app/0480-tools-1.js L423–435](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0480-tools-1.js#L423-L435)、[app/assets/it.js L826–842](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/app/assets/it.js#L826-L842)、[core/src/symbols.ts L506–519](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L506-L519)

- **再現**　通常の電卓で `¬(1)` → `0（偽）`、`¬(10)` → `01`。D-059の数値のビット反転ならそれぞれ −2、−11。`¬(π>2)` は「読めない文字：>」になる。`¬(1>2)` は通常計算の `!(1>2)` に進む。
- **原因**　正規化の前に `itKindOf` が0・1だけの式や文字を含む式を論理の道具へ送る。そこでは1は真、10は2ビットの列として扱う。コアの `notsOf` が区別しても呼ばれない。
- **修正**　電卓ではオペランドを分類してから処理先を決める。数値と算術の比較は通常計算へ、命題変数の式は論理の道具へ渡す。明示的に開いた論理の道具ではビット列を維持する。
- **試験案**　`¬0`、`¬1`、`¬(10)`、`¬5`、`¬(π>2)`、`¬(1>2)`、`¬p`、`1∧0` でプレビューと確定の経路・答えが一致すること。

### QRF-37　異なる整数と小数を同じ集合要素と判定する〔継続〕

[app/assets/it.js L133–144](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/app/assets/it.js#L133-L144)、[app/assets/it.js L435–438](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/app/assets/it.js#L435-L438)、[page/app/0480-tools-1.js L423–435](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0480-tools-1.js#L423-L435)

- **再現**　`9007199254740993 ∈ {9007199254740992}` → 「真（正しい）」。`1 ∈ {1.0000000000000001}` も「真」。いずれも期待値は偽。
- **原因**　`elemOf` で文字列を `Number` にしてから同一性判定用のキーを作る。`Map` に届いた時点で別の数が同じキーになっている。範囲生成を直すだけでは残る。
- **修正**　正規化した10進の仮数・指数からキーを作り、比較と表示でも元の精度を保つ。
- **試験案**　上例と `∉` の反対結果、集合の要素数、`1` と `1.0`、`−0` と `0` が同じ要素になることを確認する。

### QRF-38　壊れた設定を復元すると初期化が毎回止まる〔継続〕

[page/app/0040-settings.js L121–122](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0040-settings.js#L121-L122)、[page/app/0570-back-pause.js L41](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L41)、[page/app/0570-back-pause.js L232–268](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L232-L268)、[page/app/0570-back-pause.js L281–289](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L281-L289)、[page/app/0570-back-pause.js L559–562](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L559-L562)、[page/app/0570-back-pause.js L578–579](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L578-L579)、[page/app/0580-boot.js L247–268](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0580-boot.js#L247-L268)

- **再現**　`{"format":"qcalc-backup","version":1,"keys":{"qalc.touched":{}}}` → `backupCheck` が設定として受理。同じ値を保存した状態で開始すると `TypeError: object is not iterable` で初期化が止まる。
- **原因**　復元対象のキーだが、型検査がなく `backupValue` の末尾でそのまま通す。起動時に `new Set({})` を実行する位置は `boot()` の段階別の例外処理より前。
- **修正**　復元前と起動時に同じ検査を行う。設定名の文字列配列だけ受け取り、すでに壊れた端末ではこのキーを初期化してほかの設定を保つ。
- **試験案**　`{}`、`42`、文字列、混在配列、正常な配列で、復元後の再読込と2度目の起動が `startEngine` まで進むこと。

### QRF-39　履歴行の番号で起動が止まるか、同じ番号を発行し続ける〔継続〕

[core/src/history.ts L75–85](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/history.ts#L75-L85)、[page/app/0070-history.js L45–63](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0070-history.js#L45-L63)、[page/app/0120-giac-3.js L250–253](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0120-giac-3.js#L250-L253)、[page/app/0570-back-pause.js L234–241](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L234-L241)、[page/app/0550-export.js L314–315](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0550-export.js#L314-L315)

- **再現**　`qalc.history` が `[{"tool":"sets","tin":"","result":"1","n":{"toString":0}}]` のバックアップは検査を通る。保存状態からの開始で `Number(h.n)` が `TypeError: Cannot convert object to primitive value` を投げる。通常行 `{"expr":"1","result":"1","n":9007199254740992}` も通り、次の2行を追加すると3行すべて同じ番号になり、`#9007199254740992` は「行はありません」。
- **原因**　道具の行は番号検査より先に成功を返す。通常行も `Number.isInteger` だけで、連番用の安全域と参照・CSVの9桁制限を確かめない。`qalc.histno` の検査だけでは行自身の番号を防げない。
- **修正**　行種別による分岐の前に、番号の型・許容範囲・重複を検査する。復元前に整合しない履歴を検出し、保存済みデータの修復では参照関係を保つ。採番上限に達した場合も重複を許さない。
- **試験案**　道具行と通常行に不正型、重複、9桁の上端、10桁、`2^53` を与え、起動、新規2行の採番、`#n`、CSV再読込を確認する。

### QRF-40　定義の再保存で時間切れ・ファイル保存失敗を成功扱いする〔継続〕

[bridge/qalc-engine.cc L101–107](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L101-L107)、[bridge/qalc-engine.cc L1917–1919](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L1917-L1919)、[bridge/qalc-engine.cc L2129–2136](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L2129-L2136)、[app/src/io/github/hiroshitsu/qcalc/Engine.java L183–187](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/app/src/io/github/hiroshitsu/qcalc/Engine.java#L183-L187)、[page/app/0380-user-definitions.js L44–62](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0380-user-definitions.js#L44-L62)、[page/app/0380-user-definitions.js L111–117](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0380-user-definitions.js#L111-L117)、[page/app/0380-user-definitions.js L194–198](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0380-user-definitions.js#L194-L198)、[page/app/0570-back-pause.js L553–556](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0570-back-pause.js#L553-L556)

- **再現**　再定義の `defineAgain` に実装と同じ形式の応答を与えた。一時関数で `ok=true, timeout=true, restart=true, result=""` → 成功を示す空文字を返し、`tempFuncs` に追加。永続定義で `ok=true, saved=false` → 同じく空文字。復元時の失敗件数が増えず、改名時は旧名削除へ進む条件が成立する。
- **原因**　通常の保存画面は `saved` を確認する。再定義は `ok` とエラーメッセージだけを見ており、`calc` の時間切れが `ok=true` で届く仕様にも対応していない。
- **修正**　時間切れ・再起動要求・永続化失敗を明示的に扱う。成功確認まで一時関数を登録せず旧名を削除しない。削除側の結果も確認し、部分的な成功は利用者に伝える。
- **試験案**　時間切れ、保存失敗、削除失敗、正常応答を別々に返し、失敗時に旧名の削除要求が出ないこと、一覧と復元件数、再起動後の定義を確認する。

## MEDIUM

### QRF-41　一時定義は2万文字制限を通らず通常計算へ進む〔2.2.0のSAN-01で未対応〕

[page/app/0100-giac-1.js L998–1003](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0100-giac-1.js#L998-L1003)、[page/app/0100-giac-1.js L1035–1061](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0100-giac-1.js#L1035-L1061)、[page/app/0380-user-definitions.js L51–53](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0380-user-definitions.js#L51-L53)、[bridge/qalc-engine.cc L116–118](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L116-L118)、[bridge/qalc-engine.cc L449](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L449)、[bridge/qalc-engine.cc L1084–1092](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L1084-L1092)、[bridge/qalc-engine.cc L1248–1264](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L1248-L1264)、[bridge/qalc-engine.cc L1865–1876](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L1865-L1876)、[bridge/qalc-engine.cc L2093–2115](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/bridge/qalc-engine.cc#L2093-L2115)

- **再現**　右辺を `"x+"` 1万回と末尾の `"1"` で20,001文字とする。`myf(x) := ` に続けて確定すると、20,011文字の `calc` 要求が出る。抽出したC++の条件では同じ右辺は `MAX_DEF_INPUT` 超過、式全体は深さ検査を通過、`calc` は監視対象となった。
- **原因**　明示的な `define_func` と `define_var` の長さ検査は `cmd_define` の中だけにある。`:=` と一時定義の `save(...)` は `cmd_calc` に入る。時間監視は有効だが、長さによる即時拒否はない。ネイティブでの保存成功・停止は未確認。
- **修正**　一時定義にも右辺の文字数検査を適用し、ページとブリッジで統一する。20万桁を扱う一般の数式にはこの制限を広げない。
- **試験案**　`define_func`、`define_var`、`:=`、`save(...)` それぞれで19,999・20,000・20,001文字を試す。多バイト文字、履歴展開後に超える式、通常の20万桁の計算を含める。

### QRF-42　割合の入力で有効な20万桁を拒否し、小さい非ゼロをゼロにする〔継続〕

[core/src/numbers.ts L201–207](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/numbers.ts#L201-L207)、[page/app/0440-everyday-calculations.js L36–44](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L36-L44)、[page/app/0440-everyday-calculations.js L633–643](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L633-L643)

- **再現**　AとBの両方に9を20万個並べた同じ数を入力 → 「A は数にしてください」。両方を `0.` の後に0を324個と末尾1を置いた数にすると「B は 0 以外にしてください」。`readAmount` は両方とも `kind: "num"` で受理する。結果はどちらも100 %になるはず。
- **原因**　10進の商を計算する前に `Number(r.dec)` を通して有限性とゼロを判定する。前者は無限大、後者は0に変わる。
- **修正**　入力検査は `readAmount` の種別、分母のゼロ検査は10進の仮数で行う。同じ読取結果を計算にも使う。
- **試験案**　同じ数の比で309桁、20万桁、非常に小さい数を100 %とし、分母が真の0のときだけゼロのエラーにする。20万1桁の有効数字の拒否も維持する。

### QRF-43　株数と損失額が1株分ずれる〔差が表面化〕

[page/app/0445-everyday-calculations-2.js L20](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L20)、[page/app/0445-everyday-calculations-2.js L347–360](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L347-L360)

- **再現**　資金 `9007199254740993`、許容損失100 %、エントリー1、損切り0、単元1 → 株数は `9,007,199,254,740,992`、損失額と建てる額はどちらも `9,007,199,254,740,993円`。公開版では3行とも末尾992だった。
- **原因**　切り捨て後の正確な `shD` を損失と建てる額に使う一方、株数表示だけは `Number(decExpr(shD))` を経由する。単元の安全整数検査は計算後の株数には及ばない。
- **修正**　株数は整数文字列のまま桁区切りを付ける。ゼロと資金超過の比較にも `shD` と `posD` を使う。
- **試験案**　`2^53−1`、`2^53`、`2^53+1` と、単元が100の場合に、株数と1株あたりの損失の積が損失額に一致すること。

### QRF-44　税額が20円なのに「損失のため 0」と表示し、別の税率にも分割計算を適用する〔差が表面化・一部継続〕

[page/app/0445-everyday-calculations-2.js L83–104](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L83-L104)、[page/app/0445-everyday-calculations-2.js L111–115](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0445-everyday-calculations-2.js#L111-L115)

- **再現**　課税、買値 `10000000000000000`、売値 `10000000000000001`、100株、手数料なし、税率20.315 % → 損益+100円、税20円だが、税の説明は「損失のため 0」、式は空。別の例で買値1、売値20、1株、税率 `20.315000000000001` % → 20.315 %専用の分割計算で2円。入力率をそのまま使う一般式では `floor(19 × 0.20315000000000001) = 3`。
- **原因**　額は `plD` で計算し、説明と式は `Number` の `pl` で分岐する。特別な税率の選択も `Math.abs(rate - 20.315) < 1e-9` としており、別の入力を同一視する。後者は公開版でも再現する。
- **修正**　損益の符号は `plD.m`、特別な税率は入力の10進値と20.315の厳密な比較で決める。同じ判定を額・式・説明に使う。
- **試験案**　利益・ゼロ・損失と、20.315の直前・同値・直後を組み合わせ、計算式と表示額、説明を照合する。

### QRF-45　価格差が1円ある単価を「同じ」と判定する〔継続〕

[page/app/0440-everyday-calculations.js L666–669](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L666-L669)、[page/app/0440-everyday-calculations.js L698–723](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0440-everyday-calculations.js#L698-L723)

- **再現**　Aは `1000000000001` 円で1個、Bは `1000000000000` 円で1個 → 「同じ」。単価欄には1円の差が表示される。「B が安い」が正しい。
- **原因**　説明では丸め前の値で比較するとしているが、`better` は `Number` の商を使い、大きい方の `10⁻¹²` までの差を同一とする。引き継ぎ記録で据え置かれた比較処理に具体的な誤判定がある。
- **修正**　共通の単位に換算した量と価格を10進で保持し、`価格A × 量B` と `価格B × 量A` を比べる。差額も同じ値から生成する。
- **試験案**　上例、AとBの交換、`100/3` と `200/6` の同値、表示上だけ同じになる単価を試す。

### QRF-46　記号変換で指数表記や小数の途中にかっこを挿入する〔2.2.0〕

[core/src/symbols.ts L451–465](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L451-L465)、[core/src/symbols.ts L526–555](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L526-L555)、[core/src/symbols.ts L609–614](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L609-L614)、[page/app/0090-elements-2.js L20–23](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0090-elements-2.js#L20-L23)

- **再現**　確定時の送信式が `∜1E4` → `root(1, 4)E4`、`log₂ 1E3` → `log(1, 2)E3`、`1E3 nCr 2` → `1Ecomb(3, 2)`、`5 nCr 2.5` → `comb(5, 2).5` になる。対照の `∜(1E4)` は `root((1E4), 4)` で数が分割されない。
- **原因**　`RUN_NUM` は数字とピリオドで止まり、指数を読まない。`nCr` と `nPr` の正規表現は整数の前後が数値の途中かどうかを検査し切れていない。
- **修正**　符号付き指数まで含む1つの数を共通処理で読み、両端の境界を確認してから置換する。対応外の書式は部分変換せず、入力を直すように知らせる。
- **試験案**　`∜1E4` と `∜(1E4)` の結果を10で一致させる。対数には正負の指数、組合せ・順列には整数、小数、指数付き数を入れ、数の一部だけを取り込まないこと。

### QRF-47　計算に使う読み方と画面の説明が逆になる〔2.2.0〕

[page/app/0050-number-format.js L96–113](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0050-number-format.js#L96-L113)、[page/app/0090-elements-2.js L20–23](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0090-elements-2.js#L20-L23)、[page/app/0100-giac-1.js L903–905](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0100-giac-1.js#L903-L905)、[page/app/0100-giac-1.js L923–936](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0100-giac-1.js#L923-L936)、[core/src/symbols.ts L494](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L494)、[core/src/symbols.ts L602–603](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L602-L603)、[core/src/symbols.ts L716–732](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L716-L732)

- **再現**　小数点カンマ設定で `β(1,5)` は `\β(1.5)`（1引数の文字×かっこ）に変換されるが、説明は「β(1;5) は beta(1;5) として計算しました」。`ψ(1,5)` は `digamma(1.5)` なのに文字×かっこと説明する。`¬(1≦2)` でも送信式は `!(1≤2)` だが説明は「ビットの反転」。
- **原因**　計算は小数点と比較記号を正規化してから判定する。`symbolNote` は生の表示文字列から引数区切りと演算子を再判定する。
- **修正**　計算と説明で同じ正規化・引数判定結果を共有する。元の表記を説明に使う場合は対応する位置だけを元の文字列に戻す。
- **試験案**　カンマ設定の `β(1,5)` と `β(1;5)`、`ψ(1,5)`、`¬(1≦2)` と `¬(1≤2)` で、変換式と説明の組を照合する。

### QRF-48　記号ページの小数点キーは「,」と表示して「.」を入れる〔2.2.0〕

[page/app/0080-elements-1.js L330–359](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0080-elements-1.js#L330-L359)、[page/app/0080-elements-1.js L424–442](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0080-elements-1.js#L424-L442)、[page/app/0050-number-format.js L152–158](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0050-number-format.js#L152-L158)、[core/src/symbols.ts L927–933](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L927-L933)

- **再現**　小数点カンマ設定、記号の数のページで `1` → 表示が「,」のキー → `5` と操作。欄は `1.5` になり、アプリ自身が「1,5 のように入れてください」と拒否する。
- **原因**　`makeKey` はラベルと `o.ins` を直すが、押下時に優先される `o.run` が元の `k.ins` を直接挿入する。
- **修正**　キー作成時に表示と挿入文字列の両方を入力形式に合わせ、押下処理にも変換済みの内容を渡す。小数点単独と引数の区切りを区別する。
- **試験案**　通常・記号・ピン留め・最近のキーを実際に押し、カンマ設定で `1,5`、ピリオド設定で `1.5` となり、どちらも内部の `1.5` に通ること。

### QRF-49　Σのスライダーだけ総和の引数順が違う〔2.2.0〕

[page/app/0490-tools-2.js L459–469](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0490-tools-2.js#L459-L469)、[page/app/0490-tools-2.js L525–532](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0490-tools-2.js#L525-L532)、[page/app/0490-tools-2.js L563](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0490-tools-2.js#L563)、[page/app/0120-giac-3.js L267–268](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0120-giac-3.js#L267-L268)、[page/app/0100-giac-1.js L676–702](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0100-giac-1.js#L676-L702)

- **再現**　辞典のΣを開いて上限3にすると、スライダーは `sum(k^2, k, 1, 3)` を直接送る。同じ式を電卓で展開すると `sum(\k^2, 1, 3, \k)`。第2引数に変数が残り、下限・上限・変数の位置が一致しない。
- **原因**　`cardExample` は通常の `engineForm` を通さず、表示用の式をそのまま `calc` に渡す。図の棒だけは1から3までで描く。
- **修正**　スライダーでも通常の式変換を通す。タップして電卓へ戻す表示用の式と、エンジンに渡す式を分ける。
- **試験案**　上限1・3・10で図、カードの答え、電卓に戻した結果がそれぞれ1・14・385で一致すること。上記の実測は送信式まで。

### QRF-50　キーボード入力時だけ引用符内の文字が書き換わる〔2.2.0〕

[page/app/0080-elements-1.js L1389–1393](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0080-elements-1.js#L1389-L1393)、[core/src/symbols.ts L565–568](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L565-L568)、[core/src/symbols.ts L577–580](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L577-L580)、[core/src/symbols.ts L845–858](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/core/src/symbols.ts#L845-L858)

- **再現**　自動置換が有効な状態で `5 "a<=b"` の引用符内で `=` を入力すると、 `5 "a≤b"` になる。`5 "a->b"` も `5 "a→b"` になる。同じテキストを貼り付けたときはこの置換を通らない。
- **原因**　確定時に引用符の中を保護する処理より先に、`typedReplace` がカーソル直前の文字だけを見て書き換える。
- **修正**　カーソルが引用内のときは自動置換しない。引用の認識を確定時の処理とそろえる。
- **試験案**　単引用符・二重引用符の内部と外部、閉じ引用符をまだ打っていない途中、貼り付け、`5!=120` を実際の入力イベントで確認する。

## LOW

### QRF-51　全記号を覚えた後の復習で184／183個になる〔2.2.0〕

[page/app/0490-tools-2.js L492](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0490-tools-2.js#L492)、[page/app/0490-tools-2.js L575–593](https://github.com/HiroshiTsu/qcalc/blob/ea55cf53/page/app/0490-tools-2.js#L575-L593)

- **再現**　183種類のIDを各1件保存し、練習カードで再度「わかった」を押す → 学習済みが183から184に増える。分母は183のまま。
- **原因**　未学習がなくなると全記号から再出題し、既存IDも再追加する。読み込みは存在だけを確認し、件数は配列長を使う。
- **修正**　有効なIDを読み書きの両方で重複除去し、種類数を数える。重複した履歴で古いIDを押し出さない。
- **試験案**　全問後の連続正解、同じIDの重複、未知のID、壊れた配列、再起動を通して学習数が全種類数を超えないこと。

## 確認の範囲と限界

- **比較と再現**　指定の開発規約、統合記録、D-054〜062、既報4件を照合。公開版と対象版のページ処理をNode.js 24のVMで比較した。対象版は `page/app/` の部品と `core/src/` を使い、リポジトリの `tests/lib/page-vm.cjs` に合わせて画面と端末を模擬した。道具、集合・論理、キー操作、保存・復元は実装を実行した。起動停止は取込検査と、受理された値を保存した初期状態での例外を確認した。
- **エンジン**　C++の文字数、長さ、深さ、監視対象の判定部分を抽出してコンパイル・実行。ネイティブに依存する結果は送信式と応答処理を区別した。実際のエンジンの停止、定義の永続化、スライダーの数値結果は未測定。
- **既存試験**　コア9ファイルの88件を直列で実行し88件成功。並列では記号候補の速度試験1件が基準16 msに対し最遅88.63 ms。直列で再現せず、端末での性能不具合には数えていない。
- **翻訳と記号**　静的に追える10,095か所、7,703種類の文IDと8言語の辞書を照合。キーが見つからない記号・空白・式なども点検し、今回のID移行で別の文が出る、または通常文の訳が欠落する例は特定できなかった。`ε_0` がそのまま、`θ(x)` が `\θ(x)` となることも確認した。既報のH1・M1・M2・L1と予定中の追補は件数に含めていない。

**未読・未実施**　対象版の生成物と記号辞典のデータは未読。訳文の目視と指定領域外の差分確認は全件には及んでいない。Android 16実機、ネイティブ全体、800問・20万桁の全回帰、サニタイザー、課金実機試験は未実施。**判定　直してから出す。**
