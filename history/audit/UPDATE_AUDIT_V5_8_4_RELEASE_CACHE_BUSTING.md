# ZeroCase v5.8.4 更新稽核｜HTTP 換版快取失效修正

## 母檔
- ZeroCase_v5.8.3.zip / Version 5.8.3 / Build 410
- SHA-256: 53bb4a09422b06325bfc3f654168902e011e45a7ccd70805d3d5a8c937555cdd
- Size: 102,118,315 bytes
- 修改前 CURRENT_HANDOFF 必要命令：206/206 PASS；首次 sharp 路徑環境失敗不計產品結果，修正測試環境後由第 1 條重跑。

## 根因與修正
- v5.8.3 已包含三陣營血條、0.55 秒扣血動畫與每 50 HP 刻度，但正式 HTTP 入口的 JS/CSS URL 沒有 release identity query，同一 localhost URL 換版時可能命中舊瀏覽器 cache。
- v5.8.4 將 82 JS／71 CSS 統一使用 `?v=5.8.4`；manifest 仍保存 canonical path，build check 會拒絕缺少或過期 query。
- 不修改 v5.8.3 血條 gameplay/presentation 演算法、HP owner、傷害、AI、武器、地圖或 Save schema 16。

## 驗證
- 專項：`node scripts/test-v5.8.4-release-cache-busting.js`，包含 stale-token 負向測試。
- 完整回歸、版本閘門、owner、external-http、完整 SHA、最終 ZIP fresh extract 結果於封裝完成後補記。
- Android／Termux 實際瀏覽器 cache 行為、動畫觀感、手機觸控與完整人工遊玩：未測試。

## 工作樹最終驗證
- CURRENT_HANDOFF 必要命令：207/207 PASS，0 FAIL。
- 非 history JS 語法：298/298 PASS。
- Runtime owner：5 event scopes / 53 critical APIs PASS。
- external-http：82 modules / 71 CSS / 237 media PASS；HTTP 782 requests、203 images decode、34 audio metadata PASS。
- v5.8.3 血條專項 PASS；v5.8.4 cache-busting 專項與 stale-token 負向測試 PASS。
- 母檔 1,658 檔；工作樹 1,663 檔；1,599 檔位元組完全不變；55 個既有檔案修改；上一版四份 current metadata 原 bytes 歸檔；新增 9、實質刪除 0。
- 瀏覽器／Android／Termux 實機畫面、實際 cache 行為、動畫觀感、手機觸控與完整人工遊玩：未測試。
