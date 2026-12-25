# 2.3.1（60）の Play の「新しいこと」

release-notes.txt：17 言語（今までの 15 に、ストアの掲載情報がある en-IN と hi-IN を足した）、どれも 500 文字以内。Play Console に入れるのはオーナーと一緒に。

| 書いた事 | 確かめ方 |
|---|---|
| 84 の通貨、53 を増やした | handoff/integration/feature-currencies-231.md、tests/engine/listed-units-231.cjs |
| 国・名前・記号で探せる（ペルー、ソル、PEN、馬力、psi） | tests/ui/test-unitpick231.js |
| hPa、mg、kW、mA | 同じ記録（よく使う単位 45） |
| 5 ft in cm = 152.4 cm、6:2、9 to cm、5 ⊕ 3、min 3, 5 | handoff/integration/fix-roots-231.md（まとまり G）、tests/reading/decided.cjs |
| kmh は時速：300 km / 100 kmh = 3 h | 同じ記録（D-183）、tests/reading/decided.cjs |
| 知らない言葉は計算せずに知らせる | 同じ記録（D-184、NG-185）、tests/reading/words-known.cjs（1〜3 文字の言葉 143,312 通りと、ほかの 6 つのソフトの名前） |
| 0.5 °C/W + 1.2 K/W：274.85 → 1.7 K/W | 同じ記録（NG-181）、tests/reading/against-right.json |
| dB の計算が履歴に残らない（2.3.0）、小さい金額が 0、画面と履歴の違い、1/ln x の零点 | NG-179、NG-178、NG-176、NG-182 |

sign-2.3.1.sh：2.3.0 の物と同じ（ファイル名と番号だけを変えた）。
