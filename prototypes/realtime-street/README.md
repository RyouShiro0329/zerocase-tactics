# 即時街區原型（斜俯視 3D、橫向）

不動到舊版遊戲。先 `npm install`，再 `node prep.cjs`（從舊版抽出道具資料、轉圖示與音效到 `out/assets/`），最後 `npm run build` 產生 `out/index.html`。發布時要連同 `out/assets/` 一起上傳。
地圖讀 `js/exploration/street-layout-data.js`，頭像讀 `spr.json`。

- `src/world.js`：地圖規則、連續地面（8×8 格分塊烘焙，最多 18 塊）、立體建築、物件模型、光源
- `src/main.js`：渲染（three.js＋後製：迷霧、雨、色調）、玩家、殭屍 AI、雙搖桿、介面
- `src/gear.js`：音效播放（WebAudio，距離衰減與左右聲道）、武器數值表、背包格子與介面
- `src/enemies.js`：11 種敵人的即時行為（察覺、近戰、槍械、投擲、火焰與腐殖地面、梟首通報與增援）、模型、血條
- `src/gamedata.json`：`prep.cjs` 從 weapon-registry／item-registry／enemy-registry 抽出的道具與敵人資料
- `extra/sfx/`：從文字冒險版借來的三個音效（霰彈裝填、空擊、雨聲）

開背包時遊戲時間暫停。開局背包是測試用全武器配置；地圖上部分感染者位置換成其他種類（`main.js` 的 `TEST_ENEMIES`），方便一次看到全部敵人。
