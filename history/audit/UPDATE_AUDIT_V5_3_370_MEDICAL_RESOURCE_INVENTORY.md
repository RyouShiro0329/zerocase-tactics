# ZeroCase v5.3.370 更新稽核｜醫療資源與背包堆疊

- 唯一母檔：`ZeroCase_v5.3.369.zip`；SHA-256 `add9f2f3d3abf7448a535649b86556319313822a65f01d82465f60b1c9e03e86`；174,465,333 位元組。
- 急救噴霧維持單次恢復 45 HP，改為每格最多 5 個；繃帶／止痛藥每格 5 個、抗生素每格 3 個、夾板每格 2 個。超過單格上限會占用下一格。
- 新增醫療包：120/120、每次最多恢復 60 HP、實際恢復 1 HP 消耗 1 治療量、不可疊加、占 1 格；使用者提供的 `319528.png` 去除黑底後保存為真 Alpha PNG `assets/items/medical-bag.png`，standalone 內嵌相同位元組。
- 原創傷急救包由完全恢復改為 400/400、每次最多恢復 100 HP、1:1 消耗、不可疊加、橫向 2 格。兩種資源型醫療用品均以獨立剩餘治療量保存，歸零才移除。
- Save schema 13 → 14；舊 `traumaKits` 逐件遷移為 400/400，新增 `medicalBags`／`traumaKitCharges`，安全屋儲物同步保存資源型醫療用品的個別剩餘量。
- Inventory Slots 維持唯一 20 格 owner；本版擴充為 stack/resource token 投影，未建立第二套容量算法。治療用品不再是「不占背包格」的特殊例外。
- 新增直接回歸：`node scripts/test-v5.3.370-medical-resource-inventory.js`。Android `content://`、手機觸控／拖曳、實際圖示呈現與完整遊戲流程仍需實機重驗。

## 發布前驗證與差異
- 母檔 1,174 檔／252 JS／81 standalone modules；本版 SHA 完成後 1,180 檔／253 JS／81 standalone modules。
- 相較母檔：既有檔案修改 89、新增 6、刪除 0；新增為版本紀錄、本稽核、醫療包 PNG、直接測試、SHA 完整清單及獨立校驗。
- CURRENT_HANDOFF 165 條唯一必要 Node 命令：通過 165、失敗 0、SKIP 0；其中大型 standalone／資產位元組同步命令分開延長執行時限完成。
- 253 個 `js/`＋`scripts/` JavaScript 語法檢查通過；Runtime owner 5 個事件範圍／53 個 critical APIs 通過；standalone 81 modules 同步通過；版本一致性發布閘門通過。
- 真實 Android `content://`、手機觸控／拖曳、實際圖示透明邊緣與完整遊戲流程：未測試。
