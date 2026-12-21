# fix/engine-names-221：T2b（エンジンに「式が使う名前」を答えさせ、行の計算し直しに使う）（QCalc実装、2026-12-22）

- 担当：QCalc実装。
- 依頼：レビュー担当 12-22 06:37【１】（オーナーの決定）。QCalc実装2 の記録 fix-lex-superscript-221.md の T2b の案 (a)。
  - エンジンに「式が使う名前（変数・関数・ans）」を答えさせる命令を、K9 の表に足す（pure、何も残さない）。
  - 行の計算し直しは、lex でなくその答えを使う。聞くのは行を残すときに 1 回で、入力のたびには聞かない。
- 先に試験：QCalc実装2 の test-lexkinds221 の既知 21 式（zqπ、ansα など）が、直した木で通ること。エンジンの 20 万桁とサニタイザーは前後で比べる。
- 基点：fix/giac-settings-221（4b17a3ea：R1・T1）に、integration/2.2.1（95489d63：T3）と fix/lex-superscript-221（66320074：R2・T2）を合わせた 89b07bee。
  - T2b は R2 の試験（test-lexkinds221）と、T1 の計算エンジン（命令 state、SD28）の上に足す。計算エンジンの .so を両方の枝で作り直すとぶつかるので、ここで合わせた。
- コミット：
  - 38e7832d：試験を先に入れた（engine-defs SD29・SD26・SD01、core lex.test、test-engineuses221、test-lexkinds221 の読み方、サニタイザーの依頼）。
    - test-lexsup221 の = の押し方もここで変えたが、integration の 2b97fc22（text-ok の印）とぶつかったので、31054620 の合わせで integration のものにした。
  - 25eb757f：移すだけ。defName（行が定義する名前）を core の lex に、そのまま移した。
  - 058026fc：T2b の本体（エンジンの命令 uses、ページの askUses と lineUses）。
  - 31054620：integration/2.2.1 2b97fc22（R2・T2 が入った）を合わせた（CI の merged が test-lexsup221 のぶつかりで止まったため）。
  - 8efa1148：lex.test に 2 行（mutate で生き残った indexOf(n) <= 0 を殺す）。
  - この記録と、聞く時を保存の 1 s 後にまとめる直し（TK03）。
- 触ったもの：
  - bridge/qalc-engine.cc、app/jniLibs/arm64-v8a/libqalcengine.so
  - core/src/lex.ts（defName、usesText、lineUses）、core/src/history.ts（行の部品 uses）
  - page/app/0070-history.js（askUses）、page/app/0150-a-line-of-the.js（editDependents、計算し直しの繰り返し、ansGone、recalcLine）
  - app/assets/app.js、app/assets/qalc-core.js、core/tools/ratchet-limits.json、handoff/refactor/function-map.md、parts.md
  - tests/phase1/engine-defs.py、core/test/lex.test.ts、core/test/rows.test.ts、tests/ui/test-engineuses221.js（新）、test-lexkinds221.js、tests/ui/invariants-known.json、tests/ci/invariants.sh、tests/sanitize/requests.py

## 9 項目（T2b。中、原因の種類：主 E、副 R）〔完了〕

1. 発生原因：
   - エンジン（libqalculate 5.13.2、Calculator-parse.cc）は、知らない語を、その中の知っている名前に分けて読む。
     - zqπ は zq × π、bqub は bq × ub、ansα は ans × α、Ａzq（全角）は A × zq。
   - ページ（QalcCore.lex）は、語を 1 つの名前と読む。
   - そのため、行を直して「下の行も」計算し直すとき：
     - zq を直しても、zqπ・bqub の行は計算し直されなかった（答えが古いまま残る）。
     - ansub + bq の行は、bq を通して計算し直されるが、ansub の ans はその行の ans でなく、エンジンの今の ans を使った（73 が 45 になった。正しくは 75）。
   - 処理：page/app/0150 の editDependents と計算し直しの繰り返し（QalcCore.lex.namesIn・ansIn）、withAns（lex.replaceAns）。
2. 根本原因：
   - 読み手が 2 つあり、同じ文字を違って読む（付録 C の型 T2）。
   - lex はエンジンの名前の一覧を持たないので、エンジンと同じ読み方は作れない。
