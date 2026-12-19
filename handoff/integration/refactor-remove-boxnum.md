# refactor/remove-boxnum：QalcCore.legacy.boxNum を消す（D-060【４】、12-20）

- オーナーの決定：D-060【４】「QalcCore.legacy.boxNum：消す」（12-20 02:5x）。お願いは [unused-request.md](../refactor/unused-request.md) の 2 回目。
- 元：integration/2.2.0 be41cab。

## コミット

| コミット | 中身 | 動き |
|---|---|---|
| d7c4767 | 試験だけ：core/test/numbers.test.ts の boxNum の 3 つの試験（19 の例）を、readAmount と POLICY.any（boxNum が読んだもの全部）で同じ例を読む試験にした。2 つの性質の試験（3 形式 × 2,000）は、boxNum と比べる代わりに、文字を作った元の 10 進と比べる | 変わらない（試験だけ） |
| （次のコミット） | 消すだけ：core/src/legacy.ts から boxNum と、それだけが使う FULL_DIGITS・halfWidth・NumberFormat の import を消した。core/build-core.mjs の「作ったスクリプトが動くか」の確かめを legacy.exprIn に替えた。boxNum を書いていた注釈（numbers.ts 3 か所、0440 と 0445 に 1 か所ずつ）を直した。app.js と qalc-core.js を作り直した | 変わらない（ページは boxNum を呼んでいない。app.js の差は注釈の 2 行だけ） |

先に、19 の例で boxNum（asText）と readAmount の答えが全部同じことを確かめた（/tmp の probe。NaN は bad、空は empty）。

## 試験

| 試験 | 結果 |
|---|---|
| CI と同じ 28 段（npm test、check:core、check:app、types、function-map、parts、ratchet、ratchet-guard、build-core-guard、mutate-core、check6-strict ほか） | fails=0（TZ=UTC） |
| node --test core/test/numbers.test.ts | 26/26 |
| 画面（サーバー 8940）：toolnum210、intfields210、statnum210、priceexact210、splitexact210、moneytables210、loan210、margin210、unitbuttons220、review6-top210 | 10 本 56/56 |

- ratchet の NUM_READERS には boxNum の名前を残した（同じ名前がまた入ったら数える）。
- 残る legacy は exprNum・exprIn。D-060【３】で 0 にする。
