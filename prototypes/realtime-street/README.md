# 即時街區原型（斜俯視 3D、橫向）

不動到舊版遊戲。先 `npm install`，再 `node prep.cjs`（從舊版抽出道具資料、轉圖示與音效到 `out/assets/`），最後 `npm run build` 產生 `out/index.html`。發布時要連同 `out/assets/` 一起上傳。
地圖讀 `js/exploration/street-layout-data.js`，頭像讀 `spr.json`。

- `src/world.js`：地圖規則、連續地面（8×8 格分塊烘焙，最多 18 塊）、立體建築、物件模型、光源
- `src/main.js`：渲染（three.js＋後製：迷霧、雨、色調）、玩家、殭屍 AI、雙搖桿、介面
- `src/gear.js`：音效播放（WebAudio，距離衰減與左右聲道）、武器數值表、背包格子與介面
- `src/enemies.js`：11 種敵人的即時行為（察覺、近戰、槍械、投擲、火焰與腐殖地面、梟首通報與增援）、模型、血條
- `src/net.js`：連線傳輸層。Firebase 即時資料庫開房（與文字版相同的 `rooms/zc-房號` 格式）；遊戲資料走 WebRTC 點對點直連，直連不上時改用 Firebase 轉送
- `src/mp.js`：多人同步（第一階段）。房主計算敵人與門，每秒 15 次送畫面給隊友；隊友自己算移動與射擊，命中送房主結算；敵人對隊友的傷害與效果由房主轉送
- `src/gamedata.json`：`prep.cjs` 從 weapon-registry／item-registry／enemy-registry 抽出的道具與敵人資料
- `extra/sfx/`：從文字冒險版借來的三個音效（霰彈裝填、空擊、雨聲）

開背包時遊戲時間暫停。開局背包是測試用全武器配置；地圖上部分感染者位置換成其他種類（`main.js` 的 `TEST_ENEMIES`），方便一次看到全部敵人。

## 多人連線（第一階段）

開始畫面有「建立房間」「加入房間」，最多 4 人。連線只在網站版能用（需要連到 Firebase 與 gstatic）；Claude 網頁版的沙盒可能擋掉外部連線。
連線時打開背包或卡片不會暫停世界。換樓層由房主帶隊，隊友自動跟上。

測試（不連正式 Firebase）：網址加 `?net=bc` 改用 BroadcastChannel，同一個瀏覽器的分頁互連；再加 `&p2p=0` 強制走轉送。
`tests/mp-4p.cjs`（四人：大廳、直連、射擊結算）、`tests/mp-2p-sync.cjs`（敵人打隊友、門、樓層跟隨；參數 `'net=bc&p2p=0'` 測轉送）、`tests/mp-fire.cjs`（火焰同步）。
未測：正式 Firebase、跨網路的 WebRTC、手機實機。

第一階段還沒做：搜刮同步（目前各自搜）、倒地扶起、隊友自己換樓層、房主斷線接任。
