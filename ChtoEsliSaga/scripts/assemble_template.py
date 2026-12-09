#!/usr/bin/env python3
"""ШАБЛОН (пример «Сделка. Финал»). Поменяй под свою серию: A (метки «ключ|кусок|начало фразы»), PAUSE (паузы перед метками), PLAN (порядок кусков и вставок антагониста), TAKE (выбранные дубли).
Сборка озвучки: части рассказчика + реплики Регента + паузы → vo_full.wav, cues.js.
Метки находятся по словам из Whisper (<mp3>.words.json) и уточняются по паузам в звуке."""
import json, re, subprocess, sys, os, difflib
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); EL = os.path.join(HERE, '..', 'el'); OUT = os.path.join(HERE, '..', 'video')
SR = 48000
TAKE = {'A': 'A_g1', 'B': 'B_g1', 'C': 'C_g1', 'D': 'D_g1', 'R': 'R_g1'}
if len(sys.argv) > 1: TAKE.update(json.loads(sys.argv[1]))
NUM = re.compile(r"^(ноль|нул|од(ин|на|ну|ной|ного|ном)|дв(а|е|ух|ум|енадцат|адцат|ести)|тр(и|ех|ем|ет|ид|ист)|четыр|пят|шест|сем|восем|восьм|девят|десят|сорок|сто|сот|миллион|миллиард|тысяч|триллион|полтор)")
def toks(s): return re.sub(r"[^а-яё0-9 ]", " ", s.lower().replace("ё", "е")).split()
def keep(w): return w and not w[0].isdigit() and not NUM.match(w)
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
# ---------- метки: (ключ, часть, начало фразы) ----------
A = """hk|A|восемь миллиардов человек
hk_screen|A|и на всех экранах
hk_pct|A|процент сказали да
rc|A|если ты пропустил
rc_mask|A|на землю пришел
rc_cure|A|он предложил вылечить
rc_earth|A|взамен он попросил
rc_agree|A|и мир согласился
ai|A|айдана открывает глаза
ai_dad|A|отец сидит рядом
ai_ask|A|она снова не
gl|A|а в альпах
mo|A|первое утро
mo_jam|A|обычная пробка
mo_wrong|A|но что то не так
mo_silent|A|машины едут без
mo_exh|A|ни одна выхлопная
mo_disk|A|ночью на каждой
mo_fuel|A|и все что работало
mo_smog|A|над городом впервые
mo_mtn|A|горы видно
ng|A|в нигере фермер
ng_wheat|A|пшеница стоит
ng_night|A|за одну ночь
hs|A|а айдана приходит
hs_beds|A|тридцать коек
hs_quiet|A|тишина
hs_cry|A|она садится
hs_happy|A|впервые за десять
hs_world|A|тот же день
hs_list|A|рак диабет
hs_queue|A|очереди на пересадку
r1|R|вы сказали да
r1_year|R|через год я
r1_stay|R|пока вы отвечаете
r2|R|а теперь мой
r2_law|R|никто на земле
r2_me|R|даже я
r3|R|да или нет
r4|R|одиннадцать миров
r4_first|R|вы первые
r4_long|R|я искал вас
by|B|и это работает
by_gun|B|пистолеты не стреляют
by_fist|B|кулак останавливается
by_month|B|за первый месяц
by_army|B|армии распускают
by_border|B|границы открывают
by_prison|B|тюрьмы пустеют
by_best|B|люди говорят что
by_arg|B|и с цифрами
by_odd|B|вот это и стало
hm|B|лина физик из
hm_hum|B|гул из города
hm_disk|B|он стал тише
hm_home|B|в каждом доме
hm_see|B|она замечает то
hm_parl|B|в парламентах все
hm_dis|B|под видео нет
hm_foot|B|в футбольных чатах
kg|B|воспитательница детского сада
kg_no|B|дети перестали
kg_kasha|B|не капризничают
kg_nod|B|просто кивают
kg_par|B|родители отвечают
ar|B|лина сравнивает
ar_same|B|в одиннадцати мирах
ar_3y|B|через три года
ar_want|B|даже если очень
ar_how|B|гул не запрещает
ar_want2|B|он делает так
ar_only|B|и действует он
no|C|значит остальные свободны
no_3b|C|три миллиарда человек
no_find|C|они быстро находят
no_argue|C|их легко узнать
dad|C|айдана замечает что
dad_tv|C|с телевизором
dad_her|C|и только с ним
dad_ask|C|тогда она наконец
dad_ans|C|ерлан улыбается
dad_yes|C|а ты да
kit|C|с тех пор
kit_lina|C|а лина в
kit_weak|C|в домах где
mt|C|до второго вопроса
mt_half|C|чтобы он ушел
mt_39|C|в первый раз
mt_12|C|не хватает двенадцати
mt_bil|C|это почти миллиард
mt_hum|C|под гулом который
lp|C|лина публикует все
lp_none|C|но доклады никто
cam|C|тогда айдана включает
cam_same|C|ту самую что
cam_try|C|она пытается сказать
cam_lips|C|губы не слушаются
cam_sec|C|секунда
cam_no|C|нет видео длится
vid|C|видео длится минуту
vid_world|C|его смотрит вся
vid_feel|C|потому что каждый
try|C|и люди начинают
try_where|C|на кухнях в метро
try_not|C|не с ним
try_small|C|сначала о мелочах
try_weak|C|миллиарды споров за
yr|C|ровно через год
yr_hand|C|айдана держит отца
ct|D|подсчет четыре секунды
ct_52|D|процента сказали нет
wr|D|мир ждет его
wr_law|D|но его закон
go|D|город на леднике
go_disk|D|золотые диски на
go_cars|D|машины в алматы
st|D|но рак не
st_cured|D|что вылечено то
st_wheat|D|пшеница в нигере
st_arch|D|а у лины
st_20|D|ученые говорят лет
lw|D|перед тем как
gone|D|он исчез так
gone_coin|D|на льду осталась
gone_slit|D|с одной щелью
tea|D|а в алматы
fin|D|он предложил вылечить
fin_earth|D|взамен землю
fin_yes|D|мы сказали да
fin_no|D|а потом вспомнили
cta|D|а ты бы
cta_com|D|напиши в комментариях
cta_sub|D|и подпишись"""
ANCH = [l.split('|') for l in A.strip().split('\n')]
DIGIT = {'десять': '10', 'девять': '9', 'восемь': '8', 'семь': '7', 'шесть': '6', 'пять': '5', 'четыре': '4', 'три': '3', 'два': '2', 'один': '1'}
# паузы (сек) ПЕРЕД меткой и вставки Регента
PAUSE = {'rc': .6, 'ai': 1.0, 'gl': .5, 'ng': .9, 'hs': 1.0, 'hs_world': .6, 'by_odd': .3, 'hm': 1.1, 'kg': .8, 'ar': .8, 'ar_how': .5, 'dad': .9, 'kit': .6, 'mt': 1.2, 'lp': .8, 'cam': .5, 'vid': .6, 'try': .7, 'yr': 1.0, 'wr': .9, 'go': .6, 'st': .6, 'lw': .5, 'tea': 1.0, 'fin': 1.3, 'cta': .9, 'mo_smog': .3, 'ng_night': .2}
# порядок кусков: (часть, от метки, до метки) ; None = начало/конец
PLAN = [('A', None, 'mo', 0), ('SIL', .9), ('R', None, 'r2', 1), ('SIL', 1.0), ('A', 'mo', None, 0), ('SIL', .8), ('R', 'r2', 'r3', 1), ('SIL', 1.1), ('B', None, None, 0), ('SIL', 1.2), ('C', None, None, 0), ('SIL', 1.5), ('R', 'r3', 'r4', 2), ('SIL', 2.0), ('D', None, 'gone', 0), ('SIL', .8), ('R', 'r4', None, 1), ('SIL', 1.3), ('D', 'gone', None, 0)]

