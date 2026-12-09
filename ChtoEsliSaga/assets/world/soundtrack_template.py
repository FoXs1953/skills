"""Саундтрек «Сделка. Финал»: настроение меняется по блокам сюжета, звуки — на переходах и событиях.
   Все времена — из cues.json (та же шкала, что у vo_full.wav)."""
import os, sys, json
SKILL = os.environ.get("VIDEOCREATION", os.path.expanduser("~/.claude/skills/videocreation"))
sys.path.insert(0, os.path.join(SKILL, "scripts")); HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from soundlib import *
from sfx_extra import wind, hum
C = json.load(open(os.path.join(HERE, "cues.json"))); T = lambda k: C[k]
DUR = C['end']
s = Session(dur=DUR, voice=os.path.join(HERE, "vo_full.wav"), voice_offset=0.0)
def bed(t0, t1, freqs, g=-16, cut=900):
    d = t1 - t0
    if d > .5: s.m(pad([mtof(m) for m in freqs], d, cut, min(1.2, d / 3), min(1.2, d / 3)), t0, g)
def choirs(t0, t1, notes, g=-15):
    d = t1 - t0
    if d > .5: s.m(choir([mtof(m) for m in notes], d, min(1, d / 3), min(1.2, d / 3)), t0, g)
def ticks(t0, n, step=.05, g=-28):
    for k in range(n): s.fx(tick(), t0 + k * step, g)
def H(t0, t1, f=41, g=-12):
    if t1 - t0 > .6: s.m(hum(t1 - t0, f), t0, g)

