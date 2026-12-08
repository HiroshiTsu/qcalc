# ナレーションの音声を Gemini で作る手順（Cloud Shell）

QCalc の動画のナレーションを、Gemini API の音声合成（gemini-3.8-flash-tts）で作ります。必要なのはブラウザーと Gemini API のキーだけです。Cloud Shell には Python があるので、何も入れずに動きます。動画と ffmpeg は使いません。

作った音声は zip にまとめて Claude に渡してください。Claude が動画に入れます。このときリクエストは 0 回で、キーもいりません。

## 2.0 の動画：インドネシア語（id）のナレーション（12 月 8 日）

2.0 の動画は 10 言語です。9 言語は Qwen3-TTS の女性の声で作り（`TTS-QWEN3-ja.md` の「2.0」）、Qwen3-TTS が読めないインドネシア語だけを Gemini で作ります。本人のパソコン（Ubuntu）で、キーを自分で入れて実行します。Python 3 の標準の機能だけで動くので、Qwen3 の環境（`~/tts-qwen3`）も GPU もいりません。

### モデルと回数

- **モデル：** `gemini-3.8-flash-tts`（予備は `gemini-3.8-flash-lite-tts`。1 日の回数は別に数えます）。Gemini API の公式の説明「Text-to-speech」（最終更新 2026-10-28）で、この 2 つが今のモデルであることと、インドネシア語に対応していることを確かめました。`gemini-3.1-flash-tts-preview` は使いません（説明では、ここから移るモデルとされています）。
- **上限：** 上限はプロジェクトごとで、AI Studio の「Rate limit」の画面（https://aistudio.google.com/rate-limit ）に出ます（公式の説明「Rate limits」）。無料枠では、1 日 10 回（モデルごと）、1 分 3 回、入力は 1 分 1 万トークンです（AI Studio で確かめた値。道具もこの値で数えます）。**実行する日に、AI Studio の画面で `gemini-3.8-flash-tts` の 1 日の回数（RPD）を確かめてください。** 10 回より少なければ、Claude に伝えてください。
- **戻る時刻：** 1 日の回数は太平洋時間の午前 0 時に戻ります。12 月は日本時間の 17 時です。
- **使う回数：**

  | すること | 回数 |
  | --- | --- |
  | 声の聞き比べ（3 つの声 × インドネシア語） | 3 回 |
  | 本番（インドネシア語の 28 段落を 1 回で。入力は約 900 トークン） | 1 回 |
  | 合計 | **4 回** |

  1 日の 10 回に収まるので、**1 日で終わります**（分ける必要はありません）。本番で「The cut at the pauses looks wrong」のあと「Cut again by the lengths of the texts, still wrong」と出て作り直しても、1 回ずつ増えるだけで、6 回までは同じ日にできます（12 月 8 日からは、長い無音で切れないときは文字数で切り直すので、作り直しはまれです）。聞き比べの声を増やすときは、声 1 つにつき 1 回増えます（たとえば 6 つの声なら 6 ＋ 1 ＝ 7 回で、まだ 1 日に収まります）。

### 声の候補（Qwen3 の女性の声に近いもの）

Qwen3 の女性の声は「落ち着いた 30 代後半の女性、温かく明瞭、やや低め、ゆっくり一定の速さ」です（`tts-voices.json`）。Gemini の 30 の声から、それに近い女性の声を 3 つ選びました（かっこは公式の説明の特徴）。

- **Sulafat**（Warm）
- **Gacrux**（Mature）
- **Vindemiatrix**（Gentle）

話し方の指示（`--style`）も、Qwen3 の説明に合わせて下の `STYLE` にしました。聞き比べと本番で同じ声・同じ話し方にします（変えると別の音声として作り直し、回数を使います）。

### 手順

1. 端末を開き、道具を 2.0 用にします（`~/qcalc-tts` は Qwen3 の手順で使っているものと同じです）。

   ```sh
   cd ~/qcalc-tts
   git fetch --depth 1 origin store/video-2.0
   git checkout -B store/video-2.0 FETCH_HEAD
   ```

2. キーを入れます。1 行目を実行したら、キーを貼って Enter を押します。貼っても何も表示されませんが、それで正しく入っています。キーは画面にも履歴にも残りません。**キーはチャットに貼らないでください。**

   ```sh
   read -s GEMINI_API_KEY
   export GEMINI_API_KEY
   echo "キーの長さ: ${#GEMINI_API_KEY}"
   ```

   最後の行が 0 なら、入っていないので 1 行目からやり直します。

