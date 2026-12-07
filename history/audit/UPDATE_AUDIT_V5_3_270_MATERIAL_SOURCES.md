# ZeroCase v5.3.270 更新稽核

基準：正式 `ZeroCase_v5.3.269.zip`。

本版完成「材料取得／區域資源特色」第一階段。新增 `js/crafting/material-source-registry.js` 作為 `ZERO_CASE_MATERIAL_SOURCES` 唯一 owner，集中管理探索材料來源、固定產出與各世界區域的主要材料 identity；地圖只引用穩定 source ID，不自行寫材料增減規則。

目前實際可玩的旅館加入兩個一次性材料來源：三樓「散落行李」首次調查取得布料 ×1；地下實驗室「實驗紀錄」首次調查取得化學材料 ×1。既有 `investigated` 持久狀態作為一次性領取閘門，重複調查不再給材料。材料仍由 Material Registry 保存，不占背包格。

未實作區域只建立 resource identity，不產生虛構掉落；本版不加入隨機掉落率、戰鬥敵人材料掉落、製作 UI 或配方數值。save schema 維持 7。
