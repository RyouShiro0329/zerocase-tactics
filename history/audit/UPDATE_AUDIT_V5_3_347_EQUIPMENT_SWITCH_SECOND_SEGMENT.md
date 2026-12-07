# ZeroCase v5.3.347 更新稽核｜裝備切換 Foley 第二段修正

- 唯一正式母檔：`ZeroCase_v5.3.346.zip`。
- 使用者實機確認 v5.3.346 裁到原始素材最前段，並指定改用原始 Foley 的第二段。
- `assets/audio/ui/equipment-switch.wav` 改由原始 `260743__ryanconway__putting-coat-on-and-off-with-zippers.wav` 約 1.45–2.50 秒擷取，長度維持 1.05 秒，末 0.12 秒淡出。
- `js/audio/equipment-switch-sfx.js` 重新內嵌同一份第二段 WAV；觸發契約、音量、裝備種類與 Android `content://` 自包含方式不變。
- 不修改槍械戰鬥數值、FAL 350ms 節奏、槍聲、換彈聲、彈殼聲或 VFX。
- 原素材 CC BY 4.0 署名維持於 `THIRD_PARTY_AUDIO_CREDITS.md`。
