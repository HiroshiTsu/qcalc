# fix/giac-timeout-221：Giac の set_timeout を断る（QCalc実装、2026-12-22）

- 基点：review/integ-221-l の 72803bbb。**オーナーが 2.2.1 に入れると決めた（12-22 17:20）。**
- 触ったもの：bridge/giac-engine.cc（表の 1 行。58 になる）、libgiacengine.so（b7f90f08 → 4388847f）、giac-store.py（GS11）、test-giacrefused221（数）。

9 項目（低、主 S）：
1. 発生原因：set_timeout(1, 2) は、Giac 自身の制限時間（caseval_maxtime・caseval_mod、プロセス全体）を変える。その後の依頼が、ときどき「User interrupt」で止まる。
2. 根本原因：控えて戻す値を、人が選んで書いている（R1-a と同じ）。
3. 既存の試験で見つからなかった理由：state にない値で、答えに出るのは時々だけ。giac-order.py は速い PC の版でだけ流していた。
4. 暫定対策：なし。
5. 恒久対策：断る表に足す（keeps）。エンジンは依頼ごとの制限時間を自分で持っている。
6. 横展開：caseval_maxtime を変える関数は、ほかにない（ソースを検索。ただし caseval の文字の命令 timeout は、エンジンが caseval を使わないので通らない）。
7. 再発防止試験：GS11、giac-order.py（電話の版。fix/full-test-ci-221 で全体試験に入る）。
8. 効果確認（電話の版、qemu）：GS11 は前で不合格、後は 13/13。前からと後ろからの違いで残るもの 3 → 0。サニタイザーは前と同じ 10 件（gen.h）だけ。画面の giacrefused221 4/4、giac210 16/16。
9. 残存リスク：画面はこの関数を送らないので、使う人への影響は前からない。

AAB のための結果（計算 de3c6c24・Giac 4388847f、電話の版を qemu で）：
- 800 問とほかの 3 問：805/805。答えは全部、採点済みのもの（800/800 正解）と同じ。
- Giac のサニタイザー：メモリ 0、漏れ 0、未定義の動作は前と同じ 10 件（Giac の gen.h）。
