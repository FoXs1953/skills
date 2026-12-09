#!/usr/bin/env python3
"""Лёгкое выравнивание текста по озвучке без Whisper: паузы в звуке ↔ границы фраз (динамическое программирование).
   Пишет <mp3>.words.json в формате [[слово, начало, конец], ...] — как asr_words.py.
   Запуск: python3 align_text.py текст.txt запись.mp3"""
import sys, re, json, subprocess, numpy as np
SR = 16000
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
txt = re.sub(r"\[[^\]]*\]", " ", open(sys.argv[1]).read())
x = load(sys.argv[2]); fr = SR // 100; n = len(x) // fr
e = 20 * np.log10(np.sqrt(np.mean(x[:n * fr].reshape(n, fr) ** 2, axis=1)) + 1e-9)
thr = max(np.percentile(e, 95) - 32, -48); sp = e > thr
# сглаживание: убрать «дыры» < 60 мс в речи и всплески < 40 мс
def runs(b):
    out = []; i = 0
    while i < len(b):
        j = i
        while j < len(b) and b[j] == b[i]: j += 1
        out.append((b[i], i, j)); i = j
    return out
for v, a, b in runs(sp):
    if not v and b - a < 6 and a > 0: sp[a:b] = True
for v, a, b in runs(sp):
    if v and b - a < 4: sp[a:b] = False
R = runs(sp)
speech = [(a / 100, b / 100) for v, a, b in R if v]
pauses = [((a / 100 + b / 100) / 2, (b - a) / 100, a / 100, b / 100) for v, a, b in R if not v and 0 < a and b < len(sp)]
# фразы
units = [u.strip() for u in re.split(r"(?<=[.!?…:»])\s+|\s+—\s+", txt) if u.strip()]
def L(s): return len(re.sub(r"[^\wё]", "", s.lower())) + 3
lens = np.array([L(u) for u in units], float)
t0, t1 = speech[0][0], speech[-1][1]
tot_sp = sum(b - a for a, b in speech)
# время речи на символ → ожидаемое накопленное речевое время каждой границы
cum = np.cumsum(lens)[:-1] / lens.sum() * tot_sp
# накопленное речевое время в момент каждой паузы
def sp_before(t): return sum(max(0, min(b, t) - a) for a, b in speech)
P = [(pc, dur, pa, pb, sp_before(pc)) for pc, dur, pa, pb in pauses]
NU, NP = len(cum), len(P)
INF = 1e18; D = np.full((NU + 1, NP + 1), INF); B = np.zeros((NU + 1, NP + 1), int); D[0, :] = 0
for i in range(1, NU + 1):
    best = INF; bj = -1
    for j in range(1, NP + 1):
        if D[i - 1, j - 1] < best: best = D[i - 1, j - 1]; bj = j - 1
        pc, dur, pa, pb, s = P[j - 1]
        cost = ((s - cum[i - 1]) / 1.2) ** 2 - 2.5 * min(dur, .8)
        if best + cost < D[i, j]: D[i, j] = best + cost; B[i, j] = bj
jend = int(np.argmin(D[NU, 1:])) + 1 if NU else 0
bounds = []; j = jend
for i in range(NU, 0, -1): bounds.append(j); j = B[i, j]
bounds = bounds[::-1]
starts = [t0] + [P[j - 1][3] for j in bounds]; ends = [P[j - 1][2] for j in bounds] + [t1]
words = []
for u, a, b in zip(units, starts, ends):
    seg = [(max(a, sa), min(b, sb)) for sa, sb in speech if sb > a and sa < b]
    st = sum(q - p for p, q in seg) or (b - a)
    ws = u.split(); wl = np.array([L(w) for w in ws], float); c = np.concatenate([[0], np.cumsum(wl)]) / wl.sum() * st
    def at(v):
        for p, q in seg:
            if v <= q - p: return p + v
            v -= q - p
        return b
    for k, w in enumerate(ws): words.append([w, round(at(c[k]), 3), round(at(c[k + 1]), 3)])
json.dump(words, open(sys.argv[2] + ".words.json", "w"), ensure_ascii=False)
print(f"{sys.argv[2]}: фраз {len(units)}, пауз {len(pauses)}, речь {t0:.2f}–{t1:.2f}s")
