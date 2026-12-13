# ChatGPT 徹底レビュー（2026-12-13）の受け取りと指示役の再現

受け取り：オーナーから 12-13 16:17（QCalc-Claude-All-in-One-20261213.txt）。20 ファイルを取り出し、
handoff/reviews/chatgpt-20261213-qcalc/ に置いた。SHA256SUMS の 19 ファイルはすべて一致（sha256sum -c）。

## 指示役が実エンジンで再現したもの（integration a461379、試験用サーバー tests/server、libqalculate と Giac を qemu で）

tests/refcheck/app-shown.js で式を打ち、＝を押した結果。

| ID | 式（設定） | 出た答え | 正しくは |
|---|---|---|---|
| H05 | integrate(ln(1+x)/x,0,1)+sin(y)（RAD） | π²/12（+sin(y) が消える） | π²/12 + sin(y) |
| H05 の仲間 | 同じ積分 +1、2×、+5 | 「積分できませんでした」 | π²/12 + 1 など |
| H06 | integrate(ln(sin(x)),0,pi/2)（DEG） | −π·ln 2/2（ラジアンの答え） | 度での値（ChatGPT：−7.2204575104…） |
| H07 | integrate(1/x,1,-1)（RAD） | 0（Giac、「Giac で計算」） | 発散する（答えなし） |
| H08 | 7 → integrate(x^4*(1-x)^5,0,1) → ans2 | ans2 = 0.000793…（1/1260） | 7 |
| H09 | laplace(1 2*t,t,s) | 12/s²（「1 2」が 12 になる） | 12 にしない |
| H09 | sum(x,1,n,x,22) | (n² + n)/2（余分な引数を捨てる） | 誤り（式を確認） |
| M01 | partfrac(.,x) の後に 2+3*4 など | 後の式にも答えが返らない | 14 |

角度の設定はエンジン自身の計算では守られている（DEG で integrate(sin(x),0,90) = 180/π、limit(sin(x)/x,x,0) = π/180）。守られないのは Giac に渡す道だけ。
∫₀^∞ sin(x)/x dx は角度によらず π/2（尺度を変えても同じ）なので、DEG でも正しい。

## ChatGPT の再現スクリプトを今の integration で流した結果

verification/components.cjs を a461379 に（--fixed なし）。模擬のエンジン応答で、14 件すべての「修正前」の動きを再現した
（H01 undo、H02 badrow、H03 16,801,092 バイトの書き出し、H04 setAns なし、M02 giacCancel 0 回、M03 [1 1] が verified、
M04 approx always・max_decimals 0、M05 検算点 3 つ）。

## 指示役の判断

- 14 件はどれも実際のコードの分岐として成り立っている。H05〜H09 と M01 は実エンジンでも出る。ChatGPT の指摘に誤りは見つけていない。
- H05〜H07 は 12-13 に指示役がレビューして統合した feature/cas-giac、feature/cas-verify、feature/cas-rules で入った。レビューで見逃した。
- 公開版 2.0.0 は Giac を使わないので、H05〜H09、M02〜M05 はない。H01〜H04 と M01 の一部（通信例外）は公開版にもある。
- 修正の進め方は handoff/agents/claude-dev.md の B-10、決定は D-032。
