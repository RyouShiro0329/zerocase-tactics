# v5.3.303 世界事件單一寫入與入口防護：更新稽核

母檔：正式保存並重取驗證的 ZeroCase_v5.3.302.zip；原有 790 檔、176 JS；封裝前暫計 793 檔、177 JS（另加入本版 SHA 清單與校驗檔）。

修改既有檔案（含正式升版 metadata／standalone 自動建置）：
- `ARCHITECTURE.md`
- `CURRENT_HANDOFF.md`
- `DEVELOPMENT_RULES.md`
- `WORLD_STATE_CONTRACT.md`
- `build/runtime-owners.json`
- `build/standalone-modules.json`
- `index.html`
- `js/core/module-manifest.js`
- `js/core/runtime-health.js`
- `js/dev/quick-test.js`
- `js/enemies/enemy-registry.js`
- `js/items/item-registry.js`
- `js/safehouse/safehouse-controller.js`
- `js/world/world-links.js`
- `js/world/world-state.js`
- `scripts/test-v5.3.195-enemy-registry.js`
- `scripts/test-v5.3.196-item-registry.js`
- `scripts/test-v5.3.199-runtime-health-item-registry.js`
- `scripts/test-v5.3.207-predator.js`
- `scripts/test-v5.3.208-breacher.js`
- `scripts/test-v5.3.209-breacher-armor.js`
- `scripts/test-v5.3.210-devourer.js`
- `scripts/test-v5.3.211-devourer-armor.js`
- `scripts/test-v5.3.212-devourer-tank.js`
- `scripts/test-v5.3.213-harvester.js`
- `scripts/test-v5.3.214-incubator.js`
- `scripts/test-v5.3.215-incubator-asset-text.js`
- `scripts/test-v5.3.216-human-tactics.js`
- `scripts/test-v5.3.217-human-survival.js`
- `scripts/test-v5.3.218-human-coordination.js`
- `scripts/test-v5.3.222-armed-raiders.js`
- `scripts/test-v5.3.224-encounter-confirm.js`
- `scripts/test-v5.3.227-encounter-lore.js`
- `scripts/test-v5.3.228-encounter-lore-cleanup.js`
- `scripts/test-v5.3.237-release-layout.js`
- `scripts/test-v5.3.242-exploration-viewport.js`
- `scripts/test-v5.3.265-world-state-runtime.js`
- `scripts/test-v5.3.266-crafting-safehouse-contract.js`
- `scripts/test-v5.3.277-safehouse-layout-mapdesk.js`
- `scripts/test-v5.3.278-inventory-grid-drag.js`
- `scripts/test-v5.3.284-quick-test.js`
- `scripts/test-v5.3.285-safehouse-item-modal.js`
- `scripts/test-v5.3.286-safehouse-icon-grid-health.js`
- `scripts/test-v5.3.296-medical-items.js`
- `scripts/test-v5.3.302-world-events.js`


新增檔案（SHA 清單尚待封裝前加入）：
- `BUILD_VERSION_V5_3_303.txt`
- `UPDATE_AUDIT_V5_3_303_WORLD_EVENT_GUARD.md`
- `scripts/test-v5.3.303-world-event-guard.js`


刪除檔案：無。原有檔案全部保留。

原因：阻止通用 setter 繞過未啟用世界事件以及將完成旗標回退；入口若屬未實作地區或條件無效一律拒絕。舊測試期望通用 setter 寫入發電旗標，因與正式單一事件 owner 衝突而調整斷言。未改存檔 schema、背包、醫療、戰鬥與地圖玩法。

發布前已實測：101／101 交接回歸通過；177 JS 語法及 71 個 standalone 內嵌語法通過；runtime owner 為 5 event scopes／42 APIs；71 模組 standalone 同步通過。封裝後 SHA、版本一致性、ZIP 重解壓與保存後重取驗證另須執行，保存後 ZIP 的 bytes 與 SHA 留存於正式交付回報。
