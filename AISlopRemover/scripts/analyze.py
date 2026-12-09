"""Beats, loudness per 0.5 s and drop candidates of one music file.
Usage: python3 analyze.py <track.mp3>   (run inside a HyperFrames project, or set HF_PROJECT)
Writes <track>.an.json, which music_build.py reads."""
import json, subprocess, sys, array, math, os
import os; f = os.path.abspath(sys.argv[1])
b = json.loads(subprocess.run(["npx","hyperframes","beats",f,"--json"],capture_output=True,text=True,cwd=os.environ.get("HF_PROJECT", os.getcwd())).stdout)
SR=8000
raw = subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","s16le","-"],capture_output=True).stdout
a = array.array("h"); a.frombytes(raw)
dur=len(a)/SR
def rms(t0,t1):
    s=a[int(t0*SR):int(t1*SR)]
    return math.sqrt(sum(x*x for x in s)/max(1,len(s)))/32768
bt=b["beatTimes"]; bpm=b["bpm"]
print(f"dur {dur:.2f} bpm {bpm} beats {len(bt)} first {bt[:4]}")
# energy per half second
env=[rms(i*0.5,i*0.5+0.5) for i in range(int(dur*2))]
print("env:", " ".join(f"{e*100:.0f}" for e in env))
# drop candidates: energy of next 2s / prev 2s at each beat
c=[]
for t in bt:
    if t<1 or t>dur-2: continue
    r=rms(t,t+2)/(rms(t-2,t)+1e-4); c.append((r,t,rms(t,t+2)))
c.sort(reverse=True)
print("drops:", [(round(t,2),round(r,2),round(e*100)) for r,t,e in c[:6]])
json.dump({"bpm":bpm,"beats":bt,"dur":dur,"env":env},open(f+".an.json","w"))
