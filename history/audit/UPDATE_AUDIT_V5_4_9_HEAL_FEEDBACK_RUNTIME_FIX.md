# ZeroCase v5.4.9 更新稽核

- 基準：ZeroCase_v5.4.8.zip / Build 380 / SHA-256 276773c7f3d65b165c0c1e3f7d911bc3dceab50239e74b04f8afd49152066fbc / 185,897,779 bytes。
- 本版：ZeroCase_v5.4.9.zip / Build 381 / 發布時間 2026-09-30T04:19:09+08:00。
- 修正：依使用者實機錄影，+HP 浮字改以愛心 HP anchor 定位；戰鬥中治療訊息改寫入 combatLog；SURVIVOR 名稱在 render 時同步實際角色姓名。
- owner：game-runtime 維持醫療使用、combatLog 與戰鬥 HUD owner；角色姓名仍取既有 role 資料。save schema 14、醫療數值、消耗與 AP 不變。
- 新增直接測試：scripts/test-v5.4.9-heal-feedback-runtime-fix.js。
- Android content://、真實手機觸控、浮字最終動畫觀感、實際音效與完整實機流程：未測試；本次錄影僅作 v5.4.8 缺陷定位依據。
