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

# 2 回目（QUEUE-231.md の 37 番、2026-12-27 夕方）

## 入れた枝

feature/next-15（bf91c7ba）、next-20b（107e5a8f）、next-30b（9b476404）、next-33（478122dc）、next-34（CSV、5d5b7955）、next-34b（グラフの札、f39f09ef）、next-8（b226ad73）、fix/more-2-231（64e5d0de）、fix/more-4c-231（6dad97a7）、fix/more-7d-231（M7-3、2574adec）、fix/gates-231（85516133）。

- 手で直したぶつかり：0470-statistics-2.js（next-8 の 1 行が隣に足された。両方を残した）、function-names-221・failed-not-kept-221・型の上限（同じ直しが 2 つの枝にあったので、1 つだけ残した）。
- feature/next-30（「新しい機能」の文）は、頼まれた一覧に無いので入れていない。

## 合わせて初めて出た物と、直し

| 出た物 | 直し |
|---|---|
| 部品のつながりが 2446（上限 2444） | 上限は上げず、2440 に下げた：niceNumber（きれいな分数）と viridis（3D の色）を QC.fn へ、そのまま移した |
| 型の数が 205（上限 203） | QC.equationNote と QalcCore.mixed の宣言を足した。上限は 202 に下げた |
| review7-stats-input・chatgpt-review-221 の A16（「quotNum is not defined」） | 1 回目にもう落ちていたのを、refactor の組を流さず見逃していた（QCalc実装の誤り）。試験が、本物の qc-num.js の関数を使うようにした（tests/lib/qc-fn.cjs） |
| requests-wellformed-231 WF02 | next-8 が、上限を書いていない計算の頼みに max_chars を付けるようにしたため。期待値を合わせた |

## 試験

- `check` の 107 段のうち、手元で流せる 105 段を全部流して、不合格 0。npm test 686。
- 読み：own-since 84,021、accepted 12,518、words-lang、words-signs など 9 つ合格。listed-names 404、Java 合格。
- 画面（next-8 の新しい先端を合わせる前に流した）：next8 65、equation232 16、arctext231 4、graphwritten234 4、histcheck231 13、histcsvdates 4、keptunit231 4、mvmarks231 3、nextvalue221 13、notecolumn 9、noteforms 4、unitlist231 4、taxregion 16、statnum210 9、cad3d200 6、render3d 9、graph200 13、wordslang231（en・es・ja）。合わせた後：grapharea221 13、graphlow221 8、listorder231 5。不合格 0。
- 未実施：全体試験、実機。
- **core の大きさ：542,520 バイト（上限 550,000 の 98.6 %）。** 4cb8e917 は 536,210。残りは 7,480 バイトなので、core に足す枝は、合わせた時に上限を超えるおそれがある。

## 続けて入れた物（頼まれた一覧の後で済みになった物）

fix/more-7e-231（f85b6b71）、feature/next-36（日本語・スペイン語の文、49e94512）、feature/next-39（読み上げ、b3b47ac8）と、2.3.1 の先端 991ced41。

- ぶつかり：it-prac.js の「SLA と停止時間」。読み方は next-8（「年 4 h」も「4 h / 年」も読む）、文は next-36 を採った。
- 同じ番号の文が 2 か所で違った（t.is-this-address-in-it）ので、next-36 の文にそろえた（it-sys.js）。
- prac200 16、pracgate200 2、next8 65、npm test 686、`check` の段は全部（npm ci と時刻の段を除く）：不合格 0。d5f8cc03 の記録に「i18n-meanings 合格」と書いたのは誤りで、その時はまだ落ちていた。次のコミットで直した。
- 読み上げ：aria39 115 合格。aria230 は、次の 2 つの理由で日本語の 5 つの木が変わったので、全部読んで受け入れ、流し直して不合格 0：next-36 の文、税率のボタンが端末の国で決まる事（next-14。試験の端末が米国のままだったので、言語の国の端末にした）。
- next-39 と 991ced41 を合わせた後：`check` の段は全部、next8 65、histcheck231 13、npm test 686、不合格 0。
- 5b9563f2（MK-1、2.3.1 の最後の版）を合わせた。ぶつかりなし。npm test 687、`check` の段は全部（npm ci と時刻の段を除く）、refactor の組、accepted、decided、画面の moneykept231 9：不合格 0。core は 542,905 バイト。