def energy(x):
    fr = SR // 100; n = len(x) // fr
    return 20 * np.log10(np.sqrt(np.mean(x[:n * fr].reshape(n, fr) ** 2, axis=1)) + 1e-9)

def main():
    parts = {p: load(os.path.join(EL, TAKE[p] + '.mp3')) for p in TAKE}
    words = {p: json.load(open(os.path.join(EL, TAKE[p] + '.mp3.words.json'))) for p in TAKE}
    refs = {p: open(os.path.join(EL, 'el_' + p + '.txt')).read() for p in TAKE}
    en = {p: energy(parts[p]) for p in parts}
    loc = {}   # ключ -> (часть, время в части)
    for p in TAKE:
        R = toks(re.sub(r"\[[^\]]*\]", " ", refs[p])); keepR = [i for i, w in enumerate(R) if keep(w)]
        H = []; Hi = []
        for i, (w, a, b) in enumerate(words[p]):
            for tkn in toks(w):
                if keep(tkn): H.append(tkn); Hi.append(i)
        sm = difflib.SequenceMatcher(None, [R[i] for i in keepR], H, autojunk=False)
        r2h = {}
        for a, b, n in sm.get_matching_blocks():
            for j in range(n): r2h[keepR[a + j]] = Hi[b + j]
        pos = 0
        for key, part, snip in ANCH:
            if part != p: continue
            s = snip.split(); found = None
            for i in range(pos, len(R) - len(s) + 1):
                if R[i:i + len(s)] == s: found = i; break
            if found is None: print('!! не найдено', key, snip); continue
            pos = found + 1
            if key[0] == 'c' and key[1:].isdigit():   # отсчёт: ищем цифру/слово в распознавании после fm_hand
                t0 = loc['fm_hand'][1]; dg = DIGIT[s[0]]; tt = None
                for (w, a, b) in words[p]:
                    ww = w.lower().strip(' .,!?…')
                    if a is not None and a > t0 + .3 and (ww == dg or ww == s[0]): tt = a; t0 = a; break
                if tt is None: print('!! отсчёт', key); tt = loc.get('c' + str(int(key[1:]) + 1), (p, t0))[1] + .9
                loc[key] = (p, tt); continue
            k = found; skip = 0
            while k < len(R) and k not in r2h: k += 1; skip += 1
            if k >= len(R): print('!! нет соответствия', key); continue
            loc[key] = (p, max(0, words[p][r2h[k]][1] - .33 * skip))
    # уточнение по паузам: начало речи после ближайшей тишины
    def onset(p, t):
        e = en[p]; i0 = max(0, int((t - .45) * 100)); i1 = min(len(e) - 1, int((t + .2) * 100))
        best = None
        for i in range(i1, i0, -1):
            if e[i] < -42 and e[min(len(e) - 1, i + 1)] >= -42: best = i + 1; break
        return best / 100 if best else t
    def cutpt(p, t):
        e = en[p]; i0 = max(0, int((t - .45) * 100)); i1 = max(i0 + 1, min(len(e) - 1, int((t - .03) * 100)))
        return (i0 + int(np.argmin(e[i0:i1 + 1]))) / 100
    for kk in list(loc):
        p, t = loc[kk]; loc[kk] = (p, onset(p, t))
    # куски
    pieces = []; L = {p: len(parts[p]) / SR for p in parts}
    for it in PLAN:
        if it[0] == 'SIL': pieces.append(('SIL', 0, it[1], 0)); continue
        p, a, b, fx = it
        t0 = 0 if a is None else cutpt(p, loc[a][1]); t1 = L[p] if b is None else cutpt(p, loc[b][1])
        # внутренние паузы
        cuts = sorted([(cutpt(p, loc[k][1]), PAUSE[k]) for k in PAUSE if k in loc and loc[k][0] == p and t0 + .2 < loc[k][1] < t1 - .05])
        cur = t0
        for c, d in cuts:
            pieces.append((p, cur, c, fx)); pieces.append(('SIL', 0, d, 0)); cur = c
        pieces.append((p, cur, t1, fx))
    # регент: эффект «из-под маски»
    def mask_fx(x, kind):
        tmp_in = os.path.join(EL, '_rg_in.wav'); tmp_out = os.path.join(EL, '_rg_out.wav')
        import wave
        with wave.open(tmp_in, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
        af = "asetrate=48000*0.95,aresample=48000,atempo=1.0526,highpass=f=60,equalizer=f=180:t=q:w=1:g=3,equalizer=f=2800:t=q:w=1.2:g=2,aecho=0.85:0.55:13|27:0.22|0.12"
        if kind == 2: af += ",aecho=0.8:0.7:180|420:0.35|0.22"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp_in, "-af", af, tmp_out], check=True)
        return load(tmp_out)
    out = []; gmap = []; T = 0.4; out.append(np.zeros(int(.4 * SR), np.float32))
    for p, a, b, fx in pieces:
        if p == 'SIL': out.append(np.zeros(int(b * SR), np.float32)); T += b; continue
        seg = parts[p][int(a * SR):int(b * SR)].copy()
        fade = int(.008 * SR); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
        if p == 'R': seg = mask_fx(seg, fx)[:len(seg) + int(.3 * SR)]
        gmap.append((p, a, b, T)); out.append(seg); T += len(seg) / SR
    out.append(np.zeros(int(4.5 * SR), np.float32)); T += 4.5
    y = np.concatenate(out)
    def g(p, t):
        for (pp, a, b, T0) in gmap:
            if pp == p and a - 1e-3 <= t < b - .02: return round(T0 + (t - a), 3)
        for (pp, a, b, T0) in gmap:
            if pp == p and a - 1e-3 <= t <= b + 1e-3: return round(T0 + (t - a), 3)
        return None
    CU = {}
    for k, (p, t) in loc.items():
        v = g(p, t)
        if v is None: print('!! метка вне кусков', k, p, t); continue
        CU[k] = v
    CU['end'] = round(len(y) / SR, 3)
    ey = energy(y); sp = ey > -40; segs = []; i = 0
    while i < len(sp):
        if sp[i]:
            j = i
            while j < len(sp) and (sp[j] or (j + 18 < len(sp) and sp[j:j + 18].any())): j += 1
            segs.append((i / 100, j / 100)); i = j
        else: i += 1
    st = [a for a, b in segs]
    # 3-2-1: три последних речевых куска перед «Да или нет?»
    pre = [v for v in st if CU['yr_hand'] + 1.0 < v < CU['r3'] - .3]
    if len(pre) >= 3: CU['cd3'], CU['cd2'], CU['cd1'] = [round(v, 3) for v in pre[-3:]]
    nxt = [v for v in st if CU['r3'] - .1 <= v <= CU['r3'] + .9]
    if nxt: CU['r3'] = round(nxt[0], 3)
    # подсчёт 49-50-51-52
    nums = [v for v in st if CU['ct'] + 1.2 < v < CU['ct_52'] + .2]
    for k, v in zip(['n49', 'n50', 'n51', 'n52'], nums[:4]): CU[k] = round(v, 3)
    # «Шестьдесят один.» — первый кусок после экранов
    six = [v for v in st if CU['hk_screen'] + 1.0 < v < CU['hk_pct']]
    if six: CU['hk_61'] = round(six[0], 3)
    import wave
    os.makedirs(OUT, exist_ok=True)
    with wave.open(os.path.join(OUT, 'vo_full.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
    json.dump(CU, open(os.path.join(OUT, 'cues.json'), 'w'), ensure_ascii=False, indent=0)
    os.makedirs(os.path.join(OUT, 'src'), exist_ok=True); open(os.path.join(OUT, 'src', 'a0_cues.js'), 'w').write('window.CU=' + json.dumps(CU) + ';\n')
    miss = [k for k, _, _ in ANCH if k not in CU]
    print(f"vo_full.wav {len(y)/SR:.1f}s, меток {len(CU)}, пропущено {miss}")
    order = [k for k, _, _ in ANCH if k in CU]
    bad = [(a, b) for a, b in zip(order, order[1:]) if CU[b] < CU[a] and not (a[0] == 'r' and a[1:2].isdigit() or b[0] == 'r' and b[1:2].isdigit())]
    if bad: print('!! порядок нарушен:', bad[:10])
if __name__ == '__main__': main()
