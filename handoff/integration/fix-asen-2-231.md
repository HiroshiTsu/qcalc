# fix/asen-2-231：asen(0,5) を読む（QCalc実装2、2026-12-27）

- 担当：QCalc実装2（終わり、担当を解除）。基点：feature/names-231 = cebbff3b
- 理由：オーナーの返事（12-27 06:43「はい」）。中南米・スペインで見る書き方で、「知らない関数」で止まっていた。
- 直し：core/src/functions.ts の書き方の表（SPELT）に、「a ＋ 名前」と「a ＋ 名前 ＋ h」を足した。asen・atg・actg・acotg・acotan と、asenh・atgh・actgh・acotgh・acotanh・acosech。前からある acosec は、この決まりから出る。
- 変わらない事：どれも今まで断っていた綴りなので、答えが変わった式はない。自分で決めた名前（asen）が先。
- 試験：FU9（表の全部）と FU11（読んだ結果）。直す前は 2 本とも落ちる。core 612 全部合格。functions.ts の変異 75/75。画面（es-MX、es-ES、ラジアン）で asen(0.5) ≈ 0.5236、atg(1) = π/4、arctgh(0.5) ≈ 0.5493。
- ratchet：replyTexts 1 > 0 などは基点 cebbff3b からの物（実装7 の担当）。この枝では増やしていない。
- 未実施：全体試験、tests/reading の全部、20 万桁、実機。
