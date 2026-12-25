# fix/whole-222：「全体を見る」の画面を広く使う（2.2.2）

担当：レビュー担当。基点：release/2.2.1（5442d501）。2026-12-24。オーナーの依頼 11:37。

- 変えた所：page/app/0130-next-steps-and-details-1.js（openWhole：式は 1 回、ボタン 3 つ、見出しなし）、app/assets/style.css（.wv-row、.wv-val、.wv-btns）。計算と答えの文は変えていない。
- 試験：npm test 440/440。test-copyexpr221 4/4、test-uifix221 11/11、test-bars221 7/7（模擬の画面）。実機・全体試験は未実施。
- 残り：test-lowscreen221 と同じ形の見張りを、この画面にも付けるかは QCalc実装7（同じ型の見直し）に任せる。
