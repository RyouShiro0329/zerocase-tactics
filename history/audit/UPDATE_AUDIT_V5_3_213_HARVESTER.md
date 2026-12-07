# v5.3.213 收割者更新稽核

- 基準：ZeroCase_v5.3.212.zip；基準 SHA-256 `f5837cbf393646b698452a32fff8992a13fc13b3cc484b802654350543f0c07c`。
- 新增感染者 `harvester`／「收割者」：HP 150、傷害 25～35、攻擊距離 3、LOS 限制、正常地形尋路。
- 致殘：攻擊造成正傷害時，必定在手部／腳部中施加一個可用的隨機重傷；沿用既有重傷與夾板醫療系統。
- 嗜血：玩家存在任意正式負面狀態時，收割者可執行第二次完整 AI 行動；第一動新造成重傷亦可立即觸發同回合第二動。
- 使用者提供圖片保存於 `assets/enemies/harvester/harvester.png`，並由 Enemy Registry 內嵌以支援 standalone/content://。
- 加入 zombie spawn pool；未修改感染者、獵食者、巨噬者、武器數值、玩家技能、背包或存檔 schema。
- 新增 `scripts/test-v5.3.213-harvester.js`；完整回歸、syntax、owner、standalone、SHA 與重新解壓驗證於封裝前執行。
- 未實測：Android `content://`、手機圖示裁切、3 格遠程攻擊動畫觀感、觸控、音效與完整實機平衡。
