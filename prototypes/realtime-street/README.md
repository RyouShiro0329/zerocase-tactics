# 即時街區原型（斜俯視 3D、橫向）

不動到舊版遊戲。先 `npm install`，再 `npm run build`，就會產生單一檔案 `out/index.html`。
地圖讀 `js/exploration/street-layout-data.js`，頭像讀 `spr.json`。

- `src/world.js`：地圖規則、連續地面（8×8 格分塊烘焙，最多 18 塊）、立體建築、物件模型、光源
- `src/main.js`：渲染（three.js＋後製：迷霧、雨、色調）、玩家、殭屍 AI、雙搖桿、介面