3. 話し方を決めて、3 つの声で聞き比べを作ります（3 回）。作業用のフォルダは、Qwen3 のものと分けて `~/qcalc-voice-id` にします。

   ```sh
   STYLE="A calm, warm and clear female narrator in her late thirties introducing an app: medium-low pitch, even and unhurried pace, friendly but not excited."
   python3 store/tools/video_voice.py ~/qcalc-voice-id id --sample 3 --voice Sulafat,Gacrux,Vindemiatrix --style "$STYLE"
   xdg-open ~/qcalc-voice-id/voice-gemini/sample/
   ```

   インドネシア語の最初の 3 段落（宣伝動画の始め、約 10 秒）が、声ごとに `id-gemini-3.8-flash-tts-<声>.wav` になります。

4. 選んだ声を `--voice` に 1 つだけ書いて、本番を作ります（1 回）。下は Gacrux を選んだ場合です。

   ```sh
   python3 store/tools/video_voice.py ~/qcalc-voice-id id --synth-only --voice Gacrux --style "$STYLE"
   unset GEMINI_API_KEY
   ```

   `id: 28 paragraphs, … s of narration` と出て、`~/qcalc-voice-id/voice-gemini-（日付）.zip` ができます。最後の行でキーを消します。

   - **段落の切り方（12 月 8 日から）：** まず長い無音で 28 段落に切り、段落の長さを確かめます。ゆっくり読むと「:」や読点の間が段落の間より長くなり、そこで切れてしまうことがあるので、そのときは文の文字数から切れ目を見積もって切り直します（Qwen3 の字幕合わせと同じ考え方）。切り直したときは `cut again where the lengths of the texts put the boundaries` と出ます。どちらで切っても、リクエストは増えません。
   - **使えなかった答え：** 両方の切り方で合わなかった答えは、`voice-gemini/cache/` に番号を付けて残します（`….rejected-1.wav`、`-2` …。上書きはしません）。次に実行すると、まず残した答えを新しいものから順に切り直してみて、合えばそれを使います（リクエスト 0 回）。合わないときだけ、新しく頼みます（1 回）。
   - **12 月 8 日より前の道具で止まった答え（`….rejected.wav`）：** 1 の 3 行で道具を新しくしてから 4 のコマンドをもう一度実行すると、その答えを切り直して使います（キーがあっても、リクエストは 0 回です）。

5. zip を Claude のチャットに添付してください。zip には、音声、聞き比べの音声、使ったモデル・声・話し方・段落の切り方と切った位置の記録（manifest.json）が入っています。キーは入っていません。Claude は、同じモデル・声・話し方で、リクエスト 0 回で動画に入れます（字幕は Qwen3 の言語と同じく、声の時刻に合わせます：`video_voice.py --engine gemini --cues-only` → `video_render.py --voice-cues` → `video_voice.py --engine gemini`）。

### 読み方（`tts-readings.json` の `"id"`）

Gemini は文の意味が分かるので、ふつうの言葉と数はそのまま読ませ、記号・単位・略語だけを書きました（字幕は変わりません）。Gemini に送る文には、この表を当ててから送ります。

| 字幕 | 読ませる文 |
| --- | --- |
| QCalc | Kyu-Kalk |
| TI | te-i |
| CAD | kad |
| DXF、STL | de-eks-ef、es-te-el（STEP はそのまま） |
| 2D、3D | dua-D、tiga-D |
| 0,1 berulang | nol koma satu berulang |
| √x dari 0 sampai 2 adalah (4/3)√2 | akar x dari nol sampai dua adalah empat per tiga akar dua |
| 60 mph ke km/h | enam puluh mil per jam ke kilometer per jam |
| mph、km/h | mil per jam、kilometer per jam |
| IDR、USD | rupiah、dolar AS |
| °F、°C | derajat Fahrenheit、derajat Celsius |
| TB、GiB | terabyte、gibibyte |

聞いておかしい言葉があれば、`"id"` の行を直して、4 のコマンドをもう一度実行します（インドネシア語の分だけ、1 回使います）。直したところは Claude に伝えてください（リポジトリにも入れます）。

## 回数の目安（1.16 まで：7 言語を Gemini で作るとき）

- **1 日の回数：** モデルごとに 10 回です。予備の gemini-3.8-flash-lite-tts は別に 10 回あります。
- **戻る時刻：** 日本時間の 17 時です（太平洋時間の午前 0 時。夏時間の間は 16 時）。上限に当たると、戻る時刻が表示されます。
- **1 分の制限：** 1 分に 3 回、入力は 1 分に 1 万トークンまでです。ツールが自動で待つので、そのままにしておいてください。
- **聞き比べ：** 声の数 × 言語の数だけ使います。たとえば 3 つの声を日本語だけで比べると 3 回です。
- **本番：** 1 言語 1 回で、7 言語で 7 回です。

