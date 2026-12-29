#!/usr/bin/env bash
# Make an Instagram Reel (1080x1920) from a widescreen video.
# Usage: tools/insta.sh IN.mp4 OUT.mp4 "TOP LINE 1" "TOP LINE 2" [START END] ["BOTTOM LINE"]
#   START/END (seconds) cut a part of the video (use "-" "-" for the whole video).
#   BOTTOM LINE defaults to "FULL VIDEO ON YOUTUBE - LINK IN BIO" when a part is cut, else empty.
# Layout: blurred, darkened copy of the video fills the frame; the real video sits in the middle;
# two lines of title above it, an optional line below it; nothing in the bottom 320 px (Instagram buttons).
set -euo pipefail
in="$1"; out="$2"; t1="${3:-}"; t2="${4:-}"; ss="${5:--}"; to="${6:--}"
here="$(cd "$(dirname "$0")/.." && pwd)"
font="$here/public/fonts/Oswald-700.ttf"; [ -f "$font" ] || font="$here/public/fonts/Fredoka-700.ttf"
bot="${7:-}"
if [ -z "$bot" ] && [ "$ss" != "-" ]; then bot="FULL VIDEO ON YOUTUBE - LINK IN BIO"; fi
cut=()
[ "$ss" != "-" ] && cut+=(-ss "$ss")
[ "$to" != "-" ] && cut+=(-to "$to")
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
printf '%s' "$t1" > "$tmp/t1"; printf '%s' "$t2" > "$tmp/t2"; printf '%s' "$bot" > "$tmp/b"
T1="$tmp/t1"; T2="$tmp/t2"; B="$tmp/b"
fc="[0:v]split=2[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:3,eq=brightness=-0.35[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2-60[v0]"
fc="$fc;[v0]drawtext=fontfile='$font':textfile='$T1':expansion=none:fontsize=96:fontcolor=0xF3F1E7:borderw=6:bordercolor=black@0.6:x=(w-tw)/2:y=330"
fc="$fc,drawtext=fontfile='$font':textfile='$T2':expansion=none:fontsize=110:fontcolor=0xF4D35E:borderw=6:bordercolor=black@0.6:x=(w-tw)/2:y=450"
[ -n "$bot" ] && fc="$fc,drawtext=fontfile='$font':textfile='$B':expansion=none:fontsize=58:fontcolor=white:box=1:boxcolor=0xE2574C:boxborderw=22:x=(w-tw)/2:y=1380"
fc="$fc[v]"
ffmpeg -v error -y "${cut[@]}" -i "$in" -filter_complex "$fc" -map "[v]" -map 0:a? \
  -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$out"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")
echo "$out  ${dur}s"
awk -v d="$dur" 'BEGIN{ if (d>180) print "WARNING: longer than 3 minutes; Instagram Reels work best under 3 minutes (90 s or less is ideal)." }'
