# feature/next-15：ドルとユーロのほかの国の `Cent`・`cents`（QCalc実装7、2026-12-27、次の版）

基点 feature/names-231（193d1a921）。QUEUE-231.md の 15。2.3.1 には入れない。エンジンは変えない。訳文の追加なし（今ある「"{0}" was read as {1}」を使う）。

## 決めた事
| 書いた物 | 2.3.0 | この枝 | 決まり |
|---|---|---|---|
| `5 dollars 50 cents`、`5 USD 50 ¢` | ドル × セント（61529.67 ¥²） | 5.50 USD | ①意味のない積を正しい方へ |
| `5 Euro 50 Cent`、`2 € 50 cent` | ユーロ × 米セント（¥²） | 5.50 EUR | ① |
| `1 CAD 25 cents`（CAD・AUD・NZD・SGD・HKD・CHF など 27 の通貨） | 積（¥²） | 1.25 CAD | ① |
| `5 cents`、`2 EUR + 5 cent`、`5 cents to CAD` | 米セント | **値は同じ**。ほかの国のセントかもしれない時に「"cents" was read as 0.01 USD」と出す | ④読み方が 2 つ |
| 日本・米国の端末の `5 cents` | 米セント | 同じ。何も出さない | |

「ほかの国のセントかもしれない時」= 端末の地域の通貨にセントがある（ユーロ・カナダ・スイス・豪など）か、式の中にそういう通貨がある時。ドイツ語・フランス語の今の文（「ユーロのセントは 0.05 EUR」）は、地域がカナダ・スイスなどの時は出さず、上の文にする。`5 Euro 50 Cent` では出さない。

別の案（選ばなかった）：`5 cents` を地域の通貨のセントで計算する。同じ式の答えが国で変わり、2.3.0 とも変わるので、しなかった。

## N15-1（中、原因の種類：主 S、副 T）金額の「ドル」と「セント」を並べると掛け算になる（2.3.0 より前から）
1. 発生原因：足し合わせる単位の表（core/src/mixed.ts）に、長さ・時間・重さなどはあったが、お金がなかった。
2. 混入工程：2.2.1 の R19（仕様で、お金を挙げていなかった）。
3. 検出できなかった理由：people-doors.txt に `5 dollars 50 cents` はあるが、入口どうしの比べ方だけで、値は見ていなかった。
4. 影響：金額を言葉で書く人。答えの単位が ¥² なので、気づくことはできた。
5. 直し方：mixed.ts の follows・unitAfter。ユーロの後の cent は eurocent、ほかの通貨の後は 0.01 × その通貨。
6. 再発防止：core/test の WS9、画面の試験 WL07（7 つの地域と言語の組み合わせ、11 の式）。
7. 似た所：`5 dollars 3 euros`、`50 cents 5 dollars`（小さい方が先）、`5 JPY 50 cents`、`5 dollars × 50 cents` は積のまま（長さと同じ決まり）。`$5 50 cents` は断る（前と同じ）。`dollars` が米ドルなのはカナダ・豪の端末でも同じで、何も出ない（今回の範囲の外。列に足すかはレビュー担当へ）。
8. 試験（流した物）：npm test 662 合格、typecheck（6.0.3）、ratchet、check:core、check:app。words-said、words-known、gate-exit、evidence、gate-quantity（97 組に 1 組）、same-doors、read-twice、still-read は終了コード 0。test-wordslang231 は 8 項目合格。画面で、普通・「常に正確な値」・5 桁の設定で、履歴・`#1 × 2`・`ans + 1 dollar`・`+ 10%` を確かめた。
9. 流していない物：全体試験、実機、20 万桁の試験。

core の大きさ 531,655 バイト（上限 550,000）。

## 追加（12-27 16:4x、レビュー担当の依頼）：`5 dollars` も、ほかの国のドルかもしれない時に知らせる

- 値は 2.3.0 と同じ（米ドル）。端末の通貨が米ドル以外のドル（カナダ・豪・NZ・シンガポール・香港・台湾など 21）か、式の中にその通貨がある時、「"dollars" was read as USD」と出す。
- 決めた事：`$5` も同じ（キーの `$` も米ドルなので）。`5 dollars to CAD` のように、ほかのドルへ換算する式では出さない（米ドルのつもりと分かるため）。`USD`・`US$`・`米ドル` では出さない。
- es・pt・it・fr・de・id・ja・ko の言葉（dólares、dollari、ドル、달러 など）でも出す。
- 直した所：core/src/words.ts の dollarsOf、mixed.ts の DOLLARS、page/app/0170 の wordNotes。訳文の追加なし。
- 試験：core/test の WS10、画面の WL08（5 つの地域で出る事、米国・日本・to CAD で出ない事）。npm test、ratchet、check:core、check:app、words-known、gate-exit、test-wordslang231 合格。流していない物：全体試験、実機。