# 3 回目（2026-12-27 夜）

## 入れた枝

2.3.1 の先端 02f2b612（720b85ed・fada9fe8・e97ab228 を通って）、next-36b（6e49973c）、more-6e-231（5f38414e）、more-7h-231（1aae6b00）、next-mk2（d1d898e6）、next-money-45（f97be2ae）、next-40（69edf6a7）、next-40b（48bc3529）。

## 手で合わせた所（決めた事・理由・別の案）

| 所 | 決めた事 | 理由 | 別の案 |
|---|---|---|---|
| inputKept（お金を次に使う時の値） | 持つ値は next-money-45（全部の桁）。為替で出た額かどうかの見分けは 2.3.1 の 74af7bce（お金の記号と、エンジンが計算した桁の数） | 74af7bce は、2〜16 進・指数・少ない桁の表示でも見分ける直し。money-45 だけにすると、そこが戻る | 74af7bce の 6 桁の丸めを残す（MK-3 が直した誤差が戻る） |
| tree.ts の NO_TARGET | 2.3.1（NPR はネパールの通貨） | CU-1 | — |
| it-prob.js の検定 | 文は next-36、計算の守り（REAL.need）は more-7h | 両方の狙いを残す | — |
| next-40 と 40b が両方直した文（11） | 曲線・visão などは 40b。インドネシア語の集合は anggota と hasil、ポルトガル語は desvio-padrão、同じ道具のほかの文に合わせた | 1 つの物を 1 つの言葉で | 全部 40b |
| 84 通貨の文 | 2.3.1 の 148 通貨の文 | 古い文は使われない | — |
| PD03（貼り付けの入口の一覧） | 0080 は pasteText も通る（AS-1）。pasteChoice も見る形にした | 同じ入口を通るので正しい | — |

## 試験

- `check` の段は全部（npm ci と時刻の段を除く）：不合格 0。npm test 690。
- 同梱の為替レートは 289 通貨で、148 の全部が入っている（変更なし）。
- **core は 547,142 バイト（上限 550,000、残り 2,858）。** 次に core へ足す前に、減らす所を決める必要がある。

# 4 回目（2026-12-28 朝、2.3.1 の締めの後）

## 入れた枝

2.3.1 の締め fd2531b7、next-words-file（869354ee）、more-7l-231（8bd84428。more-6i-231 = 0b1ec9f5 と more-7k-231 = 45daebab を含む）、more-3c-231（29caebf9）、more-3e-231（f530435c）、more-5b-231（9081aaff）、next-trace-ipa（fc4f719b）、next-38（232e65e5）、next-40c（26459006）、cur-find-232（92e29a33）、next-core-size（32e9f3bc、最後）。

## 合わせて初めて出た物と、直し

| 出た物 | 直し |
|---|---|
| **`A rem 123`（A を 123 で割った余り）が rem(1, 123)**。VO-4（a mile = 1 マイル）が、演算子でもある rem にも冠詞を付けた（黙って違う値。2.3.1 には無い） | 演算子の言葉（INFIX_NAMES）には冠詞を付けない。SK25 は一覧の全部を試す。2.1.1 との比べ 45 万式で違い 0。more-7l にも同じ直しがあり、広い方を残した |
| 部品のつながり 2449（上限 2444） | 上限は上げず 2434：shownValue と insertText を qc-num.js へ。next-words-file の QC.start も効いた |
| 図形の刻み（qalc.shapes の step、more-5b）が old-kept の一覧に無い | 書き足した（試験は test-textdot232 の TD03） |
| check.yml の 1 段に、next-38 の決まり（前の段が落ちても流す）が無い | 足した。walk の時間は 50 分のまま |

## 決めた事・理由・別の案

