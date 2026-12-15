# tests/it-review — the tools of IT after the reviews of ChatGPT of 12-13 (2.1.0)

**日本語は下** | Japanese below

Tests of the fixes of the tools of IT in `app/assets/it.js` and `app/assets/it-num.js` (handoff/agents/claude-dev2.md, D-037): R3-05,
R3-06 and R3-08 (Graph theory, branch fix/it-graph), R4-11, R4-12, R4-13 and I-06 (Errors of floating point, branch fix/it-num).

| File | What it is |
| --- | --- |
| `harness.cjs` | Not a test. A blank page in Chromium (Playwright) gets the product's files as they are (it.js, it-num.js, the texts of a language) and opens a tool by the public way `window.QIT.open(id, arg, api)`, with a stand-in for what app.js gives (real DOM elements, the texts of the language with every text not found counted, the decimal point or comma, no engine). Nothing of the product is replaced or cut out, so the same tests run on a checkout from before the fixes (`QCALC_ASSETS`). |
| `graph.cjs` | GS01–GS08: the shortest paths as shown (the answer, the table of the distances, the weights of the picture, Copy as a table, the four representations, the cycle in red). GS06 is the comparison of the review (check3.cjs): 3,000 graphs against Floyd–Warshall, the same generator and seed; GS08 3,000 more (directed and undirected, any start and end) with every distance of the table. |
| `num.cjs` | NE01–NE06: Errors of floating point as shown; R4-11 for every number of digits from 1 to 30 in Chromium and in Node. |
| `shots.cjs` | The pictures before and after on the app's page with its engine (tests/server/dev_server.py): 360 px Japanese, 320 px German dark, 640 px English; what the button to the calculator does. Saved in ui-review/ (itg-…, itn-…). |

Run from the root of the repository (Node 22, Playwright with Chromium):

```
node tests/it-review/graph.cjs
node tests/it-review/num.cjs
QCALC_ASSETS=/path/to/old/app/assets node tests/it-review/graph.cjs   # the same tests on a checkout from before the fixes
python3 tests/server/dev_server.py 8787 &  node tests/it-review/shots.cjs http://127.0.0.1:8787/ graph ui-review after
```

The results and what was not run: handoff/integration/it-graph.md and handoff/integration/it-num.md.

---

## 日本語

IT 道具（`app/assets/it.js`、`app/assets/it-num.js`）の直しの試験です（handoff/agents/claude-dev2.md、D-037）。R3-05・R3-06・R3-08 は
グラフ理論（ブランチ fix/it-graph）、R4-11・R4-12・R4-13・I-06 は浮動小数点の誤差（ブランチ fix/it-num）。

| ファイル | 中身 |
| --- | --- |
| `harness.cjs` | 試験ではなく共通部分。Chromium（Playwright）の空のページに製品のファイル（it.js、it-num.js、言語の訳）をそのまま読み込み、公開の入口 `window.QIT.open(id, arg, api)` で道具を開く。app.js が渡すものの代わり（本物の DOM、言語の訳と訳のない文字列の記録、小数点か小数コンマ、エンジンなし）を用意する。製品の文字列の置き換えや切り出しはしないので、直す前のファイル（`QCALC_ASSETS`）でも同じ試験を流せる。 |
| `graph.cjs` | GS01〜GS08：画面に出る最短経路（答え、距離の表、図の重み、表としてコピー、4 つの表し方、赤で示す閉路）。GS06 はレビューの 3,000 件の比較（check3.cjs と同じ作り方と種）をフロイド・ワーシャル法と比べる。GS08 は別の 3,000 件（有向・無向、始点と終点もいろいろ）で距離の表の全部の値を比べる。 |
| `num.cjs` | NE01〜NE06：画面に出る浮動小数点の誤差。R4-11 は有効桁数 1〜30 のすべてを Chromium と Node の両方で。 |
| `shots.cjs` | 本物のアプリのページとエンジン（tests/server/dev_server.py）での前後の写真：360 px 日本語、320 px ドイツ語ダーク、640 px 英語。計算画面へ送るボタンの動きも。ui-review/（itg-…、itn-…）に置く。 |

結果と未実施のことは handoff/integration/it-graph.md と handoff/integration/it-num.md に書く。
