"""Builds one music mix per variant: the track is cut on its beat grid so its hits land on the
video's moments, then mixed under the voice. Run from the music work folder:

  vN/assets/bgm/track.mp3   catalog tracks (one folder per variant), each analysed by analyze.py
  build/voice.wav           the ad's sound:   ffmpeg -i render.mp4 -vn -ac 2 -ar 44100 build/voice.wav
  build/boom.wav            hit:  ffmpeg -f lavfi -i "aevalsrc='0.95*sin(2*PI*(62-30*t)*t)*exp(-3.5*t)+0.5*(random(0)*2-1)*exp(-28*t)':s=44100:d=1.4" -af lowpass=f=4000 -ac 2 build/boom.wav
  build/whoosh.wav          rise: ffmpeg -f lavfi -i "aevalsrc='(random(0)*2-1)*pow(t/0.62,3)':s=44100:d=0.62" -af "highpass=f=800,lowpass=f=7000,volume=0.6" -ac 2 build/whoosh.wav

Outputs: page/mix-vN.mp3 (voice + music, for the mockup page) and build/stem-vN.wav (music only,
for the HyperFrames project). Change END and the moment constants below for a new ad, and the
VARIANTS / plan() entries for new tracks. The plans below are the Sportura 13 Dec ad."""
import json, subprocess, os, sys

ROOT = os.getcwd()
END = 36.2
D, T2, C1, C2, C3, E = 7.62, 8.31, 15.9, 19.95, 25.8, 29.6
BED, BUMP, LOUD = 0.19, 0.42, 0.78


def an(path):
    return json.load(open(os.path.join(ROOT, path + ".an.json")))


def snap(beats, t):
    return min(beats, key=lambda b: abs(b - t))


def fill(beats, dur, src, a, b, back=16):
    # dur here is the usable end of the track (after it the track fades or breaks)
    """Plays source from src over timeline [a, b); when the source runs out, jumps back `back` beats."""
    segs, cur, t = [], snap(beats, src), a
    limit = dur
    while t < b - 1e-3:
        need = b - t
        if cur + need <= limit:
            segs.append((cur, t, b)); break
        i0 = beats.index(snap(beats, cur))
        ends = [beats[i] for i in range(i0 + 8, len(beats), 8) if beats[i] <= limit]
        j = ends[-1] if ends else snap(beats, limit - 0.5)
        segs.append((cur, t, t + (j - cur)))
        t += j - cur
        jb = beats.index(snap(beats, j))
        cur = beats[max(0, jb - back)]
    return segs


VARIANTS = {
    1: dict(name="Трап · стоп перед датой", src="v1/assets/bgm/track.mp3", drop=6.0, end=24.0),
    2: dict(name="Фонк · из-под воды", src="v2/assets/bgm/track.mp3", drop=7.74, end=29.0),
    3: dict(name="Электроника · разгон и два дропа", src="v3/assets/bgm/track.mp3", drop=15.47, end=28.8),
    4: dict(name="Стомп · удар на каждую цифру", src="v4/assets/bgm/track.mp3", drop=7.51, end=29.2),
    5: dict(name="Буумбэп · скретч-пауза", src="v5/assets/bgm/track-2.mp3", drop=13.02, end=27.3),
}