1. 決めた事：声の確かめ（voice.ts）を qalc-words.js から core へ戻し、phrases.ts（言い回し）を qalc-words.js に入れた。
   理由：phrases を足すと言葉のファイルが 49,054 バイトで、上限 45,000 を超えた。上限は上げない。声の確かめは 2.3.1 まで core にあった。
   別の案：phrases を 3 つ目のファイルにする。
2. 決めた事：next-40c とぶつかった文（繁体字の「線性光」、it-emb の「Voltage it stands for」）は 40c。計算（AL-3、変換器の誤差）は枠の方。
   理由：文は 40c が後の見直し。計算は 40c が触っていない。
   別の案：なし。

## 試験（246475c7。流した物だけ）

- npm test 720。`check` の段は、手元で流せる物を全部（npm ci と、GitHub だけで動く時刻の段を除く）：不合格 0。
- refactor の組 117 本：落ちたのは、手元では前から落ちる 4 本だけ（引数が要る 2 本、古いコミットが無い math3d、オーナーが決めた 2 件を含む chatgpt-review-221.cjs。check が使う .mjs の方は合格）。
- 画面：phrases232 3、stray231 4、rateunit232 6、wordsfile232 6、scales231 34、textdot232 4、wordslang231 9。next-words-file と more-7l の新しい先端を合わせる前に：curfind232 31、curbig231 6、memkeys221 10。
- 大きさ：core 518,730 バイト（上限 550,000、残り 31,270）、qalc-words.js 40,810（上限 45,000）。
- **落ちる物が 2 つある（読みの組）**：tests/reading/own-angles.cjs と、それを使う cover.cjs。next-46 で起動の行が変わり、試験の道具が page を組み立てられず、中の比べが 1 つも動かない。QCalc実装6 が feature/next-words-file で直すと書いている（SOUDAN-231.md 12-28 03:54）。直ったら枠に入れて流し直す。読みの組のほかの試験は、この回では流していない。
- 未実施：全体試験、実機、AAB。

# 5 回目（2026-12-28 午前）

## 入れた枝

more-6k-232（4725fa9e）、more-6j-231（08acfdc6）、more-2c-231（c6b6c15d）、find-all-232（0c325dc9）、more-5c-231（33bf6286）、words-232（3db46435）、next-46b（66ce55fa）。
fix/more-3g-231 は、まだ枝が無い。IN-1（`100 usd in eur`）の直し（fix/in-231・fix/last-231）は、この枠にはまだ入っていない（実装6 が 2.3.2 の分を fix/more-6m-232 で作っている）。

## 決めた事・理由・別の案

1. 決めた事：言葉のファイルの上限は 45,000 のまま（next-46b は 52,000 に上げていた）。理由：voice.ts が core にあるので 41,489 で足りる。別の案：52,000 を採る。
2. 決めた事：`a rem` は演算子の一覧（INFIX_NAMES）で断る形を残し、5c の `rem` だけの表は外した。理由：広い方で両方を満たす。別の案：両方残す。
3. 決めた事：cover の下限は下げず、2c の表の式 37 個を people.txt に足した（答えは 1 つずつ読み、正しい値は手で計算して against-right.json へ）。理由：tree.ts が 91.1 %（下限 91.2）に落ちたのは、新しい読み方を打つ式が無かったため。足した後は 92.4 %。別の案：下限を下げる。
4. 決めた事：読みの段は、2c の後と、残りを全部合わせた最後の 2 回だけ流した（合わせるたびには流していない）。理由：1 回に 1 時間あまりかかり、替えの版 61 を先にしたため。別の案：枝ごとに流す（あと 3 時間ほど）。

## 読みの段で見つけて直した物（アプリの誤りは無く、どれも試験の側）

| 段 | 原因 |
|---|---|
| tree-shadow | PERT の道具に打つ例（`build 3/5/10`）を式と数えていた（2c の前から） |
| function-names | 検索の文字のそろえ方（FN-1）が変わったのに、前の形で比べていた |
| against-old（table） | `2''` は 2 in、`30° 15'2` は 30.2506°。`100 MNT to €` × 3 は、全部の桁で持つようになって 13.0669（レートどおり）になった |
| against-old（1/16 の 2 つ） | `100 km / 5 L` は 20 km/L（20 mm⁻² と同じ値） |
| cover | 上の 3 |

