# ZeroCase v5.3.304 更新稽核 — 旅館三樓程式繪製地形

- 基準母檔：`ZeroCase_v5.3.303.zip`。
- 範圍：僅旅館三樓視覺地形試作與正式發布 metadata／文件／測試同步。
- 功能修改：`js/terrain/terrain-assets.js`。三樓牆壁、窗戶、床鋪、床頭櫃、衣櫃、行李、沙發、桌椅與矮櫃改為 HTML/CSS 程式繪製。
- 保留：逃離／樓層切換點原資產、玩家起點 17、下樓點 119、散落行李 18、敵人資料、戰鬥數值、存檔 schema 與其他樓層。
- 新增：`scripts/test-v5.3.304-hotel-3f-procedural-terrain.js`、`BUILD_VERSION_V5_3_304.txt`、本稽核報告及 v5.3.304 SHA 文件。
- 刪除：0。
- 實機限制：Android content://、手機觸控、拖曳、音效、動畫與完整遊戲流程未測試。
