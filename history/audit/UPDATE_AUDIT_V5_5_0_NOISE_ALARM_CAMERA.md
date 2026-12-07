# ZeroCase v5.5.0 更新稽核｜戰鬥聲音／警報捷徑／迷霧鏡頭

- Parent：ZeroCase_v5.4.18.zip / Build 390 / SHA-256 `0bed8c2f5e660e0304ccf4635ab99b26e1d19eff923a03c4d9dfb754f9cda5d3` / 186536824 bytes。
- Released：ZeroCase_v5.5.0 / Build 391。
- 功能：新增 canonical combat Noise owner、槍械噪音 metadata、牆體衰減、敵人最後聲源調查、迷霧敵人 camera suppression、模糊方向聽覺回饋，以及隨機地圖防盜門警報增援事件。
- 一般 Noise Event 不建立新敵人；只有明確 alarmDoor 事件可要求 4～7 名感染者從合法地圖邊界分散增援。
- save schema 維持 14；新增狀態均為 transient，不建立 migration。
- standalone 由 81 增為 82 modules；新增 `js/combat/noise-system.js` 與 `scripts/test-v5.5.0-noise-alarm-camera.js`。
- Android content://、手機觸控、實際音訊方向感、鏡頭觀感與完整遊戲流程：未測試，需使用者實機驗收。
- 差異稽核（SHA 文件建立後）：母檔 1,285 檔；新版 1,291 檔。90 個既有檔案為功能／版本同步預期修改；上一版 4 個 current metadata 原位退役並以完全相同 bytes 歸檔至 history；新增本版 4 個 metadata、Noise module、直接測試；實質刪除 0。
- 程式層驗證：276 個 JS 語法通過；runtime owner 5 event scopes／53 critical APIs 通過；82 模組 standalone 同步通過；版本一致性與 release gate 通過。
- CURRENT_HANDOFF 接手命令共 186 條；最終 SHA 建立前各命令均已取得通過結果，正式封裝前將再以最終工作樹完整重跑。

- 第一輪封裝候選 fresh extract：1,291 檔／276 JS／82 standalone；完整 SHA、release gate、owner 與 186／186 接手命令通過，0 FAIL／0 SKIP。Handoff 寫回此結果後執行最終重新封裝與重驗。
