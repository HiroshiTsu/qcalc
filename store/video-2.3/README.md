# Google Play の紹介動画（2.3.0 の画面、30 秒、声なし）

1920×1080、30 fps、900 コマ、音なし。画面と答えは release/2.3.0（730dbd4f）のアプリを試験用サーバー（tests/server/dev_server.py、エンジンと Giac）で動かし、本物のキーを押して撮ったもの。端末では撮っていない。

- `<言語>/video.mp4` 動画、`overview.jpg` 2 秒おきの絵 15 枚、`answers.json` アプリが出した答え、`youtube.md` 題と説明
- `<言語>/video-long.mp4` 約 2 分の版（最初の 30 秒は要点、そのあとに 8 つの詳しい場面、最後に 1 回だけアイコン）、`overview-long.jpg` 4 秒おきの絵、`subtitles.srt` 字幕ファイル。`youtube.md` は長い版のもの（時刻つきの目次入り）。今は es-419 だけ
- 詳しい場面は `tools/details.cjs`（d1 分数と√、d2 方程式、d3 微分と積分、d4 グラフ、d5 3D、d6 単位と通貨、d7 割引と割り勘、d8 論理回路）、言葉は `more.cjs` の `d` と `say`。字幕ファイルは `srt.cjs`、つづりは `spell.py`（phunspell、道具だけ）
- `tools/record.cjs` 画面を撮る → `captions.cjs` 字幕と札 → `compose.py` 動画にする。言葉は `texts.cjs`（store/growth-1226 の写し）と `more.cjs`（途中の式と割り勘の 2 行）
- 札の絵はアプリの画面の切り抜き。キーを打つ間は短くしてある
- 通貨の換算は同梱のレート（2026-09-27）

```
export QCALC=<release/2.3.0 の worktree> NODE_PATH=<tests/ci/node_modules>
node tools/record.cjs http://127.0.0.1:8791/ <作業場所> es-419
node tools/captions.cjs <作業場所> es-419
python3 tools/compose.py <作業場所> es-419 <作業場所>/es-419.mp4
# 長い版（撮る場面に d1,…,d8 を足す）
node tools/record.cjs http://127.0.0.1:8791/ <作業場所> es-419 d1,d2,d3,d4,d5,d6,d7,d8
python3 tools/compose.py <作業場所> es-419 <作業場所>/es-419-long.mp4 long
node tools/srt.cjs <作業場所>/es-419-long-times.json es-419 es-419/subtitles.srt
python3 tools/spell.py es-419 es_MX es-419/subtitles.srt es-419/youtube.md
```

今あるもの（`video.mp4`、30 秒）：es-419、es-ES、en-US、ja、pt-BR、de、fr、it、id、ko、zh-TW。12-26 22:18 の連絡により、30 秒の後ろに詳しい部分を足した約 2 分の版（`video-long.mp4`）を es-419 から作る。