5c の新しい関所（TN01・TN02・TN04）に合わせ、ほかの枝の画面の試験 9 本を testrun.cjs に、手で使う道具を not-run.tsv に、最低の数を min-checks.tsv に入れた。

## 試験

- `check` の 113 段（npm ci と、GitHub だけの時刻の段を除く）と npm test 730：f07a88ac で不合格 0。refactor の組 120 本：前から落ちる 4 本だけ。
- tests/reading の 77 段：f07a88ac で 76 が合格。落ちた table の組は、期待値を直した後（試験の表だけの変更）に流し直して合格。
- 画面：algo232 7、aspercent231 21、curfind232 31、findall232（10 言語。3 回に分けて流し、全部合格）、itshown232 8、pert232 6、phrases232 3、traceipa232 6、twomeanings232 6、startsplit232 38、wordsfile232 6、emb200 12、itlast200 10、stray231 4、staleshape222（--only more）12。
- staleshape222 の全部は、この機械では 260 秒で終わらず、時間切れ。合否は分からない。
- 大きさ：core 524,245 バイト（上限 550,000）、qalc-words.js 41,489（上限 45,000）。つながり 2,436（上限 2,444）。
- 未実施：全体試験、20 万桁、AAB、実機。

## 6 回目の合流（QCalc実装、2026-12-28）

入れた枝：fix/more-6m-232（3979da9b）、fix/more-3g-231（a7fb918e）と more-3g-232（e7cbefd3）、fix/screens-232（15d4b32d）、2.3.1 の仕上げの試験（0c867e11、19f4a635）、fix/last62-231（4fef93a5、DW-1）、fix/last-dw4-231（cbb54292、DW-2〜DW-4）。

決めた事（理由、別の案）：

1. qalc-words.js の上限は、6m が決めた 52,000 のまま。理由：spoken.ts を core に移すと core が 548,770 になり、上限 550,000 まで 1,230 しか残らない。別の案：3 つ目のファイルに分ける。合流後は 51,900 前後。DW-3 の合流で 52,471 になったので、上限を上げずに、分数の決まり（spoken の isQuotient、localwords の quotient と fractionAt、voice の 1 行）を core の lex.fractionAt 1 つにまとめた。
2. 割り算の読みは 3g の広い決まり（WR）を取り、6j の VO-8 は外した。money-ways 10,768 件で違い 0。別の案：両方を残す（同じ文に 2 つの決まりが当たる）。
3. 声の読みは voice.ts にあるので、3g と DW-3 の evidence.ts への変更は voice.ts に移した。

合わせる時に見つけて直した物（どれもこの枠だけにあり、2.3.1 には無い）：

| 式 | 前 | 今 |
|---|---|---|
| `un cuarto de -5`（西仏伊葡） | 0.25 − 5 = −4.75 | 0.25 × (−5) = −1.25 |
| `2½만의 제곱근`、`2½만의 제곱` | 2½ × √10000、2½ × 10000² | 断る |
| `2½ minus 3/4 squared`、`3/4 million squared`、`x + 3 million squared` | 後ろの数だけの 2 乗 | 断る |

確かめ：npm test 744 合格。check の段 113 のうち 112 合格（残り 1 つは GitHub の時刻を書く段）。refactor の組は前からの 4 つ（chatgpt-review-221、i18n-ids、math3d、qrf-sets-case）だけ失敗。値を比べる探し（10 言語、型 52 × 値の形 26）は、決めてある読み（`3/4%`、`3/4万`、`50% million`、`√(3/4) million`）だけが残る。

まだの物：DW-5〜DW-8 と 7n の A〜D（2.3.1 の直しの枝が決まってから合わせる）、more-7m-232、first-232、more-5d-232、more-6n-232、more-6o-232（LN-1、2 and 1/2 cups）。

