# fix/look-230：D-168・D-169 の画面と、画面の直しを合わせた枝、見張り 2 回目

担当：Claude（QCalc実装7）。基点：feature/mode-title-230 eb5c7c98。取り込んだ物：fix/screens-230 c06b4d6c（NG-151〜154・846）、fix/ui-gate-230 a7fc338e（NG-360）。2026-12-24。

この枝で足した直し：
- 画面が変わった時の測り直しを QC.ui.onScreen・onSize（app/assets/qc-num.js）にまとめた。部品の間の名前は 2457 → 2441（上限 2444）。
- ＝の後の「✓ #n 記録」が消えた時に、式の字を合わせ直す（消えた後も、狭い時の小さい字のままだった。NG-846）。
- 「換算」：高さ 484 px より低い画面では、キーの段が残りの高さを分け合う（430 px で 0 と＝の段が 54 px 画面の下に出ていた）。
- feature/mode-title-230 で CI が止まる 4 つ：ドイツ語の Sie、「損益分岐点」の ID の 2 つの意味、画面の一覧にない 2 つのシート（kmChoose、precisionOther）、undo-format-221。
- test-aria230：RPN の木は、答えが出てから読む（CI の「text: = 4」。アプリの誤りではない）。

流した物（模擬の画面）：
- test-modeslook230：1,728 画面（10 言語、320×568 からの 9 種類の大きさ、文字 100・200 %、明暗、電卓の見た目 6 種）で、見えない・隠れる・切れる・重なる物 0。
- test-staleshape222：213 画面で SS01・SS02 は合格。SS03 の「教科書の表示」が 1 つ不合格になり、上の「✓ 記録」の直しの後は合格（直した後の全画面は流していない）。
- test-lowscreen230・entrywalk230・ui230-modes・ui230・onetap230・shadow3d230・lowscreen221・samples230・chosen230・calcarea200・fitkept210・aria230（ja・en）、test-uiaudit221 740x360/de：合格。npm test 482 件。

測り直し（2.2.1 → この枝、関数電卓）：高さ 430 px で画面の下に出るキー 40 → 41 px、320×568 の履歴 51〜89 → 58〜88 px、候補が隠れる高さは普通の字で 520 → 500 px から下、200 % では 500 → なし（480 px まで）。残りは D-170 の㉔㉕として次の枝で直す。
