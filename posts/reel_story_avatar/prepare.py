"""Bereitet Ton + Daten fuer das Avatar-Story-Reel vor.

Eingabe in output/<name>/: voice.mp3, alignment.json, words.json
Ausgabe: data.js, mix.wav, scene.html (Kopie)

Musik und Soundeffekte werden hier selbst synthetisiert (keine Fremdlizenzen).
"""
import json
import shutil
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).parent
NAME, STORY, CHARACTER = sys.argv[1:4]
CFG = json.loads((Path(__file__).parent / "stories.json").read_text(encoding="utf-8"))[STORY]
BTC = float(sys.argv[4]) if len(sys.argv) > 4 else 0
BTC_DATE = sys.argv[5] if len(sys.argv) > 5 else ""
O = ROOT / "output" / NAME
SR = 44100
SPEED = 1.07
FPS = 30

raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(O / "voice.mp3"), "-af", f"atempo={SPEED}",
                      "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
voice = np.frombuffer(raw, dtype=np.float32).copy()
voice *= 0.92 / max(1e-6, np.abs(voice).max())

align = json.loads((O / "alignment.json").read_text(encoding="utf-8"))
for k in ("character_start_times_seconds", "character_end_times_seconds"):
    align[k] = [v / SPEED for v in align[k]]
sents = json.loads((O / "words.json").read_text(encoding="utf-8"))
for s in sents:
    s["s"] /= SPEED
    s["e"] /= SPEED
    for w in s["words"]:
        w["s"] /= SPEED
        w["e"] /= SPEED

dur = round(len(voice) / SR + 1.3, 2)
n = int(dur * SR)
voice = np.pad(voice, (0, max(0, n - len(voice))))[:n]

# Huellkurve fuer die Mundbewegung
hop = SR // FPS
env = np.array([np.sqrt(np.mean(voice[i:i + hop] ** 2) + 1e-12) for i in range(0, n, hop)])
env = np.clip(env / np.percentile(env, 95), 0, 1)

(O / "data.js").write_text("const DATA=" + json.dumps(
    {"story": STORY, "character": CHARACTER, "btc": BTC, "btcDate": BTC_DATE, "sentences": sents, "align": align, "env": [round(float(v), 3) for v in env], "fps": FPS, "duration": dur},
    ensure_ascii=False) + ";", encoding="utf-8")
for f in ("scene.html", "chars.js", "stories.js"):
    shutil.copy(HERE / f, O / f)

# ---------- Musikbett ----------
rng = np.random.default_rng(7)
t = np.arange(n) / SR
mix = np.zeros(n)


def add(sig, at, gain=1.0):
    i = int(max(0, at) * SR)
    if i >= n:
        return
    m = min(len(sig), n - i)
    mix[i:i + m] += sig[:m] * gain


def tone(f, length, decay, harm=(1, .35, .12)):
    tt = np.arange(int(length * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * (k + 1) * tt) for k, a in enumerate(harm))
    return s * np.exp(-tt * decay) * np.minimum(1, tt / 0.008)


BPM = 100
beat = 60 / BPM
chords = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]  # Am F C G
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
squeeze_start, squeeze_end = sents[CFG["tense"][0]]["s"], sents[CFG["tense"][1]]["s"]
step = 0
while step * beat / 2 < dur:
    at = step * beat / 2
    chord = chords[(step // 16) % 4]
    add(tone(hz(chord[(step % 4) % 3] + (12 if step % 4 == 3 else 0)), .5, 9), at, .045)
    if step % 2 == 0:
        add(tone(hz(chord[0] - 24), .55, 5, (1, .5)), at, .11)
        kt = np.arange(int(.22 * SR)) / SR
        kick = np.sin(2 * np.pi * (48 * kt + 60 * (1 - np.exp(-kt * 30)) / 30)) * np.exp(-kt * 17)
        add(kick, at, .16 if at < squeeze_start or at > squeeze_end else .27)
    hat = rng.standard_normal(int(.05 * SR))
    hat = np.diff(hat, prepend=0) * np.exp(-np.arange(len(hat)) / SR * 90)
    add(hat, at, .018 if step % 2 else .009)
    if squeeze_start <= at < squeeze_end:
        add(hat, at + beat / 4, .016)
    step += 1
# Flaeche
for i in range(int(dur / (beat * 8)) + 1):
    L = int(beat * 8 * SR)
    tt = np.arange(L) / SR
    pad = sum(np.sin(2 * np.pi * hz(m) * tt) + np.sin(2 * np.pi * hz(m) * 1.004 * tt) for m in chords[i % 4])
    shape = np.minimum(1, tt / .8) * np.minimum(1, (L / SR - tt) / .8)
    add(pad * shape, i * beat * 8, .011)


# ---------- Effekte ----------
def whoosh(length=.36):
    L = int(length * SR)
    noise = rng.standard_normal(L)
    out = np.zeros(L)
    y = 0.0
    for i in range(L):
        a = .02 + .28 * np.sin(np.pi * i / L) ** 2
        y += a * (noise[i] - y)
        out[i] = y
    return out * np.sin(np.pi * np.arange(L) / L) ** 2


def impact():
    tt = np.arange(int(.9 * SR)) / SR
    boom = np.sin(2 * np.pi * (38 * tt + 50 * (1 - np.exp(-tt * 9)) / 9)) * np.exp(-tt * 4.5)
    return boom + rng.standard_normal(len(tt)) * np.exp(-tt * 30) * .25


def word_time(k, sub):
    for w in sents[k]["words"]:
        if sub.lower() in w["w"].lower():
            return w["s"]
    return sents[k]["s"]


add(impact(), 0.0, .38)
for s in sents[1:]:
    add(whoosh(), s["s"] - .34, .5)
for k_sent, w in CFG["hits"]:
    add(impact(), word_time(k_sent, w) + (.45 if w == "1000" else 0), .36)
# Ticken beim Hochzaehlen (steigende Tonhoehe)
k1, w1, k2, w2 = CFG["ticker"]
a, b = word_time(k1, w1), word_time(k2, w2) + .5
at = a
while at < b:
    add(tone(500 + 1300 * ((at - a) / (b - a)), .06, 55), at, .10)
    at += max(.035, .13 * (1 - (at - a) / (b - a)))
for k_sent, w in CFG["dings"]:
    add(tone(880, .28, 14), word_time(k_sent, w), .09)
    add(tone(1320, .28, 16), word_time(k_sent, w) + .07, .07)

# Ducking unter der Stimme
win = int(.12 * SR)
level = np.convolve(np.abs(voice), np.ones(win) / win, mode="same")
duck = 1 - 0.45 * np.clip(level / 0.08, 0, 1)
final = voice + mix * duck
fade = int(.8 * SR)
final[-fade:] *= np.linspace(1, 0, fade)
final = np.tanh(final * 1.05) / np.tanh(1.05)
final *= 0.97 / max(1.0, np.abs(final).max())
with wave.open(str(O / "mix.wav"), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((final * 32767).astype(np.int16).tobytes())
print("Dauer", dur, "s")
print("Satzstarts", [round(s["s"], 2) for s in sents])
