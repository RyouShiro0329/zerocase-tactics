# ZeroCase v5.3.267 更新稽核

基準：v5.3.266。

本版建立 Material Registry、Recipe Registry、Safehouse State 三個正式 runtime owner，並將 save schema 升至 6 以保存材料、配方解鎖與安全屋進度。材料掉落、工作台 UI、儲物箱、安全屋場景與實際製作／拆解執行器均未加入。

配方數量與產量尚未平衡，因此 Lv.1 配方僅保存輸入材料種類與輸出目標，`batch` 為 `null`，不提供 craft API。安全屋供電狀態只由世界狀態 `city_power_restored` 派生。
