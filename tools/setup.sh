#!/usr/bin/env bash
# Reinstalls the tools for Family Style Funnies in a fresh cloud session.
# Run from the project folder: bash tools/setup.sh
set -e
cd "$(dirname "$0")/.."
[ -d node_modules ] || npm ci --no-audit --no-fund
if [ ! -x .venv-whisperx/bin/whisperx ]; then
  python3 -m venv .venv-whisperx
  .venv-whisperx/bin/pip install -q torch==2.8.0 torchaudio==2.8.0 torchvision==0.23.0 whisperx==3.8.6
fi
if [ ! -d /root/nltk_data/tokenizers/punkt_tab ]; then
  mkdir -p /root/nltk_data/tokenizers
  curl -sSL -o /tmp/punkt_tab.zip https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/tokenizers/punkt_tab.zip
  python3 -m zipfile -e /tmp/punkt_tab.zip /root/nltk_data/tokenizers/
fi
echo "Family Style Funnies tools ready."
