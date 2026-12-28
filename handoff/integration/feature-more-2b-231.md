# fix/more-2b-231：「〜を % で」と、% の答えの見え方（QCalc実装2、2026-12-28）

2.3.2 向け。基点は feature/next-40b（cba32e54）。エンジンは触っていない。core は +697 バイト（qalc-core.js で 543,506 → 544,203）。

## 見つけた物
| 番号 | 重さ | 打った物 | 前 | 後 |
|---|---|---|---|---|
| PA-1 | 中 | `1/8 to percent` | 断る（「percent は別の量の単位です」）。**アプリ自身が「換算なら：1/8 to percent」とすすめている式** | 12.5% |
| PA-2 | 中（黙って違う値） | `1/8 in %` | 0.00125 in（1/8 インチ × 1 %） | 12.5% |
| PA-3 | 中 | `1/8 as a percentage`、`1/8 in Prozent`、`1/8 en porcentaje`、`1/8 en pourcentage`、`1/8 in percentuale`、`1/8 em porcentagem`、`1/8 dalam persen`、`1/8을 퍼센트로`、`1/8 換成百分比`、`1/8をパーセントに` | 知らない名前と断る（英語・ドイツ語・日本語で確かめた。ほかの言語の前の答えは見ていない） | 12.5% |
| PA-4 | 低（見え方） | `1/8 to %` の答え | (12.5)% とかっこ付きの絵 | 12.5% |

## 直し方
- `core/src/localwords.ts` の `percentAsked`：文の終わりの「% で」の言葉を取り、前の値を今までどおりに読んで「… to %」にする。英語の言葉は core に、ほかの 9 言語の言葉は words-<言語>.js の `pct` に置いた。
- 前が単位の時（`5 km in %`）、自分で決めた名前（`percent := 3`）がある時は、読まない（今までどおり）。
- `app/assets/mathview.js`：小数の後の %・‰・‱ には、かっこを付けない（べき乗の (12.5)² には付ける）。

## 試験
- 新しい `core/test/percent-asked.test.ts`（10 言語の 34 の言い方と、読まない 11 の式）と、画面の `tests/ui/test-aspercent231.js`（10 言語 21 件）。どちらも合格。
- 短い検査：check.yml の node・python の段のうち 51 段が合格。`npm test` は 1 回目に 2 件で落ち（言葉の表の試験が pct を表として読んだ、名前の決まりを names.ts の外に書いた）、直した後は 690 件すべて合格。`node --test` の組 529 件も合格。この直しの後は、関係する段（型・core と app の作り直しの確かめ・bare-args・expr-keys・input-review・percent-sign）と aspercent231 だけを流し直した。
- 画面：aspercent231 21・previeweq210 7。
- 流していない・終わっていない物：builtin-names と reading-cross の 2 段（この版では途中）、ratchet-guard の全部、mutate-core、全体試験、20 万桁、実機。

## 残した物
- `5 km in %` は、今も 1.27 m²（5 km × 1 インチ × 1 %）。「in はインチとして計算しました」の知らせが出る。前からの読み方。
- 読み上げは「かっこ 12.5 かっことじ パーセント」のまま（絵と別の道）。読み上げの直しは実装6 の枝（more-6e）が同じ所を変えているので、触っていない。
