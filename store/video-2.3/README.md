# Google Play の紹介動画（2.3.0 の画面、30 秒、声なし）

1920×1080、30 fps、900 コマ、音なし。画面と答えは release/2.3.0（730dbd4f）のアプリを試験用サーバー（tests/server/dev_server.py、エンジンと Giac）で動かし、本物のキーを押して撮ったもの。端末では撮っていない。

- `<言語>/video.mp4` 動画、`overview.jpg` 2 秒おきの絵 15 枚、`answers.json` アプリが出した答え、`youtube.md` 題と説明
- `tools/record.cjs` 画面を撮る → `captions.cjs` 字幕と札 → `compose.py` 動画にする。言葉は `texts.cjs`（store/growth-1226 の写し）と `more.cjs`（途中の式と割り勘の 2 行）
- 札の絵はアプリの画面の切り抜き。キーを打つ間は短くしてある
- 通貨の換算は同梱のレート（2026-09-27）

```
export QCALC=<release/2.3.0 の worktree> NODE_PATH=<tests/ci/node_modules>
node tools/record.cjs http://127.0.0.1:8791/ <作業場所> es-419
node tools/captions.cjs <作業場所> es-419
python3 tools/compose.py <作業場所> es-419 <作業場所>/es-419.mp4
```

今あるもの（`video.mp4`、30 秒）：es-419、es-ES、en-US、ja、pt-BR、de、fr、it、id、ko、zh-TW。12-26 22:18 の連絡により、30 秒の後ろに詳しい部分を足した約 2 分の版（`video-long.mp4`）を es-419 から作る。
