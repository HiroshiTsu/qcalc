# 2.3.1（60）の Play の「新しいこと」

release-notes.txt：17 言語（今までの 15 に、ストアの掲載情報がある en-IN と hi-IN を足した）、どれも 500 文字以内。Play Console に入れるのはオーナーと一緒に。

**下書き（QCalc実装5、12-27）。** 前の下書き（12-26）から、利用者が見て分かる直しを先にして書き直した。10 言語（en・ja・de・es・fr・it・id・ko・pt-BR・zh-TW）と、その地域の版、hi-IN。文字数は下の節。母語の人の確かめは、まだ。

| 書いた事 | 確かめ方 |
|---|---|
| 70 kg to N（前は 70 N·m/Sv）、aple + 3（前は a × pl × e）を計算せずに知らせる | 2.3.0（730dbd4f）と ce44bf7b の画面に、1 行ずつ打って比べた |
| 6:2（前は 181/30）、5 m 80（前は 400 m）は聞く | 同じ |
| 300 km / 100 kmh = 3 h（前は 833.3 μHz）、0.5 °C/W + 1.2 K/W = 1.7 K/W（前は 274.85）、5 ft in cm = 152.4 cm（前は 387,096 mm³） | 同じ |
| sen(30°)、tg(45°)、min 3, 5、5 ⊕ 3 | 同じ（2.3.0 では、断るか、別の答え） |
| x = 3 または x = 2 | 同じ。10 言語は tests/ui/test-orwords231.js |
| 道具の単位（dB の 2 MW） | tests/ui/test-itunits231.js |
| 欄を変えた後の、前の答えは残せない（英・日・中だけ） | tests/ui/test-freshanswers231.js |
| 84 の通貨（53 を追加）、国・名前・記号で探せる | handoff/integration/feature-currencies-231.md、tests/ui/test-unitpick231.js（数は記録のまま。私は数え直していない） |

外した事：hPa・mg などの単位、dB の計算が履歴に残らない、小さい金額が 0、1/ln x の零点（文字数のため）。

sign-2.3.1.sh：2.3.0 の物と同じ（ファイル名と番号だけを変えた）。

## D-196 と言葉の書き足し（2026-12-27、下書き。母語の人の確かめはまだ）

- 入れた物：1 ÷ 3 = 1/3 ≈ 0.333…（全言語）、その言語の書き方の例（ja・de・es・fr・ko・zh・it・pt-BR・id。例はどれも tests/ui/test-wordslang231.js にある物）。場所を空けるため、sen(30°)・tg(45°) の行を消し、道具と通貨の行を短くした（de・es・fr・pt-BR・id は道具の行をなくした）。英語とヒンディー語は、足す言葉がないので例はない。
- **入れた（12-27、QCalc実装2）**：sin などを押すと「123」に戻る（下の表の 1 行を、通貨の行の前に）。例は 10 言語と es-419 の画面に 1 つずつ打って、書いた答え・知らせのとおりと確かめた（tests の記録は handoff/integration/fix-news-2-231.md）。
- **入れた（12-27、QCalc実装2、LM-1・D-197）**：直した答えの行の終わりに「一部の limit()」。違う値を知らせなしで出していたので、使う人に伝える。例の式は長いので、説明書にだけ書いた。hi-IN と it-IT は、入れるために別の行を少し短くした。「新しいこと」のカードには入れない（使う人が少なく、カードは 5 行のまま。説明書へのリンクがある）。
- 入れない物：最初の画面の「かんたん・関数電卓・換算」の行（同 (9)）。前から使っている人には出ないので、更新のお知らせとカードには書かない（説明書には書いてある）。

| 言語 | 足す 1 行 |
|---|---|
| en | • After sin, the keys go back to 123 |
| hi-IN | • sin के बाद कुंजियाँ 123 पर लौटती हैं |
| ja-JP | ・sin などを押すと、キーが 123 に戻ります（設定で切れます） |
| de-DE | • Nach sin zurück zu den Tasten 123 |
| es | • Tras sin, las teclas vuelven a 123 |
| fr | • Après sin, retour aux touches 123 |
| ko-KR | • sin 등을 누르면 키가 123으로 돌아갑니다 |
| zh | • 按 sin 等之後，按鍵會回到 123 |
| it-IT | • Dopo sin i tasti tornano a 123 |
| pt-BR | • Depois de sin, as teclas voltam a 123 |
| id | • Setelah sin, tombol kembali ke 123 |
