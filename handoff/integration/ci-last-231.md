# fix/ci-last-231：2.3.1 の先端で落ちていた速い CI（QCalc実装8、2026-12-27）

- 基点：feature/names-231 = 4cb8e917。push に [skip ci] が付いていたので、CI では見えていなかった。
- check.yml の速い 95 段を PC で流すと、2.3.1 の先端で 3 段（4 件）が落ちた。**製品の動きは変えていない。**

| 落ちた試験 | 理由 | 直し |
|---|---|---|
| LA01（list-args-221） | it-prac.js の `L.map(hostLine)`。2 つ目に行の番号が入るのは、わざと | 番号を渡すと書いた（動きは同じ） |
| FN03（function-names-221） | write.ts の arcsinh → arsinh の決まり（OF-1） | 手書きの一覧ではないので、理由を書いて HAND に足した |
| FN-03（failed-not-kept-221） | HC-1 が足した 2 つの保存（nearNames.of、lineDefs.of） | コードを読み、エンジンの返事が無い時の動きを KEPT に書いた |
| TG02（types-guard） | 型の誤りが 203 から 200 に減り、上限が古い | `types.mjs --update`（200） |

確かめ：この 4 つの試験は合格。95 段のうち残りは、この直しの前（LA01・FN03 の直しは入った状態）に合格。全体試験と端末は流していない。
同じ型を防ぐには：全体試験の前に、[skip ci] を付けないコミットで 1 度 CI を流す。