3. 既存の試験で見つからなかった理由：
   - 計算し直しの試験は、名前を空白や記号で区切った式（bq + 1、ans × 2）だけだった（M2：決めた例だけを見る型）。
   - T2 の test-lexkinds221（QCalc実装2）で初めて見つかり、21 式を「要判断」で既知に載せた。
4. 暫定対策：なし。
5. 恒久対策：
   - (a) 誤った値を作らせない仕組み（058026fc）：
     - エンジン：命令 uses（K9 の表で pure：:= と save は断る。何も計算せず、何も残さない。見張りの下）。
       - 式を calc と同じに読み（"to" の前まで）、使う変数と関数のすべての名前と、ans … ans5 の番号を返す。
     - ページ：行を残したとき（新しい行、直した行、計算し直した行）に 1 回だけ聞き、行に uses として残す（0070 の askUses）。
       - 入力のたびには聞かない。答えを待つ間に行が変われば、新しい形でもう 1 回聞く。
       - 最後の保存から 1 s 後にまとめて聞き（計算し直しの間には聞かない）、全部の答えの後に 1 回だけ保存する。
         - 最初の形（答えのたびに、遅らせる保存）では、聞き終わるまで履歴の保存が延びた（test-histtablek220 TK03 で見つかった：下の 8）。
       - この起動より前の行（変わっていないもの）は、一度にまとめては聞かない。今までどおり lex だけで読む。
       - uses は、行を直すと消える部品（EDIT_KEYS）。直した後にもう 1 回聞く。
     - 計算し直し（editDependents、その繰り返し、ansGone）は QalcCore.lex.lineUses を使う：lex の読みとエンジンの答えを合わせる。
       - 合わせるので、計算し直しが多くなることはあっても、少なくはならない（多くても値は変わらない）。
     - 文字に見えない ans（ansub の ans：hidden）は、値を文字に入れられない。
       - 計算し直しの前に、その行の ans の値をエンジンに渡す（set_ans。ans だけ。ans2〜ans5 は 9 に書く）。
   - (b) 確定・保存を止める仕組み：なし（計算し直しの答えは、今までどおり行に入る）。
   - (c) 回帰試験：7 に書く。
6. 横展開：
   - 入力中のプレビュー、行を直している間のプレビュー、ans を含むかの判定（0030 の ANS、0110 の hasAns、0400 の usesLine）は、打っている文字を lex で読む（聞かない決まりのため）。変えていない。
   - #n は、ページ自身の書き方で、エンジンには届かない（エンジンでは # はコメントの始まり）。lex の読み（refsIn）のまま。エンジンに聞く文字では (1) に置き換える。
7. 再発防止試験（前の木＝89b07bee で落ち、直した木で通る）：
   - engine-defs SD29：
     - uses の答え：zq29π・2zq29・zq29x・ans2x・f29(2) + ans。文字の中（"zq29"）は名前にならない。
     - := は断る。状態は前と同じ（SD28 の比べ）。
     - SD26・SD01（見張りの一覧）に uses。前の木では SD01・SD26・SD29 が落ちる。
   - core lex.test：defName、usesText、lineUses（2 件。前は落ちる）。
   - test-engineuses221（invariants の仕事に足した）：
     - EU01：bqub + 0 が計算し直される（30 → 50）。前は 30 のまま。
     - EU02：ansub + bq がその行の ans で計算し直される（75）。前は 45（エンジンの今の ans）。
     - EU03（対照）：bq + 1 = 6。前も後も通る。
     - EU04：残した行にエンジンの答え（bqub + 0 は bq と ub、ansub + bq は ans 1）。前は落ちる。
   - test-lexkinds221：
     - 名前・ans の行で、エンジンが答えたものは 1 行ずつ残し、計算し直しと同じ読み方（lineUses）で読む。
     - 前の木（KNOWN=none）：T2b の 21 式のうち 15 が落ちる。
       - 残りの 6（zqα、ansα、zqℯ、ℯzq、ansℯ、ℯans）は、ページが残す文字が zq\α、zq e などになり、lex でも読めた。
     - 直した木：71 合格・0 不合格（13 は「エンジンが答えない」で比べない）。既知の LK を空にした。
