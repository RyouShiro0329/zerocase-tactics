# v5.3.144 醫療用品圖示更新紀錄

## 基準
- 以 v5.3.142 完整遊戲作為母檔。
- 本次只處理醫療用品圖示，不重新生成遊戲。

## 更新內容
- 將新的繃帶、夾板、抗生素圖片加入 `assets/medical/`。
- 圖片已去除原本黑色背景，轉為透明 PNG。
- 背包／醫療處置區的三個對應圖示改用新圖片。
- 點擊醫療用品後的詳細資訊圖示也改用新圖片。
- 外部 `js/status/status-system-v1.js` 與 `index.html` 內嵌 bundled 版本同步。

## 本次未修改
- 狀態觸發規則
- 手／腳重傷限制
- 夾板治療選擇邏輯
- 其他戰鬥與遊戲系統

## 檔案
- `assets/medical/bandage.png`
- `assets/medical/splint.png`
- `assets/medical/antibiotic.png`
- `index.html`
- `js/status/status-system-v1.js`
- `BUILD_VERSION_V5_3_144.txt`
