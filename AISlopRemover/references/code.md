# Код стиля и анимаций

Рабочий код из ролика (HyperFrames, кадр 1080×1920, GSAP). Каждая сцена надписей это
`<template>` в `compositions/*.html` со своей paused-таймлайн `tl`.

## Содержание

1. Шрифты и стиль «постер»
2. Маркер
3. Слова по очереди
4. Удар со встряской (сцена + корень)
5. Условия по одному
6. Зум на ключевых словах
7. Дорожка музыки

## 1. Шрифты и стиль «постер»

```html
<style>
  @font-face { font-family: "Unbounded"; font-weight: 800; src: url("assets/fonts/unbounded-800.ttf"); }
  @font-face { font-family: "Oswald"; font-weight: 600; src: url("assets/fonts/oswald-600.ttf"); }
  @font-face { font-family: "Oswald"; font-weight: 700; src: url("assets/fonts/oswald-700.ttf"); }
  #root { position: absolute; inset: 0; color: #f2f4f7; }
  .shadow { text-shadow: 0 1px 3px rgba(0,0,0,.6), 0 2px 18px rgba(0,0,0,.5); }
  /* Высокие узкие заглавные с наклоном, как на афише матча */
  .fb { position: absolute; left: 84px; display: flex; flex-direction: column; align-items: flex-start;
        font-family: "Oswald", sans-serif; text-transform: uppercase; transform: skewX(-7deg); }
  .row { display: flex; align-items: baseline; gap: 18px; }
  .w { display: inline-block; }                       /* слово для «слов по очереди» */
  #mark { position: absolute; left: 84px; top: 190px; height: 48px; display: flex; align-items: center; gap: 12px; }
  #mark img { width: 48px; height: 48px; border-radius: 12px; }
  #mark span { font-family: "Unbounded"; font-weight: 800; font-size: 30px; letter-spacing: -1.2px; }
  #mark .dot { color: #b3c7fa; }
  #top { top: 252px; gap: 8px; }                      /* верх высоко */
  #bot { bottom: 200px; gap: 10px; }                  /* низ низко, нижний край ~1720 */
  #title { font-size: 130px; font-weight: 700; line-height: 0.95; white-space: nowrap; }
  #sum { font-size: 150px; font-weight: 700; line-height: 0.95; color: #ecc95f; }
  .fact { font-size: 40px; font-weight: 600; line-height: 1.2; color: #e6e9ee; letter-spacing: 1px; }
  .fact b { color: #b3c7fa; font-weight: 600; }
</style>
```

Наклон стоит на `.fb`. GSAP двигает только детей внутри, поэтому CSS-transform не конфликтует.

## 2. Маркер

Разметка: текст и полоса в одной обёртке.

```html
<style>
  .mk { position: relative; display: inline-block; white-space: nowrap; }
  .mk-bar { position: absolute; left: -10px; right: -10px; top: -2px; bottom: -2px; border-radius: 4px; background: #8aa8f7; }
</style>
<div class="mk"><div class="mt fact shadow">участие бесплатное</div><div class="mk-bar"></div></div>
```

```js
const marks = gsap.utils.toArray(".mk");
const marker = (i, t) => {
  const bar = marks[i].querySelector(".mk-bar"), txt = marks[i].querySelector(".mt");
  tl.set(txt, { opacity: 0 }, 0);
  tl.set(bar, { scaleX: 0, transformOrigin: "0% 50%" }, 0);   // не в CSS
  tl.to(bar, { scaleX: 1, duration: 0.22, ease: "power2.inOut" }, t);
  tl.set(txt, { opacity: 1 }, t + 0.22);
  tl.set(bar, { transformOrigin: "100% 50%" }, t + 0.22);
  tl.to(bar, { scaleX: 0, duration: 0.24, ease: "power2.inOut" }, t + 0.24);
};
marker(0, 3.5);  // время = когда слово звучит в речи
```

## 3. Слова по очереди

```html
<div id="title" class="shadow"><span class="w tw">Первый</span> <span class="w tw">турнир</span></div>
```

```js
gsap.utils.toArray(".tw").forEach((w, i) =>
  tl.fromTo(w, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 1.9 + i * 0.22));
```

## 4. Удар со встряской

В сцене (слой надписей в обёртке `#dt-in`, которая трясётся):

```html
<div id="dt-in" style="position:absolute;inset:0">
  <div id="dt-top" class="fb" style="top:196px;gap:6px">
    <div id="dt-day" class="shadow" style="font-size:150px;font-weight:700;line-height:.95;white-space:nowrap;transform-origin:30% 60%">13 декабря</div>
    <div id="dt-time" class="shadow" style="font-size:52px;font-weight:600;color:#e6e9ee;letter-spacing:1px;transform-origin:20% 50%">воскресенье · <b style="color:#b3c7fa">14:00</b></div>
  </div>
</div>
```