聞き比べ 3 回と本番 7 回なら、合わせて 10 回で 1 日に収まります。聞き比べを増やす日は、本番を 17 時以降か次の日にしてください。一度作った音声は保存してあるので、同じコマンドをもう一度実行しても回数は増えません。

## 1. Cloud Shell を開いて、ツールを取ってくる

https://shell.cloud.google.com/ を開き、下の 2 行を貼って Enter を押します。

```sh
git clone --depth 1 -b feature/gemini-tts https://github.com/HiroshiTsu/qcalc.git
cd qcalc
```

## 2. キーを入れる（画面にも履歴にも残らない）

1 行目を実行したら、キーを貼って Enter を押します。貼っても何も表示されませんが、それで正しく入っています。

```sh
read -s GEMINI_API_KEY
export GEMINI_API_KEY
echo "キーの長さ: ${#GEMINI_API_KEY}"
```

最後の行は、キーの文字数だけを表示します。0 なら入っていないので、1 行目からやり直してください。

## 3. 声を聞き比べる

各言語の最初の 3 段落を、声ごとに 1 回で作ります。下の例は日本語で 3 つの声を比べるので、3 回使います。

```sh
python3 store/tools/video_voice.py ~/qcalc-voice ja --sample 3 --voice Kore,Achird,Sulafat
```

できたファイルを手元にダウンロードします。

```sh
ls ~/qcalc-voice/voice-gemini/sample/
cloudshell download ~/qcalc-voice/voice-gemini/sample/*.wav
```

画面右上の「︙（その他）」→「ダウンロード」でも取り出せます。そのときは `qcalc-voice/voice-gemini/sample/ja-gemini-3.8-flash-tts-Kore.wav` のようにファイルの場所を入れます。

ほかの言語も比べるときは、`ja` を `ja,en` のように変えます（声の数 × 言語の数だけ回数を使います）。

## 4. 本番：7 言語の音声を作る

選んだ声を `--voice` に 1 つだけ書きます。下の例は Achird を選んだ場合です。

```sh
python3 store/tools/video_voice.py ~/qcalc-voice --synth-only --voice Achird
```

言語ごとに「段落の数と秒数」が出ます。最後に `voice-gemini-（日付）.zip` ができます。

- **1 日の上限に当たったとき：** 戻る時刻が表示され、そこまでにできた言語だけの zip ができます。戻る時刻を過ぎてから同じコマンドをもう一度実行してください。できている言語は保存した音声を使うので、残りの言語の分だけ回数を使います。
- **「The cut at the pauses looks wrong」と出たとき：** 段落の切れ目が正しく見つからなかったので、その言語の音声は使いません。同じコマンドをもう一度実行すると、その言語だけ作り直します（1 回使います）。（12 月 8 日から：まず文字数で切り直し、それでも合わないときだけ止まります。止まった答えは番号を付けて残し、次の実行でまず切り直してみます。）

## 5. zip をダウンロードして渡す

```sh
cloudshell download ~/qcalc-voice/voice-gemini-*.zip
```

zip を Claude に渡してください。zip には、作った音声、聞き比べの音声、使ったモデル・声・話し方の記録（manifest.json）が入っています。キーは入っていません。

最後に、キーを消しておきます。

```sh
unset GEMINI_API_KEY
```

## 補足

- **予備のモデルを使うとき：** `--model gemini-3.8-flash-lite-tts` を付けます。聞き比べと本番で同じモデルにしてください。
- **話し方を変えるとき：** `--style "..."` で変えられます。英語で短く書いてください（長くすると声がぶれやすいと、公式のガイドにあります）。話し方の指示は文章とは別に送るので、読み上げられることはありません。声・話し方・モデルを変えると、別の音声として作り直します（回数を使います）。
- **自宅のパソコン（Mac・Linux）で使うとき：** Python 3 があれば、同じコマンドで動きます。
- **Windows の PowerShell で使うとき：** 次の行でキーを入れ、`python3` の代わりに `py` を使います。作業フォルダーは `~/qcalc-voice` の代わりに `$HOME\qcalc-voice` を指定してください。

  ```powershell
  $k = Read-Host -AsSecureString; $env:GEMINI_API_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($k)); Remove-Variable k
  ```
