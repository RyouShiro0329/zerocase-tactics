# ZeroCase v5.4.6 更新稽核：纏鬥選擇視窗死鎖修正

## 母檔與身分
- 唯一母檔 `ZeroCase_v5.4.5.zip`，實際 SHA-256 `92ef2b0470dab3aa0c96fe09465425ecac4d395e9ebb83631b9a00b1413820a9`；母檔 Version 5.4.5／Build 377。本版 Version 5.4.6／Build 378。

## 根因與最小修正
- `js/combat/combat-ui-cleanup.js` 的 legacy backdrop capture handler 直接執行 `hardClose()`，繞過正式 `closeCombatMenu()`／modular input 對 `tanglePending` 的保護，造成 UI 被關閉但 pending 狀態仍鎖住所有其他輸入。
- `hardClose()` 現在在 `tanglePending` 或 `pursuitMovePending` 時拒絕關閉；一般戰鬥選單背景關閉不變。沒有修改技能數值、移動合法性、AP、save schema、terrain 或 owner。
- 新增 `scripts/test-v5.4.6-tangle-overlay-lock.js`；修正前可重現失敗，修正後通過。

## 發布檢查
- 172 條交接命令通過，0 失敗／0 SKIP；261 個 JS 語法、runtime owner 5／53、81 模組 standalone 同步通過。
- 差異稽核：76 個既有檔案白名單內修改；4 個 v5.4.5 目前版 metadata 以相同 SHA 歸檔至既有 history；新增 v5.4.6 Build／Audit／直接測試／SHA 兩檔，共 5 個正式新增；既有內容零實質刪除。最終共 1,223 檔／261 JS／81 standalone 模組。

## 實機邊界
- Android `content://`、真實手機觸控、實際聲畫與完整遊戲流程未測試。
