# v5.12.1 旅館直向牆窗與射擊破裂稽核

- 正式母檔：ZeroCase_v5.12.0.zip，177866158 bytes，SHA-256 5dfb89bf8bd35cf45f0d08ac205afc05c91f6db691704814314384c97417e362。
- Version 5.12.1／Build453／Parent 5.12.0 Build452／時間 2026-10-29T02:19:44+08:00（Asia/Taipei）；僅遊戲。
- 修改前 2257 筆 SHA、SHA 自校、233 條必要回歸實際通過。節點環境使用 CODEX_PRIMARY_RUNTIME_NODE_MODULES=/usr/local/slides_js/node_modules。完整白名單及原母檔狀態見 docs/hotel-windows-v5.12.1。
- 功能變更：原設計三層 tileRotations 接回 Phaser；Windows 視線射線穿透但擋步行；玩家與敵方已開火事件破窗；區域快照保存破裂格位；異常資料過濾。
- 素材 PNG 原檔不動，破碎視覺由原窗圖在 Phaser 畫布產生紋理；沒有改動編輯器／武器數值／AP／角色／存檔 schema。
- 新增回歸：node scripts/test-v5.12.1-hotel-windows.js。正式發布回歸與瀏覽器畫面見驗收文件；Android 實機未測試。
- 舊正式發布身分四檔原始 bytes 已精確歸檔於 history/build、history/audit、history/sha。

## 封裝前稽核

- SHA 清單包含原正式檔完整保存之新工作專案；歷史根發布四檔歸檔原 bytes，未刪正常專案內容。
- 編修後 234 條必要 Node 回歸全部通過；初輪在建立新 SHA 清單之前兩條閘門失敗保留於 validation.json。
- 非歷史 JavaScript 347 份 node --check 通過；5 event scopes／58 APIs、85 外部模組／72 CSS、261 媒體檢查通過。
- Chromium 手機模擬直向 412×915、橫向 915×412、DPR 2.75 實際畫面、螢幕操作與破窗材質通過；保留原橫向格位非正方形限制。Android 真實手機未測試。
- 正式封裝工具會再次在母檔與新解壓 ZIP 中執行全部必要測試；驗證結果以最終交付報告為準。
