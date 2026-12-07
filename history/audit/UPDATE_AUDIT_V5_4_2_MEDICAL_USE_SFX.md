# ZeroCase v5.4.2 更新稽核：醫療使用音效

## 基準
- Source Master：`ZeroCase_v5.4.1.zip`
- Source SHA-256：`76ff687658acd0267e8f6bc6e3a0c49d5139ba03bd62af2d0ce9c245f4c759e3`
- Source size：180,204,873 bytes
- Parent Version／Build：5.4.1／373
- Released Version／Build：5.4.2／374

## 本次範圍
- 新增補血 WAV 與瓶裝藥 WAV 正式素材。
- Local SFX provider 內嵌相同 WAV bytes。
- 急救噴霧、醫療包、創傷急救包成功補血播放音效 1。
- 止痛藥、抗生素成功服用播放音效 2；繃帶與夾板不套用。
- 不修改醫療數值、道具數量規則、負面狀態規則、戰鬥 AP、save schema 或其他玩法。

## 相容性與實機
- Save schema：14，未變更。
- standalone：由正式 builder 同步，音效透過 data URI 自包含。
- Android `content://`、手機觸控、實際音量／聽感與完整遊戲流程：未測試。

## 差異與驗證
- 母檔：1,196 檔／256 JS／81 standalone 模組。
- 建立本版 SHA 文件前：1,201 檔／257 JS／81 standalone 模組。
- 既有檔案修改 76 個；其中功能直接修改 `js/audio/local-sfx-registry.js`、`js/core/game-runtime.js`、`js/status/status-system-v1.js`，其餘為正式版本 metadata、standalone 產物與既有 current-version 斷言同步。
- 新增 5 個檔案：兩份 WAV、`BUILD_VERSION_V5_4_2.txt`、本稽核、`scripts/test-v5.4.2-medical-use-sfx.js`；刪除 0。
- 修改前完整 SHA 1,194 筆通過；母檔 165 條必要命令通過，0 失敗。
- 修改後 257 個 JS 語法通過；165 條必要命令（含本版直接測試）通過，0 失敗；runtime owner 5／53、standalone 81 模組同步、版本一致性通過。
