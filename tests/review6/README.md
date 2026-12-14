# check6-strict.cjs（ChatGPT 第 6 回の検証コードの厳しい判定版）

- 原本：handoff/reviews/chatgpt-20261214-qcalc-review6/check6.cjs（sha256 5d74fcc0…、上書きしない）。原本は pass の出力を読む方式で、終了コードは判定に使えない（旧版でも 0、修正版では C2 で例外になり 1）。
- この版：ChatGPT の差分（handoff/reviews/chatgpt-20261214-prevention/）を当てたもの（sha256 c9e116e4f02723eaa81539aecc374bef09e928db53575872d5618e8877d5e985）。R6-01〜R6-15 の全部がそろい、C1・C2 を含む全部が一致し、例外がないときだけ終了コード 0。--trial は使わない。
- 使い方：`node tests/review6/check6-strict.cjs <チェックアウトの場所>`。製品の JS を Node の vm で動かす模擬（DOM・端末の保存・ネイティブの応答は作り物）。実エンジン・実機・800 問・20 万桁の代わりにはならない。
- 指示役の確認（12-14 16:3x、Node v22.23.4）：旧版 ab2deaa0 で 17 件不一致・終了コード 1、修正版 3482914c で 17 件一致・終了コード 0。原本は旧版で 15 件 pass:false・終了コード 0、修正版で 15 件 pass:true の後 C2 で TypeError・終了コード 1（ChatGPT の報告と同じ）。
