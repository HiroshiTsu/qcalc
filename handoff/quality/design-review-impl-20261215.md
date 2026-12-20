# 設計の見直し（実装側から、2026-12-15、QCalc実装）

対象：[refactor-design.md](refactor-design.md)（第 6 版）、[design-review-4](design-review-4-20261214.md)、[design-review-5](design-review-5-20261214.md)、[modernization-plan.md](modernization-plan.md)。integration/2.0.1-codex の 2b7fb4f の app.js（33,971 行）と試験の道具に照らし、パイロット（値段・割り勘）で最初に当たる所を中心に、重要な順に 5 件。確かめ方は各項目に書いた（コードを読んだ・Node で動かした）。

## 1. 【高】QNumber が「有限の 10 進の数だけ」では、値段の道具の正確な計算が入らない

- 事実：値段の道具はすでに分数で正確に計算している（app.js 26051〜26069 の `exactDec` と `roundExact`、BigInt の [分子, 分母]）。税込から税抜は 1100 ÷ 1.1、割引は × (1 − d)、どれも途中は有限の 10 進の数にならない。refactor-design §2 の qnum は有限の 10 進の数、それ以外はエンジンの文字（Result.exact）で、JavaScript の中の正確な分数の置き場がない。
- 危ない所：qnum に移すと、途中を丸めるかエンジンに回すことになり、2.1.0 の A07（1000000000001 円が 1 円消えた不具合の直し）が戻るおそれがある。
- もう一つ：`roundExact` の答え `v` は `Number(r × U0) / Number(U1)` で、表示（fmtDigits → jsDigits）も Number を通る。値段の欄に 17 桁の数を入れると、読む所（boxNum が Number を返す）でもう桁が落ちる（Node で確かめた：`Number('12345678901234567')` は 12345678901234568）。
- 直し方：core に有理数（BigInt の分子と分母、既約にしない形でもよい）と「通貨の単位で丸める」を入れ、答えは整数の単位数（BigInt）と 10 進の文字で返す。表示は 10 進の文字から `roundDigits`（文字を受ける。すでにある）で作り、Number を通さない。

## 2. 【高】「設定の写し」の中身が足りない。表示の隠れた出力（digitsSeen）もある

- 事実：値段・割り勘が読む共有の状態は S・NF だけではない。`MONEY()`（地域の通貨と小数の桁。moneyCur に一度だけ覚える）、`LANG`・`JA`（税率の初期値 TAX_RATES、「円」、読点）、画面ごとの表示の桁（`digitsChosen` が store の 'qalc.digits.price' を読む）。さらに `fmtDigits` は、表示した数を共有の配列 `digitsSeen` に積む（I-04「丸める前の値」と `shownBefore` が使う）。これは関数の戻り値に出ない、隠れた出力。
- 危ない所：design-review-5 の写し（数の書き方、角度、桁、言語）だけでは通貨が抜ける。core が表示の文字まで作ると、digitsSeen に積まれず、行をタップしたときの「丸める前の値」が黙って出なくなる。
- 直し方：写しは `{ nf, money: { cur, dec }, lang }` を最小にする。core は値（10 進の文字、整数の単位数、丸め方）と式の文字だけを返し、表示の桁と digitsSeen は外側（ui）の fmtDigits に残す。パイロットはこの形で作る。

## 3. 【高】boxNum が受け付ける書き方は、試作の readNumber よりずっと広い

- 事実：`boxNum`（25611〜25636）は、%、割・割引・割引き（×10）、億・万・千、末尾の 円、株・shares・Aktien・Stück などを受け付ける。値段の割引の例「3割」、ローンの「3000万」はこれに頼っている。一方、空白はどこでも全部消すので「2 3」は 23 になる（D-043 の意地悪な入力の基本セットでは「数でない」にすべきもの）。億・万の道は Number の掛け算（× 1e8）。
- 危ない所：spike/qnum-ts の readNumber に替えると「3割」「1億」がはねられて動きが変わる。逆に boxNum のまま移すと「2 3」の問題も一緒に移る。
- 直し方：欄ごとに許す書き方の表（ReadOptions：% と割、億万千、通貨と株の言葉、指数、整数だけ、0 以上）を core に持たせる。移すコミットでは今の動き（空白を消す、を含む）を写し、「2 3」をはねるのは次の、動きを変えるコミットにする（意図した変更の一覧に書く）。

## 4. 【中】保存の形の一覧に、道具の欄の保存（qalc.tool.<id>）が入っていない

- 事実：refactor-design §2 の codec の対象は、履歴の CSV、統計の CSV、表の CSV、バックアップの JSON。道具の欄は別に `toolSaved`・`convertBox`（25704〜25765）で、打った文字をその時の数の書き方と一緒に保存し（src・hold）、数の書き方を変えると書き直す（A03-a）。書き直せるかの判定は `boxReading` で、中身は `String(boxNum(...))`。
- 危ない所：数の読み方を変えると、保存してある欄が書き直されるか「前の書き方」として止められるかが変わる。網（段 0）の行き帰りの試験にも入っていない。
- 直し方：codec の一覧に「道具の欄（qalc.tool.<id>、書き方つき）」を足す。パイロットの網に「欄を保存 → 数の書き方を変える → 開き直す → 同じ値」を入れる。

## 5. 【中】新しい script を足すと、試験の道具と APK の検査が一緒に直らないと落ちる

- 事実：app.js を Node の vm で直接読む試験が 9 本ある（tests/review6/check6-strict.cjs、tests/phase3/storage.cjs、tests/state-gen/generation.cjs など）。どれも読む script の並びを自前で持っている。tests/phase2/apk.py は index.html の script の並びを決め打ちで確かめる（math3d.js を足したときに 1 通り足した）。
- 危ない所：core の .js を足すと、読み込みを足し忘れた試験は「QalcCore がない」で落ちる（よい）か、試験の中で古い写しを使う（悪い）。CI の「コミットした .js が tsc の出力と同じ」は、TypeScript の版で出力が変わるので、版を固定しないと誤って落ちる。TypeScript 6 は module none・outFile をやめる方向なので、window.QalcCore に出す包みは自前で、決まった形でしか作れない。
- 直し方：index.html の script の並びを読む小さな共通の関数（tests/lib/page-scripts.cjs）を作り、vm の試験はそれで読む（パイロットでは、値段・割り勘を動かす check6-strict と新しい網から使う）。apk.py に新しい並びを足す。package.json に typescript と @types/node を版まで固定し、package-lock.json を置く。包みは「export function / export const だけ」を決まりにして、それ以外があれば作るのを止める。

## まとめ

1〜3 はパイロットの形を決めるので、パイロットに入れて作る（有理数と単位の丸め、写し `{ nf, money, lang }`、欄ごとの許す書き方の表）。4 は網に、5 は作る手順と試験に入れる。設計の文書を直すかは指示役の判断にまかせる。
