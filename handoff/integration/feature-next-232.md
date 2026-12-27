# feature/next-232：次の版の枠（QCalc実装、2026-12-27）

- 基点：feature/names-231 = f6c51904。版の番号は変えていない（2.3.1、60 のまま）。
- 16:4x に feature/names-231 の先端 4cb8e917 も合わせた（npm test 679 合格。関係する読みと画面の試験を流し直して合格。つながりは 2444 で、上限ちょうど）。
- 上限（core/tools/parts-limits.json など）は 1 つも変えていない。

## 入れた枝

| 順 | 枝 | 先端 | ぶつかった所 |
|---|---|---|---|
| 1 | feature/next-17（同梱の為替レート） | 4c811850 | なし |
| 2 | feature/next-12（学校の関数の名前、CST） | dc69d1d4 | なし |
| 3 | fix/more-1b-231（単位の一覧）と fix/more-1c-231（教科書入力の自分の関数） | 61564830・5ef17b3e | own-names.test.ts の終わり（LB-6 と OF-3）。両方を残した |
| 4 | feature/next-11（言葉の式の of の入れ子） | 75489e7e | なし |
| 5 | feature/next-14（税率、% の列、xor の知らせ） | 6eee534f | 作り直すファイルだけ |
| 6 | feature/next-15（セント） | bbba142f | 作り直すファイルだけ |
| 7 | feature/next-28（計算メモの答えの形） | 0ac379a6 | 作り直すファイルだけ |
| 8 | feature/next-31（統計） | 6453eac4 | 作り直すファイルだけ |

「作り直すファイル」は、qalc-core.js・function-map.md・parts.md。元のソースから作り直した。

## 合わせて初めて出た物と、直し

- **部品のつながりの関所（parts.mjs）が 2446 で不合格**（上限 2444）。どの枝も 1 つずつなら合格だった。上限は上げず、2443 に下げた：3 つの部品が使う `quotNum` を共通の QC.fn（qc-num.js）へ移し、一覧の単位の「打つ綴り」を関数（unitTyped）でなく品目の値（typed）にした。計算の中身は変えていない。

## 試験

- 画面：notecolumn 9、noteforms 4、schoolnames 17、statnum210 9、taxregion 16、unitlist231 4、ownfn231 3、convwhole210 4、convertanswer221 7、wordslang231（10 言語を 1 つずつ、8 × 10）が合格。不合格 0。
- npm test 675、typecheck、check:types・map・core・app、ratchet、parts、正規表現は合格。
- 読みの試験：accepted 12,518（変わり 0）、function-names、names-put、decided、still-read、defs-texts、words-lang、words-signs、own-since 84,021（黙って違う値 0）は合格。
- エンジン：listed-names 404、listed-units-231、為替レート（engine-rates）は合格。Java の試験は全部合格。
- 未実施：全体試験、実機、since-230（2.3.0 の木が要る）、AAB。
- リリースの前に：為替レートをその日の物にする（feature-next-17.md の手順）。fix/more-4b-231 など、4cb8e917 の後で 2.3.1 に入る物は、まだ入っていない。
