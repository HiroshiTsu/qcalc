# 不具合 83 件の再発防止の一覧表（defect prevention matrix、2026-12-15、QCalc実装2、D-042・D-044）

- 依頼：レビュー担当 12-15 13:39（ChatGPT の独立レビュー [handoff/reviews/chatgpt-20261215-refactor-review/review.md](../reviews/chatgpt-20261215-refactor-review/review.md) の 4 節）。
- 対象：[defect-analysis-20261214.md](defect-analysis-20261214.md) の 83 件（第 1〜4 回 52、第 5 回 14、第 6 回 15、C1、FE-01）。並びと「重さ・主・副・内容」は分析の §6 から写した（作ったときに、ID・件数・種類が §6 と一致することを台本で数えて確かめた）。
- 防ぐ仕組みの名前は、設計第 7 版 [refactor-design.md](refactor-design.md) の部品の名前（数の型は §3、部品は §4、共有の状態は §5、試験の名前は §8.3、lint-numbers は §9.3）。
- 基点：integration/2.0.1-codex b05655d。関数の名前は、直しのコミット（メッセージにその ID があるもの）で変わった行を、そのコミットの時のファイルの構文の木（acorn）で引き、いちばん内側の名前のある関数を取ったもの。1 つのコミットで複数の ID を直したものは、その ID に関係する関数だけを選んだ。行番号は変わるので書かない。
- 試験の名前：tests/ui/<名前>.js（画面の試験、括弧の中は試験の中の ID）、tests/… は Node の試験、check5・check6 は ChatGPT の検証コード（check6 の厳しい版は tests/review6/check6-strict.cjs）。

## 列の意味

| 列 | 意味 |
|---|---|
| 主・副 | 原因の種類（分析の §1 の 11 種類）。N 数値変換・精度、P 保存・復元、R 履歴の参照、V 入力検証、L 数の書き方の読み取り、E エンジン・Giac の受け渡し、D 表示と計算の値・丸め、A 数学の境界条件・計算方法、S 状態・非同期・設定、T 文言・言語ごとの表示、O 画面の操作 |
| 根本原因 | 「どこを変えれば防げたか」（設計・仕様・試験）。開発者個人の責任は書かない |
| 防ぐ仕組み | 設計第 7 版の部品（Decimal、Rational、ExactExpression、ApproximateValue、FieldPolicy・readAmount、Money・Count・Ratio、Result、Codec・SafeStore、HistoryRow・RowIdentity・HistoryStore、EngineGate、SettingsSnapshot、Latest、lint-numbers ほか）。仕組みで防げない A・T・O と仕様の決めごとは「仕組みでは防げない」と書き、代わりの試験を書いた |
| 試験（ある） | いまリポジトリにあり、直したときに前後を確かめた試験 |
| 試験（足す） | 設計第 7 版の網で足す試験。名前の頭：NET-IN（全部の数の欄に意地悪な入力）、NET-RT（保存の行き帰り：書く → 読む → #n・ans で次の計算 → もう一度書く）、NET-SHOWN（表示の桁を変えても #n が同じ）、NET-LANG（10 言語 × 数の書き方）、UNIT-〈部品〉（core の単体と性質の試験）、MUT-〈部品〉（ミューテーション）、ORACLE（独立した期待値：mpmath、BigInt の有理数、手計算）、ENG-FAKE（偽のエンジン：桁を失う・例外・遅い）、RACE（時間差の模擬） |
| 確認の状況 | 2 つに分けて書いた。**直し**：その不具合の場所で、直す前に落ち・後に通ることを記録で確かめたか（確認済み・未確認・未実施）。**仕組み**：設計の部品がその型を全部の場所で防いでいることを確かめたか（確認済み＝部品ができて全部の場所の試験が通った、未確認＝一部の場所だけ・未統合のパイロットだけ、未実施＝部品がまだない、対象外＝A・T・O・仕様で、仕組みでは防がない） |

## 一覧（83 件）

