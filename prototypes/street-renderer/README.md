# 新渲染器獨立原型（街區 50×50）

不動到舊版遊戲。執行 `node prototypes/street-renderer/build.cjs` 會讀取
`js/exploration/street-layout-data.js`（地圖）、`js/terrain/procedural-street-art.js`（美術）
和 `spr.json`（角色立繪），產生單一檔案 `prototypes/street-renderer/out/index.html`。

- 一張 WebGL2 畫布：地面、物件、角色、屋頂依前後排序
- 地面每 8×8 格烘成一個區塊，最多保留 16 塊，離開畫面就釋放
- 光照：靜態光照圖＋動態光（火焰閃爍、警燈、霓虹、手電筒光錐與遮擋陰影）
- 戰爭迷霧：看得到＝原色，探索過＝暗而褪色，沒去過＝黑
- 雨絲與濕地面反光；走進室內屋頂淡出
