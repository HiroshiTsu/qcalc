# fix/not-run-232：どの段でも流れていない試験をさがし、流す（2.3.2）

- 担当：QCalc実装2（12-28）。基点：fix/more-5e-232 = b86d5985c。頼み：レビュー担当 12-28 17:55【2】。
- 基点を fix/manual-232 でなくこれにした理由：「どの段でも流さない台本には理由が要る」仕組み（tests/ci/not-run.tsv、tests-run.cjs）が、実装5 の枝にもうあるため。別の案：同じ物を manual-232 に作る（二重になる）。

## 見た物

tests/ の全部の台本を、tests-run.cjs の表と、「名前が文の中に出るだけで、実は流れていない」物が無いかの両方で見た。tests/reading・tests/engine・tests/refactor で、どの段でも流れていない物は 19。own-since は、基点でもう全体試験（EN-own-since）に入っていて、動く。

| 台本 | 前 | 後 |
|---|---|---|
| meaning-one | 決めごと（MN-1）待ち | check に入れた |
| written-names | 決めごと（MN-2）待ち | check に入れた（--every 7） |
| read-by-engine | 「エンジンがまだ対応していない」 | もう対応していた。check に入れた（--texts names）。accepted の全部（11,772）も手元で 0 |
| set-old | 目で読む物 | 古い版を `.` で渡すと、何も聞かずに合格（exit 0）で終わっていた。直した |
| ほかの 15 | 目で読む比べ、時間を測る物、作る道具など | 外したまま。by-hand.cjs が毎回、動く事を確かめる |

## 新しい試験：tests/refactor/by-hand.cjs（check、約 20 秒）

- BH1：not-run.tsv の全部（91）が、文として正しく、使うファイルがある。
- BH2：9 本は短く流す。比べる道具は、今の版どうしで比べて違い 0 になる事を見る（not-run.tsv の 3・4 列目）。
- 理由：own-since のように、流さない試験は、壊れてもだれも気づかない。

## 直した製品（core/src/meaning.ts）

| 式 | 前 | 後 | 理由 |
|---|---|---|---|
| `3 kkgfm`（kgf に位の記号が二重） | 0 J（黙ってまちがい） | 「kkgfm は知らない名前」 | kgf の k がもう位の記号。2.3.0 からある |
| `3 Th` | 10.8 kg/mC（テスラ時） | 「知らない名前。積なら T·h」 | 2.3.0 はテラ時。どちらとも決められず、どちらもまず使わない |

- 決めた事（MN-1）：`5 gm` は 5 g、`5 gm^2` は 5 g·m² のまま。理由：2.3.0 と同じで、小さい慣性モーメントはこう書く。別の案：どちらかを聞く。

## 試験

- npm test、words-known、gate-quantity、accepted（12,564、変わり 0）、words-said、unit-names、tests-run、own-since（10 言語）：合格。
- own-since に出た 1 件（`ya²(3)`）は、同じ単位の名前の書き方が変わっただけ。試験の側を直した。
- 流していない：check の段の通し、全体試験、画面、20 万桁の回帰、実機。