def plan(n):
    v = VARIANTS[n]; A = an(v["src"]); bt, dur = A["beats"], v["end"]
    drop = snap(bt, v["drop"]); i = bt.index(drop)
    segs, gain, lp, sfx, slow = [], [], [], [], []
    g = lambda *kv: gain.extend(kv)
    if n == 1:
        # Beat under the intro, dead stop on the cut, drop restarts on the date slam
        segs += fill(bt, dur, drop, 0, 7.0)
        segs += fill(bt, dur, drop, D, E - 0.0)
        segs += fill(bt, dur, drop, E, END)
        sfx += [("whoosh", D - 0.62, 0.55), ("boom", D, 0.75)]
        g((0, 0), (0.4, BED), (6.95, BED), (7.0, 0), (D - 0.01, 0), (D, BUMP), (D + 0.6, BUMP), (D + 1.4, BED))
        for c in (C1, C2, C3):  # short stop before each condition number
            g((c - 0.24, BED), (c - 0.22, 0), (c - 0.01, 0), (c, BED + 0.08), (c + 0.5, BED))
        g((E - 0.36, BED), (E - 0.34, 0), (E - 0.01, 0), (E, LOUD), (END - 1.2, LOUD), (END, 0))
        sfx += [("boom", E, 0.5)]
    elif n == 2:
        # Muffled until the date, filter opens on the slam; short muffle again before the end card
        segs += fill(bt, dur, bt[0], 0, D)
        segs += fill(bt, dur, drop, D, E)
        segs += fill(bt, dur, drop, E, END)
        lp += [(0, D, 420), (E - 0.9, E, 600)]
        sfx += [("boom", D, 0.7)]
        g((0, 0), (0.5, BED + 0.08), (D - 0.01, BED + 0.08), (D, BUMP), (D + 0.6, BUMP), (D + 1.4, BED),
          (E - 0.9, BED), (E - 0.01, BED), (E, LOUD), (END - 1.2, LOUD), (END, 0))
    elif n == 3:
        # The track's own build-up runs into the date: its drop lands on the slam; calmer part under the rules; second drop on the end card
        start = drop - D
        segs += fill(bt, dur, start, 0, D) if start >= 0 else []
        segs += fill(bt, dur, drop, D, 12.05)
        calm = snap(bt, 7.3)
        segs += fill(bt, dur, calm, 12.05, E, back=16)
        segs += fill(bt, dur, drop, E, END)
        sfx += [("boom", D, 0.6), ("whoosh", E - 0.62, 0.45)]
        g((0, BED), (D - 0.01, BED + 0.06), (D, BUMP), (D + 0.6, BUMP), (D + 1.4, BED), (E - 0.62, BED),
          (E - 0.01, BED + 0.1), (E, LOUD), (END - 1.2, LOUD), (END, 0))
    elif n == 4:
        # Drums enter with the date; an extra stomp lands on every condition number
        segs += fill(bt, dur, bt[0], 0, D)
        segs += fill(bt, dur, drop, D, E)
        segs += fill(bt, dur, drop, E, END)
        sfx += [("boom", D, 0.75)] + [("boom", c, 0.45) for c in (C1, C2, C3)] + [("boom", E, 0.6)]
        g((0, 0), (0.4, BED), (D - 0.01, BED), (D, BUMP), (D + 0.6, BUMP), (D + 1.4, BED), (E - 0.01, BED),
          (E, LOUD), (END - 1.2, LOUD), (END, 0))
    elif n == 5:
        # Groove from the start; the record slows down to a stop before the date and before the end card
        segs += fill(bt, dur, bt[0], 0, D - 0.32)
        segs += fill(bt, dur, drop, D, E - 0.32)
        segs += fill(bt, dur, drop, E, END)
        slow += [(D - 0.32, 0.32), (E - 0.32, 0.32)]
        sfx += [("boom", D, 0.7)]
        g((0, 0), (0.4, BED), (D - 0.01, BED), (D, BUMP), (D + 0.6, BUMP), (D + 1.4, BED), (E - 0.01, BED),
          (E, LOUD), (END - 1.2, LOUD), (END, 0))
    return v, segs, sorted(gain), lp, sfx, slow


def vol_expr(kf):
    kf = sorted(kf)
    e = f"{kf[-1][1]}"
    for (t0, g0), (t1, g1) in reversed(list(zip(kf, kf[1:]))):
        if t1 - t0 < 1e-6:
            continue
        e = f"if(lt(t\\,{t1:.3f})\\,{g0}+({g1}-{g0})*(t-{t0:.3f})/{t1 - t0:.3f}\\,{e})"
    return f"if(lt(t\\,{kf[0][0]:.3f})\\,{kf[0][1]}\\,{e})"


