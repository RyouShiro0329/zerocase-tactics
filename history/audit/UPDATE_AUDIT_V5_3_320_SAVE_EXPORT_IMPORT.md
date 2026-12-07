# ZeroCase v5.3.320 更新稽核 — 可攜式存檔匯出／匯入

## 基準
- 唯一母檔：使用者指定 `ZeroCase_v5.3.319.zip`。
- 母檔 ZIP SHA-256：`8c0a2cfb1e6d1a07f3053c076e3f5d87f9f3c383b5990f9f44ca5b7f96c04587`。
- 母檔：877 檔／194 JS／72 standalone modules；正式 SHA 清單與校驗檔通過。
- v5.3.319 正式 version consistency、runtime owner、standalone 同步閘門通過。
- 基準測試發現 5 條歷史測試仍寫死 71 modules；使用者明確授權修正為正式 manifest 的 72。修正後 CURRENT_HANDOFF 接手必做全部通過，未改 gameplay。

## 功能
- `js/save/save-system.js` 維持唯一 Save System owner；save schema 維持 9。
- 新增獨立的可攜容器版本 `exportFormatVersion: 1`，檔案副檔名 `.zcsave`。
- 匯出內容包含格式識別、export format、遊戲版本、save schema、匯出時間、槽位摘要、完整 `saveData` 與完整性校驗。
- 完整性演算法為 `fnv1a32-utf16`，用途是偵測意外損毀／修改，不是加密、簽章或防作弊。
- 匯入先驗證格式與校驗，再走既有 migration 與 validation；較新 export format／較新 save schema 會停止匯入。
- 匯入到已有存檔的槽位時，先保存該槽一代有效備份；匯入保留原始 `savedAt`，另外記錄 `importedAt` 與匯入遊戲版本。
- 匯入只寫入指定槽位，不直接改目前 runtime 遊戲狀態；玩家仍需使用正式讀檔流程載入。
- 匯出／匯入均不消耗存檔墨帶；一般建立／覆蓋存檔仍各消耗 1 個墨帶。

## UI
- 五槽存檔管理加入「匯出」與「匯入」。
- 匯入前顯示角色、等級、位置、原始存檔時間與目標槽位；覆蓋時明確提示會保留一代備份。
- Android／瀏覽器實際下載與檔案選擇器需實機驗收；本環境只做程式、standalone 與自動回歸驗證。

## 回歸
- 新增 `scripts/test-v5.3.320-save-export-import.js`：檢查容器 v1、校驗、損毀阻擋、未來格式阻擋、schema migration、未來 schema 阻擋、指定槽位備份、原始 `savedAt` 保留及墨帶不變。
- 保留並重跑 CURRENT_HANDOFF 全部接手必做，以及 version consistency／runtime owners／standalone／JS syntax／SHA 差異稽核。
## 驗證結果
- 正式 SHA 文件建立前：880 檔／195 JS／72 standalone modules；相較母檔新增 3 檔、刪除 0。
- 195 個 JS 全部通過 `node --check`；72 段 standalone 內嵌 script syntax 全部通過。
- CURRENT_HANDOFF 接手必做共 116 條命令全部通過。
- `check-runtime-owners.js`：5 個事件範圍／44 個 critical API 通過。
- `build-standalone.js --check`：72 modules 同步。
- 正式 SHA 文件完成後預期 882 檔；新 ZIP 必須重新解壓後再次執行 SHA、版本一致性、owner、standalone、語法與接手必做。
- Android `content://` 真實下載、檔案選擇器、手機觸控、完整實機匯出／匯入：未測試。