8. 効果確認：
   - エンジン（電話）：fa263297（T1）→ f509533e（13,341,216 バイト）。
   - engine-defs：PC 版 31/34 → 34/34、電話の版（qemu）34/34。
   - core 176/176。ratchet（exprRegex 163 → 162。awaitWrites 0、lets 124 のまま）、parts、function-map、i18n の確かめは通る。
   - mutate（手元）：lex.ts 95 の変異のうち 83 殺し、12 は前からの「同じ」。生き残った 1 つ（names.indexOf(n) <= 0）は 8efa1148 の 2 行で殺した。history.ts 94 のうち 93 殺し、1 は前からの「同じ」。
     - lex.ts の変異の 1 つが、メモリーを 4.7 GB まで使って OOM で止まった（殺したに数える）。同じ時に流していた全体試験の画面の試験 1 本（vtable122-en）のブラウザーも止まったので、流し直した。
   - 画面の試験（PC 版の新しいエンジン）：test-engineuses221 4/4、test-lexkinds221 71/0、test-lexsup221 2/2。
   - 関係する画面の試験 18 本（ans・履歴の表・計算し直し・メモ。PC 版の新しいエンジンと lossy 2 つ）：129 合格・1 不合格（histtablek220 TK03）。
     - TK03（300 行を直して、途中で止める）：止めた後の保存が、uses を聞き終わるまで延びていた。聞くのを保存の 1 s 後にまとめ、保存を 1 回にして直した（この記録のコミット）。
     - 直した後、ほかの試験と並べて重く流した 1 回は落ちた（計算し直しが時間切れの誤りになり、止めた行と同じ印が付いた）。単独で 2 回流して 2 回とも合格（223・251 行を計算し直し）。直す前の木（8787）でも単独で合格。
     - 直した後に流し直した：test-engineuses221 4/4、test-lexsup221 2/2、test-lexkinds221 71/0。
   - 20 万桁（tests/phase4/precision.sh、qemu）：PASS。答えは基準と同じ。時間 1.72〜2.10 s（前 1.65〜1.76 s。qemu で、ほかの試験と並べて流した）。
   - サニタイザー（tests/sanitize/run.sh、92 の依頼。uses の 3 つを足した）：前（T1 の bridge）と後で同じ。メモリ 0・未定義 0・リーク 0、refcheck 690/693。
   - 流していない環境：実機。
9. 残存リスク：
   - 文字に見えない ans2〜ans5（ans2α など）は、計算し直しでエンジンの今の値を使う（set_ans は ans だけ）。前と同じ。
   - この起動より前に残した行は、直すか計算し直すまで、lex だけで読む（前と同じ読み）。
   - 行を残した後に名前を定義し直すと、その行の uses は残した時の読みのまま。lex の読みと合わせるので、語がそのまま書かれた名前は今までどおり拾う。

## 新しい機能のチェックリスト（命令 uses）

- 何も残さないか：はい。pure（:= と save を断る）。engine-defs SD27・SD28・SD29。
- 時間の上限：はい。見張りの下（5 s、最大 60 s）。20,000 文字の式も 0.26 s（サニタイザーの依頼）。
- 20 万桁・精度：触れない（計算しない。make_opts が変える精度は元に戻す）。20 万桁の試験は PASS。
- 10 言語：文はない（エラーの英文は、ページに出ない）。
- 保存：uses は行の部品（ROW_FIELDS、kind data、ファイルには書かない＝読み込んだ後にもう 1 回聞く）。
- 費用：行を残すたびに、エンジンへの依頼が 1 つ増える（読むだけ。PC で 1 ms 未満）。

## 試験の結果

（流したものだけ。）

| 試験 | 前（89b07bee） | 後 |
|---|---|---|
| engine-defs（PC 版） | 31/34（SD01・SD26・SD29） | 34/34 |
| engine-defs（電話の版、qemu） | — | 34/34 |
| core（node --test） | 2 件が落ちる | 176/176 |
| test-engineuses221 | 1/4（EU03 だけ） | 4/4 |
| test-lexkinds221（KNOWN=none） | 56 合格・15 不合格 | 71 合格・0 不合格 |
| test-lexsup221 | — | 2/2 |
| 関係する画面の試験 18 本 | — | 129/1（TK03）→ 直して TK03 単独 2/2 |
| 20 万桁（qemu） | PASS | PASS |
| サニタイザー（計算エンジン） | 0・0・0、690/693 | 0・0・0、690/693 |
