#!/bin/sh
# Aufruf: build.sh <name> <stills|video> [zeiten]
set -e
R="C:/Users/rasch/depotdiary"; W="$R/output/$1"; cd "$R"
if [ "$2" = stills ]; then
  timeout 250 node posts/reel_story_avatar/render.mjs "$W" stills "$3"
  .venv/Scripts/python.exe -c "
from PIL import Image
from pathlib import Path
import sys
f=sorted(Path(sys.argv[1]).glob('still_*.jpg'))[:int(sys.argv[2])]
s=Image.new('RGB',(432*4,768*((len(f)+3)//4)))
for i,p in enumerate(f): s.paste(Image.open(p).resize((432,768)),(432*(i%4),768*(i//4)))
s.save(Path(sys.argv[1])/'sheet.jpg',quality=90)
" "$W" "$(echo "$3" | tr ',' '\n' | wc -l)"
else
  timeout 590 node posts/reel_story_avatar/render.mjs "$W" video
  cd "$W"
  ffmpeg -y -loglevel error -i video_noaudio.mp4 -i mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -ac 2 -c:v libx264 -crf 24 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart -shortest reel.mp4
  ffmpeg -y -loglevel error -i reel.mp4 -vf "fps=1/1.6,scale=216:384,tile=8x3" -frames:v 1 contact.jpg
  ffprobe -v error -show_entries format=duration,size -of compact reel.mp4
fi
