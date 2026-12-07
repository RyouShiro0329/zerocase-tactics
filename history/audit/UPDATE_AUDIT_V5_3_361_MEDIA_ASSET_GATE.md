# ZeroCase v5.3.361 更新稽核｜全媒體資產自動完整性發布閘門

- 基準：`ZeroCase_v5.3.360.zip`；SHA-256 `8fe834df266cc5b62badeb50e910f112534b50ca5a45b314dcfc2bbfbc02d5de`。
- 使用者授權：修復全媒體掃描確認的既有損毀素材；`PLAYER_PORTRAITS.liao` 使用本次提供原始 1024×1536 圖，只做 Alpha 去背，不重繪、調色或改變人物 RGB。
- `js/core/game-runtime.js` 修復 8 個損毀動畫／VFX data URI：`ZERO_CASE_VFX_PNG` 1、`ZERO_CASE_SHOTGUN_VFX_V2` 2、`ZERO_CASE_PISTOL_VFX` 3、`playClawFx` 2；全部以同序列鄰近正常幀 1:1 替換，序列項目數保持不減。
- 新增 `scripts/test-v5.3.361-media-asset-integrity.js`：自動探索正式實體 PNG/JPEG/SVG/MP3/WAV 與 `js/` 內嵌 image/audio data URI，驗證資料結構／PNG IDAT 解壓；並保護 v5.3.360 既有媒體／動畫序列最低項目數，防止以刪除損毀幀規避驗證。
- 未修改戰鬥數值、命中、AP、AI、地圖規則、存檔 schema 或其他未授權美術。
- 刪除檔案：0。
- Android `content://`、GPU 實際渲染、手機觸控、實際動畫與音效播放仍屬未實機驗證。