```js
const shake = (target, t, amp) => {
  const steps = [[1, -0.7], [-0.85, 0.6], [0.6, -0.45], [-0.38, 0.3], [0.18, -0.12], [0, 0]];
  steps.forEach(([x, y], i) => tl.to(target, { x: x * amp, y: y * amp, rotation: x * amp * 0.03,
    duration: 0.045, ease: "none" }, t + i * 0.045));
};
// Главная надпись прилетает от камеры, бьётся и прилипает
tl.fromTo("#dt-day", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, 0.42);
tl.fromTo("#dt-day", { scale: 2.8, rotation: -6, y: -50 }, { scale: 1, rotation: 0, y: 0, duration: 0.2, ease: "power3.in" }, 0.42);
tl.to("#dt-day", { scale: 0.96, duration: 0.05, ease: "power1.out" }, 0.62);
tl.to("#dt-day", { scale: 1, duration: 0.14, ease: "power2.out" }, 0.67);
shake("#dt-in", 0.62, 14);
// Вторая строка, удар слабее
tl.fromTo("#dt-time", { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, 1.15);
tl.fromTo("#dt-time", { scale: 2, y: -20 }, { scale: 1, y: 0, duration: 0.16, ease: "power3.in" }, 1.15);
shake("#dt-in", 1.31, 6);
```

В корне `index.html` то же самое для видео, в те же секунды по общему времени (начало сцены +
время в сцене). Обёртка трясётся внутри кадра с `overflow: hidden`, видео увеличено, края не видны:

```html
<style>.shk { position: absolute; inset: 0; }</style>
<div id="shot-date" class="shot">
  <div id="shk-date" class="shk">
    <div id="frame-date" class="frame"><video id="v-date" class="clip" ...></video></div>
  </div>
</div>
```

```js
shake("#shk-date", 7.62, 14);   // 7 (начало сцены) + 0.62
shake("#shk-date", 8.31, 6);
```

## 5. Условия по одному

```html
<style>
  .ru-c { position: absolute; left: 84px; bottom: 200px; display: flex; align-items: flex-start; gap: 26px;
          font-family: "Oswald", sans-serif; text-transform: uppercase; transform: skewX(-7deg); }
  .ru-num { font-size: 210px; font-weight: 700; line-height: 0.8; color: transparent; -webkit-text-stroke: 5px #8aa8f7; }
  .ru-txt { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding-top: 8px; }
  .ru-h { font-size: 60px; font-weight: 700; line-height: 1; white-space: nowrap; }
  .ru-s { font-size: 36px; font-weight: 600; line-height: 1.25; color: #e6e9ee; white-space: nowrap; letter-spacing: 0.5px; }
  .ru-s b { color: #b3c7fa; font-weight: 600; }
</style>
<div id="ru-c1" class="ru-c" data-layout-allow-overlap>
  <div id="ru-n1" class="ru-num">1</div>
  <div class="ru-txt">
    <div class="ru-h shadow"><span class="w h1">Подпишись</span> <span class="w h1">на</span> <span class="w h1">Instagram</span></div>
    <div class="ru-s shadow"><span class="w s1">и</span> <span class="w s1">поставь</span> <span class="w s1"><b>лайк</b></span> <span class="w s1">этому</span> <span class="w s1">видео</span></div>
  </div>
</div>
```

```js
const cond = (n, t, subAt) => {
  tl.set("#ru-c" + n, { opacity: 0 }, 0);
  tl.set("#ru-c" + n, { opacity: 1 }, t);
  tl.fromTo("#ru-n" + n, { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" }, t);
  gsap.utils.toArray(".h" + n).forEach((w, i) => tl.fromTo(w, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, t + 0.12 + i * 0.2));
  gsap.utils.toArray(".s" + n).forEach((w, i) => tl.fromTo(w, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" }, subAt + i * 0.17));
};
const out = (n, t) => tl.to("#ru-c" + n, { opacity: 0, duration: 0.2, ease: "power1.in" }, t);
cond(1, 3.85, 5.75); out(1, 7.68);   // «Первое, подпишитесь...», пояснение когда звучит «лайк»
cond(2, 7.9, 9.75);  out(2, 13.53);
cond(3, 13.75, 16.2);
```

## 6. Зум на ключевых словах

В корне, на обёртке кадра (`.shot`), без плавности:

```js
tl.set("#shot-intro", { scale: 1 }, 0);
tl.set("#shot-intro", { scale: 1.08 }, 3.6);   // «50 000»
tl.set("#shot-rules", { scale: 1.08 }, 19.98); // «Второе»
tl.set("#shot-rules", { scale: 1 }, 25.82);    // «И последнее»
```

## 7. Дорожка музыки

```html
<audio id="music" class="clip" src="assets/bgm/music-trap.wav"
       data-start="0" data-duration="36.2" data-track-index="1"
       data-timeline-role="music" data-volume="1"></audio>
```

Паузы, свист и удары уже вшиты в файл (`scripts/music_build.py`, дорожка `build/stem-vN.wav`),
поэтому громкость 1. Видео со своим звуком: `data-has-audio="true"`.
