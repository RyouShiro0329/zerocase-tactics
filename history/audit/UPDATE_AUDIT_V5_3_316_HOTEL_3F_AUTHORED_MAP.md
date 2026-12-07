# ZeroCase v5.3.316 更新稽核 — 旅館三樓編輯器配置套用

- 基準：ZeroCase_v5.3.315.zip。
- 套用使用者 ZeroCaseLevelEditor v4 的 hotel_3f 15×15 配置。
- 玩家起點 48；下樓 134→hotel_2f entry 118；六扇房門維持 79/83/87/139/143/147。
- 三樓牆、窗、家具與家具旋轉依配置更新；mapRevision 升至 316。
- 四名感染者固定於 104、132、122、97。
- 補寫九個留白調查內容；202 行李首次調查取得貝瑞塔 92F（15 發滿彈匣）與額外 15 發 9×19mm。
- 調查獎勵只在首次調查發放，沿用既有 investigated 狀態，save schema 9 不變。
- Android content://、手機觸控、實際視覺、音效與完整流程未實機測試。

- 母檔：856 檔／189 JS／71 standalone 模組；本版 SHA 建立前：859 檔／190 JS／71 standalone 模組；新增 3、刪除 0。發布閘門含既有必要回歸與本版專項。
- 修改範圍：三樓 authored map／視覺資料、必要版本 metadata、受新 authored 值影響的歷史回歸斷言、standalone、交接文件。
