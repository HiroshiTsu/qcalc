# Google Play・YouTube の紹介動画（約 2 分、声なし、11 の掲載言語）

1920×1080、30 fps、音なし。最初の 30 秒は要点（Google Play で自動で流れる部分）、そのあとに 8 つの詳しい場面、最後に 1 回だけアイコン。画面と答えは、アプリそのものを試験用サーバー（tests/server/dev_server.py、エンジンと Giac）で動かし、キーを 1 つずつ押して撮ったもの。端末では撮っていない。

## 全部を作り直す（命令 1 つ）

```
bash store/video-2.3/tools/make.sh <アプリの worktree> [作業場所] [言語 …]
```

- 言語を書かなければ 11 言語全部。1 言語に約 6 分（CPU 2 つのとき）。サーバーを起動し、撮影 → 答えの点検 → 字幕と札 → 動画 → 字幕ファイル → YouTube の題と説明 → つづりの点検の順に進む。どれかで止まった言語はコピーせず、最後に名前を出して終了コード 1 で終わる
- 版の番号はアプリの version.properties から入る。通貨のレートの日は `RATES=2026-09-27T15:00:00Z`（アプリに入っているレートの時刻。変わったら指定する。画面の日付と違えば点検で止まる）
- 1 場面だけ撮り直す：`SCENES=d4,d6`。撮らずに字幕と動画だけ作る：`SKIP=1`
- 要るもの：node と Playwright、python3 の opencv・numpy・phunspell、ffmpeg、qemu-aarch64-static、韓国語のつづりに apt の hunspell と hunspell-ko（どれも道具だけで、製品には入れない）
- 流したあと、`overview-long.jpg` を目で見る（文字の欠け、折り返し）。日本語と中国語は辞書がないので読み直す

## 中身（`<言語>/`）

- （全体）`overview-languages.jpg` 言語ごとに 3 コマの一覧
- `video-long.mp4` 動画、`overview-long.jpg` 4 秒おきの絵、`subtitles.srt` 字幕ファイル、`youtube.md` 題と説明（時刻つきの目次入り）、`answers.json` アプリが出した答え
- `video.mp4`、`overview.jpg`：前に作った 30 秒だけの版（2.3.0 の画面。使わない）

## 道具（`tools/`）

- `texts.cjs` 国ごとの値と言葉（store/growth-1226 とそろえる）、`more.cjs` 動画だけの言葉（場面の題、字幕ファイルの文）、`youtube.cjs` 題と説明
- `record.cjs`・`details.cjs` 撮影、`check.cjs` 字幕の数と画面の答えの照合、`captions.cjs` 字幕と札の絵、`compose.py` 動画、`srt.cjs` 字幕ファイル、`spell.py` つづり、`sheet.py` 言語ごとに 3 コマの一覧（`python3 store/video-2.3/tools/sheet.py store/video-2.3`）

## 今の様子

2026-12-27：feature/names-231 = **2d9e0aba** で、11 言語全部を撮り直した（レートの時刻は 2026-09-27T15:00:00Z のまま）。前の試しの版（f1c37c6c）は置き換えた。最後の版が決まったら、画面が変わった言語だけを撮り直す（`make.sh … <言語>`。1 場面だけなら `SCENES=`）。

- フランス語の冒頭に「計算中… 1 s」が写っていた（エンジンの最初の答えが 1 秒遅れた）。冒頭だけ撮り直した。`record.cjs` は答えが出るまで待ち、`check.cjs` は答えの前に撮った画面と、冒頭の答えの違いで止まるようにした
- スペイン（es-ES）の損益分岐の画面は、アプリの言葉が costes から costos に変わった（アプリのスペイン語は 1 つ）