読みの段（85、全部を 39306cd93 の木で）：合格 83。落ちた 2 つは試験の側で、直して合格：

- against-old --texts table：$ の答えを小数 4 桁で見せるようになったため（SC01）、手で確かめた値を見せる桁に合わせた 5 件（`$12/3 kg`、`$5/2 kg`、`2×$2/2 h`、`5 dollars 50 cents`、`$100 ÷ $20/h`）。流し直して 7,928 件、理由なし 0。
- engine-rates RE03：エンジンは「今日の 0 時（UTC）」を書くのに、試験は「1 時間以内」を求めていた。日本の 9〜10 時にだけ通る試験だった。「古い日のままか」で比べる。

画面の試験（手元）：dotwords231 21、ways232 7、screens232 9、twomeanings232 6、phrases232 3、inch200 5 が合格。流していない物：全体試験、ほかの画面の試験、実機。

## 7 回目の合流（QCalc実装、2026-12-28）

入れた枝：feature/next-core-size（前の回に入っていた）、fix/more-3h-232、fix/more-8a-232、feature/next-47、feature/first-232、fix/last62-231（ad392c05、80ee5ed2＝64 の最後）、fix/more-7m-232、fix/more-5e-232（5d を含む）、fix/more-5f-232（6n・6o を含む）、fix/manual-232。先端は bff7a1d55。

決めた事（理由、別の案）：

1. **上限は上げず、言葉の読み手を 4 つのファイルに分けた**：qalc-voice.js（言った言葉）、qalc-words.js（10 言語の表）、qalc-phrases.js（ふだんの言い方・答えの形）、qalc-tex.js（教科書入力の LaTeX と、読み落としの点検）。どれも最初の画面の後に読む。理由：5f を合わせると core が 552,230 バイトで、上限 550,000 を越えた。texread と evidence を出して 504,317 になり、起動の時に読む量も約 48,000 バイト減った。別の案：5f が書いた様に qalc-words.js の上限を 65,000 に上げる（core は越えたまま）。
2. `5 km squared` は 25 km²（64・2.3.0 と同じ）。理由：公開した版の答えを変えない。別の案：3g の様に断る。
3. half・double・quarter・割引の横に足し算があれば断る（`half of 4 plus √16`）。理由：どこまでが半分か、文では決まらない。別の案：全部を半分にする。
4. `元` は、台湾の中国語では TWD（64 の決まり）。ほかの言語の画面では TWD か CNY かを聞く。理由：5f は台湾の画面でも聞いていたが、BR-1 で決まっている。別の案：いつも聞く。
5. `1/2 an hour`・`½ an hour` は 30 分、`½ mile each hour` は 1 時間あたり。理由：分数だけに a / an が付くのは「〜の半分」の言い方。別の案：3g の様にどれも「あたり」（138.9 μHz と出ていた）。
6. 部品の行き来の上限 2,444 を守るため、QC.give に failed・tools・lifted・kept・mine・words を置いた。
7. 6n の lex.joinGroups は外し、64 の lex.wholeNumbers を残した。5f の「分数のかっこ」は外し、64 の fractionAt を残した。理由：同じ仕事が 2 つあると、片方だけ直って食い違う。

合わせる時に見つけて直した物（この枠だけにあり、2.3.1 には無い）：

| 式 | 前 | 今 |
|---|---|---|
| `3/4の半分`、`90の1/3` の読み手が 2 つ | 断る | 3/8、30 |
| `2 y 1/2 tazas`、`(1+1/2) horas`（西仏伊葡など） | 断る | 2.5 カップ、1.5 h |
| `1000円/2時間`、`1000 €/2 horas` | 断る（64 も） | 500 円/h |
| `1 docena 5 euros × 3 docenas`（6 言語） | 断る | 15 € |
| `½ a cup` | 0.012 m⁵（64 も、a をアールと読む） | 0.5 カップ |
| tests/ci/scope.cjs | 新しいジョブ changed を知らず 27 不合格 | 0 |

