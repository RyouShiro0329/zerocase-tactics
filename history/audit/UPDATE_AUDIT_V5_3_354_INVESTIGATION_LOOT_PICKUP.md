# ZeroCase v5.3.354 更新稽核｜探索調查戰利品主動拾取

- 正式基準：`ZeroCase_v5.3.353.zip`，SHA-256 `2bcf92843d7cc928c475bcbf02ac41e3624fda55e1eda4c51c47360bad57a7ec`，136,288,562 位元組；1080 檔／235 JS。
- 修改前內部 SHA、版本一致性與 CURRENT_HANDOFF 153 條既有必要命令全部通過。
- 根因／體驗問題：探索調查獎勵由 Region System 在顯示結果前直接寫入背包，玩家只看到「取得：…」文字，缺少探索核心的發現與親手拾取回饋。
- 修正：Region System 對實體調查獎勵建立可視拾取卡，使用 Item Registry 正式圖示，逐項按「拾取」後才寫入物品／材料／關鍵設備狀態，並播放既有 `itemPickup`。
- `investigationClaims` 保存逐項領取狀態；背包滿或先關閉可稍後再次調查，已領取項目不重複。
- 旅館 202 行李的貝瑞塔 92F（滿 15 發）與額外 15 發 9×19mm 分開呈現；既有持槍相容行為保留為槍內彈藥轉可拾取 9mm。MP5 與裝填器也改走明確拾取。
- 非實體世界情報解鎖不改；戰鬥戰利品、戰鬥數值、掉落率、存檔 schema、移動、AI、LOS 均不改。
- 新增 `scripts/test-v5.3.354-investigation-loot-pickup.js`；既有 v324/v325 取得測試同步改為驗證「調查顯示後明確 claim」。
- Android `content://`、手機觸控、實機捲動、圖示尺寸、音效與完整探索流程仍需裝置驗證。
- SHA 文件建立前：1083 檔／236 JS／80 standalone；相對 v5.3.353：998 個既有檔案不變、82 個既有檔案預期修改、3 個新增、0 刪除。正式 SHA 文件完成後總檔案數預期 1085。
- 功能核心既有檔案：`js/exploration/region-system.js`；既有 `scripts/test-v5.3.270-material-sources.js`、`scripts/test-v5.3.324-police-weapon-shop-reloading-press.js`、`scripts/test-v5.3.325-mp5.js` 改為驗證顯式拾取契約；其餘既有變更為版本 metadata／目前版本斷言／standalone／文件同步。
