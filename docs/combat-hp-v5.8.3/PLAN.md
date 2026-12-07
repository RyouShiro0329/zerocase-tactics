# v5.8.3 戰鬥血條呈現調整計畫

- 正式母檔：`ZeroCase_v5.8.2.zip`，Version 5.8.2 / Build 409。
- 需求：喪屍紅色、友軍藍色、敵對人類沿用 v5.8.2 玩家原本的淺灰色；扣血後血條以視覺動畫慢慢降至真實 HP；每 50 HP 顯示一道分隔線。
- 玩家屬友軍，因此玩家血條改為藍色。未新增友軍玩法；若既有／未來 combat unit faction 標為 friendly／friend／ally／player，呈現層可直接套用友軍色。
- HP、maxHp、傷害、死亡、AI、武器、地圖、Save schema 16 的 owner 與時序不變。真實 HP 仍立即 commit；動畫只保留顯示寬度，不建立第二份 gameplay HP。
- 修改白名單：正式 terrain renderer、fallback renderer、最後生效的 combat unit CSS、CSS SHA 清單、版本 metadata／文件、既有正式版本字串測試、新增 v5.8.3 專項回歸。
- 發布：PATCH 升版為 5.8.3，Build 410；完成完整回歸、差異稽核、SHA、ZIP、由最終 ZIP fresh extract 再驗證。