# ---------- ЦИФРА ----------
H(0, T('rc'), 36, -11); choirs(T('hk'), T('rc') - .2, [38, 45, 50], -16)
impact(s, T('hk_61')); s.m(braam(38, 1.8), T('hk_61'), -10)
s.fx(W2, T('hk_pct') - .25, -12); s.fx(thump(), T('hk_pct'), -10)
# ---------- НАПОМИНАНИЕ ----------
s.fx(W1, T('rc') - .2, -14); groove(s, T('rc'), T('ai') - .3, 96, Dm, 'pizz', kickg=-18, instg=-21)
for k in ['rc_mask', 'rc_cure', 'rc_earth']: s.fx(pop(900), T(k) + .05, -16)
s.fx(thump(), T('rc_agree'), -10)
# ---------- ГОСТИНАЯ / ЛЕДНИК / РЕГЕНТ ----------
s.fx(W1, T('ai') - .2, -16); bed(T('ai'), T('gl') - .1, [55, 59, 62], -16, 800)
s.fx(W2, T('gl') - .2, -13); H(T('gl'), T('mo') - .3, 41, -9); choirs(T('gl'), T('mo') - .3, [36, 43, 48, 51], -15)
s.fx(thump(), T('r1_year'), -11); s.fx(ting(2400, .8), T('r1'), -18)
# ---------- ПЕРВОЕ УТРО ----------
s.fx(W2, T('mo') - .25, -12); drive(s, T('mo'), T('ng') - .3, 112, Dmaj)
s.m(wind(T('ng') - T('mo')), T('mo'), -20)
s.fx(chime(1568), T('mo_disk') + .1, -14); s.m(riser(1.6, f0=300, f1=5000), T('mo_smog') - .2, -20); s.fx(ting(2600, 1.2), T('mo_mtn'), -16)
# ---------- НИГЕР ----------
s.fx(W1, T('ng') - .2, -15); bed(T('ng'), T('ng_wheat'), [50, 57, 62], -16, 700); s.m(wind(T('ng_wheat') - T('ng') + .5), T('ng'), -18)
choirs(T('ng_wheat'), T('hs') - .3, [50, 57, 62, 66], -14); impact(s, T('ng_wheat') + .1, crash_db=-16, boom_db=-8)
for i in range(14): s.fx(burst(.25, 2500, 7000, 14), T('ng_wheat') + .1 + i * .06, -28)
# ---------- БОЛЬНИЦА ----------
s.fx(W1, T('hs') - .2, -15); bed(T('hs'), T('hs_world'), [57, 60, 64], -17, 700)
s.fx(hiss(.8), T('hs_quiet'), -26); bed(T('hs_cry'), T('hs_world'), [62, 66, 69, 74], -16, 1600); s.fx(chime(2093), T('hs_happy'), -15)
s.fx(W2, T('hs_world') - .2, -13); bed(T('hs_world'), T('r2') - .3, [62, 66, 69, 74], -15, 2200)
for i in range(30): s.fx(ting(1800 + (i % 7) * 160, .25), T('hs_world') + .3 + i * .1, -28)
for i in range(3): s.fx(pop(800 + i * 150), T('hs_list') + i * .45, -16)
# ---------- ЗАКОН ----------
H(T('r2') - .5, T('by') - .2, 36, -10); choirs(T('r2') - .5, T('by') - .2, [33, 40, 45, 48], -14)
s.fx(boom(f0=55), T('r2_me'), -6); s.m(braam(33, 1.6), T('r2_me'), -10)
# ---------- ЛУЧШИЙ ГОД ----------
s.fx(W2, T('by') - .2, -12); tension_bed(s, T('by'), T('by_army') - .3, bpm=96, kick_from=T('by'))
s.fx(slide(400, 1200, .3), T('by_fist') - .1, -14); s.fx(ting(3000, .7), T('by_fist'), -12); s.fx(tick(), T('by_gun') + .45, -8); s.fx(tick(), T('by_gun') + .6, -10)
s.fx(chime(1568), T('by_month'), -15)
s.fx(W1, T('by_army') - .2, -14); drive(s, T('by_army'), T('by_odd') - .4, 118, Dmaj)
s.fx(slide(300, 900, .5), T('by_border') + .1, -15); s.fx(thump(), T('by_prison') + .3, -12)
impact(s, T('by_best'), crash_db=-14); s.fx(hiss(1.0), T('by_odd') - .4, -22); s.m(hum(1.4, 33), T('by_odd') - .2, -14)
# ---------- ГУЛ ----------
s.fx(W1, T('hm') - .2, -15); H(T('hm'), T('kg') - .2, 33, -9); bed(T('hm'), T('hm_parl') - .2, [45, 48, 52], -17, 700)
for k in range(12): s.fx(beep(900 + (k % 3) * 300, .05), T('hm') + .4 + k * .2, -27)
s.fx(W1, T('hm_parl') - .2, -14); groove(s, T('hm_parl'), T('kg') - .3, 92, Dm, 'pizz', kickg=-19, instg=-21)
s.fx(pop(1100), T('hm_dis'), -16); s.fx(pop(900), T('hm_foot'), -16)
# ---------- ДЕТСАД / АРХИВ ----------
s.fx(W1, T('kg') - .2, -15); bed(T('kg'), T('ar') - .2, [64, 67, 71, 76], -18, 2000)
for i in range(6): s.fx(ting(2093 + i * 200, .5), T('kg') + .4 + i * .5, -24)
s.fx(pop(1000), T('kg_par'), -15); s.fx(pop(1200), T('kg_par') + .5, -15); s.fx(slide(600, 200, .5), T('kg_nod'), -20)
s.fx(W2, T('ar') - .2, -12); choirs(T('ar'), T('no') - .3, [33, 40, 45, 48], -13)
for i in range(11): s.fx(ting(1500 + i * 90, .5), T('ar_same') + i * .08, -20)
s.fx(hiss(1.6), T('ar_want'), -22); s.fx(thump(), T('ar_how'), -10); s.m(braam(33, 1.8), T('ar_only'), -12)
# ---------- СВОБОДНЫЕ / КУХНЯ ----------
s.fx(W1, T('no') - .2, -15); bed(T('no'), T('dad') - .2, [57, 61, 64, 69], -15, 1400)
s.fx(W1, T('dad') - .2, -15); groove(s, T('dad'), T('mt') - .3, 92, Dm, 'marimba', kickg=-20, instg=-22)
s.fx(thump(), T('dad_tv') + .9, -12); s.fx(thump(), T('dad_tv') + 1.15, -12)
for k in ['dad_ask', 'dad_ans', 'dad_yes']: s.fx(pop(950), T(k) + .2, -16)
s.fx(chime(1760), T('kit_lina'), -16)
# ---------- МЕСЯЦ / ДОКЛАД / КАМЕРА ----------
s.fx(W2, T('mt') - .2, -13); tension_bed(s, T('mt'), T('lp') - .3, bpm=104, kick_from=T('mt'))
for k in range(16): s.fx(tick(), T('mt_12') + k * .07, -26)
s.fx(W1, T('lp') - .2, -15); bed(T('lp'), T('cam') - .2, [45, 48, 52], -17, 700); s.fx(beep(400, .25), T('lp_none'), -18)
H(T('cam'), T('cam_no'), 36, -14); heartbeat_run(s, T('cam_try'), T('cam_no') - .1, 70, 150, -11)
s.m(riser(T('cam_no') - T('cam_lips'), f0=120, f1=4000), T('cam_lips'), -18); impact(s, T('cam_no')); s.m(boom(f0=60), T('cam_no'), -6)
# ---------- ВИДЕО / СПОРЫ ----------
s.fx(W2, T('vid') - .2, -13); drive(s, T('vid'), T('try') - .3, 116, Dmaj)
for k in range(40): s.fx(tick(), T('vid_world') + .2 + k * .06, -29)
s.fx(W1, T('try') - .2, -15); groove(s, T('try'), T('yr') - .3, 108, Dmaj, 'marimba', kickg=-17, instg=-21)
for i in range(18): s.fx(pop(800 + (i % 5) * 120), T('try_where') + i * .2, -22)
s.m(slide(600, 120, 2.5), T('try_weak'), -22)
# ---------- ЧЕРЕЗ ГОД / ВОПРОС ----------
s.fx(W2, T('yr') - .2, -13); H(T('yr'), T('r3') + 1.5, 41, -12); heartbeat_run(s, T('yr_hand'), T('cd3') - .1, 72, 140, -10)
for k in ['cd3', 'cd2', 'cd1']: s.m(tom(100), T(k), -6); s.m(boom(f0=70), T(k), -12)
s.m(hum(T('ct') - T('r3') + 1.0, 33), T('r3') - 1.0, -14)
# ---------- ПОДСЧЁТ ----------
for k in range(int((T('n52') - T('ct')) / .08)): s.fx(tick(), T('ct') + k * .08, -24)
for k in ['n49', 'n50', 'n51']: s.m(tom(120), T(k), -9)
impact(s, T('n52')); s.m(braam(38, 2.0), T('n52'), -10); choirs(T('n52') + .3, T('wr') - .2, [50, 57, 62, 66], -14)
# ---------- УХОД ----------
s.fx(W2, T('wr') - .2, -12); H(T('wr'), T('go'), 36, -10); choirs(T('wr'), T('st') - .3, [45, 52, 57], -16)
for i in range(13): s.fx(slide(500, 90, .5), T('go') + .2 + i * .24, -21)
s.fx(W1, T('go_disk') - .2, -15); s.m(slide(700, 80, 1.6), T('go_disk') + .3, -18); s.fx(beep(700, .1), T('go_cars'), -22)
s.fx(W1, T('st') - .2, -15); bed(T('st'), T('lw') - .3, [62, 66, 69, 74], -15, 2000); s.fx(chime(1568), T('st_cured'), -15); s.fx(chime(1760), T('st_20'), -15)
H(T('lw') - .2, T('gone'), 36, -12); choirs(T('r4') - .3, T('gone') - .1, [38, 45, 50, 53], -14)
s.fx(W1, T('gone') - .2, -15); s.m(wind(T('tea') - T('gone')), T('gone'), -14); s.fx(ting(2600, 2.0), T('gone_coin'), -12)
# ---------- ЧАЙ / ФИНАЛ ----------
s.fx(W1, T('tea') - .2, -15); groove(s, T('tea'), T('fin') - .3, 96, Dmaj, 'marimba', kickg=-18, instg=-20)
for i in range(3): s.fx(pop(900 + i * 150), T('tea') + 1.0 + i * 1.2, -15)
choirs(T('fin'), DUR - .2, [50, 57, 62, 66], -14); s.fx(boom(f0=60), T('fin'), -8); impact(s, T('fin_no'), crash_db=-13)
s.fx(pop(900), T('cta_sub'), -14); final_chord(s, T('cta_sub') + .5, gdb=-15)
for k in ['rc', 'ai', 'gl', 'mo', 'ng', 'hs', 'by', 'hm', 'kg', 'ar', 'no', 'dad', 'mt', 'lp', 'vid', 'try', 'yr', 'wr', 'st', 'tea', 'fin']: s.fx(W1, T(k) - .2, -18)

