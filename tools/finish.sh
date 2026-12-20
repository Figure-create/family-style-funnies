#!/usr/bin/env bash
# Compress a rendered episode for keeping in the repo: tools/finish.sh episodes/epNN-slug/epNN-slug.mp4
set -e
in="$1"; out="$(dirname "$in")/final.mp4"
ffmpeg -v error -y -i "$in" -c:v libx264 -crf 25 -preset slow -tune animation -c:a aac -b:a 128k -movflags +faststart "$out"
ls -la "$out"
