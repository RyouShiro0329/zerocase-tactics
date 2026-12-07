# ZeroCase v5.3.269 更新稽核

基準：正式 `ZeroCase_v5.3.268.zip`。

本版完成安全屋儲物箱第一階段 runtime。新增 `js/safehouse/storage-state.js` 作為 `ZERO_CASE_STORAGE` 唯一 owner，儲物資料保存於 `S.storageState.items`；可存取 9×19mm 手槍彈、12號霰彈、急救用品、存檔墨帶、繃帶、夾板、抗生素。武器／裝備不進入本版儲物箱，製作材料仍由 Material Registry 擁有，避免 owner 混用。

安全屋畫面新增儲物箱清單，可逐一或全部存入／取出。實際數量增減只透過既有 Item Registry；取出時沿用 Inventory Slots 的容量判定，不建立第二套背包容量規則。事件仍由 `modular-core-v4.js` 的既有 modal action router 統一派送，Storage 與 Safehouse Controller 不新增 document click owner。

save schema 6 → 7；舊存檔補入空的 `storageState`，不搬動玩家現有背包內容。安全屋發現、工作台、材料、配方、世界狀態與既有戰鬥／醫療數值均不變。
