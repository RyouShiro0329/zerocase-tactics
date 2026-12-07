# 《零號病例》v5.3.192 — 戰鬥核心 owner 與跨模式交接

## 基準與範圍
- 唯一基準為已通過完整性與回歸檢查的 v5.3.191 完整母檔。
- 本階段只處理跨模式接續規則及戰鬥公開入口所有權。
- 不修改傷害、射程、敵人數量、基地生成、棋盤尺寸、道具效果、存檔格式或介面配置。

## 結構修正
- `combat-controller.js` 從空白契約模組升級為七個戰鬥公開 API 的唯一 owner。
- `game-runtime.js` 保存原始 runtime fallback provider，不再直接指派七個公開入口。
- `terrain-assets.js` 註冊 15×15 棋盤渲染、戰鬥開始、玩家移動、目標與射線 provider。
- `cinematic-camera.js` 註冊選敵與敵方回合 provider。
- `combat-map-pan.js` 改用渲染後 hook，不再包裝 `renderCombat`。
- owner 發布閘門新增七個戰鬥 API，避免後續模組重新覆寫。

## 跨模式接續
- `DEVELOPMENT_RULES.md` 明定完整 ZIP、版本、交接檔與 SHA-256 才是正式依據。
- 新增 `CURRENT_HANDOFF.md`，保存接手前測試命令、已知限制與下一階段建議。
- 對話中斷或切換聊天模式後，不允許從未校驗暫存目錄接續。

## 回歸要求
- 保留 v5.3.190 與 v5.3.191 全部回歸測試。
- 新增 v5.3.192 測試，驗證七個 API 單一指派、provider 選擇、runtime fallback、地圖渲染後 hook 與交接規則。

## 完整性結果
- v5.3.191 原有 244 個檔案全部保留，刪除 0。
- 既有 49 個遊戲 JS 全部保留，runtime 模組數維持 49，standalone 正式內嵌模組維持 48。
- 修改 13 個既有檔案；新增版本、交接、稽核、測試與兩個 SHA-256 檔案，共新增 6 個檔案。
- 最終完整專案共 250 個檔案。
