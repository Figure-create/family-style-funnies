#!/usr/bin/env bash
# Times every word in a voice clip with WhisperX.
# Usage: tools/time-words.sh path/to/clip.mp3   -> writes path/to/clip.json next to it
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
export HF_HUB_DISABLE_XET=1 PYANNOTE_METRICS_ENABLED=0
"$here/.venv-whisperx/bin/whisperx" "$1" --model small --language en --compute_type int8 --device cpu \
  --align_model facebook/wav2vec2-base-960h --output_dir "$(dirname "$1")" --output_format json
