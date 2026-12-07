# ZeroCase v5.12.0 / Build452 變更稽核

- 發布時間：2026-10-29T00:13:54+08:00（Asia/Taipei）
- Parent：ZeroCase_v5.11.1.zip／Build451／SHA-256 `25e7372fe55905d6faf9b5c733cdf4f7b17952f7ac8c516c922665c9cb1165d1`。
- 本輪唯一母檔 2,197 檔完整比對並保留；232 個必要 Node 命令修改前通過。
- 新增三層旅館資料模組，50 個可攜式 PNG 逐件自原 JSON 解出，SHA 全數相符。
- 新版啟用 36 個調查；2 個空內容調查停用但保留 ID；材料、醫療物品 45HP×2、夾板×2、貝瑞塔和一次性 claim。
- 建置由 Phaser 3.90 單一地形 owner 負責；既有 Region、combat、item、save owner 不變，schema17 不升級。
- 不可合併之已知缺口：街區追擊、地下實驗室不是本輪可得正式可玩地圖，本版未補建。
- 變更與驗證：docs/hotel-entry-v5.12.0/whitelist.json、curation-audit.json、validation.json。

- 封裝首次全回歸中，`test-v5.3.354-investigation-loot-pickup.js` 偵測貝瑞塔已領取時重新開啟的獎勵 key 不相容；已恢復正式既有防重領 key 與 claim 判斷。原失敗紀錄保留於驗證日誌；修正後重跑原守門測試。
