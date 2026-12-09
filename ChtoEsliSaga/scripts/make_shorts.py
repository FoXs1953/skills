#!/usr/bin/env python3
"""Нарезка вертикальных шортсов/ТикТоков из готового 16:9 ролика — без перерендера анимации.
   spec.json: {"src": "Ролик.mp4", "channel": "Что если?", "kicker": "ЧТО ЕСЛИ?",
               "parts": [{"id":"s1","start":0.0,"end":42.5,"head":"Строка 1<br>строка <b>2</b>"}, ...]}
   Кадр 1080×1920, 30 fps: размытый фон + исходный кадр по центру + заголовок сверху + плашка канала.
   Кодек — аппаратный hevc_videotoolbox (лёгкая нагрузка на Mac), nice 15, по одному ролику за раз.
   Запуск: python3 make_shorts.py spec.json <python-с-playwright> <папка-со-шрифтами>"""
import json, os, subprocess, sys, asyncio
spec = json.load(open(sys.argv[1])); PY = sys.argv[2]; FONTS = sys.argv[3]
out = os.path.dirname(os.path.abspath(sys.argv[1]))
css = f"""@font-face{{font-family:'ID';font-weight:900;src:url('file://{FONTS}/InterDisplay-Black.woff2')}}
@font-face{{font-family:'ID';font-weight:700;src:url('file://{FONTS}/InterDisplay-Bold.woff2')}}
html,body{{margin:0;background:transparent}}.c{{width:1080px;height:1920px;position:relative;font-family:'ID'}}
.top{{position:absolute;left:60px;right:60px;top:250px;text-align:center}}.k{{display:inline-block;font-weight:700;font-size:44px;letter-spacing:.14em;color:#F2B640;margin-bottom:26px}}
.h{{font-weight:900;font-size:100px;line-height:1.02;letter-spacing:-.035em;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.75)}}
.h b{{text-shadow:none;filter:drop-shadow(0 8px 24px rgba(0,0,0,.6));background:linear-gradient(100deg,#FFE7A0,#F2B640 55%,#D98A1F);-webkit-background-clip:text;color:transparent}}
.bot{{position:absolute;left:0;right:0;top:1385px;text-align:center}}.pill{{display:inline-block;padding:22px 40px;border-radius:999px;background:rgba(8,12,30,.72);border:2px solid rgba(255,215,120,.45);font-weight:700;font-size:42px;color:#fff}}.pill b{{color:#F2B640;font-weight:900}}"""
html = f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head><body>" + "".join(
    f"<div class='c' id='{p['id']}'><div class='top'><div class='k'>{spec.get('kicker','ЧТО ЕСЛИ?')}</div><div class='h'>{p['head']}</div></div><div class='bot'><span class='pill'>{p.get('pill', 'Вся история — на канале <b>«' + spec['channel'] + '»</b>')}</span></div></div>"
    for p in spec['parts']) + "</body></html>"
open(os.path.join(out, 'heads.html'), 'w').write(html)
shot = f"""import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={{'width':1080,'height':1920}})
        await pg.goto('file://{os.path.join(out,'heads.html')}'); await pg.wait_for_timeout(700)
        for k in {[p['id'] for p in spec['parts']]}: await pg.locator('#'+k).screenshot(path='{out}/'+k+'.png',omit_background=True)
        await b.close()
asyncio.run(main())"""
open(os.path.join(out, '_shot.py'), 'w').write(shot)
subprocess.run(['nice', '-n', '15', PY, os.path.join(out, '_shot.py')], check=True, env={**os.environ, 'PLAYWRIGHT_BROWSERS_PATH': os.path.expanduser('~/Library/Caches/ms-playwright')})
src = spec['src']
for p in spec['parts']:
    d = p['end'] - p['start']; fs = max(0, d - .3)
    fc = ("[0:v]fps=30,split[a][b];[a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,boxblur=12:2,scale=1080:1920,eq=brightness=-0.13[bg];"
          "[b]scale=1080:-2:flags=lanczos[fg];[bg][fg]overlay=0:700[v1];[v1][1:v]overlay=0:0,scale=out_range=tv,format=yuv420p[v]")
    cmd = ['nice', '-n', '15', 'ffmpeg', '-y', '-v', 'error', '-ss', f"{p['start']:.3f}", '-t', f"{d:.3f}", '-i', src, '-i', os.path.join(out, p['id'] + '.png'),
           '-filter_complex', fc, '-map', '[v]', '-map', '0:a', '-af', f"afade=t=in:d=0.12,afade=t=out:st={fs:.3f}:d=0.3",
           '-c:v', 'hevc_videotoolbox', '-b:v', '1050k', '-maxrate', '1600k', '-bufsize', '3200k', '-tag:v', 'hvc1', '-c:a', 'aac_at', '-b:a', '96k', '-movflags', '+faststart',
           os.path.join(out, p['id'] + '.mp4')]
    subprocess.run(cmd, check=True); print('ok', p['id'], f'{d:.1f}s')
