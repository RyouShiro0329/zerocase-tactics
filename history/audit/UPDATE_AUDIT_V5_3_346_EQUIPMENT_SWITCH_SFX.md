# ZeroCase v5.3.346 更新稽核｜裝備／武器切換 Foley

- 唯一正式母檔：`ZeroCase_v5.3.345.zip`。
- 使用使用者確認的 Ryan Conway / Freesound 260743 原始 Foley，擷取前段 1.05 秒並於末段加入 0.12 秒淡出。
- 新增 `assets/audio/ui/equipment-switch.wav` 作為可追溯的短版來源；runtime owner `js/audio/equipment-switch-sfx.js` 內嵌同一 WAV，避免 Android `content://` 外部音訊路徑失效。
- `confirmEquipmentChange()` 僅在 `next !== cur` 且實際完成更換後播放一次；取消、重選目前裝備不播放。
- 槍械、近戰武器、頭部、胸部、腿部、鞋子全部共用同一 owner；未來新增裝備選項只要仍走 canonical `confirmEquipmentChange()` 即自動取得此音效。
- 戰鬥中更換裝備仍維持原本回合消耗與流程；武器彈藥同步、戰鬥數值、槍聲、換彈聲、VFX 均不變。
- 素材採 CC BY 4.0，署名保存於 `THIRD_PARTY_AUDIO_CREDITS.md`。
- 新增 `scripts/test-v5.3.346-equipment-switch-sfx.js` 鎖定成功更換才播放、standalone 自包含與授權署名。
