# Catpocalypse · Evacuation

[Играть в браузере](https://aneexiin.github.io/catpocalypse/) · [Play online](https://aneexiin.github.io/catpocalypse/)

A 3D rescue sprint made with Three.js. Lead four cats to camp, then outrun the horde to catch the last helicopter. Russian UI, keyboard and touch controls. The models and skyline are generated in code.

![Catpocalypse](preview.jpg)

## Как играть

1. Собери красные банки. В рюкзаке две ячейки.
2. За одну банку кот побежит за тобой. Можно вести двоих, но они привлекут больше зомби.
3. Вернись на ковёр под гирляндой. Здесь коты в безопасности. Каждое возвращение с котом восстанавливает одно сердце и перезаряжает рывок.
4. После спасения четвёртого кота вся стая отправляется к вертолёту. За 22 секунды добеги до посадочной площадки на севере.

На мини-карте жёлтая линия ведёт к цели, розовые метки обозначают котов, оранжевые — корм, красные — зомби. Нажми Q или «Мяу», чтобы на две секунды оглушить зомби рядом. Заряд возвращается при спасении и на рассвете. Если рядом никого, он сохраняется.

WASD / стрелки для движения, пробел для прыжка, Shift для рывка сквозь зомби, Esc для паузы. На смартфоне используй стик и кнопки. Прыгай с ящиков на крыши. Ночью зомби ускоряются.

Персонажи открываются за спасения в одном забеге. За победу получишь снежного барса. Браузер запоминает открытых персонажей и лучшее время, текущий забег не сохраняется.

## Controls

Move with WASD, arrow keys or the touch stick. Jump with Space or ↑. Dash through zombies with Shift or the dash button. Press Q to stun nearby zombies for two seconds. Deliver cats or wait until dawn to recharge. Press Esc to pause. Pick up red cans, approach cats and lead one or two back to the lit camp. After four rescues, reach the helicopter within 22 seconds.

## Development

Open the standalone index.html offline in a WebGL 2 browser or run npm ci and npm run dev with Node 24. Edit app.html, game.js, models.js, pursuit.js, town.js and style.css. Run npm run build to regenerate index.html before publishing.

Original code under MIT. Three.js and font licenses are in THIRD-PARTY.txt.

Cat vocalization: [cat meow short by skymary](https://freesound.org/people/skymary/sounds/412017/) (CC0). Press Q with no nearby enemies to hear the cat without consuming the charge.
