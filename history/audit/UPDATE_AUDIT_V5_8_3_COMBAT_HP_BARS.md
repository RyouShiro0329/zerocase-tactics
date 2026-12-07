# ZeroCase v5.8.3 / Build410 更新稽核

正式發布時間：2026-10-07T03:11:59+08:00。直接父版：5.8.2 / Build409。唯一母檔：ZeroCase_v5.8.2.zip，SHA-256 b593b78b82c65028cae3198ac97c5016f8381bd6d5061cdabbab3580ced18251，101988463 bytes。

本版只調整戰鬥血條呈現：玩家／友軍改藍色、感染者／喪屍紅色、敵對人類沿用 v5.8.2 玩家原淺灰；HP 下降以 0.55 秒 ease-out 視覺動畫追上已立即 commit 的真實 HP；每 50 HP 依 max HP 畫一條內部分隔線。Save schema 16、傷害、死亡、AI、武器、地圖及 runtime owner 不變。

完整 baseline、白名單、修改前 SHA、完整回歸與差異稽核詳見 docs/combat-hp-v5.8.3/。瀏覽器實際動畫觀感、手機觸控與實機畫面：未測試。

封裝前最終工作樹驗證：206/206 必要命令、297/297 非 history JS 語法、版本一致性、runtime owner 5 event scopes／53 critical APIs、external-http 82 modules／71 CSS／237 media、HTTP 782 次檔案請求／203 張圖片完整解碼／34 份音訊 metadata 解碼全部通過。v5.8.3 專項回歸修正前失敗、修正後通過；v5.4.16／v5.4.17／v5.7.1 HP 與死亡時序回歸通過。

差異稽核：母檔 1,646 檔／296 JS；正式候選完成 SHA 文件後為 1,658 檔／297 JS。既有內容修改 54 檔，其中 46 檔經反向替換 5.8.3→5.8.2 後 SHA 與母檔完全相同，證明只同步 current version 字串；功能／規則差異限 `js/terrain/terrain-assets.js`、`js/core/game-runtime.js`、`css/zero-case-064.css`、`build/external-styles.json`、`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`RELEASE_IDENTITY.json`。上一版四份 current metadata 原位移除但皆以母檔原始 bytes 保存於 history，實質刪除 0；白名單外修改／新增 0。
