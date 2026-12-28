#!/bin/bash
# The Indonesian narration of the film of 2.3.1 with one command, on the owner's computer (Python 3 only; no GPU, nothing is installed and nothing is deleted):
#   cd ~/qcalc-tts && git fetch --depth 1 origin store/voice-2.3.1 && git show FETCH_HEAD:store/video-2.3/voice/gemini-2.3.1.sh | bash
# It asks for the key of the Gemini API and shows nothing while it is typed. The key is given to that one program only: it is not written to a file, to the screen or to the history.
set -euo pipefail
WORK=$HOME/qcalc-voice; TOOLS=$WORK/2.3.1/tools; MAKE=$TOOLS/store/video-2.3/voice/make_gemini.py
say() { printf '\n%s\n' "$*"; }
cd "$HOME/qcalc-tts"; git rev-parse -q --verify FETCH_HEAD >/dev/null
mkdir -p "$TOOLS"; git archive FETCH_HEAD store/video-2.3/voice $(git ls-tree -r --name-only FETCH_HEAD store/video-2.3 | grep '/subtitles\.srt$') | tar -x -C "$TOOLS"
KEY=${GEMINI_API_KEY:-}
if [ -z "$KEY" ] && [ "$(python3 "$MAKE" "$WORK" --needs-key </dev/null | tail -1)" = yes ]; then
  say "Gemini API のキーを貼って Enter を押してください（画面には何も出ません。チャットには貼らないでください）。"
  read -rs KEY </dev/tty || { say "キーを読めませんでした。端末で実行してください。"; exit 1; }
  [ -n "$KEY" ] || { say "キーが空です。もう一度、同じコマンドを実行してください。"; exit 1; }
fi
say "インドネシア語の声を作ります（多くて 7 回のリクエスト）。止めても、同じコマンドで続きから始まります。"
GEMINI_API_KEY="$KEY" python3 "$MAKE" "$WORK" </dev/null
say "できました。$WORK/2.3.1/listen.html で聞けます。よければ、$WORK/voice-2.3.1-id.zip を Claude のチャットに添付してください。"
