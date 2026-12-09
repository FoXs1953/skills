# Библиотека детального мира и движок сцен

## Структура проекта
```
<проект>/
  el/            el_A.txt … el_R.txt (текст кусков), A_g1.mp3 …, *.words.json
  tools/         assemble.py (из scripts/assemble_template.py), align_text.py, make_shorts.py
  video/
    src/         a0_cues.js (генерируется), a1_art.js, a2_people.js, b_core.js, d1_world.js, d2_rooms.js,
                 e1_scenes.js, e2_scenes.js, e3_scenes.js, defs.html
    fonts/ extra.css make.sh soundtrack.py sfx_extra.py
```
`make.sh` склеивает `src/*.js` в `main.js` в фиксированном порядке и вызывает `build_page.py` из `videocreation`.
Помощники персонажей (`human/humanSet`, `regent/regentSet`, `maskHead/maskSet`, `globeSVG/globeSet`, `coinSVG/coinSet`, `phoneSVG`, `ridge`, `starsSVG`, `citySVG/citySet`, `dotMap`) лежат в `example/src` (файлы первой части подключаются, а их сцены сбрасываются `a9_reset.js`). Для новой серии со своими героями пиши свои помощники в `a3_*.js`.

## Движок (b_core.js)
- `defScene({id, k, inT, outT, push, lead, bg, build(){…}, r(t){…}})` — сцена начинается на метке `k` (минус `lead`, по умолчанию 0,16 с) и длится до начала следующей. Сцены объявляй **в порядке времени**.
- `T('метка')` — время из `cues.json`. Отсутствующая метка → 1e9 и ошибка в консоли.
- Текст: `tx(sid,id,'Строка|*выделение*',{x,y,size,g,center})` + `slam(el,t,tin,tout)`; карточки/плашки: `el(...)`, `pillD(...)`, `chipD(...)` + `pop(...)`; подложка под текст: `el(sid,id,'scrim2','','opacity:1')`.
- `hit('метка',сила)` — тряска камеры, `flash('метка',сила)` — вспышка.
- HUD-счётчик (`hudInit/hudRender`) — правится под серию (дни, часы до ответа и т. п.).
- `bg` — CSS-цвет или CSS-градиент.

## Улица — `Wstreet(p, opts)` + `WstreetSet(st, t, opts)`
```js
let ST=null;
defScene({id:'MO',k:'mo',push:false,bg:'#B9D3EA',
 build(){ST=Wstreet('MOs',{seedv:23});svgAdd('MO',ST.svg);},
 r(t){WstreetSet(ST,t,{pan:lerp(0,320,clamp((t-T('mo'))/20)),smog:0,disk:1,carK:1,people:1});}});
```
- opts: `night` (ночь: окна горят, фары, звёзды), `people:false`, `cars:false`, `seedv` (другая улица), `sky:'gSkyE'` (закат), `extra` (SVG в слой дороги).
- set: `pan` (сдвиг камеры, 0–400), `smog` 0..1, `disk` 0..1 (золотые диски на крышах — сюжетная деталь «Сделки», для другой истории убери из `Wblock`), `carK` (0 — машины стоят), `people` (скорость пешеходов), `pplO`.
- Отдельные детали: `Wmtn({night})`, `WfarCity`, `Wblock(x,w,этажи,цвет,[вывеска,цвет],id,{night,disks})`, `Wtree(x,y,s,{night,season})`, `Wlamp`, `Wtlight(x,y,id)`, `WbusStop`, `WcarD(id,'sedan|hatch|suv|taxi',цвет,{night})`, `WbusD(id,{route})`, `walker(id,randPerson())` + `walkerSet(id,x,y,s,dir,фаза)`.

## Интерьеры и места (d2_rooms.js) — возвращают SVG-строку
| Функция | Что внутри | Анимируемые id |
|---|---|---|
| `Wkitchen(p,{night})` + `teaTable(p)` | окно с видом на ночной Алматы, шкафы, плитка, плита и чайник, холодильник с календарём, радиатор, лампа, ТВ | `p-steam`, `p-tvc` (содержимое экрана), `p-lg` |
| `Wliving(p)` + `sofa(x,y)` | ковёр с орнаментом, сервант с посудой, торшер, ковёр на полу | — |
| `Wward(p)` | палата: 4 койки, капельницы, мишки, рисунки, гирлянда, окно с горами | — |
| `Wcorridor(p)` | перспектива больничного коридора, двери, лавка | — |
| `Wlab(p)` | Женева: окно на озеро с фонтаном, мониторы с волнами, серверная стойка | `p-m1..m3` (polyline), `p-led0..13` |
| `Wvillage(p)` | Сахель: глиняные дома с балками, амбары, колодец, акации, козы, куры, трещины, пшеница | `p-wheat .whs` (рост), `p-cr*` (трещины) |
| `Wkinder(p)` + `bowl(x,y)` | алфавит-гирлянда (с казахскими буквами), шкафчики с картинками, полка игрушек, стол | — |
| `Wparl(p)` → `{svg,n}` | амфитеатр с депутатами, табло «ЗА 100%» | `p-h<i>` (поднятые руки) |
| `Wgas(p)` | заправка: навес, колонки, табло цен в тенге, магазин | — |
| `Wglacier(p)` + `WglacierSet(p,t,{hum,dark})` | ледник с городом-башнями, звёзды, кольца гула | — |
| `nightView/dayView(x,y,w,h,p)` | вид из окна (горы + город) в любом прямоугольнике | — |

## Персонажи
`human(id,{skin,hair,hs:'short|bun|long|pony|gray|hood',shirt,acc:['scrubs','coat','glasses','mustache','beard','tie','nursecap',…]})` + `humanSet(id,{x,y,s,t,mouth:'N|H|O|S|Y|F',brow:'N|A|S',closed,look,aL,aR,tear,sweat,hr})`. Размер при s=1 ≈ 430 px от макушки до низа торса; за столом s≈0,9–1, в окне дома s≈0,32, ребёнок s≈0,42.
Готовые: `AIDANA_H` (дома), `AIDANA_N` (медсестра), `ERLAN`, `LINA`.

## Проверка
`snap.py index.html <времена…> --out snaps --sheet sheet.png --cols 7` — по кадру на сцену (метка + 0,9 с). Для поиска ошибок JS — `render(t)` в цикле через Playwright с выводом `pageerror`.