| # | ID | 重さ | 主・副 | 内容（分析の §6） | 根本原因 | 防ぐ仕組み | 対象のファイルと関数 | 試験（ある） | 試験（足す） | 確認の状況 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | H01 | 高 | P | 退避に失敗しても履歴を消す・置き換える | 変える前に控えを読み返して確かめる手順がなく、失敗しても今の履歴を先に消し・置き換えた（変更が 1 つの取引になっていない） | SafeStore.restoreSafely（控えを読み返してから変える、途中で終われば次の起動で戻す） | app.js：backupApply・backupOver・resetAll・undoAfterFailure・storeHeld | test-backup210 BK01〜BK04・BK12 | NET-RT/backup（書く途中・読む途中の失敗を注入）、MUT-codec | 直し 確認済み（前 0/5 → 後 5/5）／仕組み 未実施 |
| 2 | H02 | 高 | P | 不完全なバックアップを読むと再起動で履歴が消える | 読み込む前に中身を全部確かめず、途中まで読めた分で入れ替えた | SafeStore.restoreSafely（decode が全部成功してから入れ替える） | app.js：backupCheck・backupApply・histLineCheck | test-backup210 BK05〜BK08 | NET-RT/backup（途中で切れた・壊れたファイル） | 直し 確認済み（前 1/4 → 後 4/4）／仕組み 未実施 |
| 3 | H03 | 高 | P | 書き出せるのに読み戻せないファイル（4,000,000 文字、16,777,216 バイト） | 書き出す側が、読む側の上限（400 万文字、UTF-8 で 16,777,216 バイト）を確かめずに書いた | Codec（大きさの上限を codec に 1 か所、encode のあと decode で読み戻す） | app.js：backupExport・utf8Size・backupFailText | test-backup210 BK09〜BK11・BK13 | NET-RT/backup（上限ちょうど・1 つ超え）、UNIT-codec | 直し 確認済み（前 1/4 → 後 4/4）／仕組み 未実施 |
| 4 | H04 | 高 | R | 履歴を交換した後に前の ans が残り得る | 履歴を入れ替える処理に、エンジンの ans を履歴から作り直す手順がなかった（ans が履歴の外の共有の変数で動く） | HistoryStore（入れ替え・元に戻すのあと ans を行から作り直す）、§5 の結果の状態 | app.js：ansFollowHistory・readHistoryFile・resetAll・resetUndo・startEngine | test-ansafter210（integration 3/8 → 後 8/8） | NET-RT/history（読み込み・元に戻すのあとの ans〜ans5） | 直し 確認済み（前 3/8 → 後 8/8）／仕組み 未実施（ans2〜ans5 は残る：エンジンの命令が要る） |
| 5 | H05 | 高 | E | 複合式の後半が落ちる（integrate(ln(1+x)/x,0,1)+sin(y) → π²/12） | Giac に渡す式の変換が、定積分の後ろの項を落とした（変換が式の一部だけを扱い、残りを確かめない） | EngineGate（Giac の道も同じ門）、変換の前後を数値で比べる性質の試験 | cas.js：integrate の変換。app.js：rulesCall・casDefinite・casTry | test-caswrong210 CW01 | UNIT-cas（変換の前後で数値が同じ）、ORACLE/cas | 直し 確認済み（CW01 前 × → 後 ○）／仕組み 未実施 |
| 6 | H06 | 高 | E | 度・グラードが Giac に伝わらない | 角度の設定を Giac に渡す口がなく、度・グラードの式をラジアンで計算した | SettingsSnapshot（角度を写しで渡す）、EngineGate | app.js：casTry・casAngled・casDefinite | test-caswrong210 CW03・CW04 | UNIT-gate（角度が Giac の依頼に入る） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 7 | H07 | 高 | A | 逆区間で内部の極を見逃す（integrate(1/x,1,-1) = 0） | 逆向きの区間で極の判定を飛ばし、Giac の主値 0 をそのまま使った | 仕組みでは防げない（A）。ORACLE（向き・内部の極）とチェックリスト | app.js：casDefinite・casTry | test-caswrong210 CW02 | ORACLE/integral（向きと極の組み合わせ） | 直し 確認済み（前 × → 後 ○）／仕組み 対象外（A） |
| 8 | H08 | 高 | R | 1 回の確定で保存が 2 回（ans2 がずれる） | 1 回の確定で、計算の道と Giac の道の両方がエンジンに保存した（保存の入口が 2 つ） | HistoryStore（1 つの変更で保存 1 回）、§5 の結果の状態（ansLater を 1 か所に） | app.js：commit・casTry・ansAgain・exactAgain。bridge/qalc-engine.cc（unstore） | test-ansonce210 | UNIT-history（1 回の確定で保存 1 回） | 直し 確認済み（前 1/6 → 後 6/6）／仕組み 未実施 |
| 9 | H09 | 高 | V・E | 数値の連結・余分な引数の破棄（laplace(1 2*t,t,s) → 12） | Giac に渡す前の変換が、数の並び（1 2）を 1 つの数につなぎ、余分な引数を黙って捨てた | 式の欄の決まり（黙って直さない）、EngineGate（引数の数を確かめる） | cas.js：変換（laplace・integrate ほか） | test-casinput210 CI01 | NET-IN/cas（数の並び・余分な引数） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 10 | M01 | 中 | S | 単独の小数点や通信例外の後に計算できない | 単独の小数点や通信の例外で計算中の印が戻らず、次の計算を受け付けなかった | Latest と非同期の状態の整理（例外でも必ず状態を戻す形を 1 か所に） | app.js：commit・commitWork・casTry。cas.js：変換 | test-casinput210 CI03・CI04 | ENG-FAKE（例外を返すエンジン） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 11 | M02 | 中 | S | 中止した後の Giac の応答が履歴に入る | 中止のあとに届いた Giac の応答を捨てる世代の確かめがなかった | Latest（世代の番号で最後の依頼だけを生かす） | app.js：commitWork・casTry。engine-bridge.js：createEngineBridge・stop | test-giacstop210 | RACE/giac（中止と応答の順を入れ替える） | 直し 確認済み（前 1/4 → 後 4/4）／仕組み 未実施 |
| 12 | M03 | 中 | A | 固有値の重複を見抜けない（[1,1] が検算済み） | 固有値の検算が根ごとの確かめだけで、重なり（重根）を数えなかった | 仕組みでは防げない（A）。ORACLE（det(A − xI) と根の積を n 点で比べる）、MUT-casCheck | app.js：casCheck（固有値） | test-cascheck210 CC02・CC03・CC07（誤答を注入した模擬） | MUT-casCheck（重根を落とす変異を見つけるか） | 直し 確認済み（模擬で前 × → 後 ○）／仕組み 対象外（A） |
| 13 | M04 | 中 | D | 内部の検算に表示の設定が残る | 内部の検算と判断のエンジンへの依頼が、利用者の表示の設定（小数の桁、近似）を使った | SettingsSnapshot（表示の設定と計算の設定を分けた写し）、EngineGate（検算は既定の表示で頼む） | app.js：casPlain・casShownPlain・withGiac・casPlainReply・commitWork | test-approxsetting210、test-cascheck210 | NET-SHOWN/cas（表示の桁を変えても検算と答えが同じ） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 14 | M05 | 中 | N | 2⁵³ 以上の整数で検算点が重なる | 検算点を Number で作り、2⁵³ 以上で点が重なり、比べ方も Number の近似だった | Decimal・Rational（BigInt）、lint-numbers | app.js：casCheck（whole） | test-cascheck210 CC05・CC06 | UNIT-numbers（2⁵³ の前後） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 15 | A01 | 高 | R・P | CSV の追加読込で別の式を重複とみなし、参照が変わる（#3*2 が 42 と表示、再計算で 22） | CSV の追加で、重複かどうかを式と分だけで決め、答えの違う行を同じとみなした | RowIdentity（式・正確な値・近似か・種類・単位・角度） | app.js：histFileSame・readHistoryFile・histMinute | test-histcsvrefs210 HC01・HC02 | NET-RT/history-append（同じ式で答えが違う行） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（R6-04 で同じ型が別の道に出た。RowIdentity は CSV の追加だけ） |
| 16 | A02 | 高 | R | IT 道具の保存行が ans2 の参照先をずらす（(7)+1 が (20)+1） | IT の道具の行が ans の番号を進めないのに、ans の数え方を履歴の位置で数えた | HistoryStore（ans の対象を行の種類で決める所を 1 か所に） | app.js：ansOf・ansNowIndex・ansGone・setAnsNos・startEngine | test-anstool210 | NET-RT/ans（道具の行を混ぜた ans2〜ans5） | 直し 確認済み（前 1/7 → 後 7/7）／仕組み 未実施 |
| 17 | A03 | 高 | L | 数の書き方をコンマにすると道具の「1.5」を 15 と読む（1015 円が 1150 円） | 道具の欄を、打った時の数の書き方でなく今の数の書き方で読み直した（書き方が欄の値に付いていない） | FieldPolicy・readAmount（書き方を写しで受ける）、Codec（道具の欄 qalc.tool.<id> を書き方つきで） | app.js：boxNum・toolWith・simpleTool（save） | test-toolnum210 | NET-LANG/tool-boxes（保存 → 書き方を変える → 開き直す。パイロットの網に 4 通り × 13 の値） | 直し 確認済み（前 1/5 → 後 5/5）／仕組み 未確認（パイロットで値段・割り勘だけ、未統合） |
| 18 | A04 | 中 | L | 小数点がコンマの時、max(#1;2) を区切りの誤りとして止める | #n を値にする所が、小数点がコンマの時の区切り（;）と小数を区別しなかった | SettingsSnapshot（数の書き方を 1 か所で）、NET-LANG | app.js：expandLineRefs | test-langinput210 LI01 | NET-LANG/expr（#n と小数コンマの組み合わせ） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 19 | A05 | 低 | R | 7 桁の履歴番号（#1000000）を展開しない | #n の番号の桁数を 6 桁までと決め打ちした | HistoryRow（番号の範囲を型で決める） | app.js：expandLineRefs・parseHistoryFile | test-histcsvrefs210 HC04 | UNIT-history（番号の上限と 7 桁） | 直し 確認済み（前 2 + #1000000 = 2 → 後 9）／仕組み 未実施 |
| 20 | A06 | 中 | P | IT 道具の行が CSV の往復で普通の履歴になる | 履歴の CSV に行の種類（道具の行、基数）を書かず、読み戻すとふつうの行になった | Codec（HistoryCsv の encode と decode を対で、行の全部の欄）、HistoryRow | app.js：historyCsv・parseHistoryFile・histToolFromFile | test-toolcsv210 | NET-RT/history（全部の種類の行） | 直し 確認済み（前 1/6 → 後 6/6）／仕組み 未実施 |
| 21 | A07 | 中 | N・D | 13 桁の価格で 1 円消える（1000000000001 と 1000000000000 が同じ） | 税・割引を Number の掛け算で計算し、丸める前の誤差で 1 円ずれた | Decimal・Rational、Money（通貨の単位で丸める） | app.js：openPriceTool（run）・exactDec・roundExact | test-priceexact210、パイロットの網 tests/refactor/price-split.cjs | UNIT-money、ORACLE/price（BigInt の分数で） | 直し 確認済み（前 3/6 → 後 6/6）／仕組み 未確認（パイロットで値段を Decimal に。未統合。roundExact の Number の戻り値は QRF-04） |
| 22 | A08 | 低 | N | 元利均等で極めて小さい正の利率に負の利息・空欄 | 元利均等の式を (1 + r)ⁿ の Number で計算し、とても小さい r で打ち消した | ApproximateValue（近似と印を付け、正しい桁を確かめる）、計算法（expm1・log1p）、ORACLE | app.js：openLoanTool（run）・balAt | test-loan210 LO01〜LO03 | ORACLE/loan（BigInt の有理数で返済額） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 23 | A09 | 低 | V | 範囲外の日付が NaN のまま表示 | 日付の範囲（年 100〜9999）を確かめず、Date の NaN を表示した | FieldPolicy（日付の欄の範囲） | app.js：openDateTool（run）・dateText・dateIn | test-datetool210 DT03・DT03b・DT04 | NET-IN/date（範囲の外） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 24 | A10 | 高 | E | 根号に続く pi を p と i に分ける（laplace(√pi*t,t,s) → i·√p/s²） | Giac に渡す変換で、√ のあとの名前を 1 文字ずつに分けた（字句の決まりが変換ごとに違う） | EngineGate の前の式の部品（字句で扱う）、UNIT-cas | cas.js：tr（変換） | test-casinput210 CI05 | UNIT-cas（√ のあとの pi・名前） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 25 | A11 | 高 | S | 履歴の編集で厳密な形だけ今の角度を使う（x ≈ −1.976…x） | 履歴の編集で、厳密な形の計算し直しだけが今の角度（共有の設定）を読み、行の角度を使わなかった | SettingsSnapshot（行が持つ設定の写しで計算し直す）、HistoryRow（angle） | app.js：exactAgain・ansAgain・fixIntegral・previewFor | test-casinput210 CI06（模擬） | UNIT-history（行の角度で計算し直す） | 直し 確認済み（模擬で前 [rad, deg] → 後 [rad, rad]）／仕組み 未実施 |
| 26 | R3-01 | 高 | R・P | 計算メモの CSV を追記すると #1 の参照先が変わる（(7)*2 が (100)*2） | 計算メモの CSV の追記で、番号の付け直しと参照の書き換えを別々の所で行った | RowIdentity と番号の付け直しを 1 か所に（計算メモにも） | app.js：importLines・importParse・noteRenumber | test-notecsv210 NC05 | NET-RT/notes（追記のあとの #n） | 直し 確認済み（前 200 → 後 14）／仕組み 未実施 |
| 27 | R3-02 | 高 | O | 計算メモの貼り付けでカーソルの右の文字が消える（300 行目） | 貼り付けで、置き換える範囲を行の長さで決め、カーソルの右の文字を消した | 仕組みでは防げない（O）。画面の試験とチェックリスト | app.js：lineRow（計算メモの行の編集） | test-notepaste210 | なし（チェックリストの「貼り付け」） | 直し 確認済み（前 4/6 → 後 6/6）／仕組み 対象外（O） |
| 28 | R3-03 | 中 | P | 自社の表を CSV にすると 298〜300 行で読み戻せない | 自社の表の CSV の書き方と読み方が対になっておらず、大きな表（298〜300 行）を読み戻せなかった | Codec（MemoTableCsv を対で、書く前に読み戻す） | app.js：noteOwnTable・importParse | test-notecsv210 NC02 | NET-RT/notes-table（上限の行数） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 29 | R3-04 | 高 | E | 計算メモで名前を置き換えた後に単位名も置き換える（距離 * 4 が (5 (2)) * 4 = 40、正しくは 20 m） | 計算メモの名前の置き換えを文字の置き換えで行い、単位名まで置き換えた | 式を字句で扱う部品、UNIT-notes | app.js：noteExpand | test-notenames210 | UNIT-notes（単位名と同じ名前の変数） | 直し 確認済み（前 2/3 → 後 3/3）／仕組み 未実施 |
| 30 | R3-05 | 高 | N | グラフの小さな重み（1e-7）を 0 にし、最短経路と負の閉路の判定が変わる | グラフの重みを Number で読み、小さい重み（1e-7）を許容差で 0 にした | Decimal（打った 10 進の文字から）、lint-numbers（固定の許容差も数える） | it.js：graphParse・grDecText・grDone | tests/it-review/graph.cjs GS06（3,000 件で不一致 0） | NET-IN/it-graph | 直し 確認済み（前「距離 0」→ 後 0.0000002、GS06 不一致 0）／仕組み 未実施 |
| 31 | R3-06 | 高 | A | 目的地に届かない負の閉路のために有限の最短経路を否定する | 負の閉路の判定で、目的地に届くかを確かめなかった | 仕組みでは防げない（A）。ORACLE（別の実装と比べる GS06・GS08） | it.js：grBellman・cycleFrom・negTo | tests/it-review/graph.cjs GS06・GS08 | なし（GS06・GS08 を CI に入れる） | 直し 確認済み（前「最短経路はありません」→ 後「距離 5」、GS06・GS08 不一致 0）／仕組み 対象外（A） |
| 32 | R3-07 | 確認→高 | E | 単位換算で式全体に単位が掛からない（2 + 3、m → cm が 300 + 200 m⁻¹、正しくは 500 cm） | 単位換算で、式全体ではなく最後の項だけに単位を掛けた（かっこで包まずに文字をつないだ） | 式を組む部品（文字のつなぎ合わせをしない）、UNIT-gate | app.js：openConverter（whole） | test-convwhole210 | UNIT-gate（式を組むときのかっこ） | 直し 確認済み（前 1/4 → 後 4/4）／仕組み 未実施 |
| 33 | R3-08 | 中 | V | 負の重みの辺の CSV を頂点名の誤りとして拒む | グラフの CSV で、負の重み（−）を頂点名として読んだ（数の読み方が道具の中で別） | FieldPolicy・readAmount（−、小数コンマ、区切りを 1 か所で） | it.js：graphParse・cells・csvRow | tests/it-review/graph.cjs GS05 | NET-IN/it-graph-csv | 直し 確認済み（前は誤りの文だけ → 後は答え、GS05）／仕組み 未実施 |
| 34 | R3-09 | 高 | P | 外部 CSV の先頭の見出しが # の時、表の行と列を誤って除く | 外部 CSV の先頭の # を自社の表の印として扱った（形式の判定が 1 文字の印に頼る） | Codec（形式の判定を decode の版と印で 1 か所） | app.js：importParse・importLines | test-notecsv210 NC01・NC04 | NET-RT/notes-csv（# で始まる見出し） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 35 | R3-10 | 確認 | E | 自動認識で x-1 を x = −1 にする | 自動認識が、英字の名前の引き算（x-1）を方程式の答え（x = −1）にした | 仕様の決めごと（D-035）、UNIT-notes | app.js：計算メモの自動認識（tail） | test-notesd035210 ND01・ND02 | なし | 直し 確認済み（前 1/2 → 後 2/2）／仕組み 対象外（仕様） |
| 36 | R3-11 | 中 | R | 行の挿入でコメントの中の注文番号まで変わる | 行の挿入で番号を書き換えるとき、コメントの中の #n まで書き換えた（字句の区別なし） | RowIdentity と参照の書き換えを字句で 1 か所に | app.js：noteRenumber・importLines | test-notecsv210 NC06 | UNIT-notes（コメントの中の #） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 37 | R3-12 | 確認 | R | エラーの行をまたいだ ans、合計、再定義 | エラーの行をまたいだ ans・合計・再定義の決まりがなかった | 仕様の決めごと（D-035）、HistoryRow（エラーの行） | app.js：計算メモの run・failed・depErr | test-notesd035210 ND03〜ND08 | なし | 直し 確認済み（前 2/6 → 後 6/6）／仕組み 対象外（仕様） |
| 38 | R3-13 | 確認 | V | 燃費の換算では式（1/3、2 + 3）を受け付けない | 燃費の欄を数だけの欄として読み、式を受け付けなかった（欄の種類が定義にない） | FieldPolicy（数の欄・式の欄を欄ごとに宣言） | app.js：openConverter（燃費） | test-fuelexpr210 | NET-IN（式の欄に 1/3・2 + 3） | 直し 確認済み（前 2/4 → 後 4/4）／仕組み 未実施 |
| 39 | R4-01 | 高 | D | 統計の 2 つの値（最小値 / 最大値など 5 種）を履歴に残すと「2 / 8」の割り算になり、#n で誤答（(2 / 8)+1 = 1.25） | 2 つの値の行を「a / b」の文字で履歴に残し、#n がそれを割り算として計算した | Result（kind と値を分けて持つ、valueForNext） | app.js：openStatsTool（run・row2）・resultSheet | test-stattwo210 | NET-SHOWN/stats（#n の値） | 直し 確認済み（前 1/5 → 後 5/5）／仕組み 未実施 |
| 40 | R4-02 | 高 | A | 二項分布の分位点が 1 以上ずれる（n=10001、p=q=0.5 で 5001、正しくは 5000。指示役が厳密に検算） | 二項分布の分位点を近似で求め、境目で 1 ずれた | 仕組みでは防げない（A）。ORACLE（厳密な累積で検算） | app.js：distDiscreteQuantile・binomExactAtLeast | test-statnum210 SN01、tests/stats/quantile-check.cjs | ORACLE/dist（n と p を変えた厳密な分位点） | 直し 確認済み（前 1/4 → 後 4/4）／仕組み 対象外（A） |
| 41 | R4-03 | 高 | L・V | 統計で指数表記（1e-3、2e-3）だけ合計 0、平均 0.00 と表示 | 統計の数の読み方（statVal）が指数表記を読まず、0 として計算した | FieldPolicy・readAmount（指数を欄ごとに許す） | app.js：statVal | test-statnum210 SN02 | NET-IN/stats（1e-3、2E-3） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 42 | R4-04 | 高 | P | 見出しのない CSV（東京,10 …）で最初の行が消える | 見出しのない CSV で、最初の行を見出しとして捨てた（見出しの判定が値を見ない） | Codec（StatsCsv の decode で見出しを判定し、捨てる行を知らせる） | app.js：takeCsv・headAt | test-statcsv210 | NET-RT/stats-csv（見出しなし） | 直し 確認済み（前 2/5 → 後 5/5）／仕組み 未実施 |
| 43 | R4-05 | 高 | A | x がすべて同じでも回帰直線を出す（0.01〜0.99 の 99 組中 21 組） | x がすべて同じ（分散 0）ときに回帰を止める確かめがなかった | 仕組みでは防げない（A）。性質の試験（退化したデータ） | app.js：statModels・statLine | test-statnum210 SN03 | UNIT-stats（退化したデータで回帰なし） | 直し 確認済み（前 × → 後 ○）／仕組み 対象外（A） |
| 44 | R4-06 | 高 | N | 回帰の小さな傾きを予測から消す（y = x + 10¹¹ で傾き 0、R² = −6） | 回帰の小さな傾きを、固定の許容差で 0 にした | ApproximateValue（正しい桁を持つ）、lint-numbers（固定の許容差） | app.js：statModels・polyExpr | test-statnum210 SN04 | NET-IN/stats（y = x + 10¹¹） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 45 | R4-07 | 高 | N | 大きな x（時刻など）の 2 次回帰で予測が変わる（予測 0、R² = −2） | 2 次回帰を原点の周りの Number で計算し、大きな x で打ち消した | ApproximateValue と計算法（中心の周りで計算）、ORACLE | app.js：statModels・statPoly・polyExpr | test-statnum210 SN05 | ORACLE/stats（mpmath で 2 次回帰） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 46 | R4-08 | 中 | N | 並べ方で合計が変わる（1e16, 1, −1e16 の合計 0、正しくは 1） | 合計を Number で順に足し、並べ方で結果が変わった | 精度の約束（補正つきの足し算 statSum）、性質の試験 | app.js：statSum | test-statnum210 SN06 | UNIT-stats（並べ替えても同じ合計） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 47 | R4-09 | 中 | V | 統計への貼り付けで 2,001 行目から黙って切り捨てる | 貼り付けの行数の上限を黙って当て、2,001 行目から捨てた | FieldPolicy の 3 つの答え（黙って切らない。上限は知らせて確かめる） | app.js：openStatsTool（readSheet・update・replaceTable） | test-statguard210 | NET-IN/stats-paste（上限 ±1 行） | 直し 確認済み（前 1/11 → 後 11/11）／仕組み 未実施 |
| 48 | R4-10 | 中 | T | 日付の「今日」ボタンが 4 言語（fr、it、id、pt-BR）で自分の入力を拒む | 「今日」の語の比べ方で、言語ごとのアポストロフィの形が訳と入力で違った | 訳のキーの検査、NET-LANG | app.js：parseDate・isToday | test-datetool210 DT01・DT02 | NET-LANG/date（10 言語の「今日」） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 49 | R4-11 | 中 | N | IT 道具の 10 進の有効桁数で (−2)^3 が計算不能、ln(1) が 0 でない | IT の道具の 10 進の有効桁数を Number の計算に頼った（実行環境で結果が違う） | Decimal（10 進の文字で丸める） | it-num.js：exDec・dNum・dInt | tests/it-review/num.cjs NE01・NE02 | NET-IN/it-num | 直し 確認済み（前「—」→ 後 −8・0、1〜30 桁）／仕組み 未実施 |
| 50 | R4-12 | 中 | T | 別の式にも「e の級数を 5 項で打ち切った」と解説する | 解説の文を、式の形を確かめずに出した | 仕組みでは防げない（T）。試験 | it-num.js：eTerms・eRest | tests/it-review/num.cjs NE03 | なし | 直し 確認済み（NE03）／仕組み 対象外（T） |
| 51 | R4-13 | 中 | T | 0/0、1/0、(−1)^0.5 をすべて「オーバーフロー」と説明する | 誤りの種類を区別せず、1 つの文（オーバーフロー）で説明した | 仕組みでは防げない（T）。試験 | it-num.js：exFloat・compute | tests/it-review/num.cjs NE04 | なし | 直し 確認済み（前「オーバーフロー」→ 後「ゼロ除算」ほか、NE04）／仕組み 対象外（T） |
| 52 | R4-14 | 中 | N | 固定の許容差でヒストグラムの度数と箱ひげ図の外れ値が変わる | 階級の端と外れ値の柵を、固定の許容差で決めた | Decimal（端を 10 進で）、lint-numbers（固定の許容差） | app.js：drawChart・binOf・edge | test-statstol210 ST01〜ST03 | UNIT-stats（端ちょうどの値） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 53 | A03-a | 高 | L | 平均取得単価の複数行の欄で、数の書き方をピリオド→コンマにすると「1,200 100」が 1.2 × 100（120,000 円が 120 円） | 複数行の欄で書き方の変換を文字全体に当て、行の区切りの空白と桁の区切りを取り違えた | FieldPolicy（欄ごとの書き方）、Codec（道具の欄を書き方つきで） | app.js：convertBox・toolSaved・numFmtTools・heldBox | test-toolnumlines210、test-roundedvalues210 RV01、check5 A03-a | NET-LANG/tool-boxes（複数行の欄） | 直し 確認済み（前 2/8 → 後 8/8）／仕組み 未実施 |
| 54 | A03-b | 中 | L | 同じ変換で日付の「R8.11.19」が「R8,11,19」になり受け付けない | 日付・時刻の欄まで数の書き方で変換した（欄の種類がない） | FieldPolicy（欄の種類：日付・時刻は数の変換をしない） | app.js：convertBox・numFmtTools | test-toolnumlines210 TL05、test-roundedvalues210 RV02、check5 A03-b | NET-LANG/tool-boxes（日付・時刻の欄） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 55 | R5-01 | 高 | N | 維持率がちょうど設定ラインの時、上段「下回っています」（99 件中 3）と下段「株価によらず下回ります」（96）が食い違う | 上段と下段で別々の Number の比べ方をし、ちょうどの時に食い違った | Decimal（比べる関数を 1 か所に） | app.js：openMarginTool（run）・decOf・decCmp | test-margin210、check5 R5-01 | ORACLE/margin（ちょうどの値） | 直し 確認済み（前「下回っています」→ 後「ライン上」）／仕組み 未実施 |
| 56 | R5-02 | 高 | D | 目標平均取得単価の逆算で、表示した価格を使うと目標に届かない（86.67 以下 → 90.0025。2,000 通り中 773） | 逆算した価格を表示の桁で四捨五入し、目標に届かない値を出した（丸めの向きが目的に合っていない） | Result（rounding の向きを目的で決める） | app.js：openAvgCostTool（run）・decDivText | test-avgtarget210、check5 R5-02 | ORACLE/avg（代入して目標に届くか） | 直し 確認済み（前 86.67 → 後 86.66）／仕組み 未実施 |
| 57 | R5-03 | 中〜高 | S | 例のボタンが前の「詳しく」の値を引き継ぐ（1,458 円が 729 円、23.33 % が 17.50 %） | 例のボタンが一部の欄だけを決め、前の「詳しく」の欄の値が残った | §5 の機能ごとの状態（例は全部の欄を決める） | app.js：simpleTool（showTry・fillWith・reload） | test-review5tools210 TR03・TR3b、check5 R5-03 | UNIT-tool（例のあとの全部の欄） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 58 | R5-04 | 中 | V | 値段の道具：隠れた「続けて割引」の誤りが税抜の計算を止め、誤りの場所も違う | 隠れた欄の誤りが計算を止め、誤りの場所も別の欄を指した | FieldPolicy の 3 つの答え（隠れた欄は読まない、誤りはその欄に） | app.js：simpleTool（showExtra）・openPriceTool | test-review5tools210 TR04、check5 R5-04 | NET-IN/price（隠れた欄） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（パイロットで値段の欄を readAmount に。未統合） |
| 59 | R5-05 | 中 | D・N | 元利均等の返済表で最終残高が残る（年率 50 %・100 年など 90 件中 34） | 返済表の残高を前の残高から Number で引き続け、誤差が最終残高に残った | ApproximateValue と計算法（残り回数から直接）、ORACLE | app.js：openLoanTool（run）・balAt | test-moneytables210 MT01（90/90） | ORACLE/loan-table | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 60 | R5-06 | 中 | P | CSV の「全部の桁」が返済・積立・運用の表に効かない（合計 996 と 1,000） | CSV の「全部の桁」の設定を、返済・積立・運用の表が見ていなかった（表ごとに書き方が別） | Codec（道具の表の CSV を 1 つに） | app.js：openLoanTool・openSavingsTool・openYieldTool（表の run） | test-moneytables210 MT03 | NET-RT/tool-tables（全部の道具の表） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 61 | R5-07 | 中 | V | 整数の欄で 0 に近い端数が通る（「100 0.0000000001」で 0 株、1 株 100 億円） | 整数の欄で、小数点のあとの 0 でない端数を確かめなかった | FieldPolicy（整数だけ・1 以上）、Count | app.js：countExact・shareCount・buyLines | test-intfields210 IF01・IF02、check5 R5-07 | NET-IN（全部の整数の欄に 100 0.0000000001） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 62 | R5-08 | 中 | A | 割合の売却手数料 100 % 以上で損益ゼロの価格が空欄・負 | 割合の手数料が 100 % 以上の場合を考えていなかった | 仕組みでは防げない（A）。FieldPolicy の範囲（max）で止める | app.js：openPnlTool（run）・feeOf | test-pnlfee210 PF01・PF03・PF04、check5 R5-08 | NET-IN/pnl（100 % 以上） | 直し 確認済み（前 × → 後 ○）／仕組み 対象外（A） |
| 63 | R5-09 | 中 | L | 英語・ピリオドで値段欄の入力例「e.g. 19,99」が使えない | 入力例を決まった文字で書き、画面の数の書き方で出さなかった | SettingsSnapshot（例も nf で作る）、NET-LANG | app.js：simpleTool（例の文） | test-review5tools210 TR09、check5 R5-09 | NET-LANG/examples（全部の例が読めるか） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 64 | R5-10 | 中 | T | 外国株の例で「USD」と書いたボタンが EUR を入れる | 例のボタンの文字と入れる値を別々に書き、食い違った | 仕組みでは防げない（T）。例の文字と値を 1 つの表から作る | app.js：openFxStockTool（例） | test-review5tools210 TR10、check5 R5-10 | NET-LANG/examples | 直し 確認済み（前 × → 後 ○）／仕組み 対象外（T） |
| 65 | R5-11 | 確認 | S | 再計算待ちの間に古い結果を履歴に残せる（待ちを人為的に入れた模擬） | 再計算待ちの間に、古い結果のまま「履歴に残す」を受け付けた（入力で世代を上げていない） | Latest（入力で世代を上げ、古い結果を使わない） | app.js：simpleTool（run の世代） | test-review5tools210 TR11（実画面）、check5 R5-11 | RACE/tools（全部の道具） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 66 | R5-12 | 仕様 | D | 単価を履歴に残すと表示の丸め（33.3）が確定値になる | 履歴に残す値を表示の文字から取った | Result（valueForNext）、ShownRecord | app.js：keepResult・openUnitPriceTool・resultSheet | test-unithist210 | NET-SHOWN（全部の道具） | 直し 確認済み（前 99.9 → 後 100）／仕組み 未実施 |
| 67 | R6-01 | 最優先 | L・P | 保存した統計の表が書き方の変更で 1,000 倍・1,000 分の 1（3579 → 3.579） | 統計の表を表示の書き方の文字で保存し、今の書き方で読み直した | Codec（内部の形で保存）、SettingsSnapshot | app.js：openStatsTool（save）・statTextTo・statsAmbiguous | test-statfmt210、check6 R6-01 | NET-LANG/saved（統計のほかの保存した欄） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（統計だけ。ほかの保存した欄は未確認） |
| 68 | R6-02 | 最優先 | L・P | 統計の CSV で 2 列目から小数点が消える（小数点コンマで 1.5 → 15） | 数を文字にする規則（書き出し）と文字を数にする規則（読み込み）が 1 か所になく、列ごとに別だった | Codec（StatsCsv を対で、書く前に読み戻す J6-03 を全部の CSV に） | app.js：statCsvRows・statPlain・saveTableCsv | test-statcsvpoint210、test-review6-top210 RB02、check6 R6-02 | NET-RT（全部の CSV で書く前の読み戻し） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（書く前の読み戻しは統計の CSV だけ） |
| 69 | R6-03 | 高 | P・D | 単価の行を CSV に通すと #n の値（100/3 → 33.3）と ans の対象が変わる | CSV に表示の値だけを書き、正確な値（input）を書かなかった | Codec（行の全部の欄）、Result（valueForNext） | app.js：historyCsv・parseHistoryFile・readHistoryFile・histValueFits | test-csvkept210、check6 R6-03 | NET-RT/history（道具の行の #n と ans） | 直し 確認済み（前 99.999 → 後 100）／仕組み 未確認（読み戻しの一致を 12 桁の Number で比べる所が残る） |
| 70 | R6-04 | 最優先 | R・P | 履歴 CSV の追加で、同じ分・同じ式で答えが違う行を同一視して捨て、後の参照が変わる（#2*2 が計算し直して 4） | 行の同一性を式と時刻で決め、保持する値（答え、近似か、種類）を比べなかった | RowIdentity | app.js：histFileSame・histSameLine・histAnswerKey・readHistoryFile | test-csvappend210、test-review6-top210 RB01、check6 R6-04 | NET-RT/history-append、UNIT-history（RowIdentity の性質） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（CSV の追加だけ。JSON の追加・置き換え・元に戻すは未確認） |
| 71 | R6-05 | 高 | D | 回帰式を履歴に残すと #n が y だけ（(y)+1） | 回帰式の行の値に式の左辺まで入れた | Result（kind = formula と右辺）、valueForNext | app.js：openStatsTool（row）・keepResult・historyCsv・parseHistoryFile | test-fitkept210、check6 R6-05 | NET-SHOWN/formula（式を残すほかの道具） | 直し 確認済み（前 y + 1 → 後 2x + 1）／仕組み 未実施 |
| 72 | R6-06 | 高 | D | 税込額を表示の桁で丸めた 1,600 が #n の値（正しくは 1,648） | 表示の文字と次の計算の値を 1 つの入れ物で持たず、表示で丸めた値を保存の値にした | Result（exact・shown・rounding・byUser）、valueForNext | app.js：keepResult・openPriceTool（run）・shownRoundNote・histValueFits | test-priceshown210、check6 R6-06 | NET-SHOWN（全部の道具で表示の桁を変えても #n が同じ） | 直し 確認済み（前 1601 → 後 1649）／仕組み 未確認（keepResult の比べ方に Number が残る：QRF-01） |
| 73 | R6-07 | 高 | N | 統計・分布の式で入力を有効 12 桁に切る（合計 1 の式が 0、normdistinv(1, …)） | 式を作る関数が Number の有効 12 桁の書き方（exprNum）を使った | Decimal（打った文字のまま式へ）、lint-numbers（exprNum も数える） | app.js：openStatsTool（run・list・plainNum）・distExpr | test-statsreview6 SR07、check6 R6-07 | NET-IN/expr-digits（exprNum を使う全部の所に 13 桁と 17 桁） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施（exprNum は 180 か所） |
| 74 | R6-08 | 高 | N | 西暦の x の指数・累乗回帰で予測と R² が NaN | Number のあふれを考えず、原点の周りで指数・累乗の回帰を計算した | ApproximateValue と計算法（平均の周り）、ORACLE | app.js：statModels | test-statsreview6 SR08、check6 R6-08（211 通り） | ORACLE/stats（西暦・大きな x のあてはめ全部） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 75 | R6-09 | 中 | N | 同じ値だけで分散が 0 にならない（1.39×10⁻¹⁷） | Number の足し算の誤差で、同じ値だけでも分散が 0 にならなかった | 精度の約束（同じ値は正確に 0）、性質の試験 | app.js：statOne | test-statsreview6 SR09、check6 R6-09（99 通り） | UNIT-stats（同じ値の分散） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 76 | R6-10 | 中 | N | 単位の倍率で相関係数が 0・Infinity | 偏差を 2 乗してからあふれ・下回りを考えなかった | 計算法（最大で割ってから 2 乗）、性質の試験（倍率を変えても同じ r） | app.js：statLine・statR2 | test-statsreview6 SR10、check6 R6-10 | UNIT-stats（10⁻²⁰⁰〜10²⁰⁰ の倍率） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 77 | R6-11 | 高 | N・V | 離散分布の区間が整数の手前で広がる（0.25 のはずが 0.75） | 決まりのない許容差（±10⁻⁹）を区間の端に足した | Decimal（端を正確に）、lint-numbers（固定の許容差） | app.js：runDist | test-statsreview6 SR11、check6 R6-11 | NET-IN/dist（整数の手前の端） | 直し 確認済み（前 0.75 → 後 0.25）／仕組み 未実施（固定の許容差はほかにも残る） |
| 78 | R6-12 | 高 | V | 不正な下限（1.2.3）を空欄と同じ「制限なし」に | 欄の読み取りが「数か、それ以外（＝空）」の 2 つしかなかった | FieldPolicy・readAmount（空欄・数・数でないの 3 つの答え） | app.js：runDist（num） | test-statsreview6 SR12、check6 R6-12 | NET-IN（省略できる全部の数の欄に 1.2.3） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（パイロットで値段・割り勘だけ、未統合） |
| 79 | R6-13 | 中 | P | JSON の復元で表示の桁の設定が落ちる | 復元する設定の一覧に表示の桁の設定が入っていなかった | Codec（BackupJson を対で、設定の全部の項目の行き帰り） | app.js：backupValue・digits | test-backupdigits210、check6 R6-13 | NET-RT/backup（設定の全部の項目） | 直し 確認済み（前 × → 後 ○）／仕組み 未実施 |
| 80 | R6-14 | 中 | N・D | 割り勘で最小単位に合わない額に「ぴったり」の行 | 割り切れるかを Number の許容差で見た | Money（通貨の単位の整数で確かめる）、Decimal | app.js：splitExact・boxNum・openSplitTool（run） | test-splitunits210、check6 R6-14、パイロットの網 | UNIT-money（割り切れの判定）、ORACLE/split | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（パイロットで割り勘を Decimal に。未統合。QRF-03 で exact を足す） |
| 81 | R6-15 | 中 | V・L | 単価の個数「2個3個」「2 3」が 23 | 数字だけを拾ってつなぎ、書き方を確かめなかった | FieldPolicy・readAmount（数 1 つと個数の言葉 1 つ、空白は桁の区切りだけ） | app.js：openUnitPriceTool（amount） | test-unitcount210、check6 R6-15 | NET-IN（全部の個数・数量の欄に 2 3・2個3個） | 直し 確認済み（前 × → 後 ○）／仕組み 未確認（パイロットで値段・割り勘の「2 3」だけ、未統合） |
| 82 | C1 | 観察 | P | CSV から読んだベクトル・行列を入れ直すと [1 2 3] → [123] | 読み戻しで、空白を桁の区切りとして消した | Codec（形を保つ。ベクトル・行列の文字はそのまま） | app.js：historyCsv・parseHistoryFile・histSolFits・histKindCell | test-csvresults210、check6-strict C1 | NET-RT/history（ベクトル・行列・方程式の答え） | 直し 確認済み（前 [123] → 後 [1 2 3]）／仕組み 未実施 |
| 83 | FE-01 | 高 | E・N | 最終評価：定積分でエンジンが 15 桁で「a±b」や近似の 0 を返し、そのまま表示（評価専用 3 問が誤答） | エンジンの答えを、使う前に確かめる入口がなかった（幅の大きさ、正しい桁が残っているか） | EngineGate（±の幅・桁不足・近似の 0 を確かめ、桁を上げて計算し直す） | app.js：settleLoss・pmRight・lossFound・casTry・giacPairExact・withGiac | test-intervalanswer210 IA01〜IA09 | ENG-FAKE（道具がエンジンに聞く全部の所で桁を失う模擬） | 直し 確認済み（IA 前 1/9 → 後 10/10、評価専用 200 問で誤答 3 → 0）／仕組み 未確認（計算の欄だけ。道具の受け口は未確認） |

## 数えた結果

- 行の数：**83**（分析の §6 の 83 件と同じ ID、重なりなし、抜けなし）。主の種類の数は分析の §2 と同じ：N 16、P 11、R 9、V 9、L 8、E 7、D 7、A 6、S 5、T 4、O 1（合計 83）。
- 直しの確認：確認済み 83、未確認 0、未実施 0。
- 仕組みの確認：確認済み 0、未確認 13、未実施 58、対象外 12。

### 種類ごとの、防ぐ仕組みと状況

| 主 | 件数 | 主に防ぐ仕組み（第 7 版） | 仕組み 確認済み | 未確認 | 未実施 | 対象外 |
|---|---|---|---|---|---|---|
| N 数値変換・精度 | 16 | Decimal・Rational・ApproximateValue、lint-numbers、計算法の約束 | 0 | 2 | 14 | 0 |
| P 保存・復元 | 11 | Codec・SafeStore | 0 | 1 | 10 | 0 |
| R 履歴の参照 | 9 | HistoryRow・RowIdentity・HistoryStore、Result | 0 | 2 | 6 | 1 |
| V 入力検証 | 9 | FieldPolicy・readAmount（3 つの答え）、Count | 0 | 3 | 6 | 0 |
| L 数の書き方の読み取り | 8 | FieldPolicy・readAmount、SettingsSnapshot（数の書き方）、Codec（書き方つきの保存） | 0 | 3 | 5 | 0 |
| E エンジン・Giac の受け渡し | 7 | EngineGate、式を組む部品 | 0 | 1 | 5 | 1 |
| D 表示と計算の値・丸め | 7 | Result（valueForNext、rounding）、ShownRecord | 0 | 1 | 6 | 0 |
| A 数学の境界条件・計算方法 | 6 | 仕組みでは防げない：ORACLE、性質の試験、チェックリスト | 0 | 0 | 0 | 6 |
| S 状態・非同期・設定 | 5 | Latest、SettingsSnapshot、§5 の状態の整理 | 0 | 0 | 5 | 0 |
| T 文言・言語ごとの表示 | 4 | 仕組みでは防げない：訳のキーの検査、NET-LANG | 0 | 0 | 1 | 3 |
| O 画面の操作 | 1 | 仕組みでは防げない：画面の試験、チェックリスト | 0 | 0 | 0 | 1 |

### 読み方

- 直しは 83 件すべて、その場所で前後を確かめてある（2.1.0 の全体試験にも入っている）。
- **仕組みで確かめ終わったものは 0 件**。仕組み（第 7 版の部品）は、パイロット（値段・割り勘）で一部を作り、未統合。2.1.0 の中にある「その道具だけの仕組み」（統計の CSV の書く前の読み戻し J6-03、計算の欄の EngineGate にあたる settleLoss、CSV の追加の行の同一性）は「未確認」にした：同じ型が別の場所に残っている（M5 横展開しない、分析の §4）。
- 「対象外」は A・T・O と仕様の決めごと（D-035）。この型は仕組みでは防がないので、独立した期待値（ORACLE）、10 言語の試験、チェックリストで防ぐ。
- 第 7 版の §6 の段ごとに、この表の「仕組み」の列を「確認済み」に変えていく。段の関門（§7）で、その段で扱う種類の行が全部「確認済み」か「対象外」になっていることを確かめる。

## 更新の決まり

- 新しい不具合は、[defect-record-template.md](defect-record-template.md) の 9 項目を書いたあと、この表に 1 行足す（ID、主・副、根本原因、防ぐ仕組み、対象、試験、確認の状況）。
- 仕組みの状況を変えるときは、確かめた試験の名前と結果（件数と終了コード）を、その行の「確認の状況」に書く。流していない試験を「確認済み」にしない。
- この表の数（83 行、種類ごとの件数、状況ごとの件数）は、表を直したあとに数え直す。行の数は `grep -c '^| [0-9]* | ' handoff/quality/defect-prevention-matrix.md`（今は 83）。
