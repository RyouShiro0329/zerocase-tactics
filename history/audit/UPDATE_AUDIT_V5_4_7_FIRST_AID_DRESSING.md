# ZeroCase v5.4.7 更新稽核：急救敷料包資產／文本替換

## 母檔與身分
- 唯一母檔 `ZeroCase_v5.4.6.zip`，實際 SHA-256 `038f1026f5b95011e196073617e3c418353a1ce0304e3f004c7201a05c62cf5c`，180,973,625 位元組；母檔 Version 5.4.6／Build 378。本版 Version 5.4.7／Build 379。

## 最小修改
- 保留 canonical `med` ID、45 HP、每格 5 個、1×1、戰鬥消耗一回合與 save schema 14，只把玩家可見名稱與使用紀錄由「急救噴霧」改為「急救敷料包」。
- 使用者提供的 `343681.jpg` 不重新繪製；僅將與圖片外框連通的黑色背景去除並輸出 RGBA 真透明 `assets/items/first-aid-dressing.png`。舊 `first-aid-spray.jpg` 為遵守既有檔案保留規則而留存，但已退出正式 mapping 與 standalone embed。
- Item Assets V2、standalone builder 與既有醫療測試同步新資產路徑；新增 `scripts/test-v5.4.7-first-aid-dressing.js` 鎖定名稱、45 HP、堆疊、占格、路徑與 Alpha 透明度。

## 實機邊界
- Android `content://`、真實手機觸控、實際聲畫與完整遊戲流程未測試。

## 發布檢查
- 修改後 CURRENT_HANDOFF 接手區段 173 條命令全數通過，0 失敗／0 SKIP；262 個 JS 語法、runtime owner 5／53、81 模組 standalone 同步、版本閘門與完整 SHA 均通過。
- 差異稽核：78 個既有檔案修改；v5.4.6 的 Build／Audit／SHA 兩檔共 4 個根目錄 metadata 以原位元組歸檔至 `history/`；新增 v5.4.7 Build／Audit／直接測試／SHA 兩檔及透明 PNG，共 6 個本版內容，既有實質內容零刪除。最終 1,229 檔／262 JS／81 standalone 模組。