7 回目の先端（bff7a1d55）で流した check の全段：不合格は 5 段（GitHub の時刻の段を除くと 4 段）。どれも試験の側（qalc-tex.js を読まない試験 11 本、testrun.cjs を使わない画面の試験 4 本、順番で分ける試験 2 本、ジョブ changed を知らない scope.cjs）で、merge/d-232 で直した。読みの段は 60 まで流し、不合格の 6 つも同じ原因か、説明書の新しい例が「手で判断した表」に無かった物（number-words は 600 秒の上限）。画面：mathlive210 18、textbook222 6、textbookback230 3、english232 5、phrases232 4、wordsfile232 6、startsplit232 38、manual232 6、twomeanings232 6、inch200 5、algo232 7、equation232 16、curfind232 31 が合格。unitshown232 と ways232 は決まりが変わった例を直した（直した後は流していない）。early232・first232・findall232 は 290 秒で終わらず、結果なし。

## 8 回目の合流（QCalc実装、2026-12-28。枝 merge/8-232 ＝ feature/next-232）

入れた枝：fix/deep-232（c0e4c8f1b）、fix/memo-lang-232（36b8f513f、not-run-232 を含む）、fix/more-8b-232（0b45d3f03）、fix/test-base-232（38b65ac14）、merge/b-232（e3e92fe1e＝a-232 と 6n〜6q）、fix/merge7-232（eca192bbc）、test/own-since-232（4e9e3af84）、為替レート 2026-12-28。版は 2.3.1（65）。

決めた事（理由、別の案）：

1. LG-1 の関数は 0580 から 0090 へ移し、QC.give.notes で呼ぶ。理由：部品の行き来の上限 2,444。別の案：上限を上げる。
2. `5 meters squared` は断る（64 と同じ）。理由：`5 m squared` は 25 m² で、5 m² とも読める。別の案：5 m²。
3. `2 years 6 m` は「6 months か × 6 m」を聞く（木の聞き方を先にする）。
4. qalc-voice.js は、表の Object.freeze を 2 つ外して 26,987 バイト（上限 27,000 のまま）。
5. function-forms の最低数を 12 → 8。理由：読める式が増えて、聞かれる式が 10 に減った。
6. `2 meters 50 centimeters` は 2.5 m（MX-1）。changed.cjs の一覧を見ていて見つけた：英語の言葉の単位を並べると掛け算になり、1 m² と黙って出ていた（2.2.0 は正しい。61・64 も 1 m²）。mixed.ts の表に、メートル・リットル・グラムなどの言葉を足した。試験：core/test/mixed.test.ts。別の案：聞く。

後から入れた枝：fix/gone-232（1f881fd9c）、docs/news-231-65（b32287647）、merge/c-232（001433363）、KaTeX 0.19.4（配布元の integrity と一致、字体は同じ）。fix/money-typed-232（345a7891a）も最後に入れた（npm test 817、速い読みの試験 8 個が合格。その後の check の全段と APK は流していない）。

確かめ：npm test 813。check の全段 113 は c-232 を入れた形（cb1ca564a）で流し、手元の都合の 1 段（GitHub の時刻）のほかは合格（段 31 は 170 秒の上限を越えたので 1 つだけで流し直して合格）。MX-1 の後は、npm test・型・ratchet・上限と、読みの速い試験 10 個だけ。APK（課金あり、minify）は gone-232・news の入った形（50fc90b0f）で組めた。c-232 と MX-1 の後は組んでいない。画面の試験・全体試験・実機はしていない。

changed.cjs（cb1ca564a、61 と比べた）：答えの変わった 939 のうち、理由の書いていない物 263（changed-65.txt）。1 行ずつ値を見た。まちがいは MX-1 の 1 つ。ほかの型：打った単位のまま出る（`30°²` = 900 deg²、`$12/hour` は 1 時間あたり）、お金の小数 4 桁、`3 x 4` = 12、英語の言い方（`1 acre in square feet`）、の の決まり（`ルート9の2倍` = 6）、学校の関数の名前。断りすぎ 3 つ（`(3/4引く1/4)の2乗`、`10メートル/2の半分`、`2π の3分の1`。2.3.0 では読めた）。理由の表（against-right.json、since-230.tsv）はまだ書いていない。

