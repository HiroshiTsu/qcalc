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
