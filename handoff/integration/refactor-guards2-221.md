# refactor/guards2-221：段 0 の見張りのすり抜けをふさぐ（見張り 4 つを足す）

- 担当：レビュー担当（指示役）。12-21 17:4x、オーナーの依頼「これらのすべての不具合を防ぐリファクタリングを徹底見直し、レビュー、修正」。
- 基点：integration/2.2.1 の 621904cc。触った所：core/tools/ratchet.mjs（関数を 4 つ足した。段 0 の数え方は変えていない）、core/tools/ratchet-limits.json（新しいキー 4 つ）、tests/refactor/ratchet-guard.mjs（RG32〜RG43、件数 43）。アプリのコードは変えていない。
- 計画：plan/refactor-prevention-221 の付録 B.2。

## 何をしたか

段 0 の見張りに、同じ型の不具合を別の書き方でわざと足し、ratchet が止まるかを試した（app.js の末尾に足して node core/tools/ratchet.mjs）。

| 書き方 | 段 0 の見張り | 足した見張り | 今のコードの数（上限） |
|---|---|---|---|
| `{ preview }`、`o.preview = false`、`['store']: true`（今ある呼び出しに書き足す） | 止まらない（新しい呼び出しなら engine で止まる） | effectForms | 0（0） |
| `.then(…)` の中の書き込み、await の後の push・set・splice | 止まらない（履歴の push だけ stores で止まる） | lateWrites | 50（50） |
| `{}`・`[]`・`Object.create` の覚え（名前に cache） | 止まらない | plainCaches | 10（10） |
| `localStorage.setItem`、`sessionStorage`、`store['set']` | 止まらない | rawStorage | 5（5） |

- 印で外せる：`// await-ok: <理由>`、`// cache-ok: <理由>`、`// storage-ok: <理由>`。
- 道具に渡す `{ el, store }` の store は、エンジンへの頼みではないので数えない（RG35）。

## 試験

| 試験 | 結果 |
|---|---|
| ratchet（この枝） | ok：effectForms 0、lateWrites 50、plainCaches 10、rawStorage 5、ほかは前と同じ |
| ratchet-guard | 43/43、exit 0（足した 12 件のうち、止まるべき 8 件は前の ratchet では止まらなかった） |

## 段 2・3 へ

- lateWrites の 50 件は段 2（QCalc実装）で、世代の確かめを入れるか `// await-ok:` で理由を書いて下げる。rpnTake・rpnOp・rpnEnter（A9 の所）が含まれる。
- plainCaches の 10 件（計算メモの表の N.cache、途中式の cache、glCache）と rawStorage の 5 件（store 自身 2、qalc.nfcache、qalc.tempfuncs、開発の印）は段 3（QCalc実装2）で、derivedCache・persist に通すか印で理由を書いて下げる。
- この枝は ratchet.mjs と ratchet-limits.json に触る。段 2・3 の枝を入れるときに、limits の行が隣り合ってぶつかる。両方の数を残す（レビュー担当が合わせる）。

## 流していない試験

- CI の全段（GitHub で流す）。アプリのコードは変えていないので、画面の試験・20 万桁・全体試験は流していない。

## 担当の解除

- レビュー担当の担当はここまで。統合はオーナーの承認の後。
