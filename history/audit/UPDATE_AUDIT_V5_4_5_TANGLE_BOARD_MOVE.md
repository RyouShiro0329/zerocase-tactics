# ZeroCase v5.4.5 更新稽核：纏鬥棋盤位移

## 母檔與身分
- 唯一母檔 `ZeroCase_v5.4.4.zip`，實際 SHA-256 `52980fa1d0debf5290fd739d9159b64920448be92a9a76b8363e6fbc688209c5`，180912224 位元組；母檔 Version 5.4.4／Build 376。本版 Version 5.4.5／Build 377，直接父版即本次母檔。
- 修改前 1213 檔、259 個 JS、81 模組；逐檔 SHA 1211 筆、版本／owner／standalone、259 個 JS 語法及交接 170 條命令通過，0 SKIP。

## 最小變更與驗證邊界
- 纏鬥近戰命中後顯示「位移／略過位移」；選位移回棋盤點上下左右合法格，在完成前禁止返回、戰鬥與技能等輸入，也不能再略過。沒有合法格或腳傷自動略過；原攻擊 AP 延後結算。趁勝追擊方向選單與其他技能數值不變。
- Runtime 擁有暫態與 AP 結算，modular-core-v4 擁有輸入路由，terrain 擁有棋盤合法格呈現；沒有新增模組、owner、存檔欄位或 save schema 變更。
- 前版四個 Build／Audit／SHA metadata 原位元組移入既有 `history/`，本版 metadata 留根目錄。既有檔案無刪除；正式來源、生成 standalone、版本斷言和文件依白名單同步。
- 新增直接測試 `scripts/test-v5.4.5-tangle-board-move.js`；測試先於產品變更在母檔程式上重現舊視窗不符，再於本版程式通過。
- Android `content://`、真實手機觸控、實際音效、動畫與完整實機遊戲流程未測試。

## 發布檢查
- 封裝前 171 條交接命令實際執行全數通過，0 失敗、0 SKIP；260 個 JS 語法、runtime owner 5 個事件範圍／53 個公開 API、81 模組 standalone 同步、版本發布閘門與 1,216 筆逐檔 SHA 均通過。
- 差異稽核：1,131 檔原位元組不變、78 檔白名單內修改、4 檔以相同 SHA 歸檔、5 檔新增；共 1,218 檔／260 個 JS／81 個 standalone 模組，零刪除、零白名單外異動。fresh extract 與保存後重取於正式封裝後驗證。
