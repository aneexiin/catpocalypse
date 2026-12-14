# Catpocalypse 🐾

[Играть в браузере](https://aneexiin.github.io/catpocalypse/) · [Play online](https://aneexiin.github.io/catpocalypse/)

A tiny 3D survival game made with Three.js. Rescue four cats and survive three nights in a town overrun by zombies. All models and scenery are generated in code. Russian UI, keyboard and touch controls.

![Catpocalypse](preview.jpg)

## Как играть

Собери красные банки и подойди к коту с сердечком. Каждое спасение стоит одну банку. Спасённый кот появится на ковре у гирлянды, рядом с новым домиком.

Днём ищи корм и котят. Ночью вернись на ковёр с одной банкой для защиты или пережди опасность на крыше. Забирайся по ящикам у стен. На рассвете появляется новый корм. Для победы спаси четырёх котов и переживи хотя бы три ночи.

- WASD / стрелки для движения, пробел для прыжка, Esc для паузы.
- На смартфоне используй стик и кнопку ↑.
- Новые персонажи открываются за спасения в одном забеге. За победу получишь снежного барса. Браузер запоминает открытых персонажей, текущий забег не сохраняется.

## Controls

Move with WASD, arrow keys or the touch stick. Jump with Space or ↑. Press Esc to pause. Walk up to red cans and cats. Spend one can per rescue and one to protect the camp each night. Climb crates to reach rooftops.

## Development

Open the standalone index.html offline in a WebGL 2 browser or run npm ci and npm run dev with Node 24. Edit app.html, game.js, models.js, town.js and style.css. Run npm run build to regenerate index.html before publishing.

Original code under MIT. Three.js and font licenses are in THIRD-PARTY.txt.
