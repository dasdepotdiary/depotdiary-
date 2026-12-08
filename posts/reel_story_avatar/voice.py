"""Stimme mit Zeichen-Zeitstempeln: python voice.py <story> <ausgabe-name>"""
import base64
import json
import os
import sys
from pathlib import Path

import requests
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")
story, name = sys.argv[1], sys.argv[2]
out = ROOT / "output" / name
out.mkdir(parents=True, exist_ok=True)
sentences = json.loads((Path(__file__).parent / "stories.json").read_text(encoding="utf-8"))[story]["sentences"]
text = " ".join(sentences)
print(len(text), "Zeichen")

if not (out / "alignment.json").exists():
    r = requests.post(
        "https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL/with-timestamps",
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"},
        json={"text": text, "model_id": "eleven_multilingual_v2",
              "voice_settings": {"stability": 0.4, "similarity_boost": 0.8, "style": 0.3}},
        timeout=180)
    if not r.ok:
        sys.exit(f"Fehler {r.status_code} {r.text[:300]}")
    j = r.json()
    (out / "voice.mp3").write_bytes(base64.b64decode(j["audio_base64"]))
    (out / "alignment.json").write_text(json.dumps(j["alignment"], ensure_ascii=False), encoding="utf-8")

al = json.loads((out / "alignment.json").read_text(encoding="utf-8"))
assert "".join(al["characters"]) == text
start, end = al["character_start_times_seconds"], al["character_end_times_seconds"]
result, pos = [], 0
for s in sentences:
    words, i = [], pos
    for w in s.split(" "):
        words.append({"w": w, "s": start[i], "e": end[i + len(w) - 1]})
        i += len(w) + 1
    result.append({"s": words[0]["s"], "e": words[-1]["e"], "words": words})
    pos += len(s) + 1
(out / "words.json").write_text(json.dumps(result, ensure_ascii=False), encoding="utf-8")
print("Ende bei", round(result[-1]["e"], 1), "s")