## 9 回目の合流（QCalc実装、2026-12-29。枝 merge/9-232 ＝ feature/next-232）

入れた枝：fix/all-6-232（f8c36c091）、fix/all-2-232（5c09d106e）、fix/all-5-232（0563c031d）、fix/all-8-232（f2a90854b）、fix/all-7-232（6330d3016）、fix/all-7b-232（2d64bfde0）、fix/all-3-232（21d25bb54）、fix/one-value-232（5f54ed74e。all-7 に無い所だけ）、fix/all-4-232（557cdd74b）、fix/engine-65（40dfc366d）。libqalcengine.so が変わった：SHA-256 56c5b49837933c708841bbdff62a31f27d397af78747dac10c32a6207a533e6c。

決めた事（理由、別の案）：

1. 同じ所は SOUDAN-231.md の 23:58 の通り（FT01・FT02・DK04・XB02・RV07 は all-8、CF06 と小さい字の通貨は all-6、`fourth root of 16 plus 3` の型は all-7）。教科書入力の `5°26` は all-8 の読み（5°26′）に、all-6 の「離れていれば分けて読む」を足した。TB-1 の試験の期待値を合わせた。
2. one-value の「聞く」仕組みは all-7 の 1 つだけにした。理由：同じ仕事が 2 つあると食い違う。別の案：両方残す。
3. `add(5) to 6` は断る（engine-65 の決まり）。理由：公開した版と同じ。別の案：11。
4. `solve x²=4` は [2 −2]、`solve 2x+1=7` は 3（all-8 の SV-1）。理由：solve と書いた人は解を求めている。別の案：前の様に false。
5. 型の上限（as any など）は 200 → 199 に下げた。ほかの上限は上げていない。
6. 実装5 の against-old の理由は、all-6 の計算で確かめる表の後に足した。

合わせて初めて出た物と、直し（製品）：

| 番号 | 場面 | 前 | 今 |
|---|---|---|---|
| LG-2 | 設定だけを初めに戻す | メモの言葉の言語（qalc.wordslang）も消え、別の言語の言葉で読み直す | 残る（persist.ts、k4.test.ts） |
| WH-2 | `y = 3` の後の `x + y where x = 5 ft in cm and y = 3 cm` | 1.554 m（where の y を使う人の y と取り違え、「in cm」が落ちる） | 155.4 cm（names.ts、names.test.ts、画面の AL3） |

確かめ（8361d73fc。製品はこの後に変わっていない）：

- npm test 840（不合格 0）、型、ratchet、上限（行き来 2,440／2,444）、core 512,046 バイト。
- check の段：流した 113 のうち、手元に無い変数の 1 段（始まりの時刻）と段 31 のほかは合格。段 31（2.1.1 のキーの式）は 170 秒で切れたので、1 つだけで流し直して合格（3 分 43 秒）。`npm ci` の段は流していない。
- APK（課金あり、minify）：組めた。31,300,369 バイト、apk.py 合格、中の .so はコミットと同じ。
- 画面の試験：lastmem232 11、unread221 6、typing221 4、money148-231 5（この 4 本は WH-2 の前の 161eda9df）、all3-232 8、deletekey230 10、firstminute231 42、solved231 59、unitshown232 17、ways232 7、english232 5、phrases232 4、sides232 6、tooltexts220 4、shapesizes221 17、pendulum221 2、wordsfile232 6、mathlive210 18、textbook222 6、moneytyped232 8、roundedvalues210 17、next230 7、leftover231 4。不合格は 0。
- 時間のかかる 2 本は、上限を 40 分にして流した：first232 7（10 言語）。memolang232 は、書いた時までに出た行がすべて合格（この環境では遅く、終わりまで待っていない。qalc.wordslang の LG-2 の後）。
- していない：全体試験、実機、changed と against-old の理由の表（実装5）、12-29 の為替レート。