def build(n):
    v, segs, gain, lp, sfx, slow = plan(n)
    src = os.path.join(ROOT, "build", f"norm{n}.wav")
    if not os.path.exists(src):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(ROOT, v["src"]), "-ac", "2", "-ar", "44100",
                        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", src], check=True)
    # Every piece is rendered to its own file, already placed on the 36.2 s timeline and padded to full
    # length, so the final mix only sums equal-length files (late-starting inputs got lost in one big graph).
    pieces = []
    def place(path, chain, t0, name, ss=None, dur=None):
        # silence of t0 seconds, then the clip (input-seeked), padded to the full length
        out = os.path.join(ROOT, "build", f"p{n}_{name}.wav")
        clip = (["-ss", f"{ss:.4f}"] if ss is not None else []) + (["-t", f"{dur:.4f}"] if dur else []) + ["-i", path]
        pre = ["-f", "lavfi", "-t", f"{t0:.4f}", "-i", "anullsrc=r=44100:cl=stereo"] if t0 > 0.0005 else []
        ci = 1 if pre else 0
        g = f"[{ci}:a]aresample=44100,aformat=channel_layouts=stereo,{chain.rstrip(',') or 'anull'}[c];"
        g += (f"[0:a][c]concat=n=2:v=0:a=1," if pre else "[c]") + f"apad=whole_dur={END},atrim=0:{END}[o]"
        subprocess.run(["ffmpeg", "-y", "-v", "error", *pre, *clip, "-filter_complex", g, "-map", "[o]", out], check=True)
        pieces.append(out)
    for k, (s0, a, b) in enumerate(segs):
        L = b - a
        place(src, f"afade=t=in:d=0.01,afade=t=out:st={max(0, L - 0.012):.4f}:d=0.012", a, f"s{k}", ss=s0, dur=L)
    for j, (t, L) in enumerate(slow):  # tape stop: the music carries on, slowing down and fading out
        s0, a, _ = [x for x in segs if x[1] < t - 1e-3][-1]
        pos = s0 + (t - a)
        place(src, f"asetrate=44100*0.62,aresample=44100,afade=t=out:st=0:d={L:.3f}", t, f"slow{j}", ss=pos, dur=L * 0.62)
    nm = len(pieces)
    for k, (kind, t, gg) in enumerate(sfx):
        place(os.path.join(ROOT, "build", f"{kind}.wav"), f"volume={gg}", t, f"fx{k}")
    ins = []
    for pth in [os.path.join(ROOT, "build/voice.wav")] + pieces:
        ins += ["-i", pth]
    f = ["".join(f"[{1 + k}:a]" for k in range(nm)) + f"amix=inputs={nm}:normalize=0[mus0]"]
    cur = "mus0"
    for q, (a, b, fr) in enumerate(lp):
        f.append(f"[{cur}]lowpass=f={fr}:p=2:enable='between(t,{a},{b - 0.005})'[lp{q}]"); cur = f"lp{q}"
    f.append(f"[{cur}]volume='{vol_expr(gain)}':eval=frame[mus]")
    fx = "".join(f"[{1 + nm + k}:a]" for k in range(len(sfx)))
    f.append(f"[0:a][mus]{fx}amix=inputs={2 + len(sfx)}:normalize=0,atrim=0:{END},alimiter=limit=0.93:level=false[out]")
    script = os.path.join(ROOT, "build", f"fc{n}.txt")
    open(script, "w").write(";\n".join(f))
    out = os.path.join(ROOT, "page", f"mix-v{n}.mp3")
    subprocess.run(["ffmpeg", "-y", "-v", "error", *ins, "-/filter_complex", script, "-map", "[out]",
                    "-c:a", "libmp3lame", "-b:a", "160k", out], check=True)
    # Music-only stem for the Reel project: same graph without the voice (the video keeps its own sound)
    stem = f[:-1] + [f"[mus]{fx}amix=inputs={1 + len(sfx)}:normalize=0,atrim=0:{END}[out]"]
    open(script, "w").write(";\n".join(stem))
    subprocess.run(["ffmpeg", "-y", "-v", "error", *ins, "-/filter_complex", script, "-map", "[out]",
                    os.path.join(ROOT, "build", f"stem-v{n}.wav")], check=True)
    hits = {"segs": [(round(s, 2), round(a, 2), round(b, 2)) for s, a, b in segs], "sfx": sfx, "lp": lp, "slow": slow}
    print(n, v["name"], json.dumps(hits, ensure_ascii=False))


if __name__ == "__main__":
    for n in (map(int, sys.argv[1:]) if sys.argv[1:] else VARIANTS):
        build(n)