GAIN = {('rc', 'ai'): 11, ('ai', 'gl'): 7, ('gl', 'mo'): -4, ('mo', 'ng'): -2, ('hs', 'r2'): 6, ('r2', 'by'): -5.5, ('by', 'hm'): -6, ('hm', 'kg'): -4.5, ('kg', 'ar'): 6, ('ar', 'no'): 8.5, ('no', 'dad'): 5, ('dad', 'mt'): 10.5, ('mt', 'lp'): 4.5, ('vid', 'try'): -4, ('try', 'yr'): 6, ('yr', 'ct'): -5, ('wr', 'st'): 4.5, ('st', 'lw'): 4.3, ('tea', 'fin'): 5}
s.section_gain([(T(a) - .2, T(b) - .2, g) for (a, b), g in GAIN.items()])
s.mixdown(os.path.join(HERE, "mix.wav"))
ks = ['hk', 'rc', 'ai', 'gl', 'mo', 'ng', 'hs', 'r2', 'by', 'hm', 'kg', 'ar', 'no', 'dad', 'mt', 'lp', 'vid', 'try', 'yr', 'ct', 'wr', 'st', 'lw', 'tea', 'fin', 'end']
s.stems([(T(a), T(b)) for a, b in zip(ks, ks[1:]) if T(b) > T(a)])
